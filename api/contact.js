/* ============================================================
   POST /api/contact — Airawat Contact Us Form Endpoint
   Delivers inquiries via CONTACT_WEBHOOK_URL or RESEND_API_KEY
   when configured in Vercel env vars; otherwise responds with
   { ok: true, delivered: false } so the UI opens a pre-filled
   mailto:office@airawat.org fallback without faking delivery.
   ============================================================ */

function readBody(req) {
  return new Promise((resolve, reject) => {
    if (req.body && typeof req.body === 'object') return resolve(req.body);
    let raw = '';
    req.on('data', c => { raw += c; if (raw.length > 32768) req.destroy(); });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); }
      catch (_) { resolve({}); }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });
  try {
    const body = await readBody(req);
    const email = String(body.email || '').trim();
    const name = String(body.name || '').trim().slice(0, 120);
    const interest = String(body.interest || '').trim().slice(0, 120);
    const idea = String(body.idea || '').trim().slice(0, 1500);
    const sourcePage = String(body.source_page || '').trim().slice(0, 120);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return sendJson(res, 400, { error: 'Valid email address is required.' });
    }

    const webhook = process.env.CONTACT_WEBHOOK_URL || '';
    if (webhook) {
      const r = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, interest, idea, sourcePage, receivedAt: new Date().toISOString() })
      });
      if (!r.ok) return sendJson(res, 502, { error: 'Upstream delivery failed' });
      return sendJson(res, 200, { ok: true, delivered: true });
    }

    const resendKey = process.env.RESEND_API_KEY || '';
    if (resendKey) {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${resendKey}` },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || 'Airawat Website <onboarding@resend.dev>',
          to: [process.env.CONTACT_TO_EMAIL || 'office@airawat.org'],
          reply_to: email,
          subject: `Airawat Website Inquiry${interest ? ' — ' + interest : ''}`,
          text: `Name: ${name || '(not provided)'}\nEmail: ${email}\nInterest: ${interest || '(general)'}\nSource: ${sourcePage || '/'}\n${idea ? '\n' + idea : ''}`
        })
      });
      if (!r.ok) return sendJson(res, 502, { error: 'Email delivery failed' });
      return sendJson(res, 200, { ok: true, delivered: true });
    }

    return sendJson(res, 200, { ok: true, delivered: false });
  } catch (_) {
    return sendJson(res, 500, { error: 'Unable to process inquiry right now.' });
  }
};
