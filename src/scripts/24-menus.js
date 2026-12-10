/* ================================ MENUS ================================ */
const dd=$('#techDD'), prodItem=$('#prodItem'), resDD=$('#resDD'), burger=$('#burger'), mnav=$('#mnav');
function closeMenus(restoreFocus){
  const wasMenuOpen = document.body.classList.contains('menu-open');
  dd.classList.remove('open'); prodItem.classList.remove('sub-open'); dd.querySelector('button').setAttribute('aria-expanded','false');
  if(resDD){ resDD.classList.remove('open'); resDD.querySelector('button').setAttribute('aria-expanded','false'); }
  document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded','false');
  if(restoreFocus && wasMenuOpen) burger.focus();
}
let ddOpenedAt=0;
function ddSet(o){dd.classList.toggle('open',o);dd.querySelector('button').setAttribute('aria-expanded',String(!!o));if(o)ddOpenedAt=performance.now();else prodItem.classList.remove('sub-open');}
dd.querySelector('button').addEventListener('click',e=>{
  e.stopPropagation();
  const isOpen = dd.classList.contains('open');
  if(isOpen && performance.now() - ddOpenedAt > 250) ddSet(false);
  else ddSet(true);
});
dd.addEventListener('mouseenter',()=>{if(!dd.classList.contains('open'))ddSet(true)});
dd.addEventListener('mouseleave',()=>ddSet(false));
prodItem.addEventListener('mouseenter',()=>prodItem.classList.add('sub-open'));
prodItem.addEventListener('mouseleave',()=>prodItem.classList.remove('sub-open'));
prodItem.addEventListener('focusin',()=>prodItem.classList.add('sub-open'));
document.addEventListener('click',e=>{ if(!dd.contains(e.target)) ddSet(false); });
if(resDD){
  const rbtn=resDD.querySelector('button');
  const rset=o=>{ resDD.classList.toggle('open',o); rbtn.setAttribute('aria-expanded',String(!!o)); };
  rbtn.addEventListener('click',e=>{ e.stopPropagation(); rset(!resDD.classList.contains('open')); });
  resDD.addEventListener('mouseenter',()=>rset(true));
  resDD.addEventListener('mouseleave',()=>rset(false));
  document.addEventListener('click',e=>{ if(!resDD.contains(e.target)) rset(false); });
  const rmark=()=>{ const r=state.cur||(typeof routeFromPath==='function'?routeFromPath(location.pathname):(location.hash||'#home').slice(1)); rset(false); resDD.classList.toggle('active', r==='team'||r==='case-studies'||r.startsWith('case-')||r==='blogs'||r.startsWith('blog-')); };
  window.addEventListener('routechange',rmark); window.addEventListener('hashchange',rmark); rmark();
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') closeMenus(true);
  if(e.key==='Tab' && document.body.classList.contains('menu-open') && mnav){
    const focusables = [burger, ...mnav.querySelectorAll('a[href], button:not([disabled])')];
    if(focusables.length){
      const first = focusables[0], last = focusables[focusables.length - 1];
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  }
});
burger.addEventListener('click',()=>{
  const o=document.body.classList.toggle('menu-open');
  burger.setAttribute('aria-expanded',String(o));
  if(o && mnav){ const firstLink = mnav.querySelector('a[href]'); if(firstLink) firstLink.focus(); }
});
