// Small, reusable effects: parenthesis marquee, rolling digits, edge scroll ruler, scroll-to-open.

const rtl = () => document.documentElement.dir === 'rtl';

/* ---------------- Marquee inside the parentheses ----------------
   Turns <span class="paren">(<em>word</em>)</span> into a looping marquee clipped between the brackets.
   The word stays in the DOM exactly once (copies are CSS pseudo-content), so SEO and screen readers read it normally. */
export function parenMarquee(root: Element) {
  root.querySelectorAll<HTMLElement>('.paren em').forEach((em) => {
    if (em.dataset.pmq) return;
    const word = em.textContent || '';
    const w = em.getBoundingClientRect().width;
    if (!w) return;
    em.dataset.pmq = '1';
    em.classList.add('pmq');
    em.style.width = `${Math.ceil(w)}px`;
    em.textContent = '';
    const track = document.createElement('span');
    track.className = 'pmq-t';
    track.dataset.w = word;
    track.textContent = word;
    em.append(track);
    // speed: ~ 90px per second regardless of word length
    const dur = Math.max(2.2, (w * 2) / 90);
    track.style.animationDuration = `${dur}s`;
  });
}

/* ---------------- Rolling digits ---------------- */
export function roll(el: HTMLElement, digits?: number) {
  el.classList.add('roll');
  el.setAttribute('aria-hidden', 'true');
  let strips: HTMLElement[] = [];
  function build(n: number) {
    el.textContent = '';
    strips = Array.from({ length: n }, () => {
      const d = document.createElement('span');
      d.className = 'roll-d';
      const s = document.createElement('span');
      s.className = 'roll-s';
      s.innerHTML = Array.from({ length: 10 }, (_, k) => `<span>${k}</span>`).join('');
      d.append(s);
      el.append(d);
      return s;
    });
  }
  return {
    set(value: number | string) {
      const str = String(value).padStart(digits ?? 1, '0');
      if (strips.length !== str.length) build(str.length);
      [...str].forEach((ch, i) => (strips[i].style.transform = `translateY(${-Number(ch)}em)`));
    },
  };
}

/* ---------------- Edge scroll ruler ---------------- */
export function ruler() {
  if (!matchMedia('(pointer: fine)').matches) return;
  const wrap = document.createElement('div');
  wrap.className = 'ruler';
  wrap.setAttribute('aria-hidden', 'true');
  const cv = document.createElement('canvas');
  wrap.append(cv);
  document.body.append(wrap);
  const ctx = cv.getContext('2d')!;
  let mouseY = -1, near = false, dirty = true, lastY = -1;
  addEventListener('pointermove', (e) => {
    const edge = rtl() ? e.clientX : innerWidth - e.clientX;
    near = edge < 140;
    mouseY = e.clientY;
    dirty = true;
  }, { passive: true });
  function size() {
    const dpr = Math.min(devicePixelRatio, 2);
    cv.width = 34 * dpr; cv.height = innerHeight * dpr;
    cv.style.width = '34px'; cv.style.height = `${innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dirty = true;
  }
  size();
  addEventListener('resize', size);
  const STEP = 9;
  let focusY = innerHeight / 2;
  function draw() {
    const y = scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const progY = 24 + (innerHeight - 48) * (y / max);
    const target = near ? mouseY : progY;
    const moving = Math.abs(target - focusY) > 0.3;
    if (!dirty && y === lastY && !moving) return requestAnimationFrame(draw);
    focusY += (target - focusY) * 0.18;
    lastY = y; dirty = false;
    ctx.clearRect(0, 0, 34, innerHeight);
    const off = -((y * 0.35) % STEP);
    for (let ty = off; ty < innerHeight; ty += STEP) {
      const d = Math.abs(ty - focusY);
      const g = Math.exp(-(d * d) / (2 * 26 * 26));
      const len = 6 + g * 16;
      ctx.globalAlpha = 0.22 + g * 0.7;
      ctx.fillStyle = '#0A1F3A';
      const x = rtl() ? 6 : 34 - 6 - len;
      ctx.fillRect(x, Math.round(ty), len, 1);
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* ---------------- Keep scrolling to open the quote form ---------------- */
export function scrollToOpen(getLenisStop: () => void) {
  const zone = document.querySelector<HTMLElement>('[data-open-zone]');
  const layer = document.querySelector<HTMLElement>('[data-open-layer]');
  if (!zone || !layer) return;
  const bar = layer.querySelector<HTMLElement>('[data-open-bar]')!;
  const label = layer.querySelector<HTMLElement>('[data-open-label]')!;
  const preview = layer.querySelector<HTMLElement>('[data-open-preview]')!;
  const hint = label.dataset.hint!, opening = label.dataset.opening!;
  let fired = false, intent = 0;
  // Only a real user scroll may open the form (not a restored scroll position or a programmatic scroll).
  for (const ev of ['wheel', 'touchmove', 'keydown'] as const) addEventListener(ev, () => (intent = performance.now()), { passive: true });
  function update() {
    const r = zone!.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight - r.top) / r.height));
    layer!.style.visibility = p > 0.001 ? 'visible' : 'hidden';
    layer!.style.opacity = String(Math.min(1, p * 2.2));
    preview.style.filter = `blur(${(1 - p) * 22}px)`;
    preview.style.transform = `scale(${0.92 + p * 0.08})`;
    bar.style.transform = `scaleX(${p})`;
    label.textContent = p > 0.55 ? opening : hint;
    if (p > 0.985 && !fired && performance.now() - intent < 900) {
      fired = true;
      getLenisStop();
      setTimeout(() => location.assign(zone!.dataset.href!), 350);
    }
    requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
  addEventListener('pageshow', (e) => {
    fired = false;
    if (e.persisted) window.scrollTo(0, Math.max(0, zone.offsetTop - innerHeight * 1.2));
  });
}
