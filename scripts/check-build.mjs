// Build guard: runs after `astro build`. Fails the build on any SEO / integrity error.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';

const t0 = Date.now();
const DIST = 'dist';
const PUBLIC = 'public';
const BASE = 'https://www.wasmuna.com';
const PAGES = ['', '/services', '/services/website-design', '/services/seo-google-setup', '/services/hosting-launch',
  '/services/website-maintenance', '/process', '/about', '/faq', '/contact', '/privacy'];
const EXPECTED = [...PAGES.map((p) => p || '/'), ...PAGES.map((p) => `/ar${p}`)];

const errors = [];
const warn = [];
const err = (m) => errors.push(m);

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');
const urlOf = (file) => {
  const r = '/' + relative(DIST, file).replace(/\\/g, '/');
  if (r === '/index.html') return '/';
  return r.replace(/\/index\.html$/, '');
};

if (!existsSync(DIST)) { console.error('✗ dist/ not found. Run astro build first.'); process.exit(1); }
const files = walk(DIST);
const html = files.filter((f) => f.endsWith('.html') && !f.endsWith('404.html'));
const urls = new Set(html.map(urlOf));

// 1. Expected pages exist
for (const u of EXPECTED) if (!urls.has(u)) err(`Missing page: ${u}`);
for (const u of urls) if (!EXPECTED.includes(u)) warn.push(`Unexpected page (not in page map): ${u}`);

// 2. Per-page SEO checks
const titles = new Map();
for (const f of html) {
  const s = readFileSync(f, 'utf8');
  const u = urlOf(f);
  const h1 = (s.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(`${u}: expected exactly one <h1>, found ${h1}`);
  const title = s.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  if (!title) err(`${u}: missing <title>`);
  if ([...title].length > 60) err(`${u}: title longer than 60 chars (${[...title].length})`);
  if (titles.has(title)) err(`${u}: duplicate title with ${titles.get(title)}`);
  titles.set(title, u);
  const desc = s.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (!desc) err(`${u}: missing meta description`);
  else if ([...desc].length > 160) err(`${u}: meta description longer than 160 chars`);
  const canon = s.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? '';
  if (!canon.startsWith(BASE)) err(`${u}: canonical missing or not on ${BASE}`);
  else if (canon !== BASE + (u === '/' ? '' : u)) err(`${u}: canonical ${canon} is not self-referencing`);
  for (const l of ['en', 'ar', 'x-default']) if (!s.includes(`hreflang="${l}"`)) err(`${u}: missing hreflang ${l}`);
  if (/noindex/i.test(s)) err(`${u}: contains noindex`);
  const lang = s.match(/<html lang="([^"]+)" dir="([^"]+)"/);
  if (!lang) err(`${u}: <html> missing lang/dir`);
  else if (u.startsWith('/ar') !== (lang[1] === 'ar' && lang[2] === 'rtl')) err(`${u}: wrong lang/dir (${lang[1]}/${lang[2]})`);
  if (!s.includes('application/ld+json')) err(`${u}: no JSON-LD`);
  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { err(`${u}: invalid JSON-LD`); }
  }
  const og = s.match(/<meta property="og:image" content="([^"]*)"/)?.[1];
  if (!og) err(`${u}: missing og:image`);
  else if (!existsSync(join(DIST, og.replace(BASE, '')))) err(`${u}: og:image file not found (${og})`);

  // 3. Internal links resolve
  for (const m of s.matchAll(/href="(\/[^"#?]*)/g)) {
    const h = m[1].replace(/\/$/, '') || '/';
    if (h.startsWith('/_astro') || h.startsWith('/api/')) continue;
    if (urls.has(h)) continue;
    if (existsSync(join(DIST, h))) continue;
    err(`${u}: broken internal link ${m[1]}`);
  }
}

// 4. Required files
for (const f of ['sitemap-index.xml', 'robots.txt', '404.html', '_headers', 'favicon.ico', 'favicon.svg']) {
  if (!existsSync(join(DIST, f))) err(`Missing dist/${f}`);
}
const sm = files.filter((f) => /sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync(f, 'utf8')).join('');
for (const u of EXPECTED) if (!sm.includes(`<loc>${BASE}${u === '/' ? '/' : u}</loc>`) && !sm.includes(`<loc>${BASE}${u}</loc>`)) err(`Sitemap missing ${u}`);
if (sm.includes('/404')) err('Sitemap contains the 404 page');

// 5. public/ files are byte-identical in dist/
for (const f of walk(PUBLIC)) {
  const d = join(DIST, relative(PUBLIC, f));
  if (!existsSync(d)) err(`public file not copied: ${relative(PUBLIC, f)}`);
  else if (sha(f) !== sha(d)) err(`public file changed during build: ${relative(PUBLIC, f)}`);
}

const secs = ((Date.now() - t0) / 1000).toFixed(1);
warn.forEach((w) => console.warn(`! ${w}`));
if (errors.length) {
  console.error(`\n✗ Build guard failed with ${errors.length} error(s) in ${secs}s:`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}
console.log(`✓ Build guard passed: ${html.length} pages (${EXPECTED.length} expected), titles/descriptions/canonicals/hreflang/H1/JSON-LD OK, links OK, ${walk(PUBLIC).length} public files identical. ${secs}s`);
