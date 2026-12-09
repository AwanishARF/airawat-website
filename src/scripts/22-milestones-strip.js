/* ================================ MILESTONES STRIP ================================ */
(function(){
  const track=$('#mtrack'), s=$('#mstrip');
  if(!track||!s) return;
  const items=NEWS.filter(n=>n.img&&NEWS_IMG[n.img]);
  const slide=n=>`<a class="mslide" href="${n.url}" target="_blank" rel="noopener"><div class="mimg"><img src="${NEWS_IMG[n.img]}" alt="${esc(n.t)}" loading="lazy" decoding="async"><span class="mtag">${NCAT[n.cat]}</span></div><b>${esc(n.t)}</b>${n.date?`<small>${fmtDate(n.date)}</small>`:''}</a>`;
  track.innerHTML=items.map(slide).join('')+items.map(slide).join('');   // doubled for a seamless loop
  let paused=false, visible=false, scrollingPage=false, scrollT=null, rafId=0, last=performance.now(), pos=0, resumeAt=0, half=0;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const measure=()=>{ half=s.scrollWidth/2; };
  const start=()=>{ if(still||rafId||!visible||paused||scrollingPage) return; last=performance.now(); pos=s.scrollLeft; measure(); rafId=requestAnimationFrame(tick); };
  const stop=()=>{ if(rafId){ cancelAnimationFrame(rafId); rafId=0; } };
  s.addEventListener('mouseenter',()=>{ paused=true; stop(); }); s.addEventListener('mouseleave',()=>{ paused=false; start(); });
  s.addEventListener('pointerdown',()=>{ resumeAt=performance.now()+4000; });
  s.addEventListener('scroll',()=>{ if(Math.abs(s.scrollLeft-pos)>2){ pos=s.scrollLeft; resumeAt=performance.now()+4000; } },{passive:true});
  window.addEventListener('scroll',()=>{ scrollingPage=true; stop(); clearTimeout(scrollT); scrollT=setTimeout(()=>{ scrollingPage=false; start(); },180); },{passive:true});
  window.addEventListener('resize',measure,{passive:true});
  new IntersectionObserver(es=>{ visible=es[0].isIntersecting; if(visible) start(); else stop(); },{rootMargin:'80px'}).observe(s);
  const step=()=>{ const w=s.querySelector('.mslide'); return w? w.getBoundingClientRect().width+16 : 300; };
  const jump=d=>{ resumeAt=performance.now()+5000; s.scrollTo({left:s.scrollLeft+d*step(),behavior:'smooth'}); };
  $('#msPrev').addEventListener('click',()=>jump(-1)); $('#msNext').addEventListener('click',()=>jump(1));
  $('#msAll').addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); $('#news').scrollIntoView({behavior:'smooth'}); });
  function tick(now){
    rafId=0;
    if(still||paused||!visible||scrollingPage||s.offsetParent===null) return;
    const dt=Math.min(50,now-last); last=now;
    if(now>resumeAt && half>0){
      pos+=dt*0.035; if(pos>=half) pos-=half; s.scrollLeft=pos;
    } else pos=s.scrollLeft;
    rafId=requestAnimationFrame(tick);
  }
})();
(function(){
const F=[
 ['fl_map','Flood','57%','of districts vulnerable to extreme flooding','How might a city know which streets will flood an hour before the rain, and where to send pumps first?',['Water-level sensors','Rainfall nowcasting','Drain network data']],
 ['en_forecast','Energy','15%','of power lost in distribution, FY25','How might utilities balance solar, storage and EV charging on grids that are not always stable?',['Smart meter data','EV charging patterns','Feeder-level loss models']],
 ['in_twin','Structures','37,000+','railway bridges over 100 years old','How might every ageing bridge and public building be inspected often, safely and on the record?',['Drone and sensor data','Labelled defect images','Maintenance histories']],
 ['wa_mrf','Waste','54%','of 170,000 tonnes a day is processed','How might a city see every garbage point and route every truck so nothing reaches the drains?',['Collection vehicle GPS','Garbage point imagery','Recovery technology']],
 [null,'Mobility','1.72 lakh','road deaths in India in 2023','How might cities find their most dangerous junctions before the next crash, not after it?',['Crash and FIR records','Camera and signal data','Road safety audits']],
 ['aq_map','Heat and air','128%','rise in heat deaths possible by 2050','How might a city warn its most exposed people, street vendors and outdoor workers, before a heatwave peaks?',['Heat mapping','Low-cost air sensors','Cooling and greening plans']]
];
const M=[
 ['Water','Which neighbourhoods lose the most piped water to leaks and illegal connections, and where?'],
 ['Water','How might a city tell, from meter and complaint data, when supply is unsafe to drink?'],
 ['Water','Which lakes, wetlands and drains are being encroached on, and how fast?'],
 ['Governance','How might a property record stay current without a fresh survey every few years?'],
 ['Governance','How might officers draft replies, orders and reports in Indian languages with a reliable AI assistant?'],
 ['Governance','How might a scheme reach every eligible household without anyone filling the same form twice?'],
 ['Environment','How might a city measure its tree cover and green space every month, ward by ward?'],
 ['Environment','How might construction dust and open burning be spotted and stopped the same day?'],
 ['Environment','How might noise be mapped across a city and tied to the sources that cause it?'],
 ['Infrastructure','How might streetlight, pothole and footpath faults be found by the vehicles already on the road?'],
 ['Infrastructure','How might building plans be checked against rules in minutes, not weeks?'],
 ['Infrastructure','How might informal settlements be mapped so services reach them first?'],
 ['Mobility','How might bus routes be redrawn from where people actually travel, using ticket and phone data?'],
 ['Mobility','How might parking be priced and enforced fairly with the cameras a city already owns?'],
 ['Health and services','How might a city spot a dengue or cholera outbreak from complaints, water tests and clinic visits?'],
 ['Health and services','How might emergency response times be cut by knowing where ambulances and fire tenders should wait?'],
 ['Health and services','How might stray animal and sanitation complaints be predicted and prevented ward by ward?'],
 ['Climate','How might a city track its emissions by sector each year from data it already collects?']
];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const feat=F.map(f=>`<div class="ar"><div class="ar-img${f[0]?'':' ar-none'}"${f[0]?` style="background-image:url(${PIMG[f[0]]})"`:''}></div><div class="ar-top"><h3>${f[1]}</h3><div class="ar-stat"><b>${f[2]}</b><span>${f[3]}</span></div></div><div class="ar-body"><span class="ps-k">Problem statement</span><p class="ps-q">${esc(f[4])}</p><div class="ar-chips"><span class="ps-l">Looking for</span>${f[5].map(c=>`<span>${c}</span>`).join('')}</div><button type="button" class="ps-go" data-ps="${esc(f[1]+': '+f[4])}">Propose a solution <svg><use href="#i-arrow"/></svg></button></div></div>`).join('');
const themes=['All',...new Set(M.map(m=>m[0]))];
const more=`<div class="ps-more"><div class="ps-mh"><div><span class="eyebrow">More open problems</span><h3>And many more. Pick one, or bring your own.</h3></div><div class="ps-f" role="group" aria-label="Filter by theme">${themes.map((t,i)=>`<button type="button" data-th="${t}" aria-pressed="${i?'false':'true'}">${t}</button>`).join('')}</div></div><div class="ps-grid">${M.map((m,i)=>`<button type="button" class="ps-c" data-theme="${m[0]}" data-ps="${esc(m[0]+': '+m[1])}"><span class="ps-t">${m[0]} · ${String(i+1).padStart(2,'0')}</span><span class="ps-q">${esc(m[1])}</span><span class="ps-a">Propose a solution <svg><use href="#i-arrow"/></svg></span></button>`).join('')}</div></div>`;
const host=document.getElementById('areas2');
host.innerHTML=feat;
host.insertAdjacentHTML('afterend',more);
const wrap=host.parentElement;
wrap.addEventListener('click',e=>{
  const f=e.target.closest('.ps-f button');
  if(f){wrap.querySelectorAll('.ps-f button').forEach(b=>b.setAttribute('aria-pressed',b===f?'true':'false'));
    const th=f.dataset.th; wrap.querySelectorAll('.ps-c').forEach(c=>c.hidden=!(th==='All'||c.dataset.theme===th)); return;}
  const p=e.target.closest('[data-ps]');
  if(p){const t=document.getElementById('ideaTxt'), form=document.getElementById('ideaForm'); if(!t||!form) return;
    t.value='Re: '+p.dataset.ps.replace(/&amp;/g,'&').replace(/&lt;/g,'<')+'\n\nOur idea: ';
    form.scrollIntoView({behavior:'smooth',block:'center'});
    setTimeout(()=>{t.focus();t.setSelectionRange(t.value.length,t.value.length);},500);}
});
})();
