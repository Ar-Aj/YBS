import { contactTemplate } from '@/lib/contact-template';

export const runtime = 'nodejs';
const attempts = new Map<string, number>();
const failure = (status: number) => Response.json({ success: false }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const allowed = new Set(['https://www.yachtbroker.services', 'https://yachtbroker.services', new URL(request.url).origin]);
  if (origin && !allowed.has(origin)) return failure(403);
  if (!request.headers.get('content-type')?.includes('application/json')) return failure(415);
  try {
    const raw = await request.text();
    if (raw.length > 4096) return failure(413);
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return failure(400);
    const { name, email, countryCode, phone } = data;
    if (![name, email, countryCode, phone].every(v => typeof v === 'string')) return failure(400);
    if (!name.trim() || name.length > 150 || /[\r\n]/.test(name) || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return failure(400);
    const digits = phone.replace(/\D/g, '');
    if (!/^\+[1-9]\d{0,2}$/.test(countryCode) || phone.length > 40 || !/^[0-9 ()-]+$/.test(phone) || digits.length < 4 || digits.length + countryCode.length - 1 > 15 || (countryCode === '+1' && digits.length !== 10)) return failure(400);
    // Best-effort per-process throttle; hosting-level protection should complement it.
    const now = Date.now();
    for (const [key, expiry] of attempts) if (expiry <= now) attempts.delete(key);
    const identity = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || email.toLowerCase();
    if (attempts.has(identity)) return failure(429);
    if (attempts.size > 10000) return failure(429);
    attempts.set(identity, now + 10000);
    const fullPhone = countryCode + ' ' + phone;
    const from = process.env.RESEND_FROM_EMAIL;
    const apiKey = process.env.RESEND_API_KEY;
    // Keep current delivery working until a verified Resend sender is configured.
    const useResend = Boolean(from && apiKey);
    const response = await fetch(useResend ? 'https://api.resend.com/emails' : 'https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(useResend ? { Authorization: 'Bearer ' + apiKey } : {}) },
      signal: AbortSignal.timeout(20000),
      body: JSON.stringify(useResend ? {
        from: 'Yacht Broker Services <' + from + '>',
        to: ['kent@yachtbroker.services'],
        reply_to: email,
        subject: 'Detailed Explainer Video Request from ' + name,
        html: contactTemplate(name, email, fullPhone),
        text: 'Yacht Broker Services\nDetailed Explainer Video Request\nName: ' + name + '\nEmail: ' + email + '\nPhone: ' + fullPhone,
      } : {
        access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '9bf4708d-939c-4bcc-a0c7-d2309570fef3',
        from_name: 'Yacht Broker Services Website',
        subject: 'Detailed Explainer Video Request from ' + name,
        name, email, phone: fullPhone, botcheck: false,
      }),
    });
    const result = await response.json();
    if (!response.ok || (useResend ? !result?.id : result?.success !== true)) return failure(502);
    return Response.json({ success: true });
  } catch {
    return failure(502);
  }
}
