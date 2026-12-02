import Link from 'next/link';

export default function About() {
  return (
    <>
      <header className="wrap nav">
        <Link className="brand" href="/">rice<span>nlyzer</span><em>®</em></Link>
        <nav className="navlinks"><Link href="/">Home</Link><Link href="/research">Research & data</Link><a className="btn" href="/#analyze">Analyze a plant ↗</a></nav>
      </header>
      <main className="wrap section" style={{ maxWidth: 850 }}>
        <div className="eyebrow">About Ricenlyzer</div>
        <h1 style={{ fontSize: 52, letterSpacing: -2 }}>A field companion, not a final verdict.</h1>
        <p className="lead">Ricenlyzer is designed to help identify possible rice crop health issues from plant images and make useful guidance easier to find.</p>
        <div className="cards">
          <section className="card"><b>Model approach</b><p className="muted">The project is set up for an ImageNet-pretrained EfficientNet-B0 classifier, exported to ONNX for server-side inference. A model must be trained and installed before predictions are enabled.</p></section>
          <section className="card"><b>Data sources</b><p className="muted">The primary source is the <a href="https://huggingface.co/datasets/minhhungg/rice-disease-dataset">stratified rice-disease-dataset on Hugging Face</a>. The <a href="https://data.mendeley.com/datasets/86s4jzj2m4/3">Bangladesh RiceLeafDiseaseBD collection</a> is an optional supplementary source.</p></section>
          <section className="card"><b>Management references</b><p className="muted">Where a matching fact sheet is available, results link to IRRI Rice Knowledge Bank / Rice Doctor guidance or a regional knowledge resource developed with IRRI partners. Other results link to the <a href="https://rice-diseases.irri.org/contents">IRRI Rice Diseases Online Resource</a> for further reading. Recommendations must be adapted to local conditions, regulations, crop stage, and variety.</p></section>
        </div>
        <h2 style={{ marginTop: 40 }}>Know the limits</h2>
        <p className="muted">Image classification can confuse lookalike symptoms, miss mixed infections, or perform poorly on photos unlike its training data. Lighting, cultivar, crop stage, and image quality matter. When a class has no directly matched fact sheet, its general scouting advice is not a confirmed class-specific treatment. Do not apply pesticides or fertilizer based only on a model result.</p>
        <p className="muted">A model confidence score is not disease severity. Confirm diagnosis and treatment with a local extension officer. Before relying on predictions in the field, evaluate performance on a representative held-out test set and review class-wise precision and recall.</p>
        <Link className="btn" href="/#analyze">Analyze an image →</Link>
      </main>
      <footer className="wrap footer"><b>ricenlyzer®</b><span>Crop advice should be verified locally.</span></footer>
    </>
  );
}
