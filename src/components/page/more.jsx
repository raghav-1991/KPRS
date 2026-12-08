// Extra building blocks for the newer inner pages (same tokens and motion as the rest of the site).
import { Link } from 'react-router-dom';
import { FocusCards, NumberTicker, SpotlightCard } from '@/components/effects';
import { useLightbox } from '@/components/ui/Lightbox';
import { productLinks } from '@/data/morePages';
import { SectionHead } from '@/components/page';
import { CountText } from '@/components/effects/inner';
import { NumberRoll } from '@/components/effects/about';

/** Row of glass stat tiles with count-up numbers. stats = [{ prefix?, value, start?, suffix?, label }]; roll = odometer digits instead of the count-up */
export function StatTiles({ stats, className = '', roll = false }) {
  return (
    <div className={`k-stat-tiles ${className}`} data-cues="slideInUp">
      {stats.map((s) => (
        <div className="k-stat-tile" key={s.label}>
          <strong className={roll ? 'is-roll' : undefined}>
            {s.prefix && <small className="k-num-prefix">{s.prefix}</small>}
            {roll ? (
              <NumberRoll value={s.value} suffix={s.suffix || ''} />
            ) : (
              <NumberTicker value={s.value} start={s.start || 0} suffix={s.suffix || ''} />
            )}
          </strong>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

/** Overview highlight tiles (value + unit + label); numbers count up when scrolled into view. */
export function HighlightRow({ items }) {
  return (
    <div className="k-highlight-row" data-cues="slideInUp">
      {items.map((h) => (
        <div className="k-highlight" key={h.label}>
          <strong>
            {h.prefix && <small className="k-num-prefix">{h.prefix}</small>}
            <CountText text={h.value} /> {h.unit && <small>{h.unit}</small>}
          </strong>
          <span>{h.label}</span>
        </div>
      ))}
    </div>
  );
}

/** Focus-cards gallery whose cards open the site lightbox. */
export function LightboxGallery({ items, ratio, className = '' }) {
  const { open } = useLightbox();
  return (
    <FocusCards
      items={items}
      ratio={ratio}
      className={className}
      onOpen={(it) => open({ type: 'image', src: it.full || it.src, title: it.sub ? `${it.title} – ${it.sub}` : it.title })}
    />
  );
}

/** Icon feature tiles. items = [{ icon, title, text }] */
export function FeatureTiles({ items, cols = 4, className = '' }) {
  return (
    <div className={`k-ftiles is-${cols} ${className}`} data-cues="slideInUp">
      {items.map((f) => (
        <SpotlightCard className="k-ftile" key={f.title} tilt>
          <span className="k-icon-badge">
            <i className={`bi ${f.icon}`}></i>
          </span>
          <h3>{f.title}</h3>
          {f.text && <p>{f.text}</p>}
        </SpotlightCard>
      ))}
    </div>
  );
}

/** "Other products" strip – every product except `current`. */
export function OtherProducts({ current }) {
  return (
    <section className="section-lg">
      <div className="container">
        <SectionHead eyebrow="Products" title="Other Products" highlight={['Products']} center />
        <div className="k-other-products" data-cues="slideInUp">
          {productLinks
            .filter((p) => p.key !== current)
            .map((p) => (
              <Link to={p.to} className="k-op-card" key={p.key}>
                <span className="k-op-media">
                  <img src={p.image} alt={p.title} loading="lazy" />
                </span>
                <span className="k-op-body">
                  <span>{p.title}</span>
                  <i className="bi bi-arrow-up-right"></i>
                </span>
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
