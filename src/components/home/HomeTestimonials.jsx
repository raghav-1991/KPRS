import { useCallback, useEffect, useRef, useState } from 'react';
import { testimonials } from '@/data/kprs';
import { BlurText, Eyebrow } from '@/components/effects';

/*
 * Testimonials – right side is a glass testimonial stack (after the 21st.dev
 * "Glass Testimonial Swiper"): the active card in front, the next cards peeking out
 * above it, smaller and fainter. Drag / swipe the front card, use the arrows on the
 * left or the dots below. Auto-advances every DELAY ms, paused on hover / drag.
 */

const DELAY = 3000; // 3 s per slide
const VISIBLE_BEHIND = 2;
const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, #2f6fd0, #03367e)',
  'linear-gradient(135deg, #ff6a2b, #d93202)',
  'linear-gradient(135deg, #14b8a6, #0e7490)',
  'linear-gradient(135deg, #6366f1, #4338ca)',
  'linear-gradient(135deg, #10b981, #047857)',
];

const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export default function HomeTestimonials() {
  const total = testimonials.length;
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const [drag, setDrag] = useState(null); // { startX, dx } while dragging the front card
  const dragRef = useRef(null);

  const navigate = useCallback((i) => setActive(((i % total) + total) % total), [total]);

  // Auto-advance
  useEffect(() => {
    if (hover || drag) return undefined;
    const id = setTimeout(() => navigate(active + 1), DELAY);
    return () => clearTimeout(id);
  }, [active, hover, drag, navigate]);

  // Drag / swipe the front card (mouse, touch and pen via pointer events)
  useEffect(() => {
    if (!drag) return undefined;
    const onMove = (e) => {
      const next = { ...dragRef.current, dx: e.clientX - dragRef.current.startX };
      dragRef.current = next;
      setDrag(next);
    };
    const onUp = () => {
      const { dx } = dragRef.current;
      if (Math.abs(dx) > 50) navigate(active + (dx < 0 ? 1 : -1));
      dragRef.current = null;
      setDrag(null);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [drag !== null, active, navigate]); // eslint-disable-line react-hooks/exhaustive-deps

  const startDrag = (e, index) => {
    if (index !== active || (e.pointerType === 'mouse' && e.button !== 0)) return;
    dragRef.current = { startX: e.clientX, dx: 0 };
    setDrag(dragRef.current);
  };

  return (
    <section className="section-box">
      <div className="section-lg k-panel k-testimonials">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-5">
              <Eyebrow>Testimonials</Eyebrow>
              <BlurText text="What Our Clients Say" className="k-section-title mt-3" highlight={['Clients']} />
              <p className="k-lead">Feedback from the industries, EPC companies and contractors we have served since 1992.</p>
              <div className="k-testimonial-nav">
                <button type="button" className="k-round-btn" onClick={() => navigate(active - 1)} aria-label="Previous testimonial">
                  <i className="bi bi-arrow-left"></i>
                </button>
                <button type="button" className="k-round-btn" onClick={() => navigate(active + 1)} aria-label="Next testimonial">
                  <i className="bi bi-arrow-right"></i>
                </button>
                <span className="k-testimonial-count">
                  {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              </div>
            </div>

            <div className="col-12 col-lg-7">
              <div
                className="k-tstack"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
                aria-roledescription="carousel"
                aria-label="Client testimonials"
              >
                {testimonials.map((t, index) => {
                  const order = (index - active + total) % total; // 0 = front
                  let style;
                  if (order === 0) {
                    style = { transform: `translateX(${drag ? drag.dx : 0}px)`, opacity: 1, zIndex: total };
                  } else if (order <= VISIBLE_BEHIND) {
                    style = {
                      transform: `scale(${1 - 0.05 * order}) translateY(${-2 * order}rem)`,
                      opacity: 1 - 0.2 * order,
                      zIndex: total - order,
                    };
                  } else {
                    style = { transform: 'scale(0.8)', opacity: 0, zIndex: 0 };
                  }
                  return (
                    <figure
                      key={index}
                      className={`k-tcard${order === 0 ? ' is-front' : ''}${order === 0 && drag ? ' is-dragging' : ''}`}
                      style={style}
                      aria-hidden={order !== 0}
                      onPointerDown={(e) => startDrag(e, index)}
                    >
                      <div className="k-tcard-head">
                        <span className="k-tcard-avatar" style={{ background: AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length] }}>
                          {initials(t.name)}
                        </span>
                        <span>
                          <strong>{t.name}</strong>
                          <small>{t.role}</small>
                        </span>
                      </div>
                      <blockquote>“{t.quote}”</blockquote>
                      <figcaption className="k-tcard-foot">
                        <span className="k-tcard-tags">
                          {(t.tags || []).map((tag) => (
                            <span key={tag.text} className={`k-tcard-tag${tag.type === 'featured' ? ' is-featured' : ''}`}>
                              {tag.text}
                            </span>
                          ))}
                        </span>
                        <span className="k-tcard-stats">
                          {(t.stats || []).map((s) => (
                            <span key={s.text}>
                              <i className={`bi ${s.icon}`}></i>
                              {s.text}
                            </span>
                          ))}
                        </span>
                      </figcaption>
                    </figure>
                  );
                })}

                <div className="k-tstack-dots">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      className={`k-tstack-dot${index === active ? ' is-active' : ''}`}
                      onClick={() => navigate(index)}
                      aria-label={`Go to testimonial ${index + 1}`}
                      aria-current={index === active}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
