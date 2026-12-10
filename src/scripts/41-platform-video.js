/* ============ PLATFORM & PAGE VIDEOS: lazy-load on play or viewport entry ============
   Videos stay preload="none" until scrolled near or clicked, keeping initial page load light. */
let pvLoaded=false;
function loadPlatformVideo(){
  if(pvLoaded) return;
  const v=$('#platformVideo'), st=$('#pvStatus'); if(!v) return;
  pvLoaded=true;
  v.preload='metadata';
  v.addEventListener('play',()=>{
    if(v.dataset.blobLoaded || v.readyState>=2) return;
    v.dataset.blobLoaded='1';
    if(st) st.textContent='Loading video…';
    fetch('airawat-platform-walkthrough.mp4').then(r=>{if(!r.ok) throw new Error(r.status); return r.arrayBuffer();})
      .then(buf=>{ const url=URL.createObjectURL(new Blob([buf],{type:'video/mp4'})); v.src=url; v.load(); v.play().catch(()=>{}); if(st) st.textContent=''; })
      .catch(()=>{ if(st) st.textContent=''; });
  },{once:true});
}
window.addEventListener('routechange',()=>{
  $$('video').forEach(v=>{ if(!v.paused && !v.closest('.page.is-active')) v.pause(); });
  const activePage = $('.page.is-active');
  if(activePage) $$('video', activePage).forEach(v=>{ if(v.id !== 'platformVideo' && v.preload === 'none') v.preload = 'metadata'; });
  if(state.cur==='platform'){ setTimeout(drawPf,40); loadPlatformVideo(); }
});
