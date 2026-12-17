import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

/*
 * ID card on a lanyard (ported from the 21st.dev "id-card-lanyard", plain JS).
 * A card hangs from a ribbon simulated as a rope (Verlet points + length constraints): drag it to
 * swing it, tap / click (or Enter / Space) to flip it; the face tilts toward the pointer with a sheen.
 *
 * Changes from the original:
 *  - contained: the stage is this component's own box (the original was a fixed overlay over the
 *    whole page), so several cards can sit side by side; its height follows the card
 *  - the card scales down to fit a narrow box; the rope is drawn at the device pixel ratio
 *  - pauses while off-screen; a gentle swing-in when first scrolled into view
 *  - keyboard: the card is focusable, Enter / Space flips it; links on the hidden face are not focusable
 *  - content via props (photo, details, text, contacts, call to action); no fake QR code, site fonts
 *    (the original loaded four Google fonts)
 *
 * Props: brand, brandTagline, pillars[3], photo, photoPosition, photoAlt, name, role, summary (short
 *        text on the front, 2 lines), details [{ label, value }], footer, idNumber, since, text,
 *        contacts [{ icon, label, href }], cta { label, to }, signature, signatureNote,
 *        size (card scale, default 1 = 236×460 px; shrinks further to fit a narrow box),
 *        ropeLength (px, default 130), swingIn (px/frame initial push, 0 = none),
 *        onInteract (first drag / flip), className
 * Styles: src/styles/_id-card.scss
 */

const CARD_W = 236;
const CARD_H = 460;
const BARS = Array.from({ length: 48 }, (_, i) => ((i * 37) % 100 > 40 ? 100 : 55));

export default function IdCardLanyard({
  brand = 'KPRS',
  brandTagline = 'Transformers · Since 1992',
  pillars = ['Build', 'Test', 'Deliver'],
  photo,
  photoPosition = 'center',
  photoAlt = '',
  name,
  role,
  summary,
  details = [],
  footer,
  idNumber,
  since = 'Since 1992',
  text,
  contacts = [],
  cta,
  signature = 'KPRS Service Team',
  signatureNote = 'Authorised · KPRS',
  size = 1,
  ropeLength = 130,
  swingIn = 0,
  onInteract,
  className = '',
}) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const cardRef = useRef(null);
  const scalerRef = useRef(null);
  const flipperRef = useRef(null);
  const [flipped, setFlipped] = useState(false);
  const flipRef = useRef(null); // set by the effect: flips the card (used by the keyboard handler)
  const interactRef = useRef(onInteract);
  interactRef.current = onInteract;

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const card = cardRef.current;
    const scaler = scalerRef.current;
    const flipper = flipperRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const NUM = 13;
    const SEG = ropeLength / (NUM - 1);
    const GRAVITY = 0.55;
    const FRICTION = 0.98;
    const ITER = 6;
    const TAP = 6;
    const MAX_TILT = 9;
    const ANCHOR_Y = 10;

    let W = 0;
    let Hs = 0;
    let k = 1; // card scale
    const anchor = { x: 0, y: ANCHOR_Y };
    const pts = [];

    const layout = () => {
      W = stage.clientWidth;
      k = Math.min(size, (W - 12) / CARD_W);
      Hs = Math.ceil(ANCHOR_Y + ropeLength + CARD_H * k + 28);
      stage.style.height = `${Hs}px`;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(Hs * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${Hs}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const dx = W / 2 - anchor.x;
      anchor.x = W / 2;
      for (const p of pts) {
        p.x += dx;
        p.oldx += dx;
      }
    };
    layout();
    for (let i = 0; i < NUM; i++) {
      const y = ANCHOR_Y + i * SEG;
      pts.push({ x: anchor.x, y, oldx: anchor.x, oldy: y, pinned: i === 0 });
    }

    let dragging = false;
    let flippedNow = false;
    let flipTarget = 0;
    let flipCur = 0;
    let down = { x: 0, y: 0 };
    let grab = { x: 0, y: 0 };
    let pointer = { x: 0, y: 0 };
    let lastPointer = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    const tiltT = { x: 0, y: 0 };
    const tiltC = { x: 0, y: 0 };
    let mouse = { x: -9999, y: -9999 };
    let interacted = false;

    const interact = () => {
      if (interacted) return;
      interacted = true;
      interactRef.current?.();
    };
    const flip = () => {
      flippedNow = !flippedNow;
      flipTarget = flippedNow ? 180 : 0;
      setFlipped(flippedNow);
      interact();
      const last = pts[NUM - 1];
      last.oldx = last.x;
      last.oldy = last.y;
      wake();
    };
    flipRef.current = flip;

    const scenePos = (e) => {
      const r = stage.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const clamp = (p, isLast) => {
      p.x = Math.max(18, Math.min(W - 18, p.x));
      const maxY = isLast ? Hs - CARD_H * k - 8 : Hs - 30;
      p.y = Math.max(anchor.y + 20, Math.min(maxY, p.y));
      return p;
    };

    const step = () => {
      for (let i = 1; i < NUM; i++) {
        if (dragging && i === NUM - 1) continue;
        const p = pts[i];
        const vx = (p.x - p.oldx) * FRICTION;
        const vy = (p.y - p.oldy) * FRICTION;
        p.oldx = p.x;
        p.oldy = p.y;
        p.x += vx;
        p.y += vy + GRAVITY;
      }
      pts[0].x = anchor.x;
      pts[0].y = anchor.y;
      if (dragging) {
        pts[NUM - 1].x = pointer.x;
        pts[NUM - 1].y = pointer.y;
      }
      for (let it = 0; it < ITER; it++) {
        for (let i = 0; i < NUM - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.sqrt(dx * dx + dy * dy) || 0.0001;
          const diff = (SEG - d) / d;
          const ox = dx * diff * 0.5;
          const oy = dy * diff * 0.5;
          if (!a.pinned) {
            a.x -= ox;
            a.y -= oy;
          }
          if (!(dragging && i + 1 === NUM - 1)) {
            b.x += ox;
            b.y += oy;
          }
        }
      }
      for (let i = 1; i < NUM; i++) clamp(pts[i], i === NUM - 1);
    };

    // ribbon: KPRS blue with a darker edge, a light centre line and a white chevron
    const drawRope = () => {
      ctx.clearRect(0, 0, W, Hs);
      const path = [{ x: pts[0].x, y: pts[0].y }];
      for (let i = 1; i < NUM - 1; i++) {
        path.push({ x: pts[i].x, y: pts[i].y, cx: (pts[i].x + pts[i + 1].x) / 2, cy: (pts[i].y + pts[i + 1].y) / 2 });
      }
      path.push({ x: pts[NUM - 1].x, y: pts[NUM - 1].y });
      const ribbon = (style, width) => {
        ctx.beginPath();
        ctx.moveTo(path[0].x, path[0].y);
        for (let i = 1; i < path.length; i++) {
          const p = path[i];
          if (p.cx !== undefined) ctx.quadraticCurveTo(p.x, p.y, p.cx, p.cy);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = style;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
      };
      ctx.save();
      ctx.translate(2, 4);
      ctx.globalAlpha = 0.18;
      ribbon('#0b1f44', 16);
      ctx.restore();
      ribbon('#03367E', 16);
      ribbon('#0449A9', 13);
      ribbon('rgba(248,60,5,0.9)', 2.2);

      const mi = Math.floor(NUM * 0.3);
      const m = pts[mi];
      const ang = Math.atan2(pts[mi + 1].y - pts[mi - 1].y, pts[mi + 1].x - pts[mi - 1].x) + Math.PI / 2;
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(ang);
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-4, 3.5);
      ctx.lineTo(0, -3.5);
      ctx.lineTo(4, 3.5);
      ctx.stroke();
      ctx.restore();

      // metal clip at the anchor
      ctx.save();
      ctx.translate(anchor.x, anchor.y - 2);
      const g = ctx.createLinearGradient(-11, -9, 11, 9);
      g.addColorStop(0, '#e7e9ec');
      g.addColorStop(0.35, '#aeb2b8');
      g.addColorStop(0.65, '#7c8087');
      g.addColorStop(1, '#4d5157');
      ctx.fillStyle = g;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(-11, -9, 22, 16, 4);
      else ctx.rect(-11, -9, 22, 16);
      ctx.fill();
      ctx.fillStyle = '#3a3d42';
      ctx.beginPath();
      ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    // card position, kept here so the loop never reads layout back from the DOM
    let cardW = 0;
    let cardX = 0;
    let cardY = 0;
    const placeCard = () => {
      const last = pts[NUM - 1];
      const prev = pts[NUM - 2];
      const ang = Math.atan2(last.y - prev.y, last.x - prev.x) - Math.PI / 2;
      // the card box takes the scaled size (so the grab area matches); its content is scaled from 236×460.
      // Size only changes on resize; position + angle go in one GPU transform (no layout per frame).
      const cw = CARD_W * k;
      if (cw !== cardW) {
        cardW = cw;
        card.style.width = `${cw}px`;
        card.style.height = `${CARD_H * k}px`;
        scaler.style.transform = k !== 1 ? `scale(${k})` : '';
      }
      cardX = last.x - cw / 2;
      cardY = last.y;
      card.style.transform = `translate3d(${cardX.toFixed(2)}px, ${cardY.toFixed(2)}px, 0) rotate(${ang.toFixed(4)}rad)`;
    };

    const tilt = () => {
      flipCur += (flipTarget - flipCur) * 0.16;
      const hovering = !dragging && mouse.x > -1000;
      const cw = CARD_W * k;
      const ch = CARD_H * k;
      const cx = cardX + cw / 2;
      const cy = cardY + ch / 2;
      const inside = hovering && Math.abs(mouse.x - cx) < cw * 0.75 && Math.abs(mouse.y - cy) < ch * 0.6;
      if (inside) {
        tiltT.y = Math.max(-1, Math.min(1, (mouse.x - cx) / (cw / 2))) * MAX_TILT;
        tiltT.x = -Math.max(-1, Math.min(1, (mouse.y - cy) / (ch / 2))) * MAX_TILT;
        card.style.setProperty('--mx', `${Math.max(0, Math.min(100, ((mouse.x - (cx - cw / 2)) / cw) * 100))}%`);
        card.style.setProperty('--my', `${Math.max(0, Math.min(100, ((mouse.y - cardY) / ch) * 100))}%`);
        card.classList.add('idcl-hovering');
      } else {
        tiltT.x = 0;
        tiltT.y = 0;
        card.classList.remove('idcl-hovering');
      }
      tiltC.x += (tiltT.x - tiltC.x) * 0.12;
      tiltC.y += (tiltT.y - tiltC.y) * 0.12;
      flipper.style.transform = `rotateY(${flipCur + tiltC.y}deg) rotateX(${tiltC.x}deg)`;
    };

    let raf = 0;
    let visible = false;
    let swung = false;
    // The loop sleeps once the card hangs still (no swing, flip or tilt left) and wakes on
    // pointer activity, so a resting card costs nothing while the page scrolls.
    let still = 0;
    const loop = () => {
      step();
      drawRope();
      placeCard();
      tilt();
      let motion = 0;
      for (const p of pts) motion = Math.max(motion, Math.abs(p.x - p.oldx) + Math.abs(p.y - p.oldy));
      const busy =
        dragging ||
        motion > 0.02 ||
        Math.abs(flipTarget - flipCur) > 0.1 ||
        Math.abs(tiltT.x - tiltC.x) + Math.abs(tiltT.y - tiltC.y) > 0.02;
      still = busy ? 0 : still + 1;
      raf = still > 30 ? 0 : requestAnimationFrame(loop);
    };
    function wake() {
      still = 0;
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    }
    const sleep = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    // draw the resting state once (before the first frame)
    for (let i = 0; i < 40; i++) step();
    drawRope();
    placeCard();

    const onDown = (e) => {
      if (e.target.closest('a, button')) return; // links on the back work as links
      e.preventDefault();
      dragging = true;
      card.classList.add('idcl-dragging');
      card.setPointerCapture?.(e.pointerId);
      const raw = scenePos(e);
      const last = pts[NUM - 1];
      grab = { x: raw.x - last.x, y: raw.y - last.y }; // keep the point that was grabbed under the pointer
      const p = clamp({ x: raw.x - grab.x, y: raw.y - grab.y }, true);
      pointer = p;
      lastPointer = p;
      down = raw;
      wake();
    };
    const onMove = (e) => {
      mouse = scenePos(e);
      // hover tilt: wake while the pointer is over this card's stage (or just left the card)
      if (dragging || (mouse.x >= 0 && mouse.x <= W && mouse.y >= 0 && mouse.y <= Hs) || card.classList.contains('idcl-hovering')) wake();
      if (!dragging) return;
      const p = clamp({ x: mouse.x - grab.x, y: mouse.y - grab.y }, true);
      vel.x = p.x - lastPointer.x;
      vel.y = p.y - lastPointer.y;
      lastPointer = p;
      pointer = p;
    };
    const onUp = (e) => {
      if (!dragging) return;
      dragging = false;
      card.classList.remove('idcl-dragging');
      const p = scenePos(e);
      if (Math.hypot(p.x - down.x, p.y - down.y) < TAP) {
        flip();
        return;
      }
      interact();
      const last = pts[NUM - 1];
      last.oldx = last.x - vel.x;
      last.oldy = last.y - vel.y;
    };
    const onOut = (e) => {
      if (e.relatedTarget === null) {
        mouse = { x: -9999, y: -9999 };
        wake();
      }
    };
    const onVis = () => (document.hidden ? sleep() : wake());

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        if (!swung && swingIn && !reduced) {
          swung = true;
          const last = pts[NUM - 1];
          last.oldx = last.x - swingIn; // a gentle push so the cards swing in
        }
        wake();
      } else sleep();
    });
    io.observe(stage);
    const ro = new ResizeObserver(() => {
      layout();
      drawRope();
      placeCard();
    });
    ro.observe(stage);

    card.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    document.addEventListener('pointerout', onOut);
    document.addEventListener('visibilitychange', onVis);

    return () => {
      sleep();
      io.disconnect();
      ro.disconnect();
      card.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.removeEventListener('pointerout', onOut);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [ropeLength, swingIn, size]);

  const onKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flipRef.current?.();
    }
  };
  const backTab = flipped ? 0 : -1;

  return (
    <div className={`idcl-stage ${className}`.trim()} ref={stageRef}>
      <canvas className="idcl-rope" ref={canvasRef} aria-hidden="true" />

      <div
        className="idcl-card"
        ref={cardRef}
        tabIndex={0}
        role="group"
        aria-label={`${name} ID card – press Enter to flip`}
        onKeyDown={onKeyDown}
      >
        <div className="idcl-scaler" ref={scalerRef}>
          <div className={`idcl-flipper${flipped ? ' is-flipped' : ''}`} ref={flipperRef}>
            {/* ---------- front ---------- */}
            <div className="idcl-face idcl-front" aria-hidden={flipped}>
              <div className="idcl-hole" />
              <div className="idcl-holo" />
              <div className="idcl-header">
                <div className="idcl-brand">
                  <svg className="idcl-brand-mark" viewBox="0 0 12 16" aria-hidden="true">
                    <path d="M7.5 0 L1 9 H6 L4 16 L11 6.5 H6.2 Z" fill="currentColor" />
                  </svg>
                  <div className="idcl-brand-text">
                    <b>{brand}</b>
                    <small>{brandTagline}</small>
                  </div>
                </div>
                <div className="idcl-pillars">
                  {pillars.map((p) => (
                    <span key={p}>{p}</span>
                  ))}
                  <i />
                </div>
              </div>

              <div className="idcl-photo">
                {photo ? <img src={photo} alt={photoAlt} style={{ objectPosition: photoPosition }} draggable={false} loading="lazy" /> : null}
                <span className="idcl-verified" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 12l5 5L20 6" />
                  </svg>
                </span>
              </div>

              <h3 className="idcl-name">{name}</h3>
              {role ? <p className="idcl-role">{role}</p> : null}
              {summary ? <p className="idcl-desc">{summary}</p> : null}
              <div className="idcl-divider" />

              <div className="idcl-idrow">
                <div className="idcl-idrow-labels">
                  {details.map((d) => (
                    <div key={d.label}>
                      <span>{d.label}</span>
                      <b>{d.value}</b>
                    </div>
                  ))}
                </div>
                <div className="idcl-seal" aria-hidden="true">
                  <svg viewBox="0 0 12 16">
                    <path d="M7.5 0 L1 9 H6 L4 16 L11 6.5 H6.2 Z" fill="currentColor" />
                  </svg>
                  <small>ISO</small>
                </div>
              </div>

              {footer ? <div className="idcl-footer">{footer}</div> : null}
            </div>

            {/* ---------- back ---------- */}
            <div className="idcl-face idcl-back" aria-hidden={!flipped}>
              <div className="idcl-hole" />
              <div className="idcl-holo" />
              <div className="idcl-stripe" />
              <div className="idcl-idnum">
                <span>NO. {idNumber}</span>
                <em>{since}</em>
              </div>
              <div className="idcl-barcode" aria-hidden="true">
                {BARS.map((h, i) => (
                  <span key={i} style={{ height: `${h}%` }} />
                ))}
              </div>

              {text ? <p className="idcl-text">{text}</p> : null}

              {contacts.length ? (
                <ul className="idcl-contacts">
                  {contacts.map((c) => (
                    <li key={c.href}>
                      <a href={c.href} tabIndex={backTab}>
                        <i className={`bi ${c.icon}`} aria-hidden="true" />
                        {c.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}

              {cta ? (
                <Link to={cta.to} className="idcl-cta" tabIndex={backTab}>
                  {cta.label}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              ) : null}

              <div className="idcl-sig">
                <div className="idcl-script">{signature}</div>
                <small>{signatureNote}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
