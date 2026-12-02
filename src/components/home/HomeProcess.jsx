import { useEffect, useRef, useState } from 'react';
import { processSteps } from '@/data/kprs';
import useInView from '@/hooks/useInView';
import { BlurText, Eyebrow, ShimmerButton } from '@/components/effects';

/*
 * Manufacturing Process – horizontal "chapter player".
 * Chapter tabs (separate pills) sit on top of the frame. Chapters advance automatically
 * every DELAY ms – paused on hover and while the section is off screen.
 * Prev / next, click a chapter, arrow keys or swipe to jump.
 * The content card inside the frame is the existing one (image + step tag, title, text, Read More).
 */

const DELAY = 3000; // 3 s per slide

export default function HomeProcess() {
  const n = processSteps.length;
  const [active, setActive] = useState(0);
  // Only download photos as they are needed: the current stage and the next one (keeps the first load light)
  const [loaded, setLoaded] = useState(() => new Set([0, 1]));
  useEffect(() => {
    setLoaded((prev) => (prev.has(active) && prev.has((active + 1) % n) ? prev : new Set([...prev, active, (active + 1) % n])));
  }, [active, n]);
  const [hover, setHover] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.25 });
  const tabsRef = useRef(null);
  const swipe = useRef(null);
  const step = processSteps[active];
  const paused = hover || !inView;

  const go = (i) => setActive(((i % n) + n) % n);

  // Auto-advance (restarts whenever the chapter changes or the player resumes)
  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(() => setActive((a) => (a + 1) % n), DELAY);
    return () => clearTimeout(id);
  }, [active, paused, n]);

  // Keep the active chapter tab in view (mobile: tabs scroll sideways) without scrolling the page.
  useEffect(() => {
    const bar = tabsRef.current;
    const tab = bar?.children[active];
    if (!bar || !tab) return;
    const left = tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2;
    bar.scrollTo({ left, behavior: 'smooth' });
  }, [active]);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(active - 1);
    }
  };

  return (
    <section className="section-lg k-process" ref={ref}>
      <div className="container">
        <div className="k-section-head text-center">
          <Eyebrow>How we build</Eyebrow>
          <BlurText text="Manufacturing Process" className="k-section-title mt-3" highlight={['Process']} />
          <p className="k-lead mx-auto">Quality-focused manufacturing, inspection and testing – every transformer passes seven controlled stages.</p>
        </div>

        <div className="k-chapters" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          {/* Chapter tabs (top) */}
          <div className="k-chapters-bar">
            <div className="k-chapter-tabs" ref={tabsRef} role="tablist" aria-label="Manufacturing process chapters" onKeyDown={onKey}>
              {processSteps.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  id={`k-chapter-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="k-chapter-panel"
                  tabIndex={i === active ? 0 : -1}
                  className={`k-chapter-tab${i === active ? ' is-active' : ''}`}
                  onClick={() => go(i)}
                >
                  <span className="k-chapter-meta">
                    <span className="k-chapter-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="k-chapter-title">{s.title}</span>
                  </span>
                </button>
              ))}
            </div>

            <span className="k-chapter-count">
              {String(active + 1).padStart(2, '0')}
              <small>/{String(n).padStart(2, '0')}</small>
            </span>
          </div>

          {/* Frame: the existing content card, with prev / next arrows outside its left and right edges */}
          <div className="k-chapters-frame">
          <div className="k-chapter-nav">
            <button type="button" onClick={() => go(active - 1)} aria-label="Previous chapter">
              <i className="bi bi-chevron-left"></i>
            </button>
            <button type="button" onClick={() => go(active + 1)} aria-label="Next chapter">
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
          <div
            className="k-process-detail"
            role="tabpanel"
            id="k-chapter-panel"
            aria-labelledby={`k-chapter-tab-${active}`}
            onPointerDown={(e) => {
              swipe.current = { x: e.clientX, t: e.timeStamp };
            }}
            onPointerUp={(e) => {
              const s = swipe.current;
              swipe.current = null;
              if (!s) return;
              const dx = e.clientX - s.x;
              if (Math.abs(dx) > 50 && e.timeStamp - s.t < 600) go(active + (dx < 0 ? 1 : -1));
            }}
          >
            <div className="k-process-media">
              {processSteps.map((s, i) => (
                loaded.has(i) && (
                  <img key={s.title} src={s.image} alt={s.title} width="800" height="500" loading="lazy" draggable={false} className={i === active ? 'is-active' : ''} />
                )
              ))}
              <span className="k-process-step-tag">
                Step {active + 1} / {n}
              </span>
            </div>
            <div className="k-process-text" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <ShimmerButton size="sm" href="/process">
                Read More<span className="visually-hidden"> about the manufacturing process</span>
              </ShimmerButton>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
