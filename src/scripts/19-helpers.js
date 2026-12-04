/* ================================ HELPERS ================================ */
const $ = (s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bySlug = Object.fromEntries(PRODUCTS.map(p=>[p.slug,p]));
const arrow = '<svg><use href="#i-arrow"/></svg>';
const TBC = t => `<span class="tbc">${esc(t)}</span>`;

/* Placeholder builder. kind: image | video | photo | logo */
function ph({kind='image', desc, spec='', cls='', dark=false}){
  const icon = kind==='video' ? 'i-play' : kind==='photo' ? 'i-user' : kind==='logo' ? 'i-logo' : 'i-img';
  const label = kind==='video' ? 'Video placeholder' : kind==='photo' ? 'Photo placeholder' : kind==='logo' ? 'Logo placeholder' : 'Image placeholder';
  return `<div class="ph ${kind==='video'?'video':''} ${dark?'dark-ph':''} ${cls}" data-ph="${kind}" data-desc="${esc(desc)}" data-spec="${esc(spec)}">
    <div class="ph-ic"><svg><use href="#${icon}"/></svg></div><div class="ph-kind">${label}</div><div class="ph-desc">${esc(desc)}</div>${spec?`<div class="ph-spec">${esc(spec)}</div>`:''}</div>`;
}
