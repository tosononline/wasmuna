// Shared validation for the quote form. Imported by the browser form and the Worker.
export const MAX_FILE = 7 * 1024 * 1024;
export const FILE_EXT = ['pdf', 'doc', 'docx', 'png', 'jpg', 'jpeg', 'webp'];
export const NEED = ['New website', 'Redesign', 'Arabic version for an existing site', 'SEO & Google setup', 'Other'];
export const LANGS = ['English', 'Arabic', 'Both'];
export const TIMELINE = ['', 'As soon as possible', 'Within 1 month', '1 to 3 months', 'Just exploring'];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+[1-9]\d{6,14}$/;

export type Problems = Record<string, 'required' | 'email' | 'phone' | 'url' | 'fileType' | 'fileSize' | 'consent'>;

export function normPhone(v: string) { return v.replace(/[\s\-().]/g, ''); }

export function validate(data: FormData, file: File | null): Problems {
  const p: Problems = {};
  const s = (k: string) => String(data.get(k) ?? '').trim();
  for (const k of ['name', 'company', 'email', 'details']) if (!s(k)) p[k] = 'required';
  if (s('email') && !EMAIL.test(s('email'))) p.email = 'email';
  if (s('phone') && !PHONE.test(normPhone(s('phone')))) p.phone = 'phone';
  if (s('website')) {
    try { const u = new URL(/^https?:\/\//i.test(s('website')) ? s('website') : `https://${s('website')}`); if (!u.hostname.includes('.')) p.website = 'url'; }
    catch { p.website = 'url'; }
  }
  if (!NEED.includes(s('need'))) p.need = 'required';
  if (!LANGS.includes(s('languages'))) p.languages = 'required';
  if (!TIMELINE.includes(s('timeline'))) p.timeline = 'required';
  if (s('consent') !== 'yes') p.consent = 'consent';
  if (file && file.size > 0) {
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!FILE_EXT.includes(ext)) p.attachment = 'fileType';
    else if (file.size > MAX_FILE) p.attachment = 'fileSize';
  }
  return p;
}
