import { Link } from 'react-router-dom';
import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, PageHero, SectionHead } from '@/components/page';
import { FeatureTiles, StatTiles } from '@/components/page/more';
import { BorderBeam, Marquee, SpotlightCard } from '@/components/effects';
import { ScrollRevealText } from '@/components/effects/inner';
import { LiquidGlassButton, NumberRoll, useContainerScroll } from '@/components/effects/about';
import leadershipPhoto from '@/assets/images/kprs/about-leadership.webp'; // 960×1200 portrait crop, 120 KB
import { aboutPage as a, moreBanners } from '@/data/morePages';
import { clients } from '@/data/kprs';

// Content from the KPRS company profile (KPRS INTRO - 2.pdf); quality policy from https://kprs.in/about.php
// Effects (21st.dev, adapted to the glass theme): container scroll + parallax photo, number roll stats,
// spotlight cards, orbiting values, liquid glass button, client logo marquee – see components/effects/about.jsx
export default function AboutPage() {
  const stackRef = useContainerScroll();
  const half = Math.ceil(clients.length / 2);
  return (
    <GlassPage>
      <PageHero eyebrow="Company" title="About Us" highlight={['Us']} text={a.heroText} image={moreBanners.about} />

      {/* 1. About us */}
      <section className="section-lg">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-6 order-lg-2" data-cue="slideInRight">
              <div className="k-about-stack" ref={stackRef}>
                <div className="k-media-frame">
                  <img src={a.sideImage} alt={a.sideImageAlt} width="1200" height="780" style={{ aspectRatio: a.sideImageRatio }} />
                  <BorderBeam />
                </div>
                <div className="k-about-badge k-panel">
                  <strong>
                    <NumberRoll value={1992} />
                  </strong>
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
          <p className="k-about-belief" data-cue="fadeIn">
            <i className="bi bi-quote" aria-hidden="true"></i>
            {a.belief}
          </p>
        </div>
      </section>

      {/* 2. Manufacturing capabilities */}
      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <SectionHead
              eyebrow="Our Manufacturing Capabilities"
              title="Transformer Manufacturing Range"
              highlight={['Range']}
              text={a.capabilities.text.join(' ')}
              center
            />
            <StatTiles stats={a.stats} roll />
            <h3 className="k-sub-title text-center">Our product range</h3>
            <div className="k-range-grid" data-cues="slideInUp">
              {a.capabilities.range.map((r) => {
                const inner = (
                  <>
                    <span className="k-icon-badge">
                      <i className={`bi ${r.icon}`}></i>
                    </span>
                    <span className="k-range-name">{r.label}</span>
                    {r.to && <i className="bi bi-arrow-up-right k-range-go" aria-hidden="true"></i>}
                  </>
                );
                return r.to ? (
                  <Link to={r.to} className="k-range-item" key={r.label}>
                    {inner}
                  </Link>
                ) : (
                  <div className="k-range-item" key={r.label}>
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why choose Kiran Power */}
      <section className="section-lg">
        <div className="container">
          <SectionHead eyebrow="Why choose us" title="Why Choose Kiran Power?" highlight={['Kiran', 'Power?']} text={a.whyIntro} center />
          <div className="k-why-grid" data-cues="slideInUp">
            {a.why.map((w, i) => (
              <SpotlightCard className="k-bento-item k-why-item" key={w.title}>
                <span className="k-bento-num">{String(i + 1).padStart(2, '0')}</span>
                <span className={`k-icon-badge ${i % 3 === 1 ? 'is-orange' : ''}`}>
                  <i className={`bi ${w.icon}`}></i>
                </span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Leadership */}
      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <div className="row g-5 align-items-center">
              <div className="col-12 col-lg-4" data-cue="slideInLeft">
                <div className="k-director-card">
                  <figure className="k-director-photo">
                    <img
                      src={leadershipPhoto}
                      alt={`${a.directors.join(' and ')} at the KPRS factory, in front of a KPRS power transformer`}
                      width="960"
                      height="1200"
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  {a.directors.map((d) => (
                    <strong key={d}>{d}</strong>
                  ))}
                  <span>Directors</span>
                </div>
              </div>
              <div className="col-12 col-lg-8">
                <SectionHead eyebrow="Leadership" title={a.leadership.title} highlight={['Trust']} className="mb-3" />
                {a.leadership.text.map((p) => (
                  <ScrollRevealText text={p} className="k-lead k-quote-text" key={p.slice(0, 24)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Vision, mission & values */}
      <section className="section-lg">
        <div className="container">
          <SectionHead eyebrow="Purpose" title="Our Vision, Mission & Values" highlight={['Values']} center />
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
          <h3 className="k-sub-title text-center">Our Core Values</h3>
          <div className="k-values" data-cues="slideInUp">
            {a.values.map((v) => (
              <div className="k-value" key={v.title}>
                <i className={`bi ${v.icon}`} aria-hidden="true"></i>
                <span>{v.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Quality assurance & certifications */}
      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <div className="row g-5 align-items-center">
              <div className="col-12 col-lg-6">
                <SectionHead eyebrow="Quality" title="Quality Assurance & Certifications" highlight={['Certifications']} className="mb-3" />
                {a.quality.text.map((p) => (
                  <p className="k-lead" key={p.slice(0, 24)}>
                    {p}
                  </p>
                ))}
              </div>
              <div className="col-12 col-lg-6">
                <p className="k-cred-label">Our quality credentials include:</p>
                <div className="k-creds" data-cues="slideInUp">
                  {a.quality.credentials.map((c) => (
                    <SpotlightCard className="k-cred" key={c.code} tilt>
                      <span className="k-cred-code">{c.code}</span>
                      <span className="k-cred-text">{c.text}</span>
                    </SpotlightCard>
                  ))}
                </div>
              </div>
            </div>

            <h3 className="k-sub-title text-center">Our Quality Policy</h3>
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

      {/* 7. Industries & customers */}
      <section className="section-lg">
        <div className="container">
          <SectionHead
            eyebrow="Who we serve"
            title="Industries & Customers We Serve"
            highlight={['Customers']}
            text={a.industries.text}
            center
          />
          <FeatureTiles items={a.industries.sectors} />
          <div className="k-app-row k-customers" data-cue="fadeIn">
            <span className="k-app-label">Our target customers include</span>
            {a.industries.customers.map((c) => (
              <span className="k-chip" key={c}>
                <i className="bi bi-check2-circle"></i>
                {c}
              </span>
            ))}
          </div>
          <div className="k-clients-rows k-about-clients" aria-label="Some of our clients">
            {[clients.slice(0, half), clients.slice(half)].map((row, r) => (
              <Marquee key={r} reverse={r === 1} duration={55}>
                {row.map((c) => (
                  <div className="k-client-logo" key={c.src}>
                    <img src={c.src} alt={c.alt} loading="lazy" />
                  </div>
                ))}
              </Marquee>
            ))}
          </div>
          <p className="k-reach">
            <i className="bi bi-globe2" aria-hidden="true"></i>
            {a.industries.reach}
          </p>
          <div className="text-center mt-4">
            <LiquidGlassButton to="/infrastructure">Infrastructure &amp; Facility</LiquidGlassButton>
          </div>
        </div>
      </section>

      <CtaBand title={a.cta.title} text={a.cta.text} />
    </GlassPage>
  );
}
