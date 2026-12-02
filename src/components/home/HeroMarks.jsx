// Crisp vector artwork for the hero: certification marks (redrawn from the marks on
// KPRS's own banners), the "34 Years" seal and the ISO badge.
// NOTE: ISI / BEE / star-label are faithful redraws, not official files – swap in the
// official artwork from BIS / BEE if you have it.

import { useId } from 'react';

/** ISI certification mark. */
export function IsiMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 172 135" role="img" aria-label="ISI mark">
      <g fill="none" stroke="#111" strokeWidth="9.6" strokeLinejoin="miter" strokeLinecap="butt">
        <rect x="14.8" y="12.6" width="142.4" height="108.4" rx="17" />
        <path d="M50.6 28.4V93" />
        <path d="M32.8 83V103.4H105.2V67.6H69.4V30.4H141.5V49.6" />
        <path d="M123.4 40V108" />
      </g>
    </svg>
  );
}

/** Bureau of Energy Efficiency mark. */
export function BeeMark({ className = '' }) {
  const font = "Impact, 'Oswald', 'Arial Narrow Bold', 'Arial Narrow', sans-serif";
  return (
    <svg className={className} viewBox="0 0 108 128" role="img" aria-label="BEE – Energy is life, conserve it">
      <text x="4" y="21" fill="#1d4f9f" fontFamily={font} fontSize="17.5" textLength="100" lengthAdjust="spacingAndGlyphs">
        ENERGY IS LIFE
      </text>
      {/* square: blue top, green bottom */}
      <rect x="4" y="26" width="100" height="40" fill="#1d4f9f" />
      <rect x="4" y="66" width="100" height="37" fill="#3daa4a" />
      <rect x="86" y="60" width="18" height="12.5" fill="#3daa4a" />
      {/* lightning bolt: upper wedge, band, lower wedge */}
      <g fill="#eef6fd">
        <polygon points="57,31 34,60 77,60" />
        <rect x="24" y="60" width="62" height="12.5" />
        <polygon points="46,72.5 86,72.5 54,100" />
      </g>
      <text x="55" y="70.6" fill="#1d4f9f" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11" textAnchor="middle" letterSpacing="4.2">
        BEE
      </text>
      {/* water drop */}
      <path d="M21.5 86 C18 92 16.5 95 16.5 98 a5 5 0 0 0 10 0 C26.5 95 25 92 21.5 86 Z" fill="#fff" />
      <text x="4" y="124" fill="#1d4f9f" fontFamily={font} fontSize="17.5" textLength="10" lengthAdjust="spacingAndGlyphs">
        C
      </text>
      <circle cx="21.2" cy="117.2" r="6.6" fill="#3daa4a" />
      <path d="M21.2 110.4 C19.6 113 18.8 114.4 18.8 115.6 a2.4 2.4 0 0 0 4.8 0 C23.6 114.4 22.8 113 21.2 110.4 Z" fill="#fff" />
      <text x="29.5" y="124" fill="#1d4f9f" fontFamily={font} fontSize="17.5" textLength="74.5" lengthAdjust="spacingAndGlyphs">
        NSERVE IT
      </text>
    </svg>
  );
}

/** "Power Savings Guide" star label. */
export function StarLabelMark({ className = '' }) {
  const stars = [
    [27, 57],
    [45, 34],
    [73, 24],
    [101, 34],
    [119, 57],
  ];
  const star = (cx, cy, r = 9.6) => {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const rr = i % 2 === 0 ? r : r * 0.45;
      pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
    }
    return pts.join(' ');
  };
  const sans = "'Arial Black', Arial, sans-serif";
  return (
    <svg className={className} viewBox="0 0 146 136" role="img" aria-label="Power savings guide – more stars, more savings">
      <rect x="4" y="4" width="138" height="128" rx="3" fill="#fdf2b9" />
      <path d="M10 70 A63 63 0 0 1 136 70 H105.5 A32.5 32.5 0 0 0 40.5 70 Z" fill="#d8262c" />
      {stars.map(([x, y], i) => (
        <g key={i}>
          <polygon points={star(x, y)} fill="#fff" />
          <text x={x} y={y + 2.6} fontFamily={sans} fontSize="7" fontWeight="900" fill="#333" textAnchor="middle">
            {i + 1}
          </text>
        </g>
      ))}
      <text x="73" y="55" fontFamily={sans} fontSize="6.4" fontWeight="900" fill="#2b2b2b" textAnchor="middle">
        MORE STARS
      </text>
      <text x="73" y="63.5" fontFamily={sans} fontSize="6.4" fontWeight="900" fill="#2b2b2b" textAnchor="middle">
        MORE SAVINGS
      </text>
      <path d="M4 67 H142 V98 L88 116 H58 L4 98 Z" fill="#222" />
      <text x="73" y="84.5" fontFamily={sans} fontSize="12.6" fontWeight="900" fill="#fff" textAnchor="middle" textLength="118" lengthAdjust="spacingAndGlyphs">
        POWER SAVINGS
      </text>
      <text x="73" y="98" fontFamily={sans} fontSize="12.6" fontWeight="900" fill="#fff" textAnchor="middle">
        GUIDE
      </text>
      <rect x="4" y="123" width="138" height="9" fill="#222" />
      <circle cx="73" cy="112" r="14.5" fill="#fdf2b9" stroke="#222" strokeWidth="2.4" />
      <text x="73" y="118.5" fontFamily="Arial, sans-serif" fontSize="17" fontWeight="900" fill="#2f9a43" textAnchor="middle">
        ₹
      </text>
    </svg>
  );
}

/** Circular "34 Years" badge: glass disc, turning gradient ring, rotating circular text, counting number. */
export function ExperienceBadge({ value = 30, className = '' }) {
  const uid = useId().replace(/:/g, '');
  return (
    <div className={`k-badge30 ${className}`} role="img" aria-label="34 years of experience, since 1992">
      <span className="k-badge30-ring" aria-hidden="true"></span>
      <svg className="k-badge30-text" viewBox="0 0 240 240" aria-hidden="true">
        <defs>
          <path id={`k-badge30-path-${uid}`} d="M120,120 m-97,0 a97,97 0 1,1 194,0 a97,97 0 1,1 -194,0" />
        </defs>
        <text>
          <textPath href={`#k-badge30-path-${uid}`} textLength="604" lengthAdjust="spacing">
            34 YEARS OF EXPERIENCE • SINCE 1992 • KPRS TRANSFORMERS •
          </textPath>
        </text>
      </svg>
      <div className="k-badge30-core" aria-hidden="true">
        <i className="bi bi-lightning-charge-fill"></i>
        <span className="k-badge30-num">
          {value}
          <sup>+</sup>
        </span>
        <span className="k-badge30-label">Years</span>
      </div>
    </div>
  );
}

/** ISO 9001:2015 certified badge (as shown on the KPRS banner). */
export function IsoBadge({ className = '' }) {
  return (
    <div className={`k-iso ${className}`} role="img" aria-label="ISO 9001:2015 certified">
      <span className="k-iso-icon">
        <i className="bi bi-shield-fill-check"></i>
      </span>
      <span className="k-iso-text">
        <strong>ISO</strong>
        <span>9001:2015</span>
        <em>Certified</em>
      </span>
    </div>
  );
}
