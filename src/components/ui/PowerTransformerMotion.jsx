import { Fragment, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ShimmerButton } from '@/components/effects';
import { clients } from '@/data/kprs';
import logo from '@/assets/images/kprs/logo-300.webp';
import fallbackPower from '@/assets/images/kprs/power-gallery-25mva.webp';
import fallbackFurnace from '@/assets/images/kprs/product-furnace.webp';
import fallbackDistribution from '@/assets/images/kprs/product-distribution.webp';
import fallbackDry from '@/assets/images/kprs/product-dry.webp';
import imgWinding from '@/assets/images/kprs/process-winding.webp';
import imgCore from '@/assets/images/kprs/process-core-assembly.webp';
import imgCoreCoil from '@/assets/images/kprs/process-core-coil.webp';
import imgDrying from '@/assets/images/kprs/process-drying.webp';
import imgTesting from '@/assets/images/kprs/process-testing.webp';

/*
 * Product page motion sections (Power, Furnace Duty, Distribution, Dry Type), adapted from the 21st.dev "Glaze motion landing"
 * (used as a visual / interaction reference only; plain JSX + SCSS, no Tailwind / TypeScript):
 *
 *  <TransformerHero>      hero with a masked title entrance and a 3D transformer (three.js) that is
 *                         taken apart and put back together in six steps, with leader-line callouts
 *                         (after the "Inside a power transformer" assembly view)
 *  <ClientTicker>         client-logo marquee that speeds up while the page scrolls
 *  <ProductionTimeline>   a production timeline: stage ruler, two shop lanes, five clips playing
 *                         real KPRS shop-floor photos, a moving playhead; scrolling on lifts the
 *                         clips into the sentence below and back
 *
 * Reduced motion: a still 3D frame (steps change only from the step ticks), a still marquee (scrollable row), paused timeline,
 * clips placed without flight. If WebGL is unavailable the hero shows a photo instead.
 * Styles: src/styles/_power-motion.scss
 */

const reducedQuery = '(prefers-reduced-motion: reduce)';
const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia(reducedQuery).matches;

// ====================================================================== hero

// per product: part labels (anchors in model space, metres; see transformer-models.js), the photo
// shown if WebGL is unavailable, and the screen-reader description of the 3D model
// The assembly steps shared by the oil-filled units (labels point at anchors in transformer-models.js)
const oilSteps = ({ complete, fittings, tank = 'Mild-steel tank', windings = 'Copper windings' }) => [
  { title: 'The complete machine', labels: complete },
  { title: 'Cover and fittings', labels: fittings },
  { title: 'Inside the tank', labels: [{ anchor: 'tank', text: tank }, { anchor: 'active', text: 'Core coil assembly' }] },
  { title: 'The magnetic core', labels: [{ anchor: 'core', text: 'CRGO core limb' }, { anchor: 'yoke', text: 'Top yoke' }] },
  { title: windings, labels: [{ anchor: 'winding', text: 'Copper winding' }, { anchor: 'ring', text: 'Pressboard ring' }] },
  { title: 'Reassembled and tested', labels: [] },
];

// per product: the photo shown if WebGL is unavailable, the screen-reader description of the 3D
// model and the six steps it is taken apart and put back together in
export const PRODUCT_3D = {
  power: {
    fallback: fallbackPower,
    desc: '3D model of a KPRS power transformer being taken apart and put back together: tank, radiators, conservator and bushings, then the CRGO core and copper windings inside.',
    steps: oilSteps({
      complete: [
        { anchor: 'bushing', text: 'HV bushings' },
        { anchor: 'conservator', text: 'Oil conservator' },
        { anchor: 'radiator', text: 'Radiators' },
      ],
      fittings: [
        { anchor: 'cover', text: 'Tank cover' },
        { anchor: 'lvbush', text: 'LV bushings' },
        { anchor: 'radiator', text: 'Radiator bank' },
      ],
    }),
  },
  furnace: {
    fallback: fallbackFurnace,
    desc: '3D model of a KPRS furnace duty transformer being taken apart and put back together: tank, radiators, conservator, HV bushings and LV bus-bars, then the CRGO core and heavy-section copper windings inside.',
    steps: oilSteps({
      complete: [
        { anchor: 'conservator', text: 'Conservator' },
        { anchor: 'breather', text: 'Silica-gel breather' },
        { anchor: 'radiator', text: 'Radiators' },
      ],
      fittings: [
        { anchor: 'bushing', text: 'HV bushings' },
        { anchor: 'lvbar', text: 'LV bus-bars' },
      ],
      tank: 'Steel tank',
      windings: 'Heavy-section windings',
    }),
  },
  distribution: {
    fallback: fallbackDistribution,
    desc: '3D model of a KPRS distribution transformer being taken apart and put back together: oil-filled tank, cable boxes, conservator and bushings, then the CRGO core and copper windings inside.',
    steps: oilSteps({
      complete: [
        { anchor: 'conservator', text: 'Conservator' },
        { anchor: 'oti', text: 'Oil temperature gauge' },
        { anchor: 'lvbox', text: 'LV cable box' },
      ],
      fittings: [
        { anchor: 'cover', text: 'Tank cover' },
        { anchor: 'bushing', text: 'HV bushings' },
      ],
      tank: 'Oil-filled tank',
    }),
  },
  dry: {
    fallback: fallbackDry,
    desc: '3D model of a KPRS dry type transformer being taken apart and put back together: ventilated enclosure, temperature controller and LV cable box, then the CRGO core and cast-resin coils inside.',
    steps: [
      {
        title: 'The complete machine',
        labels: [
          { anchor: 'encl', text: 'Ventilated enclosure' },
          { anchor: 'wtc', text: 'Temperature controller' },
          { anchor: 'lvbox', text: 'LV cable box' },
        ],
      },
      { title: 'Roof and cable box', labels: [{ anchor: 'roof', text: 'Enclosure roof' }, { anchor: 'lvbox', text: 'LV cable box' }] },
      { title: 'Inside the enclosure', labels: [{ anchor: 'mesh', text: 'Mesh panels' }, { anchor: 'active', text: 'Core coil assembly' }] },
      { title: 'The magnetic core', labels: [{ anchor: 'core', text: 'CRGO core limb' }, { anchor: 'yoke', text: 'Top yoke' }] },
      { title: 'Cast-resin coils', labels: [{ anchor: 'winding', text: 'Cast-resin coil' }, { anchor: 'delta', text: 'Copper delta bar' }] },
      { title: 'Reassembled and tested', labels: [{ anchor: 'base', text: 'Base channels' }] },
    ],
  },
};

// right edge (page px) of the hero text next to the 3D view: title lines, lead text and buttons
function heroTextEdge(view) {
  const copy = view.closest('.k-pth')?.querySelector('.k-pth-copy');
  if (!copy) return null;
  let right = 0;
  const range = document.createRange();
  copy.querySelectorAll('.k-pth-line, .k-page-lead').forEach((el) => {
    range.selectNodeContents(el); // the text itself, not the width of its box
    for (const r of range.getClientRects()) right = Math.max(right, r.right);
  });
  copy.querySelectorAll('.k-page-actions > *').forEach((el) => (right = Math.max(right, el.getBoundingClientRect().right)));
  return right || null;
}

/**
 * The 3D assembly view on its own: model, callouts and the step caption (with step ticks and
 * play / pause unless compact). Used by the product heroes and the home hero slider.
 * active: while false the view sleeps; each time it turns on, the model starts again from step 1.
 * The three.js scene loads once the view is first active, or (preload) shortly after the page has loaded.
 */
export function TransformerAssembly({ product = 'power', active = true, compact = false, preload = false, className = '' }) {
  const model = PRODUCT_3D[product] || PRODUCT_3D.power;
  const steps = model.steps;
  const [reduced] = useState(prefersReduced);
  const [mode, setMode] = useState('loading'); // loading | live | fallback
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [started, setStarted] = useState(active);

  const canvasRef = useRef(null);
  const viewRef = useRef(null);
  const leadersRef = useRef(null);
  const apiRef = useRef(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    if (!preload || started) return undefined;
    let id = 0;
    const go = () => (id = window.setTimeout(() => setStarted(true), 1500));
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => {
      window.removeEventListener('load', go);
      clearTimeout(id);
    };
  }, [preload, started]);

  useEffect(() => {
    if (active) setStarted(true);
    const api = apiRef.current;
    if (!api) return;
    if (active) api.reset();
    api.setAwake(active);
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const view = viewRef.current;
    if (!started || !canvas || !view) return undefined;
    let disposed = false;
    let api = null;
    setMode('loading');
    setStep(0);

    const fail = () => {
      if (disposed) return;
      api?.dispose();
      api = apiRef.current = null;
      setMode('fallback');
    };

    import('./transformer-scene.js')
      .then(({ createTransformerScene }) => {
        if (disposed) return undefined;
        try {
          api = createTransformerScene({
            canvas,
            view,
            leaders: leadersRef.current,
            labels: [...view.querySelectorAll('.k-pth-label')],
            product,
            logoSrc: logo,
            reducedMotion: reduced,
            textEdge: () => heroTextEdge(view),
            onStep: (i) => !disposed && setStep(i),
            onFail: fail,
          });
        } catch {
          api = null;
        }
        if (!api) {
          setMode('fallback');
          return undefined;
        }
        apiRef.current = api;
        api.setAwake(activeRef.current);
        return api.ready.then(() => !disposed && api && setMode('live'));
      })
      .catch(() => !disposed && setMode('fallback'));

    return () => {
      disposed = true;
      api?.dispose();
      apiRef.current = null;
    };
  }, [reduced, product, started]);

  const togglePlay = () => {
    const on = !playing;
    setPlaying(on);
    apiRef.current?.setPlaying(on);
  };
  const hold = (on) => apiRef.current?.setHold(on);
  const total = String(steps.length).padStart(2, '0');

  return (
    <div className={`k-pth-stage is-${mode}${compact ? ' is-compact' : ''} ${className}`}>
      <div
        className="k-pth-view"
        ref={viewRef}
        role="img"
        aria-label={model.desc}
        onPointerEnter={(e) => e.pointerType === 'mouse' && hold(true)}
        onPointerLeave={() => hold(false)}
      >
        <canvas className="k-pth-canvas" ref={canvasRef} aria-hidden="true" />
        <svg className="k-pth-leaders" ref={leadersRef} aria-hidden="true" />
        {steps.flatMap((s, i) =>
          s.labels.map((l) => (
            <span className="k-pth-label" data-step={i} data-anchor={l.anchor} key={`${i}-${l.anchor}`} aria-hidden="true">
              {l.text}
            </span>
          )),
        )}
        {mode === 'fallback' && <img className="k-pth-fallback" src={model.fallback} alt="" />}
        {mode === 'loading' && !compact && <p className="k-pth-loading">Loading model…</p>}
      </div>

      {mode !== 'fallback' && (
        <div className="k-pth-meta">
          <span className="k-pth-step">
            <span className="k-pth-no">
              {String(step + 1).padStart(2, '0')}
              <i>/ {total}</i>
            </span>
            <b>{steps[step]?.title}</b>
          </span>
          {!compact && (
            <span className="k-pth-controls">
              <span className="k-pth-ticks">
                {steps.map((s, i) => (
                  <button
                    type="button"
                    key={s.title}
                    className={i === step ? 'is-on' : ''}
                    onClick={() => apiRef.current?.goTo(i)}
                    aria-label={`Step ${i + 1}: ${s.title}`}
                    aria-current={i === step ? 'step' : undefined}
                  />
                ))}
              </span>
              {!reduced && (
                <button type="button" className="k-pth-play" onClick={togglePlay} aria-label={playing ? 'Pause the model' : 'Play the model'}>
                  <i className={`bi ${playing ? 'bi-pause-fill' : 'bi-play-fill'}`} aria-hidden="true"></i>
                </button>
              )}
            </span>
          )}
          {!compact && (
            <span className="k-pth-note">
              <b>Illustrative model</b> · not to scale
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export function TransformerHero({ product = 'power', title = ['Power', 'Transformer'], text, enquiry = '/contact', next = '#pt-overview' }) {
  const [reduced] = useState(prefersReduced);
  const lineRefs = useRef([]);
  const fadeRefs = useRef([]);

  // title entrance
  useEffect(() => {
    if (reduced) return undefined;
    const lines = lineRefs.current.filter(Boolean);
    const fades = fadeRefs.current.filter(Boolean);
    gsap.set(lines, { yPercent: 108 });
    gsap.set(fades, { y: 22, opacity: 0 });
    const tweens = [
      gsap.to(lines, { yPercent: 0, duration: 1.2, delay: 0.15, stagger: 0.09, ease: 'expo.out' }),
      gsap.to(fades, { y: 0, opacity: 1, duration: 1, delay: 0.3, stagger: 0.08, ease: 'expo.out', clearProps: 'transform,opacity' }),
    ];
    return () => tweens.forEach((t) => t.kill());
  }, [reduced]);

  return (
    <section className="k-pth" aria-labelledby="pth-title">
      <div className="container k-pth-inner">
        <div className="k-pth-copy">
          <h1 className="k-page-title k-pth-title" id="pth-title">
            {title.map((word, i) => (
              <span className="k-pth-mask" key={word}>
                <span className={`k-pth-line ${i === title.length - 1 ? 'k-text-gradient' : ''}`} ref={(el) => (lineRefs.current[i] = el)}>
                  {word}
                </span>
              </span>
            ))}
          </h1>
          <p className="k-page-lead" ref={(el) => (fadeRefs.current[2] = el)}>
            {text}
          </p>
          <div className="k-page-actions" ref={(el) => (fadeRefs.current[3] = el)}>
            <ShimmerButton href={enquiry}>Send Enquiry</ShimmerButton>
            <a className="k-hs-ghost" href={next}>
              <i className="bi bi-arrow-down"></i>
              Explore the range
            </a>
          </div>
        </div>

        <TransformerAssembly product={product} />
      </div>
    </section>
  );
}

// ====================================================================== client ticker

export function ClientTicker({ label = 'Trusted by', items = clients }) {
  const marqueeRef = useRef(null);
  const trackRef = useRef(null);
  const listRef = useRef(null);
  const [reduced] = useState(prefersReduced);

  useEffect(() => {
    const marquee = marqueeRef.current;
    const track = trackRef.current;
    const list = listRef.current;
    if (reduced || !marquee || !track || !list) return undefined;

    let visible = false;
    let raf = 0;
    let x = 0;
    let boost = 0;
    let lastT = 0;
    let prevY = window.scrollY;

    const tick = (now) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min((now - (lastT || now)) / 1000, 0.1);
      lastT = now;
      const w = list.offsetWidth;
      if (w > 0) {
        x -= (46 + boost) * dt * (window.innerWidth <= 820 ? 1.2 : 1);
        if (x <= -w) x += w;
        boost *= Math.pow(0.05, dt);
        track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([en]) => {
      visible = !!en?.isIntersecting;
      if (visible && !raf) {
        lastT = 0;
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(marquee);
    const onScroll = () => {
      const y = window.scrollY;
      boost = Math.min(boost + Math.abs(y - prevY) * 1.6, 900);
      prevY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  const row = (hidden) =>
    items.map((c) => (
      <span className="k-pt-ticker-item" key={(hidden ? 'b-' : 'a-') + c.src}>
        <img src={c.src} alt={hidden ? '' : c.alt} decoding="async" draggable="false" />
      </span>
    ));

  return (
    <section className="k-pt-ticker" aria-label={label}>
      <div className={`k-pt-ticker-marquee ${reduced ? 'is-still' : ''}`} ref={marqueeRef}>
        <div className="k-pt-ticker-track" ref={trackRef}>
          <div className="k-pt-ticker-list" ref={listRef}>
            {row(false)}
          </div>
          {!reduced && (
            <div className="k-pt-ticker-list" aria-hidden="true">
              {row(true)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ====================================================================== production timeline

const STAGES = ['Design', 'Core', 'Winding', 'Assembly', 'Drying', 'Tanking', 'Testing'];
const SPAN = STAGES.length - 1; // ruler runs 0 … 6 (seven stages)
const SENTENCE = ['We wind', 'the copper, stack', 'the core, assemble', 'the active part, vacuum-dry', 'it and test', 'every transformer before it leaves the factory.'];
const LOOP = 14; // seconds for one pass of the playhead

// the five clips, in the order they appear in the sentence. crop: centre x / y and square size,
// as fractions of the photo (size relative to the photo height)
const CLIPS = [
  { src: imgWinding, alt: 'Copper winding on a winding machine', label: 'Copper winding', lane: 1, from: 1.4, to: 2.9, crop: [0.644, 0.39, 0.6] },
  { src: imgCore, alt: 'CRGO core laminations being stacked', label: 'Core stacking', lane: 0, from: 0.6, to: 1.9, crop: [0.54, 0.53, 0.88] },
  { src: imgCoreCoil, alt: 'Core and coil assembly', label: 'Core & coil assembly', lane: 0, from: 2.5, to: 3.9, crop: [0.6, 0.63, 0.74] },
  { src: imgDrying, alt: 'Active parts in the drying oven', label: 'Vacuum drying', lane: 1, from: 3.5, to: 4.9, crop: [0.63, 0.65, 0.64] },
  { src: imgTesting, alt: 'Test panel in the testing bay', label: 'Routine testing', lane: 0, from: 4.7, to: 6, crop: [0.51, 0.6, 0.88] },
];

export function ProductionTimeline({
  heading = 'From copper to a tested transformer',
  stages = STAGES,
  sentence = SENTENCE,
  dryingLabel = 'Vacuum drying',
}) {
  const [reduced] = useState(prefersReduced);
  const [paused, setPaused] = useState(reduced);
  const [landed, setLanded] = useState(false);

  const sectionRef = useRef(null);
  const sentenceRef = useRef(null);
  const playheadRef = useRef(null);
  const pillRef = useRef(null);
  const slotRefs = useRef([]);
  const blockRefs = useRef([]);
  const canvasRefs = useRef([]);
  const targetRefs = useRef([]);
  const playingRef = useRef(!reduced);
  const redrawRef = useRef(null);

  // ---------------------------------------------------------------- footage + playhead
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const images = CLIPS.map((c) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = c.src;
      img.onload = () => draw(true);
      return img;
    });
    let t = 2.2;
    let raf = 0;
    let lastT = 0;
    let near = false;
    let live = -1;
    let lastStage = -1;

    const sizeCanvases = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasRefs.current.forEach((c) => {
        if (!c) return;
        const s = Math.max(1, Math.round(c.clientWidth * dpr));
        if (c.width !== s) c.width = c.height = s;
      });
      draw(true);
    };

    function draw(force) {
      const sec = (t / LOOP) * SPAN;
      CLIPS.forEach((clip, i) => {
        const c = canvasRefs.current[i];
        const img = images[i];
        if (!c || !img.complete || !img.naturalWidth) return;
        const ctx = c.getContext('2d');
        // slow push-in and drift, phase-shifted per clip: still photos that move like footage
        const p = 0.5 + 0.5 * Math.sin((t / LOOP) * Math.PI * 2 + i * 1.3);
        const zoom = 1 + 0.12 * p;
        const [cx, cy, size] = clip.crop;
        const s = (img.naturalHeight * size) / zoom;
        const x = Math.min(Math.max(cx * img.naturalWidth - s / 2 + (p - 0.5) * s * 0.08, 0), img.naturalWidth - s);
        const y = Math.min(Math.max(cy * img.naturalHeight - s / 2, 0), img.naturalHeight - s);
        if (force || playingRef.current) ctx.drawImage(img, x, y, s, s, 0, 0, c.width, c.height);
      });
      // playhead position, stage pill and the clip under the playhead
      if (playheadRef.current) playheadRef.current.style.left = `${(sec / SPAN) * 100}%`;
      const stage = Math.min(SPAN, Math.round(sec));
      if (stage !== lastStage && pillRef.current) {
        lastStage = stage;
        pillRef.current.textContent = `${String(stage + 1).padStart(2, '0')} · ${stages[stage]}`;
      }
      const now = CLIPS.findIndex((c) => sec >= c.from && sec <= c.to);
      if (now !== live) {
        blockRefs.current[live]?.classList.remove('is-live');
        blockRefs.current[now]?.classList.add('is-live');
        live = now;
      }
    }
    redrawRef.current = () => draw(true);

    const tick = (now) => {
      raf = 0;
      if (!near) return;
      const dt = Math.min((now - (lastT || now)) / 1000, 0.1);
      lastT = now;
      if (playingRef.current) {
        t = (t + dt) % LOOP;
        draw(false);
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([en]) => {
        near = !!en?.isIntersecting;
        if (near && !raf && !reduced) {
          lastT = 0;
          raf = requestAnimationFrame(tick);
        }
      },
      { rootMargin: '150px 0px' },
    );
    io.observe(section);
    sizeCanvases();
    window.addEventListener('resize', sizeCanvases);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', sizeCanvases);
      redrawRef.current = null;
    };
  }, [reduced, stages]);

  // ---------------------------------------------------------------- clips fly into the sentence
  useEffect(() => {
    const sentence = sentenceRef.current;
    if (!sentence) return undefined;
    let inSentence = false;
    let flight = null;

    const target = (i) => {
      const s = targetRefs.current[i]?.getBoundingClientRect();
      const b = slotRefs.current[i]?.getBoundingClientRect();
      if (!s || !b || !b.width) return { x: 0, y: 0, scale: 1 };
      return { scale: s.width / b.width, x: s.left - b.left + (s.width - b.width) / 2, y: s.top - b.top + (s.height - b.height) / 2 };
    };
    const snap = () => {
      flight?.kill();
      flight = null;
      blockRefs.current.forEach((el, i) => {
        if (el) gsap.set(el, { ...(inSentence ? target(i) : { x: 0, y: 0, scale: 1 }), rotation: 0 });
      });
    };
    const fly = (into) => {
      if (inSentence === into) return;
      inSentence = into;
      setLanded(into);
      if (reduced) {
        snap();
        return;
      }
      flight?.kill();
      flight = gsap.timeline();
      blockRefs.current.forEach((el, i) => {
        if (!el) return;
        const at = into ? i * 0.09 : (CLIPS.length - 1 - i) * 0.05;
        const to = into ? target(i) : { x: 0, y: 0, scale: 1 };
        const tilt = (i % 2 ? 1 : -1) * (6 + i * 2);
        flight.to(el, { x: to.x, y: to.y, scale: to.scale, duration: 1.3, ease: 'power3.inOut' }, at);
        flight.to(el, { rotation: tilt, duration: 0.65, ease: 'power2.in' }, at);
        flight.to(el, { rotation: 0, duration: 0.65, ease: 'power2.out' }, at + 0.65);
      });
    };

    // hysteresis: in when the sentence is well into view, back out when it drops low again
    const check = () => {
      const r = sentence.getBoundingClientRect();
      const vh = window.innerHeight;
      const mid = r.top + r.height / 2;
      if (!inSentence && mid < vh * 0.62) fly(true);
      else if (inSentence && mid > vh * 0.86) fly(false);
    };
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        check();
      });
    };
    let lastW = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      snap();
      redrawRef.current?.();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    document.fonts?.ready.then(() => {
      snap();
      check();
    });
    check();
    return () => {
      flight?.kill();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [reduced]);

  const toggle = () => {
    playingRef.current = !playingRef.current;
    setPaused(!playingRef.current);
  };

  const slot = (i) => <span className="k-pt-slot" aria-hidden="true" ref={(el) => (targetRefs.current[i] = el)} />;

  return (
    <section className={`section-lg k-pt-timeline ${landed ? 'is-landed' : ''}`} ref={sectionRef} aria-labelledby="pt-timeline-title">
      <div className="container">
        <div className="k-section-head text-center">
          <h2 className="k-section-title" id="pt-timeline-title">
            {heading}
          </h2>
        </div>

        <div className="k-pt-tl">
          <div className="k-pt-tl-bar">
            <button
              type="button"
              className="k-pt-tl-btn"
              onClick={toggle}
              aria-label={paused ? 'Play the production timeline' : 'Pause the production timeline'}
            >
              <i className={`bi ${paused ? 'bi-play-fill' : 'bi-pause-fill'}`} aria-hidden="true"></i>
            </button>
            <span className="k-pt-tl-title">Shop-floor timeline</span>
          </div>

          <div className="k-pt-tl-grid">
            <div className="k-pt-tl-ruler" aria-hidden="true">
              {stages.map((s, i) => (
                <span key={s} style={{ left: `${(i / SPAN) * 100}%` }}>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  <em>{s}</em>
                </span>
              ))}
            </div>
            {['Line A', 'Line B'].map((lane) => (
              <div className="k-pt-tl-lane" key={lane}>
                <span className="k-pt-tl-lane-label">{lane}</span>
              </div>
            ))}
            {CLIPS.map((c, i) => (
              <div
                className={`k-pt-clip is-lane-${c.lane}`}
                key={c.label}
                style={{ left: `${(c.from / SPAN) * 100}%`, width: `${((c.to - c.from) / SPAN) * 100}%` }}
              >
                <span className="k-pt-clip-label">{i === 3 ? dryingLabel : c.label}</span>
                <div className="k-pt-clip-slot" ref={(el) => (slotRefs.current[i] = el)}>
                  <div className="k-pt-clip-block" ref={(el) => (blockRefs.current[i] = el)}>
                    <canvas role="img" aria-label={c.alt} ref={(el) => (canvasRefs.current[i] = el)} />
                  </div>
                </div>
              </div>
            ))}
            <div className="k-pt-tl-head" ref={playheadRef} aria-hidden="true">
              <span className="k-pt-tl-pill" ref={pillRef}>
                {`03 · ${stages[2]}`}
              </span>
            </div>
          </div>
        </div>

        <h2 className={`k-pt-sentence ${landed ? 'is-landed' : ''}`} ref={sentenceRef}>
          {sentence.map((words, i) => (
            <Fragment key={words}>
              {i > 0 && (
                <>
                  {' '}
                  {slot(i - 1)}{' '}
                </>
              )}
              {words}
            </Fragment>
          ))}
        </h2>
      </div>
    </section>
  );
}
