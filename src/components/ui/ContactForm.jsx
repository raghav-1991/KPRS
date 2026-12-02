import { useState } from 'react';
import site from '@/config/site';

const initial = { name: '', email: '', subject: '', message: '' };

/**
 * Contact form – same markup/classes as the template.
 * Posts url-encoded data to `endpoint` (default: site.contactFormEndpoint).
 */
export default function ContactForm({ endpoint = site.contactFormEndpoint }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [sending, setSending] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: false }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim() === '']));
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setSending(true);
    setStatus(null);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(values).toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
      setValues(initial);
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
    }
  };

  const cls = (name) => (errors[name] ? 'error-color' : undefined);

  return (
    <div className="contact-form">
      <form method="post" id="contactform" onSubmit={onSubmit} noValidate>
        <div className="row gx-3 gy-0">
          <div className="col-12 col-md-6">
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Name"
              required
              className={cls('name')}
              value={values.name}
              onChange={onChange}
            />
          </div>
          <div className="col-12 col-md-6">
            <input
              type="email"
              id="email"
              name="email"
              placeholder="E-Mail"
              required
              className={cls('email')}
              value={values.email}
              onChange={onChange}
            />
          </div>
        </div>
        <input
          type="text"
          id="subject"
          name="subject"
          placeholder="Subject"
          required
          className={cls('subject')}
          value={values.subject}
          onChange={onChange}
        />
        <textarea
          name="message"
          id="message"
          placeholder="Message"
          className={cls('message')}
          value={values.message}
          onChange={onChange}
        ></textarea>
        <button className="button button-lg" type="submit" disabled={sending}>
          <span data-text="Send Message">{sending ? 'Sending…' : 'Send Message'}</span>
        </button>
      </form>
      {/* Submit result */}
      <div className="submit-result">
        <span id="success" className={status === 'success' ? 'show-result' : undefined}>
          Thank you! Your Message has been sent.
        </span>
        <span id="error" className={status === 'error' ? 'show-result' : undefined}>
          Something went wrong, Please try again!
        </span>
      </div>
    </div>
  );
}
