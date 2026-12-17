# wasmuna.com

Bilingual (English / Arabic) company website for **Wasmuna Digital Transformation**.
Astro (static) + Cloudflare Workers static assets + one Worker route for the quote form.

## Commands

```bash
npm install
npm run dev        # Astro dev server (form API not available here)
npm run build      # astro build + build guard (scripts/check-build.mjs)
npm run preview    # wrangler dev: static site + /api/quote, like production
npm run deploy     # wrangler deploy (normally done by Workers Builds on merge to main)
```

For `npm run preview`, copy `.dev.vars.example` to `.dev.vars` (never commit it).

## Where things live

| What | Where |
|---|---|
| Site settings (URL, email, GA ID, routes) | `src/config/site.ts` |
| All page copy, both languages | `src/content/en.ts`, `src/content/ar.ts` |
| UI strings (nav, buttons, footer) | `src/i18n/ui.ts` |
| Page templates | `src/components/pages/*` (routed by `src/pages/[...path].astro`) |
| Styles / design tokens | `src/styles/global.css` |
| Motion (Lenis, GSAP, reveals, pinning, warp) | `src/scripts/motion.ts` |
| WebGL hero ring | `src/scripts/hero-gl.ts` + `src/scripts/card-art.ts` |
| Quote form validation (shared browser + Worker) | `src/scripts/form-rules.ts` |
| Quote API (Turnstile + Resend) | `worker/index.ts` |
| Security headers | `public/_headers` |
| Share images (1200x630, per page) | `public/og/` (regenerate: see below) |

`(word)` inside a title renders as the brand's cyan parenthetical emphasis.

## Environment

| Name | Type | Where |
|---|---|---|
| `PUBLIC_TURNSTILE_SITE_KEY` | build variable | Cloudflare > Worker > Settings > Build > Variables |
| `NODE_VERSION` = `22` | build variable | same |
| `RESEND_API_KEY` | secret | Cloudflare > Worker > Settings > Variables and Secrets |
| `TURNSTILE_SECRET_KEY` | secret | same |
| `QUOTE_TO` | text (comma-separated) | same (`atft1992@gmail.com`) |
| `QUOTE_CC` | text, optional | same |
| `FROM_EMAIL`, `TIME_ZONE` | vars | `wrangler.jsonc` |

Turnstile test keys (always pass): site `1x00000000000000000000AA`, secret `1x0000000000000000000000000000000AA`.

## Cloudflare project settings

- Project name must equal `name` in `wrangler.jsonc` (`wasmuna-website`).
- Build command `npm run build`, deploy command `npx wrangler deploy`, root `/`.
- Production branch `main`; preview branch builds off.
- After the custom domain works: set `workers_dev: false` in `wrangler.jsonc` and remove `workers.dev` from the Turnstile hostnames.

## Regenerating share images

Needs `rsvg-convert`, Inter and IBM Plex Sans Arabic installed locally.

```bash
node --experimental-strip-types scripts/og-data.mjs > /tmp/og.json
python3 scripts/og.py /tmp/og.json
```

## Build guard

`npm run build` fails if any page is missing, has a title over 60 chars, a missing/duplicate title or description,
wrong canonical/hreflang/lang/dir, not exactly one H1, invalid JSON-LD, a missing OG image, a broken internal link,
or a `public/` file that changed during the build.

## Accessibility and performance notes

- `prefers-reduced-motion` turns off smooth scroll, the loader, WebGL and all reveals.
- Content is visible without JavaScript (initial hidden states apply only under `html.js`).
- The WebGL bundle (~130 KB gzip) loads only on the home page, after the loader, and pauses when off-screen.
