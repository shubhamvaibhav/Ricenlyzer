import Link from 'next/link';
import styles from './research.module.css';

const figures = [
  {
    src: '/research/india-soil-nitrogen.jpeg',
    alt: 'Map showing state-level soil nitrogen availability across India',
    title: 'India · soil nitrogen availability',
    note: 'State-level Soil Nutrient Index, described in the original project as based on Soil Health Card data for 2023–24.',
  },
  {
    src: '/research/india-iron-deficiency.jpeg',
    alt: 'Map showing the share of soil samples reported as iron deficient in India',
    title: 'India · iron deficiency',
    note: 'A survey-based view of iron-deficient soil samples. Survey coverage and sampling methods affect comparisons.',
  },
  {
    src: '/research/india-nitrogen-iron-risk.jpeg',
    alt: 'Screening map overlaying nitrogen and iron context with rice-growing areas in India',
    title: 'India · potential nutrient-stress context',
    note: 'A screening overlay of soil nutrient availability and rice-growing area. It is not a measurement of confirmed crop stress.',
  },
  {
    src: '/research/global-soil-nitrogen.jpeg',
    alt: 'Global map visualizing total soil nitrogen availability',
    title: 'Global · soil nitrogen',
    note: 'SoilGrids visualization described in the original project at 250 m resolution. Global soil layers do not diagnose an individual field.',
  },
  {
    src: '/research/rice-varieties-recommendations.jpeg',
    alt: 'Chart of rice varieties and their recommended Indian states',
    title: 'Rice varieties · recommended states',
    note: 'Summarizes variety release information attributed in the original project to ICAR-IIRR.',
  },
  {
    src: '/research/rice-varieties-by-state.jpeg',
    alt: 'Chart showing major rice varieties represented by Indian state',
    title: 'Rice varieties · state distribution',
    note: 'A state-wise view of varieties in the supplied reference. Variety suitability still depends on local recommendations.',
  },
];

export default function ResearchPage() {
  return (
    <>
      <header className="wrap nav">
        <Link className="brand" href="/">rice<span>nlyzer</span><em>®</em></Link>
        <nav className="navlinks" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link className="btn" href="/#analyze">Analyze a plant ↗</Link>
        </nav>
      </header>

      <main className={`wrap ${styles.page}`}>
        <section className={styles.hero}>
          <div className="eyebrow">Research notes · rice nutrition · India</div>
          <h1>Reading the field through <span>nitrogen and iron.</span></h1>
          <p className="lead">The previous project’s maps, charts, and reference notes are collected here. They add regional context to rice health observations; they do not determine what is happening in a particular field.</p>
          <div className="hero-actions">
            <a className="btn" href="#visual-atlas">Explore the graphs ↓</a>
            <a className="btn light" href="/research/nitrogen-iron-rice-reference.docx" download>Download the Word reference</a>
          </div>
        </section>

        <section className={styles.stats} aria-label="Summary statistics from the supplied reference">
          <article><strong>44M+</strong><span>hectares under rice cultivation in India, as stated in the supplied project brief</span></article>
          <article><strong>17 kg</strong><span>nitrogen uptake associated in the reference with one tonne of rice grain</span></article>
          <article><strong>2 signals</strong><span>older-leaf yellowing for nitrogen; young-leaf chlorosis can be associated with iron stress</span></article>
        </section>

        <section className="section">
          <div className="eyebrow">The essentials</div>
          <h2>Two nutrients, different roles.</h2>
          <p className={`muted ${styles.intro}`}>Nitrogen supports vegetative growth, tillering, chlorophyll, and yield formation. Iron is needed in smaller quantities and supports chlorophyll synthesis, electron transport, and enzyme function.</p>
          <div className={`cards ${styles.concepts}`}>
            <article className="card"><span className="step">MACRONUTRIENT / N</span><h3>Nitrogen</h3><p className="muted">Adequate nitrogen helps build leaf area and tillers that support panicle and grain formation.</p><ul><li>Supports leaf growth and tillering</li><li>Contributes to chlorophyll and photosynthetic capacity</li><li>Excess can increase lodging and disease risk</li></ul></article>
            <article className="card"><span className="step">MICRONUTRIENT / Fe</span><h3>Iron</h3><p className="muted">Iron is relatively immobile in the plant, so deficiency symptoms can appear first in younger leaves.</p><ul><li>Supports chlorophyll and energy processes</li><li>Availability changes with soil chemistry and water regime</li><li>Interveinal yellowing can have other causes</li></ul></article>
          </div>
        </section>

        <section id="visual-atlas" className="section">
          <div className="eyebrow">Visual atlas</div>
          <h2>Maps and charts from the previous project.</h2>
          <p className={`muted ${styles.intro}`}>Select any figure to open the original image at full size. Captions retain the source descriptions supplied with the project.</p>
          <div className={styles.gallery}>
            {figures.map((figure) => (
              <figure className={styles.figure} key={figure.src}>
                <a href={figure.src} target="_blank" rel="noreferrer" aria-label={`Open full-size image: ${figure.title}`}>
                  {/* Original research graphics are kept as-is so their labels remain legible. */}
                  <img src={figure.src} alt={figure.alt} loading="lazy" />
                </a>
                <figcaption><strong>{figure.title}</strong><span>{figure.note}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="eyebrow">Field interpretation</div>
          <h2>Use the maps as context, then verify.</h2>
          <div className={`cards ${styles.concepts}`}>
            <article className="card"><span className="step">01 / LOOK</span><h3>Compare leaf age.</h3><p className="muted">Older leaves turning pale may be consistent with nitrogen stress. Interveinal yellowing in younger leaves can be associated with iron stress.</p></article>
            <article className="card"><span className="step">02 / CHECK</span><h3>Read the field context.</h3><p className="muted">Consider soil pH, drainage, water regime, cultivar, crop stage, season, and recent fertilizer history.</p></article>
            <article className="card"><span className="step">03 / VERIFY</span><h3>Test before treating.</h3><p className="muted">Soil nutrient availability is not the same as plant nutrient status. Use soil or plant diagnostics and local extension guidance before changing inputs.</p></article>
          </div>
          <aside className={styles.callout}><strong>A map is a starting point, not a diagnosis.</strong><p>These regional visuals cannot confirm a deficiency in an individual plant. pH, bicarbonate, water management, variety, and crop stage can all change nutrient availability and symptoms.</p></aside>
        </section>

        <section id="sources" className={`section ${styles.sources}`}>
          <div><div className="eyebrow">Research record</div><h2>Sources named in the supplied materials.</h2></div>
          <div className="card">
            <p className="muted">The visuals refer to Soil Health Card data, SoilGrids 2.0, ICAR-IISS / AICRP surveys, and ICAR-IIRR rice-variety information. The supplied Word document contains the longer nitrogen and iron reference and is available to download.</p>
            <a className="btn" href="/research/nitrogen-iron-rice-reference.docx" download>Download the Word reference ↓</a>
            <p className={`muted ${styles.disclaimer}`}>The summary figures and source descriptions are carried over from the provided project materials. Check the original dataset definitions, dates, and methods before citing them or using them for farm decisions.</p>
          </div>
        </section>
      </main>

      <footer className="wrap footer"><b>ricenlyzer®</b><span>Regional context supports field assessment; it does not replace it.</span><Link href="/about">About Ricenlyzer</Link></footer>
    </>
  );
}
