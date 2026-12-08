import { useCallback, useEffect, useRef, useState } from 'react';
import { ShimmerButton } from '@/components/effects';
import { ExperienceBadge, IsiMark, IsoBadge, StarLabelMark } from './HeroMarks';
import buildingLg from '@/assets/images/kprs/hero-building-2400.webp';
import buildingSm from '@/assets/images/kprs/hero-building-1280.webp';
import transformerLg from '@/assets/images/kprs/hero-transformer-2400.webp';
import transformerSm from '@/assets/images/kprs/hero-transformer-1280.webp';
import buildingXs from '@/assets/images/kprs/hero-building-800.webp';
import transformerXs from '@/assets/images/kprs/hero-transformer-800.webp';
import PeepsCrowd from '@/components/ui/PeepsCrowd';

// Crowd along the bottom of the slider: original illustrations of KPRS people – engineers,
// technicians, inspectors – in hard hats, hi-vis and KPRS blue (15 × 320×432 WebP, ~13 KB each)
const PEEPS = Object.values(import.meta.glob('@/assets/images/crowd/*.webp', { eager: true, import: 'default' }));

/*
 * Hero slider – motion borrowed from the 21st.dev "Sketch City Hero":
 *  - the background "inks in" left → right behind a soft edge, then slowly settles (Ken Burns)
 *  - the headline rises word by word, then stats count up in logo orange, then the blurb fades up
 *  - background and floating badges follow the pointer / scroll with eased parallax
 * Everything stops under prefers-reduced-motion.
 */

const DELAY = 3000; // 3 s per slide

const prefersReduced = () =>
  typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const easeOutCubic = (t) => 1 - (1 - Math.min(Math.max(t, 0), 1)) ** 3;

/** Counts 0 → target each time `active` turns on (after `delay` ms). */
function useCountUp(target, active, delay = 0, duration = 1500) {
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (!active) return undefined;
    if (prefersReduced()) {
      setValue(target);
      return undefined;
    }
    setValue(0);
    let raf;
    const t0 = performance.now() + delay;
    const tick = (now) => {
      const t = (now - t0) / duration;
      setValue(Math.round(target * easeOutCubic(t)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, delay, duration]);
  return value;
}

/** Number that keeps its final width while counting (no layout jiggle). */
function Count({ value, active, delay, suffix = '' }) {
  const v = useCountUp(value, active, delay);
  return (
    <span className="k-count">
      <span className="k-count-ghost" aria-hidden="true">
        {value}
        {suffix}
      </span>
      <span className="k-count-val">
        {v}
        {suffix}
      </span>
    </span>
  );
}

/** Headline whose words rise one by one. lines: [[word, highlight?], …]. Returns the time the last word lands. */
function RiseTitle({ lines, start = 0.15, step = 0.07 }) {
  let i = 0;
  return (
    <h1 className="k-hs-title" aria-label={lines.map((l) => l.map(([w]) => w).join(' ')).join(' ')}>
      {lines.map((line, li) => (
        <span className="k-rise-line" key={li} aria-hidden="true">
          {line.map(([word, hl], wi) => {
            const d = start + i++ * step;
            return (
              <span key={wi} className={`k-rise-word${hl ? ' k-text-gradient' : ''}`} style={{ animationDelay: `${d.toFixed(2)}s` }}>
                {word}
                {wi < line.length - 1 ? ' ' : ''}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
const wordsIn = (lines) => lines.reduce((n, l) => n + l.length, 0);

// ---------------------------------------------------------------- Slide 1
const EXP_TITLE = [
  [
    ['34', true],
    ['Years', true],
  ],
  [['Experience']],
];

function ExperienceSlide({ active }) {
  const after = 0.15 + wordsIn(EXP_TITLE) * 0.07; // s
  const statsDelay = Math.round(after * 1000) + 250;
  const sealValue = useCountUp(34, active, 700);
  return (
    <div className="k-hs-grid">
      <div className="k-hs-copy">
        <span className="k-hs-chip k-fade" style={{ animationDelay: '0.05s' }}>
          <span className="k-hs-chip-dot"></span>
          Since 1992 · Bengaluru
        </span>
        <RiseTitle lines={EXP_TITLE} />
        <p className="k-hs-stats k-fade" style={{ animationDelay: `${after.toFixed(2)}s` }}>
          <Count value={63} active={active} delay={statsDelay} /> kVA to <Count value={50} active={active} delay={statsDelay} /> MVA, up to{' '}
          <Count value={220} active={active} delay={statsDelay} /> kV class.
        </p>
        <p className="k-hs-blurb k-fade" style={{ animationDelay: `${(after + 0.12).toFixed(2)}s` }}>
          Engineering reliable power solutions – quality-driven, customised distribution and power transformers for industrial and
          infrastructure applications, built in Bengaluru.
        </p>
        <div className="k-hs-actions k-fade" style={{ animationDelay: `${(after + 0.24).toFixed(2)}s` }}>
          <ShimmerButton href="/power-transformer">Explore Products</ShimmerButton>
          <a className="k-hs-ghost" href="mailto:sales@kprsindia.com">
            <i className="bi bi-envelope"></i>
            sales@kprsindia.com
          </a>
        </div>
      </div>

      <div className="k-hs-aside">
        <div className="k-hs-float k-hs-seal k-pop" style={{ '--d': '0.55s' }}>
          <ExperienceBadge value={sealValue} />
        </div>
        <div className="k-hs-float k-hs-iso k-pop" style={{ '--d': '0.8s' }}>
          <IsoBadge />
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Slide 2
const CERT_TITLE = [
  [
    ['Star', true],
    ['Rated', true],
  ],
  [['Transformers']],
];

const MARKS = [
  { Mark: IsiMark, label: 'ISI Marked', cls: 'is-isi' },
  { Mark: StarLabelMark, label: 'Power Savings Guide', cls: 'is-star' },
];

function CertifiedSlide({ active }) {
  const after = 0.15 + wordsIn(CERT_TITLE) * 0.07;
  const statsDelay = Math.round(after * 1000) + 250;
  return (
    <div className="k-hs-grid">
      <div className="k-hs-copy">
        <span className="k-hs-chip k-fade" style={{ animationDelay: '0.05s' }}>
          <span className="k-hs-chip-dot"></span>
          BIS &amp; BEE Licence
        </span>
        <RiseTitle lines={CERT_TITLE} />
        <p className="k-hs-lead k-fade" style={{ animationDelay: `${(after - 0.05).toFixed(2)}s` }}>
          BIS and BEE licence star rated transformers conforming to <strong>IS:1180</strong>.
        </p>
        <div className="k-hs-stars k-fade" style={{ animationDelay: `${after.toFixed(2)}s` }} aria-label="Up to 5 star energy rating">
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} className="bi bi-star-fill" style={{ animationDelay: `${(after + 0.25 + i * 0.12).toFixed(2)}s` }}></i>
          ))}
          <span>More stars, more savings</span>
        </div>
        <p className="k-hs-stats k-fade" style={{ animationDelay: `${(after + 0.1).toFixed(2)}s` }}>
          Up to <Count value={50} active={active} delay={statsDelay} /> MVA, up to <Count value={220} active={active} delay={statsDelay} />{' '}
          kV class.
        </p>
        <div className="k-hs-actions k-fade" style={{ animationDelay: `${(after + 0.3).toFixed(2)}s` }}>
          <ShimmerButton
            href="https://kprs.in/images/KPRS%20Transformers%20approved%20by%20BIS%20%26%20BEE.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Certificates
          </ShimmerButton>
          <a className="k-hs-ghost" href="mailto:sales@kprsindia.com">
            <i className="bi bi-envelope"></i>
            sales@kprsindia.com
          </a>
        </div>
      </div>

      <div className="k-hs-aside">
        <div className="k-hs-marks">
          {MARKS.map(({ Mark, label, cls }, i) => (
            <figure key={label} className={`k-hs-float k-mark-card ${cls} k-pop`} style={{ '--d': `${(0.5 + i * 0.18).toFixed(2)}s` }}>
              <div className="k-mark-art">
                <Mark />
              </div>
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Slider
const SLIDES = [
  {
    key: 'experience',
    lg: buildingLg,
    sm: buildingSm,
    xs: buildingXs,
    alt: 'KPRS manufacturing facility, Bommasandra, Bengaluru',
    Content: ExperienceSlide,
  },
  {
    key: 'certified',
    lg: transformerLg,
    sm: transformerSm,
    xs: transformerXs,
    alt: 'KPRS power transformer on the factory floor',
    Content: CertifiedSlide,
  },
];

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [paused, setPaused] = useState(false);
  const [initial, setInitial] = useState(true); // first slide on first load: show the photo at once (fast LCP)
  const stageRef = useRef(null);
  const activeRef = useRef(0);
  const count = SLIDES.length;

  const go = useCallback(
    (i) => {
      const next = ((i % count) + count) % count;
      const cur = activeRef.current;
      if (next === cur) return;
      activeRef.current = next;
      setInitial(false);
      setPrev(cur);
      setActive(next);
    },
    [count],
  );

  // The previous slide stays underneath until the new background has inked in.
  useEffect(() => {
    if (prev < 0) return undefined;
    const id = setTimeout(() => setPrev(-1), 1900);
    return () => clearTimeout(id);
  }, [prev, active]);

  // Eased pointer + scroll parallax, written to CSS variables (--px, --py, --sc).
  // Desktop mouse only, and the loop sleeps once everything has settled (saves CPU/battery).
  useEffect(() => {
    const el = stageRef.current;
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine) and (min-width: 992px)').matches;
    if (!el || prefersReduced() || !finePointer) return undefined;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0, sc: 0 };
    let wake = () => {};
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      wake();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      wake();
    };
    const frame = (now) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const r = el.getBoundingClientRect();
      const sc = Math.max(0, Math.min(1, -r.top / Math.max(r.height, 1)));
      const ease = 1 - (1 - 0.075) ** (dt / 16.67);
      cur.x += (target.x - cur.x) * ease;
      cur.y += (target.y - cur.y) * ease;
      cur.sc += (sc - cur.sc) * ease;
      el.style.setProperty('--px', cur.x.toFixed(4));
      el.style.setProperty('--py', cur.y.toFixed(4));
      el.style.setProperty('--sc', cur.sc.toFixed(4));
      const settled = Math.abs(target.x - cur.x) < 0.001 && Math.abs(target.y - cur.y) < 0.001 && Math.abs(sc - cur.sc) < 0.001;
      raf = visible && !document.hidden && !settled ? requestAnimationFrame(frame) : 0;
    };
    wake = () => {
      if (!raf && visible && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    io.observe(el);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', wake, { passive: true });
    document.addEventListener('visibilitychange', wake);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', wake);
      document.removeEventListener('visibilitychange', wake);
    };
  }, []);

  return (
    <section className="k-hero">
      <div
        ref={stageRef}
        className={`k-hero-stage${paused ? ' is-paused' : ''}${initial ? ' is-initial' : ''}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-roledescription="carousel"
        aria-label="KPRS highlights"
      >
        {SLIDES.map(({ key, lg, sm, xs, alt, Content }, i) => {
          const state = i === active ? ' is-active' : i === prev ? ' is-prev' : '';
          return (
            <div
              ref={(node) => {
                if (node) node.inert = i !== active; // hidden slides: not focusable
              }}
              className={`k-hs k-hs--${key}${state}`}
              key={key}
              aria-hidden={i !== active}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
            >
              <div className="k-hs-bg">
                <picture>
                  <source media="(max-width: 767px)" srcSet={`${xs} 800w, ${sm} 1280w`} sizes="100vw" />
                  <img
                    src={lg}
                    alt={alt}
                    width="2400"
                    height="1600"
                    loading={i === 0 ? 'eager' : 'lazy'}
                    fetchpriority={i === 0 ? 'high' : 'auto'}
                  />
                </picture>
              </div>
              <div className="k-hs-veil" aria-hidden="true"></div>
              <div className="container k-hs-inner">
                <Content active={i === active} />
              </div>
            </div>
          );
        })}

        {/* Crowd of illustrated people drifting along the bottom (21st.dev hero effect) */}
        <PeepsCrowd images={PEEPS} count={10} className="k-hero-crowd" />

        {/* Controls */}
        <div className="k-hs-controls">
          <button type="button" className="k-hs-arrow" onClick={() => go(active - 1)} aria-label="Previous slide">
            <i className="bi bi-arrow-left"></i>
          </button>
          <div className="k-hs-dots">
            {SLIDES.map((s, i) => (
              <button
                type="button"
                key={s.key}
                className={`k-hs-dot${i === active ? ' is-active' : ''}`}
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === active}
              >
                <span style={{ animationDuration: `${DELAY}ms` }} onAnimationEnd={i === active ? () => go(active + 1) : undefined}></span>
              </button>
            ))}
          </div>
          <span className="k-hs-counter">
            {String(active + 1).padStart(2, '0')}
            <small>/{String(count).padStart(2, '0')}</small>
          </span>
          <button type="button" className="k-hs-arrow" onClick={() => go(active + 1)} aria-label="Next slide">
            <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
}
