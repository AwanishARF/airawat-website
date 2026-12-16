/* ================================ API SERVICE LAYER ================================
   Centralized client for all Airawat serverless proxy endpoints (/api/*).
   - Same-origin requests only (avoids browser CORS blocks against ERPNext).
   - Never contains secrets or API keys; server env vars stay on the server.
   - Normalized { ok, status, data, error } return shape with request timeout.
   =================================================================================== */
(function(){
  const DEFAULT_TIMEOUT_MS = 12000;

  const config = Object.freeze({
    siteUrl: '__SITE_URL__',
    filesBaseUrl: '__FILES_BASE_URL__',
    platformVideoUrl: '__PLATFORM_VIDEO_URL__',
    propertyTaxVideoUrl: '__PROPERTY_TAX_VIDEO_URL__'
  });

  async function request(path, opts = {}){
    const { method = 'GET', body, timeoutMs = DEFAULT_TIMEOUT_MS } = opts;
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

    try {
      const headers = { Accept: 'application/json' };
      const init = { method, headers };
      if(controller) init.signal = controller.signal;
      if(body !== undefined){
        headers['Content-Type'] = 'application/json';
        init.body = JSON.stringify(body);
      }
      const resp = await fetch(path, init);
      const data = await resp.json().catch(() => null);
      return {
        ok: resp.ok && (!data || data.ok !== false),
        status: resp.status,
        data: data || {},
        error: (data && data.error) || (!resp.ok ? `Request failed (${resp.status})` : '')
      };
    } catch(err){
      return {
        ok: false,
        status: 0,
        data: {},
        error: err && err.name === 'AbortError'
          ? 'The request timed out. Please try again.'
          : 'Network error. Please check your connection and try again.'
      };
    } finally {
      if(timer) clearTimeout(timer);
    }
  }

  function toYouTubeEmbed(url){
    if(!url || !/^https?:\/\//i.test(url)) return '';
    try {
      const u = new URL(url);
      let id = '';
      if(u.hostname.includes('youtu.be')) id = u.pathname.replace(/^\/+/, '').split('/')[0];
      else if(u.pathname.startsWith('/embed/')) id = u.pathname.split('/embed/')[1].split('/')[0];
      else id = u.searchParams.get('v') || '';
      if(!id) return '';
      return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&modestbranding=1`;
    } catch(_){ return ''; }
  }

  // Optional YouTube embed activation for Platform walkthrough when PLATFORM_VIDEO_URL is configured
  function initPlatformYouTube(){
    const embed = toYouTubeEmbed(config.platformVideoUrl);
    if(!embed) return;
    const frame = document.querySelector('#platform .pvid-frame, [data-route="platform"] .pvid-frame');
    if(!frame || frame.querySelector('iframe')) return;
    frame.innerHTML = `<iframe src="${embed}" title="AirawatOS Platform Walkthrough" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width:100%;height:100%;border:0;display:block"></iframe>`;
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPlatformYouTube);
  else initPlatformYouTube();

  window.AirawatAPI = Object.freeze({
    config,
    request,
    getJobs: () => request('/api/jobs'),
    getTenders: () => request('/api/tenders'),
    submitContact: payload => request('/api/contact', { method: 'POST', body: payload }),
    submitJobApplication: payload => request('/api/job-apply', { method: 'POST', body: payload, timeoutMs: 20000 }),
    loginEmployee: (email, password) => request('/api/auth/login', { method: 'POST', body: { email, password } })
  });
})();
