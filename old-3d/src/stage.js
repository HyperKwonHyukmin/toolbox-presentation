// 발표 안에서 실시간으로 그리는 3D. 2장(실행 1회 = 판 한 장)과 4장(사고 1건 = 판 한 장)이 한 무대를 같이 쓴다.
// 고친 뒤 node tools/build.mjs 로 stage.js 를 다시 만든다. 수는 모두 실제 건수와 같다.
import { WebGLRenderer, Scene, PerspectiveCamera, InstancedMesh, Mesh, BoxGeometry, PlaneGeometry, MeshStandardMaterial, MeshBasicMaterial, DirectionalLight, HemisphereLight, Fog, Color, Texture, RepeatWrapping, SRGBColorSpace, ACESFilmicToneMapping, PCFShadowMap, PMREMGenerator, Object3D, Vector3, Quaternion, Euler, Matrix4, DoubleSide, BackSide, CanvasTexture, ShadowMaterial, DynamicDrawUsage } from 'three';
import plateColor from './tex/plate_color.webp'; import plateNormal from './tex/plate_normal.webp'; import plateRough from './tex/plate_rough.webp'; 

const NAVY = '#002554', STEEL = new Color('#c9d3df'), DIM = new Color('#2b5490'), LIT = new Color('#f4f8fc').multiplyScalar(1.25), GREEN = new Color('#00c321');
const PEOPLE = 38, MAY = 664, OCT = 1377, CASES = 253, KIND = [12, 12, 9, 9, 8, 5, 16];
const clamp = (v) => Math.min(1, Math.max(0, v)), io = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2), out = (t) => 1 - (1 - t) ** 4, fall = (t) => t * t;
const rnd = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296), share = (n, i) => Math.floor(((i + 1) * n) / PEOPLE) - Math.floor((i * n) / PEOPLE);

// ---- 판 무리: 낱장마다 지금 상태에서 목표 상태로 옮긴다
class Plates {
  constructor(geo, mat, n) {
    this.n = n; this.mesh = new InstancedMesh(geo, mat, n); this.mesh.instanceMatrix.setUsage(DynamicDrawUsage); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
    this.cur = Array.from({ length: n }, () => ({ p: new Vector3(), q: new Quaternion(), s: 0, h: 1, c: STEEL.clone() })); this.job = new Array(n).fill(null); this.m = new Matrix4(); this.v = new Vector3(); for (let i = 0; i < n; i++) this.write(i);
  }
  write(i) { const c = this.cur[i]; this.mesh.setMatrixAt(i, this.m.compose(c.p, c.q, this.v.set(c.s, c.s * c.h, c.s))); this.mesh.setColorAt(i, c.c); }
  to(i, goal, now, delay = 0, dur = 0, ease = io, start) { const c = this.cur[i]; if (start) Object.assign(c, { p: start.p ?? c.p, s: start.s ?? c.s, h: start.h ?? c.h, q: start.q ?? c.q }); this.job[i] = { a: { p: c.p.clone(), q: c.q.clone(), s: c.s, h: c.h, c: c.c.clone() }, b: goal, t: now + delay, d: dur, e: ease, pop: goal.s > 0 && c.s === 0 }; }
  tick(now) {
    let busy = false; for (let i = 0; i < this.n; i++) {
      const j = this.job[i]; if (!j) continue; const raw = j.d ? (now - j.t) / j.d : now >= j.t ? 1 : -1; if (raw < 0) { busy = true; continue; }
      const u = j.e(clamp(raw)), c = this.cur[i]; c.p.lerpVectors(j.a.p, j.b.p, u); if (j.b.arc) c.p.y += Math.sin(Math.PI * u) * j.b.arc; c.q.slerpQuaternions(j.a.q, j.b.q, u); c.s = j.pop ? j.b.s : j.a.s + (j.b.s - j.a.s) * u; c.h = j.a.h + ((j.b.h ?? 1) - j.a.h) * u; c.c.lerpColors(j.a.c, j.b.c, u); this.write(i);
      if (raw >= 1) this.job[i] = null; else busy = true;
    }
    this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor.needsUpdate = true; return busy;
  }
}

function make(canvas) {
  const r = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); r.setPixelRatio(1); r.setSize(1920, 1080, false); r.toneMapping = ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap; r.setClearColor(NAVY, 1);
  const scene = new Scene(), cam = new PerspectiveCamera(24, 16 / 9, 1, 400); scene.fog = new Fog(NAVY, 40, 120);
  // 비치는 빛: 남색 방에 긴 등 세 줄
  const room = new Scene(); room.add(new Mesh(new BoxGeometry(40, 20, 40), new MeshBasicMaterial({ color: '#0a2c5c', side: BackSide }))); for (const [x, y, z, w, d, k] of [[-8, 9, -4, 4, 22, 9], [6, 9, 2, 3, 22, 7], [0, 4, 19, 26, 0.1, 1.4]]) { const m = new Mesh(new BoxGeometry(w, d < 1 ? 6 : 0.2, d < 1 ? 0.2 : d), new MeshBasicMaterial({ color: new Color('#eaf2ff').multiplyScalar(k) })); m.position.set(x, y, z); room.add(m); }
  const pm = new PMREMGenerator(r); scene.environment = pm.fromScene(room, 0.03).texture; pm.dispose(); scene.environmentIntensity = 0.55;
  scene.add(new HemisphereLight('#a9c6f2', '#04142c', 0.7));
  const sun = new DirectionalLight('#fff1dc', 3.1); sun.castShadow = true; sun.shadow.mapSize.set(4096, 2048); sun.shadow.radius = 5; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; scene.add(sun, sun.target);
  const tex = (src, srgb, rep) => { const t = new Texture(); t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = SRGBColorSpace; if (rep) t.repeat.set(rep, rep); const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; wake(); }; im.src = src; return t; };
  const steel = (o) => new MeshStandardMaterial({ map: tex(plateColor, true), normalMap: tex(plateNormal), roughnessMap: tex(plateRough), roughness: 1, metalness: 0.25, ...o });
  // 강판 그림은 어두워서 밝기만 결로 쓴다
  const grain = (m) => { m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'float g=texture2D(map,vMapUv).g;diffuseColor.rgb*=.62+2.6*g;'); }; return m; };
  // 바닥: 남색 한 면. 아래에 뒤집어 둔 판이 옅게 비치고, 그 위에 그림자와 줄눈만 얹는다
  const flatPlane = (m, y, o) => { const p = new Mesh(new PlaneGeometry(600, 600).rotateX(-Math.PI / 2), m); p.position.y = y; p.renderOrder = o; scene.add(p); return p; };
  const glass = flatPlane(new MeshBasicMaterial({ color: NAVY, transparent: true, opacity: 0.87, toneMapped: false, depthWrite: false }), 0, 1), shade = flatPlane(new ShadowMaterial({ color: '#000a1c', opacity: 0.62, fog: true }), 0.004, 2); shade.receiveShadow = true;
  const seam = document.createElement('canvas'); seam.width = seam.height = 512; { const g = seam.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 3); g.fillRect(0, 0, 3, 512); } const seamT = new CanvasTexture(seam); seamT.wrapS = seamT.wrapT = RepeatWrapping; seamT.repeat.set(75, 75); seamT.anisotropy = 16;
  const joint = flatPlane(new MeshBasicMaterial({ map: seamT, color: '#6f9be0', transparent: true, opacity: 0.2, depthWrite: false, toneMapped: false }), 0.006, 3);
  const mirror = (P) => { const m = new InstancedMesh(P.mesh.geometry, P.mesh.material, P.n); m.instanceMatrix = P.mesh.instanceMatrix; m.instanceColor = P.mesh.instanceColor; m.scale.y = -1; m.frustumCulled = false; scene.add(m); P.twin = m; };

  // ---- 2장: 한 더미 = 한 사람, 판 한 장 = 실행 1회
  const TH = 0.2, GAP = 1.13, runs = new Plates(new BoxGeometry(0.86, TH * 0.86, 0.86), grain(steel()), OCT), R1 = rnd(7), slot = [];
  for (let s = 0; s < PEOPLE; s++) for (let k = 0; k < share(MAY, s); k++) slot.push([s, k]); for (let s = 0; s < PEOPLE; s++) for (let k = share(MAY, s); k < share(OCT, s); k++) slot.push([s, k]);
  const spot = slot.map(([s, k], i) => ({ p: new Vector3((s - (PEOPLE - 1) / 2) * GAP + (R1() - 0.5) * 0.06, (k + 0.5) * TH, (R1() - 0.5) * 0.06), q: new Quaternion().setFromEuler(new Euler(0, (R1() - 0.5) * 0.09, 0)), s: 1, c: (i < MAY ? STEEL : GREEN).clone().multiplyScalar(0.88 + R1() * 0.2), wait: R1() }));
  const frame = document.createElement('canvas'); frame.width = frame.height = 128; { const g = frame.getContext('2d'); g.strokeStyle = '#fff'; g.lineWidth = 20; g.setLineDash([26, 12]); g.strokeRect(9, 9, 110, 110); }
  const EMPTY = 27, seats = new Plates(new BoxGeometry(1.0, 0.005, 1.0), new MeshBasicMaterial({ map: new CanvasTexture(frame), transparent: true, side: DoubleSide, depthWrite: false }), EMPTY); seats.mesh.castShadow = seats.mesh.receiveShadow = false;

  // ---- 4장: 판 한 장 = 사고 1건
  const CW = 0.92, CH = 0.7, cases = new Plates(new BoxGeometry(CW, CH, 0.06), grain(steel()), CASES), R2 = rnd(23), order = Array.from({ length: CASES }, (_, i) => i); for (let i = CASES - 1; i > 0; i--) { const j = Math.floor(R2() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const pick = new Map(); { let n = 0; KIND.forEach((c, row) => { for (let k = 0; k < c; k++) pick.set(order[n++], [row, k]); }); }
  const stand = Array.from({ length: CASES }, (_, i) => ({ p: new Vector3(((i % 23) - 11) * 1.5, CH / 2, (Math.floor(i / 23) - 5) * 2.05), q: new Quaternion().setFromEuler(new Euler(0, 0.42, 0)) })), flat = new Quaternion().setFromEuler(new Euler(-Math.PI / 2, 0, 0));
  scene.add(runs.mesh, seats.mesh, cases.mesh); seats.mesh.renderOrder = 4; mirror(runs); mirror(cases);

  // ---- 카메라: 보는 점, 거리, 올려본 각, 옆으로 돈 각, 안개
  const V = { a: [-1.5, 6.6, 0, 66, 10, -12, 58, 160], b: [-1.5, 6.6, 0, 66, 10, -12, 58, 160], c: [12.4, 5.6, 0, 101, 25, -12, 100, 260], f: [-0.4, 0.6, 1.2, 55, 27, -13, 62, 150], t: [0, 0, 0, 79, 90, 0, 300, 600] }; let eye = [...V.a], view = null;
  function place(e) { const [x, y, z, d, el, az, n, f] = e, a = (el * Math.PI) / 180, b = (az * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); cam.position.set(x + d * Math.sin(b) * C, y + d * S, z + d * Math.cos(b) * C); cam.up.set(-Math.sin(b) * S, C, -Math.cos(b) * S); cam.lookAt(x, y, z); cam.updateMatrixWorld(); scene.fog.near = n; scene.fog.far = f; }
  function light(kind) { const c = sun.shadow.camera, w = kind === 'use' ? 26 : 23; sun.position.set(...(kind === 'use' ? [-14, 30, 22] : [-13, 34, 9])); sun.target.position.set(0, 0, 0); Object.assign(c, { left: -w, right: w, top: 17, bottom: -17, near: 1, far: 90 }); c.updateProjectionMatrix(); }

  let live = false, raf = 0, shown = '';
  function draw() { raf = 0; const now = performance.now(); let busy = false; for (const g of [runs, seats, cases]) if (g.mesh.visible) busy = g.tick(now) || busy; if (view) { const u = clamp((now - view.t) / view.d), k = io(u); eye = view.a.map((v, i) => v + (view.b[i] - v) * k); if (u >= 1) view = null; else busy = true; } place(eye); r.render(scene, cam); if (busy && live) raf = requestAnimationFrame(draw); }
  function wake() { if (live && !raf) raf = requestAnimationFrame(draw); }
  const move = (b, now, d) => { view = { a: [...eye], b, t: now, d }; if (!d) { eye = [...b]; view = null; } };

  // step 으로 옮긴다. fast 면 움직이지 않고 바로 끝 모습
  function use(step, fast) {
    const now = performance.now(), first = shown !== 'use', back = !first && step < use.at; shown = 'use'; use.at = step; runs.mesh.visible = runs.twin.visible = seats.mesh.visible = true; cases.mesh.visible = cases.twin.visible = false; joint.visible = true; light('use');
    const v = [V.a, V.b, V.c][step]; if (first) { eye = [...(fast ? v : V.a)]; view = null; } move(v, now, fast ? 0 : 1500);
    spot.forEach((g, i) => {
      const on = i < MAY || step > 0, c = runs.cur[i], [s, k] = slot[i]; if (first && !fast && i < MAY) c.s = 0;
      if (on && c.s === 0) runs.to(i, g, now, fast ? 0 : 250 + (k - (i < MAY ? 0 : share(MAY, s))) * 62 + s * 9 + g.wait * 90, fast ? 0 : 430, fall, { p: new Vector3(g.p.x, g.p.y + 15, g.p.z), q: g.q, h: 1 }); else if (on) runs.to(i, g, now);
      else runs.to(i, { ...g, p: new Vector3(g.p.x, g.p.y + (back ? 15 : 0), g.p.z), s: c.s ? 0 : 0 }, now, 0, 0);
    });
    for (let i = 0; i < EMPTY; i++) { const g = { p: new Vector3((PEOPLE / 2 + i + 0.5) * GAP, 0.03, 0), q: new Quaternion(), s: step === 2 ? 1 : 0, c: new Color('#4dff6a') }; seats.to(i, { ...g }, now, fast || step !== 2 ? 0 : 900 + i * 34, fast || step !== 2 ? 0 : 1, out, { p: g.p }); }
    wake();
  }
  // rows: 표의 각 줄 가운데 높이(1920×1080 화면의 y), x0: 첫 판의 왼쪽
  function sort(step, fast, rows, x0) {
    const now = performance.now(), first = shown !== 'sort'; shown = 'sort'; runs.mesh.visible = runs.twin.visible = seats.mesh.visible = false; cases.mesh.visible = cases.twin.visible = true; joint.visible = step === 0; light('sort'); const v = [V.f, V.t][step]; if (first) { eye = fast ? [...v] : [V.f[0], V.f[1], V.f[2], 60, 22, -21, 66, 160]; view = null; } move(v, now, fast ? 0 : first ? 2600 : 1700);
    const ppm = 1080 / (2 * 79 * Math.tan((12 * Math.PI) / 180)), pitch = 36 / ppm;
    stand.forEach((g, i) => {
      const hit = pick.get(i), R = (i * 97) % 253 / 253; if (first && !fast) Object.assign(cases.cur[i], { p: g.p.clone(), q: g.q.clone(), s: 1, h: 1, c: STEEL.clone().multiplyScalar(0.8) }), cases.write(i);
      if (step === 0) cases.to(i, hit ? { ...g, s: 1, c: LIT } : { p: new Vector3(g.p.x, 0.05, g.p.z), q: g.q, s: 1, h: 0.14, c: DIM }, now, fast ? 0 : (first ? 1100 : 0) + R * 700, fast ? 0 : 900, io);
      else if (hit) { const [row, k] = hit; cases.to(i, { p: new Vector3((x0 - 960) / ppm + CW / 2 + k * pitch, 0.16, (rows[row] - 540) / ppm), q: flat, s: 1, h: 1, arc: 3.2, c: row === 0 ? GREEN : row === 6 ? new Color('#6f87a8') : LIT }, now, fast ? 0 : 150 + row * 90 + k * 34, fast ? 0 : 1250, io); }
      else cases.to(i, { p: new Vector3(g.p.x, -0.3, g.p.z), q: g.q, s: 0, h: 0.1, c: DIM }, now, 0, fast ? 0 : 500, io);
    });
    wake();
  }
  const at = (x, y, z) => { place(view ? view.b : eye); const p = new Vector3(x, y, z).project(cam); place(eye); return [(p.x + 1) * 960, (1 - p.y) * 540]; };
  return { use, sort, seat: (i) => at((PEOPLE / 2 + i + 0.5) * GAP, 0, 0), show(on) { live = on; if (on) wake(); else { cancelAnimationFrame(raf); raf = 0; } }, reset() { shown = ''; }, get busy() { return !!raf; } };
}

let made; window.Stage = { get(canvas) { if (made === undefined) { try { made = make(canvas); } catch (e) { console.warn('3D 를 못 쓰는 PC 라 저장한 그림을 씁니다', e); made = null; } } return made; } };
