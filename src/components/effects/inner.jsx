// Inner-page effects (21st.dev-style, restyled for the KPRS light glass theme).
// Used only by the inner pages – never by the home page, header or footer.
// Styles: src/styles/_inner-fx.scss. Every effect respects prefers-reduced-motion,
// and the pointer-driven ones run only on devices with a fine pointer (no phones / tablets).

import { useEffect, useRef, useState } from 'react';
import useInView from '@/hooks/useInView';

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
export const finePointer = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;

/** Calls fn on scroll / resize, at most once per animation frame. */
function onScrollFrame(fn) {
  let frame = 0;
  const run = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(fn);
  };
  fn();
  window.addEventListener('scroll', run, { passive: true });
  window.addEventListener('resize', run);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', run);
    window.removeEventListener('resize', run);
  };
}

/* ------------------------------------------------------------------ scroll progress */

/** Thin brand-gradient bar at the top of the viewport showing how far the page is read. */
export function ScrollProgress() {
  const bar = useRef(null);
  useEffect(
    () =>
      onScrollFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      }),
    [],
  );
  return (
    <div className="fx-progress" aria-hidden="true">
      <span ref={bar}></span>
    </div>
  );
}

/* ------------------------------------------------------------------ page-wide enhancements */

const REVEAL = '.k-media-frame, .k-zz-media, .k-tl-media, .k-map';
const LISTS = '.k-acc-list';
const MAGNETIC = '.k-btn, .k-hs-ghost';
const GLOW_GRIDS = '.k-feature-grid, .k-logo-wall';

/**
 * Wires the page-wide inner effects onto the rendered page (inside <main> only):
 *  – image "curtain" reveal on scroll for framed photos and the map
 *  – staggered check-in for accessory lists
 *  – magnetic buttons (desktop)
 *  – glowing-border grids that follow the cursor (desktop)
 */
export function useInnerFx(key) {
  useEffect(() => {
    const root = document.querySelector('main');
    if (!root) return undefined;
    const cleanups = [];
    const still = reducedMotion();

    // Scroll reveals
    if (!still && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add('fx-in');
            io.unobserve(e.target);
          }),
        { rootMargin: '0px 0px -12% 0px' },
      );
      root.querySelectorAll(REVEAL).forEach((el) => {
        el.classList.add('fx-curtain');
        io.observe(el);
      });
      root.querySelectorAll(LISTS).forEach((el) => {
        el.classList.add('fx-list');
        Array.from(el.children).forEach((li, i) => li.style.setProperty('--i', i));
        io.observe(el);
      });
      cleanups.push(() => io.disconnect());
    }

    if (!still && finePointer()) {
      // Magnetic buttons: drift a few px towards the cursor
      root.querySelectorAll(MAGNETIC).forEach((el) => {
        const move = (e) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width / 2) * 0.22;
          const y = (e.clientY - r.top - r.height / 2) * 0.3;
          el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
        };
        const leave = () => {
          el.style.translate = '';
        };
        el.classList.add('fx-magnetic');
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
          el.style.translate = '';
        });
      });

      // Glowing-border grid: every card's border lights up near the cursor
      root.querySelectorAll(GLOW_GRIDS).forEach((grid) => {
        let frame = 0;
        const move = (e) => {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => {
            Array.from(grid.children).forEach((card) => {
              const r = card.getBoundingClientRect();
              card.style.setProperty('--gx', `${e.clientX - r.left}px`);
              card.style.setProperty('--gy', `${e.clientY - r.top}px`);
            });
          });
        };
        grid.classList.add('fx-glow-grid');
        grid.addEventListener('pointermove', move);
        cleanups.push(() => {
          cancelAnimationFrame(frame);
          grid.removeEventListener('pointermove', move);
        });
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [key]);
}

/* ------------------------------------------------------------------ page hero */

/**
 * Parallax + cursor spotlight for the page banner. Returns a ref for the <section>.
 * Sets --hero-y (background drift) and --hero-p (0 → 1 while the banner scrolls away),
 * and --sx / --sy for the spotlight.
 */
export function useHeroFx() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return undefined;
    const desktop = window.matchMedia('(min-width: 992px)').matches;
    const cleanups = [];

    if (desktop) {
      cleanups.push(
        onScrollFrame(() => {
          const h = el.offsetHeight || 1;
          const y = Math.min(window.scrollY, h);
          el.style.setProperty('--hero-y', `${(y * 0.35).toFixed(1)}px`);
          el.style.setProperty('--hero-p', (y / h).toFixed(3));
        }),
      );
    }
    if (finePointer()) {
      const move = (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--sx', `${e.clientX - r.left}px`);
        el.style.setProperty('--sy', `${e.clientY - r.top}px`);
        el.classList.add('is-lit');
      };
      const leave = () => el.classList.remove('is-lit');
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      cleanups.push(() => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      });
    }
    return () => cleanups.forEach((fn) => fn());
  }, []);
  return ref;
}

/* ------------------------------------------------------------------ scroll-linked helpers */

/**
 * 0 → 1 as the element passes a line at `anchor` × viewport height. `tail` (× viewport height)
 * stretches the range, so the value reaches 1 only after the bottom has moved that far past the line.
 */
export function useScrollProgress(anchor = 0.6, tail = 0) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  useEffect(
    () =>
      onScrollFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const p = (window.innerHeight * anchor - r.top) / (r.height + window.innerHeight * tail || 1);
        setProgress(Math.max(0, Math.min(1, p)));
      }),
    [anchor, tail],
  );
  return [ref, progress];
}

/** Index of the last element (by id) whose top has passed `line` × viewport height. */
export function useScrollSpy(ids, line = 0.5) {
  const [active, setActive] = useState(-1);
  useEffect(
    () =>
      onScrollFrame(() => {
        let idx = -1;
        ids.forEach((id, i) => {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= window.innerHeight * line) idx = i;
        });
        setActive(idx);
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ids.join('|'), line],
  );
  return active;
}

/* ------------------------------------------------------------------ text */

/**
 * Scroll text reveal (21st.dev / Magic UI "text reveal"): each word brightens from faint
 * to full as the paragraph scrolls up through the viewport.
 */
export function ScrollRevealText({ text, as: Tag = 'p', className = '' }) {
  // starts as the paragraph enters the lower part of the screen, done when it is just above the middle
  const [ref, progress] = useScrollProgress(0.9, 0.4);
  const [still] = useState(reducedMotion);
  const words = text.split(' ');
  const shown = still ? words.length : progress * (words.length + 2);
  return (
    <Tag ref={ref} className={`fx-reveal-text ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden="true" style={{ opacity: Math.max(0.18, Math.min(1, shown - i)) }}>
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

const easeOut = (t) => 1 - (1 - t) ** 3;

/**
 * Text whose numbers count up when it scrolls into view – "5 – 50", "40,000+", "220".
 * Text without numbers is shown as it is.
 */
export function CountText({ text, duration = 1600, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.5 });
  const nums = String(text).match(/\d[\d,]*/g);
  const [p, setP] = useState(() => (nums && !reducedMotion() ? 0 : 1));

  useEffect(() => {
    if (!inView || p === 1) return undefined;
    let frame;
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      setP(easeOut(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  const out =
    p === 1
      ? String(text)
      : String(text).replace(/\d[\d,]*/g, (m) => {
          const n = Math.round(Number(m.replace(/,/g, '')) * p);
          return m.includes(',') ? n.toLocaleString('en-US') : String(n);
        });

  return (
    <span ref={ref} className={className} aria-label={String(text)}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
