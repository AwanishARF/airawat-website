/* ================================ COPY ================================ */
(function(){
  let live = document.getElementById('copyLiveStatus');
  if(!live){
    live = document.createElement('span');
    live.id = 'copyLiveStatus';
    live.setAttribute('aria-live', 'polite');
    live.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';
    document.body.appendChild(live);
  }
  $$('[data-copy]').forEach(b=>b.addEventListener('click',()=>{
    const target = $('#'+b.dataset.copy);
    if(!target) return;
    const t = target.textContent.trim();
    const done=()=>{ b.textContent='copied'; live.textContent='Copied '+t+' to clipboard.'; setTimeout(()=>{b.textContent='copy';},1400); };
    const fallback=()=>{
      const r=document.createRange(); r.selectNodeContents(target);
      const s=getSelection(); s.removeAllRanges(); s.addRange(r);
      b.textContent='press Ctrl+C';
      live.textContent='Selected '+t+'. Press Control C to copy.';
      setTimeout(()=>{b.textContent='copy';},2400);
    };
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done).catch(fallback);
    else fallback();
  }));
})();
