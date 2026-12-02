import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { products } from '@/data/kprs';
import { BlurText, Eyebrow, ShimmerButton, SpotlightCard, Tags } from '@/components/effects';
import useInView from '@/hooks/useInView';

/*
 * Our Products – starts as a card deck (after the 21st.dev Fan Deck Card): a tidy
 * pile with the top card showing. The first hover (or "View All Products" on touch /
 * keyboard) deals the cards out into the 3 + 2 grid (FLIP animation), and the grid stays.
 * On the deck: click / swipe / arrow keys bring a card to the top.
 */

const prefersReduced = () =>
  typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function ProductCardContent({ product, index }) {
  return (
    <>
      <div className="k-product-img" style={product.image ? { '--img': `url(${product.image})` } : undefined}>
        {product.image ? (
          <img
            src={product.image}
            srcSet={product.imageSm ? `${product.imageSm} 600w, ${product.image} 900w` : undefined}
            sizes="(max-width: 575px) 92vw, (max-width: 991px) 46vw, 420px"
            width="900"
            height="675"
            alt={product.title}
            loading="lazy"
            draggable={false}
          />
        ) : (
          <div className="k-product-visual">
            <i className="bi bi-patch-check"></i>
            <div className="k-product-standards">
              {product.standards.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        )}
        <span className="k-product-index">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="k-product-body">
        <Tags tags={product.tags} />
        <h3>{product.title}</h3>
        <p>{product.text}</p>
        <ShimmerButton size="sm" href={product.href}>
          Read more<span className="visually-hidden"> about {product.title}</span>
        </ShimmerButton>
      </div>
    </>
  );
}

export default function HomeProducts() {
  const n = products.length;
  const [showGrid, setShowGrid] = useState(false); // once open, the grid stays
  const [deckRef, deckIn] = useInView({ threshold: 0.2 }); // deck cards blur in when scrolled into view
  const [order, setOrder] = useState(() => products.map((_, i) => i)); // order[0] is on top
  const [lifting, setLifting] = useState(null);
  const cardEls = useRef({});
  const firstRects = useRef(null);
  const swipe = useRef(null);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  /** Deal the deck out into the grid (one time), remembering where each card was so it can fly to its spot. */
  const openGrid = () => {
    if (showGrid) return;
    const rects = {};
    Object.entries(cardEls.current).forEach(([k, el]) => {
      if (el) rects[k] = el.getBoundingClientRect();
    });
    firstRects.current = rects;
    setShowGrid(true);
  };

  const onEnter = (e) => {
    if (e.pointerType !== 'touch') openGrid();
  };

  // FLIP: animate every card from its old position to its new one.
  useLayoutEffect(() => {
    const first = firstRects.current;
    if (!first) return;
    firstRects.current = null;
    if (prefersReduced()) return;
    Object.entries(cardEls.current).forEach(([k, el]) => {
      if (!el || !first[k]) return;
      const last = el.getBoundingClientRect();
      const dx = first[k].left + first[k].width / 2 - (last.left + last.width / 2);
      const dy = first[k].top + first[k].height / 2 - (last.top + last.height / 2);
      const base = getComputedStyle(el).transform;
      const end = base === 'none' ? 'translate(0, 0)' : base;
      const stagger = (showGrid ? Number(k) : order.indexOf(Number(k))) * 40;
      el.animate([{ transform: `translate(${dx}px, ${dy}px) ${end}` }, { transform: end }], {
        duration: 650,
        delay: stagger,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        fill: 'backwards',
      });
    });
  }, [showGrid]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Bring a card to the top of the deck: it lifts clear first, then tucks in. */
  const toTop = (idx) => {
    if (order[0] === idx || lifting !== null) return;
    if (prefersReduced()) {
      setOrder((o) => [idx, ...o.filter((x) => x !== idx)]);
      return;
    }
    setLifting(idx);
    timers.current.push(setTimeout(() => setOrder((o) => [idx, ...o.filter((x) => x !== idx)]), 230));
    timers.current.push(setTimeout(() => setLifting(null), 560));
  };
  const deal = (dir) => toTop(dir === 1 ? order[1] : order[n - 1]);
  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      deal(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      deal(-1);
    }
  };

  const topIndex = order[0];

  return (
    <section className="section-box">
      <div className="section-lg k-panel">
        <div className="container">
          <div className="k-section-head text-center">
            <Eyebrow>What we make</Eyebrow>
            <BlurText text="Our Products" className="k-section-title mt-3" highlight={['Products']} />
            <p className="k-lead mx-auto">
              Distribution, power, furnace, solar, dry type and special type transformers – built to each project’s requirements.
            </p>
          </div>

          {/* First hover anywhere in here opens the grid */}
          <div className="k-products-stage" onPointerEnter={onEnter}>
            {!showGrid ? (
              <>
                <div
                  ref={deckRef}
                  className="k-deck"
                  role="group"
                  aria-roledescription="card deck"
                  aria-label="Our products – hover to see all"
                  onKeyDown={onKey}
                  onPointerDown={(e) => {
                    swipe.current = { x: e.clientX, t: e.timeStamp };
                  }}
                  onPointerUp={(e) => {
                    const s = swipe.current;
                    swipe.current = null;
                    if (!s) return;
                    const dx = e.clientX - s.x;
                    if (Math.abs(dx) > 40 && e.timeStamp - s.t < 600) deal(dx < 0 ? 1 : -1);
                  }}
                >
                  {products.map((product, idx) => {
                    const i = order.indexOf(idx); // place in the pile
                    const isTop = i === 0;
                    const style = {
                      '--ry': `${i * 9}px`,
                      '--rr': `${(i % 2 ? -1 : 1) * i * 1.6}deg`,
                      '--rs': 1 - i * 0.035,
                      zIndex: lifting === idx ? 100 : n - i,
                    };
                    return (
                      <div
                        key={product.title}
                        ref={(el) => {
                          cardEls.current[idx] = el;
                        }}
                        className={`k-deck-card${isTop ? ' is-top' : ''}${lifting === idx ? ' is-lift' : ''}`}
                        style={style}
                        role="button"
                        tabIndex={isTop ? 0 : -1}
                        aria-current={isTop || undefined}
                        aria-label={isTop ? `${product.title}. On top.` : `Bring ${product.title} to the top`}
                        onClick={() => toTop(idx)}
                      >
                        <SpotlightCard className={`k-product-card k-kb-in${deckIn ? " is-in" : ""}`} style={{ "--kb-i": i }}>
                          <ProductCardContent product={product} index={idx} />
                        </SpotlightCard>
                      </div>
                    );
                  })}
                </div>

                <div className="k-deck-ctl">
                  <button type="button" className="k-round-btn" onClick={() => deal(-1)} aria-label="Previous product">
                    <i className="bi bi-arrow-left"></i>
                  </button>
                  <span className="k-deck-status" aria-live="polite">
                    <strong>{products[topIndex].title}</strong>
                    <small>
                      {topIndex + 1} of {n}
                    </small>
                  </span>
                  <button type="button" className="k-round-btn" onClick={() => deal(1)} aria-label="Next product">
                    <i className="bi bi-arrow-right"></i>
                  </button>
                </div>
              </>
            ) : (
              /* Grid: 2 rows – 3 boxes on the first row, 2 centred on the second, all the same size */
              <div className="row g-4 justify-content-center">
                {products.map((product, idx) => (
                  <div className="col-12 col-sm-6 col-lg-4" key={product.title}>
                    <div
                      className="k-grid-card"
                      ref={(el) => {
                        cardEls.current[idx] = el;
                      }}
                    >
                      <SpotlightCard className="k-product-card k-kb-card">
                        <ProductCardContent product={product} index={idx} />
                      </SpotlightCard>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="k-deck-toggle">
              {!showGrid ? (
                // On the deck: deals the cards out (for touch / keyboard – mouse users just hover)
                <ShimmerButton icon="bi-grid-3x3-gap" onClick={openGrid} aria-expanded={false}>
                  View All Products
                </ShimmerButton>
              ) : (
                // Under the grid: link to the products page (placeholder until that page is built)
                <ShimmerButton href="#">View All Products</ShimmerButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
