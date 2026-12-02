import { services } from '@/data/kprs';
import { BlurText, BorderBeam, Eyebrow, ShimmerButton, SpotlightCard, Tags } from '@/components/effects';
import useInView from '@/hooks/useInView';

export default function HomeServices() {
  const [gridRef, inView] = useInView({ threshold: 0.15 }); // cards blur in when scrolled into view
  return (
    <section className="section-box">
      <div className="section-lg k-panel">
        <div className="container">
          <div className="row g-4 align-items-end k-section-head">
            <div className="col-12 col-lg-6">
              <Eyebrow>What we offer</Eyebrow>
              <BlurText text="Our Services" className="k-section-title mt-3 mb-0" highlight={['Services']} />
            </div>
            <div className="col-12 col-lg-6">
              <p className="k-lead mb-0">
                Our commitment does not end with delivery – long-term partnerships built on dependable servicing, maintenance, repairs and responsive
                technical support.
              </p>
            </div>
          </div>

          <div className="row g-4" ref={gridRef}>
            {services.map((service, i) => (
              <div className="col-12 col-md-6 col-lg-4" key={service.title}>
                <SpotlightCard
                  className={`k-service-card k-kb-card k-kb-in${inView ? ' is-in' : ''}${i === 1 ? ' is-featured' : ''}`}
                  style={{ '--kb-i': i }}
                >
                  {i === 1 && <BorderBeam />}
                  <div className="k-service-img">
                    <img src={service.image} alt={service.title} loading="lazy" />
                  </div>
                  <div className="k-service-body">
                    <span className="k-icon-badge k-service-icon">
                      <i className={`bi ${service.icon}`}></i>
                    </span>
                    <Tags tags={service.tags} />
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <ShimmerButton size="sm" href="/contact">Send Enquiry</ShimmerButton>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
          <div className="k-deck-toggle">
            <ShimmerButton href="/services">View All Services</ShimmerButton>
          </div>
        </div>
      </div>
    </section>
  );
}
