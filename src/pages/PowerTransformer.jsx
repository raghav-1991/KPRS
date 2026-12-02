import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, PageHero, SectionHead } from '@/components/page';
import { BorderBeam, ShimmerButton, SpotlightCard } from '@/components/effects';
import { banners, powerTransformer as pt } from '@/data/pages';

export default function PowerTransformer() {
  return (
    <GlassPage>
      <PageHero
        eyebrow="Products"
        title="Power Transformer"
        highlight={['Transformer']}
        text="Engineered for high-capacity power applications – up to 50 MVA and 220 kV class, custom-built for your project."
        image={banners.power}
      />

      {/* Overview */}
      <section className="section-lg">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-6" data-cue="slideInLeft">
              <div className="k-media-frame">
                <img src={pt.image} alt="KPRS power transformer" />
                <BorderBeam />
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <SectionHead eyebrow="Overview" title="Power Transformer" highlight={['Transformer']} className="mb-3" />
              {pt.intro.map((p) => (
                <p className="k-lead" key={p.slice(0, 24)}>
                  {p}
                </p>
              ))}
              <div className="k-highlight-row" data-cues="slideInUp">
                {pt.highlights.map((h) => (
                  <div className="k-highlight" key={h.label}>
                    <strong>
                      {h.value} <small>{h.unit}</small>
                    </strong>
                    <span>{h.label}</span>
                  </div>
                ))}
              </div>
              <div className="k-page-actions">
                <ShimmerButton href="/contact">Send Enquiry</ShimmerButton>
                <a className="k-hs-ghost" href={pt.certificate} target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-file-earmark-pdf"></i>
                  BIS &amp; BEE Certificate
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <SectionHead eyebrow="Power Transformer" title="Description" highlight={['Description']} center />
            <div className="k-spec-table" data-cues="fadeIn">
              {pt.specs.map((s) => (
                <div className="k-spec-row" key={s.label}>
                  <span className="k-spec-label">{s.label}</span>
                  <span className="k-spec-value">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Accessories */}
      <section className="section-lg">
        <div className="container">
          <SectionHead eyebrow="Power Transformer" title="Accessories" highlight={['Accessories']} center />
          <div className="row g-4" data-cues="slideInUp">
            <div className="col-12 col-lg-6">
              <SpotlightCard className="k-acc-card">
                <h3>
                  <span className="k-icon-badge">
                    <i className="bi bi-check2-square"></i>
                  </span>
                  Standard Accessories
                </h3>
                <ul className="k-acc-list">
                  {pt.standardAccessories.map((a) => (
                    <li key={a}>
                      <i className="bi bi-check-circle-fill"></i>
                      {a}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </div>
            <div className="col-12 col-lg-6">
              <SpotlightCard className="k-acc-card">
                <h3>
                  <span className="k-icon-badge is-orange">
                    <i className="bi bi-plus-square"></i>
                  </span>
                  Optional Accessories
                </h3>
                <ul className="k-acc-list is-optional">
                  {pt.optionalAccessories.map((a) => (
                    <li key={a}>
                      <i className="bi bi-plus-circle-fill"></i>
                      {a}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <SectionHead eyebrow="Gallery" title="Power Transformer" highlight={['Transformer']} center />
            <div className="k-gallery" data-cues="slideInUp">
              {pt.gallery.map((g) => (
                <figure className="k-gallery-item" key={g.src}>
                  <img src={g.src} alt={g.alt} loading="lazy" />
                  <figcaption>{g.alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </GlassPage>
  );
}
