/* ================= TIMELINE: dot tooltips ================= */
$$('.tl-chart').forEach(ch=>{ const tip=ch.querySelector('.tl-tip');
  const show=c=>{ const r=ch.getBoundingClientRect(), b=c.getBoundingClientRect();
    tip.innerHTML=`<span class="k t-${c.dataset.k}">${c.dataset.k==='mou'?'MoU':c.dataset.k}</span><small>${c.dataset.d}</small><b>${c.dataset.t}</b>`;
    tip.hidden=false; tip.style.left=(b.left-r.left+b.width/2)+'px'; tip.style.top=(b.top-r.top)+'px'; };
  ch.querySelectorAll('.tl-d').forEach(c=>{ c.addEventListener('pointerenter',()=>show(c)); c.addEventListener('focus',()=>show(c));
    c.addEventListener('pointerleave',()=>tip.hidden=true); c.addEventListener('blur',()=>tip.hidden=true); }); });
