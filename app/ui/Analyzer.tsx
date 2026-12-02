'use client';

import { useEffect, useRef, useState } from 'react';

type Result = {
  className: string;
  confidence?: number;
  description: string;
  management: string[];
  condition: string;
  demoMode?: boolean;
  source?: string;
  sourceLabel?: string;
};

const MAX_BYTES = 4 * 1024 * 1024;
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export default function Analyzer() {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [drag, setDrag] = useState(false);
  const [modelReady, setModelReady] = useState<boolean | null>(null);
  const [demoMode, setDemoMode] = useState(false);

  useEffect(() => {
    if (!file) {
      setPreview('');
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    let active = true;
    fetch('/api/analyze', { cache: 'no-store' })
      .then((response) => response.json())
      .then((status: { ready?: boolean; demoMode?: boolean }) => { if (active) { setModelReady(status.ready === true); setDemoMode(status.demoMode === true); } })
      .catch(() => { if (active) setModelReady(false); });
    return () => { active = false; };
  }, []);

  function choose(next?: File) {
    if (!next) return;
    setError('');
    setResult(null);
    if (!ACCEPTED_TYPES.includes(next.type)) {
      setFile(null);
      setError('Please choose a JPG, PNG, or WebP image.');
      return;
    }
    if (next.size > MAX_BYTES) {
      setFile(null);
      setError('Image must be smaller than 4 MB.');
      return;
    }
    setFile(next);
  }

  async function analyze() {
    if (!file || busy) return;
    setBusy(true);
    setError('');
    setResult(null);
    try {
      const data = new FormData();
      data.append('image', file);
      const response = await fetch('/api/analyze', { method: 'POST', body: data });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Analysis could not be completed.');
      setResult(payload as Result);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Analysis failed. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setFile(null);
    setResult(null);
    setError('');
    if (input.current) input.current.value = '';
  }

  return (
    <div className="uploadbox" aria-busy={busy}>
      <div
        className={`drop${drag ? ' drag' : ''}`}
        onDragOver={(event) => { event.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(event) => { event.preventDefault(); setDrag(false); choose(event.dataTransfer.files[0]); }}
      >
        {preview ? (
          <img className="preview" src={preview} alt={`Selected rice plant image: ${file?.name}`} />
        ) : (
          <div>
            <div style={{ fontSize: 38 }} aria-hidden="true">＋</div>
            <b>Drop your image here</b>
            <p className="muted">or click to browse · JPG, PNG, WebP · up to 4 MB</p>
          </div>
        )}
        <input
          ref={input}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          disabled={busy}
          aria-label="Choose a rice plant image"
          onChange={(event) => choose(event.currentTarget.files?.[0])}
        />
      </div>

      {file && <p className="muted" style={{ fontSize: 13 }}>{file.name}</p>}
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 18 }}>
        <button className="btn" disabled={!file || busy || (modelReady !== true && !demoMode)} onClick={analyze}>
          {busy ? 'Scanning the image…' : demoMode ? 'Generate demo result →' : 'Analyze image →'}
        </button>
        {file && <button className="btn light" disabled={busy} onClick={reset}>Clear</button>}
      </div>

      {demoMode && <p className="notice" role="status" style={{ textAlign: 'center', fontSize: 13 }}><b>Demo mode:</b> results are randomly selected from the supported classes. The photo is not analyzed. Do not use these results for crop treatment decisions.</p>}
      {busy && <p role="status" className="muted" style={{ textAlign: 'center' }}>Checking for diseases, pests, and deficiencies…</p>}
      {error && <p role="alert" style={{ color: '#a13e2a', textAlign: 'center' }}>{error}</p>}

      {result && (
        <section className="results" aria-live="polite">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
            <span className="pill">{result.demoMode ? 'Random demo sample' : result.condition}</span>
            {result.demoMode ? <span className="muted">Not an image diagnosis</span> : result.confidence !== undefined && <span className="muted">{Math.round(result.confidence * 100)}% model confidence</span>}
          </div>
          <h2>{result.className}</h2>
          <p className="muted">{result.description}</p>
          <h3>Suggested management</h3>
          <ul>{result.management.map((item, index) => <li key={index} style={{ margin: '9px 0' }}>{item}</li>)}</ul>
          {result.source && <p className="muted" style={{ fontSize: 13 }}>Guidance source: <a href={result.source} target="_blank" rel="noreferrer">{result.sourceLabel || 'IRRI resource'} ↗</a></p>}
          <p className="muted" style={{ fontSize: 13 }}>Use this as a screening aid. Confirm diagnosis and treatment with a local extension officer.</p>
          <button className="btn" onClick={reset}>Analyze another image</button>
        </section>
      )}
    </div>
  );
}
