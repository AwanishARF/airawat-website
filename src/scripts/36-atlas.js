/* ================= ATLAS: hotspots open case studies; list rows light up their site ================= */
$$('.atl').forEach(A=>{
  A.addEventListener('click',e=>{ const b=e.target.closest('.atl-pt button'); if(!b) return;
    if(b.dataset.go){ location.hash='case-'+b.dataset.go; return; }
    const p=b.parentElement, on=p.classList.contains('pin'); A.querySelectorAll('.atl-pt.pin').forEach(x=>x.classList.remove('pin')); if(!on) p.classList.add('pin'); });
  A.querySelectorAll('.atl-row').forEach(r=>{
    r.addEventListener('mouseenter',()=>A.querySelectorAll('.atl-pt').forEach(p=>p.classList.toggle('lit',p.dataset.cases.split(' ').includes(r.dataset.case))));
    r.addEventListener('mouseleave',()=>A.querySelectorAll('.atl-pt').forEach(p=>p.classList.remove('lit')));
  });
});
document.addEventListener('click',e=>{ const bk=e.target.closest('[data-back]'); if(bk){ if(history.length>1) history.back(); else location.hash='case-studies'; return; }
  if(!e.target.closest('.atl-pt')) $$('.atl-pt.pin').forEach(x=>x.classList.remove('pin')); });
if(!$$('.ph').length) $('#dock').hidden=true;
