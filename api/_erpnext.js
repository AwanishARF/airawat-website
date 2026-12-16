/* ============================================================
   Shared ERPNext / Frappe Serverless Proxy Utilities
   Reads server-only environment variables; never exposed to client.
   ============================================================ */

const DEFAULT_ERPNEXT_BASE = 'https://airawat.org';

function getErpBaseUrl() {
  return (process.env.ERPNEXT_BASE_URL || DEFAULT_ERPNEXT_BASE).replace(/\/+$/, '');
}

function getFilesBaseUrl() {
  return (process.env.FILES_BASE_URL || `${getErpBaseUrl()}/files`).replace(/\/+$/, '');
}

function hasApiToken() {
  return Boolean(
    process.env.ERPNEXT_API_KEY &&
    process.env.ERPNEXT_API_SECRET &&
    process.env.ERPNEXT_API_KEY.trim() &&
    process.env.ERPNEXT_API_SECRET.trim()
  );
}

function getAuthHeaders() {
  if (!hasApiToken()) return {};
  return {
    Authorization: `token ${process.env.ERPNEXT_API_KEY.trim()}:${process.env.ERPNEXT_API_SECRET.trim()}`
  };
}

function readJsonBody(req, maxBytes = 4 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    if (req.body && typeof req.body === 'object') return resolve(req.body);
    if (typeof req.body === 'string') {
      try { return resolve(req.body ? JSON.parse(req.body) : {}); }
      catch (_) { return reject(new Error('Invalid JSON payload')); }
    }
    const chunks = [];
    let total = 0;
    req.on('data', chunk => {
      total += chunk.length;
      if (total > maxBytes) {
        req.destroy();
        reject(new Error('Payload too large'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); }
      catch (_) { reject(new Error('Invalid JSON payload')); }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data, cacheControl = 'no-store') {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', cacheControl);
  res.end(JSON.stringify(data));
}

async function erpFetch(apiPath, opts = {}) {
  const {
    method = 'GET',
    headers = {},
    body,
    useAuth = false,
    timeoutMs = 8000
  } = opts;

  const url = apiPath.startsWith('http')
    ? apiPath
    : `${getErpBaseUrl()}${apiPath.startsWith('/') ? '' : '/'}${apiPath}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const reqHeaders = {
    Accept: 'application/json',
    ...(useAuth ? getAuthHeaders() : {}),
    ...headers
  };

  try {
    const resp = await fetch(url, {
      method,
      headers: reqHeaders,
      body,
      signal: controller.signal
    });
    const text = await resp.text();
    let json = null;
    try { json = text ? JSON.parse(text) : null; } catch (_) {}
    return { ok: resp.ok, status: resp.status, json, text, headers: resp.headers };
  } finally {
    clearTimeout(timer);
  }
}

function toFileUrl(filePath) {
  if (!filePath) return '';
  if (/^https?:\/\//i.test(filePath)) return filePath;
  const clean = String(filePath).replace(/^\/+/, '');
  if (clean.startsWith('files/')) {
    return `${getErpBaseUrl()}/${clean}`;
  }
  return `${getFilesBaseUrl()}/${clean}`;
}

module.exports = {
  getErpBaseUrl,
  getFilesBaseUrl,
  hasApiToken,
  getAuthHeaders,
  readJsonBody,
  sendJson,
  erpFetch,
  toFileUrl
};
