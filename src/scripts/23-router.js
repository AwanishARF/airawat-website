/* ================================ ROUTER ================================ */
const state = {interest:'', idea:'', from:'home'};
const PATHS = {
  home:'/', 'how-we-work':'/how-we-work', platform:'/platform', solutions:'/solutions',
  products:'/products', marketplace:'/marketplace', 'case-studies':'/case-studies',
  blogs:'/blogs', team:'/about-us', jobs:'/jobs', 'job-apply':'/jobs/apply', tenders:'/tenders', join:'/join', login:'/login'
};
const pathOf = r => {
  if(PATHS[r]) return PATHS[r];
  if(r.startsWith('product-')) return '/products/' + r.slice(8);
  if(r.startsWith('case-')) return '/case-studies/' + r.slice(5);
  if(r.startsWith('blog-')) return '/blogs/' + r.slice(5);
  return '/';
};
const routeFromPath = pathname => {
  const p = String(pathname || '/').replace(/\/+$/, '') || '/';
  for(const k in PATHS){ if(PATHS[k] === p) return k; }
  if(p.startsWith('/products/')) return 'product-' + p.slice(10);
  if(p.startsWith('/case-studies/')) return 'case-' + p.slice(14);
  if(p.startsWith('/blogs/')) return 'blog-' + p.slice(7);
  return 'home';
};
function interestLabel(v){ if(!v) return ''; if(v==='demo') return 'AirawatOS Platform Demo'; if(v==='solutions') return 'City Solutions Bundle'; if(v==='partner') return 'Building on Airawat'; return bySlug[v] ? bySlug[v].name : v; }

/* Navigation supports both clean path URLs (/platform, /products/<slug>) and legacy #hash deep links. */
function readInitialRoute(){
  try{
    const h = (location.hash || '').replace(/^#/, '');
    if(h && $(`.page[data-route="${h}"]`)) return h;
    return routeFromPath(location.pathname);
  }catch(_){ return 'home'; }
}
function swapHeadingTag(el, tag){
  const n = document.createElement(tag);
  for(const a of el.attributes) n.setAttribute(a.name, a.value);
  if(tag === 'h2') n.setAttribute('data-spa-h1', '1'); else n.removeAttribute('data-spa-h1');
  n.innerHTML = el.innerHTML;
  el.replaceWith(n);
}
function syncSingleH1(activePage){
  $$('.page').forEach(pg => {
    if(pg === activePage){
      const demoted = pg.querySelector('h2[data-spa-h1]');
      if(demoted) swapHeadingTag(demoted, 'h1');
    } else {
      const activeH1 = pg.querySelector('h1');
      if(activeH1) swapHeadingTag(activeH1, 'h2');
    }
  });
}
function go(r, push=true){
  if(!$(`.page[data-route="${r}"]`)) r='home';
  if(push && r!==state.cur){
    try{ history.pushState(null, '', pathOf(r)); }
    catch(_){ try{ location.hash=r; }catch(__){} }
  }
  route(r);
}
function route(r){
  if(r===undefined) r = readInitialRoute();
  state.cur = r;
  let page = $(`.page[data-route="${r}"]`);
  if(!page){ r='home'; page=$('.page[data-route="home"]'); }
  $$('.page').forEach(p=>p.classList.toggle('is-active', p===page));
  syncSingleH1(page);
  const fullTitle = (r==='home' ? 'Airawat Research Foundation · National AI CoE for Sustainable Cities' : page.dataset.title + ' · Airawat Research Foundation');
  document.title = fullTitle;
  const cleanUrl = 'https://airawat.org' + pathOf(r);
  const canon = $('link[rel="canonical"]'); if(canon) canon.href = cleanUrl;
  const ogU = $('meta[property="og:url"]'); if(ogU) ogU.content = cleanUrl;
  const ogT = $('meta[property="og:title"]'); if(ogT) ogT.content = fullTitle;
  const twT = $('meta[name="twitter:title"]'); if(twT) twT.content = fullTitle;
  const leadEl = $('.lead', page);
  const pageDesc = r==='home'
    ? "Airawat Research Foundation is India's National AI Centre of Excellence for Sustainable Cities, led by IIT Kanpur. Turning urban AI research into live city products."
    : (leadEl ? leadEl.textContent.trim().replace(/\s+/g,' ').slice(0,160) : '');
  if(pageDesc){
    const md = $('meta[name="description"]'); if(md) md.content = pageDesc;
    const ogD = $('meta[property="og:description"]'); if(ogD) ogD.content = pageDesc;
    const twD = $('meta[name="twitter:description"]'); if(twD) twD.content = pageDesc;
  }
  // active nav
  $$('.nav>a[data-route-link]').forEach(a=>a.classList.toggle('active', a.dataset.routeLink===r));
  $('#techDD').classList.toggle('active', r==='platform'||r==='solutions'||r==='products'||r.startsWith('product-'));
  if(r==='join'){ fillJoin(); } else { state.from = r; }
  closeMenus(); if(window.scrollY>0) window.scrollTo({top:0,behavior:'instant'});
  if(r==='home') requestAnimationFrame(()=>drawEco());
  window.dispatchEvent(new Event('routechange'));
}
window.addEventListener('routechange',()=>{const v=$('#platformVideo');if(v&&!v.paused&&state.cur!=='platform')v.pause();});
function fillJoin(){
  $('#f_interest').value = state.interest; $('#f_source').value = pathOf(state.from);
  const fIdea = $('#f_idea'); if(fIdea) fIdea.value = state.idea || '';
  const ideaBox = $('#jideaBox'), ideaTx = $('#jideaText');
  if(ideaBox && ideaTx){ ideaBox.hidden = !state.idea; ideaTx.textContent = state.idea || ''; }
  $('#dn_i').textContent = state.interest||'(none)'; $('#dn_s').textContent = pathOf(state.from);
  $('#jint').hidden = !state.interest; $('#jintName').textContent = interestLabel(state.interest);
  if(typeof window.__syncJoinProductDropdown === 'function') window.__syncJoinProductDropdown(state.interest);
}
document.addEventListener('click',e=>{
  const a = e.target.closest('a[href^="#"]'); if(!a) return;
  const r = a.getAttribute('href').slice(1);
  if(!r || !$(`.page[data-route="${r}"]`)) return;          // not a page link: leave it alone
  e.preventDefault();
  if(r==='join') state.interest = a.dataset.interest || '';
  go(r);
});
window.addEventListener('popstate',()=>route(routeFromPath(location.pathname)));
window.addEventListener('hashchange',()=>{ const h=(location.hash||'').replace(/^#/,''); if(h && h!==state.cur) route(h); });
