/*
 * 3D power transformer for the Power Transformer page hero (three.js, loaded on demand).
 *
 * Adapted from the 21st.dev "Glaze motion landing" hero: the same PBR set-up (RoomEnvironment
 * reflections, ACES tone mapping, a key and a rim light), a loader hand-off, an entrance drop and
 * physics motion with a pointer "push". The hanging charms became the transformer itself, floating
 * over a soft floor shadow and swinging gently as if suspended from far above.
 *
 * Models (procedural, one per product, see transformer-models.js): power, furnace, distribution
 * and dry type, each following KPRS's own product photo, with a cut-away (oil units) or mesh
 * panels (dry type) so the core and windings show.
 *
 * Physics: a damped spherical pendulum about an unseen pivot (two sway angles) plus a torsion
 * spring (slow yaw drift). Rapier is not needed for one rigid body, and leaving it out saves ~2 MB
 * of WASM on phones.
 *
 * createTransformerScene(options) returns null when WebGL is unavailable, otherwise
 * { ready, start(), dispose() }; ready resolves once the shaders are compiled (off the main thread
 * where the browser supports it) and the first frame is drawn. Options: canvas, host (element the canvas covers), stage (element the
 * model is framed into), product ('power' | 'furnace' | 'distribution' | 'dry'),
 * labels [{ el, at: [x, y, z] }], logoSrc, reducedMotion, onFail.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { MODELS } from './transformer-models.js';

const TAU = Math.PI * 2;
const PIVOT_Y = 12; // unseen swing pivot, far above the frame
const COM_Y = 1.7; // load centre of mass (rest)
const SWING_L = PIVOT_Y - COM_Y;
const SWAY_W2 = (TAU / 3.6) ** 2;
const YAW_W2 = (TAU / 9) ** 2;
const VIEW_DIR = new THREE.Vector3(0.52, 0.3, 1).normalize();

export function createTransformerScene({ canvas, host, stage, product = 'power', labels = [], logoSrc, reducedMotion = false, onFail }) {
  const model = MODELS[product] || MODELS.power;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  if (!renderer.getContext()) return null;

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.95;
  pmrem.dispose();

  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(6, 10, 9);
  const rim = new THREE.DirectionalLight(0xdfe9ff, 1.3);
  rim.position.set(-8, 5, -9);
  scene.add(key, rim);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.5, 200);
  let compiled = false; // nothing is drawn until the shaders are ready
  let disposed = false;
  const textures = [];

  // ------------------------------------------------------------------ materials
  const mat = {
    paint: new THREE.MeshPhysicalMaterial({ color: model.paint, roughness: 0.42, metalness: 0.18, clearcoat: 0.35, clearcoatRoughness: 0.32 }),
    paintDark: new THREE.MeshPhysicalMaterial({ color: new THREE.Color(model.paint).multiplyScalar(0.86), roughness: 0.48, metalness: 0.2, clearcoat: 0.25 }),
    skid: new THREE.MeshStandardMaterial({ color: 0x3a4149, roughness: 0.6, metalness: 0.4 }),
    interior: new THREE.MeshStandardMaterial({ color: 0x27313d, roughness: 0.9, side: THREE.BackSide }),
    cutEdge: new THREE.MeshStandardMaterial({ color: 0xf83c05, roughness: 0.45, emissive: 0x5a1400, emissiveIntensity: 0.25 }),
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

  // radiator flutes and core laminations: tiny generated textures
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
      requestRender();
    };
    img.src = logoSrc;
  }

  // ------------------------------------------------------------------ model
  const load = new THREE.Group(); // rotates about the swing pivot
  load.position.set(0, PIVOT_Y, 0);
  const body = new THREE.Group(); // model space: skid bottom at y = 0
  body.position.set(0, -PIVOT_Y, 0);
  load.add(body);
  scene.add(load);

  const add = (geo, material, x = 0, y = 0, z = 0, parent = body) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const cyl = (r, h, seg = 32) => new THREE.CylinderGeometry(r, r, h, seg);
  /** perforated panel: UVs scaled so every panel shows the same hole size */
  const mesh = (w, h, x, y, z, turn = 0) => {
    const g = new THREE.PlaneGeometry(w, h);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w * 60, uv.getY(i) * h * 60);
    const m = add(g, mat.mesh, x, y, z);
    m.rotation.y = turn;
    m.renderOrder = 2;
    return m;
  };
  const up = new THREE.Vector3(0, 1, 0);
  const bounds = model.build({ body, mat, add, box, cyl, mesh });
  const FRAME_MIN = bounds.min;
  const FRAME_MAX = bounds.max;
  const TARGET = bounds.target;

  // soft contact shadow on the shop floor (not part of the swinging load)
  const shadowTex = shadowTexture();
  textures.push(shadowTex);
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.55 });
  const span = FRAME_MAX.x - FRAME_MIN.x;
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(span * 1.3, span * 0.65), shadowMat);
  shadow.position.x = (FRAME_MIN.x + FRAME_MAX.x) / 2;
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.5;
  scene.add(shadow);

  // ------------------------------------------------------------------ framing
  const corners = [];
  for (const x of [FRAME_MIN.x, FRAME_MAX.x])
    for (const y of [FRAME_MIN.y, FRAME_MAX.y]) for (const z of [FRAME_MIN.z, FRAME_MAX.z]) corners.push(new THREE.Vector3(x, y, z));
  const v = new THREE.Vector3();
  let viewW = 1;
  let viewH = 1;

  function place(d) {
    camera.position.copy(VIEW_DIR).multiplyScalar(d).add(TARGET);
    camera.lookAt(TARGET);
    camera.updateMatrixWorld();
    camera.updateProjectionMatrix();
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;
    for (const c of corners) {
      v.copy(c).project(camera);
      x0 = Math.min(x0, v.x);
      x1 = Math.max(x1, v.x);
      y0 = Math.min(y0, v.y);
      y1 = Math.max(y1, v.y);
    }
    return { x0, x1, y0, y1 };
  }

  function fit() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    viewW = w;
    viewH = h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.clearViewOffset();
    const hr = host.getBoundingClientRect();
    const sr = stage.getBoundingClientRect();
    const sw = Math.max(sr.width, 50) * 0.96;
    const sh = Math.max(sr.height, 50) * 0.96;
    let d = 24;
    for (let i = 0; i < 3; i++) {
      const b = place(d);
      d *= Math.max(((b.x1 - b.x0) / 2) * w / sw, ((b.y1 - b.y0) / 2) * h / sh);
    }
    const b = place(d);
    const px = ((b.x0 + b.x1) / 4 + 0.5) * w;
    const py = (0.5 - (b.y0 + b.y1) / 4) * h;
    const sx = sr.left - hr.left + sr.width / 2;
    const sy = sr.top - hr.top + sr.height / 2;
    camera.setViewOffset(w, h, px - sx, py - sy, w, h);
    camera.updateProjectionMatrix();
    requestRender();
  }

  // ------------------------------------------------------------------ physics
  const st = { ax: 0, vx: 0, az: 0, vz: 0, yaw: 0, vyaw: 0, time: 0 };
  const qa = new THREE.Quaternion();
  const qb = new THREE.Quaternion();
  const AX_Z = new THREE.Vector3(0, 0, 1);
  const AX_X = new THREE.Vector3(1, 0, 0);

  function step(dt) {
    st.time += dt;
    st.vx += (-SWAY_W2 * Math.sin(st.ax) - 0.3 * st.vx) * dt;
    st.ax += st.vx * dt;
    st.vz += (-SWAY_W2 * Math.sin(st.az) - 0.3 * st.vz) * dt;
    st.az += st.vz * dt;
    const yawRest = 0.3 * Math.sin(st.time * 0.17) - 0.04;
    st.vyaw += (-YAW_W2 * (st.yaw - yawRest) - 0.55 * st.vyaw) * dt;
    st.yaw += st.vyaw * dt;
  }

  function pose() {
    load.quaternion.setFromAxisAngle(AX_Z, st.ax);
    qa.setFromAxisAngle(AX_X, st.az);
    qb.setFromAxisAngle(up, st.yaw);
    load.quaternion.multiply(qa).multiply(qb);
    shadow.position.x = (FRAME_MIN.x + FRAME_MAX.x) / 2 + SWING_L * Math.sin(st.ax);
    shadow.position.z = -SWING_L * Math.sin(st.az);
    const lift = Math.max(0, body.position.y + PIVOT_Y);
    shadowMat.opacity = 0.55 * Math.max(0, 1 - lift / 5);
    shadow.scale.setScalar(1 + lift * 0.08);
  }

  // label anchors follow the model
  const anchors = labels.map((l) => ({ el: l.el, at: new THREE.Vector3(...l.at) }));
  function placeLabels() {
    for (const a of anchors) {
      if (!a.el) continue;
      v.copy(a.at);
      body.localToWorld(v);
      v.project(camera);
      a.el.style.transform = `translate3d(${((v.x * 0.5 + 0.5) * viewW).toFixed(1)}px, ${((0.5 - v.y * 0.5) * viewH).toFixed(1)}px, 0)`;
    }
  }

  function render() {
    pose();
    load.updateMatrixWorld(true);
    renderer.render(scene, camera);
    placeLabels();
  }

  // ------------------------------------------------------------------ pointer push
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3();
  const local = new THREE.Vector3();
  let lastHit = null;

  function pointerToLocal(e) {
    const r = canvas.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return false;
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (!ray.ray.intersectPlane(plane, hit)) return false;
    local.copy(hit);
    body.worldToLocal(local);
    return local.x > FRAME_MIN.x - 0.2 && local.x < FRAME_MAX.x + 0.2 && local.y > FRAME_MIN.y - 0.2 && local.y < FRAME_MAX.y + 0.3;
  }

  const clamp = (x, m) => Math.max(-m, Math.min(m, x));
  const onPointerMove = (e) => {
    const inside = pointerToLocal(e);
    canvas.parentElement?.classList.toggle('is-grab', inside);
    if (!inside) {
      lastHit = null;
      return;
    }
    if (lastHit) {
      const dx = hit.x - lastHit.x;
      const dy = hit.y - lastHit.y;
      st.vx = clamp(st.vx + dx * 0.012, 0.07);
      st.vyaw = clamp(st.vyaw - dy * (local.x / Math.max(1, span / 2)) * 0.09, 0.5);
      wake();
    }
    lastHit = lastHit || new THREE.Vector3();
    lastHit.copy(hit);
  };
  const onPointerDown = (e) => {
    if (!pointerToLocal(e)) return;
    st.vz = clamp(st.vz + 0.02, 0.06);
    st.vx = clamp(st.vx - Math.sign(local.x || 1) * 0.012, 0.07); // tap a side: it swings away
    wake();
  };

  // ------------------------------------------------------------------ loop
  let raf = 0;
  let running = false;
  let started = false;
  let visible = true;
  let last = 0;
  let acc = 0;
  const FIXED = 1 / 120;

  function frame(now) {
    raf = 0;
    if (disposed || !running || !visible) return;
    const dt = Math.min((now - (last || now)) / 1000, 0.1);
    last = now;
    acc += dt;
    while (acc >= FIXED) {
      step(FIXED);
      acc -= FIXED;
    }
    render();
    raf = requestAnimationFrame(frame);
  }
  function wake() {
    if (!running || !visible || raf || disposed) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  }
  function requestRender() {
    if (disposed || !compiled) return;
    if (running) wake();
    else render();
  }

  const io = new IntersectionObserver(([en]) => {
    visible = en ? en.isIntersecting : true;
    if (visible) wake();
  });
  io.observe(host);
  const ro = new ResizeObserver(() => fit());
  ro.observe(host);
  ro.observe(stage);

  const onLost = (ev) => {
    ev.preventDefault();
    running = false;
    onFail?.();
  };
  canvas.addEventListener('webglcontextlost', onLost);

  // first frame: at rest (reduced motion) or raised, ready to be lowered in
  st.yaw = -0.04;
  if (!reducedMotion) body.position.y = -PIVOT_Y + 6.5;
  fit();
  const ready = (renderer.compileAsync ? renderer.compileAsync(scene, camera) : Promise.resolve())
    .catch(() => {})
    .then(() => {
      compiled = true;
      if (!disposed) {
        fit();
        render();
      }
    });

  let entrance = null;
  function start() {
    if (started || disposed) return;
    started = true;
    if (reducedMotion) return; // static frame; nothing moves
    running = true;
    st.vx = 0.018;
    entrance = gsap.to(body.position, {
      y: -PIVOT_Y,
      duration: 2.1,
      ease: 'power3.out',
      onComplete: () => {
        st.vz += 0.012;
      },
    });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    wake();
  }

  function dispose() {
    disposed = true;
    running = false;
    if (raf) cancelAnimationFrame(raf);
    entrance?.kill();
    io.disconnect();
    ro.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('webglcontextlost', onLost);
    const geos = new Set();
    scene.traverse((o) => o.geometry && geos.add(o.geometry));
    geos.forEach((g) => g.dispose());
    Object.values(mat).forEach((m) => m.dispose());
    shadowMat.dispose();
    textures.forEach((t) => t.dispose());
    envRT.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }

  return { ready, start, dispose };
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

function shadowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  r.addColorStop(0, 'rgba(14,26,44,0.75)');
  r.addColorStop(0.55, 'rgba(14,26,44,0.28)');
  r.addColorStop(1, 'rgba(14,26,44,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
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
