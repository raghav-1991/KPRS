import { useEffect, useMemo, useState } from 'react';
import { BlurText } from '@/components/effects';
import useInView from '@/hooks/useInView';
import { MAP_W, MAP_H, mapPoint, landPath, servedPaths } from '@/data/projectsMap';
import { projectRegions } from '@/data/projectSites';

/*
 * Projects map – where KPRS transformers work (layout after the "Global presence" map on
 * moldtekengineering.com): a regional map with the countries we have delivered to shaded,
 * pulsing dots for each site, arcs from the Bengaluru factory and a grouped list on the right.
 * One site is "active" at a time: it cycles on its own and follows hover / focus on the list or a dot;
 * the active arc lights up and a spark travels along it.
 */

const CYCLE = 2600; // ms per site
// info card for the active site sits in the open Arabian Sea (fractions of the map); a leader line joins it to the dot
const CARD = { x: 0.24, y: 0.7, w: 0.3 };

const fmt = (v, pos, neg) => `${Math.abs(v).toFixed(2)}°${v >= 0 ? pos : neg}`;

// arc from the factory to a site: a quadratic curve bowed upwards, bulge grows with distance
function arcPath([x1, y1], [x2, y2]) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const bulge = Math.max(18, len * 0.32);
  return `M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${(my - bulge).toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
}

export default function HomeProjectsMap() {
  const [ref, inView] = useInView({ threshold: 0.2 });
  const sites = useMemo(
    () => projectRegions.flatMap((r) => r.sites.map((s) => ({ ...s, region: r.region, xy: mapPoint(s.lat, s.lon) }))),
    [],
  );
  const hq = sites.find((s) => s.kind === 'hq');
  const targets = sites.filter((s) => s !== hq);
  const [active, setActive] = useState(targets[0].name);
  const [hold, setHold] = useState(false);

  // auto-cycle through the sites while the section is on screen and nothing is hovered
  useEffect(() => {
    if (!inView || hold) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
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
  const pct = ([x, y]) => ({ left: `${(x / MAP_W) * 100}%`, top: `${(y / MAP_H) * 100}%` });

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
            From our factory in Bengaluru to hydropower in Nepal and the grid in Somaliland – KPRS transformers power projects across India and
            abroad.
          </p>
        </div>

        <div className="row g-4 g-xl-5 align-items-center">
          {/* Map (wide: 9 of 12 columns) */}
          <div className="col-12 col-lg-8 col-xxl-9">
            <div className="k-pmap-map" onMouseLeave={release}>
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

                {/* graticule every 5° */}
                <g className="k-pmap-grid">
                  {Array.from({ length: 13 }, (_, i) => 40 + i * 5).map((lon) => {
                    const [x] = mapPoint(0, lon);
                    return <line key={`v${lon}`} x1={x} y1="0" x2={x} y2={MAP_H} />;
                  })}
                  {Array.from({ length: 7 }, (_, i) => 5 + i * 5).map((lat) => {
                    const [, y] = mapPoint(lat, 0);
                    return <line key={`h${lat}`} x1="0" y1={y} x2={MAP_W} y2={y} />;
                  })}
                </g>

                <path className="k-pmap-land" d={landPath} />
                {Object.entries(servedPaths).map(([name, d]) => (
                  <path key={name} className="k-pmap-served" d={d} />
                ))}

                {/* arcs from the factory */}
                {targets.map((s, i) => {
                  const d = arcPath(hq.xy, s.xy);
                  const on = s.name === active;
                  return (
                    <g key={s.name} className={`k-pmap-arc${on ? ' is-active' : ''}`} style={{ '--i': i }}>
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
                })}

                {current && <circle className="k-pmap-halo" cx={current.xy[0]} cy={current.xy[1]} r="46" fill="url(#k-pmap-glow)" />}
                {current && (() => {
                  // leader: from the card edge nearest the dot to the dot
                  const right = current.xy[0] > (CARD.x + CARD.w / 2) * MAP_W;
                  const ax = (right ? CARD.x + CARD.w : CARD.x) * MAP_W;
                  const ay = CARD.y * MAP_H;
                  return <path className="k-pmap-leader" key={current.name} d={`M${ax},${ay} L${current.xy[0]},${current.xy[1]}`} pathLength="1" />;
                })()}
              </svg>

              {/* dots (HTML, so they stay round and crisp at any size) */}
              {sites.map((s, i) => (
                <button
                  type="button"
                  key={s.name}
                  className={`k-pmap-dot is-${s.kind}${s.name === active ? ' is-active' : ''}`}
                  style={{ ...pct(s.xy), '--i': i }}
                  onMouseEnter={() => pick(s.name)}
                  onFocus={() => pick(s.name)}
                  onBlur={release}
                  aria-label={`${s.name}: ${s.role}`}
                >
                  <span className="k-pmap-ping" aria-hidden="true"></span>
                </button>
              ))}

              {/* info card of the active site */}
              {current && (
                <div
                  className={`k-pmap-label is-${current.kind}`}
                  style={{ left: `${CARD.x * 100}%`, top: `${CARD.y * 100}%`, width: `${CARD.w * 100}%` }}
                  aria-live="polite"
                >
                  <small>{current.region}</small>
                  <strong key={current.name}>{current.name}</strong>
                  <span key={`r-${current.name}`}>{current.spec ? `${current.role} · ${current.spec}` : current.role}</span>
                </div>
              )}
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
