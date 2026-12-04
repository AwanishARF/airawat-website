/* ================================ MENUS ================================ */
const dd=$('#techDD'), prodItem=$('#prodItem'), resDD=$('#resDD');
function closeMenus(){
  dd.classList.remove('open'); prodItem.classList.remove('sub-open'); dd.querySelector('button').setAttribute('aria-expanded','false');
  if(resDD){ resDD.classList.remove('open'); resDD.querySelector('button').setAttribute('aria-expanded','false'); }
  document.body.classList.remove('menu-open'); $('#burger').setAttribute('aria-expanded','false');
}
let ddOpenedAt=0;
function ddSet(o){dd.classList.toggle('open',o);dd.querySelector('button').setAttribute('aria-expanded',o);if(o)ddOpenedAt=performance.now();else prodItem.classList.remove('sub-open');}
// a click right after hover-open keeps it open (previously it toggled shut, hiding Platform/Products)
dd.querySelector('button').addEventListener('click',e=>{e.stopPropagation();ddSet(true);});   // always opens; closes on outside click, Escape or picking an item
dd.addEventListener('mouseenter',()=>{if(!dd.classList.contains('open'))ddSet(true)});
dd.addEventListener('mouseleave',()=>{dd.classList.remove('open');prodItem.classList.remove('sub-open')});
prodItem.addEventListener('mouseenter',()=>prodItem.classList.add('sub-open'));
prodItem.addEventListener('mouseleave',()=>prodItem.classList.remove('sub-open'));
prodItem.addEventListener('focusin',()=>prodItem.classList.add('sub-open'));
document.addEventListener('click',e=>{ if(!dd.contains(e.target)) {dd.classList.remove('open');prodItem.classList.remove('sub-open')} });
if(resDD){
  const rbtn=resDD.querySelector('button');
  const rset=o=>{ resDD.classList.toggle('open',o); rbtn.setAttribute('aria-expanded',o); };
  rbtn.addEventListener('click',e=>{ e.stopPropagation(); rset(!resDD.classList.contains('open')); });
  resDD.addEventListener('mouseenter',()=>rset(true));
  resDD.addEventListener('mouseleave',()=>rset(false));
  document.addEventListener('click',e=>{ if(!resDD.contains(e.target)) rset(false); });
  const rmark=()=>{ const r=state.cur||(location.hash||'#home').slice(1); rset(false); resDD.classList.toggle('active', r==='case-studies'||r.startsWith('case-')||r==='blogs'||r.startsWith('blog-')); };
  window.addEventListener('routechange',rmark); window.addEventListener('hashchange',rmark); rmark();
}
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeMenus(); });
$('#burger').addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');$('#burger').setAttribute('aria-expanded',o)});
