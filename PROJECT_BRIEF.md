# PROJECT_BRIEF — Wasmuna Digital Transformation (own website)

Status: **Phases 0–1 approved. Phase 2 (build) delivered, waiting for review.** Every later phase reads from this file.

## 1. Business

| Item | Value |
|---|---|
| Brand (EN) | **Wasmuna Digital Transformation** (short: Wasmuna; logo writes it lowercase "wasmuna") |
| Brand (AR) | **وسمُنا للتحول الرقمي** (short: وسمُنا, with the damma on the م) |
| Tagline (EN) | Connected systems. Limitless possibilities. |
| Tagline (AR) | **أنظمة مترابطة. إمكانيات بلا حدود.** |
| Legal status | Freelancer (do NOT show freelance document number for now) |
| Location on the site | **None**: no city or country is mentioned anywhere (copy, schema, keywords, footer) |
| Serves | Clients anywhere in the world, remote-first |
| Offering | **One service only (for now): company websites, designed, built, launched and handed over** |
| Pricing | No prices on the site. Main CTA: **Request a quote** |
| Maintenance | On demand (no monthly plans on the site) |
| Portfolio | None shown for now (no case studies, no client names) |
| Domain | **wasmuna.com** (new, registrar Spaceship). No previous site |

### What the service includes (site copy source)
- Bilingual websites (Arabic + English) with correct right-to-left layout
- Custom design based on the client's brand and company profile
- One page per service, built for Google search
- Contact/quote form that emails leads directly, with spam protection
- Fast, secure hosting on a global network with **no monthly hosting fees**
- Domain connection, HTTPS, redirects
- Google setup: Analytics, Search Console, Google Business Profile
- Keyword research (Arabic + English)
- Full handover: every account in the client's name, the client owns everything
- Changes and maintenance on demand after launch

## 2. Brand and visual identity

| Item | Value |
|---|---|
| Logo colors | Navy **#0A1F3A** + cyan **#00C1D2** (identical to the site palette) |
| Site palette (from the previous site's CSS; matches the new logo exactly) | Dark / hero / text **#0A1F3A** · Primary (cyan) **#00C1D2** · Text on primary **#06172D** · Background **#FFFFFF** · Light section **#F7F9FC** · Accent tint **#E6F4F6** · Muted text **#5E6773** · Border **#E1E6ED** · On-dark text **#FAFBFD** · On-dark muted **#A7B2C0** · On-dark border **#39495C** · Violet (secondary icon tone) **#825BFA** · Success **#17A35F** · Error **#D02B31** |
| Radius / shadow | 6px (buttons, cards), 8px (large panels); card shadow `0 8px 30px rgba(10,31,58,.04)` |
| Latin font | **Inter**, self-hosted |
| Arabic font | **IBM Plex Sans Arabic** , self-hosted |
| Look & feel | **Full redesign in the style and technique of premotio.com** (owner decision, Phase 2), keeping the brand palette and fonts: light #F4F6F9 base, oversized display type, cyan parenthetical emphasis like "(two languages)", pill buttons, loader, WebGL hero ring of illustrative bilingual website cards (generic "your company" mockups, no client names), Lenis smooth scroll, GSAP text reveals, scroll storytelling, pinned horizontal gallery, pinned process steps, scroll-velocity warp/skew, interactive EN⇄AR mirror demo, footer reveal with giant wordmark. Light-background logo on light areas; dark-area logo (white + cyan) in menu/footer |
| Logo files | Provided: Arabic logo (light bg, 2400×960 PNG) and English logo (light bg, 3200×960 PNG). Icon = the two-tone "W" mark. **SVG set received** (13 files: EN / AR / bilingual logos in light, navy, cyan, transparent + icon in navy, white, cyan, transparent). Copy to `src/assets/brand/` in Phase 2. Note: the navy/light/cyan versions include a background rectangle; for the header/footer use the transparent file on light areas, and derive a transparent dark-area version (navy file without its `<rect>`) for the hero/footer |

## 3. Languages and URLs

- English = default at `/`
- Arabic under `/ar/`
- First visit always English; remember the choice only if the visitor switches; no browser auto-detect.

## 4. Lead channels and form

| Item | Value |
|---|---|
| Displayed email | **care@wasmuna.com** (forwarded to atft1992@gmail.com via Cloudflare Email Routing) |
| Phone / WhatsApp | **Not shown for now** (no WhatsApp button) |
| Form recipient (`QUOTE_TO`) | atft1992@gmail.com |
| CC (`QUOTE_CC`) | none |
| Sender (`FROM_EMAIL`) | `Wasmuna Website <noreply@wasmuna.com>` (Resend, domain wasmuna.com) |

Form fields (approved):
- Full name (required)
- Company name (required)
- Email (required)
- Phone (optional, international format with country code)
- Current website (optional URL)
- What do you need? (dropdown: New website / Redesign / Arabic version for an existing site / SEO & Google setup / Other)
- Languages needed (English / Arabic / Both)
- Preferred timeline (optional dropdown)
- Project details (required)
- Attachment (optional: company profile/brief, PDF/DOC/DOCX/PNG/JPG/WebP, ≤ 7 MB)
- Privacy consent (required), honeypot, Turnstile

## 5. Page map (approved; keywords mapped in Phase 1)

| URL (EN / AR) | Purpose |
|---|---|
| `/` · `/ar` | Home: value proposition, what's included, process, why Wasmuna, FAQ teaser, CTA |
| `/services` · `/ar/services` | Overview of everything included |
| `/services/website-design` | Bilingual company website design & build |
| `/services/seo-google-setup` | SEO structure, keywords, Analytics, Search Console, Business Profile |
| `/services/hosting-launch` | Domain, free global hosting, HTTPS, launch and handover |
| `/services/website-maintenance` | On-demand changes after launch |
| `/process` | Step-by-step: brief → content → build → review → launch → handover |
| `/about` | Who we are, approach, working with clients worldwide |
| `/faq` | Common questions (ownership, hosting cost, timelines, languages) |
| `/contact` | Request a quote (form) + email |
| `/privacy` | Privacy policy |
| `404` | Bilingual not-found page |

## 6. Domain, DNS and email

| Item | Value |
|---|---|
| Domain | wasmuna.com |
| Registrar | Spaceship |
| DNS | Move to Cloudflare (free) in Phase 5 (new domain: nothing to migrate) |
| Email | **Cloudflare Email Routing (free)**: care@wasmuna.com (and optionally all addresses) → atft1992@gmail.com. Optional: Gmail "Send mail as" care@wasmuna.com through Resend SMTP so replies come from care@ |
| Old domain axondt.com | Not used by this project (decide separately: let it expire, or redirect to wasmuna.com) |
| Accounts | All on the owner's own email |

## 7. Location rules

- No city/country in copy, titles, meta, keywords, footer or JSON-LD.
- JSON-LD: use `Organization` (not `LocalBusiness`), no `address`/`geo`/`hasMap`; `areaServed`: "Worldwide".
- No map, no Google Business Profile for now (it requires an address).
- Keywords in Phase 1 are location-free (e.g. "bilingual company website design", "Arabic English website").

## 8. Stack

Astro 7 (static) · Cloudflare Workers + static assets · Worker `/api/quote` · Resend · Turnstile · GA4 + Cloudflare Web Analytics · GitHub → Workers Builds (`main` = production).

Motion: GSAP 3 (ScrollTrigger, SplitText, Flip) · Lenis · Three.js (hero only, lazy-loaded). Reduced-motion and no-JS fallbacks are required on every effect.

## 9. Other decisions

- Social profiles: **none** for now (no social links, empty `sameAs`).
- Phone / WhatsApp: none for now.
- Portfolio: none for now.
- Google Business Profile: not for now (no public address).

## 10. Phase 1: keywords and page map (proposed, awaiting approval)

Source: `deliverables/keywords.xlsx` (51 keyword pairs EN/AR, location-free, mapped to pages).

| Page | Primary EN | Primary AR |
|---|---|---|
| `/` | company website design services · bilingual website design | خدمات تصميم مواقع الشركات · تصميم موقع بلغتين |
| `/services` | website design and development | تصميم وتطوير المواقع |
| `/services/website-design` | company website design | تصميم موقع شركة |
| `/services/seo-google-setup` | SEO-friendly website | موقع متوافق مع محركات البحث |
| `/services/hosting-launch` | website hosting with no monthly fees | استضافة موقع بدون رسوم شهرية |
| `/services/website-maintenance` | website maintenance on demand | صيانة الموقع عند الطلب |
| `/process` | website design process | مراحل تصميم الموقع |
| `/about` | remote website design company | شركة تصميم مواقع عن بعد |
| `/faq` | company website design cost (answer: what affects the cost + quote CTA) | تكلفة تصميم موقع شركة |
| `/contact` | website design quote | عرض سعر تصميم موقع |
| `/privacy` | (not a search page) | |

Decisions in this phase:
- Not targeted for now: "digital transformation services" (only websites are offered today), e-commerce, apps, monthly SEO, prices/packages, any location terms.
- Google Business services list: skipped (no Google Business Profile for now).

Decided:
- Keywords and page map approved by the owner.
- Wasmuna writes and translates the Arabic and English copy for client sites (stated on the site).

## 11. Phase 2: build (delivered, awaiting review)

- 22 pages (11 EN + 11 AR) + bilingual 404. Build guard passes (titles, descriptions, canonicals, hreflang, one H1, JSON-LD, OG images, links).
- Domain canonical: `https://www.wasmuna.com` (apex redirects to www in Phase 7).
- Quote form: all approved fields; validation shared by browser and Worker; Turnstile; Resend with reply-to = visitor; attachment ≤ 7 MB; fallback recipient if `QUOTE_TO` is missing. Email timestamp time zone: `TIME_ZONE` var (Asia/Riyadh, internal only, never shown on the site).
- FAQ cost answer states no price (no prices rule). Timeline answer (owner-confirmed): a typical company website takes about one month; actual time depends on client response speed and requested changes.
- Not verified in the build sandbox (network blocked): live Turnstile and Resend calls. Verified with mocks; verify for real in Phase 5/6 from the workers.dev URL.

## 12. Phase 3 round 1: premotio effects added (owner request)

Added to the code (all with reduced-motion and no-JS fallbacks):
- Story WebGL scene: one set of bilingual website cards morphs with scroll: ring (hero, mouse repel + drag) → cloud (statement) → carousel / concentric rings / tilted wall / field (one per service in a pinned services picker) → fan stack → gone.
- Marquee inside the parentheses (hero H1 and closing CTA only); the word stays once in the HTML.
- Hero title letters fade out left→right on scroll (words in Arabic, to keep letters joined); headings with letters appearing one by one with blur; one heading in random letter order.
- Rolling digits: loader counter, process step number, the $0 hosting figure.
- Edge scroll ruler (desktop, fine pointer only).
- "Not a template. (Yours.)" pinned WebGL section: framed collage zooms to full screen; Off / Flare / Prism / Bend distortion shaders, auto-cycling with scroll and clickable, live Amount %.
- "On every (screen)." pinned section: procedural 3D phone (Three.js, no model file) turns in, screen wipes from one language to the other.
- "Changes? (Just ask.)" pinned chat demo: typed client requests, replies, mock site updating (new "Solar" page, phone number), labelled "Wasmuna" cursor and toasts, bobbing channel chips. Illustrative only (fictional 555 numbers).
- Keep scrolling past the footer to open the quote form (needs a real user scroll; not on /contact; off for reduced motion).
- Home "Services" rows replaced by the services picker.
