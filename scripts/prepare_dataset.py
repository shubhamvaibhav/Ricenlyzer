"""Resumably download the official Hugging Face splits and export ImageFolder trees.

The Hub may close very large parquet transfers early on some networks. This
script resumes each shard with bounded HTTP Range requests, then uses the
`datasets` library to stream/decode the local parquet files.
"""
from datasets import load_dataset, Features, Image, Value
from huggingface_hub import HfApi
from pathlib import Path
from collections import Counter
from urllib.request import Request, urlopen
from urllib.error import URLError, HTTPError
from concurrent.futures import ThreadPoolExecutor, as_completed
import json, re, time

REPO = "minhhungg/rice-disease-dataset"
ROOT = Path("data/rice")
PARQUET_ROOT = Path("data/parquet")
CLASSES = json.loads((Path(__file__).parents[1] / "model/class_names.json").read_text())
SPLITS = ("train", "validation", "test")
CHUNK_SIZE = 8 * 1024 * 1024
DOWNLOAD_WORKERS = 8

def map_label(raw):
    if raw in CLASSES:
        return raw
    # Some Hub rows use bilingual labels, e.g. "Bệnh Gạch Nâu ( Narrow Brown Spot )".
    value = str(raw).strip()
    match = re.search(r"\(([^()]*)\)\s*$", value)
    english_name = match.group(1).strip() if match else None
    return english_name if english_name in CLASSES else None

def fetch_range(url, start, end):
    request = Request(url, headers={"Range": f"bytes={start}-{end}", "User-Agent": "Ricenlyzer-dataset-prep/1.0"})
    with urlopen(request, timeout=90) as response:
        if response.status != 206:
            raise IOError(f"Expected HTTP 206 for byte range {start}-{end}, received {response.status}")
        expected_range = f"bytes {start}-{end}/"
        if not (response.headers.get("Content-Range") or "").startswith(expected_range):
            raise IOError(f"Unexpected Content-Range for bytes {start}-{end}")
        payload = response.read(end - start + 1)
        if len(payload) != end - start + 1:
            raise IOError(f"Short range response: received {len(payload)} bytes, expected {end-start+1}")
        return payload

def download_file(repo_path, size):
    PARQUET_ROOT.mkdir(parents=True, exist_ok=True)
    target = PARQUET_ROOT / Path(repo_path).name
    if target.exists() and target.stat().st_size == size:
        return target
    partial = target.with_suffix(target.suffix + ".part")
    progress = target.with_suffix(target.suffix + ".ranges.json")
    chunk_count = (size + CHUNK_SIZE - 1) // CHUNK_SIZE
    if progress.exists():
        completed = set(json.loads(progress.read_text()))
    else:
        # Adopt the contiguous prefix from an earlier serial download.
        current = min(partial.stat().st_size, size) if partial.exists() else 0
        prefix = min(current // CHUNK_SIZE, chunk_count)
        completed = set(range(prefix))
        if partial.exists() and current != prefix * CHUNK_SIZE:
            with partial.open("r+b") as output:
                output.truncate(prefix * CHUNK_SIZE)
    progress.write_text(json.dumps(sorted(completed)))
    partial.parent.mkdir(parents=True, exist_ok=True)
    with partial.open("r+b" if partial.exists() else "w+b") as output:
        output.truncate(size)

    pending = [i for i in range(chunk_count) if i not in completed]
    url = f"https://huggingface.co/datasets/{REPO}/resolve/main/{repo_path}"
    def fetch_chunk(index):
        start = index * CHUNK_SIZE
        end = min(start + CHUNK_SIZE - 1, size - 1)
        for attempt in range(5):
            try:
                return index, fetch_range(url, start, end)
            except (URLError, HTTPError, TimeoutError, OSError) as error:
                if attempt == 4:
                    raise RuntimeError(f"Could not fetch {repo_path} range {start}-{end}: {error}") from error
                time.sleep(2 ** attempt)
    with partial.open("r+b") as output, ThreadPoolExecutor(max_workers=DOWNLOAD_WORKERS) as pool:
        futures = [pool.submit(fetch_chunk, index) for index in pending]
        for future in as_completed(futures):
            index, chunk = future.result()
            output.seek(index * CHUNK_SIZE)
            output.write(chunk)
            output.flush()
            completed.add(index)
            progress.write_text(json.dumps(sorted(completed)))
            received = min(len(completed) * CHUNK_SIZE, size)
            print(f"{Path(repo_path).name}: {received:,}/{size:,} bytes", flush=True)
    if len(completed) != chunk_count or partial.stat().st_size != size:
        raise IOError(f"Downloaded size mismatch for {repo_path}")
    partial.replace(target)
    if progress.exists():
        progress.unlink()
    return target

def main():
    files = {split: [] for split in SPLITS}
    for item in HfApi().list_repo_tree(REPO, repo_type="dataset", path_in_repo="data", recursive=True):
        name = Path(item.path).name
        split = next((candidate for candidate in SPLITS if name.startswith(candidate + "-")), None)
        if split and name.endswith(".parquet"):
            files[split].append((item.path, item.size))
    for split in SPLITS:
        if not files[split]:
            raise RuntimeError(f"Hugging Face returned no parquet shards for {split}")
        print(f"{split}: downloading {len(files[split])} parquet shards", flush=True)
        files[split] = [download_file(name, size) for name, size in sorted(files[split])]

    schema = Features({"image": Image(), "label": Value("string")})
    dataset = load_dataset("parquet", data_files={split: [str(p) for p in paths] for split, paths in files.items()}, features=schema, streaming=True)
    manifest = []
    for split in SPLITS:
        counts = Counter()
        for i, row in enumerate(dataset[split]):
            raw_label = row.get("label")
            label = map_label(raw_label)
            image = row.get("image")
            if label not in CLASSES:
                raise ValueError(f"Unexpected label {raw_label!r} in {split}; no exact English class mapping exists")
            if image is None or not hasattr(image, "save"):
                raise ValueError(f"Missing/undecoded image at {split}[{i}]")
            target = ROOT / split / label / f"{i:07}.jpg"
            target.parent.mkdir(parents=True, exist_ok=True)
            image.convert("RGB").save(target, format="JPEG", quality=95)
            counts[label] += 1
            manifest.append({"split": split, "label": label, "path": target.as_posix()})
            if (i + 1) % 1000 == 0:
                print(f"{split}: exported {i + 1} rows; {len(counts)} classes observed", flush=True)
        missing = set(CLASSES) - set(counts)
        if missing:
            raise ValueError(f"Missing classes in {split}: {sorted(missing)}")
        print(f"{split}: exported {sum(counts.values())} images across {len(counts)} classes", flush=True)
    (ROOT / "manifest.json").write_text(json.dumps(manifest, indent=2))
    print(f"Dataset ready under {ROOT.resolve()}", flush=True)

if __name__ == "__main__":
    main()
