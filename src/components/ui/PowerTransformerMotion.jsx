import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Eyebrow, ShimmerButton } from '@/components/effects';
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
 *  <TransformerHero>      hero with a loader, masked title entrance and a 3D power transformer
 *                         (three.js, physics sway, pointer push, part labels)
 *  <ClientTicker>         client-logo marquee that speeds up while the page scrolls
 *  <ProductionTimeline>   a production timeline: stage ruler, two shop lanes, five clips playing
 *                         real KPRS shop-floor photos, a moving playhead; scrolling on lifts the
 *                         clips into the sentence below and back
 *
 * Reduced motion: no loader, a still 3D frame, a still marquee (scrollable row), paused timeline,
 * clips placed without flight. If WebGL is unavailable the hero shows a photo instead.
 * Styles: src/styles/_power-motion.scss
 */

const reducedQuery = '(prefers-reduced-motion: reduce)';
const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia(reducedQuery).matches;

// ====================================================================== hero

// per product: part labels (anchors in model space, metres; see transformer-models.js), the photo
// shown if WebGL is unavailable, and the screen-reader description of the 3D model
export const PRODUCT_3D = {
  power: {
    fallback: fallbackPower,
    desc: '3D cut-away model of a KPRS power transformer: CRGO core, copper windings, steel tank, HV and LV porcelain bushings, conservator and radiators.',
    parts: [
      { id: 'hv', text: 'HV bushings', at: [0.95, 3.55, 0.05] },
      { id: 'cons', text: 'Conservator', at: [-0.95, 3.3, -0.4], left: true },
      { id: 'lv', text: 'LV insulators', at: [-0.9, 2.75, 0.55], left: true },
      { id: 'core', text: 'CRGO core', at: [-0.55, 1.92, 0.3], left: true },
      { id: 'cu', text: 'Copper windings', at: [0.18, 1.15, 0.44] },
      { id: 'rad', text: 'Radiators', at: [2.15, 1.55, 0.66] },
      { id: 'tank', text: 'Steel tank', at: [1.3, 0.85, 0.76] },
    ],
  },
  furnace: {
    fallback: fallbackFurnace,
    desc: '3D cut-away model of a KPRS furnace duty transformer: heavy-section copper windings on a CRGO core, steel tank, HV bushings, copper LV bus-bars, conservator with breather and side radiators.',
    parts: [
      { id: 'cons', text: 'Conservator', at: [-0.4, 3.12, 0.27], left: true },
      { id: 'br', text: 'Breather', at: [-0.98, 2.5, 0.06], left: true },
      { id: 'core', text: 'CRGO core', at: [-0.4, 1.89, 0.15], left: true },
      { id: 'hv', text: 'HV bushings', at: [0.4, 2.74, -0.32] },
      { id: 'lv', text: 'LV bus-bars', at: [0.45, 2.66, 0.42] },
      { id: 'cu', text: 'Copper windings', at: [0.1, 1.25, 0.19] },
      { id: 'rad', text: 'Radiators', at: [1.05, 1.45, 0.4] },
    ],
  },
  distribution: {
    fallback: fallbackDistribution,
    desc: '3D cut-away model of a KPRS distribution transformer: CRGO core and copper windings in an oil-filled steel tank, HV and LV cable boxes, conservator and oil temperature indicator.',
    parts: [
      { id: 'cons', text: 'Conservator', at: [-0.35, 2.5, 0.04], left: true },
      { id: 'hvbox', text: 'HV cable box', at: [-0.96, 1.42, 0.36], left: true },
      { id: 'core', text: 'CRGO core', at: [-0.3, 1.38, 0.13], left: true },
      { id: 'oti', text: 'Temperature gauge', at: [0.36, 1.56, 0.55] },
      { id: 'lvbox', text: 'LV cable box', at: [0.94, 1.12, 0.29] },
      { id: 'cu', text: 'Copper windings', at: [0.08, 0.95, 0.17] },
      { id: 'tank', text: 'Oil-filled tank', at: [0.72, 0.62, 0.51] },
    ],
  },
  dry: {
    fallback: fallbackDry,
    desc: '3D model of a KPRS dry type transformer: ventilated enclosure with mesh panels showing the cast-resin coils and CRGO core, winding temperature controller and LV cable box.',
    parts: [
      { id: 'wtc', text: 'Temperature controller', at: [-0.5, 1.8, 0.69], left: true },
      { id: 'lvbox', text: 'LV cable box', at: [-1.1, 1.52, 0.38], left: true },
      { id: 'core', text: 'CRGO core', at: [-0.2, 1.68, 0.15], left: true },
      { id: 'coil', text: 'Cast resin coils', at: [0.44, 1.2, 0.2] },
      { id: 'encl', text: 'Ventilated enclosure', at: [0.81, 1.75, 0.45] },
      { id: 'base', text: 'Base channels', at: [0.45, 0.07, 0.5] },
    ],
  },
};

export function TransformerHero({ product = 'power', eyebrow, title = ['Power', 'Transformer'], text, enquiry = '/contact', next = '#pt-overview' }) {
  const model = PRODUCT_3D[product] || PRODUCT_3D.power;
  const parts = model.parts;
  const [reduced] = useState(prefersReduced);
  const [loaderGone, setLoaderGone] = useState(reduced);
  const [mode, setMode] = useState('loading'); // loading | live | fallback
  const [partsOn, setPartsOn] = useState(false);

  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const loaderRef = useRef(null);
  const loaderLineRef = useRef(null);
  const lineRefs = useRef([]);
  const fadeRefs = useRef([]);
  const partRefs = useRef([]);

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!hero || !canvas || !stage) return undefined;

    let disposed = false;
    let api = null;
    let sceneReady = false;
    let timeReady = reduced;
    let exited = false;
    const tweens = [];
    const timers = [];
    const lines = lineRefs.current.filter(Boolean);
    const fades = fadeRefs.current.filter(Boolean);

    // a long loader only on the first visit in a session
    let firstVisit = true;
    try {
      firstVisit = !sessionStorage.getItem('kprs-pt-hero');
      sessionStorage.setItem('kprs-pt-hero', '1');
    } catch {
      /* storage blocked: keep the default */
    }

    const entrance = () => {
      if (disposed) return;
      api?.start();
      if (reduced) {
        setPartsOn(true);
        return;
      }
      tweens.push(gsap.to(lines, { yPercent: 0, duration: 1.2, delay: 0.3, stagger: 0.09, ease: 'expo.out' }));
      tweens.push(
        gsap.to(fades, { y: 0, opacity: 1, duration: 1, delay: 0.5, stagger: 0.08, ease: 'expo.out', clearProps: 'transform,opacity' }),
      );
      timers.push(window.setTimeout(() => !disposed && setPartsOn(true), 1900));
    };

    const exit = () => {
      if (disposed || exited || !sceneReady || !timeReady) return;
      exited = true;
      const loader = loaderRef.current;
      if (reduced || !loader) {
        setLoaderGone(true);
        entrance();
        return;
      }
      const tl = gsap.timeline();
      tweens.push(tl);
      tl.to(loaderLineRef.current, { yPercent: -110, duration: 0.5, ease: 'expo.in' });
      tl.to(
        loader,
        {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.8,
          ease: 'expo.inOut',
          onStart: entrance,
          onComplete: () => !disposed && setLoaderGone(true),
        },
        '-=0.1',
      );
    };

    if (!reduced) {
      gsap.set(lines, { yPercent: 108 });
      gsap.set(fades, { y: 22, opacity: 0 });
      if (loaderLineRef.current) {
        gsap.set(loaderLineRef.current, { yPercent: 110 });
        // reveal the line once the brand font is ready (or after 700 ms), so it never swaps mid-animation
        const line = loaderLineRef.current;
        Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 700))]).then(() => {
          if (!disposed && line.isConnected) tweens.push(gsap.to(line, { yPercent: 0, duration: 0.7, ease: 'expo.out' }));
        });
      }
      timers.push(
        window.setTimeout(() => {
          timeReady = true;
          exit();
        }, firstVisit ? 1400 : 500),
      );
      // never hold the page behind the loader
      timers.push(
        window.setTimeout(() => {
          sceneReady = true;
          timeReady = true;
          exit();
        }, 6000),
      );
    }

    const fail = () => {
      if (disposed) return;
      api?.dispose();
      api = null;
      setMode('fallback');
    };

    import('./transformer-scene.js')
      .then(({ createTransformerScene }) => {
        if (disposed) return;
        try {
          api = createTransformerScene({
            canvas,
            host: hero,
            stage,
            product,
            labels: parts.map((p, i) => ({ el: partRefs.current[i], at: p.at })),
            logoSrc: logo,
            reducedMotion: reduced,
            onFail: fail,
          });
        } catch {
          api = null;
        }
        if (!api) {
          setMode('fallback');
          return undefined;
        }
        return api.ready.then(() => {
          if (disposed || !api) return;
          setMode('live');
          if (exited) api.start(); // the failsafe already opened the page
        });
      })
      .catch(() => !disposed && setMode('fallback'))
      .finally(() => {
        sceneReady = true;
        exit();
      });

    return () => {
      disposed = true;
      timers.forEach(clearTimeout);
      tweens.forEach((t) => t.kill());
      api?.dispose();
    };
  }, [reduced, product, parts]);

  return (
    <section className={`k-pth is-${mode}`} ref={heroRef} aria-labelledby="pth-title">
      <canvas className="k-pth-canvas" ref={canvasRef} aria-hidden="true" />

      <div className={`k-pth-parts ${partsOn && mode === 'live' ? 'is-on' : ''}`} aria-hidden="true">
        {parts.map((p, i) => (
          <span className={`k-pth-part ${p.left ? 'is-left' : ''}`} key={p.id} ref={(el) => (partRefs.current[i] = el)} style={{ '--i': i }}>
            <span className="k-pth-part-tag">{p.text}</span>
          </span>
        ))}
      </div>

      {!loaderGone && (
        <div className="k-pth-loader" ref={loaderRef} aria-hidden="true">
          <p>
            <span ref={loaderLineRef}>
              Powering progress <em>since 1992.</em>
            </span>
          </p>
        </div>
      )}

      <div className="container k-pth-inner">
        <div className="k-pth-copy">
          <nav className="k-crumbs" aria-label="Breadcrumb" ref={(el) => (fadeRefs.current[0] = el)}>
            <Link to="/">
              <i className="bi bi-house-door"></i>
              Home
            </Link>
            <i className="bi bi-chevron-right k-crumbs-sep" aria-hidden="true"></i>
            <span aria-current="page">{title.join(' ')}</span>
          </nav>
          <div className="mt-4" ref={(el) => (fadeRefs.current[1] = el)}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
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

        <div
          className="k-pth-stage"
          ref={stageRef}
          role="img"
          aria-label={model.desc}
        >
          {mode === 'fallback' && <img className="k-pth-fallback" src={model.fallback} alt="" />}
          {mode === 'live' && !reduced && (
            <p className="k-pth-hint" aria-hidden="true">
              <i className="bi bi-hand-index"></i> Move across the transformer to swing it
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

// ====================================================================== client ticker

export function ClientTicker({ eyebrow = 'Trusted by', items = clients }) {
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
    <section className="k-pt-ticker" aria-labelledby="pt-ticker-title">
      <div className="container">
        <h2 className="k-pt-ticker-cap" id="pt-ticker-title">
          <Eyebrow>{eyebrow}</Eyebrow>
        </h2>
      </div>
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
  eyebrow = 'How it is built',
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
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="k-section-title mt-3" id="pt-timeline-title">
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
