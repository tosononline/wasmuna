import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, MeshPhysicalMaterial, PlaneGeometry, ShaderMaterial, CanvasTexture,
  NoColorSpace, SRGBColorSpace, LinearFilter, PMREMGenerator, ACESFilmicToneMapping, Group, Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { drawPhoneScreen } from './card-art';

export async function initPhoneGL(canvas: HTMLCanvasElement, lang: 'en' | 'ar') {
  let renderer: WebGLRenderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  const rtl = document.documentElement.dir === 'rtl';
  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.set(0, 0, 5.2);

  await Promise.all([document.fonts.load('700 40px "Inter Variable"'), document.fonts.load('700 40px "IBM Plex Sans Arabic"')]).catch(() => {});
  const other: 'en' | 'ar' = lang === 'en' ? 'ar' : 'en';
  const mk = (l: 'en' | 'ar') => {
    const t = new CanvasTexture(drawPhoneScreen(l, 640));
    t.colorSpace = NoColorSpace; t.minFilter = LinearFilter; t.generateMipmaps = false; t.anisotropy = 8;
    return t;
  };

  const phone = new Group();
  const body = new Mesh(
    new RoundedBoxGeometry(0.8, 1.66, 0.09, 8, 0.12),
    new MeshPhysicalMaterial({ color: 0xd9dee5, metalness: 1, roughness: 0.26, clearcoat: 1, clearcoatRoughness: 0.2 }),
  );
  const glass = new Mesh(new RoundedBoxGeometry(0.77, 1.63, 0.002, 4, 0.11), new MeshPhysicalMaterial({ color: 0x050608, roughness: 0.1, metalness: 0 }));
  glass.position.z = 0.046;
  const screenMat = new ShaderMaterial({
    transparent: true, toneMapped: false,
    uniforms: { uA: { value: mk(lang) }, uB: { value: mk(other) }, uMix: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      uniform sampler2D uA; uniform sampler2D uB; uniform float uMix; varying vec2 vUv;
      void main(){
        // wipe from one language to the other with a soft edge
        float edge = smoothstep(uMix - 0.08, uMix + 0.08, 1.0 - vUv.y);
        vec4 a = texture2D(uA, vUv), b = texture2D(uB, vUv);
        vec4 c = mix(b, a, edge);
        gl_FragColor = c;
      }`,
  });
  const screen = new Mesh(new PlaneGeometry(0.73, 0.73 * 2.16), screenMat);
  screen.position.z = 0.048;
  // side buttons
  const btnMat = body.material;
  [[0.42, 0.33, 0.16], [0.42, 0.1, 0.16], [-0.42, 0.25, 0.22]].forEach(([x, y, h]) => {
    const b = new Mesh(new RoundedBoxGeometry(0.02, h, 0.03, 2, 0.008), btnMat);
    b.position.set(x * (0.8 / 0.84), y, 0);
    phone.add(b);
  });
  phone.add(body, glass, screen);
  scene.add(phone);

  let portrait = false;
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    portrait = camera.aspect < 1;
    camera.position.z = portrait ? 6.4 : 5.2;
    camera.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(canvas);

  const mouse = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => { mouse.x = (e.clientX / innerWidth - 0.5) * 2; mouse.y = (e.clientY / innerHeight - 0.5) * 2; }, { passive: true });

  const state = { progress: 0 };
  const cur = { ry: -Math.PI / 2, rx: 0, x: 0, s: 0.8 };
  let visible = false, raf = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop(); }).observe(canvas);
  function loop() {
    raf = 0;
    if (!visible) return;
    const p = state.progress;
    const enter = Math.min(1, p / 0.38);
    const e = 1 - Math.pow(1 - enter, 3);
    const sideX = portrait ? 0 : (rtl ? -1 : 1) * 1.05;
    const tRy = (-Math.PI / 2) * (1 - e) + (p > 0.62 ? (rtl ? 0.32 : -0.32) * Math.min(1, (p - 0.62) / 0.3) : 0) + mouse.x * 0.12;
    const tRx = 0.08 * (1 - e) + mouse.y * 0.08;
    const tX = sideX * e;
    const tS = 0.82 + 0.18 * e;
    cur.ry += (tRy - cur.ry) * 0.12; cur.rx += (tRx - cur.rx) * 0.12; cur.x += (tX - cur.x) * 0.12; cur.s += (tS - cur.s) * 0.12;
    phone.rotation.set(cur.rx, cur.ry, 0);
    phone.position.copy(new Vector3(cur.x, portrait ? -0.55 : -0.05, 0));
    phone.scale.setScalar(cur.s);
    const mixT = Math.min(1, Math.max(0, (p - 0.42) / 0.18));
    screenMat.uniforms.uMix.value += (mixT * 1.2 - screenMat.uniforms.uMix.value) * 0.15;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(loop);
  }
  return state;
}
