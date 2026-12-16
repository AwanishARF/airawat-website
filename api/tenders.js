/* ============================================================
   GET /api/tenders — Live Open Tenders Proxy (ERPNext)
   Requires server-side ERPNEXT_API_KEY + ERPNEXT_API_SECRET
   (ERPNext returns 403 PermissionError for guest Tender queries).
   ============================================================ */

const { sendJson, erpFetch, hasApiToken, toFileUrl } = require('./_erpnext');

function formatDate(isoDate) {
  if (!isoDate) return '';
  const m = String(isoDate).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return String(isoDate);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mo = months[parseInt(m[2], 10) - 1] || m[2];
  return `${parseInt(m[3], 10)} ${mo} ${m[1]}`;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Method not allowed' });

  if (!hasApiToken()) {
    return sendJson(res, 200, {
      ok: false,
      configured: false,
      error: 'ERPNext API credentials (ERPNEXT_API_KEY / ERPNEXT_API_SECRET) are required to fetch live tenders.'
    });
  }

  try {
    const fields = JSON.stringify([
      'name',
      'tender_title',
      'title',
      'status',
      'published_on',
      'closes_on',
      'closing_date',
      'nit_pdf',
      'document',
      'location'
    ]);
    const filters = JSON.stringify([['status', '=', 'Open']]);
    const qs = `fields=${encodeURIComponent(fields)}&filters=${encodeURIComponent(filters)}&order_by=${encodeURIComponent('creation desc')}&limit_page_length=50`;

    const erpRes = await erpFetch(`/api/resource/Tender%20Opening?${qs}`, {
      useAuth: true,
      timeoutMs: 8000
    });

    if (!erpRes.ok || !erpRes.json || !Array.isArray(erpRes.json.data)) {
      return sendJson(res, 502, {
        ok: false,
        configured: true,
        error: 'Could not fetch live tenders from ERPNext.',
        upstreamStatus: erpRes.status
      });
    }

    const tenders = erpRes.json.data
      .filter(t => String(t.status || '').toLowerCase() === 'open')
      .map(t => ({
        ref: String(t.name || '').trim(),
        title: String(t.tender_title || t.title || t.name || '').trim(),
        status: 'open',
        published: formatDate(t.published_on),
        closes: formatDate(t.closes_on || t.closing_date),
        loc: String(t.location || 'Kanpur').trim(),
        nit: toFileUrl(t.nit_pdf || t.document || '')
      }));

    return sendJson(
      res,
      200,
      { ok: true, configured: true, source: 'erpnext', count: tenders.length, tenders },
      'public, s-maxage=300, stale-while-revalidate=600'
    );
  } catch (err) {
    return sendJson(res, 502, {
      ok: false,
      configured: true,
      error: err.name === 'AbortError' ? 'Timed out fetching tenders.' : 'Unable to reach ERPNext right now.'
    });
  }
};
