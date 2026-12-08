// Draws an illustrative bilingual company-website mockup onto a canvas (used as a WebGL texture).
// Purely generic: "your company" placeholders, no real client names.

const HEAD: Record<'en' | 'ar', string[]> = {
  en: [
    'Engineering that delivers.', 'Care, close to home.', 'Moving goods, on time.', 'Clear advice. Strong defence.',
    'Find your next address.', 'Decisions, backed by data.', 'Quality supply, worldwide.', 'Learning that lasts.',
    'Built right, the first time.', 'Stay a little longer.',
  ],
  ar: [
    'هندسة تُنجز في الموعد.', 'رعاية قريبة منك.', 'نوصل شحنتك في وقتها.', 'استشارة واضحة. دفاع قوي.',
    'عنوانك القادم يبدأ هنا.', 'قرارات مبنية على البيانات.', 'توريد بجودة عالمية.', 'تعليم يبقى أثره.',
    'نبني بإتقان من أول مرة.', 'إقامة تستحق أن تطول.',
  ],
};
const NAV = { en: ['Services', 'Projects', 'About', 'Contact'], ar: ['الخدمات', 'المشاريع', 'من نحن', 'تواصل'] };
const BRAND = { en: 'yourcompany', ar: 'شركتك' };
const CTA = { en: 'Request a quote', ar: 'اطلب عرض سعر' };

const THEMES = [
  { bg: '#FFFFFF', ink: '#0A1F3A', muted: '#8A94A3', acc: '#00C1D2', img: ['#0A1F3A', '#00C1D2'] },
  { bg: '#0A1F3A', ink: '#FAFBFD', muted: '#7F8CA0', acc: '#00C1D2', img: ['#00C1D2', '#E6F4F6'] },
  { bg: '#E6F4F6', ink: '#0A1F3A', muted: '#6C7A86', acc: '#0A1F3A', img: ['#00C1D2', '#0A1F3A'] },
  { bg: '#FFFFFF', ink: '#0A1F3A', muted: '#8A94A3', acc: '#825BFA', img: ['#825BFA', '#E9E2FF'] },
  { bg: '#F7F9FC', ink: '#0A1F3A', muted: '#8A94A3', acc: '#17A35F', img: ['#0A1F3A', '#17A35F'] },
];

function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}

function wrap(c: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}

export function drawCard(i: number, lang: 'en' | 'ar', label: string, W = 960): HTMLCanvasElement {
  const H = Math.round(W * (0.9 / 1.42));
  const k = W / 960;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!;
  const th = THEMES[i % THEMES.length];
  const rtl = lang === 'ar';
  const font = rtl ? '"IBM Plex Sans Arabic"' : '"Inter Variable"';
  c.direction = rtl ? 'rtl' : 'ltr';
  // Mirror x for RTL layouts
  const X = (x: number, w = 0) => (rtl ? W - x - w : x);
  const align = (a: 'start' | 'end') => (c.textAlign = a === 'start' ? (rtl ? 'right' : 'left') : rtl ? 'left' : 'right');

  // page
  c.fillStyle = th.bg; c.fillRect(0, 0, W, H);

  // browser bar (always LTR)
  c.fillStyle = th.bg === '#0A1F3A' ? '#13294A' : '#EEF2F6';
  c.fillRect(0, 0, W, 44 * k);
  ['#FF6058', '#FFBD2E', '#28C840'].forEach((col, j) => { c.fillStyle = col; c.beginPath(); c.arc((22 + j * 20) * k, 22 * k, 6 * k, 0, 7); c.fill(); });
  c.fillStyle = th.bg === '#0A1F3A' ? '#0A1F3A' : '#FFFFFF';
  rr(c, W / 2 - 150 * k, 11 * k, 300 * k, 22 * k, 6 * k); c.fill();
  c.fillStyle = th.muted; c.font = `500 ${13 * k}px "Inter Variable"`; c.textAlign = 'center'; c.direction = 'ltr';
  c.fillText(`yourcompany.com${rtl ? '/ar' : ''}`, W / 2, 27 * k);
  c.direction = rtl ? 'rtl' : 'ltr';

  const pad = 48 * k;
  // nav
  const ny = 92 * k;
  c.fillStyle = th.acc; rr(c, X(pad, 26 * k), ny - 19 * k, 26 * k, 26 * k, 7 * k); c.fill();
  c.fillStyle = th.ink; c.font = `700 ${22 * k}px ${font}`; align('start');
  c.fillText(BRAND[lang], X(pad + 38 * k), ny);
  c.font = `500 ${15 * k}px ${font}`; c.fillStyle = th.muted;
  let nx = W - pad - 150 * k;
  const navItems = [...NAV[lang]].reverse();
  align('end');
  navItems.forEach((n) => { c.fillText(n, X(nx), ny - 2 * k); nx -= c.measureText(n).width + 26 * k; });
  // nav cta
  c.fillStyle = th.ink; rr(c, X(W - pad - 130 * k, 130 * k), ny - 24 * k, 130 * k, 36 * k, 18 * k); c.fill();
  c.fillStyle = th.bg; c.font = `600 ${13 * k}px ${font}`; c.textAlign = 'center';
  c.fillText(CTA[lang], X(W - pad - 65 * k), ny - 1 * k);

  // label pill (industry)
  const ly = 150 * k;
  c.font = `600 ${14 * k}px ${font}`;
  const lw = c.measureText(label).width + 28 * k;
  c.fillStyle = th.acc + '22'; rr(c, X(pad, lw), ly, lw, 30 * k, 15 * k); c.fill();
  c.fillStyle = th.acc === '#0A1F3A' ? '#0A1F3A' : th.acc; c.textAlign = 'center';
  c.fillText(label, X(pad + lw / 2), ly + 20 * k);

  // headline
  c.fillStyle = th.ink;
  const hs = (rtl ? 46 : 50) * k;
  c.font = `700 ${hs}px ${font}`; align('start');
  const colW = W * 0.5;
  const lines = wrap(c, HEAD[lang][i % 10], colW);
  let hy = ly + 82 * k;
  lines.slice(0, 3).forEach((l) => { c.fillText(l, X(pad), hy); hy += hs * (rtl ? 1.35 : 1.1); });

  // paragraph bars
  c.fillStyle = th.muted + '55';
  for (let j = 0; j < 2; j++) { const w = colW * (j ? 0.6 : 0.85); rr(c, X(pad, w), hy - 8 * k + j * 22 * k, w, 10 * k, 5 * k); c.fill(); }
  // buttons
  const by = hy + 50 * k;
  c.fillStyle = th.acc; rr(c, X(pad, 170 * k), by, 170 * k, 46 * k, 23 * k); c.fill();
  c.fillStyle = th.acc === '#0A1F3A' || th.acc === '#825BFA' || th.acc === '#17A35F' ? '#FFFFFF' : '#06172D';
  c.font = `600 ${15 * k}px ${font}`; c.textAlign = 'center';
  c.fillText(CTA[lang], X(pad + 85 * k), by + 29 * k);
  c.strokeStyle = th.muted + '88'; c.lineWidth = 1.5 * k;
  rr(c, X(pad + 184 * k, 120 * k), by, 120 * k, 46 * k, 23 * k); c.stroke();

  // image block
  const ix = W * 0.6, iw = W - ix - pad, iy = 140 * k, ih = H * 0.5;
  const g = c.createLinearGradient(X(ix), iy, X(ix + iw), iy + ih);
  g.addColorStop(0, th.img[0]); g.addColorStop(1, th.img[1]);
  c.fillStyle = g; rr(c, X(ix, iw), iy, iw, ih, 18 * k); c.fill();
  c.save(); rr(c, X(ix, iw), iy, iw, ih, 18 * k); c.clip();
  c.fillStyle = 'rgba(255,255,255,0.16)';
  c.beginPath(); c.arc(X(ix + iw * 0.7), iy + ih * 0.38, ih * 0.28, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.10)';
  c.beginPath(); c.moveTo(X(ix), iy + ih); c.lineTo(X(ix + iw * 0.45), iy + ih * 0.45); c.lineTo(X(ix + iw * 0.8), iy + ih); c.fill();
  c.restore();

  // feature cards row
  const cy = H - 120 * k, cw = (W - pad * 2 - 32 * k) / 3;
  for (let j = 0; j < 3; j++) {
    const x = pad + j * (cw + 16 * k);
    c.fillStyle = th.bg === '#0A1F3A' ? '#13294A' : th.bg === '#FFFFFF' ? '#F4F6F9' : '#FFFFFF';
    rr(c, X(x, cw), cy, cw, 86 * k, 14 * k); c.fill();
    c.fillStyle = th.acc; rr(c, X(x + 18 * k, 28 * k), cy + 18 * k, 28 * k, 28 * k, 8 * k); c.fill();
    c.fillStyle = th.muted + '66';
    rr(c, X(x + 18 * k, cw * 0.55), cy + 58 * k, cw * 0.55, 9 * k, 4.5 * k); c.fill();
  }
  return cv;
}

/** A collage of website cards on a dark wall (texture for the distortion section). */
export function drawCollage(lang: 'en' | 'ar', labels: string[], W = 2048): HTMLCanvasElement {
  const H = Math.round(W * 0.625);
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!;
  c.fillStyle = '#06172D'; c.fillRect(0, 0, W, H);
  const cols = 4, rows = 3, gap = W * 0.012;
  const cw = (W - gap * (cols + 1)) / cols;
  const ch = cw * (0.9 / 1.42);
  const y0 = (H - (rows * ch + (rows - 1) * gap)) / 2;
  let k = 0;
  for (let r = 0; r < rows; r++) {
    const shift = r % 2 ? -cw * 0.35 : 0;
    for (let col = -1; col <= cols; col++) {
      const card = drawCard(k, k % 2 ? (lang === 'en' ? 'ar' : 'en') : lang, labels[k % labels.length], 720);
      c.save();
      const x = gap + col * (cw + gap) + shift;
      const y = y0 + r * (ch + gap);
      c.beginPath(); c.roundRect(x, y, cw, ch, 14); c.clip();
      c.drawImage(card, x, y, cw, ch);
      c.restore();
      k++;
    }
  }
  return cv;
}

/** A phone-sized website screen (texture for the 3D phone). */
export function drawPhoneScreen(lang: 'en' | 'ar', W = 640): HTMLCanvasElement {
  const H = Math.round(W * 2.16);
  const k = W / 640;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!;
  const rtl = lang === 'ar';
  const font = rtl ? '"IBM Plex Sans Arabic"' : '"Inter Variable"';
  const X = (x: number, w = 0) => (rtl ? W - x - w : x);
  const align = () => (c.textAlign = rtl ? 'right' : 'left');
  c.direction = rtl ? 'rtl' : 'ltr';
  // rounded screen
  c.beginPath(); c.roundRect(0, 0, W, H, 78 * k); c.clip();
  c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H);
  // status bar + island
  c.fillStyle = '#0A1F3A'; c.font = `600 ${26 * k}px "Inter Variable"`; c.textAlign = 'left'; c.direction = 'ltr';
  c.fillText('9:41', 60 * k, 66 * k);
  c.fillStyle = '#000'; c.beginPath(); c.roundRect(W / 2 - 92 * k, 22 * k, 184 * k, 54 * k, 27 * k); c.fill();
  c.direction = rtl ? 'rtl' : 'ltr';
  const pad = 44 * k;
  // nav
  c.fillStyle = '#00C1D2'; c.beginPath(); c.roundRect(X(pad, 34 * k), 128 * k, 34 * k, 34 * k, 9 * k); c.fill();
  c.fillStyle = '#0A1F3A'; c.font = `700 ${30 * k}px ${font}`; align();
  c.fillText(rtl ? 'شركتك' : 'yourcompany', X(pad + 48 * k), 156 * k);
  for (let j = 0; j < 3; j++) { c.fillRect(X(W - pad - 40 * k, 40 * k), (134 + j * 11) * k, 40 * k, 4 * k); }
  // pill
  const pill = rtl ? 'هندسة' : 'Engineering';
  c.font = `600 ${22 * k}px ${font}`;
  const pw = c.measureText(pill).width + 36 * k;
  c.fillStyle = '#E6F4F6'; c.beginPath(); c.roundRect(X(pad, pw), 220 * k, pw, 44 * k, 22 * k); c.fill();
  c.fillStyle = '#0A1F3A'; c.textAlign = 'center'; c.fillText(pill, X(pad + pw / 2), 250 * k);
  // headline
  const head = rtl ? ['حلول هندسية', 'يمكنك', 'الاعتماد عليها.'] : ['Engineering', 'solutions you', 'can rely on.'];
  c.font = `700 ${(rtl ? 64 : 68) * k}px ${font}`; align(); c.fillStyle = '#0A1F3A';
  head.forEach((l, j) => c.fillText(l, X(pad), (360 + j * (rtl ? 88 : 76)) * k));
  // paragraph
  c.fillStyle = '#C9D0DA';
  [0.86, 0.7].forEach((f, j) => { c.beginPath(); c.roundRect(X(pad, (W - pad * 2) * f), (600 + j * 34) * k, (W - pad * 2) * f, 14 * k, 7 * k); c.fill(); });
  // CTA
  c.fillStyle = '#0A1F3A'; c.beginPath(); c.roundRect(X(pad, W - pad * 2), 690 * k, W - pad * 2, 88 * k, 44 * k); c.fill();
  c.fillStyle = '#FFFFFF'; c.font = `600 ${28 * k}px ${font}`; c.textAlign = 'center';
  c.fillText(rtl ? 'اطلب عرض سعر' : 'Request a quote', W / 2, 744 * k);
  // image
  const g = c.createLinearGradient(0, 820 * k, W, 1180 * k);
  g.addColorStop(0, '#0A1F3A'); g.addColorStop(0.6, '#18406F'); g.addColorStop(1, '#00C1D2');
  c.fillStyle = g; c.beginPath(); c.roundRect(pad, 820 * k, W - pad * 2, 360 * k, 28 * k); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.15)'; c.beginPath(); c.arc(X(pad + 380 * k), 940 * k, 80 * k, 0, 7); c.fill();
  // cards
  const labels = rtl ? ['التصميم', 'التوريد', 'التركيب'] : ['Design', 'Supply', 'Installation'];
  labels.forEach((l, j) => {
    const y = (1220 + j * 104) * k;
    c.fillStyle = '#F4F6F9'; c.beginPath(); c.roundRect(pad, y, W - pad * 2, 88 * k, 20 * k); c.fill();
    c.fillStyle = '#00C1D2'; c.beginPath(); c.roundRect(X(pad + 24 * k, 40 * k), y + 24 * k, 40 * k, 40 * k, 10 * k); c.fill();
    c.fillStyle = '#0A1F3A'; c.font = `600 ${28 * k}px ${font}`; align();
    c.fillText(l, X(pad + 84 * k), y + 54 * k);
  });
  // tab bar
  c.fillStyle = '#F4F6F9'; c.fillRect(0, H - 120 * k, W, 120 * k);
  c.fillStyle = '#0A1F3A'; c.beginPath(); c.roundRect(W / 2 - 70 * k, H - 22 * k, 140 * k, 8 * k, 4 * k); c.fill();
  return cv;
}
