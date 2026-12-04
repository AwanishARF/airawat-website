/* ================= ARCHITECTURE MAP: make every box read as clickable; on phones the detail opens as a sheet ================= */
(function(){
  const map=document.getElementById('axMap'), panel=document.getElementById('axPanel'); if(!map||!panel) return;
  const mq=matchMedia('(max-width:900px)');
  if(!panel.querySelector('.ax-close')){ const c=document.createElement('button'); c.type='button'; c.className='ax-close'; c.setAttribute('aria-label','Close'); c.textContent='×'; panel.prepend(c);
    c.addEventListener('click',e=>{ e.stopPropagation(); panel.classList.remove('sheet'); }); }
  map.addEventListener('click',e=>{ if(!e.target.closest('.ax-t')) return; if(mq.matches){ panel.classList.add('sheet'); } });
  addEventListener('routechange',()=>panel.classList.remove('sheet'));
})();
