import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/*
 * Photo Wheel (ported from the 21st.dev "photo-wheel" component to plain JSX + SCSS).
 * Square photos round the rim of a huge wheel: only its bottom shows, so the strip dips on the left
 * and climbs steeply to the right, each photo tilted to the curve. It opens by spinning in from the
 * right while each photo grows into place, then keeps turning slowly on its own; hovering a photo
 * brings it to a gentle stop.
 *
 * Changes from the original, for a section in the middle of a page:
 *  - it never holds the page: the page scroll turns the wheel as you pass (and sets which way it
 *    drifts), horizontal swipes / trackpad gestures over it turn it directly; vertical swipes and
 *    the mouse wheel still scroll the page
 *  - the opening plays when the section first comes into view, not on page load
 *  - gsap.context instead of @gsap/react's useGSAP (same cleanup, no extra package)
 *
 *  - each photo is a button: `onOpen(item)` on click / Enter (the Gallery page opens its lightbox)
 *
 * Props: items [{ src, alt, ... }], onOpen, speed, drift, children (overlay, e.g. a heading), className, label.
 * Styles: src/styles/_photo-wheel.scss
 */

/** One ring per layout: photo size, wheel radius and the wheel's lowest point across, in % of the
 *  section's width; how many photos go round; the space below the lowest photo, in % of screen height. */
const RINGS = [
  { id: 'phone', size: 44, radius: 150, x: 50, count: 19, pad: 30 },
  { id: 'tablet', size: 28, radius: 120, x: 30, count: 24, pad: 28 },
  { id: 'desktop', size: 19.5, radius: 103, x: 20, count: 29, pad: 8 },
];

// The opening: the wheel spins in by this much (degrees) while each photo opens in turn.
const SPIN = 55;

export default function PhotoWheel({ items, onOpen, speed = 1, drift = 4, children, className = '', label = 'Photo gallery' }) {
  const section = useRef(null);
  const settings = useRef({ speed, drift });
  useEffect(() => {
    settings.current = { speed, drift };
  }, [speed, drift]);

  useEffect(() => {
    const box = section.current;
    if (!box) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cleanup = () => {};

    const ctx = gsap.context(() => {
      const wheels = gsap.utils
        .toArray('[data-wheel]', box)
        .map((el) => ({ set: gsap.quickSetter(el, 'rotation', 'deg'), radius: Number(el.dataset.radius) }));
      const frames = gsap.utils.toArray('[data-frame]', box);

      // Where the wheel is: distance along the rim in px (eased after the input), plus the opening spin
      // in degrees. Each ring turns by distance / its own radius, so every layout moves at the same pace.
      const travel = { now: 0, goal: 0 };
      const intro = { deg: reduced ? 0 : -SPIN };
      const render = () => {
        const W = box.clientWidth || 1;
        wheels.forEach((w) => w.set(intro.deg + (travel.now / ((w.radius / 100) * W)) * (180 / Math.PI)));
      };

      let way = 1; // 1 carries the photos right to left, -1 back
      let hovered = 0;
      let drifting = false;
      let visible = false;
      let opened = reduced;
      let pace = 0;
      let running = false;
      let then = 0;

      const tick = () => {
        const now = performance.now();
        const dt = Math.min(0.05, (now - then) / 1000);
        then = now;
        const want = drifting && !hovered && !reduced ? (way * settings.current.drift * box.clientWidth) / 100 : 0;
        pace += (want - pace) * (1 - Math.exp(-dt * 2.2));
        travel.goal += pace * dt;
        travel.now += (travel.goal - travel.now) * (1 - Math.exp(-dt * 5));
        if (!visible || (want === 0 && Math.abs(pace) < 0.1 && Math.abs(travel.goal - travel.now) < 0.05)) {
          if (want === 0) pace = 0;
          travel.now = travel.goal;
          gsap.ticker.remove(tick);
          running = false;
        }
        render();
      };
      const wake = () => {
        if (running || !visible) return;
        running = true;
        then = performance.now();
        gsap.ticker.add(tick);
      };
      const push = (px) => {
        if (!px) return;
        way = Math.sign(px);
        travel.goal += px * settings.current.speed;
        if (reduced) {
          travel.now = travel.goal;
          render();
          return;
        }
        wake();
      };

      // The opening, held until the section first shows: photos hidden until then.
      render();
      if (!reduced) gsap.set(frames, { scale: 0.6, opacity: 0 });
      else box.classList.add('is-open');
      const open = () => {
        opened = true;
        box.classList.add('is-open'); // the heading rises with it (CSS)
        gsap.to(intro, { deg: 0, duration: 2.6, ease: 'power4.out', onUpdate: render });
        gsap.delayedCall(1.4, () => {
          drifting = true;
          wake();
        });
        frames.forEach((frame) => {
          const angle = Number(frame.dataset.angle);
          const step = Number(frame.dataset.step);
          // the left end of the strip (about 30 degrees round) opens first, then each photo to its right
          const order = Math.min(Math.max((30 - angle) / step, 0), 10);
          const delay = 0.15 + order * 0.08;
          gsap.to(frame, { scale: 1, opacity: 1, duration: 1.8, ease: 'power4.out', delay });
          gsap.fromTo(frame.firstElementChild, { scale: 1.45 }, { scale: 1, duration: 2.4, ease: 'power4.out', delay });
        });
      };

      // Page scroll turns the wheel as it passes; horizontal gestures over it turn it directly.
      let lastY = window.scrollY;
      const onScroll = () => {
        const y = window.scrollY;
        if (visible) push(y - lastY);
        lastY = y;
      };
      const onWheel = (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // vertical: let the page scroll
        e.preventDefault();
        push(e.deltaX * (e.deltaMode === 1 ? 16 : 1));
      };
      let tx = 0;
      let ty = 0;
      let axis = '';
      const onTouchStart = (e) => {
        tx = e.touches[0].clientX;
        ty = e.touches[0].clientY;
        axis = '';
      };
      const onTouchMove = (e) => {
        const t = e.touches[0];
        if (!axis) axis = Math.abs(t.clientX - tx) > Math.abs(t.clientY - ty) ? 'x' : 'y';
        if (axis === 'x') push(tx - t.clientX);
        tx = t.clientX;
        ty = t.clientY;
      };

      const enter = () => {
        hovered++;
        wake();
      };
      const leave = () => {
        hovered = Math.max(0, hovered - 1);
        wake();
      };
      frames.forEach((f) => {
        f.addEventListener('pointerenter', enter);
        f.addEventListener('pointerleave', leave);
      });

      const io = new IntersectionObserver(
        ([e]) => {
          visible = e.isIntersecting;
          lastY = window.scrollY;
          if (visible && !opened) open();
          if (visible) wake();
        },
        { threshold: 0.2 },
      );
      io.observe(box);
      const ro = new ResizeObserver(render);
      ro.observe(box);
      window.addEventListener('scroll', onScroll, { passive: true });
      box.addEventListener('wheel', onWheel, { passive: false });
      box.addEventListener('touchstart', onTouchStart, { passive: true });
      box.addEventListener('touchmove', onTouchMove, { passive: true });

      cleanup = () => {
        gsap.ticker.remove(tick);
        io.disconnect();
        ro.disconnect();
        frames.forEach((f) => {
          f.removeEventListener('pointerenter', enter);
          f.removeEventListener('pointerleave', leave);
        });
        window.removeEventListener('scroll', onScroll);
        box.removeEventListener('wheel', onWheel);
        box.removeEventListener('touchstart', onTouchStart);
        box.removeEventListener('touchmove', onTouchMove);
      };
    }, box);

    return () => {
      cleanup();
      ctx.revert(); // kills the tweens and delayed calls, restores inline styles
    };
  }, [items.length]);

  return (
    <section ref={section} className={`k-wheel ${className}`.trim()} aria-label={label}>
      {children}
      {RINGS.map((ring) => {
        const step = 360 / ring.count;
        return (
          <div key={ring.id} className={`k-wheel-ring is-${ring.id}`}>
            {/* the wheel's centre, placed so its lowest photo sits a little above the bottom */}
            <div
              data-wheel
              data-radius={ring.radius}
              className="k-wheel-hub"
              style={{ left: `${ring.x}cqw`, bottom: `calc(${ring.pad}svh + ${ring.size / 2 + ring.radius}cqw)` }}
            >
              {Array.from({ length: ring.count }, (_, i) => {
                // round the wheel in order; if the last photo would match the first, take one from the middle
                let k = i % items.length;
                if (i === ring.count - 1 && k === 0 && items.length > 2) k = Math.floor(items.length / 2);
                const it = items[k];
                const first = i < items.length; // only the first copy of each photo is announced
                // place round the wheel, -180..180 degrees, 0 at the bottom, negative to the right
                const angle = -(((i * step + 180) % 360) - 180);
                return (
                  <div
                    key={i}
                    className="k-wheel-slot"
                    style={{
                      width: `${ring.size}cqw`,
                      transform: `rotate(${(-i * step).toFixed(3)}deg) translateY(${ring.radius}cqw) translate(-50%, -50%)`,
                    }}
                  >
                    <button
                      type="button"
                      data-frame
                      data-angle={angle.toFixed(2)}
                      data-step={step.toFixed(3)}
                      className="k-wheel-frame"
                      onClick={() => onOpen?.(it)}
                      // the repeats round the wheel stay out of the tab order and the reading order
                      tabIndex={first ? undefined : -1}
                      aria-hidden={first ? undefined : true}
                      aria-label={first ? `View photo: ${it.alt}` : undefined}
                    >
                      <img src={it.src} alt="" loading="lazy" decoding="async" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </section>
  );
}
