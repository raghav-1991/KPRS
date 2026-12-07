import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, PageHero, SectionHead } from '@/components/page';
import { FeatureTiles, StatTiles } from '@/components/page/more';
import { BorderBeam, ShimmerButton, SpotlightCard } from '@/components/effects';
import { aboutPage as a, moreBanners } from '@/data/morePages';

// Content from https://kprs.in/about.php
export default function AboutPage() {
  return (
    <GlassPage>
      <PageHero
        eyebrow="Company"
        title="About Us"
        highlight={['Us']}
        text="Kiran Power Rectification Services Pvt. Ltd. – designing, manufacturing and servicing transformers in Bengaluru since 1992."
        image={moreBanners.about}
      />

      {/* Who we are */}
      <section className="section-lg">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-6 order-lg-2" data-cue="slideInRight">
              <div className="k-about-stack">
                <div className="k-media-frame">
                  <img src={a.sideImage} alt="KPRS manufacturing facility, Bommasandra, Bengaluru" />
                  <BorderBeam />
                </div>
                <div className="k-about-badge k-panel">
                  <strong>1992</strong>
                  <span>Established</span>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <SectionHead eyebrow="Who we are" title="Transformer Manufacturing House" highlight={['Manufacturing']} className="mb-3" />
              {a.intro.map((p) => (
                <p className="k-lead" key={p.slice(0, 24)}>
                  {p}
                </p>
              ))}
              <div className="k-chip-row" data-cues="fadeIn">
                {a.badges.map((b) => (
                  <span className="k-chip" key={b}>
                    <i className="bi bi-patch-check-fill"></i>
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <StatTiles stats={a.stats} className="mt-5" />
        </div>
      </section>

      {/* Director's message */}
      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <div className="row g-5 align-items-center">
              <div className="col-12 col-lg-4" data-cue="slideInLeft">
                <div className="k-director-card">
                  <span className="k-director-mark" aria-hidden="true">
                    <i className="bi bi-quote"></i>
                  </span>
                  <strong>{a.director.name}</strong>
                  <span>{a.director.role}</span>
                </div>
              </div>
              <div className="col-12 col-lg-8">
                <SectionHead eyebrow="Leadership" title="Director's Message" highlight={['Message']} className="mb-3" />
                {a.director.message.map((p) => (
                  <p className="k-lead k-quote-text" key={p.slice(0, 24)}>
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="section-lg">
        <div className="container">
          <SectionHead eyebrow="Purpose" title="Vision & Mission" highlight={['Mission']} center />
          <div className="row g-4" data-cues="slideInUp">
            {[
              { icon: 'bi-eye', title: 'Our Vision', text: a.vision },
              { icon: 'bi-bullseye', title: 'Our Mission', text: a.mission },
            ].map((v, i) => (
              <div className="col-12 col-md-6" key={v.title}>
                <SpotlightCard className="k-vm-card">
                  <span className={`k-icon-badge ${i ? 'is-orange' : ''}`}>
                    <i className={`bi ${v.icon}`}></i>
                  </span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                  <BorderBeam />
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality policy – bento grid */}
      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <SectionHead
              eyebrow="ISO 9001"
              title="Quality Policy"
              highlight={['Policy']}
              text="KPRS is committed to manufacturing, designing, testing and servicing transformers that meet our customers' needs, guided by eight commitments."
              center
            />
            <div className="k-bento" data-cues="slideInUp">
              {a.qualityPolicy.map((q, i) => (
                <SpotlightCard className={`k-bento-item k-bento-${i}`} key={q.title}>
                  <span className="k-bento-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="k-icon-badge">
                    <i className={`bi ${q.icon}`}></i>
                  </span>
                  <h3>{q.title}</h3>
                  <p>{q.text}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section-lg">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Our Principles" highlight={['Principles']} center />
          <FeatureTiles items={a.principles} />
          <div className="text-center mt-5">
            <ShimmerButton href="/infrastructure">Infrastructure &amp; Facility</ShimmerButton>
          </div>
        </div>
      </section>

      <CtaBand />
    </GlassPage>
  );
}
