/* ================= CASE PAGES: embed the product each case runs on ================= */
(function(){
  const ASL = {"beneficiary-intelligence": "bi", "grievance-redressal": "pgr", "property-tax": "pt", "video-management": "vms", "expenditure-management": "exp", "air-quality": "aq", "flood": "flood", "energy-analytics": "energy", "vidyut-ai": "vidyut", "infrastructure-inspection": "sii", "waste-management": "waste", "urban-mobility": "mob"};
  const media = p => p.demo ? VID(p.demo, ASSET[ASL[p.slug]] || PTH[p.slug] || PT_POSTER, 'r169')
    : `<figure class="phf video"><img src="${ASSET[ASL[p.slug]] || PTH[p.slug]}" alt="${esc(p.name)}" loading="lazy"><span class="phf-play"><svg><use href="#i-play"/></svg></span><span class="phf-tag">Demo video to come</span></figure>`;
  $$('[data-cprod]').forEach(el=>{
    const ps = el.dataset.cprod.split(' ').map(s=>PRODUCTS.find(p=>p.slug===s)).filter(Boolean);
    const [m, ...rest] = ps;
    el.innerHTML = `<div class="cpe">
      <div class="cpe-media">${media(m)}</div>
      <div class="cpe-body"><span class="cs-k">${esc(m.cat||'')} · ${esc(m.status||'')}</span><h3 class="h-md">${esc(m.name)}</h3><p class="lead">${esc(m.promise||m.card||'')}</p>
        <ul class="cpe-f">${(m.features||[]).slice(0,4).map(f=>`<li><b>${esc(f[0])}</b><span>${esc(f[1])}</span></li>`).join('')}</ul>
        <div class="btn-row"><a class="btn btn-primary" href="#product-${m.slug}">See the product <svg><use href="#i-arrow"/></svg></a><a class="btn btn-outline" href="#join" data-cta="Request a demo" data-interest="${m.slug}">Request a demo</a></div></div>
    </div>` + (rest.length ? `<div class="cpe-more"><span class="eyebrow">Also running here</span><div>${rest.map(p=>`<a class="cpe-mini" href="#product-${p.slug}"><img src="${ASSET[ASL[p.slug]] || PTH[p.slug]}" alt=""><span><b>${esc(p.name)}</b><small>${esc(p.card||'')}</small></span><svg><use href="#i-arrow"/></svg></a>`).join('')}</div></div>` : '');
  });
})();
if($('#dockBtn')) $('#dockBtn').addEventListener('click',()=>{const p=$('#dockPanel');p.hidden=!p.hidden;$('#dockBtn').setAttribute('aria-expanded',!p.hidden)});
if($('#dockList')) $('#dockList').addEventListener('click',e=>{
  const b=e.target.closest('button.it'); if(!b) return;
  if(state.cur!==b.dataset.r) go(b.dataset.r);
  setTimeout(()=>{const el=$(`.ph[data-dock="${b.dataset.i}"]`); if(!el) return; el.scrollIntoView({behavior:'smooth',block:'center'}); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');},80);
});
if($('#notesToggle')) $('#notesToggle').addEventListener('change',e=>document.body.classList.toggle('hide-notes',!e.target.checked));
