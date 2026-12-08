import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, SectionHead } from '@/components/page';
import { FeatureTiles, HighlightRow, LightboxGallery, OtherProducts } from '@/components/page/more';
import { BorderBeam, ShimmerButton } from '@/components/effects';
import { certificatePage, productPages } from '@/data/morePages';
import { ClientTicker, ProductionTimeline, TransformerHero } from '@/components/ui/PowerTransformerMotion';

// 3D model and production-timeline copy per product (drying: air drying below 33 kV, see Process page)
const MOTION = {
  furnace: {
    sentence: ['We wind', 'the heavy copper, stack', 'the core, assemble', 'the active part, dry', 'it and test', 'every furnace duty transformer before it leaves the factory.'],
  },
  distribution: {
    sentence: ['We wind', 'the coils, stack', 'the core, assemble', 'the active part, dry', 'it and test', 'every distribution transformer before it leaves the factory.'],
  },
  dry: {
    stages: ['Design', 'Core', 'Winding', 'Assembly', 'Drying', 'Enclosure', 'Testing'],
    sentence: ['We wind', 'the coils, stack', 'the core, assemble', 'the active part, dry', 'the insulation and test', 'every dry type transformer before it leaves the factory.'],
  },
};

/** Shared layout for the Furnace Duty, Dry Type and Distribution transformer pages (same as Power Transformer). */
export default function ProductTemplate({ id }) {
  const p = productPages[id];
  const m = MOTION[id] || {};
  const words = p.title.split(' ');
  return (
    <GlassPage>
      <TransformerHero
        product={id}
        eyebrow={p.eyebrow}
        title={[words.slice(0, -1).join(' '), words[words.length - 1]]}
        text={p.heroText}
        next="#product-overview"
      />
      <ClientTicker />

      {/* Overview */}
      <section className="section-lg" id="product-overview">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-6" data-cue="slideInLeft">
              <div className="k-media-frame">
                <img src={p.image} alt={`KPRS ${p.title.toLowerCase()}`} />
                <BorderBeam />
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <SectionHead eyebrow="Overview" title={p.title} highlight={p.highlight} className="mb-3" />
              {p.intro.map((t) => (
                <p className="k-lead" key={t.slice(0, 24)}>
                  {t}
                </p>
              ))}
              <HighlightRow items={p.highlights} />
              <div className="k-page-actions">
                <ShimmerButton href="/contact">Send Enquiry</ShimmerButton>
                <a className="k-hs-ghost" href={certificatePage.pdf} target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-file-earmark-pdf"></i>
                  BIS &amp; BEE Certificate
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductionTimeline stages={m.stages} sentence={m.sentence} dryingLabel="Drying" />

      {/* Specifications */}
      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <SectionHead eyebrow={p.title} title="Description" highlight={['Description']} center />
            <div className="k-spec-table" data-cues="fadeIn">
              {p.specs.map((s) => (
                <div className="k-spec-row" key={s.label}>
                  <span className="k-spec-label">{s.label}</span>
                  <span className="k-spec-value">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key features */}
      <section className="section-lg">
        <div className="container">
          <SectionHead eyebrow={p.title} title="Key Features" highlight={['Features']} center />
          <FeatureTiles items={p.features} />
          {p.applications && (
            <div className="k-app-row" data-cue="fadeIn">
              <span className="k-app-label">Recommended for</span>
              {p.applications.map((a) => (
                <span className="k-chip" key={a}>
                  <i className="bi bi-building-check"></i>
                  {a}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Gallery */}
      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <SectionHead eyebrow="Gallery" title={p.title} highlight={p.highlight} center />
            <LightboxGallery items={p.gallery} className={p.gallery.length < 4 ? 'is-few' : ''} />
          </div>
        </div>
      </section>

      <OtherProducts current={id} />
      <CtaBand />
    </GlassPage>
  );
}
