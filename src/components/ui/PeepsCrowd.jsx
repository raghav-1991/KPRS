import { useEffect, useRef } from 'react';

/*
 * Peeps crowd – illustrated people drifting left and right along the bottom of a container, nearer
 * ones larger, sharper and in front, with a slight parallax on mouse move.
 * Ported (plain JS) from the walking-characters layer of the 21st.dev "modern and stunning hero
 * section"; the rest of that demo (nav, headline, buttons, typing composer) is not used.
 *
 * Changes from the original:
 *  - sizes follow the crowd's own height (not the viewport), positions its own width (not vw)
 *  - the number of people scales with the width (count prop overrides)
 *  - pauses while off-screen or when the tab is hidden; starts after a short delay so the page's
 *    main images load first
 *  - images are passed in (the original loaded fixed illustrations from floo.design)
 *  - prefers-reduced-motion: a still crowd
 *
 * Props: images (array of URLs), count (optional), className
 * The element fills its positioned parent's bottom area as styled by className (needs a height).
 */

export default function PeepsCrowd({ images = [], count, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const crowd = ref.current;
    if (!crowd || !images.length) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = crowd.clientWidth;
    let H = crowd.clientHeight;
    const people = [];
    let mx = 0;
    let tx = 0;
    let last = 0;
    let frame = 0;
    let visible = true;
    let started = false;

    const n = count ?? Math.max(20, Math.min(56, Math.round(W / 26)));
    // a small crowd (≤ 10): everyone nearer (larger, sharper), spread out at first, no repeated faces
    const few = n <= 10;

    // t: vertical position (31–85 % of the crowd height, as the original); depth 0 (far) – 1 (near)
    const place = (p, anywhere = false) => {
      p.t = few ? 52 + Math.random() * 33 : 31 + Math.random() * 54;
      p.depth = (p.t - 31) / 54;
      p.dir = Math.random() < 0.5 ? 1 : -1;
      p.speed = 108 / (9 + Math.random() * 27); // % of the width per second
      if (!anywhere) p.x = p.dir > 0 ? -6 : 104;
      else if (few) p.x = -2 + ((p.slot + 0.5) / n) * 104 + (Math.random() - 0.5) * (50 / n);
      else p.x = -5 + Math.random() * 110;
      size(p);
      const others = new Set(people.filter((q) => q !== p).map((q) => q.src));
      const pool = few ? images.filter((src) => !others.has(src)) : images;
      const src = (pool.length ? pool : images)[Math.floor(Math.random() * (pool.length || images.length))];
      p.src = src;
      if (started) p.img.src = src;
      else p.pending = src; // loaded when the crowd starts
      p.img.style.filter = `blur(${Math.max(0.04, (78 - p.t) * 0.05 * (H / 360)).toFixed(2)}px)`;
      p.img.style.transform = `scaleX(${p.dir})`;
    };
    // original: 146–287 px wide in a 360 px tall crowd → 0.405–0.8 × the crowd height
    const size = (p) => {
      const w = H * (0.405 + p.depth * 0.39);
      p.wrap.style.cssText = `top:${p.t.toFixed(2)}%;width:${w.toFixed(1)}px;height:${(w * 1.35).toFixed(1)}px;z-index:${Math.floor(p.t)};`;
    };

    const draw = () => {
      for (const p of people) {
        p.el.style.transform = `translate3d(calc(-50% + ${((p.x / 100) * W).toFixed(1)}px), -50%, 0)`;
        p.wrap.style.transform = `translate3d(${(-mx * p.depth * 0.03 * W).toFixed(1)}px, 0, 0)`;
      }
    };

    for (let i = 0; i < n; i++) {
      const wrap = document.createElement('div');
      wrap.className = 'peeps-person';
      const el = document.createElement('div');
      el.className = 'peeps-body';
      const img = document.createElement('img');
      img.alt = '';
      img.draggable = false;
      img.decoding = 'async';
      el.appendChild(img);
      wrap.appendChild(el);
      crowd.appendChild(wrap);
      const p = { wrap, el, img, slot: i };
      people.push(p); // listed before placing, so place() can avoid faces already shown
      place(p, true);
    }
    draw();

    const animate = (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      mx += (tx - mx) * 0.06;
      for (const p of people) {
        p.x += p.dir * p.speed * dt;
        if (p.x > 104 || p.x < -6) place(p);
      }
      draw();
      frame = requestAnimationFrame(animate);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      if (!reduced && started && visible && !document.hidden) frame = requestAnimationFrame(animate);
    };

    const onPointerMove = (e) => {
      tx = e.clientX / window.innerWidth - 0.5;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    io.observe(crowd);
    const ro = new ResizeObserver(() => {
      W = crowd.clientWidth;
      H = crowd.clientHeight;
      people.forEach(size);
      draw();
    });
    ro.observe(crowd);
    document.addEventListener('visibilitychange', run);
    if (!reduced) window.addEventListener('pointermove', onPointerMove, { passive: true });
    const startTimer = setTimeout(() => {
      started = true;
      people.forEach((p) => {
        if (p.pending) p.img.src = p.pending;
        p.pending = null;
      });
      crowd.classList.add('is-on');
      run();
    }, 700);

    return () => {
      clearTimeout(startTimer);
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', run);
      window.removeEventListener('pointermove', onPointerMove);
      crowd.replaceChildren();
    };
  }, [images, count]);

  return <div ref={ref} className={`peeps-crowd ${className}`.trim()} aria-hidden="true" />;
}
