/* ============================================================
   POST /api/contact — Airawat Contact Us Form Endpoint
   Delivery order:
     1. Verified guest-whitelisted ERPNext endpoint:
        POST /api/method/erpnext.templates.utils.send_message
     2. CONTACT_WEBHOOK_URL (if configured)
     3. RESEND_API_KEY (if configured)
     4. Honest fallback: { ok: true, delivered: false } so UI
        opens pre-filled mailto:office@airawat.org without faking delivery.
   ============================================================ */

const { readJsonBody, sendJson, erpFetch } = require('./_erpnext');
const { checkRateLimit } = require('./_rate-limit');

async function verifyRecaptcha(token) {
  const secret = (process.env.RECAPTCHA_SECRET_KEY || '').trim();
  if (!secret) return { verified: true, skipped: true };
  if (!token) return { verified: false, error: 'Please complete the reCAPTCHA verification.' };

  try {
    const resp = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }).toString()
    });
    const data = await resp.json().catch(() => ({}));
    if (data && data.success) return { verified: true };
    return { verified: false, error: 'reCAPTCHA verification failed. Please try again.' };
  } catch (_) {
    return { verified: false, error: 'Could not verify reCAPTCHA right now. Please try again.' };
  }
}

module.exports = async function handler(req, res) {
  // Apply rate limiting: 10 requests per minute per IP
  if (!checkRateLimit(req, res, { windowMs: 60 * 1000, maxRequests: 10 })) {
    return; // Rate limit exceeded, response already sent
  }

  if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  try {
    const body = await readJsonBody(req, 32768);
    const email = String(body.email || '').trim();
    const name = String(body.name || '').trim().slice(0, 120);
    const interest = String(body.interest || '').trim().slice(0, 120);
    const idea = String(body.idea || '').trim().slice(0, 1500);
    const sourcePage = String(body.source_page || '').trim().slice(0, 120);
    const recaptchaToken = String(body.recaptcha_token || '').trim();

    // Verify reCAPTCHA if configured
    const captcha = await verifyRecaptcha(recaptchaToken);
    if (!captcha.verified) {
      return sendJson(res, 400, { ok: false, error: captcha.error });
    }

    if (name.length < 2) {
      return sendJson(res, 400, { ok: false, error: 'Full name is required.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return sendJson(res, 400, { ok: false, error: 'Valid email address is required.' });
    }

    const subject = `Airawat Website Inquiry${interest ? ' — ' + interest : ''}`;
    const messageLines = [
      `Name: ${name || '(not provided)'}`,
      `Email: ${email}`,
      `Interest: ${interest || '(general)'}`,
      `Source: ${sourcePage || '/'}`,
      idea ? `\n${idea}` : ''
    ].filter(Boolean);
    const messageText = messageLines.join('\n');

    // 1. Primary: ERPNext guest-whitelisted send_message endpoint
    try {
      const formBody = new URLSearchParams({
        sender: email,
        subject,
        message: messageText
      }).toString();

      const erpRes = await erpFetch('/api/method/erpnext.templates.utils.send_message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formBody,
        timeoutMs: 8000
      });

      if (erpRes.ok && !(erpRes.json && erpRes.json.exc)) {
        return sendJson(res, 200, { ok: true, delivered: true, provider: 'erpnext' });
      }
    } catch (_) {
      // Fall through to secondary delivery providers if ERPNext is temporarily unreachable
    }

    // 2. Secondary: Custom webhook
    const webhook = process.env.CONTACT_WEBHOOK_URL || '';
    if (webhook) {
      const r = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, interest, idea, sourcePage, receivedAt: new Date().toISOString() })
      });
      if (!r.ok) return sendJson(res, 502, { ok: false, error: 'Upstream delivery failed' });
      return sendJson(res, 200, { ok: true, delivered: true, provider: 'webhook' });
    }

    // 3. Tertiary: Resend API
    const resendKey = process.env.RESEND_API_KEY || '';
    if (resendKey) {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${resendKey}` },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || 'Airawat Website <onboarding@resend.dev>',
          to: [process.env.CONTACT_TO_EMAIL || 'office@airawat.org'],
          reply_to: email,
          subject,
          text: messageText
        })
      });
      if (!r.ok) return sendJson(res, 502, { ok: false, error: 'Email delivery failed' });
      return sendJson(res, 200, { ok: true, delivered: true, provider: 'resend' });
    }

    // 4. Honest fallback (never fake delivery)
    return sendJson(res, 200, { ok: true, delivered: false });
  } catch (err) {
    return sendJson(res, 500, { ok: false, error: err.message === 'Payload too large' ? 'Message is too large.' : 'Unable to process inquiry right now.' });
  }
};
