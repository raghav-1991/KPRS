import { useEffect, useState } from 'react';
import { testimonials } from '@/data/kprs';
import { BlurText, Eyebrow } from '@/components/effects';

const DELAY = 6000;

const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/** Stacked testimonial cards: the active card sits in front, the next two peek out behind it. */
export default function HomeTestimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(() => setActive((a) => (a + 1) % count), DELAY);
    return () => clearTimeout(id);
  }, [active, paused, count]);

  return (
    <section className="section-box">
      <div className="section-lg k-panel k-testimonials">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-5">
              <Eyebrow>Testimonials</Eyebrow>
              <BlurText text="What Our Clients Say" className="k-section-title mt-3" highlight={['Clients']} />
              <p className="k-lead">Feedback from the utilities, builders and industries we have served since 1992.</p>
              <div className="k-testimonial-nav">
                <button type="button" className="k-round-btn" onClick={() => setActive((a) => (a - 1 + count) % count)} aria-label="Previous testimonial">
                  <i className="bi bi-arrow-left"></i>
                </button>
                <button type="button" className="k-round-btn" onClick={() => setActive((a) => (a + 1) % count)} aria-label="Next testimonial">
                  <i className="bi bi-arrow-right"></i>
                </button>
                <span className="k-testimonial-count">
                  {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
              </div>
            </div>

            <div className="col-12 col-lg-7">
              <div className="k-testimonial-stack" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
                {testimonials.map((t, i) => {
                  const pos = (i - active + count) % count; // 0 = front
                  return (
                    <figure className="k-testimonial-card" data-pos={Math.min(pos, 3)} aria-hidden={pos !== 0} key={i}>
                      <i className="bi bi-quote k-testimonial-quote-icon"></i>
                      <blockquote>{t.quote}</blockquote>
                      <figcaption>
                        <span className="k-avatar">{initials(t.name)}</span>
                        <span>
                          <strong>{t.name}</strong>
                          <small>{t.role}</small>
                        </span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
