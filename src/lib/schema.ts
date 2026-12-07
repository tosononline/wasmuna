import { SITE, abs, href, type Lang, type RouteKey } from '../config/site';
import type { QA } from '../content/types';
import { plain } from './text';

const ORG_ID = `${SITE.url}/#org`;

export function organization(lang: Lang, description: string) {
  const other: Lang = lang === 'en' ? 'ar' : 'en';
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name[lang],
    alternateName: [SITE.short[lang], SITE.name[other], SITE.short[other]],
    url: abs(href('home', lang)),
    logo: abs('/icon-512.png'),
    image: abs('/icon-512.png'),
    email: SITE.email,
    slogan: SITE.tagline[lang],
    description,
    areaServed: 'Worldwide',
    knowsLanguage: ['en', 'ar'],
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, availableLanguage: ['English', 'Arabic'] }],
    sameAs: SITE.sameAs,
  };
}

export function website(lang: Lang) {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website-${lang}`,
    url: abs(href('home', lang)),
    name: SITE.short[lang],
    inLanguage: lang,
    publisher: { '@id': ORG_ID },
  };
}

export function service(lang: Lang, key: RouteKey, name: string, description: string) {
  return {
    '@type': 'Service',
    name: plain(name),
    serviceType: plain(name),
    description,
    url: abs(href(key, lang)),
    inLanguage: lang,
    areaServed: 'Worldwide',
    provider: { '@id': ORG_ID },
  };
}

export function faqPage(items: QA[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function breadcrumbs(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: plain(it.name), item: abs(it.url) })),
  };
}
