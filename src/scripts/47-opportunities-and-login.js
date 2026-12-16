(function(){
  const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
  const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ar='<svg><use href="#i-arrow"/></svg>';
  const pd=s=>{const [d,t]=s.split(' ');const [dd,mm,yy]=d.split('-');return new Date(`${yy}-${mm}-${dd}T${t||'23:59:00'}+05:30`);};
  const fmt=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Kolkata'});
  const tm=d=>d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Kolkata'});
  const now=new Date();

  /* Jobs: show only open roles */
  const JOBS=[{title:'Senior Operations Manager',ref:'HR-OPN-2026-0067',place:'Kanpur',type:'Full-time',open:true,
    jd:'https://airawat.org/files/Sr.%20Operations%20Manager%20Kanpur.pdf'}];
  const jl=q('#jobsList');
  if(jl){
    const openJobs=JOBS.filter(j=>j.open);
    jl.innerHTML=openJobs.length
      ? openJobs.map(j=>`<article class="job"><div><span class="st open">Open</span><h3>${e(j.title)}</h3><div class="job-meta"><span><b>${e(j.place)}</b></span><span>${e(j.type)}</span><span>Ref. <b>${e(j.ref)}</b></span></div></div><div class="job-act"><a class="btn btn-outline" href="${j.jd}" target="_blank" rel="noopener">Job description (PDF) ${ar}</a><a class="btn btn-primary" href="#job-apply" data-apply-job="${e(j.ref)}">Apply now ${ar}</a></div></article>`).join('')
      : `<p style="color:var(--muted);padding:24px 0">No open roles right now.</p>`;
    q('#jobsN').textContent=openJobs.length+(openJobs.length===1?' open role':' open roles');
  }

  /* Tenders: show only open tenders */
  const F='https://airawat.org/files/';
  const TENDERS=[
    {ref:'ARF/ARF/2025-26/0014',t:'High-end laptop, notebook (Q2)',a:'19-10-2026 12:28:26',b:'29-12-2026 12:28:26',docs:[['Tender document','GeM-Bidding-10056769.pdf']]},
    {ref:'ARF/ARF/2025-26/0013',t:'Continuous Ambient Air Quality Monitoring System, sensor based (Q3)',a:'10-07-2026 18:00:00',b:'10-09-2026 18:30:00',docs:[['Tender document','GeM-Bidding-9476763.pdf']]},
    {ref:'ARF/ARF/2025-26/0012',t:'High-end laptop, notebook (Q2)',a:'29-05-2026 11:30:00',b:'29-08-2026 11:30:00',docs:[['Tender document','GeM-Bidding-9332459.pdf']]},
    {ref:'ARF/ARF/2025-26/0011',t:'Design, supply, installation, commissioning and maintenance of grid-connected ground-mounted solar power plants; design, installation and maintenance of an educational lab or centre; and design, supply, installation, commissioning and maintenance of grid-connected rooftop solar power plants',a:'26-05-2026 19:00:57',b:'26-08-2026 19:00:00',docs:[['Tender document','GeM-Bidding-9286691%20(1).pdf']]},
    {ref:'ARF/ARF/2025-26/0010',t:'Micro UAV as per MHA QR; drone or UAV with customised payload; surveillance drone or UAV (V2); hand-held brush cutter (V2)',a:'06-04-2026 10:30:00',b:'06-07-2026 10:30:00',docs:[['Tender document','GeM-Bidding-9124214.pdf']]},
    {ref:'ARF/ARF/2025-26/0009',t:'Custom bid for cloud-based video conferencing services 2.0; data warehousing services (on-premise or cloud); managed services for cloud',a:'20-03-2026 11:06:34',b:'20-06-2026 11:06:34',docs:[['Tender document','GeM-Bidding-9053259.pdf']]},
    {ref:'ARF/MON/2025-26/0002',t:'Testing, co-location and calibration services for 330 IoT-based ambient air quality monitoring devices against US-EPA FEM/FRM reference monitors',a:'11-03-2026 18:00:00',b:'22-04-2026 16:00:00',note:'Bid end date revised from 1 Apr 2026 to 22 Apr 2026, 16:00, by corrigendum.',docs:[['Corrigendum','calibration330%20corrigendum%20notice.pdf'],['Notice inviting tender','NIT%20for%20Testing_330device_270126..pdf']]},
    {ref:'ARF/ARF/2025-26/0006',t:'Continuous Ambient Air Quality Monitoring System, sensor based (Q3)',a:'05-02-2026 12:30:00',b:'05-05-2026 11:30:00',docs:[['Tender document','GeM-Bidding-8840988.pdf']]},
    {ref:'ARF/MON/2025-26/0001',t:'Supply, deployment and maintenance of an IoT-based air quality monitoring network in Delhi NCT',a:'03-06-2025 13:00:00',b:'14-06-2025 18:00:00',docs:[['Tender document','AQM%20Tender.pdf']]}];
  const tb=q('#tendersBody');
  if(tb){
    const openTenders=TENDERS.filter(x=>pd(x.b)>now).sort((a,b)=>pd(b.b)-pd(a.b));
    tb.innerHTML=openTenders.length?openTenders.map(x=>`<tr><td class="ref">${e(x.ref)}</td><td class="ttl">${e(x.t)}${x.note?`<span class="note">${e(x.note)}</span>`:''}</td><td class="dt" data-l="Opens">${fmt(pd(x.a))}<small>${tm(pd(x.a))}</small></td><td class="dt" data-l="Closes">${fmt(pd(x.b))}<small>${tm(pd(x.b))}</small></td><td class="st-c"><span class="st open">Open</span></td><td class="docs">${x.docs.map(d=>`<a href="${F+d[1]}" target="_blank" rel="noopener">${e(d[0])} (PDF) ${ar}</a>`).join('')}</td></tr>`).join('')
      :`<tr><td colspan="6" style="color:var(--muted)">No open tenders right now.</td></tr>`;
    q('#tendersN').textContent=openTenders.length+(openTenders.length===1?' open tender':' open tenders');
  }

  /* Opportunities dropdown */
  const od=q('#oppDD');
  if(od){ const btn=od.querySelector('button'); const set=o=>{od.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);};
    btn.addEventListener('click',ev=>{ev.stopPropagation();set(!od.classList.contains('open'));});
    od.addEventListener('mouseenter',()=>set(true)); od.addEventListener('mouseleave',()=>set(false));
    document.addEventListener('click',ev=>{if(!od.contains(ev.target))set(false);});
    document.addEventListener('keydown',ev=>{if(ev.key==='Escape')set(false);});
    const mark=()=>{const r=(typeof state!=='undefined'&&state.cur)?state.cur:(typeof routeFromPath==='function'?routeFromPath(location.pathname):(location.hash||'#home').slice(1));set(false);od.classList.toggle('active',r==='jobs'||r==='job-apply'||r==='tenders');};
    window.addEventListener('routechange',mark); window.addEventListener('hashchange',mark); mark(); }

  /* Login: field-level validation & invalid credential error feedback */
  const card=q('.lg-card');
  if(card){
    const msg=q('.lg-msg',card);
    const emailRe=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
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
      if(v.length<6) return setErr(inp,errId,'Password must be at least 6 characters.');
      return setErr(inp,errId,'');
    };

    if(lgE){ lgE.addEventListener('blur',()=>valEmail(lgE,'lg_eErr')); lgE.addEventListener('input',()=>{ setErr(lgE,'lg_eErr',''); msg.textContent=''; msg.className='lg-msg'; }); }
    if(lgP){ lgP.addEventListener('blur',()=>valPass(lgP,'lg_pErr')); lgP.addEventListener('input',()=>{ setErr(lgP,'lg_pErr',''); msg.textContent=''; msg.className='lg-msg'; }); }
    if(lgFE){ lgFE.addEventListener('blur',()=>valEmail(lgFE,'lg_feErr')); lgFE.addEventListener('input',()=>{ setErr(lgFE,'lg_feErr',''); msg.textContent=''; msg.className='lg-msg'; }); }

    qa('.lg-p',card).forEach(f=>f.addEventListener('submit',ev=>{
      ev.preventDefault();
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
        setErr(lgE,'lg_eErr','');
        setErr(lgP,'lg_pErr','');
        lgE.setAttribute('aria-invalid','true'); lgE.closest('.jf-f')?.classList.add('bad');
        lgP.setAttribute('aria-invalid','true'); lgP.closest('.jf-f')?.classList.add('bad');
        msg.className='lg-msg err';
        msg.textContent='Incorrect email or password. Please check your Airawat employee credentials and try again.';
        lgP.focus();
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
        msg.textContent='If an Airawat employee account exists for this email, password reset instructions will be sent.';
      }
    }));
  }

  /* Job Application (/jobs/apply) + Google reCAPTCHA v2 */
  const jaForm = q('#jaForm');
  if(jaForm){
    const openingEl = q('#ja_opening');
    const fileEl = q('#ja_resume');
    const attachBtn = q('#jaAttachBtn');
    const fileNameEl = q('#jaFileName');
    const fileClearBtn = q('#jaFileClear');
    const statusBadge = q('#jaStatus');
    const formErr = q('#jaFormErr');
    const captchaBox = q('#jaCaptchaBox');
    const captchaErr = q('#ja_captchaErr');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let captchaWidgetId = null;
    let captchaLoading = false;

    function renderRecaptcha(){
      if(!captchaBox || captchaWidgetId !== null) return;
      if(window.grecaptcha && typeof window.grecaptcha.render === 'function'){
        try {
          captchaWidgetId = window.grecaptcha.render(captchaBox, {
            sitekey: captchaBox.dataset.sitekey,
            callback: () => { if(captchaErr) captchaErr.textContent = ''; formErr.textContent = ''; },
            'expired-callback': () => { if(captchaErr) captchaErr.textContent = 'Verification expired. Please check the box again.'; }
          });
        } catch(_) {}
      }
    }

    function ensureRecaptcha(){
      if(!captchaBox || captchaWidgetId !== null) return;
      if(window.grecaptcha && typeof window.grecaptcha.render === 'function'){ renderRecaptcha(); return; }
      if(captchaLoading) return;
      captchaLoading = true;
      window.__onAirawatRecaptchaLoad = () => renderRecaptcha();
      const s = document.createElement('script');
      s.src = 'https://www.google.com/recaptcha/api.js?onload=__onAirawatRecaptchaLoad&render=explicit';
      s.async = true;
      s.defer = true;
      document.head.appendChild(s);
    }

    function syncJobMeta(ref){
      const match = JOBS.find(j => j.ref === ref) || JOBS[0];
      const val = ref || (match && match.ref) || 'HR-OPN-2026-0067';
      if(openingEl) openingEl.value = val;
      const hiddenEl = q('#ja_opening_val'); if(hiddenEl) hiddenEl.value = val;
      if(match){
        const rt = q('#jaRoleTitle'), rr = q('#jaRoleRef'), rl = q('#jaRoleLoc'), jd = q('#jaJdLink');
        if(rt) rt.textContent = match.title;
        if(rr) rr.textContent = 'Ref. ' + match.ref;
        if(rl) rl.textContent = match.place + ' · ' + match.type;
        if(jd) jd.href = match.jd;
      }
    }

    function syncJobFromUrl(){
      const params = new URLSearchParams(location.search);
      syncJobMeta(params.get('job'));
    }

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
          fileNameEl.textContent = 'No file selected (PDF, DOC, DOCX · max 5 MB)';
          fileClearBtn.hidden = true;
          return;
        }
        if(f.size > 5 * 1024 * 1024){
          fileEl.value = '';
          fileNameEl.textContent = 'No file selected (PDF, DOC, DOCX · max 5 MB)';
          fileClearBtn.hidden = true;
          setJaErr(fileEl, 'ja_resumeErr', 'Resume file must be 5 MB or smaller.');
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
        fileNameEl.textContent = 'No file selected (PDF, DOC, DOCX · max 5 MB)';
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
      if(fileNameEl) fileNameEl.textContent = 'PDF, DOC, DOCX · max 5 MB';
      if(fileClearBtn) fileClearBtn.hidden = true;
      if(window.grecaptcha && captchaWidgetId !== null){ try { window.grecaptcha.reset(captchaWidgetId); } catch(_) {} }
      if(typeof go === 'function') go('jobs'); else location.hash = 'jobs';
    });

    q('#jaNewBtn')?.addEventListener('click', () => {
      jaForm.reset();
      resetCustomDds();
      clearJaErrors();
      if(fileNameEl) fileNameEl.textContent = 'PDF, DOC, DOCX · max 5 MB';
      if(fileClearBtn) fileClearBtn.hidden = true;
      if(statusBadge){ statusBadge.textContent = 'Not Saved'; statusBadge.classList.remove('saved'); }
      if(window.grecaptcha && captchaWidgetId !== null){ try { window.grecaptcha.reset(captchaWidgetId); } catch(_) {} }
      q('#jaOk').hidden = true;
      q('#jaFields').hidden = false;
      q('#ja_email')?.focus();
    });

    jaForm.addEventListener('submit', ev => {
      ev.preventDefault();
      clearJaErrors();
      let firstBad = null;
      const fail = (el, errId, msg) => { setJaErr(el, errId, msg); if(!firstBad) firstBad = el; };

      const email = q('#ja_email'), name = q('#ja_name'), dob = q('#ja_dob'), addr = q('#ja_addr');
      const mobile = q('#ja_mobile'), qual = q('#ja_qual'), exp = q('#ja_exp');
      const emp = q('#ja_emp'), ectc = q('#ja_ectc');

      if(!email.value.trim()) fail(email, 'ja_emailErr', 'Email address is required.');
      else if(!emailRe.test(email.value.trim())) fail(email, 'ja_emailErr', 'Please enter a valid email address.');

      if(!name.value.trim() || name.value.trim().length < 2) fail(name, 'ja_nameErr', 'Applicant name is required.');
      if(!dob.value) fail(dob, 'ja_dobErr', 'Date of birth is required.');
      if(!addr.value.trim() || addr.value.trim().length < 5) fail(addr, 'ja_addrErr', 'Present residential address is required.');
      if(!mobile.value.trim() || !/^\d{7,15}$/.test(mobile.value.replace(/[\s-]/g, ''))) fail(mobile, 'ja_mobileErr', 'Enter a valid 7 to 15 digit mobile number.');
      if(!qual.value.trim()) fail(qual, 'ja_qualErr', 'Highest qualification is required.');
      if(!exp.value.trim() || !/^\d{1,2}(\.\d{1,2})?$/.test(exp.value.trim())) fail(exp, 'ja_expErr', 'Enter experience in yy.mm format (e.g. 05.06).');
      if(!fileEl.files || !fileEl.files.length) fail(attachBtn, 'ja_resumeErr', 'Please attach your resume (PDF, DOC, or DOCX).');
      if(!emp.value) fail(q('#ja_empBtn') || emp, 'ja_empErr', 'Please select your current employment status.');
      if(!ectc.value.trim() || Number(ectc.value) <= 0) fail(ectc, 'ja_ectcErr', 'Expected CTC (in Lakhs) is required.');

      // Verify Google reCAPTCHA before allowing submit
      const captchaToken = (window.grecaptcha && captchaWidgetId !== null) ? window.grecaptcha.getResponse(captchaWidgetId) : '';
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

      if(statusBadge){ statusBadge.textContent = 'Submitted'; statusBadge.classList.add('saved'); }
      q('#jaFields').hidden = true;
      q('#jaOk').hidden = false;
      q('#jaOkTitle').textContent = `Thank you, ${name.value.trim().split(/\s+/)[0]}. Your application has been submitted.`;
      q('#jaOkSub').textContent = `Reference: ${openingEl.value} · We have recorded your application for review and will reach out to ${email.value.trim()} if shortlisted.`;
    });
  }
})();
