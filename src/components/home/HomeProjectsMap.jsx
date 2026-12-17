import { useEffect, useMemo, useState } from 'react';
import { BlurText } from '@/components/effects';
import useInView from '@/hooks/useInView';
import { MAP_W, MAP_H, mapPoint, landPath, servedPaths, INSET_W, INSET_H, insetPoint, insetLand, insetIndia } from '@/data/projectsMap';
import { projectRegions } from '@/data/projectSites';

/*
 * Projects map – where KPRS transformers work (layout after the "Global presence" map on
 * moldtekengineering.com): a world map (cropped around India) with the countries we have delivered to
 * shaded, pulsing dots, arcs from the Bengaluru factory and a grouped list on the right. The Karnataka
 * sites are too close together at world scale, so they sit in a big zoomed inset in the Indian Ocean,
 * joined to India by magnifier lines.
 * One site is "active" at a time: it cycles on its own and follows hover / focus on the list or a dot.
 */

const CYCLE = 2600; // ms per site
// zoomed Karnataka inset, in world-map units (open Indian Ocean, between Madagascar and Australia)
// it may hang below the map edge (the stage leaves room for it)
const BOX = { x: 575, y: 228, w: 210, h: 210 };
const OVERHANG = Math.max(0, BOX.y + BOX.h - MAP_H); // map units below the map
// the area the inset shows (same bounds as the inset map data: lon 72…81, lat 10…19)
const AREA = { nw: mapPoint(19, 72), se: mapPoint(10, 81) };
const inInset = (s) => s.lat >= 10 && s.lat <= 19 && s.lon >= 72 && s.lon <= 81;

const fmt = (v, pos, neg) => `${Math.abs(v).toFixed(2)}°${v >= 0 ? pos : neg}`;
const pctOf = ([x, y], w, h) => ({ left: `${(x / w) * 100}%`, top: `${(y / h) * 100}%` });

// arc between two points: a quadratic curve bowed upwards, bulge grows with distance
function arcPath([x1, y1], [x2, y2], min = 10) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const bulge = Math.max(min, len * 0.32);
  return `M${x1.toFixed(1)},${y1.toFixed(1)} Q${((x1 + x2) / 2).toFixed(1)},${((y1 + y2) / 2 - bulge).toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
}

function Arc({ d, on, i, spark = 4 }) {
  return (
    <g className={`k-pmap-arc${on ? ' is-active' : ''}`} style={{ '--i': i }}>
      <path className="k-pmap-arc-base" d={d} pathLength="1" />
      {on && (
        <>
          <path className="k-pmap-arc-hot" d={d} pathLength="1" />
          <circle className="k-pmap-spark" r={spark}>
            <animateMotion dur="1.4s" repeatCount="indefinite" path={d} />
          </circle>
        </>
      )}
    </g>
  );
}

function Dot({ s, i, on, pos, pick, release }) {
  return (
    <button
      type="button"
      className={`k-pmap-dot is-${s.kind}${on ? ' is-active' : ''}`}
      style={{ ...pos, '--i': i }}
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
    () =>
      projectRegions.flatMap((r) =>
        r.sites.map((s) => ({ ...s, region: r.region, xy: mapPoint(s.lat, s.lon), inset: inInset(s) ? insetPoint(s.lat, s.lon) : null })),
      ),
    [],
  );
  const hq = sites.find((s) => s.kind === 'hq');
  const targets = sites.filter((s) => s !== hq);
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
  const world = targets.filter((s) => !s.inset); // overseas sites: drawn on the world map
  const local = sites.filter((s) => s.inset); // Karnataka sites (incl. HQ): drawn in the inset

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
            <div className="k-pmap-stage" onMouseLeave={release} style={{ paddingBottom: `${((OVERHANG + 8) / MAP_W) * 100}%` }}>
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
                    {Array.from({ length: 10 }, (_, i) => -90 + i * 30).map((lon) => {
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

                  {/* magnifier: the Karnataka area on the map, joined to the inset */}
                  <g className="k-pmap-zoom">
                    <rect x={AREA.nw[0]} y={AREA.nw[1]} width={AREA.se[0] - AREA.nw[0]} height={AREA.se[1] - AREA.nw[1]} rx="2" />
                    <line x1={AREA.nw[0]} y1={AREA.se[1]} x2={BOX.x} y2={BOX.y} />
                    <line x1={AREA.se[0]} y1={AREA.se[1]} x2={BOX.x + BOX.w} y2={BOX.y} />
                  </g>

                  {/* arcs from the factory to the overseas sites */}
                  {world.map((s, i) => (
                    <Arc key={s.name} d={arcPath(hq.xy, s.xy, 14)} on={s.name === active} i={i} />
                  ))}

                  {current && !current.inset && (
                    <circle className="k-pmap-halo" cx={current.xy[0]} cy={current.xy[1]} r="30" fill="url(#k-pmap-glow)" />
                  )}
                </svg>
              </div>

              {/* overlay in map coordinates (not faded at the edges): dots, inset, card */}
              <div className="k-pmap-layer" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
                {/* world dots: the factory and the overseas sites */}
                {[hq, ...world].map((s, i) => (
                  <Dot key={s.name} s={s} i={i} on={s.name === active} pos={pctOf(s.xy, MAP_W, MAP_H)} pick={pick} release={release} />
                ))}

                {/* zoomed Karnataka inset */}
                <div
                  className="k-pmap-inset"
                  style={{
                    left: `${(BOX.x / MAP_W) * 100}%`,
                    top: `${(BOX.y / MAP_H) * 100}%`,
                    width: `${(BOX.w / MAP_W) * 100}%`,
                    height: `${(BOX.h / MAP_H) * 100}%`,
                  }}
                >
                  <svg viewBox={`0 0 ${INSET_W} ${INSET_H}`} className="k-pmap-svg" aria-hidden="true">
                    <path className="k-pmap-land" d={insetLand} />
                    <path className="k-pmap-served" d={insetIndia} />
                    {local
                      .filter((s) => s !== hq)
                      .map((s, i) => (
                        <Arc key={s.name} d={arcPath(hq.inset, s.inset, 12)} on={s.name === active} i={i} spark={5} />
                      ))}
                    {current?.inset && (
                      <circle className="k-pmap-halo" cx={current.inset[0]} cy={current.inset[1]} r="42" fill="url(#k-pmap-glow)" />
                    )}
                  </svg>
                  {local.map((s, i) => (
                    <Dot
                      key={s.name}
                      s={s}
                      i={i + 3}
                      on={s.name === active}
                      pos={pctOf(s.inset, INSET_W, INSET_H)}
                      pick={pick}
                      release={release}
                    />
                  ))}
                  <span className="k-pmap-inset-cap">Karnataka, India</span>
                </div>

                {/* info card of the active site */}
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
