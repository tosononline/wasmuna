// Persistent "story" scene: one set of website cards that morphs between formations as the page scrolls.
// Formations: 0 ring (hero) · 1 cloud (statement) · 2 carousel · 3 rings · 4 wall · 5 field (services picker)
//             6 fan stack (exit) · 7 gone.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, PlaneGeometry, ShaderMaterial, CanvasTexture, DoubleSide,
  NoColorSpace, LinearFilter, Vector2, Vector3, Quaternion, Euler, MathUtils,
} from 'three';
import { drawCard } from './card-art';

export interface StoryOpts {
  canvas: HTMLCanvasElement;
  labels: string[];
  lang: 'en' | 'ar';
  getVelocity: () => number;
  getT: () => number; // story position 0..7, computed from scroll
}

const vert = /* glsl */ `
uniform float uTime; uniform float uVel;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  p.y += sin(p.x * 3.0 + uTime * 2.0) * uVel * 0.08;
  p.x += sin(p.y * 4.0 + uTime * 1.3) * uVel * 0.03;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const frag = /* glsl */ `
uniform sampler2D uTex; uniform float uVel; uniform vec2 uSize; uniform vec3 uBg; uniform float uAlpha; uniform float uDim;
varying vec2 vUv;
float rbox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main() {
  vec2 uv = vUv;
  if (!gl_FrontFacing) uv.x = 1.0 - uv.x;
  float s = clamp(uVel, -1.0, 1.0) * 0.014;
  vec3 c = vec3(texture2D(uTex, uv + vec2(s, 0.0)).r, texture2D(uTex, uv).g, texture2D(uTex, uv - vec2(s, 0.0)).b);
  float d = rbox((vUv - 0.5) * uSize, uSize * 0.5, 0.05);
  float edge = 1.0 - smoothstep(-0.004, 0.004, d);
  vec3 col = mix(uBg, c, uDim);
  if (!gl_FrontFacing) col = mix(uBg, c, 0.14);
  gl_FragColor = vec4(col, edge * uAlpha);
}`;

interface Pose { p: Vector3; q: Quaternion; s: number; a: number; dim: number }
const pose = (): Pose => ({ p: new Vector3(), q: new Quaternion(), s: 1, a: 1, dim: 1 });
const easeIO = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export async function initStoryGL(o: StoryOpts) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas: o.canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  const small = innerWidth < 760;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
  const rtl = document.documentElement.dir === 'rtl';
  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  await Promise.all([
    document.fonts.load('700 40px "Inter Variable"'),
    document.fonts.load('700 40px "IBM Plex Sans Arabic"'),
  ]).catch(() => {});

  const W = 1.0, H = 0.633;
  const geo = new PlaneGeometry(W, H, 24, 1);
  const texW = small ? 560 : 860;
  const textures = o.labels.map((label, i) => {
    const cardLang: 'en' | 'ar' = i % 2 === 0 ? o.lang : o.lang === 'en' ? 'ar' : 'en';
    const t = new CanvasTexture(drawCard(i, cardLang, label, texW));
    t.colorSpace = NoColorSpace; t.minFilter = LinearFilter; t.generateMipmaps = false; t.anisotropy = 4;
    return t;
  });

  const N = small ? 20 : 26;
  const rand = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  const cards = Array.from({ length: N }, (_, i) => {
    const mat = new ShaderMaterial({
      vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, side: DoubleSide,
      uniforms: {
        uTex: { value: textures[i % textures.length] }, uTime: { value: 0 }, uVel: { value: 0 },
        uSize: { value: new Vector2(W, H) }, uBg: { value: new Vector3(0.957, 0.965, 0.976) }, uAlpha: { value: 1 }, uDim: { value: 1 },
      },
    });
    const m = new Mesh(geo, mat);
    m.frustumCulled = false;
    scene.add(m);
    return { m, delay: rand(i, 1), cur: pose(), a: pose(), b: pose() };
  });

  /* ---------- layout helpers ---------- */
  let hh = 1, hw = 1, portrait = false;
  function resize() {
    const w = o.canvas.clientWidth || innerWidth, h = o.canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    portrait = camera.aspect < 1;
    hh = Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    hw = hh * camera.aspect;
  }
  resize();
  new ResizeObserver(resize).observe(o.canvas);

  const side = () => (portrait ? new Vector3(0, -hh * 0.56, 0) : new Vector3((rtl ? -1 : 1) * hw * 0.42, -0.1, 0));
  const fit = () => (portrait ? Math.min(0.8, hw / 2.9) : 1);
  const eu = new Euler();
  const qFrom = (x: number, y: number, z: number, order: 'XYZ' | 'YXZ' = 'XYZ') => new Quaternion().setFromEuler(eu.set(x, y, z, order));

  /* ---------- formations ---------- */
  function formation(k: number, i: number, time: number, out: Pose) {
    const f = i / N;
    out.a = 1; out.dim = 1;
    switch (k) {
      case 0: { // ring (hero)
        const R = (portrait ? 2.2 : 3.4) * fit();
        const ang = f * Math.PI * 2 + spin;
        const tilt = 0.42 + mouse.y * 0.05;
        const local = new Vector3(Math.sin(ang) * R, 0, Math.cos(ang) * R);
        const qt = qFrom(tilt, 0, -0.05 + mouse.x * 0.04);
        out.p.copy(local.applyQuaternion(qt)).add(new Vector3(0, portrait ? -hh * 0.42 : -0.75, 0));
        out.q.copy(qt).multiply(qFrom(0, ang, 0));
        out.s = 1.05 * fit();
        out.dim = MathUtils.mapLinear(Math.cos(ang), -1, 1, 0.25, 1);
        // mouse repel (hero only)
        if (repel.active) {
          const sp = out.p.clone().project(camera);
          const dx = sp.x - repel.x, dy = (sp.y - repel.y) / camera.aspect;
          const d = Math.hypot(dx, dy);
          const push = Math.max(0, 0.35 - d) * 4.2;
          if (push > 0) { out.p.x += (dx / (d || 1)) * push; out.p.y += (dy / (d || 1)) * push; out.p.z += push * 1.4; }
        }
        break;
      }
      case 1: { // cloud
        const r1 = rand(i, 2), r2 = rand(i, 3), r3 = rand(i, 4);
        // keep the middle band clear for the statement text
        const sgn = r2 < 0.5 ? -1 : 1;
        out.p.set((r1 * 2 - 1) * hw * 0.92, sgn * (0.42 + rand(i, 15) * 0.5) * hh, -3.2 + r3 * 3.2);
        out.p.y += Math.sin(time * 0.4 + i) * 0.12;
        out.q.copy(qFrom((r2 - 0.5) * 1.2, (r1 - 0.5) * 1.6 + time * 0.05, (r3 - 0.5) * 0.8));
        out.s = (0.75 + r3 * 0.3) * (portrait ? 0.7 : 1);
        out.dim = 0.55 + r3 * 0.45;
        if (portrait) { out.a = 0.32; out.p.z -= 1.5; }
        break;
      }
      case 2: { // carousel
        const R = 2.15 * fit();
        const ang = f * Math.PI * 2 + time * 0.25 * (rtl ? -1 : 1);
        const qt = qFrom(0.16, 0, 0);
        out.p.set(Math.sin(ang) * R, 0, Math.cos(ang) * R).applyQuaternion(qt).add(side());
        out.q.copy(qt).multiply(qFrom(0, ang, 0));
        out.s = 0.82 * fit();
        out.dim = MathUtils.mapLinear(Math.cos(ang), -1, 1, 0.3, 1);
        break;
      }
      case 3: { // concentric rings, facing camera
        const inner = i < Math.round(N * 0.35);
        const n = inner ? Math.round(N * 0.35) : N - Math.round(N * 0.35);
        const j = inner ? i : i - Math.round(N * 0.35);
        const R = (inner ? 0.95 : 1.85) * fit();
        const ang = (j / n) * Math.PI * 2 + time * (inner ? -0.18 : 0.12);
        out.p.set(Math.cos(ang) * R, Math.sin(ang) * R, 0).add(side());
        out.q.copy(qFrom(0, 0, ang - Math.PI / 2));
        out.s = (inner ? 0.42 : 0.5) * fit();
        break;
      }
      case 4: { // tilted wall, drifting
        const cols = 6, rows = Math.ceil(N / cols);
        const c = i % cols, r = Math.floor(i / cols);
        const drift = ((time * 0.18) % 0.82);
        const local = new Vector3((c - (cols - 1) / 2) * 1.12, (r - (rows - 1) / 2) * 0.78 + drift, 0);
        const qt = qFrom(-0.62, (rtl ? 0.55 : -0.55), rtl ? -0.12 : 0.12);
        out.p.copy(local.multiplyScalar(0.86 * fit()).applyQuaternion(qt)).add(side()).add(new Vector3((rtl ? -1 : 1) * (portrait ? 0 : 0.7), 0, -1.4));
        out.q.copy(qt);
        out.s = 0.86 * fit();
        out.dim = 1;
        break;
      }
      case 5: { // field: small stack + scattered tiles
        const core = i < 6;
        if (core) {
          out.p.set((rand(i, 5) - 0.5) * 0.6, (rand(i, 6) - 0.5) * 0.4, i * 0.04).add(side());
          out.q.copy(qFrom(0, 0, (rand(i, 7) - 0.5) * 0.25));
          out.s = 0.62 * fit();
        } else {
          const ang = rand(i, 8) * Math.PI * 2, d = 1.2 + rand(i, 9) * 1.8;
          out.p.set(Math.cos(ang) * d * 1.25, Math.sin(ang) * d * 0.8, -0.5).multiplyScalar(fit()).add(side());
          out.p.y += Math.sin(time * 0.6 + i) * 0.05;
          out.q.copy(qFrom(0, 0, 0));
          out.s = 0.2 * fit();
          out.dim = 0.8;
        }
        break;
      }
      case 6: { // fan stack in the centre
        const k2 = f - 0.5;
        out.p.set(k2 * 0.5, -0.1 - Math.abs(k2) * 0.2, i * 0.01);
        out.q.copy(qFrom(0, 0, -k2 * 0.9));
        out.s = 0.9 * (portrait ? 0.8 : 1);
        break;
      }
      default: { // gone: fly up and fade
        formation(6, i, time, out);
        out.p.y += 4 + rand(i, 10) * 2;
        out.p.x += (rand(i, 11) - 0.5) * 6;
        out.q.multiply(qFrom(rand(i, 12) - 0.5, rand(i, 13) - 0.5, rand(i, 14) - 0.5));
        out.a = 0;
      }
    }
  }

  /* ---------- interaction ---------- */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const repel = { x: 0, y: 0, active: false };
  addEventListener('pointermove', (e) => {
    mouse.tx = (e.clientX / innerWidth - 0.5) * 2;
    mouse.ty = (e.clientY / innerHeight - 0.5) * 2;
    repel.x = (e.clientX / innerWidth) * 2 - 1;
    repel.y = -(e.clientY / innerHeight) * 2 + 1;
    repel.active = e.pointerType === 'mouse';
  }, { passive: true });
  addEventListener('pointerleave', () => (repel.active = false));

  let spin = 0, spinVel = 0, dragging = false, lastX = 0;
  const heroEl = document.querySelector<HTMLElement>('[data-hero]');
  heroEl?.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement).closest('a,button')) return;
    dragging = true; lastX = e.clientX;
  });
  addEventListener('pointermove', (e) => { if (dragging) { spinVel = (e.clientX - lastX) * 0.004; lastX = e.clientX; } });
  addEventListener('pointerup', () => (dragging = false));

  /* ---------- loop ---------- */
  let intro = 0, introTarget = 0, vel = 0, tCur = 0, time = 0, last = performance.now(), raf = 0, running = true;
  const tmpA = pose(), tmpB = pose();

  function frame() {
    raf = 0;
    if (!running || document.hidden) return;
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000); last = now; time += dt;

    const tTarget = o.getT();
    tCur += (tTarget - tCur) * 0.09;
    vel += (Math.max(-1.5, Math.min(1.5, o.getVelocity() * 0.04)) - vel) * 0.08;
    intro += (introTarget - intro) * 0.035;
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    if (!dragging) spinVel *= 0.94;
    spin += (0.12 + vel * 0.8) * dt * (rtl ? -1 : 1) + spinVel;

    const visible = tCur < 6.98;
    o.canvas.style.visibility = visible ? 'visible' : 'hidden';
    if (visible) {
      // The hero starts as a cloud and gathers into the ring (intro).
      const tEff = tCur < 1 ? Math.max(0, tCur) : tCur;
      const k = Math.min(6, Math.floor(tEff));
      const frac = tEff - k;
      cards.forEach((c, i) => {
        const fi = easeIO(clamp01((frac - c.delay * 0.3) / 0.7));
        formation(k, i, time, tmpA);
        formation(Math.min(7, k + 1), i, time, tmpB);
        if (k === 0 && intro < 0.999) {
          const ii = easeIO(clamp01((intro - c.delay * 0.35) / 0.65));
          const cloud = pose(); formation(1, i, time, cloud);
          tmpA.p.lerpVectors(cloud.p, tmpA.p, ii); tmpA.q.slerpQuaternions(cloud.q, tmpA.q, ii);
          tmpA.s = MathUtils.lerp(0.3, tmpA.s, ii); tmpA.a = ii; tmpA.dim = MathUtils.lerp(0.3, tmpA.dim, ii);
        }
        const cur = c.cur;
        cur.p.lerpVectors(tmpA.p, tmpB.p, fi);
        cur.p.z += Math.sin(Math.PI * fi) * 0.8; // swoop toward camera while morphing
        cur.q.slerpQuaternions(tmpA.q, tmpB.q, fi);
        cur.s = MathUtils.lerp(tmpA.s, tmpB.s, fi);
        cur.a = MathUtils.lerp(tmpA.a, tmpB.a, fi);
        cur.dim = MathUtils.lerp(tmpA.dim, tmpB.dim, fi);
        c.m.position.copy(cur.p);
        c.m.quaternion.copy(cur.q);
        c.m.scale.setScalar(cur.s);
        const u = c.m.material.uniforms;
        u.uTime.value = time; u.uVel.value = vel; u.uAlpha.value = cur.a; u.uDim.value = cur.dim;
        c.m.renderOrder = Math.round((cur.p.z + 10) * 100);
      });
      renderer.render(scene, camera);
    }
    raf = requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', () => { last = performance.now(); if (!document.hidden && !raf) frame(); });

  return {
    start() { introTarget = 1; if (!raf) frame(); },
    /** Index of the services formation currently shown (0..3), for the picker list. */
    get pickerIndex() { return Math.max(0, Math.min(3, Math.round(tCur - 2))); },
  };
}
