import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, PageHero, SectionHead } from '@/components/page';
import { HighlightRow, LightboxGallery } from '@/components/page/more';
import { BorderBeam, Marquee, SpotlightCard } from '@/components/effects';
import { infrastructurePage as inf, moreBanners } from '@/data/morePages';

function EquipmentList({ items, icon, accent = '' }) {
  return (
    <ul className={`k-equip ${accent}`} data-cues="fadeIn">
      {items.map((m, i) => (
        <li key={m}>
          <span className="k-equip-num">{String(i + 1).padStart(2, '0')}</span>
          <i className={`bi ${icon}`}></i>
          {m}
        </li>
      ))}
    </ul>
  );
}

// Content from https://kprs.in/infrastructure.php
export default function InfrastructurePage() {
  return (
    <GlassPage>
      <PageHero
        eyebrow="Company"
        title="Infrastructure & Facility"
        highlight={['Facility']}
        text="In-house design, manufacturing and testing under one roof at Bommasandra Industrial Area, Bengaluru."
        image={moreBanners.infrastructure}
      />

      {/* Overview */}
      <section className="section-lg">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-6" data-cue="slideInLeft">
              <div className="k-media-frame">
                <img src={inf.image} alt={inf.imageAlt} width="1200" height="780" style={{ aspectRatio: inf.imageRatio }} />
                <BorderBeam />
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <SectionHead eyebrow="Manufacturing" title="Our Facility" highlight={['Facility']} className="mb-3" />
              {inf.intro.map((p) => (
                <p className="k-lead" key={p.slice(0, 24)}>
                  {p}
                </p>
              ))}
              <HighlightRow items={inf.highlights} />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <SectionHead eyebrow="Capabilities" title="Design to Dispatch" highlight={['Dispatch']} center />
            <div className="k-cap-grid" data-cues="slideInUp">
              {inf.features.map((f) => (
                <SpotlightCard className="k-cap-card" key={f.title}>
                  <span className="k-cap-media">
                    <img src={f.image} alt="" loading="lazy" />
                  </span>
                  <span className="k-cap-body">
                    <span className="k-icon-badge">
                      <i className={`bi ${f.icon}`}></i>
                    </span>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </span>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facility photos */}
      <section className="section-lg pb-0">
        <div className="container">
          <SectionHead eyebrow="Gallery" title="Inside Our Facility" highlight={['Facility']} center />
          <LightboxGallery items={inf.gallery} ratio="16 / 9" className="is-facility" />
        </div>
      </section>

      {/* Machinery + test equipment */}
      <section className="section-lg">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-lg-6">
              <SpotlightCard className="k-acc-card">
                <h3>
                  <span className="k-icon-badge">
                    <i className="bi bi-gear-wide-connected"></i>
                  </span>
                  Plant &amp; Machinery
                  <span className="k-count-pill">{inf.machinery.length}</span>
                </h3>
                <EquipmentList items={inf.machinery} icon="bi-check-circle-fill" />
              </SpotlightCard>
            </div>
            <div className="col-12 col-lg-6">
              <SpotlightCard className="k-acc-card">
                <h3>
                  <span className="k-icon-badge is-orange">
                    <i className="bi bi-speedometer2"></i>
                  </span>
                  Test &amp; Measuring Equipment
                  <span className="k-count-pill is-orange">{inf.testing.length}</span>
                </h3>
                <EquipmentList items={inf.testing} icon="bi-check-circle-fill" accent="is-orange" />
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment marquee */}
      <section className="k-equip-marquee" aria-hidden="true">
        <Marquee duration={50}>
          {inf.machinery.map((m) => (
            <span className="k-chip k-chip-lg" key={m}>
              <i className="bi bi-gear"></i>
              {m}
            </span>
          ))}
        </Marquee>
        <Marquee duration={55} reverse>
          {inf.testing.map((m) => (
            <span className="k-chip k-chip-lg is-orange" key={m}>
              <i className="bi bi-lightning-charge"></i>
              {m}
            </span>
          ))}
        </Marquee>
      </section>

      <CtaBand />
    </GlassPage>
  );
}
