// Small animation primitives in the style of 21st.dev components
// (shimmer button, spotlight card, marquee, number ticker, blur-in text, border beam).
// Pure React + CSS – styles live in src/styles/_kprs.scss.

import { Children, useEffect, useRef, useState } from 'react';
import useInView from '@/hooks/useInView';
import SmartLink from '@/components/ui/SmartLink';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Orange pill button with a light sweep on hover. `href="#"` (default) renders an inert link. */
export function ShimmerButton({ href = '#', children, icon = 'bi-arrow-right', size = '', className = '', ...rest }) {
  return (
    <SmartLink href={href} className={`k-btn ${size ? `k-btn-${size}` : ''} ${className}`.trim()} {...rest}>
      <span className="k-btn-shimmer" aria-hidden="true"></span>
      <span className="k-btn-label">{children}</span>
      {icon && <i className={`bi ${icon} k-btn-icon`} aria-hidden="true"></i>}
    </SmartLink>
  );
}

/** Card with a soft logo-blue spotlight that follows the cursor, plus an optional 3D tilt. */
export function SpotlightCard({ as: Tag = 'div', tilt = false, className = '', children, ...rest }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
    if (tilt && !prefersReducedMotion()) {
      const rx = ((y / r.height) - 0.5) * -6;
      const ry = ((x / r.width) - 0.5) * 6;
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    }
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <Tag ref={ref} className={`k-spotlight ${className}`} onMouseMove={onMove} onMouseLeave={onLeave} {...rest}>
      <span className="k-spotlight-glow" aria-hidden="true"></span>
      {children}
    </Tag>
  );
}

/** Rotating light beam around the border of its (position: relative) parent. */
export function BorderBeam({ className = '' }) {
  return <span className={`k-border-beam ${className}`} aria-hidden="true"></span>;
}

/** Infinite horizontal scroller. Children are rendered twice for a seamless loop. */
export function Marquee({ children, reverse = false, duration = 40, className = '' }) {
  const items = Children.toArray(children);
  return (
    <div className={`k-marquee ${reverse ? 'k-marquee-reverse' : ''} ${className}`} style={{ '--marquee-duration': `${duration}s` }}>
      {[0, 1].map((copy) => (
        <div className="k-marquee-track" aria-hidden={copy === 1} key={copy}>
          {items}
        </div>
      ))}
    </div>
  );
}

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - 2 ** (-10 * t));

/** Number that counts up (from `start`) when scrolled into view. */
export function NumberTicker({ value, start = 0, duration = 2200, suffix = '', className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const [current, setCurrent] = useState(start);

  useEffect(() => {
    if (!inView) return undefined;
    if (prefersReducedMotion()) {
      setCurrent(value);
      return undefined;
    }
    let frame;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      setCurrent(Math.round(start + (value - start) * easeOutExpo(p)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, start, duration]);

  return (
    <span ref={ref} className={className}>
      {current}
      {suffix}
    </span>
  );
}

/** Heading whose words fade in from a blur, one after another, when scrolled into view. */
export function BlurText({ text, as: Tag = 'h2', className = '', delay = 70, highlight = [] }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const words = text.split(' ');
  return (
    <Tag ref={ref} className={`k-blur-text ${inView ? 'is-visible' : ''} ${className}`} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className={`k-blur-word ${highlight.includes(word) ? 'k-text-gradient' : ''}`}
          style={{ transitionDelay: `${i * delay}ms` }}
        >
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

/** Row of small colour tag chips (Kanban card style). variant: feature | improvement | design | done | docs */
export function Tags({ tags = [], className = '' }) {
  if (!tags.length) return null;
  return (
    <div className={`k-tags ${className}`}>
      {tags.map((t) => (
        <span key={t.label} className={`k-tag k-tag-${t.variant || 'feature'}`}>
          {t.label}
        </span>
      ))}
    </div>
  );
}

/** Small section label: blue dot + uppercase text. */
export function Eyebrow({ children, className = '' }) {
  return (
    <span className={`k-eyebrow ${className}`}>
      <span className="k-eyebrow-dot" aria-hidden="true"></span>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ added for the inner pages */

/**
 * Animated filter tabs (21st.dev "animated tabs"): a pill indicator slides to the active tab.
 * tabs = [{ value, label, count? }]
 */
export function FilterTabs({ tabs, value, onChange, className = '' }) {
  const wrap = useRef(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    const place = () => {
      const el = wrap.current?.querySelector(`[data-value="${CSS.escape(String(value))}"]`);
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [value, tabs]);

  return (
    <div className={`k-ftabs ${className}`} ref={wrap} role="tablist">
      <span
        className="k-ftabs-pill"
        aria-hidden="true"
        style={{ transform: `translateX(${pill.left}px)`, width: pill.width, opacity: pill.ready ? 1 : 0 }}
      ></span>
      {tabs.map((t) => (
        <button
          type="button"
          role="tab"
          key={t.value}
          data-value={t.value}
          aria-selected={t.value === value}
          className={`k-ftab ${t.value === value ? 'is-active' : ''}`}
          onClick={() => onChange(t.value)}
        >
          {t.label}
          {t.count != null && <span className="k-ftab-count">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

/** <img> that hides its card (closest [data-img-card]) if the remote file is missing. */
export function SafeImg({ src, alt = '', className = '', ...rest }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={(e) => {
        const card = e.currentTarget.closest('[data-img-card]');
        if (card) card.style.display = 'none';
      }}
      {...rest}
    />
  );
}

/**
 * Focus cards (21st.dev / Aceternity "focus cards"): hovering one card blurs and dims the rest.
 * items = [{ src, full?, title, sub?, href? }] – clicking opens `onOpen(item)` (e.g. the lightbox);
 * an item with `href` (e.g. a certificate PDF) is a link that opens in a new tab instead.
 */
// a focus card is a link when the item has `href` (opens in a new tab), otherwise a button
function FocusCardTag({ it, onOpen, children, ...rest }) {
  if (it.href) {
    return (
      <a href={it.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${it.title} (PDF, opens in a new tab)`} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={() => onOpen?.(it)} aria-label={`Open ${it.title}`} {...rest}>
      {children}
    </button>
  );
}

export function FocusCards({ items, onOpen, className = '', ratio = '4 / 3' }) {
  const [hovered, setHovered] = useState(null);
  return (
    <div className={`k-focus-grid ${hovered != null ? 'has-hover' : ''} ${className}`} onMouseLeave={() => setHovered(null)}>
      {items.map((it, i) => (
        <FocusCardTag
          key={`${it.src}-${i}`}
          it={it}
          data-img-card
          className={`k-focus-card ${it.href ? 'is-link' : ''} ${hovered === i ? 'is-focus' : ''}`}
          style={{ aspectRatio: ratio }}
          onMouseEnter={() => setHovered(i)}
          onFocus={() => setHovered(i)}
          onOpen={onOpen}
        >
          <SafeImg src={it.src} alt={it.title} />
          <span className="k-focus-veil" aria-hidden="true"></span>
          <span className="k-focus-text">
            {it.sub && <small>{it.sub}</small>}
            {it.title}
          </span>
          <span className="k-focus-zoom" aria-hidden="true">
            <i className={`bi ${it.href ? 'bi-file-earmark-pdf' : 'bi-arrows-angle-expand'}`}></i>
          </span>
        </FocusCardTag>
      ))}
    </div>
  );
}

/**
 * Scroll timeline (21st.dev / Aceternity "timeline"): a vertical line that fills with the
 * brand gradient as the visitor scrolls through the entries.
 */
export function ScrollTimeline({ children, className = '' }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.6 - r.top) / r.height;
      setProgress(Math.max(0, Math.min(1, p)));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className={`k-stl ${className}`} ref={ref}>
      <span className="k-stl-track" aria-hidden="true">
        <span className="k-stl-fill" style={{ transform: `scaleY(${progress})` }}></span>
      </span>
      {children}
    </div>
  );
}
