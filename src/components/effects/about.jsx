/**
 * About page effects, adapted from popular 21st.dev components to the glass theme
 * (styles in src/styles/_about-fx.scss):
 * - (the "Who we are" photo tilt is pure CSS now: scroll-driven animations in _about-fx.scss)
 * - NumberRoll – "Number Roll": odometer digits that roll into place when scrolled into view.
 * - OrbitRing – "Radial Orbital Timeline": icons orbiting a centre mark; hover / focus pauses it.
 * - LiquidGlassButton – "Liquid Glass Button": glass pill with a pointer-following sheen and a soft press.
 */
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import useInView from '@/hooks/useInView';
import { reducedMotion } from './inner';

/** Odometer number: each digit is a 0–9 strip (twice, for a longer roll) that slides to its value. */
export function NumberRoll({ value, suffix = '', className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const digits = String(value).split('');
  const still = reducedMotion();
  return (
    <span ref={ref} className={`k-roll ${inView || still ? 'is-in' : ''} ${className}`} aria-label={`${value}${suffix}`}>
      {digits.map((d, i) =>
        /\d/.test(d) ? (
          <span className="k-roll-digit" aria-hidden="true" key={i}>
            <span className="k-roll-strip" style={{ '--d': +d + 10, '--i': i }}>
              {Array.from({ length: 20 }, (_, n) => (
                <span key={n}>{n % 10}</span>
              ))}
            </span>
          </span>
        ) : (
          <span aria-hidden="true" key={i}>
            {d}
          </span>
        ),
      )}
      {suffix && (
        <span className="k-roll-suffix" aria-hidden="true">
          {suffix}
        </span>
      )}
    </span>
  );
}

/** Icons orbiting a centre element (children). items = [{ icon, title }] */
export function OrbitRing({ items, children, className = '' }) {
  return (
    <span className={`k-orbit ${className}`} style={{ '--n': items.length }}>
      <span className="k-orbit-path" aria-hidden="true"></span>
      <span className="k-orbit-spin">
        {items.map((it, i) => (
          <span className="k-orbit-node" style={{ '--a': `${(360 / items.length) * i}deg` }} key={it.title} title={it.title}>
            <i className={`bi ${it.icon}`} aria-hidden="true"></i>
          </span>
        ))}
      </span>
      <span className="k-orbit-core">{children}</span>
    </span>
  );
}

/** Glass pill button with a pointer-following specular sheen. Internal links use the router. */
export function LiquidGlassButton({ to, children, icon = 'bi-arrow-right', className = '' }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--lx', `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty('--ly', `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <Link to={to} className={`k-liquid-btn ${className}`} onPointerMove={onMove}>
      <span className="k-liquid-sheen" aria-hidden="true"></span>
      <span className="k-liquid-label">
        {children}
        {icon && <i className={`bi ${icon}`} aria-hidden="true"></i>}
      </span>
    </Link>
  );
}
