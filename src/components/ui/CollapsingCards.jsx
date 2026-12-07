import { useState } from 'react';

/*
 * Collapsing Cards accordion (ported from the 21st.dev / Cue "cue-collapsing-cards-accordion", plain JS).
 * A horizontal row of image cards: hovering, clicking or focusing a card expands it with a smooth flex
 * transition while the others collapse to vertical wordmarks. On phones the cards stack vertically.
 *
 * Props
 *  - items: [{ id, wordmark, title, image, imagePosition, content }]
 *      image fills the whole card (background-size: cover); imagePosition: which part stays in view
 *      when the card crops it (CSS background-position, default 'center')
 *      wordmark: short label shown on a collapsed card; content: extra nodes under the title
 *      (text, buttons…) shown on the open card
 *  - defaultIndex: card open at first (0-based, default 0)
 *  - className: e.g. to set the height (the row fills its container's height)
 *
 * Styles: src/styles/_collapsing-cards.scss
 */

export default function CollapsingCards({ items = [], defaultIndex = 0, className = '' }) {
  const [active, setActive] = useState(defaultIndex);
  const total = String(items.length).padStart(2, '0');

  return (
    <div className={`cc-cards ${className}`.trim()}>
      {items.map((c, i) => {
        const isActive = active === i;
        return (
          <div
            key={c.id || c.title}
            className={`cc-card${isActive ? ' active' : ''}`}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            aria-label={isActive ? undefined : c.title}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                setActive(i);
              }
            }}
          >
            <div
              className="cc-img"
              style={{ backgroundImage: `url('${c.image}')`, backgroundPosition: c.imagePosition || undefined }}
              role="img"
              aria-label={c.title}
            />
            <div className="cc-v-title" aria-hidden="true">
              {c.wordmark}
            </div>
            <div className="cc-content">
              <div className="cc-idx">
                {String(i + 1).padStart(2, '0')} / {total}
              </div>
              <div className="cc-meta" aria-hidden={!isActive}>
                <h3 className="cc-title">{c.title}</h3>
                {c.content ? <div className="cc-body">{c.content}</div> : null}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export { CollapsingCards as Component };
