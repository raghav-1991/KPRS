import { services } from '@/data/kprs';
import { BlurText, BorderBeam, Eyebrow, ShimmerButton, SpotlightCard } from '@/components/effects';

export default function HomeServices() {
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
                Established in 1992, KPRS keeps your transformers running – ensuring continuous and uninterrupted power supply through maintenance,
                repairs and annual maintenance contracts.
              </p>
            </div>
          </div>

          <div className="row g-4" data-cues="slideInUp">
            {services.map((service, i) => (
              <div className="col-12 col-md-6 col-lg-4" key={service.title}>
                <SpotlightCard className={`k-service-card${i === 1 ? ' is-featured' : ''}`}>
                  {i === 1 && <BorderBeam />}
                  <div className="k-service-img">
                    <img src={service.image} alt={service.title} loading="lazy" />
                  </div>
                  <div className="k-service-body">
                    <span className="k-icon-badge k-service-icon">
                      <i className={`bi ${service.icon}`}></i>
                    </span>
                    <h4>{service.title}</h4>
                    <p>{service.text}</p>
                    <ShimmerButton size="sm">Send Enquiry</ShimmerButton>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
