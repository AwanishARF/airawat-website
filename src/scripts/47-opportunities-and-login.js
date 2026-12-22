(function(){
  const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
  const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ar='<svg><use href="#i-arrow"/></svg>';
  const pd=s=>{const [d,t]=s.split(' ');const [dd,mm,yy]=d.split('-');return new Date(`${yy}-${mm}-${dd}T${t||'23:59:00'}+05:30`);};
  const fmt=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Kolkata'});
  const tm=d=>d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Kolkata'});
  const now=new Date();
  const FILES_BASE = ((window.AirawatAPI && window.AirawatAPI.config && window.AirawatAPI.config.filesBaseUrl) || '__FILES_BASE_URL__').replace(/\/+$/, '') + '/';

  /* ================================ JOBS (/jobs) ================================ */
  let liveJobs = [
    {
      title: 'Senior Operations Manager',
      ref: 'HR-OPN-2026-0067',
      loc: 'Kanpur',
      type: 'Full-time',
      status: 'open',
      jd: FILES_BASE + 'Sr.%20Operations%20Manager%20Kanpur.pdf'
    }
  ];

  const jl = q('#jobsList');
  const jobsCountEl = q('#jobsN');

  function renderJobs(list){
    if(!jl) return;
    const openJobs = (list || []).filter(j => String(j.status || 'open').toLowerCase() === 'open');
    jl.innerHTML = openJobs.length
      ? openJobs.map(j => {
          const jdBtn = j.jd
            ? `<a class="btn btn-outline" href="${e(j.jd)}" target="_blank" rel="noopener">Job description (PDF) ${ar}</a>`
            : '';
          return `<article class="job"><div><span class="st open">Open</span><h3>${e(j.title)}</h3><div class="job-meta"><span><b>${e(j.loc || j.place || 'Kanpur')}</b></span><span>${e(j.type || 'Full-time')}</span><span>Ref. <b>${e(j.ref)}</b></span>${j.closes && j.closes !== 'Open' ? `<span>Closes <b>${e(j.closes)}</b></span>` : ''}</div></div><div class="job-act">${jdBtn}<a class="btn btn-primary" href="#job-apply" data-apply-job="${e(j.ref)}">Apply now ${ar}</a></div></article>`;
        }).join('')
      : `<p style="color:var(--muted);padding:24px 0">No open roles right now.</p>`;
    if(jobsCountEl) jobsCountEl.textContent = openJobs.length + (openJobs.length === 1 ? ' open role' : ' open roles');
  }

  async function loadJobs(){
    if(!jl) return;
    jl.innerHTML = `<p style="color:var(--muted);padding:24px 0">Loading open roles…</p>`;
    if(jobsCountEl) jobsCountEl.textContent = 'Loading…';

    if(!window.AirawatAPI){
      renderJobs(liveJobs);
      return;
    }

    const res = await window.AirawatAPI.getJobs();
    if(res.ok && Array.isArray(res.data.jobs)){
      liveJobs = res.data.jobs;
      renderJobs(liveJobs);
      if(typeof window.__syncJobApplyMeta === 'function') window.__syncJobApplyMeta();
      return;
    }

    jl.innerHTML = `<div style="padding:20px 0;color:var(--muted)"><p style="margin:0 0 12px">${e(res.error || 'Could not load live open roles right now.')}</p><button type="button" class="btn btn-outline" id="jobsRetryBtn">Retry</button></div>`;
    if(jobsCountEl) jobsCountEl.textContent = 'Unavailable';
    q('#jobsRetryBtn', jl)?.addEventListener('click', loadJobs);
  }

  if(jl) loadJobs();

  /* ================================ TENDERS (/tenders) ================================ */
  const VERIFIED_TENDERS = [
    {ref:'ARF/ARF/2025-26/0014',t:'High-end laptop, notebook (Q2)',a:'19-10-2026 12:28:26',b:'29-12-2026 12:28:26',docs:[['Tender document','GeM-Bidding-10056769.pdf']]}
  ];

  const tb = q('#tendersBody');
  const tendersCountEl = q('#tendersN');

  function renderFallbackTenders(){
    if(!tb) return;
    const openTenders = VERIFIED_TENDERS.filter(x => pd(x.b) > now).sort((a,b) => pd(b.b) - pd(a.b));
    tb.innerHTML = openTenders.length
      ? openTenders.map(x => `<tr><td class="ref">${e(x.ref)}</td><td class="ttl">${e(x.t)}${x.note ? `<span class="note">${e(x.note)}</span>` : ''}</td><td class="dt" data-l="Opens">${fmt(pd(x.a))}<small>${tm(pd(x.a))}</small></td><td class="dt" data-l="Closes">${fmt(pd(x.b))}<small>${tm(pd(x.b))}</small></td><td class="st-c"><span class="st open">Open</span></td><td class="docs">${x.docs.map(d => `<a href="${FILES_BASE + d[1]}" target="_blank" rel="noopener">${e(d[0])} (PDF) ${ar}</a>`).join('')}</td></tr>`).join('')
      : `<tr><td colspan="6" style="color:var(--muted)">No open tenders right now.</td></tr>`;
    if(tendersCountEl) tendersCountEl.textContent = openTenders.length + (openTenders.length === 1 ? ' open tender' : ' open tenders');
  }

  function renderLiveTenders(list){
    if(!tb) return;
    const openTenders = (list || []).filter(t => String(t.status || 'open').toLowerCase() === 'open');
    tb.innerHTML = openTenders.length
      ? openTenders.map(x => `<tr><td class="ref">${e(x.ref)}</td><td class="ttl">${e(x.title)}</td><td class="dt" data-l="Opens">${e(x.published || '—')}</td><td class="dt" data-l="Closes">${e(x.closes || '—')}</td><td class="st-c"><span class="st open">Open</span></td><td class="docs">${x.nit ? `<a href="${e(x.nit)}" target="_blank" rel="noopener">Tender document (PDF) ${ar}</a>` : '—'}</td></tr>`).join('')
      : `<tr><td colspan="6" style="color:var(--muted)">No open tenders right now.</td></tr>`;
    if(tendersCountEl) tendersCountEl.textContent = openTenders.length + (openTenders.length === 1 ? ' open tender' : ' open tenders');
  }

  async function loadTenders(){
    if(!tb) return;
    tb.innerHTML = `<tr><td colspan="6" style="color:var(--muted)">Loading open tenders…</td></tr>`;
    if(tendersCountEl) tendersCountEl.textContent = 'Loading…';

    if(!window.AirawatAPI){
      renderFallbackTenders();
      return;
    }

    const res = await window.AirawatAPI.getTenders();
    if(res.ok && Array.isArray(res.data.tenders)){
      renderLiveTenders(res.data.tenders);
      return;
    }

    // If ERPNext API credentials are not yet configured on the server, show verified open public tender
    if(res.data && res.data.configured === false){
      renderFallbackTenders();
      return;
    }

    tb.innerHTML = `<tr><td colspan="6" style="color:var(--muted)">${e(res.error || 'Could not load tenders right now.')} <button type="button" class="btn btn-outline" id="tendersRetryBtn" style="margin-left:10px;padding:6px 12px;font-size:12px">Retry</button></td></tr>`;
    if(tendersCountEl) tendersCountEl.textContent = 'Unavailable';
    q('#tendersRetryBtn', tb)?.addEventListener('click', loadTenders);
  }

  if(tb) loadTenders();

  /* ================================ OPPORTUNITIES DROPDOWN ================================ */
  const od=q('#oppDD');
  if(od){ const btn=od.querySelector('button'); const set=o=>{od.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);};
    btn.addEventListener('click',ev=>{ev.stopPropagation();set(!od.classList.contains('open'));});
    od.addEventListener('mouseenter',()=>set(true)); od.addEventListener('mouseleave',()=>set(false));
    document.addEventListener('click',ev=>{if(!od.contains(ev.target))set(false);});
    document.addEventListener('keydown',ev=>{if(ev.key==='Escape')set(false);});
    const mark=()=>{const r=(typeof state!=='undefined'&&state.cur)?state.cur:(typeof routeFromPath==='function'?routeFromPath(location.pathname):(location.hash||'#home').slice(1));set(false);od.classList.toggle('active',r==='jobs'||r==='job-apply'||r==='tenders');};
    window.addEventListener('routechange',mark); window.addEventListener('hashchange',mark); mark(); }

  /* ================================ EMPLOYEE LOGIN (/login) ================================ */
  const card=q('.lg-card');
  if(card){
    const msg=q('.lg-msg',card);
    const emailRe=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let loginBusy = false;

    const setErr=(inp,errId,text)=>{
      const bad=!!text;
      if(inp){ inp.toggleAttribute('aria-invalid',bad); inp.closest('.jf-f')?.classList.toggle('bad',bad); }
      const el=errId?q('#'+errId,card):null;
      if(el) el.textContent=text||'';
      return bad;
    };
    const clearAll=()=>{
      qa('input',card).forEach(i=>{ i.removeAttribute('aria-invalid'); i.closest('.jf-f')?.classList.remove('bad'); });
      qa('.jf-err',card).forEach(el=>{ el.textContent=''; });
      msg.textContent=''; msg.className='lg-msg';
    };
    const show=n=>{ qa('.lg-p',card).forEach(p=>p.classList.toggle('on',p.dataset.lp===n)); clearAll(); const f=q(`.lg-p[data-lp="${n}"] input`,card); if(f)f.focus(); };
    qa('[data-go-lp]',card).forEach(b=>b.addEventListener('click',()=>show(b.dataset.goLp)));
    const sb=q('.lg-show',card);
    if(sb) sb.addEventListener('click',()=>{ const i=q('#lg_p',card); const v=i.type==='password'; i.type=v?'text':'password'; sb.textContent=v?'Hide':'Show'; sb.setAttribute('aria-label',v?'Hide password':'Show password'); });

    const lgE=q('#lg_e',card), lgP=q('#lg_p',card), lgFE=q('#lg_fe',card);
    const valEmail=(inp,errId)=>{
      const v=(inp?.value||'').trim();
      if(!v) return setErr(inp,errId,'Email address is required.');
      if(!emailRe.test(v)) return setErr(inp,errId,'Please enter a valid email address.');
      return setErr(inp,errId,'');
    };
    const valPass=(inp,errId)=>{
      const v=(inp?.value||'');
      if(!v.trim()) return setErr(inp,errId,'Password is required.');
      if(v.length<4) return setErr(inp,errId,'Password must be at least 4 characters.');
      return setErr(inp,errId,'');
    };

    if(lgE){ lgE.addEventListener('blur',()=>valEmail(lgE,'lg_eErr')); lgE.addEventListener('input',()=>{ setErr(lgE,'lg_eErr',''); msg.textContent=''; msg.className='lg-msg'; }); }
    if(lgP){ lgP.addEventListener('blur',()=>valPass(lgP,'lg_pErr')); lgP.addEventListener('input',()=>{ setErr(lgP,'lg_pErr',''); msg.textContent=''; msg.className='lg-msg'; }); }
    if(lgFE){ lgFE.addEventListener('blur',()=>valEmail(lgFE,'lg_feErr')); lgFE.addEventListener('input',()=>{ setErr(lgFE,'lg_feErr',''); msg.textContent=''; msg.className='lg-msg'; }); }

    qa('.lg-p',card).forEach(f=>f.addEventListener('submit', async ev => {
      ev.preventDefault();
      if(loginBusy) return;
      msg.textContent=''; msg.className='lg-msg';

      if(f.dataset.lp==='login'){
        const badE=valEmail(lgE,'lg_eErr');
        const badP=valPass(lgP,'lg_pErr');
        if(badE || badP){
          msg.className='lg-msg err';
          msg.textContent='Please fix the highlighted fields above.';
          (badE?lgE:lgP).focus();
          return;
        }
        const submitBtn = f.querySelector('button[type="submit"]');
        const origHtml = submitBtn ? submitBtn.innerHTML : '';
        loginBusy = true;
        if(submitBtn){ submitBtn.disabled = true; submitBtn.textContent = 'Signing in…'; }

        try {
          const res = window.AirawatAPI
            ? await window.AirawatAPI.loginEmployee(lgE.value.trim(), lgP.value)
            : { ok: false, error: 'Authentication service is unavailable.' };

          if(res.ok && res.data && res.data.redirectUrl){
            msg.className='lg-msg';
            msg.textContent = `Welcome${res.data.user ? ', ' + res.data.user : ''}. Redirecting to Airawat workspace…`;
            window.location.href = res.data.redirectUrl;
            return;
          }

          lgE.setAttribute('aria-invalid','true'); lgE.closest('.jf-f')?.classList.add('bad');
          lgP.setAttribute('aria-invalid','true'); lgP.closest('.jf-f')?.classList.add('bad');
          msg.className='lg-msg err';
          msg.textContent = res.error || 'Incorrect email or password. Please check your Airawat employee credentials and try again.';
          lgP.focus();
        } finally {
          loginBusy = false;
          if(submitBtn){ submitBtn.disabled = false; submitBtn.innerHTML = origHtml; }
        }
      } else if(f.dataset.lp==='forgot'){
        const badFE=valEmail(lgFE,'lg_feErr');
        if(badFE){
          msg.className='lg-msg err';
          msg.textContent='Please enter a valid Airawat email address.';
          lgFE.focus();
          return;
        }
        if(!/@airawat\.org$/i.test(lgFE.value.trim())){
          setErr(lgFE,'lg_feErr','Please use your official @airawat.org email address.');
          msg.className='lg-msg err';
          msg.textContent='Only official @airawat.org employee accounts can reset passwords here.';
          lgFE.focus();
          return;
        }
        msg.className='lg-msg';
        msg.innerHTML='Password resets are handled on the official Airawat workspace. <a href="https://airawat.org/login#forgot" target="_blank" rel="noopener" style="text-decoration:underline;color:inherit">Open password reset →</a>';
      }
    }));
  }

  /* ================================ JOB APPLICATION (/jobs/apply) ================================ */
  const jaForm = q('#jaForm');
  if(jaForm){
    const MAX_RESUME_BYTES = 2 * 1024 * 1024; // 2 MB (matches ERPNext limit)
    const openingEl = q('#ja_opening');
    const fileEl = q('#ja_resume');
    const attachBtn = q('#jaAttachBtn');
    const fileNameEl = q('#jaFileName');
    const fileClearBtn = q('#jaFileClear');
    const statusBadge = q('#jaStatus');
    const formErr = q('#jaFormErr');
    const submitBtn = q('#jaSubmitBtn');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let captchaWidgetId = null;
    let captchaLoading = false;
    let jaSubmitting = false;

    function fileToBase64(file){
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Could not read resume file.'));
        reader.readAsDataURL(file);
      });
    }

    function renderRecaptcha(){
      const captchaBox = q('#jaCaptchaBox');
      const captchaErr = q('#ja_captchaErr');
      if(!captchaBox || captchaWidgetId !== null) return;
      if(window.grecaptcha && window.grecaptcha.enterprise && typeof window.grecaptcha.enterprise.render === 'function'){
        try {
          captchaWidgetId = window.grecaptcha.enterprise.render(captchaBox, {
            sitekey: captchaBox.dataset.sitekey,
            action: captchaBox.dataset.action || 'JOB_APPLY',
            callback: () => { if(captchaErr) captchaErr.textContent = ''; formErr.textContent = ''; },
            'expired-callback': () => { if(captchaErr) captchaErr.textContent = 'Verification expired. Please check the box again.'; }
          });
        } catch(e) {
          console.error('reCAPTCHA render error:', e);
        }
      }
    }

    function ensureRecaptcha(){
      const captchaBox = q('#jaCaptchaBox');
      if(!captchaBox || captchaWidgetId !== null) return;
      if(window.grecaptcha && window.grecaptcha.enterprise && typeof window.grecaptcha.enterprise.render === 'function'){ renderRecaptcha(); return; }
      if(captchaLoading) return;
      captchaLoading = true;
      window.__onAirawatRecaptchaLoad = () => renderRecaptcha();
      const s = document.createElement('script');
      // Use reCAPTCHA Enterprise API
      s.src = 'https://www.google.com/recaptcha/enterprise.js?onload=__onAirawatRecaptchaLoad&render=explicit';
      s.async = true;
      s.defer = true;
      document.head.appendChild(s);
    }

    function syncJobMeta(ref){
      const match = liveJobs.find(j => j.ref === ref) || liveJobs[0];
      const val = ref || (match && match.ref) || 'HR-OPN-2026-0067';
      if(openingEl) openingEl.value = val;
      const hiddenEl = q('#ja_opening_val'); if(hiddenEl) hiddenEl.value = val;
      if(match){
        const rt = q('#jaRoleTitle'), rr = q('#jaRoleRef'), rl = q('#jaRoleLoc'), jd = q('#jaJdLink');
        if(rt) rt.textContent = match.title;
        if(rr) rr.textContent = 'Ref. ' + match.ref;
        if(rl) rl.textContent = (match.loc || match.place || 'Kanpur') + ' · ' + (match.type || 'Full-time');
        if(jd){
          if(match.jd){ jd.href = match.jd; jd.hidden = false; }
          else { jd.hidden = true; }
        }
      }
    }

    function syncJobFromUrl(){
      const params = new URLSearchParams(location.search);
      syncJobMeta(params.get('job'));
    }
    window.__syncJobApplyMeta = syncJobFromUrl;

    document.addEventListener('click', ev => {
      const btn = ev.target.closest('a[data-apply-job]');
      if(!btn) return;
      const ref = btn.dataset.applyJob;
      syncJobMeta(ref);
      setTimeout(() => {
        try { history.replaceState(null, '', '/jobs/apply?job=' + encodeURIComponent(ref)); } catch(_) {}
        ensureRecaptcha();
      }, 20);
    });

    const onRouteApply = () => {
      const r = (typeof state !== 'undefined' && state.cur) || '';
      if(r === 'job-apply' || location.pathname.startsWith('/jobs/apply')){
        syncJobFromUrl();
        ensureRecaptcha();
      }
    };
    window.addEventListener('routechange', onRouteApply);
    onRouteApply();

    if(attachBtn && fileEl){
      attachBtn.addEventListener('click', () => fileEl.click());
      fileEl.addEventListener('change', () => {
        const f = fileEl.files && fileEl.files[0];
        if(!f){
          fileNameEl.textContent = 'PDF, DOC, DOCX · max 2 MB';
          fileClearBtn.hidden = true;
          return;
        }
        if(f.size > MAX_RESUME_BYTES){
          fileEl.value = '';
          fileNameEl.textContent = 'PDF, DOC, DOCX · max 2 MB';
          fileClearBtn.hidden = true;
          setJaErr(fileEl, 'ja_resumeErr', 'Resume file must be 2 MB or smaller.');
          return;
        }
        fileNameEl.textContent = f.name + ' (' + (f.size / 1024).toFixed(0) + ' KB)';
        fileClearBtn.hidden = false;
        setJaErr(fileEl, 'ja_resumeErr', '');
      });
    }
    if(fileClearBtn && fileEl){
      fileClearBtn.addEventListener('click', () => {
        fileEl.value = '';
        fileNameEl.textContent = 'PDF, DOC, DOCX · max 2 MB';
        fileClearBtn.hidden = true;
      });
    }

    function setJaErr(el, errId, msg){
      const bad = !!msg;
      if(el){ el.toggleAttribute('aria-invalid', bad); el.closest('.ja-f')?.classList.toggle('bad', bad); }
      const sp = q('#' + errId);
      if(sp) sp.textContent = msg || '';
      return bad;
    }

    function isAtLeast18(dobStr){
      const m = String(dobStr || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if(!m) return false;
      const y = Number(m[1]), mo = Number(m[2]) - 1, d = Number(m[3]);
      const birth = new Date(y, mo, d);
      if(birth.getFullYear() !== y || birth.getMonth() !== mo || birth.getDate() !== d) return false;
      const today = new Date();
      let age = today.getFullYear() - y;
      const md = today.getMonth() - mo;
      if(md < 0 || (md === 0 && today.getDate() < d)) age--;
      return age >= 18;
    }

    const dobEl = q('#ja_dob');
    const dobTextEl = q('#ja_dobText');
    const calWrap = q('#jaCal');
    const calBtn = q('#jaCalBtn');
    const calPop = q('#jaCalPop');
    const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

    function formatDisplayDate(iso){
      const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
      return m ? `${m[3]}/${m[2]}/${m[1]}` : '';
    }

    function parseTypedDate(str){
      const clean = String(str || '').trim();
      const m = clean.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
      if(!m) return null;
      const d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]);
      const dt = new Date(y, mo - 1, d);
      if(dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
      return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }

    function checkDob(){
      if(!dobEl) return false;
      const target = dobTextEl || dobEl;
      if(!dobEl.value){
        if(dobTextEl && dobTextEl.value.trim()){
          return setJaErr(target, 'ja_dobErr', 'Enter a valid date in DD/MM/YYYY format.');
        }
        return setJaErr(target, 'ja_dobErr', 'Date of birth is required.');
      }
      if(!isAtLeast18(dobEl.value)) return setJaErr(target, 'ja_dobErr', 'Applicant must be at least 18 years old.');
      return setJaErr(target, 'ja_dobErr', '');
    }

    if(calWrap && calPop && dobEl && dobTextEl){
      const today = new Date();
      const maxYear = today.getFullYear() - 18;
      const minYear = 1945;
      let viewY = Math.min(2000, maxYear);
      let viewM = today.getMonth();

      function closeCal(){
        calWrap.classList.remove('open');
        calPop.hidden = true;
        dobTextEl.setAttribute('aria-expanded', 'false');
      }

      function renderCal(){
        const firstDay = new Date(viewY, viewM, 1).getDay();
        const daysInMonth = new Date(viewY, viewM + 1, 0).getDate();
        const prevDays = new Date(viewY, viewM, 0).getDate();
        const selIso = dobEl.value;
        const maxDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());

        let mOpts = MONTHS.map((mn, i) => `<option value="${i}"${i === viewM ? ' selected' : ''}>${mn.slice(0,3)}</option>`).join('');
        let yOpts = '';
        for(let y = maxYear; y >= minYear; y--){
          yOpts += `<option value="${y}"${y === viewY ? ' selected' : ''}>${y}</option>`;
        }

        const cells = [];
        for(let i = firstDay - 1; i >= 0; i--){
          const d = prevDays - i;
          const dt = new Date(viewY, viewM - 1, d);
          const iso = `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
          const dis = dt > maxDate;
          cells.push(`<button type="button" class="ja-cal-day out${selIso===iso?' sel':''}" data-iso="${iso}"${dis?' disabled':''}>${d}</button>`);
        }
        for(let d = 1; d <= daysInMonth; d++){
          const dt = new Date(viewY, viewM, d);
          const iso = `${viewY}-${String(viewM+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
          const dis = dt > maxDate;
          cells.push(`<button type="button" class="ja-cal-day${selIso===iso?' sel':''}" data-iso="${iso}"${dis?' disabled':''}>${d}</button>`);
        }
        const rem = (7 - (cells.length % 7)) % 7;
        for(let d = 1; d <= rem; d++){
          const dt = new Date(viewY, viewM + 1, d);
          const iso = `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
          const dis = dt > maxDate;
          cells.push(`<button type="button" class="ja-cal-day out${selIso===iso?' sel':''}" data-iso="${iso}"${dis?' disabled':''}>${d}</button>`);
        }

        calPop.innerHTML = `<div class="ja-cal-head"><div class="ja-cal-sels"><select class="ja-cal-sel" data-cal="m" aria-label="Month">${mOpts}</select><select class="ja-cal-sel" data-cal="y" aria-label="Year">${yOpts}</select></div><div class="ja-cal-nav"><button type="button" data-cal="prev" aria-label="Previous month"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg></button><button type="button" data-cal="next" aria-label="Next month"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></button></div></div><div class="ja-cal-wk"><span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span></div><div class="ja-cal-grid">${cells.join('')}</div><div class="ja-cal-foot"><span>18+ years required</span><button type="button" class="ja-cal-clr" data-cal="clear">Clear</button></div>`;
      }

      function openCal(){
        if(dobEl.value){
          const m = dobEl.value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
          if(m){ viewY = Math.min(maxYear, Math.max(minYear, Number(m[1]))); viewM = Number(m[2]) - 1; }
        }
        renderCal();
        calWrap.classList.add('open');
        calPop.hidden = false;
        dobTextEl.setAttribute('aria-expanded', 'true');
      }

      calBtn?.addEventListener('click', ev => {
        ev.stopPropagation();
        if(calPop.hidden) openCal(); else closeCal();
      });
      dobTextEl.addEventListener('click', ev => {
        ev.stopPropagation();
        if(calPop.hidden) openCal();
      });
      dobTextEl.addEventListener('input', () => {
        const parsed = parseTypedDate(dobTextEl.value);
        dobEl.value = parsed || '';
        setJaErr(dobTextEl, 'ja_dobErr', '');
      });
      dobTextEl.addEventListener('blur', () => {
        const parsed = parseTypedDate(dobTextEl.value);
        if(parsed){ dobEl.value = parsed; dobTextEl.value = formatDisplayDate(parsed); }
        if(dobTextEl.value.trim()) checkDob();
      });

      calPop.addEventListener('click', ev => {
        ev.stopPropagation();
        const btn = ev.target.closest('button');
        if(!btn) return;
        if(btn.dataset.iso){
          dobEl.value = btn.dataset.iso;
          dobTextEl.value = formatDisplayDate(btn.dataset.iso);
          checkDob();
          closeCal();
          dobTextEl.focus();
          return;
        }
        if(btn.dataset.cal === 'prev'){
          viewM--; if(viewM < 0){ viewM = 11; viewY = Math.max(minYear, viewY - 1); }
          renderCal();
        } else if(btn.dataset.cal === 'next'){
          viewM++; if(viewM > 11){ viewM = 0; viewY = Math.min(maxYear, viewY + 1); }
          renderCal();
        } else if(btn.dataset.cal === 'clear'){
          dobEl.value = '';
          dobTextEl.value = '';
          setJaErr(dobTextEl, 'ja_dobErr', '');
          closeCal();
        }
      });
      calPop.addEventListener('change', ev => {
        const sel = ev.target.closest('select[data-cal]');
        if(!sel) return;
        if(sel.dataset.cal === 'm') viewM = Number(sel.value);
        if(sel.dataset.cal === 'y') viewY = Number(sel.value);
        renderCal();
      });
      document.addEventListener('click', ev => { if(!calWrap.contains(ev.target)) closeCal(); });
      document.addEventListener('keydown', ev => { if(ev.key === 'Escape') closeCal(); });
    }

    function clearJaErrors(){
      qa('.ja-f', jaForm).forEach(f => f.classList.remove('bad'));
      qa('.ja-err', jaForm).forEach(s => { s.textContent = ''; });
      qa('input, select', jaForm).forEach(i => i.removeAttribute('aria-invalid'));
      formErr.textContent = '';
    }

    qa('input, select', jaForm).forEach(inp => {
      inp.addEventListener('input', () => {
        inp.removeAttribute('aria-invalid');
        inp.closest('.ja-f')?.classList.remove('bad');
        const desc = inp.getAttribute('aria-describedby');
        if(desc){ const sp = q('#' + desc); if(sp) sp.textContent = ''; }
        formErr.textContent = '';
      });
    });

    /* Custom sleek dropdowns (.ja-dd) for Employment Status & Country Code */
    const dds = qa('.ja-dd', jaForm);
    function closeAllDds(except){
      dds.forEach(d => {
        if(d === except) return;
        d.classList.remove('open');
        const b = d.querySelector('.ja-dd-btn'), m = d.querySelector('.ja-dd-menu');
        if(b) b.setAttribute('aria-expanded', 'false');
        if(m) m.hidden = true;
      });
    }
    function resetCustomDds(){
      dds.forEach(d => {
        const key = d.dataset.jaDd;
        const inp = d.querySelector('input[type="hidden"]'), btn = d.querySelector('.ja-dd-btn'), valEl = d.querySelector('.ja-dd-val');
        const opts = qa('.ja-dd-menu li', d);
        if(key === 'cc'){
          if(inp) inp.value = '+91';
          if(valEl) valEl.textContent = '+91 (IN)';
          if(btn) btn.classList.remove('is-placeholder');
          opts.forEach(o => o.setAttribute('aria-selected', String(o.dataset.v === '+91')));
        } else {
          if(inp) inp.value = '';
          if(valEl) valEl.textContent = 'Select status';
          if(btn) btn.classList.add('is-placeholder');
          opts.forEach(o => o.setAttribute('aria-selected', 'false'));
        }
      });
    }
    dds.forEach(d => {
      const btn = d.querySelector('.ja-dd-btn'), menu = d.querySelector('.ja-dd-menu'), valEl = d.querySelector('.ja-dd-val'), inp = d.querySelector('input[type="hidden"]');
      if(!btn || !menu) return;
      btn.addEventListener('click', ev => {
        ev.stopPropagation();
        const willOpen = !d.classList.contains('open');
        closeAllDds(d);
        d.classList.toggle('open', willOpen);
        btn.setAttribute('aria-expanded', String(willOpen));
        menu.hidden = !willOpen;
      });
      menu.addEventListener('click', ev => {
        const li = ev.target.closest('li[role="option"]');
        if(!li) return;
        const v = li.dataset.v || '';
        if(inp){ inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); }
        if(valEl) valEl.textContent = li.textContent.trim();
        btn.classList.toggle('is-placeholder', !v);
        qa('li[role="option"]', menu).forEach(o => o.setAttribute('aria-selected', String(o === li)));
        d.closest('.ja-f')?.classList.remove('bad');
        const errEl = d.closest('.ja-f')?.querySelector('.ja-err'); if(errEl) errEl.textContent = '';
        closeAllDds(null);
        btn.focus();
      });
    });
    document.addEventListener('click', () => closeAllDds(null));
    document.addEventListener('keydown', ev => { if(ev.key === 'Escape') closeAllDds(null); });

    q('#jaDiscardBtn')?.addEventListener('click', () => {
      jaForm.reset();
      resetCustomDds();
      clearJaErrors();
      if(fileNameEl) fileNameEl.textContent = 'PDF, DOC, DOCX · max 2 MB';
      if(fileClearBtn) fileClearBtn.hidden = true;
      if(window.grecaptcha && window.grecaptcha.enterprise && captchaWidgetId !== null){ try { window.grecaptcha.enterprise.reset(captchaWidgetId); } catch(_) {} }
      if(typeof go === 'function') go('jobs'); else location.hash = 'jobs';
    });

    q('#jaNewBtn')?.addEventListener('click', () => {
      jaForm.reset();
      resetCustomDds();
      clearJaErrors();
      if(fileNameEl) fileNameEl.textContent = 'PDF, DOC, DOCX · max 2 MB';
      if(fileClearBtn) fileClearBtn.hidden = true;
      if(statusBadge){ statusBadge.textContent = 'Not Saved'; statusBadge.classList.remove('saved'); }
      if(window.grecaptcha && window.grecaptcha.enterprise && captchaWidgetId !== null){ try { window.grecaptcha.enterprise.reset(captchaWidgetId); } catch(_) {} }
      q('#jaOk').hidden = true;
      q('#jaFields').hidden = false;
      q('#ja_email')?.focus();
    });

    jaForm.addEventListener('submit', async ev => {
      ev.preventDefault();
      if(jaSubmitting) return;
      clearJaErrors();
      let firstBad = null;
      const fail = (el, errId, msg) => { setJaErr(el, errId, msg); if(!firstBad) firstBad = el; };

      const email = q('#ja_email'), name = q('#ja_name'), dob = q('#ja_dob'), addr = q('#ja_addr');
      const cc = q('#ja_cc'), mobile = q('#ja_mobile'), qual = q('#ja_qual'), exp = q('#ja_exp');
      const emp = q('#ja_emp'), notice = q('#ja_notice'), cctc = q('#ja_cctc'), ectc = q('#ja_ectc');

      if(!email.value.trim()) fail(email, 'ja_emailErr', 'Email address is required.');
      else if(!emailRe.test(email.value.trim())) fail(email, 'ja_emailErr', 'Please enter a valid email address.');

      if(!name.value.trim() || name.value.trim().length < 2) fail(name, 'ja_nameErr', 'Applicant name is required.');
      const dobTarget = q('#ja_dobText') || dob;
      if(!dob.value){
        fail(dobTarget, 'ja_dobErr', (dobTextEl && dobTextEl.value.trim()) ? 'Enter a valid date in DD/MM/YYYY format.' : 'Date of birth is required.');
      } else if(!isAtLeast18(dob.value)){
        fail(dobTarget, 'ja_dobErr', 'Applicant must be at least 18 years old.');
      }
      if(!addr.value.trim() || addr.value.trim().length < 5) fail(addr, 'ja_addrErr', 'Present residential address is required.');
      if(!mobile.value.trim() || !/^\d{7,15}$/.test(mobile.value.replace(/[\s-]/g, ''))) fail(mobile, 'ja_mobileErr', 'Enter a valid 7 to 15 digit mobile number.');
      if(!qual.value.trim()) fail(qual, 'ja_qualErr', 'Highest qualification is required.');
      if(!exp.value.trim() || !/^\d{1,2}(\.\d{1,2})?$/.test(exp.value.trim())) fail(exp, 'ja_expErr', 'Enter experience in yy.mm format (e.g. 05.06).');
      if(!fileEl.files || !fileEl.files.length) fail(attachBtn, 'ja_resumeErr', 'Please attach your resume (PDF, DOC, or DOCX · max 2 MB).');
      else if(fileEl.files[0].size > MAX_RESUME_BYTES) fail(attachBtn, 'ja_resumeErr', 'Resume file must be 2 MB or smaller.');
      if(!emp.value) fail(q('#ja_empBtn') || emp, 'ja_empErr', 'Please select your current employment status.');
      if(!ectc.value.trim() || Number(ectc.value) <= 0) fail(ectc, 'ja_ectcErr', 'Expected CTC (in Lakhs) is required.');

      const captchaBox = q('#jaCaptchaBox');
      const captchaErr = q('#ja_captchaErr');
      const captchaToken = (window.grecaptcha && window.grecaptcha.enterprise && captchaWidgetId !== null) ? window.grecaptcha.enterprise.getResponse(captchaWidgetId) : '';
      if(!captchaToken){
        if(captchaErr) captchaErr.textContent = 'Please complete the Google reCAPTCHA verification before submitting.';
        if(!firstBad) firstBad = captchaBox;
      }

      if(firstBad){
        formErr.textContent = 'Please complete all required fields and verify the Google reCAPTCHA above.';
        if(firstBad.focus) firstBad.focus();
        firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      jaSubmitting = true;
      const origHtml = submitBtn ? submitBtn.innerHTML : '';
      if(submitBtn){ submitBtn.disabled = true; submitBtn.textContent = 'Submitting…'; }

      try {
        const resumeFile = fileEl.files[0];
        const resumeBase64 = await fileToBase64(resumeFile);
        const payload = {
          job_title: (openingEl && openingEl.value) || (q('#ja_opening_val')?.value) || '',
          email_id: email.value.trim(),
          applicant_name: name.value.trim(),
          date_of_birth: dob.value,
          address: addr.value.trim(),
          phone_number: `${(cc && cc.value) || '+91'}-${mobile.value.replace(/[\s-]/g, '')}`,
          qualification: qual.value.trim(),
          total_experience_in_years: exp.value.trim(),
          current_employment_status: emp.value,
          current_ctc: cctc ? cctc.value.trim() : '',
          expected_ctc: ectc.value.trim(),
          notice_period: notice ? notice.value.trim() : '',
          resume_filename: resumeFile.name,
          resume_base64: resumeBase64,
          recaptcha_token: captchaToken
        };

        const res = window.AirawatAPI
          ? await window.AirawatAPI.submitJobApplication(payload)
          : { ok: false, error: 'Application service is unavailable.' };

        if(res.ok){
          if(statusBadge){ statusBadge.textContent = 'Submitted'; statusBadge.classList.add('saved'); }
          q('#jaFields').hidden = true;
          q('#jaOk').hidden = false;
          q('#jaOkTitle').textContent = `Thank you, ${name.value.trim().split(/\s+/)[0]}. Your application has been submitted.`;
          q('#jaOkSub').textContent = `Reference: ${payload.job_title}${res.data && res.data.id ? ' · Application ID: ' + res.data.id : ''} · We have recorded your application for review and will reach out to ${payload.email_id} if shortlisted.`;
          return;
        }

        // Honest error handling — preserve form inputs and show official ERPNext fallback link if available
        const fb = res.data && res.data.fallbackUrl;
        formErr.innerHTML = e(res.error || 'Could not submit your application right now. Please try again.')
          + (fb ? ` <a href="${e(fb)}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:600;color:inherit">Submit on airawat.org portal →</a>` : '');
        if(window.grecaptcha && window.grecaptcha.enterprise && captchaWidgetId !== null){ try { window.grecaptcha.enterprise.reset(captchaWidgetId); } catch(_) {} }
      } catch(err){
        formErr.textContent = (err && err.message) || 'Could not submit your application right now. Please try again.';
      } finally {
        jaSubmitting = false;
        if(submitBtn){ submitBtn.disabled = false; submitBtn.innerHTML = origHtml; }
      }
    });
  }
})();
