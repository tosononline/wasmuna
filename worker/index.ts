/// <reference types="@cloudflare/workers-types" />
// Handles only POST /api/quote. Everything else is served from static assets (dist/).
import { validate, normPhone } from '../src/scripts/form-rules';

interface Env {
  ASSETS: Fetcher;
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  QUOTE_TO?: string;
  QUOTE_CC?: string;
  FROM_EMAIL?: string;
  TIME_ZONE?: string;
}

const FALLBACK_TO = 'atft1992@gmail.com';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function b64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

async function verifyTurnstile(token: string, secret: string, ip: string | null) {
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const d = (await r.json()) as { success: boolean; 'error-codes'?: string[] };
  return d;
}

async function handleQuote(req: Request, env: Env): Promise<Response> {
  const ct = req.headers.get('content-type') || '';
  if (!ct.includes('multipart/form-data') && !ct.includes('application/x-www-form-urlencoded')) {
    return json({ ok: false, error: 'bad_content_type' }, 415);
  }
  const len = Number(req.headers.get('content-length') || 0);
  if (len > 9 * 1024 * 1024) return json({ ok: false, error: 'too_large', field: 'attachment', code: 'fileSize' }, 413);

  let data: FormData;
  try { data = await req.formData(); } catch { return json({ ok: false, error: 'bad_form' }, 400); }

  // Honeypot: pretend success so bots learn nothing.
  if (String(data.get('bot-field') || '').trim()) return json({ ok: true });

  const fileEntry = data.get('attachment');
  const file = fileEntry instanceof File && fileEntry.size > 0 ? fileEntry : null;
  const problems = validate(data, file);
  const firstBad = Object.keys(problems)[0];
  if (firstBad) return json({ ok: false, error: 'invalid', field: firstBad, code: problems[firstBad] }, 422);

  // Turnstile
  if (!env.TURNSTILE_SECRET_KEY) {
    console.error('TURNSTILE_SECRET_KEY is missing');
    return json({ ok: false, error: 'server_config' }, 500);
  }
  const token = String(data.get('cf-turnstile-response') || '');
  if (!token) return json({ ok: false, error: 'captcha_missing' }, 400);
  const ts = await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, req.headers.get('cf-connecting-ip'));
  if (!ts.success) {
    console.warn('Turnstile failed', ts['error-codes']);
    return json({ ok: false, error: 'captcha_failed' }, 403);
  }

  if (!env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is missing');
    return json({ ok: false, error: 'server_config' }, 500);
  }

  const v = (k: string) => String(data.get(k) ?? '').trim();
  const rows: [string, string, string][] = [
    ['Full name', 'الاسم', v('name')],
    ['Company', 'الشركة', v('company')],
    ['Email', 'البريد', v('email')],
    ['Phone', 'الهاتف', v('phone') ? normPhone(v('phone')) : '—'],
    ['Current website', 'الموقع الحالي', v('website') || '—'],
    ['What do you need?', 'المطلوب', v('need')],
    ['Languages', 'اللغات', v('languages')],
    ['Timeline', 'المدة', v('timeline') || '—'],
    ['Project details', 'التفاصيل', v('details')],
    ['Attachment', 'المرفق', file ? `${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)` : '—'],
    ['Site language', 'لغة الموقع', v('lang') === 'ar' ? 'Arabic' : 'English'],
  ];
  const when = new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: env.TIME_ZONE || 'UTC' }).format(new Date());
  const html = `<!doctype html><html><body style="margin:0;background:#F4F6F9;font-family:Arial,Helvetica,sans-serif;color:#0A1F3A">
<div style="max-width:640px;margin:0 auto;padding:24px">
<div style="background:#0A1F3A;color:#FAFBFD;padding:20px 24px;border-radius:8px 8px 0 0"><b style="font-size:18px">New quote request</b><br><span style="color:#A7B2C0;font-size:13px">${esc(when)} (${esc(env.TIME_ZONE || 'UTC')})</span></div>
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;background:#fff;border:1px solid #E1E6ED;border-top:0;border-radius:0 0 8px 8px;border-collapse:separate">
${rows.map(([en, ar, val]) => `<tr><td style="padding:12px 16px;border-bottom:1px solid #E1E6ED;width:34%;vertical-align:top;font-size:13px;color:#5E6773">${en}<br><span dir="rtl">${ar}</span></td><td style="padding:12px 16px;border-bottom:1px solid #E1E6ED;font-size:15px;white-space:pre-wrap" dir="auto">${esc(val)}</td></tr>`).join('')}
</table>
<p style="font-size:12px;color:#5E6773">Reply to this email to answer ${esc(v('name'))} directly.</p>
</div></body></html>`;
  const text = rows.map(([en, , val]) => `${en}: ${val}`).join('\n');

  let to = (env.QUOTE_TO || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (!to.length) { console.warn('QUOTE_TO is not set, using fallback recipient'); to = [FALLBACK_TO]; }
  const cc = (env.QUOTE_CC || '').split(',').map((s) => s.trim()).filter(Boolean);

  const payload: Record<string, unknown> = {
    from: env.FROM_EMAIL || 'Wasmuna Website <noreply@wasmuna.com>',
    to,
    reply_to: v('email'),
    subject: `New request – ${v('name')} – ${v('need')}`,
    html,
    text,
  };
  if (cc.length) payload.cc = cc;
  if (file) payload.attachments = [{ filename: file.name.replace(/[^\w.\- ]+/g, '_'), content: b64(await file.arrayBuffer()) }];

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!r.ok) {
    console.error('Resend error', r.status, await r.text());
    return json({ ok: false, error: 'send_failed' }, 502);
  }
  return json({ ok: true });
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === '/api/quote') {
      if (req.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);
      try { return await handleQuote(req, env); }
      catch (e) { console.error('Unhandled', e); return json({ ok: false, error: 'server_error' }, 500); }
    }
    if (url.pathname.startsWith('/api/')) return json({ ok: false, error: 'not_found' }, 404);
    return env.ASSETS.fetch(req);
  },
} satisfies ExportedHandler<Env>;
