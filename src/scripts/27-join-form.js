/* ================================ JOIN FORM ================================ */
$('#jintClear').addEventListener('click',()=>{state.interest='';fillJoin()});

(function(){
  const F = $('#jform');
  if(!F) return;
  const nameEl = $('#jname');
  const emailEl = $('#jemail');
  const nameErr = $('#jnameErr');
  const emailErr = $('#jemailErr');
  const formErr = $('#jerr');

  function setFieldError(el, errEl, msg){
    const bad = !!msg;
    el.toggleAttribute('aria-invalid', bad);
    el.closest('.jf-f')?.classList.toggle('bad', bad);
    if(errEl) errEl.textContent = msg || '';
    return bad;
  }

  function validateName(){
    const val = nameEl.value.trim();
    if(!val) return setFieldError(nameEl, nameErr, '');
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

  nameEl.addEventListener('blur', validateName);
  emailEl.addEventListener('blur', validateEmail);
  nameEl.addEventListener('input', ()=>{ setFieldError(nameEl, nameErr, ''); formErr.textContent = ''; });
  emailEl.addEventListener('input', ()=>{ setFieldError(emailEl, emailErr, ''); formErr.textContent = ''; });

  F.addEventListener('submit', e => {
    e.preventDefault();
    const badName = validateName();
    const badEmail = validateEmail();
    if(badName || badEmail){
      formErr.textContent = 'Please fix the highlighted fields above.';
      (badName ? nameEl : emailEl).focus();
      return;
    }
    formErr.textContent = '';
    $('#f_ts').value = new Date().toISOString();
    const data = Object.fromEntries(new FormData(F).entries());
    console.log('[analytics] join_submit', data);
    $('#jfields').hidden = true;
    $('#jok').hidden = false;
    const firstName = nameEl.value.trim().split(/\s+/)[0];
    $('#jok h2').textContent = firstName ? `Thank you, ${firstName}. We'll be in touch soon.` : `Thank you. We'll be in touch soon.`;
  });
})();
