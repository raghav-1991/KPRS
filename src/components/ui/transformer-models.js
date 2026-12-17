/*
 * Procedural 3D models for the product-page heroes (used by transformer-scene.js).
 * Units are metres, y up, front of the unit facing +z, skid / base bottom at y = 0.
 *
 * Every model is built in separable groups so the hero can take it apart and put it back together:
 *   base       skid, tank bottom, bottom yoke, core limbs (never moves)
 *   cover      tank cover / enclosure roof and everything on it (bushings, conservator, breather)
 *   wall:<side> front / back / left / right tank walls (or enclosure panels) and what is fixed to them
 *   rad:<±1>   radiator bank (or side cable box) on the left (-1) or right (+1) end
 *   yoke       top yoke with its clamp frames
 *   winding:<i> the winding on limb i, with its pressboard rings and spacers
 * The kit's `into(kind, key)` picks the group that later `add` calls go to, and `anchor(name, x, y, z)`
 * marks a point (in the current group, so it moves with it) that the hero's callouts point at.
 *
 * Each model: { paint, radiator, yaw, explode, build(kit) }. `explode` holds the full travel of each
 * group in metres; `yaw` is 1 to view the unit from the front-right, -1 from the front-left.
 * Shapes follow KPRS's own product photos (product-*.webp).
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const TAU = Math.PI * 2;
const V2 = THREE.Vector2;
const V3 = THREE.Vector3;

// ==================================================================== shared parts

/** Closed oil tank on a skid (walls in their own groups) with a bolted cover; returns the cover top height. */
function tank(k, { W, D, Y0 = 0.16, Y1, T = 0.04 }) {
  const { add, box, cyl, mat } = k;
  const H = Y1 - Y0;
  k.into('base');
  for (const z of [-D * 0.35, D * 0.35]) add(box(W + 0.3, Y0, 0.22), mat.skid, 0, Y0 / 2, z);
  for (const x of [-W / 2 + 0.05, W / 2 - 0.05]) add(box(0.22, Y0 - 0.04, D * 0.87), mat.skid, x, Y0 / 2 + 0.02, 0);
  add(box(W, T, D), mat.paint, 0, Y0 + T / 2, 0);

  k.into('wall', 'back');
  add(box(W, H, T), mat.paint, 0, Y0 + H / 2, -D / 2 + T / 2);
  k.into('wall', 'left');
  add(box(T, H, D - 2 * T), mat.paint, -W / 2 + T / 2, Y0 + H / 2, 0);
  k.into('wall', 'right');
  add(box(T, H, D - 2 * T), mat.paint, W / 2 - T / 2, Y0 + H / 2, 0);
  k.into('wall', 'front');
  add(box(W, H, T), mat.paint, 0, Y0 + H / 2, D / 2 - T / 2);
  // vertical stiffeners and a bottom rail on the front
  const n = W > 2 ? 4 : 2;
  for (let i = 0; i < n; i++) add(box(0.07, H - 0.12, 0.05), mat.paint, -W / 2 + (W * (i + 0.5)) / n, Y0 + H / 2, D / 2 + 0.025);
  add(box(W - 0.1, 0.05, 0.04), mat.paint, 0, Y0 + 0.03, D / 2 + 0.02);

  // bolted cover
  k.into('cover');
  add(new RoundedBoxGeometry(W + 0.14, 0.1, D + 0.14, 2, 0.02), mat.paint, 0, Y1 + 0.02, 0);
  const pts = [];
  const bx = W / 2 + 0.035;
  const bz = D / 2 + 0.035;
  const step = (2 * bx) / Math.max(4, Math.round((2 * bx) / 0.15));
  for (let x = -bx; x <= bx + 1e-6; x += step) pts.push([x, bz], [x, -bz]);
  for (let z = -bz + step; z < bz - step / 2; z += step) pts.push([bx, z], [-bx, z]);
  const bolts = new THREE.InstancedMesh(cyl(0.017, 0.03, 8), mat.steel, pts.length);
  const m4 = new THREE.Matrix4();
  pts.forEach(([x, z], i) => bolts.setMatrixAt(i, m4.makeTranslation(x, Y1 + 0.085, z)));
  k.parent().add(bolts);
  k.anchor('cover', W / 2 - 0.25, Y1 + 0.06, D / 2 + 0.07);
  k.into('wall', 'front');
  k.anchor('tank', W / 2 - 0.3, Y0 + H * 0.62, D / 2 + 0.05);
  return Y1 + 0.07;
}

/**
 * Core (three limbs, two yokes, clamp frames) with copper disc windings, pressboard rings and spacers.
 * The front-most limb on the viewing side carries the winding / core anchors.
 */
function activePart(k, { xs, yokeW, yokeH, yokeD, yBot, yTop, rIn, rOut, discs, limbR, spacersN = 16, clampW, side = 1 }) {
  const { add, box, cyl, mat } = k;
  k.into('base');
  add(box(yokeW, yokeH, yokeD), mat.core, 0, yBot, 0);
  for (const x of xs) add(cyl(limbR, yTop - yBot, 8), mat.core, x, (yBot + yTop) / 2, 0);
  for (const z of [yokeD / 2 + 0.04, -yokeD / 2 - 0.04]) add(box(clampW ?? yokeW + 0.1, yokeH / 2, 0.06), mat.clamp, 0, yBot, z);
  k.anchor('core', xs[1], (yBot + yTop) / 2 + 0.08, limbR);

  k.into('yoke');
  add(box(yokeW, yokeH, yokeD), mat.core, 0, yTop, 0);
  for (const z of [yokeD / 2 + 0.04, -yokeD / 2 - 0.04]) add(box(clampW ?? yokeW + 0.1, yokeH / 2, 0.06), mat.clamp, 0, yTop, z);
  k.anchor('yoke', side * yokeW * 0.36, yTop + yokeH * 0.2, yokeD / 2 + 0.07);

  const wY0 = yBot + yokeH / 2 + 0.06;
  const wH = yTop - yokeH / 2 - 0.06 - wY0;
  const winding = latheWithShade(discProfile(rIn, rOut, wH, discs), rOut - 0.007, 0.36, 72);
  const ringH = Math.max(0.025, 0.045 * (rOut / 0.42));
  const ring = new THREE.LatheGeometry(ringProfile(rIn - 0.08 * (rOut / 0.42), rOut + 0.025, ringH), 64);
  const spacer = box(0.026 * (rOut / 0.42) + 0.01, wH, 0.02);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new V3(0, 1, 0);
  const one = new V3(1, 1, 1);
  const front = side > 0 ? xs.length - 1 : 0;
  xs.forEach((x, li) => {
    k.into('winding', li);
    add(winding, mat.copper, x, wY0, 0);
    add(ring, mat.pressboard, x, wY0 - ringH, 0);
    add(ring, mat.pressboard, x, wY0 + wH, 0);
    const spacers = new THREE.InstancedMesh(spacer, mat.pressboard, spacersN);
    for (let s = 0; s < spacersN; s++) {
      const a = (s / spacersN) * TAU + 0.1;
      q.setFromAxisAngle(up, -a);
      spacers.setMatrixAt(s, m4.compose(new V3(x + Math.cos(a) * (rOut + 0.008), wY0 + wH / 2, Math.sin(a) * (rOut + 0.008)), q, one));
    }
    k.parent().add(spacers);
    if (li === front) {
      k.anchor('winding', x + side * rOut * 0.45, wY0 + wH * 0.55, rOut * 0.9);
      k.anchor('ring', x - side * rOut * 0.4, wY0 + wH + ringH, rOut * 0.95);
    }
    if (li === 1) k.anchor('active', x + side * rOut * 0.3, wY0 + wH * 0.4, rOut * 0.95);
  });
  return { wY0, wH };
}

const bushingCache = new Map();
/** Porcelain bushing with sheds and an aluminium terminal; y is its base. */
function bushing(k, x, y, z, { h, core, big, small, sheds, base }) {
  const key = [h, core, big, small, sheds, base].join();
  let geo = bushingCache.get(key);
  if (!geo || geo.userData.disposed) {
    geo = latheWithShade(bushingProfile(h, core, big, small, sheds, base), core + 0.015, 0.72, 40);
    geo.addEventListener('dispose', () => (geo.userData.disposed = true));
    bushingCache.set(key, geo);
  }
  k.add(geo, k.mat.porcelain, x, y, z);
  k.add(k.cyl(core * 1.05, h * 0.08), k.mat.alu, x, y + h + h * 0.04, z);
  k.add(k.cyl(core * 0.32, h * 0.1), k.mat.alu, x, y + h + h * 0.12, z);
}

/** Horizontal conservator drum along x with dished ends, a KPRS plate and an oil gauge on the right. */
function conservator(k, { x = 0, y, z, r, len, plateW = 0.56 }) {
  const { add, cyl, mat } = k;
  const drum = add(cyl(r, len, 48), mat.paint, x, y, z);
  drum.rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) {
    const flange = add(cyl(r + 0.025, 0.05, 48), mat.paintDark, x + s * (len / 2), y, z);
    flange.rotation.z = Math.PI / 2;
    const cap = add(new THREE.SphereGeometry(r, 32, 16, 0, TAU, 0, Math.PI / 2), mat.paint, x + s * (len / 2 + 0.025), y, z);
    cap.rotation.z = -s * Math.PI / 2;
    cap.scale.set(1, 0.22, 1);
  }
  const gx = x + len / 2 + 0.1;
  const gauge = add(cyl(r * 0.28, 0.03, 32), mat.gauge, gx, y + r * 0.15, z);
  gauge.rotation.z = Math.PI / 2;
  const rim = add(new THREE.TorusGeometry(r * 0.28, 0.012, 8, 32), mat.alu, gx + 0.015, y + r * 0.15, z);
  rim.rotation.y = Math.PI / 2;
  add(new THREE.PlaneGeometry(plateW, plateW * 0.32), mat.plate, x - len * 0.05, y + 0.01, z + r + 0.003);
  k.anchor('conservator', x + len * 0.32, y + r * 0.55, z + r * 0.8);
}

/** Banks of fluted panel radiators on the tank ends (x = ±wallX), with headers, pipes and valves. */
function radiators(k, { wallX, y0, y1, depth, n, zSpan }) {
  const { add, cyl, mat } = k;
  const panel = new RoundedBoxGeometry(depth, y1 - y0, 0.034, 1, 0.012);
  const m4 = new THREE.Matrix4();
  for (const s of [-1, 1]) {
    k.into('rad', s);
    const inst = new THREE.InstancedMesh(panel, mat.radiator, n);
    for (let p = 0; p < n; p++) inst.setMatrixAt(p, m4.makeTranslation(s * (wallX + 0.12 + depth / 2), (y0 + y1) / 2, -zSpan / 2 + (p / (n - 1)) * zSpan));
    k.parent().add(inst);
    for (const y of [y0 + 0.02, y1 - 0.02]) {
      const header = add(cyl(0.048, zSpan + 0.14, 16), mat.paintDark, s * (wallX + 0.22), y, 0);
      header.rotation.x = Math.PI / 2;
      const pipe = add(cyl(0.06, 0.2, 16), mat.paint, s * (wallX + 0.1), y, 0);
      pipe.rotation.z = Math.PI / 2;
      const valve = add(cyl(0.09, 0.04, 20), mat.paintDark, s * (wallX + 0.06), y, 0);
      valve.rotation.z = Math.PI / 2;
    }
    if (s > 0) k.anchor('radiator', wallX + 0.12 + depth * 0.7, y0 + (y1 - y0) * 0.62, zSpan / 2 + 0.02);
  }
}

/** Yellow lifting lug: plate with an eye. */
function lug(k, x, y, z, turn = 0) {
  const plate = k.add(k.box(0.03, 0.12, 0.12), k.mat.yellow, x, y + 0.06, z);
  plate.rotation.y = turn;
  const eye = k.add(new THREE.TorusGeometry(0.035, 0.012, 8, 20), k.mat.yellow, x, y + 0.13, z);
  eye.rotation.y = turn + Math.PI / 2;
}

/** Red drain valve (hand-wheel) on the front of a tank. */
function drainValve(k, x, y, z) {
  const body = k.add(k.cyl(0.035, 0.08, 16), k.mat.steel, x, y, z + 0.04);
  body.rotation.x = Math.PI / 2;
  k.add(new THREE.TorusGeometry(0.05, 0.01, 8, 24), k.mat.red, x, y, z + 0.09);
}

/** Silica-gel breather: pipe down from (x, yTop) to a gel cylinder. */
function breather(k, x, yTop, yGel, z, gelMat) {
  const { add, cyl, mat } = k;
  add(cyl(0.014, yTop - yGel - 0.1, 8), mat.paint, x, (yTop + yGel + 0.1) / 2, z);
  add(cyl(0.055, 0.2, 24), gelMat, x, yGel, z);
  add(cyl(0.058, 0.2, 24), mat.glass, x, yGel, z);
  add(cyl(0.06, 0.03, 24), mat.alu, x, yGel + 0.11, z);
  add(cyl(0.06, 0.03, 24), mat.alu, x, yGel - 0.11, z);
  k.anchor('breather', x, yGel, z + 0.06);
}

// ==================================================================== products

export const MODELS = {
  // ---------------------------------------------------------------- power transformer
  power: {
    paint: 0x8d98a1,
    radiator: 0x77828b,
    yaw: 1,
    explode: { cover: 2.9, walls: 0.55, rad: 0.55, yoke: 2.3, wind: 1.5 },
    build(k) {
      const { add, box, cyl, mat } = k;
      const W = 3.0;
      const D = 1.5;
      const top = tank(k, { W, D, Y1: 2.36 });
      k.into('wall', 'front');
      add(new THREE.PlaneGeometry(0.62, 0.2), mat.plate, 0.78, 0.31, D / 2 + 0.052);
      const xs = [-0.95, 0, 0.95];
      activePart(k, { xs, yokeW: 2.62, yokeH: 0.28, yokeD: 0.5, yBot: 0.5, yTop: 1.82, rIn: 0.33, rOut: 0.42, discs: 24, limbR: 0.26, clampW: 2.72 });
      k.into('base');
      for (const x of [-1.33, 1.33]) add(cyl(0.014, 1.3, 8), mat.steel, x, 1.16, 0.3);
      // the cover carries the leads, bushings, conservator and protection devices
      k.into('cover');
      for (const x of xs) {
        const c = new THREE.CatmullRomCurve3([new V3(x + 0.22, 1.98, 0.26), new V3(x + 0.05, 2.18, 0.08), new V3(x, 2.34, 0)]);
        add(new THREE.TubeGeometry(c, 20, 0.022, 8), mat.paper);
      }
      // HV bushings on turrets, LV bushings in front
      for (const x of xs) {
        add(cyl(0.16, 0.34), mat.paint, x, top + 0.17, 0);
        add(cyl(0.19, 0.035), mat.alu, x, top + 0.355, 0);
        bushing(k, x, top + 0.37, 0, { h: 1.18, core: 0.07, big: 0.15, small: 0.122, sheds: 13, base: 0.11 });
      }
      k.anchor('bushing', 0.95, top + 1.25, 0.12);
      for (const x of [-0.9, -0.3, 0.3, 0.9]) {
        add(cyl(0.085, 0.08), mat.paint, x, top + 0.04, 0.52);
        bushing(k, x, top + 0.08, 0.52, { h: 0.36, core: 0.045, big: 0.095, small: 0.08, sheds: 4, base: 0.07 });
      }
      k.anchor('lvbush', 0.9, top + 0.3, 0.6);
      // conservator on brackets, Buchholz pipe, breather
      const cz = -0.6;
      const cy = 3.22;
      conservator(k, { y: cy, z: cz, r: 0.3, len: 2.1 });
      for (const s of [-1, 1]) {
        add(box(0.09, 0.5, 0.09), mat.paintDark, s * 0.72, top + 0.25, cz);
        add(box(0.12, 0.05, 0.56), mat.paintDark, s * 0.72, cy - 0.29, cz);
      }
      const pipe = new THREE.CatmullRomCurve3([new V3(-0.42, cy - 0.28, cz), new V3(-0.42, 2.74, cz + 0.02), new V3(-0.42, 2.7, -0.3), new V3(-0.42, top + 0.02, -0.28)], false, 'catmullrom', 0.2);
      add(new THREE.TubeGeometry(pipe, 40, 0.032, 10), mat.paint);
      add(new RoundedBoxGeometry(0.16, 0.13, 0.15, 2, 0.015), mat.paintDark, -0.42, 2.71, -0.43);
      add(new THREE.CircleGeometry(0.035, 20), mat.glass, -0.34, 2.71, -0.43).rotation.y = Math.PI / 2;
      breather(k, 0.85, cy - 0.29, cy - 0.6, cz + 0.12, mat.gel);
      radiators(k, { wallX: W / 2, y0: 0.5, y1: 1.92, depth: 0.8, n: 9, zSpan: 1.28 });
    },
  },

  // ---------------------------------------------------------------- furnace duty transformer
  furnace: {
    paint: 0xc4ccd3,
    radiator: 0xb2bbc3,
    yaw: 1,
    explode: { cover: 2.2, walls: 0.42, rad: 0.4, yoke: 1.7, wind: 1.15 },
    build(k) {
      const { add, box, cyl, mat } = k;
      const W = 1.5;
      const D = 1.25;
      const top = tank(k, { W, D, Y1: 2.25 });
      // belts around the tank, on each wall
      for (const y of [0.95, 1.6]) {
        for (const s of [-1, 1]) {
          k.into('wall', s < 0 ? 'left' : 'right');
          add(box(0.03, 0.05, D + 0.02), mat.paintDark, s * (W / 2 + 0.015), y, 0);
        }
        for (const s of [-1, 1]) {
          k.into('wall', s < 0 ? 'back' : 'front');
          add(box(W + 0.06, 0.05, 0.03), mat.paintDark, 0, y, s * (D / 2 + 0.015));
        }
      }
      k.into('wall', 'front');
      add(new THREE.PlaneGeometry(0.42, 0.14), mat.plate, 0.28, 0.33, D / 2 + 0.042);
      drainValve(k, -0.38, 0.3, D / 2);
      // heavy-section windings for the high furnace currents
      activePart(k, { xs: [-0.42, 0, 0.42], yokeW: 1.24, yokeH: 0.18, yokeD: 0.3, yBot: 0.66, yTop: 1.8, rIn: 0.12, rOut: 0.19, discs: 9, limbR: 0.11, spacersN: 10 });
      // HV bushings (back row) and copper LV bus-bar terminals (front row)
      k.into('cover');
      for (const x of [-0.4, 0, 0.4]) bushing(k, x, top, -0.32, { h: 0.45, core: 0.04, big: 0.085, small: 0.07, sheds: 5, base: 0.06 });
      k.anchor('bushing', 0.4, top + 0.42, -0.28);
      for (const x of [-0.45, -0.15, 0.15, 0.45]) {
        add(box(0.14, 0.08, 0.09), mat.porcelainPlain, x, top + 0.04, 0.36);
        add(box(0.1, 0.34, 0.03), mat.copperBar, x, top + 0.25, 0.36);
        add(box(0.1, 0.03, 0.12), mat.copperBar, x, top + 0.41, 0.41);
      }
      k.anchor('lvbar', 0.45, top + 0.3, 0.38);
      // wide conservator on pipe stands, yellow lugs, blue breather on the left end
      const cy = 3.12;
      conservator(k, { x: 0.05, y: cy, z: 0, r: 0.27, len: 1.95, plateW: 0.5 });
      for (const x of [-0.45, 0.45]) add(cyl(0.04, cy - 0.27 - top), mat.paint, x, (top + cy - 0.27) / 2, 0);
      for (const x of [-0.5, 0.6]) lug(k, x, cy + 0.25, 0);
      for (const [x, z] of [[-W / 2 + 0.06, D / 2 - 0.08], [W / 2 - 0.06, D / 2 - 0.08], [-W / 2 + 0.06, -D / 2 + 0.08], [W / 2 - 0.06, -D / 2 + 0.08]]) lug(k, x, top, z);
      breather(k, -0.98, cy - 0.1, 2.5, 0, mat.gelBlue);
      add(cyl(0.014, 0.14, 8), mat.paint, -0.94, cy - 0.04, 0).rotation.z = Math.PI / 2;
      radiators(k, { wallX: W / 2, y0: 0.55, y1: 1.95, depth: 0.35, n: 6, zSpan: 0.8 });
    },
  },

  // ---------------------------------------------------------------- distribution transformer
  distribution: {
    paint: 0x6e7a7c,
    radiator: 0x637072,
    yaw: 1,
    explode: { cover: 1.65, walls: 0.4, rad: 0, yoke: 1.2, wind: 0.8 },
    build(k) {
      const { add, box, cyl, mat } = k;
      const W = 1.6;
      const D = 1.0;
      const top = tank(k, { W, D, Y1: 1.7 });
      k.into('wall', 'front');
      add(new THREE.PlaneGeometry(0.42, 0.13), mat.plate, -0.3, 0.29, D / 2 + 0.042);
      drainValve(k, 0.25, 0.28, D / 2);
      // oil temperature indicator on the front band
      const dial = add(cyl(0.09, 0.04, 32), mat.gauge, 0.36, 1.56, D / 2 + 0.03);
      dial.rotation.x = Math.PI / 2;
      add(new THREE.TorusGeometry(0.09, 0.014, 8, 32), mat.steel, 0.36, 1.56, D / 2 + 0.05);
      add(box(0.006, 0.07, 0.004), mat.red, 0.36, 1.58, D / 2 + 0.054).rotation.z = -0.7;
      k.anchor('oti', 0.36, 1.56, D / 2 + 0.06);
      activePart(k, { xs: [-0.4, 0, 0.4], yokeW: 1.24, yokeH: 0.16, yokeD: 0.26, yBot: 0.55, yTop: 1.3, rIn: 0.11, rOut: 0.17, discs: 13, limbR: 0.1, spacersN: 10 });
      // HV cable box (left wall) and LV cable box (right wall) with bolted lids and cable glands
      const boxes = [
        { s: -1, w: 0.32, h: 0.78, d: 0.7, y: 1.22 },
        { s: 1, w: 0.28, h: 0.6, d: 0.55, y: 1.28 },
      ];
      for (const b of boxes) {
        k.into('wall', b.s < 0 ? 'left' : 'right');
        const x = b.s * (W / 2 + b.w / 2);
        add(new RoundedBoxGeometry(b.w, b.h, b.d, 2, 0.02), mat.paint, x, b.y, 0);
        add(box(0.02, b.h - 0.08, b.d - 0.08), mat.paintDark, x + b.s * (b.w / 2 + 0.01), b.y, 0);
        add(cyl(0.05, 0.12, 16), mat.paintDark, x, b.y - b.h / 2 - 0.06, 0);
        k.anchor(b.s < 0 ? 'hvbox' : 'lvbox', x + b.s * b.w * 0.3, b.y + b.h * 0.2, b.d / 2);
      }
      // conservator on angled brackets, breather on the right end, yellow lugs
      k.into('cover');
      const cy = 2.42;
      const cz = -0.18;
      conservator(k, { x: 0.05, y: cy, z: cz, r: 0.22, len: 1.25, plateW: 0.4 });
      for (const x of [-0.42, 0.48]) {
        const leg = add(box(0.08, cy - 0.22 - top + 0.06, 0.08), mat.paintDark, x, (top + cy - 0.22) / 2, cz - 0.08);
        leg.rotation.x = -0.28;
      }
      breather(k, 0.82, cy - 0.12, 1.98, cz, mat.gel);
      for (const [x, z] of [[-W / 2 + 0.06, D / 2 - 0.08], [W / 2 - 0.06, D / 2 - 0.08], [-W / 2 + 0.06, -D / 2 + 0.08], [W / 2 - 0.06, -D / 2 + 0.08]]) lug(k, x, top, z);
      // small HV bushings on the cover in front of the conservator legs
      for (const x of [-0.3, 0, 0.3]) bushing(k, x, top, 0.2, { h: 0.28, core: 0.035, big: 0.075, small: 0.06, sheds: 3, base: 0.055 });
      k.anchor('bushing', 0.3, top + 0.26, 0.24);
    },
  },

  // ---------------------------------------------------------------- dry type transformer
  dry: {
    paint: 0xdcd8c1,
    radiator: 0xcfcab2,
    yaw: -1,
    explode: { cover: 1.9, walls: 0.45, rad: 0.5, yoke: 1.4, wind: 1.0 },
    build(k) {
      const { add, box, cyl, mat } = k;
      const W = 1.6;
      const D = 1.2;
      const Y0 = 0.12;
      const Y1 = 2.05;
      const H = Y1 - Y0;
      // base channels and bottom frame
      k.into('base');
      for (const z of [-0.42, 0.42]) add(box(W + 0.25, Y0, 0.16), mat.paintDark, 0, Y0 / 2, z);
      add(box(W + 0.04, 0.08, D + 0.04), mat.paint, 0, Y0 + 0.04, 0);
      k.anchor('base', -W / 2 + 0.1, Y0 * 0.6, 0.5);
      // core: bottom yoke and limbs stay, the top yoke lifts
      const xs = [-0.44, 0, 0.44];
      add(box(1.3, 0.17, 0.28), mat.core, 0, 0.5, 0);
      for (const z of [0.18, -0.18]) add(box(1.4, 0.1, 0.05), mat.frame, 0, 0.5, z);
      for (const x of xs) add(cyl(0.1, 1.18, 8), mat.core, x, 1.09, 0);
      k.anchor('core', 0, 1.2, 0.1);
      k.into('yoke');
      add(box(1.3, 0.17, 0.28), mat.core, 0, 1.68, 0);
      for (const z of [0.18, -0.18]) add(box(1.4, 0.1, 0.05), mat.frame, 0, 1.68, z);
      k.anchor('yoke', -0.45, 1.72, 0.21);
      // three cast-resin coils with their blocks and copper terminals
      const coil = latheWithShade(resinProfile(0.12, 0.2, 0.92), 0.195, 0.55, 64);
      xs.forEach((x, i) => {
        k.into('winding', i);
        add(coil, mat.resin, x, 0.63, 0);
        for (const y of [0.6, 1.58]) add(box(0.08, 0.05, 0.08), mat.frame, x, y, 0.19);
        add(box(0.05, 0.36, 0.015), mat.copperBar, x - 0.12, 1.44, -0.22);
        if (i === 0) k.anchor('winding', x - 0.08, 1.05, 0.18);
        if (i === 1) {
          const bar = new THREE.CatmullRomCurve3([new V3(-0.44, 1.56, 0.21), new V3(-0.22, 1.62, 0.26), new V3(0, 1.56, 0.21), new V3(0.22, 1.62, 0.26), new V3(0.44, 1.56, 0.21)]);
          add(new THREE.TubeGeometry(bar, 40, 0.012, 8), mat.copperBar);
          k.anchor('active', -0.05, 1.0, 0.2);
          k.anchor('delta', -0.22, 1.62, 0.26);
        }
      });

      // enclosure panels, each with its posts
      k.into('wall', 'back');
      for (const x of [-W / 2, W / 2]) add(box(0.05, H, 0.05), mat.paint, x, Y0 + H / 2, -D / 2);
      add(box(W, H, 0.03), mat.paint, 0, Y0 + H / 2, -D / 2);
      k.into('wall', 'left');
      add(box(0.03, H, D - 0.06), mat.paint, -W / 2, Y0 + H / 2, 0);
      k.into('wall', 'right');
      for (const zc of [-D / 4, D / 4]) k.mesh(D / 2 - 0.06, H - 0.16, W / 2 + 0.005, Y0 + H / 2, zc, Math.PI / 2);
      add(box(0.04, H, 0.05), mat.paint, W / 2 + 0.005, Y0 + H / 2, 0);
      add(box(0.04, 0.06, D), mat.paint, W / 2 + 0.005, Y0 + H * 0.48, 0);
      k.into('wall', 'front');
      for (const x of [-W / 2, W / 2]) add(box(0.05, H, 0.05), mat.paint, x, Y0 + H / 2, D / 2);
      // front: left column of doors (lower) and a mesh panel above; right part all mesh
      const dx0 = -W / 2;
      const dx1 = -0.18;
      const doorTop = 1.05;
      for (const [a, b] of [[dx0 + 0.03, (dx0 + dx1) / 2], [(dx0 + dx1) / 2, dx1]]) {
        add(box(b - a - 0.02, doorTop - Y0 - 0.1, 0.03), mat.paint, (a + b) / 2, (Y0 + 0.08 + doorTop) / 2, D / 2 + 0.005);
        add(box(0.03, 0.09, 0.03), mat.yellow, b - 0.07, (Y0 + doorTop) / 2 + 0.05, D / 2 + 0.035);
      }
      k.mesh(dx1 - dx0 - 0.08, Y1 - doorTop - 0.12, (dx0 + dx1) / 2, (doorTop + Y1) / 2, D / 2 + 0.006, 0);
      k.mesh(W / 2 - dx1 - 0.08, H - 0.16, (dx1 + W / 2) / 2, Y0 + H / 2, D / 2 + 0.006, 0);
      add(box(0.05, H, 0.05), mat.paint, dx1, Y0 + H / 2, D / 2 + 0.005);
      add(box(dx1 - dx0, 0.06, 0.05), mat.paint, (dx0 + dx1) / 2, doorTop, D / 2 + 0.005);
      add(box(W / 2 - dx1, 0.06, 0.05), mat.paint, (dx1 + W / 2) / 2, Y0 + H * 0.48, D / 2 + 0.005);
      add(new THREE.PlaneGeometry(0.46, 0.15), mat.plate, 0.42, Y1 - 0.12, D / 2 + 0.035);
      k.anchor('encl', 0.5, 0.75, D / 2 + 0.02);
      k.anchor('mesh', 0.3, 1.35, D / 2 + 0.02);
      // winding temperature controller with a conduit
      add(new RoundedBoxGeometry(0.3, 0.24, 0.08, 2, 0.012), mat.paintDark, -0.5, 1.72, D / 2 + 0.05);
      add(new THREE.PlaneGeometry(0.12, 0.08), mat.screen, -0.55, 1.75, D / 2 + 0.092);
      for (const [x, c] of [[-0.42, mat.red], [-0.38, mat.yellow]]) add(cyl(0.012, 0.01, 12), c, x, 1.7, D / 2 + 0.092).rotation.x = Math.PI / 2;
      const conduit = new THREE.CatmullRomCurve3([new V3(-0.36, 1.66, D / 2 + 0.05), new V3(-0.25, 1.6, D / 2 + 0.06), new V3(-0.2, 1.4, D / 2 + 0.04)]);
      add(new THREE.TubeGeometry(conduit, 16, 0.012, 8), mat.skid);
      k.anchor('wtc', -0.6, 1.8, D / 2 + 0.09);
      // roof with lifting lugs
      k.into('cover');
      add(new RoundedBoxGeometry(W + 0.12, 0.06, D + 0.12, 2, 0.015), mat.paint, 0, Y1 + 0.03, 0);
      for (const [x, z] of [[-W / 2 + 0.1, D / 2 - 0.1], [W / 2 - 0.1, D / 2 - 0.1], [-W / 2 + 0.1, -D / 2 + 0.1], [W / 2 - 0.1, -D / 2 + 0.1]]) lug(k, x, Y1 + 0.06, z);
      k.anchor('roof', -W / 2 + 0.25, Y1 + 0.06, D / 2 + 0.06);
      // LV cable box on the left side: open-ended trunk with copper studs (slides out like a radiator)
      k.into('rad', -1);
      const cx = -W / 2 - 0.3;
      const cyB = 1.25;
      add(box(0.58, 0.03, 0.56), mat.paint, cx, cyB + 0.3, 0.1);
      add(box(0.58, 0.03, 0.56), mat.paint, cx, cyB - 0.3, 0.1);
      add(box(0.58, 0.6, 0.03), mat.paint, cx, cyB, 0.1 - 0.28);
      add(box(0.58, 0.6, 0.03), mat.paint, cx, cyB, 0.1 + 0.28);
      add(box(0.04, 0.66, 0.62), mat.paintDark, cx + 0.3, cyB, 0.1);
      for (const y of [cyB + 0.1, cyB - 0.1]) add(cyl(0.022, 0.14, 12), mat.copperBar, cx + 0.22, y, 0.1).rotation.z = Math.PI / 2;
      add(new THREE.PlaneGeometry(0.56, 0.56), mat.interior, cx + 0.27, cyB, 0.1).rotation.y = -Math.PI / 2;
      k.anchor('lvbox', cx - 0.15, cyB + 0.2, 0.38);
    },
  },
};

// ==================================================================== geometry helpers

/** Copper disc winding profile (r, y): discs with narrow radial gaps. */
function discProfile(rIn, rOut, h, n) {
  const pts = [new V2(rIn, 0), new V2(rOut - 0.012, 0)];
  const p = h / n;
  const gap = p * 0.2;
  for (let i = 0; i < n; i++) {
    const y0 = i * p + (i ? gap / 2 : 0);
    const y1 = (i + 1) * p - (i < n - 1 ? gap / 2 : 0);
    pts.push(new V2(rOut - 0.012, y0 + 0.0005), new V2(rOut, y0 + 0.006), new V2(rOut, y1 - 0.006), new V2(rOut - 0.012, y1 - 0.0005));
  }
  pts.push(new V2(rIn, h));
  return pts;
}

/** Cast-resin coil: smooth shell with a few shallow moulded grooves. */
function resinProfile(rIn, rOut, h) {
  const pts = [new V2(rIn, 0), new V2(rOut - 0.01, 0), new V2(rOut, 0.012)];
  const grooves = 4;
  for (let i = 1; i <= grooves; i++) {
    const y = (i / (grooves + 1)) * h;
    pts.push(new V2(rOut, y - 0.012), new V2(rOut - 0.008, y - 0.004), new V2(rOut - 0.008, y + 0.004), new V2(rOut, y + 0.012));
  }
  pts.push(new V2(rOut, h - 0.012), new V2(rOut - 0.01, h), new V2(rIn, h));
  return pts;
}

/** Pressboard end ring: a flat annulus with thickness. */
function ringProfile(rIn, rOut, h) {
  return [new V2(rIn, 0), new V2(rOut, 0), new V2(rOut, h), new V2(rIn, h), new V2(rIn, 0)];
}

/** Porcelain bushing: core with alternating large / small sheds. */
function bushingProfile(h, core, big, small, sheds, base) {
  const pts = [new V2(0.001, 0), new V2(base, 0), new V2(base, h * 0.04), new V2(core + 0.01, h * 0.06)];
  const pitch = (h - h * 0.12) / sheds;
  for (let i = 0; i < sheds; i++) {
    const y = h * 0.07 + i * pitch;
    const R = i % 2 ? small : big;
    pts.push(new V2(core, y), new V2(R - 0.008, y + 0.006), new V2(R, y + 0.013), new V2(R - 0.01, y + 0.022), new V2(core + 0.006, y + pitch * 0.74));
  }
  pts.push(new V2(core, h - h * 0.04), new V2(core * 1.2, h - h * 0.03), new V2(core * 1.2, h), new V2(0.001, h));
  return pts;
}

/** Lathe geometry with vertex colours: surfaces inside radius `rShade` are darkened (fake AO). */
function latheWithShade(points, rShade, dark, segments) {
  const g = new THREE.LatheGeometry(points, segments);
  const pos = g.attributes.position;
  const col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const r = Math.hypot(pos.getX(i), pos.getZ(i));
    const kk = r < rShade ? dark : 1;
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = kk;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
