/* ============================================================
   POST /api/auth/login — Airawat Employee Login Proxy (ERPNext)
   Authenticates against https://airawat.org/api/method/login
   server-side (avoiding browser CORS blocks).
   ============================================================ */

const { readJsonBody, sendJson, erpFetch, getErpBaseUrl } = require('../_erpnext');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Method not allowed' });

  try {
    const body = await readJsonBody(req, 8192);
    const email = String(body.email || body.usr || '').trim();
    const password = String(body.password || body.pwd || '');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return sendJson(res, 400, { ok: false, error: 'Please enter a valid Airawat email address.' });
    }
    if (!password || password.length < 4) {
      return sendJson(res, 400, { ok: false, error: 'Please enter your password.' });
    }

    const erpRes = await erpFetch('/api/method/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usr: email, pwd: password }),
      timeoutMs: 8000
    });

    if (erpRes.ok && erpRes.json && erpRes.json.message === 'Logged In') {
      const redirectUrl = (process.env.ERPNEXT_POST_LOGIN_URL || `${getErpBaseUrl()}/app`).trim();
      return sendJson(res, 200, {
        ok: true,
        user: erpRes.json.full_name || email,
        redirectUrl
      });
    }

    if (erpRes.status === 401 || erpRes.status === 403) {
      return sendJson(res, 401, {
        ok: false,
        error: 'Incorrect email or password. Please check your Airawat employee credentials and try again.'
      });
    }

    return sendJson(res, 502, {
      ok: false,
      error: 'Authentication service is temporarily unavailable. Please try again in a moment.'
    });
  } catch (err) {
    return sendJson(res, 502, {
      ok: false,
      error: err.name === 'AbortError'
        ? 'Login request timed out. Please try again.'
        : 'Unable to reach Airawat authentication service right now.'
    });
  }
};
