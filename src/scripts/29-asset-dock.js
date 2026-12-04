/* ================================ ASSET DOCK ================================ */
function buildDock(){
  if(!$('#dockList') || !$('#dockN')) return;
  const seen=new Set(), groups={};
  $$('.ph').forEach(el=>{
    if(el.closest('.f-logos')||el.closest('[data-logos]')) return; // logos listed once via Team page
    const page=el.closest('.page'); const r=page?page.dataset.route:'home'; const title=page?page.dataset.title:'Site-wide';
    const key=r+'|'+el.dataset.desc; if(seen.has(key)) return; seen.add(key);
    (groups[title]=groups[title]||[]).push({el,r,kind:el.dataset.ph,desc:el.dataset.desc});
  });
  let n=0, html='';
  for(const g in groups){ html+=`<div class="grp">${esc(g)}</div>`; groups[g].forEach((it,i)=>{n++; html+=`<button class="it" type="button" data-r="${it.r}" data-i="${n}"><i class="${it.kind==='video'?'v':''}">${it.kind}</i><span>${esc(it.desc)}</span></button>`; it.el.dataset.dock=n;}); }
  $('#dockList').innerHTML=html; $('#dockN').textContent=n;
}
