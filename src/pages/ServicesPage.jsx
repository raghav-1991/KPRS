import { Link } from 'react-router-dom';
import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, SectionHead } from '@/components/page';
import { ShimmerButton, SpotlightCard, Tags } from '@/components/effects';
import ServicesGlance from '@/components/page/ServicesGlance';
import { services } from '@/data/kprs';
import { serviceFeatures } from '@/data/pages';
import { servicePages, servicePath } from '@/data/servicePages';

// Content from https://kprs.in/services.php (images: the home page service photos)
export default function ServicesPage() {
  return (
    <GlassPage>
      {/* page title for search engines and screen readers (no visible hero) */}
      <h1 className="visually-hidden">Services</h1>

      {/* Services at a glance: glass folders that open onto each service below */}
      <ServicesGlance />

      {/* Services named on services.php */}
      <section className="section-lg">
        <div className="container">
          <div className="k-feature-grid is-3" data-cues="slideInUp">
            {serviceFeatures.map((f) => (
              <SpotlightCard className="k-feature" key={f.title}>
                <span className="k-icon-badge">
                  <i className={`bi ${f.icon}`}></i>
                </span>
                <h2 className="k-feature-title">{f.title}</h2>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Service details */}
      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <SectionHead title="Repairs · AMC" highlight={['AMC']} center />
            <div className="k-zigzag">
              {services.map((s, i) => (
                <article className={`k-zz-item${i % 2 ? ' is-reverse' : ''}`} key={s.title} id={`service-${s.short.toLowerCase()}`}>
                  <div className="k-zz-media" data-cue={i % 2 ? 'slideInRight' : 'slideInLeft'}>
                    <img src={s.image} alt={s.title} loading="lazy" />
                  </div>
                  <div className="k-zz-body" data-cue="fadeIn">
                    <span className="k-icon-badge">
                      <i className={`bi ${s.icon}`}></i>
                    </span>
                    <Tags tags={s.tags} className="mt-3" />
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <div className="k-page-actions">
                      <ShimmerButton size="sm" href="/contact">
                        Send Enquiry
                      </ShimmerButton>
                      <Link className="k-hs-ghost" to={servicePath(servicePages[i].slug)}>
                        View details
                        <i className="bi bi-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </GlassPage>
  );
}
