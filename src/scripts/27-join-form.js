/* ================================ JOIN FORM ================================ */
$('#jintClear')?.addEventListener('click',()=>{state.interest='';fillJoin()});
$('#jideaClear')?.addEventListener('click',()=>{state.idea='';fillJoin()});

(function(){
  const F = $('#jform');
  if(!F) return;
  const nameEl = $('#jname');
  const emailEl = $('#jemail');
  const nameErr = $('#jnameErr');
  const emailErr = $('#jemailErr');
  const formErr = $('#jerr');
  const submitBtn = $('#jSubmitBtn') || F.querySelector('.jf-submit');
  const jokSub = $('#jokSub');
  const jokMailto = $('#jokMailto');
  const jokReset = $('#jokReset');
  let submitting = false;
  let captchaWidgetId = null;
  let captchaLoading = false;

  function setFieldError(el, errEl, msg){
    const bad = !!msg;
    el.toggleAttribute('aria-invalid', bad);
    el.closest('.jf-f')?.classList.toggle('bad', bad);
    if(errEl) errEl.textContent = msg || '';
    return bad;
  }

  function validateName(){
    const val = nameEl.value.trim();
    if(!val) return setFieldError(nameEl, nameErr, 'Full name is required.');
    if(val.length < 2) return setFieldError(nameEl, nameErr, 'Full name must be at least 2 characters.');
    if(!/^[a-zA-Z\u00C0-\u024F\s.'-]+$/.test(val)) return setFieldError(nameEl, nameErr, 'Please enter a valid full name using letters only.');
    return setFieldError(nameEl, nameErr, '');
  }

  function validateEmail(){
    const val = emailEl.value.trim();
    if(!val) return setFieldError(emailEl, emailErr, 'Email address is required.');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) return setFieldError(emailEl, emailErr, 'Please enter a valid email address.');
    return setFieldError(emailEl, emailErr, '');
  }

  function renderRecaptcha(){
    const captchaBox = document.getElementById('jCaptchaBox');
    const captchaErr = document.getElementById('j_captchaErr');
    if(!captchaBox || captchaWidgetId !== null) return;
    if(window.grecaptcha && window.grecaptcha.enterprise && typeof window.grecaptcha.enterprise.render === 'function'){
      try {
        captchaWidgetId = window.grecaptcha.enterprise.render(captchaBox, {
          sitekey: captchaBox.dataset.sitekey,
          action: captchaBox.dataset.action || 'CONTACT',
          callback: () => { if(captchaErr) captchaErr.textContent = ''; formErr.textContent = ''; },
          'expired-callback': () => { if(captchaErr) captchaErr.textContent = 'Verification expired. Please check the box again.'; }
        });
      } catch(e) {
        console.error('reCAPTCHA render error:', e);
      }
    }
  }

  function ensureRecaptcha(){
    const captchaBox = document.getElementById('jCaptchaBox');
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

  function buildMailto(data){
    const subj = 'Airawat Inquiry' + (data.interest ? ' — ' + interestLabel(data.interest) : '');
    const lines = [
      'Name: ' + (data.name || '(not provided)'),
      'Email: ' + data.email,
      data.interest ? 'Interest: ' + interestLabel(data.interest) : '',
      data.idea ? '\n' + data.idea : '',
      data.source_page ? '\nSource page: ' + data.source_page : ''
    ].filter(Boolean);
    return 'mailto:office@airawat.org?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines.join('\n'));
  }

  nameEl.addEventListener('blur', validateName);
  emailEl.addEventListener('blur', validateEmail);
  nameEl.addEventListener('input', ()=>{ setFieldError(nameEl, nameErr, ''); formErr.textContent = ''; });
  emailEl.addEventListener('input', ()=>{ setFieldError(emailEl, emailErr, ''); formErr.textContent = ''; });

  // Load reCAPTCHA when route changes to join page
  const onRouteJoin = () => {
    const r = (typeof state !== 'undefined' && state.cur) || (location.hash || '#home').slice(1);
    if (r === 'join') {
      ensureRecaptcha();
    }
  };
  window.addEventListener('routechange', onRouteJoin);
  onRouteJoin();

  /* Solution / Product selector dropdown (.jf-dd) */
  const prodDD = $('#jprodDD');
  const prodBtn = $('#jprodBtn');
  const prodMenu = $('#jprodMenu');
  const prodVal = $('#jprodVal');
  const DEFAULT_PROD_LABEL = 'Select a product (optional)';

  function closeProdDD(){
    if(!prodDD || !prodBtn || !prodMenu) return;
    prodDD.classList.remove('open');
    prodBtn.setAttribute('aria-expanded', 'false');
    prodMenu.hidden = true;
  }

  function syncProdDD(val){
    if(!prodDD || !prodBtn || !prodMenu || !prodVal) return;
    const v = String(val || '').trim();
    const opts = [...prodMenu.querySelectorAll('li[role="option"]')];
    const match = opts.find(o => o.dataset.v === v);
    opts.forEach(o => o.setAttribute('aria-selected', String(o === match)));
    if(match){
      prodVal.textContent = match.textContent.trim();
      prodBtn.classList.remove('is-placeholder');
    } else if(v){
      prodVal.textContent = typeof interestLabel === 'function' ? interestLabel(v) : v;
      prodBtn.classList.remove('is-placeholder');
    } else {
      prodVal.textContent = DEFAULT_PROD_LABEL;
      prodBtn.classList.add('is-placeholder');
    }
  }
  window.__syncJoinProductDropdown = syncProdDD;

  if(prodDD && prodBtn && prodMenu){
    prodBtn.addEventListener('click', ev => {
      ev.stopPropagation();
      const willOpen = !prodDD.classList.contains('open');
      prodDD.classList.toggle('open', willOpen);
      prodBtn.setAttribute('aria-expanded', String(willOpen));
      prodMenu.hidden = !willOpen;
    });
    prodMenu.addEventListener('click', ev => {
      const li = ev.target.closest('li[role="option"]');
      if(!li) return;
      const v = li.dataset.v || '';
      state.interest = v;
      $('#f_interest').value = v;
      syncProdDD(v);
      if(typeof fillJoin === 'function') fillJoin();
      closeProdDD();
      prodBtn.focus();
    });
    document.addEventListener('click', ev => { if(!prodDD.contains(ev.target)) closeProdDD(); });
    document.addEventListener('keydown', ev => { if(ev.key === 'Escape') closeProdDD(); });
    syncProdDD(state.interest);
  }

  jokReset?.addEventListener('click', ()=>{
    $('#jok').hidden = true;
    $('#jfields').hidden = false;
    F.reset();
    state.interest = '';
    state.idea = '';
    fillJoin();
    if(window.grecaptcha && window.grecaptcha.enterprise && captchaWidgetId !== null){ try { window.grecaptcha.enterprise.reset(captchaWidgetId); } catch(_) {} }
    nameEl.focus();
  });

  F.addEventListener('submit', async e => {
    e.preventDefault();
    if(submitting) return;
    const badName = validateName();
    const badEmail = validateEmail();
    if(badName || badEmail){
      formErr.textContent = 'Please fix the highlighted fields above.';
      (badName ? nameEl : emailEl).focus();
      return;
    }

    // Get reCAPTCHA token
    const captchaBox = document.getElementById('jCaptchaBox');
    const captchaErr = document.getElementById('j_captchaErr');
    const captchaToken = (window.grecaptcha && window.grecaptcha.enterprise && captchaWidgetId !== null) ? window.grecaptcha.enterprise.getResponse(captchaWidgetId) : '';
    if(!captchaToken){
      if(captchaErr) captchaErr.textContent = 'Please complete the reCAPTCHA verification before submitting.';
      formErr.textContent = 'Please complete the reCAPTCHA verification above.';
      if(captchaBox) captchaBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    submitting = true;
    formErr.textContent = '';
    const origLabel = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    $('#f_ts').value = new Date().toISOString();
    const data = Object.fromEntries(new FormData(F).entries());
    data.recaptcha_token = captchaToken;
    const firstName = nameEl.value.trim().split(/\s+/)[0];
    const mailtoHref = buildMailto(data);

    try {
      const apiRes = window.AirawatAPI
        ? await window.AirawatAPI.submitContact(data)
        : await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
          }).then(async r => ({ ok: r.ok, status: r.status, data: await r.json().catch(() => ({})) }));

      if(apiRes.status >= 200 && apiRes.status < 300){
        const res = apiRes.data || {};
        $('#jfields').hidden = true;
        $('#jok').hidden = false;
        if(res && res.delivered){
          $('#jok h2').textContent = firstName ? `Thank you, ${firstName}. Your message has been sent.` : 'Thank you. Your message has been sent.';
          if(jokSub) jokSub.textContent = 'Our team at office@airawat.org will get back to you within five working days.';
          if(jokMailto) jokMailto.hidden = true;
        } else {
          $('#jok h2').textContent = firstName ? `Almost done, ${firstName} — send via your email app.` : 'Almost done — send via your email app.';
          if(jokSub) jokSub.textContent = 'Your details are ready. Click below to send directly to office@airawat.org so nothing is lost.';
          if(jokMailto){ jokMailto.href = mailtoHref; jokMailto.hidden = false; }
          window.location.href = mailtoHref;
        }
      } else if(apiRes.status === 404 || apiRes.status === 405){
        $('#jfields').hidden = true;
        $('#jok').hidden = false;
        $('#jok h2').textContent = firstName ? `Almost done, ${firstName} — send via your email app.` : 'Almost done — send via your email app.';
        if(jokSub) jokSub.textContent = 'Your details are ready. Click below to send directly to office@airawat.org so nothing is lost.';
        if(jokMailto){ jokMailto.href = mailtoHref; jokMailto.hidden = false; }
        window.location.href = mailtoHref;
      } else {
        formErr.textContent = apiRes.error || 'Could not send your message right now. Please try again or email office@airawat.org directly.';
        if(window.grecaptcha && captchaWidgetId !== null){ try { window.grecaptcha.reset(captchaWidgetId); } catch(_) {} }
      }
    } catch(_){
      formErr.textContent = 'Network issue — your details are still here. Please retry or email office@airawat.org directly.';
      if(window.grecaptcha && captchaWidgetId !== null){ try { window.grecaptcha.reset(captchaWidgetId); } catch(_) {} }
    } finally {
      submitting = false;
      submitBtn.disabled = false;
      submitBtn.innerHTML = origLabel;
    }
  });
})();
