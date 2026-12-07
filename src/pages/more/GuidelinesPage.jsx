import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, PageHero, SectionHead } from '@/components/page';
import { OtherProducts } from '@/components/page/more';
import { BorderBeam, ShimmerButton, SpotlightCard } from '@/components/effects';
import { certificatePage, guidelinesPage as gl, moreBanners } from '@/data/morePages';

// Content from https://kprs.in/guidelines.php (+ standards named on power.php, dry.php, process.php)
export default function GuidelinesPage() {
  return (
    <GlassPage>
      <PageHero
        eyebrow="Products"
        title="Standard and Guidelines"
        highlight={['Guidelines']}
        text={gl.intro}
        image={moreBanners.guidelines}
      />

      {/* Three standards */}
      <section className="section-lg">
        <div className="container">
          <SectionHead eyebrow="Standards" title="Energy Efficient by Design" highlight={['Efficient']} center />
          <div className="row g-4" data-cues="slideInUp">
            {gl.standards.map((s, i) => (
              <div className="col-12 col-md-4" key={s.code}>
                <SpotlightCard className="k-std-card" tilt>
                  <span className="k-std-code">{s.code}</span>
                  <span className={`k-icon-badge ${i === 1 ? 'is-orange' : ''}`}>
                    <i className={`bi ${s.icon}`}></i>
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  {i === 1 && <BorderBeam />}
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testing + related standards */}
      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <div className="row g-5 align-items-center">
              <div className="col-12 col-lg-6" data-cue="slideInLeft">
                <div className="k-media-frame">
                  <img src={gl.testing} alt="Transformer testing at KPRS" loading="lazy" />
                  <BorderBeam />
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <SectionHead
                  eyebrow="Compliance"
                  title="Tested to Standard"
                  highlight={['Standard']}
                  text="All transformers manufactured are subjected to 100% routine testing as per IS 2026 and IS 1180. Test reports and certificates for each KPRS transformer are made available to the customers."
                  className="mb-4"
                />
                <div className="k-spec-table is-compact" data-cues="fadeIn">
                  {gl.related.map((r) => (
                    <div className="k-spec-row" key={r.code}>
                      <span className="k-spec-label">{r.code}</span>
                      <span className="k-spec-value">{r.text}</span>
                    </div>
                  ))}
                </div>
                <div className="k-page-actions">
                  <ShimmerButton href="/certificates">View Certificates</ShimmerButton>
                  <a className="k-hs-ghost" href={certificatePage.pdf} target="_blank" rel="noopener noreferrer">
                    <i className="bi bi-file-earmark-pdf"></i>
                    BIS &amp; BEE Certificate
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OtherProducts current="standards" />
      <CtaBand />
    </GlassPage>
  );
}
