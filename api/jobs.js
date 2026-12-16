/* ============================================================
   GET /api/jobs — Live Open Job Openings Proxy (ERPNext HRMS)
   Proxies https://airawat.org/api/resource/Job Opening (Open only)
   to avoid browser CORS blocks and attach JD PDF links.
   ============================================================ */

const { sendJson, erpFetch, hasApiToken, getFilesBaseUrl, toFileUrl } = require('./_erpnext');

// Verified public JD PDF filenames for known open roles when
// get_file_url_for_job_opening requires an API token.
const KNOWN_JD_FILES = {
  'HR-OPN-2026-0067': 'Sr.%20Operations%20Manager%20Kanpur.pdf',
  'HR-OPN-2026-0065': 'Web_Developer.pdf',
  'HR-OPN-2026-0064': 'Associate_AI_ML_Engineer.pdf',
  'HR-OPN-2026-0063': 'Data_Engineer_1.pdf',
  'HR-OPN-2026-0062': 'Frontend_Engineer.pdf',
  'HR-OPN-2026-0061': 'Associate_Project_Manager.pdf',
  'HR-OPN-2026-0060': 'Project_Manager_Kanpur.pdf'
};

function formatDeadline(isoDate) {
  if (!isoDate) return 'Open';
  const m = String(isoDate).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return String(isoDate);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mo = months[parseInt(m[2], 10) - 1] || m[2];
  return `${parseInt(m[3], 10)} ${mo} ${m[1]}`;
}

async function resolveJdUrl(jobRef) {
  if (hasApiToken()) {
    try {
      const r = await erpFetch(
        `/api/method/hrms.hr.doctype.job_opening.job_opening.get_file_url_for_job_opening?job_opening_name=${encodeURIComponent(jobRef)}`,
        { useAuth: true, timeoutMs: 4000 }
      );
      const url = r.ok && r.json && r.json.message ? r.json.message : '';
      if (url) return toFileUrl(url);
    } catch (_) {
      // Fall through to known public mapping
    }
  }
  const known = KNOWN_JD_FILES[jobRef];
  return known ? `${getFilesBaseUrl()}/${known}` : '';
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Method not allowed' });

  try {
    const fields = JSON.stringify([
      'name',
      'job_title',
      'location',
      'employment_type',
      'closes_on',
      'status',
      'department'
    ]);
    const filters = JSON.stringify([['status', '=', 'Open']]);
    const qs = `fields=${encodeURIComponent(fields)}&filters=${encodeURIComponent(filters)}&order_by=${encodeURIComponent('creation desc')}&limit_page_length=50`;

    const erpRes = await erpFetch(`/api/resource/Job%20Opening?${qs}`, {
      useAuth: hasApiToken(),
      timeoutMs: 8000
    });

    if (!erpRes.ok || !erpRes.json || !Array.isArray(erpRes.json.data)) {
      return sendJson(res, 502, {
        ok: false,
        error: 'Could not fetch live job openings from ERPNext.',
        upstreamStatus: erpRes.status
      });
    }

    const rows = erpRes.json.data.filter(j => String(j.status || '').toLowerCase() === 'open');
    const jobs = await Promise.all(rows.map(async j => {
      const ref = String(j.name || '').trim();
      const jd = await resolveJdUrl(ref);
      return {
        ref,
        title: String(j.job_title || ref).trim(),
        loc: String(j.location || 'Kanpur').trim(),
        type: String(j.employment_type || 'Full-time').trim(),
        dept: String(j.department || '').trim(),
        closes: formatDeadline(j.closes_on),
        closes_on: j.closes_on || null,
        status: 'open',
        jd
      };
    }));

    return sendJson(
      res,
      200,
      { ok: true, source: 'erpnext', count: jobs.length, jobs },
      'public, s-maxage=300, stale-while-revalidate=600'
    );
  } catch (err) {
    return sendJson(res, 502, {
      ok: false,
      error: err.name === 'AbortError' ? 'Timed out fetching job openings.' : 'Unable to reach ERPNext right now.'
    });
  }
};
