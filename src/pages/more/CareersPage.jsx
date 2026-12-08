import { useState } from 'react';
import GlassPage from '@/components/layout/GlassPage';
import { PageHero, SectionHead } from '@/components/page';
import { FeatureTiles } from '@/components/page/more';
import { SpotlightCard } from '@/components/effects';
import { company } from '@/data/kprs';
import { careersPage as cr, moreBanners } from '@/data/morePages';

/*
 * No form backend yet (same as the contact page): the form opens the visitor's email app
 * with the application ready to send to the address shown on kprs.in/careers.php.
 */
function ApplicationForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', position: cr.positions[0], experience: '', message: '' });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Area of interest: ${form.position}`,
      `Experience: ${form.experience}`,
      '',
      form.message,
      '',
      '(Please attach your CV to this email.)',
    ].join('\n');
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`Job application – ${form.position}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="k-form" onSubmit={submit}>
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label className="k-field">
            <span>Full name *</span>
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
            <span>Phone *</span>
            <input type="tel" required value={form.phone} onChange={set('phone')} autoComplete="tel" />
          </label>
        </div>
        <div className="col-12 col-md-6">
          <label className="k-field">
            <span>Experience</span>
            <input type="text" value={form.experience} onChange={set('experience')} placeholder="e.g. 3 years, Fresher" />
          </label>
        </div>
        <div className="col-12">
          <label className="k-field">
            <span>Area of interest</span>
            <select value={form.position} onChange={set('position')}>
              {cr.positions.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="col-12">
          <label className="k-field">
            <span>About you</span>
            <textarea rows="4" value={form.message} onChange={set('message')} placeholder="Qualification, current role, skills…"></textarea>
          </label>
        </div>
      </div>
      <div className="k-form-foot">
        <button type="submit" className="k-btn">
          <span className="k-btn-shimmer" aria-hidden="true"></span>
          <span className="k-btn-label">Apply Now</span>
          <i className="bi bi-send k-btn-icon" aria-hidden="true"></i>
        </button>
        <p className="k-form-note" aria-live="polite">
          {sent ? 'Your email app should now be open – remember to attach your CV.' : 'Opens your email app – attach your CV before sending.'}
        </p>
      </div>
    </form>
  );
}

// Based on https://kprs.in/careers.php (the page lists no openings)
export default function CareersPage() {
  return (
    <GlassPage>
      <PageHero eyebrow="Join us" title="Careers" highlight={['Careers']} text={cr.intro} image={moreBanners.careers} />

      <section className="section-lg">
        <div className="container">
          <SectionHead eyebrow="Why KPRS" title="Grow With Us" highlight={['Grow']} center />
          <FeatureTiles items={cr.reasons} />
        </div>
      </section>

      <section className="section-box">
        <div className="section-lg k-panel">
          <div className="container">
            <SectionHead eyebrow="Teams" title="Where You Could Work" highlight={['Work']} center />
            <div className="k-area-grid" data-cues="slideInUp">
              {cr.areas.map((a) => (
                <SpotlightCard className="k-area-card" key={a.title} tilt>
                  <img src={a.image} alt="" loading="lazy" />
                  <span className="k-area-veil" aria-hidden="true"></span>
                  <span className="k-area-title">
                    <i className={`bi ${a.icon}`}></i>
                    {a.title}
                  </span>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-lg">
        <div className="container">
          <div className="row g-4 g-xl-5">
            <div className="col-12 col-lg-5">
              <SectionHead eyebrow="Openings" title="Current Openings" highlight={['Openings']} className="mb-4" />
              <SpotlightCard className="k-openings-card">
                <span className="k-icon-badge is-orange">
                  <i className="bi bi-briefcase"></i>
                </span>
                <p>{cr.openingsNote}</p>
                <a className="k-contact-mail" href={`mailto:${company.email}?subject=${encodeURIComponent('Job application')}`}>
                  <i className="bi bi-envelope"></i>
                  {company.email}
                </a>
              </SpotlightCard>
            </div>
            <div className="col-12 col-lg-7">
              <div className="k-form-card k-panel" data-cue="fadeIn">
                <h2 className="k-form-title">Send your application</h2>
                <ApplicationForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </GlassPage>
  );
}
