import { useEffect, useMemo, useState } from 'react';
import { BlurText } from '@/components/effects';
import useInView from '@/hooks/useInView';
import { MAP_W, MAP_H, mapPoint, landPath, servedPaths } from '@/data/projectsMap';
import { projectRegions } from '@/data/projectSites';

/*
 * Projects map – where KPRS transformers work (layout after the "Global presence" map on
 * moldtekengineering.com): Africa, Europe, Asia and Australia with the countries we have delivered to
 * shaded, pulsing dots, arcs from the Bengaluru factory and a grouped list on the right.
 * One site is "active" at a time: it cycles on its own and follows hover / focus on the list or a dot.
 */

const CYCLE = 2600; // ms per site
const GAP_HQ = 15; // map units kept between the factory dot and a nearby site
const GAP = 11; // ... and between two nearby sites

const fmt = (v, pos, neg) => `${Math.abs(v).toFixed(2)}°${v >= 0 ? pos : neg}`;
const pctOf = ([x, y], w, h) => ({ left: `${(x / w) * 100}%`, top: `${(y / h) * 100}%` });

// The Karnataka sites lie a few map units apart: nudge them apart (the factory stays put) so every dot
// can be seen and hovered. Only display positions change; the list shows the real coordinates.
function spread(sites) {
  const pts = sites.map((s) => ({ s, x: s.xy[0], y: s.xy[1], fixed: s.kind === 'hq' }));
  for (let n = 0; n < 60; n += 1) {
    for (let i = 0; i < pts.length; i += 1) {
      for (let j = i + 1; j < pts.length; j += 1) {
        const a = pts[i];
        const b = pts[j];
        const pinned = a.fixed || b.fixed;
        const min = pinned ? GAP_HQ : GAP;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 0.01;
        if (d < min) {
          const push = (min - d) / (pinned ? 1 : 2);
          const ux = dx / d;
          const uy = dy / d;
          if (!a.fixed) {
            a.x -= ux * push;
            a.y -= uy * push;
          }
          if (!b.fixed) {
            b.x += ux * push;
            b.y += uy * push;
          }
        }
      }
    }
  }
  return pts.map((p) => ({ ...p.s, xy: [p.x, p.y] }));
}

// arc between two points: a quadratic curve bowed upwards, bulge grows with distance
function arcPath([x1, y1], [x2, y2], min = 10) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const bulge = Math.max(min, len * 0.32);
  return `M${x1.toFixed(1)},${y1.toFixed(1)} Q${((x1 + x2) / 2).toFixed(1)},${((y1 + y2) / 2 - bulge).toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
}

function Arc({ d, on, i }) {
  return (
    <g className={`k-pmap-arc${on ? ' is-active' : ''}`} style={{ '--i': i }}>
      <path className="k-pmap-arc-base" d={d} pathLength="1" />
      {on && (
        <>
          <path className="k-pmap-arc-hot" d={d} pathLength="1" />
          <circle className="k-pmap-spark" r="4">
            <animateMotion dur="1.4s" repeatCount="indefinite" path={d} />
          </circle>
        </>
      )}
    </g>
  );
}

function Dot({ s, i, on, pick, release }) {
  return (
    <button
      type="button"
      className={`k-pmap-dot is-${s.kind}${s.near ? ' is-near' : ''}${on ? ' is-active' : ''}`}
      style={{ ...pctOf(s.xy, MAP_W, MAP_H), '--i': i }}
      onMouseEnter={() => pick(s.name)}
      onFocus={() => pick(s.name)}
      onBlur={release}
      aria-label={`${s.name}: ${s.role}`}
    >
      <span className="k-pmap-ping" aria-hidden="true"></span>
    </button>
  );
}

export default function HomeProjectsMap() {
  const [ref, inView] = useInView({ threshold: 0.2 });
  const sites = useMemo(
    () => spread(projectRegions.flatMap((r) => r.sites.map((s) => ({ ...s, region: r.region, near: r.region === 'India', xy: mapPoint(s.lat, s.lon) })))),
    [],
  );
  const hq = sites.find((s) => s.kind === 'hq');
  const targets = sites.filter((s) => s !== hq);
  const overseas = targets.filter((s) => !s.near); // arcs only where the distance reads at this scale
  const [active, setActive] = useState(targets[0].name);
  const [hold, setHold] = useState(false);

  // auto-cycle through the sites while the section is on screen and nothing is hovered
  useEffect(() => {
    if (!inView || hold) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setTimeout(() => {
      const i = targets.findIndex((s) => s.name === active);
      setActive(targets[(i + 1) % targets.length].name);
    }, CYCLE);
    return () => clearTimeout(id);
  }, [active, hold, inView, targets]);

  const pick = (name) => {
    setActive(name);
    setHold(true);
  };
  const release = () => setHold(false);
  const current = sites.find((s) => s.name === active);

  return (
    <section className={`section-lg k-pmap${inView ? ' is-in' : ''}`} ref={ref}>
      <div className="container">
        <div className="k-section-head text-center">
          <BlurText
            text="Three countries. Two continents. One standard."
            className="k-section-title"
            highlight={['Two', 'continents.', 'One', 'standard.']}
          />
          <p className="k-lead mx-auto">
            From our factory in Bengaluru to hydropower in Nepal and the grid in Somaliland – KPRS transformers power projects across India
            and abroad.
          </p>
        </div>

        <div className="row g-4 g-xl-5 align-items-center">
          {/* Map (wide: 9 of 12 columns) */}
          <div className="col-12 col-lg-8 col-xxl-9">
            <div className="k-pmap-stage" onMouseLeave={release}>
              <div className="k-pmap-map">
                <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="k-pmap-svg" aria-hidden="true">
                  <defs>
                    <linearGradient id="k-pmap-arc" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#0449a9" />
                      <stop offset="1" stopColor="#f83c05" />
                    </linearGradient>
                    <radialGradient id="k-pmap-glow">
                      <stop offset="0" stopColor="#f83c05" stopOpacity=".35" />
                      <stop offset="1" stopColor="#f83c05" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* graticule every 30° */}
                  <g className="k-pmap-grid">
                    {[0, 30, 60, 90, 120, 150].map((lon) => {
                      const [x] = mapPoint(0, lon);
                      return <line key={`v${lon}`} x1={x} y1="0" x2={x} y2={MAP_H} />;
                    })}
                    {[-30, 0, 30, 60].map((lat) => {
                      const [, y] = mapPoint(lat, 0);
                      return <line key={`h${lat}`} x1="0" y1={y} x2={MAP_W} y2={y} />;
                    })}
                  </g>

                  <path className="k-pmap-land" d={landPath} />
                  {Object.entries(servedPaths).map(([name, d]) => (
                    <path key={name} className="k-pmap-served" d={d} />
                  ))}

                  {/* arcs from the factory to the overseas sites */}
                  {overseas.map((s, i) => (
                    <Arc key={s.name} d={arcPath(hq.xy, s.xy, 14)} on={s.name === active} i={i} />
                  ))}

                  {current && <circle className="k-pmap-halo" cx={current.xy[0]} cy={current.xy[1]} r={current.near ? 16 : 30} fill="url(#k-pmap-glow)" />}
                </svg>
              </div>

              {/* overlay in map coordinates (not faded at the edges): dots and card */}
              <div className="k-pmap-layer" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
                {/* the factory last, so it sits on top of the Karnataka cluster */}
                {[...targets, hq].map((s, i) => (
                  <Dot key={s.name} s={s} i={i} on={s.name === active} pick={pick} release={release} />
                ))}

                {/* info card of the active site (open Indian Ocean) */}
                {current && (
                  <div className={`k-pmap-label is-${current.kind}`} aria-live="polite">
                    <small>{current.region}</small>
                    <strong key={current.name}>{current.name}</strong>
                    <span key={`r-${current.name}`}>{current.spec ? `${current.role} · ${current.spec}` : current.role}</span>
                  </div>
                )}
              </div>
            </div>

            <ul className="k-pmap-legend">
              <li>
                <i className="is-project"></i>Project sites
              </li>
              <li>
                <i className="is-client"></i>Utility clients
              </li>
              <li>
                <i className="is-served"></i>Countries we deliver to
              </li>
              <li>
                <i className="is-arc"></i>Shipped from Bengaluru
              </li>
            </ul>
          </div>

          {/* Grouped list (narrow column: two lines per site) */}
          <div className="col-12 col-lg-4 col-xxl-3">
            <div className="k-pmap-list" onMouseLeave={release}>
              {projectRegions.map((r) => (
                <div className="k-pmap-group" key={r.region}>
                  <div className="k-pmap-group-head">
                    <span>{r.region}</span>
                    <span>{String(r.sites.length).padStart(2, '0')}</span>
                  </div>
                  <ul>
                    {r.sites.map((s) => (
                      <li
                        key={s.name}
                        className={`k-pmap-row is-${s.kind}${s.name === active ? ' is-active' : ''}`}
                        onMouseEnter={() => pick(s.name)}
                      >
                        <span className="k-pmap-row-dot" aria-hidden="true"></span>
                        <span className="k-pmap-row-name">{s.name}</span>
                        <span className="k-pmap-row-meta">{s.coords ? `${fmt(s.lat, 'N', 'S')} · ${fmt(s.lon, 'E', 'W')}` : s.spec}</span>
                        {s.tag && <span className="k-pmap-row-tag">{s.tag}</span>}
                        <span className="k-pmap-row-role">{s.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
