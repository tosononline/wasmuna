// Single source of truth for site-wide settings. Copy lives in src/content and src/i18n.
export type Lang = 'en' | 'ar';
export const LANGS: Lang[] = ['en', 'ar'];
export const DEFAULT_LANG: Lang = 'en';

export const SITE = {
  url: 'https://www.wasmuna.com',
  email: 'care@wasmuna.com',
  name: { en: 'Wasmuna Digital Transformation', ar: 'وسمُنا للتحول الرقمي' },
  short: { en: 'Wasmuna', ar: 'وسمُنا' },
  tagline: { en: 'Connected systems. Limitless possibilities.', ar: 'أنظمة مترابطة. إمكانيات بلا حدود.' },
  logo: '/brand/logo-en.svg',
  ogDefault: { en: '/og/en-home.png', ar: '/og/ar-home.png' },
  // Leave empty until GA4 is created (Phase 8). The tag only loads when set.
  gaId: '',
  turnstileSiteKey: import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || '1x00000000000000000000AA',
  sameAs: [] as string[],
};

// Route table: one key per page, EN path is the default-language URL; AR = /ar + path.
export const ROUTES = {
  home: '/',
  services: '/services',
  'website-design': '/services/website-design',
  'seo-google-setup': '/services/seo-google-setup',
  'hosting-launch': '/services/hosting-launch',
  'website-maintenance': '/services/website-maintenance',
  process: '/process',
  about: '/about',
  faq: '/faq',
  contact: '/contact',
  privacy: '/privacy',
} as const;
export type RouteKey = keyof typeof ROUTES;

export const SERVICE_KEYS = ['website-design', 'seo-google-setup', 'hosting-launch', 'website-maintenance'] as const;
export type ServiceKey = (typeof SERVICE_KEYS)[number];

export function href(key: RouteKey, lang: Lang): string {
  const p = ROUTES[key];
  if (lang === 'en') return p;
  return p === '/' ? '/ar' : `/ar${p}`;
}

export function abs(path: string): string {
  return SITE.url + (path === '/' ? '' : path);
}
