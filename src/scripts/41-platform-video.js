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
window.addEventListener('routechange',()=>{ if(state.cur==='platform'){ setTimeout(drawPf,40); loadPlatformVideo(); } loadPageVideos(); });
const vidCache={};
function loadPageVideos(){
  const page=$('.page.is-active'); if(!page) return;
  $$('video[data-src]',page).forEach(v=>{
    if(v.dataset.bound) return; v.dataset.bound='1';
    v.preload='none';
    const attach=()=>{
      if(v.dataset.loaded) return; v.dataset.loaded='1';
      const s=v.dataset.src;
      (vidCache[s] ||= fetch(s).then(r=>{if(!r.ok) throw 0; return r.arrayBuffer();}).then(b=>URL.createObjectURL(new Blob([b],{type:'video/mp4'}))))
        .then(u=>{ v.src=u; v.load(); }).catch(()=>{ delete vidCache[s]; v.dataset.loaded=''; });
    };
    v.addEventListener('play',attach,{once:true});
    v.addEventListener('pointerenter',attach,{once:true});
  });
}
