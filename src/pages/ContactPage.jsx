import { useState } from 'react';
import GlassPage from '@/components/layout/GlassPage';
import { PageHero } from '@/components/page';
import { BlurText, Eyebrow, SpotlightCard } from '@/components/effects';
import { company } from '@/data/kprs';
import { banners, contactPage } from '@/data/pages';

const TOPICS = [
  { value: 'Sales enquiry', to: 'Sales' },
  { value: 'Service & repairs', to: 'Service' },
  { value: 'AMC (Annual Maintenance)', to: 'Service' },
  { value: 'Other', to: 'Sales' },
];

/*
 * The site has no form backend yet, so the form opens the visitor's email app with the
 * message ready to send (to the Sales or Service address, depending on the topic).
 */
function EnquiryForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: TOPICS[0].value, message: '' });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const team = TOPICS.find((t) => t.value === form.topic)?.to || 'Sales';
    const to = company.contacts.find((c) => c.label === team)?.email || company.email;
    const body = [`Name: ${form.name}`, `Email: ${form.email}`, `Phone: ${form.phone}`, '', form.message].join('\n');
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(`${form.topic} – website enquiry`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="k-form" onSubmit={submit}>
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label className="k-field">
            <span>Your name *</span>
            <input type="text" required value={form.name} onChange={set('name')} autoComplete="name" />
          </label>
        </div>
        <div className="col-12 col-md-6">
          <label className="k-field">
            <span>Email *</span>
            <input type="email" required value={form.email} onChange={set('email')} autoComplete="email" />
          </label>
        </div>
        <div className="col-12 col-md-6">
          <label className="k-field">
            <span>Phone</span>
            <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
          </label>
        </div>
        <div className="col-12 col-md-6">
          <label className="k-field">
            <span>Topic</span>
            <select value={form.topic} onChange={set('topic')}>
              {TOPICS.map((t) => (
                <option key={t.value}>{t.value}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="col-12">
          <label className="k-field">
            <span>Message *</span>
            <textarea rows="5" required value={form.message} onChange={set('message')} placeholder="Tell us about your requirement – rating, voltage class, quantity…"></textarea>
          </label>
        </div>
      </div>
      <div className="k-form-foot">
        <button type="submit" className="k-btn">
          <span className="k-btn-shimmer" aria-hidden="true"></span>
          <span className="k-btn-label">Send Enquiry</span>
          <i className="bi bi-send k-btn-icon" aria-hidden="true"></i>
        </button>
        <p className="k-form-note" aria-live="polite">
          {sent ? 'Your email app should now be open with the message ready to send.' : 'Opens your email app with the message ready to send.'}
        </p>
      </div>
    </form>
  );
}

export default function ContactPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(company.address)}&z=15&output=embed`;
  return (
    <GlassPage>
      <PageHero
        eyebrow="Get in touch"
        title="Contact Us"
        highlight={['Us']}
        text={contactPage.enquiryText}
        image={banners.contact}
      />

      <section className="section-lg">
        <div className="container">
          <div className="row g-4 g-xl-5">
            {/* Contact details */}
            <div className="col-12 col-lg-5">
              <div className="k-contact-cards" data-cues="slideInUp">
                <SpotlightCard className="k-contact-card">
                  <span className="k-icon-badge">
                    <i className="bi bi-geo-alt"></i>
                  </span>
                  <div>
                    <h2 className="k-contact-title">Contact</h2>
                    <p>{company.address}</p>
                    <a href={contactPage.officePhone.href} className="k-contact-line">
                      <i className="bi bi-telephone"></i>
                      {contactPage.officePhone.label}
                    </a>
                  </div>
                </SpotlightCard>
                {company.contacts.map((c) => (
                  <SpotlightCard className="k-contact-card" key={c.label}>
                    <span className={`k-icon-badge${c.label === 'Service' ? ' is-orange' : ''}`}>
                      <i className={`bi ${c.label === 'Service' ? 'bi-tools' : 'bi-briefcase'}`}></i>
                    </span>
                    <div>
                      <h2 className="k-contact-title">{c.label}</h2>
                      <a href={`mailto:${c.email}`} className="k-contact-line">
                        <i className="bi bi-envelope"></i>
                        {c.email}
                      </a>
                      <span className="k-contact-line">
                        <i className="bi bi-telephone"></i>
                        {c.phones.map((p, i) => (
                          <span key={p.href}>
                            {i > 0 && <span className="k-footer-sep">/</span>}
                            <a href={p.href}>{p.label}</a>
                          </span>
                        ))}
                      </span>
                    </div>
                  </SpotlightCard>
                ))}
                <ul className="k-socials">
                  {company.socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                        <i className={`bi ${s.icon}`}></i>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="col-12 col-lg-7">
              <div className="k-form-card k-panel" data-cue="fadeIn">
                <Eyebrow>Quick Enquiry</Eyebrow>
                <BlurText text={contactPage.quoteTitle} className="k-section-title mt-3" highlight={['Quote']} />
                <p className="k-lead mb-4">{contactPage.quoteText}</p>
                <EnquiryForm />
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="k-map" data-cue="fadeIn">
            <iframe
              src={mapSrc}
              title="KPRS location – Bommasandra, Bengaluru"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>
    </GlassPage>
  );
}
