import { useEffect, useRef } from 'react';

/*
 * Helix Type (ported from the 21st.dev "helix-type" component to plain JSX + SCSS).
 * Two lines of text printed on ribbons wound round a turning double helix: each letter sits on its
 * own tile of ribbon, turned along the strand and squashed by the turn, so letters facing you read
 * and the ones round the back show through mirrored and faded. Faint rungs join the strands.
 * Scrolling spins it, and it turns slowly on its own.
 *
 * Changes from the original, for use as the Process page's timeline spine:
 *  - built for a tall box: the helix runs the box's full height, but the canvas is only one screen
 *    tall, follows the viewport down the box (by transform, so it works under overflow: hidden
 *    ancestors where sticky would not) and draws just the letters on screen
 *  - `pitch` (px per full turn) instead of a fixed number of turns, so it reads the same at any height
 *  - light-page depth: the back of the ribbon fades toward `paper` instead of darkening to black
 *  - `progress`: ribbon above the middle of the screen is in colour, the rest waits in grey (the
 *    timeline "fill" the plain line used to show)
 *  - reduced motion: no spin, it only follows the scroll
 *
 * Props: text, textB, pitch, speed (deg/s), colorA, colorB, ink, paper, idle, idleInk, weight,
 *        progress, className. Styles: src/styles/_helix-type.scss
 */

const hex = (c) => {
  const h = c.replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
/** a mixed toward b by t (0 = a, 1 = b), as rgb() */
const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;

export default function HelixType({
  text,
  textB,
  pitch,
  speed = 14,
  colorA = '#0449A9',
  colorB = '#F83C05',
  ink = '#ffffff',
  paper = '#eef3f9',
  idle = '#cfd8e4',
  idleInk = '#6f7d92',
  weight = 600,
  progress = false,
  className = '',
}) {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const speedRef = useRef(speed);
  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    const el = boxRef.current;
    const cv = canvasRef.current;
    const ctx = cv?.getContext('2d');
    if (!el || !cv || !ctx) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cA = hex(colorA);
    const cB = hex(colorB);
    const cP = hex(paper);
    const cI = hex(idle);

    let W = 0;
    let H = 0;
    let VH = 0;
    let dpr = 1;
    let R = 0;
    let fs = 12;
    let P = 400;
    let dTheta = 0;
    let ds = 1;
    let family = 'sans-serif';
    let glyphs = [];
    let rot = 0;
    let spin = 0;
    let lastScroll = window.scrollY;
    let visible = false;
    let raf = 0;
    let last = 0;
    let drawn = 0;

    const layout = () => {
      W = el.clientWidth;
      H = el.clientHeight;
      VH = Math.min(window.innerHeight, H);
      cv.style.height = `${VH}px`;
      if (!W || !H || !VH) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(VH * dpr);
      R = W * 0.33;
      fs = Math.max(10, Math.min(16, R * 0.34));
      P = pitch || R * 9.5;
      dTheta = (Math.PI * 2) / P;
      ds = Math.sqrt(1 + R * R * dTheta * dTheta);
      family = getComputedStyle(el).fontFamily || 'sans-serif';
      ctx.font = `${weight} ${fs}px ${family}`;
      // lay each strand's letters down the whole box by their true widths, repeating the text
      glyphs = [];
      [text, textB ?? text].forEach((t, strand) => {
        const src = `${t.trim()}  ·  `.replace(/\s+/g, ' ');
        let y = 0;
        let i = 0;
        while (y < H && i < 20000) {
          const ch = src[i % src.length];
          // narrow letters (I, 1, punctuation) get a wider tile so they read on the turn
          const cw = Math.max(fs * 0.5, ctx.measureText(ch).width) * 1.08;
          glyphs.push({ ch, y, w: cw, strand });
          y += cw / ds;
          i++;
        }
      });
      draw();
    };

    const draw = () => {
      if (!W || !VH) return;
      const er = el.getBoundingClientRect();
      // keep the canvas on screen, inside the box: where it sits down the box
      const off = Math.round(Math.max(0, Math.min(H - VH, -er.top)));
      cv.style.transform = `translate3d(0,${off}px,0)`;
      const fillY = progress ? window.innerHeight * 0.5 - er.top : Infinity;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, VH);
      ctx.font = `${weight} ${fs}px ${family}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const cx = W / 2;
      const persp = R * 5;
      const margin = fs * 2;

      const items = [];
      for (const g of glyphs) {
        if (g.y < off - margin || g.y > off + VH + margin) continue;
        const th = g.y * dTheta + rot + (g.strand ? Math.PI : 0);
        const z = Math.cos(th) * R;
        const s = persp / (persp - z);
        const dx = Math.cos(th) * R * dTheta;
        items.push({
          g,
          x: cx + Math.sin(th) * R * s,
          y: g.y - off,
          z,
          s,
          ang: Math.atan2(1, dx),
          squash: Math.hypot(dx, 1) / ds,
          front: Math.cos(th) > 0,
          lit: g.y < fillY,
        });
      }
      items.sort((a, b) => a.z - b.z);

      // rungs between the strands
      ctx.lineWidth = 1;
      const step = P / 10;
      for (let y = Math.ceil((off - margin) / step) * step; y < off + VH + margin && y < H; y += step) {
        const th = y * dTheta + rot;
        ctx.strokeStyle = y < fillY ? colorA : idle;
        ctx.globalAlpha = 0.14 + 0.16 * Math.abs(Math.sin(th));
        ctx.beginPath();
        ctx.moveTo(cx + Math.sin(th) * R, y - off);
        ctx.lineTo(cx - Math.sin(th) * R, y - off);
        ctx.stroke();
      }

      const bandH = fs * 1.32;
      const depthOf = (it) => (it.z / R + 1) / 2;
      const place = (it) => {
        ctx.translate(it.x, it.y);
        ctx.rotate(it.ang);
        // round the back the ribbon shows its reverse: the letter mirrored
        ctx.scale((it.front ? 1 : -1) * Math.max(0.02, it.squash) * it.s, it.s);
      };
      // back half, then front half; tiles first and letters over them
      for (const half of [items.filter((it) => !it.front), items.filter((it) => it.front)]) {
        for (const it of half) {
          ctx.save();
          place(it);
          ctx.globalAlpha = 1;
          const base = it.lit ? (it.g.strand ? cB : cA) : cI;
          ctx.fillStyle = mix(base, cP, (1 - depthOf(it)) * 0.62);
          ctx.fillRect(-it.g.w / 2 - 0.6, -bandH / 2, it.g.w + 1.2, bandH);
          ctx.restore();
        }
        for (const it of half) {
          ctx.save();
          place(it);
          ctx.fillStyle = it.lit ? ink : idleInk;
          ctx.globalAlpha = 0.3 + 0.7 * depthOf(it);
          ctx.fillText(it.g.ch, 0, fs * 0.04);
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const sy = window.scrollY;
      const scrolled = sy !== lastScroll;
      if (!reduced) spin += (sy - lastScroll) * 0.004; // a scroll kicks the spin, then it eases back
      lastScroll = sy;
      spin *= Math.exp(-dt * 3);
      const turning = !reduced && speedRef.current > 0;
      if (!reduced) rot += ((speedRef.current * Math.PI) / 180) * dt + spin * dt * 6;
      // the slow drift reads the same at half the frames; full rate while scrolling or spinning
      if (scrolled || Math.abs(spin) > 0.01 || now - drawn > 30) {
        drawn = now;
        draw();
      }
      if (visible && (turning || Math.abs(spin) > 0.002 || scrolled)) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([en]) => {
      visible = !!en?.isIntersecting;
      if (visible) {
        lastScroll = window.scrollY;
        draw();
        wake();
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    const ro = new ResizeObserver(layout);
    io.observe(el);
    ro.observe(el);
    document.fonts?.ready.then(layout);
    const onScroll = () => wake();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', layout); // the canvas is one viewport tall
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', layout);
    };
  }, [text, textB, pitch, colorA, colorB, ink, paper, idle, idleInk, weight, progress]);

  return (
    <div ref={boxRef} className={`k-helix ${className}`.trim()}>
      <canvas ref={canvasRef} className="k-helix-canvas" aria-hidden="true" />
      <p className="visually-hidden">
        {text}
        {textB ? ` ${textB}` : ''}
      </p>
    </div>
  );
}
