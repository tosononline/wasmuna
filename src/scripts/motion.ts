import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const html = document.documentElement;
const rtl = html.dir === 'rtl';
const reduced = html.classList.contains('no-motion');
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T & Element>(s) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];

/* ---------------- Shared state ---------------- */
export const motion = { velocity: 0, progress: 0, lenis: null as Lenis | null };

/* Bracketed phrases stay on one line unless they are wider than their column. Then, before the heading is
   split into animated lines, the .paren wrapper is removed so each word can sit on its own line. If that is
   only needed after a resize (heading already split), .paren-fit on the heading lets the phrase wrap. */
function fitParens() {
  document.querySelectorAll<HTMLElement>('.paren').forEach((p) => {
    const box = p.closest<HTMLElement>('[data-split]') ?? p.closest<HTMLElement>('h1, h2, h3, p, li');
    if (!box || box.classList.contains('paren-fit')) return;
    // A title can grow to fit an unbreakable phrase, so compare with the narrowest box up to the page column.
    let avail = Infinity;
    for (let a: HTMLElement | null = box; a && a !== document.body; a = a.parentElement) {
      const cs = getComputedStyle(a);
      avail = Math.min(avail, a.clientWidth - parseFloat(cs.paddingInlineStart) - parseFloat(cs.paddingInlineEnd));
      if (a.matches('.wrap, section, header, footer, dialog, [data-quote-panel]')) break;
    }
    if (p.getBoundingClientRect().width <= avail + 1) return;
    box.classList.add('paren-fit');
    if (!box.querySelector('.split-line')) p.replaceWith(...Array.from(p.childNodes));
  });
}
fitParens();
document.fonts.ready.then(fitParens);
addEventListener('resize', fitParens);
(window as any).__motion = motion;

/* ---------------- Language memory ---------------- */
$$<HTMLAnchorElement>('[data-lang-switch]').forEach((a) =>
  a.addEventListener('click', () => { try { localStorage.setItem('wasmuna-lang', a.dataset.langSwitch!); } catch {} }),
);

/* ---------------- Analytics events ---------------- */
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest('a');
  if (!a) return;
  const g = (window as any).gtag;
  if (typeof g !== 'function') return;
  const p = { page_path: location.pathname, language: html.lang };
  const h = a.getAttribute('href') || '';
  if (h.startsWith('mailto:')) g('event', 'email_click', p);
  else if (h.startsWith('tel:')) g('event', 'phone_click', p);
  else if (h.includes('wa.me')) g('event', 'whatsapp_click', p);
});

/* ---------------- Mobile menu ---------------- */
const menu = $('[data-menu]');
const openBtn = $<HTMLButtonElement>('[data-menu-open]');
function setMenu(open: boolean) {
  if (!menu || !openBtn) return;
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', String(!open));
  openBtn.setAttribute('aria-expanded', String(open));
  if (open) {
    motion.lenis?.stop();
    if (!reduced) gsap.fromTo($$('ul a', menu), { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: 'expo.out', delay: 0.15 });
    $<HTMLButtonElement>('[data-menu-close]', menu)?.focus();
  } else {
    motion.lenis?.start();
    openBtn.focus();
  }
}
openBtn?.addEventListener('click', () => setMenu(true));
$('[data-menu-close]')?.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu?.classList.contains('open')) setMenu(false); });

/* ---------------- Footer reveal ---------------- */
const footer = $('[data-footer]');
const spacer = $('[data-footer-spacer]');
function sizeFooter() {
  if (!footer || !spacer) return;
  const fixed = getComputedStyle(footer).position === 'fixed';
  spacer.style.setProperty('--footer-h', fixed ? `${footer.offsetHeight}px` : '0px');
  // Footer must be hidden behind main while scrolling up top (prevents peeking on short pages).
}
sizeFooter();
new ResizeObserver(sizeFooter).observe(footer ?? document.body);

$('[data-to-top]')?.addEventListener('click', (e) => {
  e.preventDefault();
  if (motion.lenis) motion.lenis.scrollTo(0, { duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
});

/* ---------------- Header hide / show ---------------- */
const header = $('[data-header]');
function onScrollHeader(y: number) {
  if (!header) return;
  // The header stays fixed on screen; it only gets a background once the page scrolls.
  header.classList.toggle('scrolled', y > 24);
}

/* ---------------- Reduced motion: minimal path ---------------- */
if (reduced) {
  addEventListener('scroll', () => onScrollHeader(scrollY), { passive: true });
  html.classList.add('motion-ready');
  document.dispatchEvent(new CustomEvent('motion:ready'));
} else {
  init();
}

function init() {
  /* Smooth scroll */
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
  motion.lenis = lenis;
  lenis.on('scroll', (l: Lenis) => {
    ScrollTrigger.update();
    motion.velocity = l.velocity;
    onScrollHeader(l.scroll);
  });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // In-page anchors through Lenis
  $$<HTMLAnchorElement>('a[href^="#"]:not([data-to-top])').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!.slice(1);
      const el = id && document.getElementById(id);
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -90, duration: 1.2 }); }
    }),
  );

  const run = () => {
    reveals();
    statement();
    hscroll();
    process();
    warps();
    skews();
    toc();
    counters();
    magnetic();
    html.classList.add('motion-ready');
    ScrollTrigger.refresh();
    document.dispatchEvent(new CustomEvent('motion:ready'));
  };

  const loader = $('[data-loader]');
  document.fonts.ready.then(() => {
    if (loader && !loader.hidden) playLoader(loader, run);
    else run();
  });
}

/* ---------------- Loader ---------------- */
function playLoader(loader: HTMLElement, done: () => void) {
  motion.lenis?.stop();
  const count = $('[data-loader-count]', loader)!;
  const bar = $('[data-loader-bar]', loader)!;
  const mark = $$('path', loader);
  const o = { v: 0 };
  const tl = gsap.timeline();
  tl.from(mark, { yPercent: 60, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'expo.out' }, 0)
    .to(o, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { count.textContent = String(Math.round(o.v)); } }, 0)
    .to(bar, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, 0)
    .add(() => { done(); document.dispatchEvent(new CustomEvent('loader:out')); })
    .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' })
    .add(() => {
      loader.hidden = true;
      html.classList.remove('is-loading');
      motion.lenis?.start();
      try { sessionStorage.setItem('wasmuna-loaded', '1'); } catch {}
    });
}

/* ---------------- Text + block reveals ---------------- */
function reveals() {
  fitParens();
  $$('[data-split]').forEach((el) => {
    const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, {
        yPercent: 110, duration: 1.15, stagger: 0.09, ease: 'expo.out', delay: Number(el.dataset.delay || 0),
        scrollTrigger: el.hasAttribute('data-now') ? undefined : { trigger: el, start: 'top 88%', once: true },
      }),
    });
    gsap.set(el, { opacity: 1 });
    void split;
  });
  ScrollTrigger.batch('[data-fade]', {
    start: 'top 92%',
    once: true,
    onEnter: (els) => gsap.fromTo(els, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: 'expo.out', overwrite: true }),
  });
}

/* ---------------- Statement: words light up with scroll ---------------- */
function statement() {
  $$('[data-words]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words', wordsClass: 'w' });
    gsap.to(split.words, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 },
    });
  });
}

/* ---------------- Horizontal pinned gallery ---------------- */
function hscroll() {
  const mm = gsap.matchMedia();
  $$('[data-hscroll]').forEach((sec) => {
    const track = $('[data-hscroll-track]', sec)!;
    const bar = $('[data-hscroll-bar]', sec);
    mm.add('(min-width: 761px)', () => {
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      gsap.to(track, {
        x: () => (rtl ? dist() : -dist()),
        ease: 'none',
        scrollTrigger: {
          // Pin when the section's bottom reaches the screen bottom (or centred if it is shorter than the screen),
          // so the cards are never cut by the bottom edge.
          trigger: sec,
          start: () => (sec.offsetHeight > innerHeight ? 'bottom bottom' : 'center center'),
          end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true,
          onUpdate: (st) => { if (bar) bar.style.transform = `scaleX(${st.progress})`; },
        },
      });
      // Cards bend slightly with scroll speed
      const cards = $$('.hs-card', track);
      const tick = () => {
        const v = gsap.utils.clamp(-14, 14, motion.velocity * 0.35);
        cards.forEach((c) => (c.style.transform = `skewX(${rtl ? v : -v}deg)`));
      };
      gsap.ticker.add(tick);
      return () => { gsap.ticker.remove(tick); cards.forEach((c) => (c.style.transform = '')); };
    });
  });
}

/* ---------------- Pinned process steps ---------------- */
function process() {
  $$('[data-process]').forEach((sec) => {
    const steps = $$('.proc-step', sec);
    const big = $('[data-proc-num]', sec);
    steps.forEach((s, i) => {
      ScrollTrigger.create({
        trigger: s, start: 'top 60%', end: 'bottom 60%',
        onToggle: (st) => {
          if (st.isActive) {
            steps.forEach((x) => x.classList.toggle('on', x === s));
            if (big) gsap.fromTo(big, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'expo.out', onStart: () => { big.textContent = String(i + 1).padStart(2, '0'); } });
          }
        },
      });
    });
    steps[0]?.classList.add('on');
  });
}

/* ---------------- Warp edges (SVG path reacting to scroll speed) ---------------- */
function warps() {
  const paths = $$<SVGPathElement>('[data-warp] path');
  if (!paths.length) return;
  let cur = 0;
  gsap.ticker.add(() => {
    const target = gsap.utils.clamp(-90, 90, motion.velocity * 3);
    cur += (target - cur) * 0.12;
    const d = `M0,120 L0,${120 - Math.max(0, cur * 0.15)} Q720,${120 - 60 - cur} 1440,${120 - Math.max(0, cur * 0.15)} L1440,120 Z`;
    paths.forEach((p) => p.setAttribute('d', d));
  });
}

/* ---------------- Rows skew on scroll velocity ---------------- */
function skews() {
  const els = $$('[data-skew]');
  if (!els.length) return;
  const set = els.map((el) => gsap.quickTo(el, 'skewY', { duration: 0.5, ease: 'power3.out' }));
  gsap.ticker.add(() => {
    const v = gsap.utils.clamp(-4, 4, motion.velocity * 0.12);
    set.forEach((q) => q(v));
  });
}

/* ---------------- Table of contents highlight ---------------- */
function toc() {
  const links = $$<HTMLAnchorElement>('[data-toc] a');
  links.forEach((a) => {
    const sec = document.getElementById(a.hash.slice(1));
    if (!sec) return;
    ScrollTrigger.create({
      trigger: sec, start: 'top 40%', end: 'bottom 40%',
      onToggle: (st) => st.isActive && links.forEach((l) => l.classList.toggle('on', l === a)),
    });
  });
}

/* ---------------- Counters ---------------- */
function counters() {
  $$('[data-count]').forEach((el) => {
    const to = Number(el.dataset.count);
    const from = Number(el.dataset.from ?? 0);
    const o = { v: from };
    el.textContent = String(from);
    gsap.to(o, {
      v: to, duration: 1.8, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      onUpdate: () => { el.textContent = String(Math.round(o.v)); },
    });
  });
}

/* ---------------- Magnetic buttons ---------------- */
function magnetic() {
  if (!matchMedia('(hover: hover)').matches) return;
  $$('[data-magnetic]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.25);
      y((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener('pointerleave', () => { x(0); y(0); });
  });
}
