import { WebGLRenderer, Scene, OrthographicCamera, Mesh, PlaneGeometry, ShaderMaterial, CanvasTexture, NoColorSpace, LinearFilter, Vector2 } from 'three';
import { drawCollage } from './card-art';

const frag = /* glsl */ `
uniform sampler2D uTex; uniform vec2 uRes; uniform float uTexAspect; uniform float uZoom;
uniform float uModeA; uniform float uModeB; uniform float uMix; uniform float uAmt; uniform float uTime; uniform float uVel;
varying vec2 vUv;
vec3 tex(vec2 uv) { return texture2D(uTex, clamp(uv, 0.001, 0.999)).rgb; }
vec3 effect(float mode, vec2 uv) {
  vec2 d = uv - 0.5;
  if (mode < 0.5) return tex(uv);
  if (mode < 1.5) {               // FLARE: horizontal light smear + warm streak
    vec3 acc = vec3(0.0); float wsum = 0.0;
    for (int i = 0; i < 12; i++) {
      float fi = float(i) / 11.0; float w = 1.0 - fi * 0.8;
      acc += tex(uv + vec2(fi * 0.06 * uAmt, 0.0)) * w; wsum += w;
    }
    vec3 c = acc / wsum;
    float band = pow(max(0.0, 1.0 - abs(d.y - 0.12 * sin(uTime * 0.7)) * 3.2), 6.0);
    c += vec3(1.0, 0.55, 0.28) * band * 0.45 * uAmt;
    c.r = mix(c.r, tex(uv + vec2(0.006 * uAmt, 0.0)).r, 0.6);
    return c;
  }
  if (mode < 2.5) {               // PRISM: radial dispersion with rainbow ghosts
    vec3 c = vec3(0.0);
    for (int i = 0; i < 6; i++) {
      float fi = float(i) / 5.0;
      vec2 o = d * (0.008 + fi * 0.03) * uAmt;
      vec3 hue = clamp(abs(mod(fi * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
      c += vec3(tex(uv + o).r, tex(uv).g, tex(uv - o).b) * mix(vec3(1.0), hue, 0.55);
    }
    return c / 4.2;
  }
  // BEND: fisheye lens (centre magnified, edges compressed) with chromatic edge
  float r2 = dot(d, d);
  float f = mix(1.0, 0.5 + r2 * 1.6, clamp(uAmt * 0.6, 0.0, 1.2));
  vec2 uv2 = 0.5 + d * f;
  float ca = r2 * 0.05 * uAmt;
  return vec3(tex(uv2 + d * ca).r, tex(uv2).g, tex(uv2 - d * ca).b);
}
float rbox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main() {
  vec2 sp = gl_FragCoord.xy / uRes;          // 0..1 screen
  float aspect = uRes.x / uRes.y;
  // framed card -> full bleed
  vec2 half_ = mix(vec2(0.30, 0.34), vec2(0.5), uZoom);
  vec2 p = (sp - 0.5) * vec2(aspect, 1.0);
  vec2 hb = half_ * vec2(aspect, 1.0);
  float rad = mix(0.04, 0.0, uZoom);
  float inside = 1.0 - smoothstep(-0.002, 0.002, rbox(p, hb, rad));
  if (inside <= 0.0) discard;
  vec2 local = (sp - 0.5) / (2.0 * half_) + 0.5;
  // cover-fit the collage
  float fa = (2.0 * half_.x * uRes.x) / (2.0 * half_.y * uRes.y);
  vec2 uv = local;
  if (fa > uTexAspect) uv.y = (uv.y - 0.5) * (uTexAspect / fa) + 0.5; else uv.x = (uv.x - 0.5) * (fa / uTexAspect) + 0.5;
  uv = (uv - 0.5) * mix(0.82, 1.0, uZoom) + 0.5;
  uv.y += uVel * 0.002;
  vec3 c = mix(effect(uModeA, uv), effect(uModeB, uv), uMix);
  gl_FragColor = vec4(c, inside);
}`;

export function initDistortGL(canvas: HTMLCanvasElement, lang: 'en' | 'ar', labels: string[]) {
  let renderer: WebGLRenderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true }); } catch { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const collage = drawCollage(lang, labels, innerWidth < 760 ? 1400 : 2048);
  const tex = new CanvasTexture(collage);
  tex.colorSpace = NoColorSpace; tex.minFilter = LinearFilter; tex.generateMipmaps = false;
  const mat = new ShaderMaterial({
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: frag, transparent: true,
    uniforms: {
      uTex: { value: tex }, uRes: { value: new Vector2(1, 1) }, uTexAspect: { value: collage.width / collage.height },
      uZoom: { value: 0 }, uModeA: { value: 0 }, uModeB: { value: 0 }, uMix: { value: 0 }, uAmt: { value: 1 },
      uTime: { value: 0 }, uVel: { value: 0 },
    },
  });
  const scene = new Scene();
  scene.add(new Mesh(new PlaneGeometry(2, 2), mat));
  const cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    const pr = renderer.getPixelRatio();
    mat.uniforms.uRes.value.set(w * pr, h * pr);
  };
  resize();
  new ResizeObserver(resize).observe(canvas);
  let visible = false, raf = 0;
  const t0 = performance.now();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop(); }).observe(canvas);
  function loop() {
    raf = 0;
    if (!visible) return;
    mat.uniforms.uTime.value = (performance.now() - t0) / 1000;
    renderer.render(scene, cam);
    raf = requestAnimationFrame(loop);
  }
  return mat.uniforms;
}
