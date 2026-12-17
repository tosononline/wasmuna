import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, PlaneGeometry, ShaderMaterial,
  CanvasTexture, DoubleSide, SRGBColorSpace, NoColorSpace, LinearFilter, Vector2, Vector3,
} from 'three';
import { drawCard } from './card-art';

interface Opts { canvas: HTMLCanvasElement; labels: string[]; lang: 'en' | 'ar'; getVelocity: () => number }

const vert = /* glsl */ `
uniform float uR;
uniform float uAngle;
uniform float uTime;
uniform float uVel;
uniform float uIntro;
varying vec2 vUv;
varying float vDepth;
void main() {
  vUv = uv;
  vec3 p = position;
  float a = uAngle + p.x / uR;
  // paper-like wave driven by scroll speed + a gentle idle breathing
  float wave = sin(a * 3.0 + uTime * 1.6) * (0.02 + abs(uVel) * 0.22);
  wave += sin(p.x * 2.2 + uTime * 2.0) * abs(uVel) * 0.12;
  float r = uR * mix(0.55, 1.0, uIntro);
  vec3 w = vec3(sin(a) * r, p.y + wave, cos(a) * r);
  vec4 world = modelMatrix * vec4(w, 1.0);
  vDepth = world.z;
  gl_Position = projectionMatrix * viewMatrix * world;
}`;

const frag = /* glsl */ `
uniform sampler2D uTex;
uniform float uVel;
uniform float uR;
uniform vec2 uSize;
uniform vec3 uBg;
uniform float uIntro;
varying vec2 vUv;
varying float vDepth;
float rbox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main() {
  vec2 uv = vUv;
  if (!gl_FrontFacing) uv.x = 1.0 - uv.x;
  float s = clamp(uVel, -1.0, 1.0) * 0.012;
  vec4 c;
  c.r = texture2D(uTex, uv + vec2(s, 0.0)).r;
  c.g = texture2D(uTex, uv).g;
  c.b = texture2D(uTex, uv - vec2(s, 0.0)).b;
  c.a = 1.0;
  // rounded corners
  vec2 px = (vUv - 0.5) * uSize;
  float d = rbox(px, uSize * 0.5, 0.06);
  float edge = 1.0 - smoothstep(-0.004, 0.004, d);
  float near = smoothstep(-uR, uR * 0.9, vDepth);
  vec3 col = mix(uBg, c.rgb, mix(0.18, 1.0, near));
  if (!gl_FrontFacing) col = mix(uBg, c.rgb, 0.12);
  float alpha = edge * mix(0.55, 1.0, near) * uIntro;
  gl_FragColor = vec4(col, alpha);
}`;

export async function initHeroGL(o: Opts) {
  const { canvas, labels, lang } = o;
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  const small = innerWidth < 760;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 100);
  const ring = new Group();
  scene.add(ring);

  const N = labels.length;
  const R = 2.6;
  const W = 1.42, H = 0.9;
  const geo = new PlaneGeometry(W, H, 40, 1);

  await Promise.all([
    document.fonts.load('700 40px "Inter Variable"'),
    document.fonts.load('700 40px "IBM Plex Sans Arabic"'),
  ]).catch(() => {});

  const texW = small ? 640 : 960;
  const meshes: Mesh<PlaneGeometry, ShaderMaterial>[] = [];
  labels.forEach((label, i) => {
    const cardLang: 'en' | 'ar' = i % 2 === 0 ? lang : lang === 'en' ? 'ar' : 'en';
    const tex = new CanvasTexture(drawCard(i, cardLang, label, texW));
    tex.colorSpace = NoColorSpace;
    tex.minFilter = LinearFilter;
    tex.generateMipmaps = false;
    tex.anisotropy = 4;
    const mat = new ShaderMaterial({
      vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, side: DoubleSide,
      uniforms: {
        uTex: { value: tex }, uR: { value: R }, uAngle: { value: (i / N) * Math.PI * 2 }, uTime: { value: 0 },
        uVel: { value: 0 }, uSize: { value: new Vector2(W, H) }, uBg: { value: new Vector3(0.957, 0.965, 0.976) }, uIntro: { value: 0 },
      },
    });
    const m = new Mesh(geo, mat);
    m.frustumCulled = false;
    ring.add(m);
    meshes.push(m);
  });

  /* ---- sizing ---- */
  let baseY = -0.62;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const half = Math.tan((camera.fov * Math.PI) / 360);
    const portrait = camera.aspect < 1;
    const needW = (portrait ? R * 1.02 : R + W * 0.6) / (half * camera.aspect);
    const needH = (R * 0.75) / half;
    const z = Math.max(8.6, needW, needH);
    camera.position.set(0, 0, z);
    // Portrait: ring sits in the lower part of the screen, under the text.
    baseY = portrait ? -half * z * 0.56 : -0.62;
    camera.updateProjectionMatrix();
  }
  resize();
  new ResizeObserver(resize).observe(canvas);

  /* ---- interaction ---- */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', (e) => {
    mouse.tx = (e.clientX / innerWidth - 0.5) * 2;
    mouse.ty = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });

  let spin = 0, spinVel = 0, dragging = false, lastX = 0;
  const dirSign = document.documentElement.dir === 'rtl' ? -1 : 1;
  canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX; lastX = e.clientX;
    spinVel = dx * 0.004;
  });
  const end = () => { dragging = false; canvas.style.cursor = 'grab'; };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  canvas.style.cursor = 'grab';
  canvas.style.touchAction = 'pan-y';

  /* ---- state ---- */
  let intro = 0, introTarget = 0, progress = 0, visible = true, raf = 0, last = performance.now(), t = 0, vel = 0;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop(); });
  io.observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf) loop(); });

  function loop() {
    raf = 0;
    if (!visible || document.hidden) return;
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;

    const v = o.getVelocity();
    vel += (Math.max(-1.5, Math.min(1.5, v * 0.04)) - vel) * 0.08;
    intro += (introTarget - intro) * 0.045;

    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    if (!dragging) spinVel *= 0.94;
    spin += (0.12 * dirSign + vel * 0.9 * dirSign) * dt + spinVel + (1 - intro) * 0.04 * dirSign;

    const rect = canvas.getBoundingClientRect();
    progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)));

    ring.rotation.y = spin;
    ring.rotation.x = 0.4 + mouse.y * 0.06 + progress * 0.2;
    ring.rotation.z = -0.06 + mouse.x * 0.05;
    ring.position.y = baseY + progress * 1.6;
    const sc = 1 + progress * 0.35;
    ring.scale.set(sc, sc, sc);

    // depth ordering: far cards first
    meshes.forEach((m) => {
      const u = m.material.uniforms;
      u.uTime.value = t;
      u.uVel.value = vel;
      u.uIntro.value = intro * (1 - progress * 0.85);
      m.renderOrder = Math.round(Math.cos(u.uAngle.value + spin) * 1000);
    });
    renderer.render(scene, camera);
    raf = requestAnimationFrame(loop);
  }

  return {
    start() { introTarget = 1; if (!raf) loop(); },
  };
}
