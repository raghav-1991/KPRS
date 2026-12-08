import { useState } from 'react';
import { company, services } from '@/data/kprs';
import { BlurText, Eyebrow, ShimmerButton } from '@/components/effects';
import IdCardLanyard from '@/components/ui/IdCardLanyard';

/*
 * Our Services – one ID card on a lanyard per service (21st.dev "id-card-lanyard").
 * Front: KPRS brand, service photo, name, details. Drag a card to swing it; tap / click (or Enter)
 * to flip it: the back has the description, the service phone / email and "Send Enquiry".
 * Desktop: three cards side by side; phones: a swipeable row.
 * (The earlier collapsing-cards accordion and 3-card grid versions are in git history.)
 */

const serviceDesk = company.contacts.find((c) => c.label === 'Service');
const contacts = serviceDesk
  ? [
      { icon: 'bi-telephone', label: serviceDesk.phones[0].label, href: serviceDesk.phones[0].href },
      { icon: 'bi-envelope', label: serviceDesk.email, href: `mailto:${serviceDesk.email}` },
    ]
  : [];

export default function HomeServices() {
  const [touched, setTouched] = useState(false);
  const onInteract = () => setTouched(true);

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

          <p className={`k-idcards-hint${touched ? ' is-hidden' : ''}`} aria-hidden="true">
            <i className="bi bi-arrows-move"></i> Drag a card to swing it · tap to flip for details
          </p>

          <div className="k-idcards">
            {services.map((s, i) => (
              <IdCardLanyard
                key={s.title}
                name={s.short || s.title}
                role={s.card?.role}
                summary={s.card?.summary}
                pillars={s.card?.pillars}
                photo={s.card?.photo || s.photo || s.image}
                photoPosition={s.card?.photoPosition || s.photoPosition}
                photoAlt={s.title}
                details={[
                  { label: 'Service No', value: s.card?.code },
                  { label: 'Coverage', value: s.card?.coverage },
                  { label: 'Base', value: 'Bengaluru' },
                ]}
                footer={s.tags.map((t) => t.label).join(' · ')}
                idNumber={s.card?.code}
                text={s.text}
                contacts={contacts}
                cta={{ label: 'Send Enquiry', to: '/contact' }}
                size={1.25}
                swingIn={[7, -5, 6][i % 3]}
                onInteract={onInteract}
              />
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
