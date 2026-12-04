/* ================================ JOIN FORM ================================ */
$('#jintClear').addEventListener('click',()=>{state.interest='';fillJoin()});
$('#jform').addEventListener('submit',e=>{
  e.preventDefault();
  const F=$('#jform'), err=[]; let first=null;
  const mark=(el,bad)=>{ el.toggleAttribute('aria-invalid',bad); el.closest('.jf-f,.jf-purpose')?.classList.toggle('bad',bad); if(bad&&!first) first=el; };
  const v=id=>$('#'+id).value.trim();
  mark($('#jname'), v('jname').length<2); if(v('jname').length<2) err.push('your name');
  const ph=v('jphone').replace(/[\s\-()]/g,''), phOk=/^(\+?91)?[6-9]\d{9}$/.test(ph)||/^\+\d{8,15}$/.test(ph);
  mark($('#jphone'), !phOk); if(!phOk) err.push('a valid phone number');
  mark($('#jdesig'), !v('jdesig')); if(!v('jdesig')) err.push('your designation');
  const emOk=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('jemail')); mark($('#jemail'), !emOk); if(!emOk) err.push('a valid email');
  const pu=F.querySelector('input[name=purpose]:checked'); mark(F.querySelector('input[name=purpose]'), !pu); if(!pu) err.push('a purpose');
  if(err.length){ $('#jerr').textContent='Please add '+err.join(', ').replace(/, ([^,]*)$/,' and $1')+'.'; first&&first.focus(); return; }
  $('#jerr').textContent=''; $('#f_ts').value=new Date().toISOString();
  const data=Object.fromEntries(new FormData(F).entries());
  console.log('[analytics] join_submit', data);
  $('#jfields').hidden=true; $('#jok').hidden=false;
  $('#jok h2').textContent=`Thank you, ${v('jname').split(' ')[0]}. We'll be in touch soon.`;
});
$$('#jform input, #jform textarea').forEach(el=>el.addEventListener('input',()=>{ el.removeAttribute('aria-invalid'); el.closest('.jf-f,.jf-purpose')?.classList.remove('bad'); }));
