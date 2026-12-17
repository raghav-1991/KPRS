import { Link } from 'react-router-dom';
import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, SectionHead } from '@/components/page';
import { FeatureTiles } from '@/components/page/more';
import { BorderBeam, ShimmerButton, SpotlightCard, Tags } from '@/components/effects';
import { contactPage } from '@/data/pages';
import { servicePages, servicePath } from '@/data/servicePages';

/**
 * One service (Maintenance Services, Repairs, AMC) – /services/<slug>. Content in data/servicePages.js.
 * Intro with photo, what the service covers, how it works, key facts and the other two services.
 */
export default function ServiceDetailPage({ slug }) {
  const page = servicePages.find((p) => p.slug === slug) || servicePages[0];
  const s = page.service;
  const others = servicePages.filter((p) => p !== page);

  return (
    <GlassPage>
      {/* page title for search engines and screen readers (the section title below shows it) */}
      <h1 className="visually-hidden">{page.title}</h1>

      {/* 1. Intro */}
      <section className="section-lg">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-5 order-lg-2" data-cue="slideInRight">
              <div className="k-media-frame k-svc-photo">
                <img src={s.photo} alt={page.title} style={{ objectPosition: page.photoPos }} />
                <BorderBeam />
              </div>
            </div>
            <div className="col-12 col-lg-7">
              <span className="k-icon-badge">
                <i className={`bi ${s.icon}`}></i>
              </span>
              <Tags tags={s.tags} className="mt-3" />
              <SectionHead title={page.title} highlight={page.highlight} className="mb-3 mt-2" />
              {page.intro.map((p) => (
                <p className="k-lead" key={p.slice(0, 24)}>
                  {p}
                </p>
              ))}
              <div className="k-page-actions">
                <ShimmerButton href="/contact">Send Enquiry</ShimmerButton>
                <a className="k-hs-ghost" href={contactPage.officePhone.href}>
                  <i className="bi bi-telephone"></i>
                  {contactPage.officePhone.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What the service covers */}
      <section className="section-lg pt-0">
        <div className="container">
          <SectionHead title={page.includedTitle} highlight={[page.includedTitle.split(' ').pop()]} center />
          <div className="k-why-grid" data-cues="slideInUp">
            {page.included.map((w, i) => (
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

      {/* 3. How it works + key facts */}
      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <SectionHead title="How It Works" highlight={['Works']} center />
            <FeatureTiles items={page.steps.map((st, i) => ({ ...st, title: `${i + 1}. ${st.title}` }))} />
            <div className="k-spec-table is-compact k-svc-facts" data-cues="fadeIn">
              {page.facts.map((f) => (
                <div className="k-spec-row" key={f.label}>
                  <span className="k-spec-label">{f.label}</span>
                  <span className="k-spec-value">{f.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Other services */}
      <section className="section-lg">
        <div className="container">
          <SectionHead title="Other Services" highlight={['Services']} center />
          <div className="k-other-products k-svc-others" data-cues="slideInUp">
            {others.map((o) => (
              <Link to={servicePath(o.slug)} className="k-op-card" key={o.slug}>
                <span className="k-op-media">
                  <img src={o.service.photo} alt={o.title} loading="lazy" style={{ objectPosition: o.photoPos }} />
                </span>
                <span className="k-op-body">
                  <span>{o.title}</span>
                  <i className="bi bi-arrow-up-right"></i>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </GlassPage>
  );
}
