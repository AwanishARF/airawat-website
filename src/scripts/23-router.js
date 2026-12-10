/* ================================ ROUTER ================================ */
const state = {interest:'', from:'home'};
const PATHS = {home:'/', 'how-we-work':'/how-we-work', platform:'/platform', products:'/products', marketplace:'/marketplace', blogs:'/blogs', team:'/team', join:'/join'};
const pathOf = r => PATHS[r] || (r.startsWith('product-') ? '/products/'+r.slice(8) : r.startsWith('blog-') ? '/blogs/'+r.slice(5) : '/');
function interestLabel(v){ if(!v) return ''; if(v==='demo') return 'A product demo'; if(v==='partner') return 'Building on Airawat'; return bySlug[v] ? bySlug[v].name+' demo' : v; }

/* Navigation is click-driven: every in-page link calls go() directly, so pages switch even
   where the host frame does not pass hash changes through. The hash is updated when allowed,
   so real URLs / deep links still work (a bare #token like #platform). */
function readHash(){ try{ return (location.hash||'').replace('#',''); }catch(_){ return ''; } }
function go(r, push=true){
  if(!$(`.page[data-route="${r}"]`)) r='home';
  if(push && r!==state.cur){ try{ history.pushState(null,'','#'+r); }catch(_){ try{ location.hash=r; }catch(__){} } }
  route(r);
}
function route(r){
  if(r===undefined) r = readHash() || 'home';
  state.cur = r;
  let page = $(`.page[data-route="${r}"]`);
  if(!page){ r='home'; page=$('.page[data-route="home"]'); }
  $$('.page').forEach(p=>p.classList.toggle('is-active', p===page));
  const fullTitle = (r==='home' ? 'Airawat Research Foundation · National AI CoE for Sustainable Cities' : page.dataset.title + ' · Airawat Research Foundation');
  document.title = fullTitle;
  const ogT = $('meta[property="og:title"]'); if(ogT) ogT.content = fullTitle;
  const twT = $('meta[name="twitter:title"]'); if(twT) twT.content = fullTitle;
  const leadEl = $('.lead', page);
  const pageDesc = r==='home'
    ? "Airawat Research Foundation is India's National AI Centre of Excellence for Sustainable Cities, led by IIT Kanpur. Turning urban AI research into live city products."
    : (leadEl ? leadEl.textContent.trim().replace(/\s+/g,' ').slice(0,160) : '');
  if(pageDesc){
    const md = $('meta[name="description"]'); if(md) md.content = pageDesc;
    const ogD = $('meta[property="og:description"]'); if(ogD) ogD.content = pageDesc;
  }
  // active nav
  $$('.nav>a[data-route-link]').forEach(a=>a.classList.toggle('active', a.dataset.routeLink===r));
  $('#techDD').classList.toggle('active', r==='platform'||r==='products'||r.startsWith('product-'));
  if(r==='join'){ fillJoin(); } else { state.from = r; }
  closeMenus(); if(window.scrollY>0) window.scrollTo({top:0,behavior:'instant'});
  if(r==='home') requestAnimationFrame(()=>drawEco());
  window.dispatchEvent(new Event('routechange'));
}
window.addEventListener('routechange',()=>{const v=$('#platformVideo');if(v&&!v.paused&&state.cur!=='platform')v.pause();});
function fillJoin(){
  $('#f_interest').value = state.interest; $('#f_source').value = pathOf(state.from);
  $('#dn_i').textContent = state.interest||'(none)'; $('#dn_s').textContent = pathOf(state.from);
  $('#jint').hidden = !state.interest; $('#jintName').textContent = interestLabel(state.interest);
}
document.addEventListener('click',e=>{
  const a = e.target.closest('a[href^="#"]'); if(!a) return;
  const r = a.getAttribute('href').slice(1);
  if(!r || !$(`.page[data-route="${r}"]`)) return;          // not a page link: leave it alone
  e.preventDefault();
  if(a.dataset.cta){ console.log('[analytics] cta_click', {label:a.dataset.cta, from:pathOf(state.cur||'home'), interest:a.dataset.interest||''}); }
  if(r==='join') state.interest = a.dataset.interest || '';
  go(r);
});
window.addEventListener('popstate',()=>route());
window.addEventListener('hashchange',()=>{ const h=readHash()||'home'; if(h!==state.cur) route(h); });
