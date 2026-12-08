import type { Lang } from '../config/site';

const en = {
  skip: 'Skip to content',
  nav: { services: 'Services', process: 'Process', about: 'About', faq: 'FAQ' },
  cta: 'Request a quote',
  menu: 'Menu',
  close: 'Close',
  switchTo: 'العربية',
  switchLabel: 'اقرأ هذه الصفحة بالعربية',
  home: 'Home',
  services: 'Services',
  scroll: 'Keep scrolling',
  loading: 'Loading',
  related: 'Related services',
  faqTitle: 'Questions, answered',
  readMore: 'Learn more',
  allFaq: 'All questions',
  footer: {
    line: 'Company websites, built in two languages and handed over to you.',
    pages: 'Pages',
    service: 'Services',
    contact: 'Contact',
    privacy: 'Privacy policy',
    rights: 'All rights reserved.',
    top: 'Back to top',
  },
  ctaBand: {
    title: ['Put your company online.', '(Properly.)'],
    text: 'Tell us about your company. We reply with a clear scope, timeline and quote.',
    secondary: 'Email us',
  },
  open: { hint: 'Keep scrolling to request a quote', opening: 'Opening the quote form' },
  notFound: {
    title: 'This page took a (detour).',
    text: 'The page you are looking for does not exist or has moved.',
    back: 'Back to home',
  },
};

type UI = typeof en;

const ar: UI = {
  skip: 'انتقل إلى المحتوى',
  nav: { services: 'الخدمات', process: 'طريقة العمل', about: 'من نحن', faq: 'الأسئلة الشائعة' },
  cta: 'اطلب عرض سعر',
  menu: 'القائمة',
  close: 'إغلاق',
  switchTo: 'English',
  switchLabel: 'Read this page in English',
  home: 'الرئيسية',
  services: 'الخدمات',
  scroll: 'تابع التمرير',
  loading: 'جارٍ التحميل',
  related: 'خدمات ذات صلة',
  faqTitle: 'إجابات لأسئلتك',
  readMore: 'اعرف المزيد',
  allFaq: 'كل الأسئلة',
  footer: {
    line: 'مواقع شركات بلغتين، نبنيها ونسلّمها لك بالكامل.',
    pages: 'الصفحات',
    service: 'الخدمات',
    contact: 'تواصل',
    privacy: 'سياسة الخصوصية',
    rights: 'جميع الحقوق محفوظة.',
    top: 'العودة للأعلى',
  },
  ctaBand: {
    title: ['ضع شركتك على الإنترنت.', '(كما يجب.)'],
    text: 'حدّثنا عن شركتك، ونرسل لك نطاق العمل والمدة وعرض السعر بوضوح.',
    secondary: 'راسلنا',
  },
  open: { hint: 'تابع التمرير لطلب عرض سعر', opening: 'جارٍ فتح نموذج عرض السعر' },
  notFound: {
    title: 'هذه الصفحة أخذت (منعطفًا).',
    text: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
    back: 'العودة للرئيسية',
  },
};

export const UI: Record<Lang, UI> = { en, ar };
