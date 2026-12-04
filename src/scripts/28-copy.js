/* ================================ COPY ================================ */
$$('[data-copy]').forEach(b=>b.addEventListener('click',()=>{
  const t=$('#'+b.dataset.copy).textContent;
  const done=()=>{b.textContent='copied';setTimeout(()=>b.textContent='copy',1400)};
  if(navigator.clipboard) navigator.clipboard.writeText(t).then(done).catch(()=>{const r=document.createRange();r.selectNodeContents($('#'+b.dataset.copy));const s=getSelection();s.removeAllRanges();s.addRange(r);});
}));
