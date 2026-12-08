import type { ServiceKey } from '../config/site';

export interface Meta { title: string; description: string }
export interface QA { q: string; a: string }
export interface Item { title: string; text: string }
export interface Section { h: string; p: string[]; list?: string[] }

export interface HomeContent {
  meta: Meta;
  hero: { eyebrow: string; title: string; sub: string; primary: string; secondary: string; note: string; cards: string[] };
  statement: string;
  included: { eyebrow: string; title: string; items: Item[] };
  demo: {
    eyebrow: string; title: string; text: string;
    langLabel: string; deviceLabel: string; devices: [string, string, string];
    mock: {
      en: { brand: string; nav: string[]; title: string; sub: string; cta: string; cards: string[] };
      ar: { brand: string; nav: string[]; title: string; sub: string; cta: string; cards: string[] };
    };
  };
  services: { eyebrow: string; title: string; items: { key: ServiceKey; title: string; text: string }[] };
  process: { eyebrow: string; title: string; steps: Item[]; link: string };
  hosting: { eyebrow: string; figure: string; unit: string; title: string; text: string; points: string[] };
  ownership: { eyebrow: string; title: string; text: string; accounts: string[] };
  why: { eyebrow: string; title: string; items: Item[] };
  faq: QA[];
  distort: { eyebrow: string; title: string; text: string; label: string; amount: string; modes: [string, string, string, string] };
  devices: { eyebrow: string; title: string; text: string; points: string[] };
  chat: {
    eyebrow: string; title: string; text: string; channels: string[]; input: string; cursor: string;
    messages: { from: 'client' | 'us'; text: string }[];
    toasts: [string, string]; newNav: string; newCard: string; phoneOld: string; phoneNew: string;
  };
}

export interface ServiceContent {
  meta: Meta; nav: string; eyebrow: string; title: string; intro: string;
  sections: Section[]; faq: QA[]; related: ServiceKey[];
}

export interface ServicesContent {
  meta: Meta; eyebrow: string; title: string; intro: string;
  cards: { key: ServiceKey; title: string; text: string; points: string[] }[];
  listTitle: string; list: string[];
  notTitle: string; not: string[];
}

export interface ProcessContent {
  meta: Meta; eyebrow: string; title: string; intro: string;
  youLabel: string; usLabel: string;
  steps: { title: string; text: string; you: string; us: string }[];
  after: Section;
}

export interface AboutContent {
  meta: Meta; eyebrow: string; title: string; intro: string;
  sections: Section[];
  principlesTitle: string; principles: Item[];
}

export interface FaqContent {
  meta: Meta; eyebrow: string; title: string; intro: string;
  groups: { title: string; items: QA[] }[];
}

export interface ContactContent {
  meta: Meta; eyebrow: string; title: string; intro: string;
  emailLabel: string; asideTitle: string; asideSteps: string[];
  form: {
    name: string; company: string; email: string; phone: string; phoneHint: string;
    website: string; websiteHint: string; need: string; needOptions: string[];
    languages: string; langOptions: string[]; timeline: string; timelineOptions: string[];
    details: string; detailsHint: string; file: string; fileHint: string;
    consent: string; consentLink: string; optional: string; select: string;
    submit: string; sending: string;
    success: string; successText: string; error: string;
    errors: { required: string; email: string; phone: string; url: string; fileType: string; fileSize: string; consent: string; captcha: string };
  };
}

export interface PrivacyContent { meta: Meta; title: string; updated: string; sections: Section[]; note: string }

export interface Content {
  home: HomeContent;
  services: ServicesContent;
  service: Record<ServiceKey, ServiceContent>;
  process: ProcessContent;
  about: AboutContent;
  faq: FaqContent;
  contact: ContactContent;
  privacy: PrivacyContent;
}
