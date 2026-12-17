/*
 * 3D "taken apart, and put back together" transformer for the product-page heroes (three.js, loaded
 * on demand). Modelled on the "Inside a power transformer" assembly view: the unit comes apart layer
 * by layer (cover and fittings, tank walls, top yoke, windings) and goes back together, the camera
 * orbiting to each layer, with leader-line callouts naming the parts of the current step.
 *
 * Models (procedural, one per product, see transformer-models.js): power, furnace, distribution and
 * dry type, built in separable groups.
 *
 * The six steps play on their own, one by one (hold, then ease to the next, looping); goTo(i) walks
 * to a step through each step in between,
 * setPlaying(false) stops the autoplay, setHold(true) pauses it while the pointer is over the model.
 * Reduced motion: a still frame, steps change instantly and nothing plays by itself.
 *
 * createTransformerScene(options) returns null when WebGL is unavailable, otherwise
 * { ready, goTo(i), setPlaying(on), setHold(on), reset(), setAwake(on), dispose() }; ready resolves once the shaders are
 * compiled and the first frame is drawn. Options: canvas, view (element the canvas fills), leaders
 * (svg for the leader lines), labels (elements with data-step and data-anchor), product, logoSrc,
 * reducedMotion, textEdge (returns the right edge of the hero text, page px, so the model keeps a fixed gap
 * from it on wide layouts), onStep(i), onFail.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MODELS } from './transformer-models.js';

const TAU = Math.PI * 2;
const SVG_NS = 'http://www.w3.org/2000/svg';

// One keyframe per step. Travel values are fractions of the model's `explode` distances; yaw / pitch
// in radians (yaw mirrored for models viewed from the left), zoom scales the camera distance. The
// framing itself follows the cover travel: from the assembled unit to the fully exploded one.
export const STEP_COUNT = 6;
const KEYS = [
  { rad: 0, cover: 0, walls: 0, yoke: 0, wind: 0, coil: 0, yaw: 0.62, pitch: 0.2, zoom: 0.9 }, // complete machine
  { rad: 0.64, cover: 0.54, walls: 0, yoke: 0, wind: 0, coil: 0, yaw: 0.4, pitch: 0.28, zoom: 0.94 }, // cover and fittings
  { rad: 1, cover: 0.8, walls: 1, yoke: 0, wind: 0, coil: 0, yaw: 0.22, pitch: 0.28, zoom: 0.92 }, // inside the tank
  { rad: 1, cover: 1, walls: 1, yoke: 1, wind: 1, coil: 0, yaw: -0.3, pitch: 0.22, zoom: 0.94 }, // the core
  { rad: 1, cover: 1, walls: 1, yoke: 0.48, wind: 0, coil: 1, yaw: 0.5, pitch: 0.2, zoom: 0.9 }, // the windings
  { rad: 0, cover: 0, walls: 0, yoke: 0, wind: 0, coil: 0, yaw: 0.95, pitch: 0.18, zoom: 0.9 }, // reassembled
];
const COIL = [0.3, 0.62, 0.3]; // per-limb lift of the windings in the "windings" step
const HOLD = 1; // seconds each step is held before the next
const MOVE = 1; // seconds to ease from one step to the next
const WALK_PAUSE = 0.2; // seconds between steps when walking to a chosen step
const WALL_DIR = { front: [0, 0, 1], back: [0, 0, -1], left: [-1, 0, 0], right: [1, 0, 0] };

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const mod = (x, n) => ((x % n) + n) % n;

export function createTransformerScene({ canvas, view, leaders, labels = [], product = 'power', logoSrc, reducedMotion = false, textEdge, onStep, onFail }) {
  const model = MODELS[product] || MODELS.power;
  const ex = model.explode;
  const side = model.yaw || 1;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  if (!renderer.getContext()) return null;

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.6;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
  let compiled = false; // nothing is drawn until the shaders are ready
  let disposed = false;
  const textures = [];

  // ------------------------------------------------------------------ materials
  const mat = {
    paint: new THREE.MeshPhysicalMaterial({ color: model.paint, roughness: 0.42, metalness: 0.18, clearcoat: 0.35, clearcoatRoughness: 0.32 }),
    paintDark: new THREE.MeshPhysicalMaterial({ color: new THREE.Color(model.paint).multiplyScalar(0.86), roughness: 0.48, metalness: 0.2, clearcoat: 0.25 }),
    skid: new THREE.MeshStandardMaterial({ color: 0x3a4149, roughness: 0.6, metalness: 0.4 }),
    interior: new THREE.MeshStandardMaterial({ color: 0x27313d, roughness: 0.9, side: THREE.BackSide }),
    copper: new THREE.MeshPhysicalMaterial({ color: 0xd07a45, metalness: 1, roughness: 0.3, clearcoat: 0.5, clearcoatRoughness: 0.2, vertexColors: true }),
    pressboard: new THREE.MeshStandardMaterial({ color: 0xd9c49b, roughness: 0.85 }),
    paper: new THREE.MeshStandardMaterial({ color: 0xe6d8b8, roughness: 0.8 }),
    core: new THREE.MeshStandardMaterial({ color: 0x5f6973, roughness: 0.38, metalness: 0.75 }),
    clamp: new THREE.MeshStandardMaterial({ color: 0x6d2534, roughness: 0.5, metalness: 0.25 }),
    porcelain: new THREE.MeshPhysicalMaterial({ color: 0x55372a, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05, vertexColors: true }),
    alu: new THREE.MeshStandardMaterial({ color: 0xc9ced4, roughness: 0.25, metalness: 1 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xb4bbc3, roughness: 0.3, metalness: 1 }),
    gel: new THREE.MeshPhysicalMaterial({ color: 0xf26a1b, roughness: 0.3, clearcoat: 1 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.35 }),
    gauge: new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.4 }),
    copperBar: new THREE.MeshPhysicalMaterial({ color: 0xd07a45, metalness: 1, roughness: 0.28, clearcoat: 0.4 }),
    porcelainPlain: new THREE.MeshPhysicalMaterial({ color: 0x55372a, roughness: 0.2, clearcoat: 1 }),
    yellow: new THREE.MeshPhysicalMaterial({ color: 0xf2b200, roughness: 0.35, metalness: 0.15, clearcoat: 0.5 }),
    red: new THREE.MeshPhysicalMaterial({ color: 0xd8261c, roughness: 0.35, clearcoat: 0.6 }),
    gelBlue: new THREE.MeshPhysicalMaterial({ color: 0x2f62d8, roughness: 0.3, clearcoat: 1 }),
    resin: new THREE.MeshPhysicalMaterial({ color: 0x3f4c5e, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, vertexColors: true }),
    frame: new THREE.MeshStandardMaterial({ color: 0x4a525e, roughness: 0.5, metalness: 0.4 }),
    screen: new THREE.MeshStandardMaterial({ color: 0x0f2a1c, emissive: 0x2fd27a, emissiveIntensity: 0.35, roughness: 0.3 }),
  };

  // radiator flutes, perforated panels and core laminations: tiny generated textures
  const ribs = ribNormalTexture(14);
  textures.push(ribs);
  mat.radiator = new THREE.MeshPhysicalMaterial({ color: model.radiator, roughness: 0.5, metalness: 0.22, clearcoat: 0.25, normalMap: ribs, normalScale: new THREE.Vector2(1.2, 1.2) });
  const meshTex = meshTexture(model.paint);
  textures.push(meshTex);
  mat.mesh = new THREE.MeshStandardMaterial({ map: meshTex, transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.6, metalness: 0.1 });
  const lam = laminationTexture();
  textures.push(lam);
  mat.core.map = lam;

  const plateTex = new THREE.CanvasTexture(plateCanvas(null));
  plateTex.colorSpace = THREE.SRGBColorSpace;
  plateTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  textures.push(plateTex);
  mat.plate = new THREE.MeshStandardMaterial({ map: plateTex, roughness: 0.35, metalness: 0.1 });
  if (logoSrc) {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (disposed) return;
      plateTex.image = plateCanvas(img);
      plateTex.needsUpdate = true;
      dirty = true;
      wake();
    };
    img.src = logoSrc;
  }

  // ------------------------------------------------------------------ model, in separable groups
  const root = new THREE.Group();
  scene.add(root);
  const group = () => {
    const g = new THREE.Group();
    root.add(g);
    return g;
  };
  const parts = { base: group(), cover: group(), yoke: group(), walls: {}, rads: {}, windings: [] };
  const anchors = {};
  let cur = parts.base;

  const kit = {
    mat,
    into(kind, key) {
      if (kind === 'wall') cur = parts.walls[key] ||= Object.assign(group(), { userData: { dir: WALL_DIR[key] } });
      else if (kind === 'rad') cur = parts.rads[key] ||= Object.assign(group(), { userData: { side: key } });
      else if (kind === 'winding') cur = parts.windings[key] ||= group();
      else cur = parts[kind];
    },
    parent: () => cur,
    anchor(name, x, y, z) {
      const o = new THREE.Object3D();
      o.position.set(x, y, z);
      cur.add(o);
      anchors[name] = o;
    },
    add(geo, material, x = 0, y = 0, z = 0) {
      const m = new THREE.Mesh(geo, material);
      m.position.set(x, y, z);
      cur.add(m);
      return m;
    },
    box: (w, h, d) => new THREE.BoxGeometry(w, h, d),
    cyl: (r, h, seg = 32) => new THREE.CylinderGeometry(r, r, h, seg),
    /** perforated panel: UVs scaled so every panel shows the same hole size */
    mesh(w, h, x, y, z, turn = 0) {
      const g = new THREE.PlaneGeometry(w, h);
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w * 60, uv.getY(i) * h * 60);
      const m = kit.add(g, mat.mesh, x, y, z);
      m.rotation.y = turn;
      m.renderOrder = 2;
      return m;
    },
  };
  model.build(kit);
  root.traverse((o) => {
    if (o.isMesh && o.material !== mat.mesh && o.material !== mat.glass) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });

  // the walls fade as they open: transparent copies of their materials, plus ghost edge lines
  const lineMat = new THREE.LineBasicMaterial({ color: 0x0b2341, transparent: true, opacity: 0, depthWrite: false });
  const wallMats = new Map();
  const wallMeshes = [];
  Object.values(parts.walls).forEach((g) =>
    g.traverse((o) => {
      if (!o.isMesh) return;
      if (!wallMats.has(o.material)) {
        const m = o.material.clone();
        m.transparent = true;
        m.userData.base = o.material.opacity;
        wallMats.set(o.material, m);
      }
      o.material = wallMats.get(o.material);
      wallMeshes.push(o);
      const t = o.geometry.type;
      if (t === 'BoxGeometry' || t === 'PlaneGeometry') {
        const lines = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 30), lineMat);
        lines.raycast = () => {};
        o.add(lines);
      }
    }),
  );
  const homes = new Map();
  root.traverse((o) => o.isGroup && homes.set(o, o.position.clone()));

  // centre the assembled unit on the origin (x / z); its base stays on the floor at y = 0
  const bounds = new THREE.Box3().setFromObject(root);
  const centre = bounds.getCenter(new THREE.Vector3());
  root.position.set(-centre.x, 0, -centre.z);
  const radius = bounds.getBoundingSphere(new THREE.Sphere()).radius;
  const lookY = centre.y * 0.9;

  // ------------------------------------------------------------------ light and floor
  const hemi = new THREE.HemisphereLight(0xf4f1ea, 0x7d786e, 0.85);
  const key = new THREE.DirectionalLight(0xfff3e4, 2.6);
  key.position.set(side * radius * 1.5, radius * 3, radius * 1.8);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -radius * 2, right: radius * 2, top: radius * 2.6, bottom: -radius, near: 0.5, far: radius * 12 });
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.03;
  const fill = new THREE.DirectionalLight(0xd9e8f4, 1.2);
  fill.position.set(-side * radius * 2, radius * 1.2, -radius * 1.6);
  scene.add(hemi, key, fill);
  const floorMat = new THREE.ShadowMaterial({ color: 0x0b2341, opacity: 0.16 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(radius * 16, radius * 16), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // ------------------------------------------------------------------ pose for a (fractional) step
  const f = {};
  function frameAt(s) {
    const n = KEYS.length;
    const i = mod(Math.floor(s), n);
    const a = KEYS[i];
    const b = KEYS[(i + 1) % n];
    const t = easeInOut(clamp01((s - Math.floor(s) - 0.1) / 0.8));
    for (const k of Object.keys(a)) f[k] = a[k] + (b[k] - a[k]) * t;
    return f;
  }

  function apply(p) {
    const wallT = p.walls * ex.walls;
    Object.values(parts.walls).forEach((g) => {
      const [dx, , dz] = g.userData.dir;
      const h = homes.get(g);
      g.position.set(h.x + dx * wallT, h.y, h.z + dz * wallT);
    });
    wallMats.forEach((m) => {
      m.opacity = m.userData.base * (1 - 0.93 * p.walls);
      m.depthWrite = p.walls < 0.5;
    });
    const solid = p.walls < 0.5;
    if (wallMeshes[0] && wallMeshes[0].castShadow !== solid) wallMeshes.forEach((o) => (o.castShadow = solid));
    lineMat.opacity = 0.6 * p.walls;
    Object.values(parts.rads).forEach((g) => {
      g.position.x = homes.get(g).x + g.userData.side * (p.rad * ex.rad + wallT);
    });
    parts.cover.position.y = p.cover * ex.cover;
    parts.yoke.position.y = p.yoke * ex.yoke;
    parts.windings.forEach((g, i) => {
      g.position.y = p.wind * ex.wind * (1 + 0.06 * i) + p.coil * ex.wind * (COIL[i] ?? 0.3);
    });
  }

  // ------------------------------------------------------------------ framing
  // the camera frames the assembled unit and eases out to the fully exploded one with the cover
  apply(frameAt(3));
  root.updateMatrixWorld(true);
  const exBounds = new THREE.Box3().setFromObject(root);
  const exRadius = exBounds.getBoundingSphere(new THREE.Sphere()).radius;
  const exLookY = exBounds.getCenter(new THREE.Vector3()).y;
  apply(frameAt(0));
  let viewW = 1;
  let viewH = 1;
  let fitK = 3;
  const target = new THREE.Vector3();
  const v = new THREE.Vector3();

  function fit() {
    const w = view.clientWidth;
    const h = view.clientHeight;
    if (!w || !h) return;
    viewW = w;
    viewH = h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 600 ? 1.5 : 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const half = THREE.MathUtils.degToRad(camera.fov) / 2;
    const halfW = Math.atan(Math.tan(half) * camera.aspect);
    fitK = 1.06 / Math.sin(Math.min(half, halfW));
    measure();
    labelState.forEach((l) => (l.w = -1));
    dirty = true;
    wake();
  }

  // ------------------------------------------------------------------ left alignment
  // On wide layouts the view sits beside the hero copy: the model keeps TEXT_GAP px from the end of the
  // text (textEdge) and every callout goes to the free space on its right. Measured once per size for
  // each of the six step poses; between steps the offset eases along with the camera.
  const TEXT_GAP = 50; // px between the hero text and the model
  const ALIGN_PAD = 4; // the model never starts left of the view itself
  const meshes = [];
  root.traverse((o) => {
    if (!o.isMesh || !o.geometry) return;
    if (o.isInstancedMesh) o.computeBoundingBox(); // covers every instance (e.g. radiator fins)
    else if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    meshes.push(o);
  });
  let alignLeft = false;
  let shiftX = 0; // view offset in use
  const stepShift = KEYS.map(() => 0); // view offset per step (px)
  const stepRight = KEYS.map(() => 0); // right edge of the model per step (px, after the shift)
  const corner = new THREE.Vector3();

  // camera and parts for step position sv (shared by the render loop and the measurement)
  function pose(sv, introV, sway) {
    const p = frameAt(sv);
    apply(p);
    const yaw = side * p.yaw + sway + side * 0.55 * easeInOut(introV);
    const r = radius + (exRadius - radius) * p.cover;
    const d = fitK * r * p.zoom * (1 + 0.12 * easeInOut(introV));
    target.set(0, lookY + (exLookY - lookY) * p.cover, 0);
    camera.position.set(target.x + Math.sin(yaw) * Math.cos(p.pitch) * d, target.y + Math.sin(p.pitch) * d, target.z + Math.cos(yaw) * Math.cos(p.pitch) * d);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    root.updateMatrixWorld(true);
  }

  function setShift(x) {
    if (Math.abs(x - shiftX) < 0.05) return;
    shiftX = x;
    camera.setViewOffset(viewW, viewH, shiftX, 0, viewW, viewH);
  }

  function measure() {
    camera.clearViewOffset();
    shiftX = 0;
    stepShift.fill(0);
    alignLeft = !!window.matchMedia?.('(min-width: 768px)').matches;
    if (!alignLeft) return;
    const edge = textEdge?.();
    const goal = Math.max(ALIGN_PAD, edge ? edge + TEXT_GAP - view.getBoundingClientRect().left : ALIGN_PAD);
    KEYS.forEach((_, k) => {
      pose(k, 0, 0);
      let lo = Infinity;
      let hi = -Infinity;
      for (const m of meshes) {
        const b = m.isInstancedMesh ? m.boundingBox : m.geometry.boundingBox;
        for (let c = 0; c < 8; c += 1) {
          corner.set(c & 1 ? b.max.x : b.min.x, c & 2 ? b.max.y : b.min.y, c & 4 ? b.max.z : b.min.z).applyMatrix4(m.matrixWorld).project(camera);
          const x = (corner.x * 0.5 + 0.5) * viewW;
          if (x < lo) lo = x;
          if (x > hi) hi = x;
        }
      }
      stepShift[k] = lo - goal;
      stepRight[k] = hi - stepShift[k];
    });
    setShift(stepShift[0]);
  }

  // view offset for step position sv: eases between the steps exactly like the camera (frameAt)
  function shiftAt(sv) {
    const n = KEYS.length;
    const i = mod(Math.floor(sv), n);
    const t = easeInOut(clamp01((sv - Math.floor(sv) - 0.1) / 0.8));
    return stepShift[i] + (stepShift[(i + 1) % n] - stepShift[i]) * t;
  }

  // ------------------------------------------------------------------ callouts
  const labelState = labels.map((el) => ({ el, step: Number(el.dataset.step), anchor: anchors[el.dataset.anchor], w: -1, on: false }));
  const lines = labelState.map(() => {
    const g = document.createElementNS(SVG_NS, 'g');
    g.innerHTML = '<polyline/><circle r="3.5"/>';
    leaders?.appendChild(g);
    return { g, poly: g.querySelector('polyline'), dot: g.querySelector('circle') };
  });

  function placeLabels(s) {
    const n = KEYS.length;
    const near = Math.round(s);
    const showing = Math.abs(s - near) < 0.3;
    const step = mod(near, n);
    if (labelState.some((l) => l.w < 0)) labelState.forEach((l) => (l.w = l.el.offsetWidth));
    const live = [];
    labelState.forEach((l, i) => {
      const on = showing && l.step === step && !!l.anchor;
      if (on !== l.on) {
        l.on = on;
        l.el.classList.toggle('is-on', on);
        lines[i].g.classList.toggle('is-on', on);
      }
      if (!on) return;
      l.anchor.getWorldPosition(v).project(camera);
      const a = { x: (v.x * 0.5 + 0.5) * viewW, y: (0.5 - v.y * 0.5) * viewH };
      live.push({ i, a, right: alignLeft || a.x > viewW * 0.5, ly: Math.max(22, a.y - 46) });
    });
    // keep the tags on each side from overlapping
    for (const right of [true, false]) {
      const col = live.filter((x) => x.right === right).sort((p, q) => p.ly - q.ly);
      for (let j = 1; j < col.length; j++) col[j].ly = Math.max(col[j].ly, col[j - 1].ly + 34);
    }
    for (const { i, a, right, ly } of live) {
      const w = labelState[i].w;
      const reach = alignLeft ? Math.max(a.x + 64, stepRight[step] + 28) : a.x + 64; // clear of the model
      const elbow = right ? Math.min(viewW - 16, reach) : Math.max(16, a.x - 64);
      const x = right ? Math.min(elbow + 8, viewW - w - 6) : Math.max(6, elbow - 8 - w);
      labelState[i].el.style.transform = `translate(${x.toFixed(1)}px, ${(ly - 12).toFixed(1)}px)`;
      lines[i].poly.setAttribute('points', `${a.x.toFixed(1)},${a.y.toFixed(1)} ${(a.x + (elbow - a.x) * 0.45).toFixed(1)},${ly.toFixed(1)} ${elbow.toFixed(1)},${ly.toFixed(1)}`);
      lines[i].dot.setAttribute('cx', a.x.toFixed(1));
      lines[i].dot.setAttribute('cy', a.y.toFixed(1));
    }
  }

  // ------------------------------------------------------------------ render
  let s = 0; // current (fractional) step
  let clock = 0; // seconds since the page opened, for the idle sway
  let intro = reducedMotion ? 0 : 1; // turn-in on first show
  let lastStep = -1;

  function render() {
    pose(s, intro, reducedMotion ? 0 : 0.045 * Math.sin(clock * 0.45));
    if (alignLeft) setShift(shiftAt(s));
    renderer.render(scene, camera);
    placeLabels(s);
    const step = mod(Math.round(s), KEYS.length);
    if (step !== lastStep) {
      lastStep = step;
      onStep?.(step);
    }
  }

  // ------------------------------------------------------------------ playback
  let playing = !reducedMotion;
  let held = false;
  let wait = HOLD; // seconds left on the current step
  let move = null; // { from, to, t, dur }
  let goal = null; // step being walked to after a tick is chosen

  function advance(dt) {
    clock += dt;
    if (intro > 0) intro = Math.max(0, intro - dt / 1.8);
    if (move) {
      move.t = Math.min(move.dur, move.t + dt);
      s = move.from + (move.to - move.from) * (move.t / move.dur); // each step eases inside frameAt
      if (move.t >= move.dur) {
        s = mod(Math.round(move.to), KEYS.length);
        move = null;
        wait = goal === null ? HOLD : WALK_PAUSE;
      }
      return;
    }
    if (goal !== null) {
      // walking to a chosen step: one step at a time, in order
      if (goal === s) {
        goal = null;
        wait = HOLD;
        return;
      }
      wait -= dt;
      if (wait <= 0) move = { from: s, to: s + Math.sign(goal - s), t: 0, dur: MOVE };
      return;
    }
    if (!playing || held) return;
    wait -= dt;
    if (wait <= 0) move = { from: s, to: s + 1, t: 0, dur: MOVE };
  }

  // ------------------------------------------------------------------ loop
  let raf = 0;
  let visible = true;
  let awake = true; // false while the view is hidden by its host (e.g. an inactive slide)
  let last = 0;
  let dirty = true;

  function frame(now) {
    raf = 0;
    if (disposed || !compiled || !visible || !awake) return;
    const dt = Math.min((now - (last || now)) / 1000, 0.25); // slow devices stay close to real time
    last = now;
    if (!reducedMotion) advance(dt);
    render();
    dirty = false;
    if (!reducedMotion) raf = requestAnimationFrame(frame);
  }
  function wake() {
    if (raf || disposed || !compiled || !visible || !awake) return;
    if (reducedMotion && !dirty) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  }

  const io = new IntersectionObserver(([en]) => {
    visible = en ? en.isIntersecting : true;
    if (visible) {
      dirty = true;
      wake();
    }
  });
  io.observe(view);
  const ro = new ResizeObserver(() => fit());
  ro.observe(view);
  document.fonts?.ready.then(() => {
    if (!disposed) fit(); // the text edge and the callout widths depend on the web fonts
  });

  const onLost = (ev) => {
    ev.preventDefault();
    disposed = true;
    onFail?.();
  };
  canvas.addEventListener('webglcontextlost', onLost);

  apply(frameAt(0));
  fit();
  const ready = (renderer.compileAsync ? renderer.compileAsync(scene, camera) : Promise.resolve())
    .catch(() => {})
    .then(() => {
      compiled = true;
      if (disposed) return;
      fit();
      render();
      wake();
    });

  return {
    ready,
    goTo(i) {
      const n = KEYS.length;
      if (reducedMotion) {
        s = mod(i, n);
        move = null;
        dirty = true;
        wake();
        return;
      }
      goal = mod(i, n);
      if (!move) wait = 0; // start at once; a step already under way finishes first
    },
    setPlaying(on) {
      playing = !!on && !reducedMotion;
      wait = HOLD;
    },
    setHold(on) {
      held = !!on;
    },
    /** back to step 1 (with the turn-in), e.g. each time a slide shows the model again */
    reset() {
      s = 0;
      move = null;
      goal = null;
      wait = HOLD;
      intro = reducedMotion ? 0 : 1;
      dirty = true;
      wake();
    },
    /** stop drawing while hidden (the view stays in the page, so the observer cannot tell) */
    setAwake(on) {
      awake = !!on;
      if (awake) {
        dirty = true;
        wake();
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
      lines.forEach((l) => l.g.remove());
      labelState.forEach((l) => {
        l.el.classList.remove('is-on');
        l.el.style.removeProperty('transform');
      });
      const geos = new Set();
      scene.traverse((o) => o.geometry && geos.add(o.geometry));
      geos.forEach((g) => g.dispose());
      Object.values(mat).forEach((m) => m.dispose());
      wallMats.forEach((m) => m.dispose());
      lineMat.dispose();
      floorMat.dispose();
      key.shadow.map?.dispose();
      textures.forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

// ==================================================================== textures

function ribNormalTexture(ridges) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 2;
  const g = c.getContext('2d');
  const img = g.createImageData(256, 2);
  for (let x = 0; x < 256; x++) {
    const slope = Math.cos((x / 256) * TAU * ridges);
    const nx = -slope * 0.8;
    const l = Math.hypot(nx, 1);
    for (let y = 0; y < 2; y++) {
      const i = (y * 256 + x) * 4;
      img.data[i] = (nx / l * 0.5 + 0.5) * 255;
      img.data[i + 1] = 128;
      img.data[i + 2] = (1 / l * 0.5 + 0.5) * 255;
      img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  return t;
}

/** Perforated sheet: enclosure-coloured metal with round holes (transparent), tiled. */
function meshTexture(paint) {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  g.fillStyle = '#' + new THREE.Color(paint).getHexString();
  g.fillRect(0, 0, 32, 32);
  g.globalCompositeOperation = 'destination-out';
  g.beginPath();
  g.arc(16, 16, 12.5, 0, TAU);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

function laminationTexture() {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 256;
  const g = c.getContext('2d');
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  for (let y = 0; y < 256; y++) {
    const s = 175 + rnd() * 70;
    g.fillStyle = `rgb(${s},${s + 4},${s + 10})`;
    g.fillRect(0, y, 4, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** White enamel plate carrying the KPRS logo (drawn once the logo image has loaded). */
function plateCanvas(logo) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 164;
  const g = c.getContext('2d');
  g.fillStyle = '#f7f9fb';
  g.fillRect(0, 0, 512, 164);
  g.strokeStyle = '#c3cad3';
  g.lineWidth = 6;
  g.strokeRect(3, 3, 506, 158);
  g.fillStyle = '#9aa3ad';
  for (const [x, y] of [[18, 18], [494, 18], [18, 146], [494, 146]]) {
    g.beginPath();
    g.arc(x, y, 6, 0, TAU);
    g.fill();
  }
  if (logo) {
    const s = Math.min(420 / logo.width, 118 / logo.height);
    g.drawImage(logo, (512 - logo.width * s) / 2, (164 - logo.height * s) / 2, logo.width * s, logo.height * s);
  }
  return c;
}
