/* ============ THE CITY TWIN: four isometric layers (physical, process, simulation, decision), assembled on arrival ============ */
document.querySelectorAll('.iso-stack').forEach((host, IX)=>{
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const S = 22, N = 12, CX = 500, CY = 760;
  const P = (x,y,z)=>[CX + (x - y) * S * 0.866, CY + (x + y) * S * 0.5 - z];
  const pt = a => a.map(v=>v.toFixed(1)).join(',');
  const poly = (pts, attrs) => `<polygon points="${pts.map(pt).join(' ')}" ${attrs}/>`;
  const line = (a,b,attrs) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" ${attrs}/>`;
  const path = (pts) => 'M' + pts.map(pt).join(' L');
  const Z = [0, 220, 440, 660];                                   // physical, process, simulation, decision
  const COL = ['#9BB3CC', '#B9C4B3', '#B99366', '#C99AA2'];
  let rnd = 11; const R = ()=> (rnd = (rnd * 9301 + 49297) % 233280) / 233280;
  const river = z => { const a=[]; for(let t=0;t<=24;t++){ const y=t/2; a.push(P(3.2+1.6*Math.sin(y*.55)+ (y>8?(y-8)*.55:0), y, z)); } return a; };

  function plane(z, c, i){
    let g = poly([P(0,0,z),P(N,0,z),P(N,N,z),P(0,N,z)], `class="iso-face" fill="rgba(22,32,44,.9)" stroke="${c}" stroke-width="1.3"`);
    for(let k=1;k<N;k++){ const w = k%4===0 ? `stroke="#52769A" stroke-opacity=".55" stroke-width="1.6"` : `stroke="${c}" stroke-opacity=".12" stroke-width=".6"`;
      g += line(P(k,0,z),P(k,N,z),w) + line(P(0,k,z),P(N,k,z),w); }
    g += `<path d="${path(river(z))}" class="iso-river" style="stroke-opacity:${i===0?.8:.45}"/>`;
    return g;
  }
  function box(x,y,z,w,d,h,col,stroke){
    const t=[P(x,y,z+h),P(x+w,y,z+h),P(x+w,y+d,z+h),P(x,y+d,z+h)];
    const l=[P(x,y+d,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x,y+d,z+h)];
    const r=[P(x+w,y,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x+w,y,z+h)];
    const s=`stroke="${stroke}" stroke-width=".7"`;
    return `<g class="iso-bld" style="--d:${(R()*1.1).toFixed(2)}s">${poly(l,`fill="${col[1]}" ${s}`)}${poly(r,`fill="${col[2]}" ${s}`)}${poly(t,`fill="${col[0]}" ${s}`)}</g>`;
  }

  /* 01 physical twin: what exists, and where */
  let L1 = plane(Z[0], COL[0], 0);
  const BS = ['#3E5A78','#2C415A','#22354A'], BL = '#9BB3CC';
  const blds = [];
  for(let i=0;i<70;i++){ const x=.4+R()*10.9, y=.4+R()*10.9; const rx=3.2+1.6*Math.sin(y*.55)+(y>8?(y-8)*.55:0);
    if(Math.abs(x-rx)<1 || x%4<.35 || y%4<.35) continue; blds.push([x,y,.45+R()*.45,.45+R()*.45, 8+R()*(R()<.25?62:30)]); }
  blds.sort((a,b)=>(a[0]+a[1])-(b[0]+b[1])).forEach(b=> L1 += box(b[0],b[1],Z[0],b[2],b[3],b[4],BS,BL));

  /* 02 process twin: how the city works (routing, SLAs, approval chains) */
  let L2 = plane(Z[1], COL[1], 1);
  [[1,6],[8,2],[5,5],[9,8]].forEach(([x,y],i)=> L2 += poly([P(x,y,Z[1]),P(x+1.2,y,Z[1]),P(x+1.2,y+1.2,Z[1]),P(x,y+1.2,Z[1])],`class="iso-cell" style="--d:${(i*.6).toFixed(1)}s" fill="#96A394"`));
  const main=[[1.5,1.5],[4,3.5],[4.5,6],[7,8.2],[6.5,10.5],[9.5,11]].map(([x,y])=>P(x,y,Z[1]+1));
  const branches=[[[4,3.5],[0.6,8]],[[4,3.5],[1.2,0.4]],[[7,8.2],[11,4.5]],[[4.5,6],[0.8,9.5]]];
  L2 += `<path id="isoN${IX}" d="${path(main)}" class="iso-net"/>`;
  branches.forEach(([a,b],i)=>{ const A=P(a[0],a[1],Z[1]+1),B=P(b[0],b[1],Z[1]+1);
    L2 += `<path id="isoB${IX}_${i}" d="M${pt(A)} L${pt(B)}" class="iso-branch"/><circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="3.6" fill="#F5F3EC"/>`;
    if(!still) L2 += `<circle r="2.4" fill="#F5F3EC"><animateMotion dur="${(2+i*.4).toFixed(1)}s" repeatCount="indefinite"><mpath href="#isoB${IX}_${i}"/></animateMotion></circle>`; });
  main.forEach(p=> L2 += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5" fill="#B9C4B3" class="iso-node"/>`);
  if(!still) L2 += `<circle r="3.4" fill="#F5F3EC"><animateMotion dur="4s" repeatCount="indefinite"><mpath href="#isoN${IX}"/></animateMotion></circle>`;

  /* 03 simulation twin: what could happen (flood depth, PM2.5, demand, revenue scenarios) */
  let L3 = plane(Z[2], COL[2], 2);
  const H = (x,y)=> 70*Math.exp(-((x-3.5)**2+(y-7)**2)/7) + 42*Math.exp(-((x-8.5)**2+(y-3.5)**2)/5) + 6*Math.sin(x*1.1)*Math.cos(y*.8);
  let mesh=''; const M=24;
  for(let i=0;i<=M;i++){ let a='',b=''; for(let j=0;j<=M;j++){ const u=i*N/M, v=j*N/M;
      a += (j?' L':'M') + pt(P(u,v,Z[2]+H(u,v))); b += (j?' L':'M') + pt(P(v,u,Z[2]+H(v,u))); }
    mesh += `<path class="iso-mesh" d="${a}"/><path class="iso-mesh" d="${b}"/>`; }
  L3 += `<g class="iso-terrain">${mesh}</g>`;
  const pk = P(3.5,7,Z[2]+H(3.5,7)+4); L3 += `<circle cx="${pk[0].toFixed(1)}" cy="${pk[1].toFixed(1)}" r="6" fill="#F5F3EC" class="iso-peak"/><circle cx="${pk[0].toFixed(1)}" cy="${pk[1].toFixed(1)}" r="6" class="iso-peak-ring"/>`;

  /* 04 decision twin: what was decided, and what followed */
  let L4 = plane(Z[3], COL[3], 3);
  [[[4.8,0],[5.6,3],[8,6.2],[12,6.4]],[[0,7.6],[3.4,7],[6.5,9],[7.2,12]],[[8,6.2],[9.5,12]]].forEach(seg=> L4 += `<path d="${path(seg.map(([x,y])=>P(x,y,Z[3]+1)))}" class="iso-bound"/>`);
  [[2.2,2.4],[8.4,2.2],[3.6,9.2],[9.4,8.8]].forEach(([x,y],i)=>{ const pts=[P(x,y,Z[3]+1),P(x+1.8,y,Z[3]+1),P(x+1.8,y+1.8,Z[3]+1),P(x,y+1.8,Z[3]+1)];
    const c=P(x+.9,y+.9,Z[3]+1), top=[c[0],c[1]-34];
    L4 += `<g class="iso-pin" style="--d:${(i*.25).toFixed(2)}s">${poly(pts,'fill="rgba(154,91,106,.55)" stroke="#C99AA2" stroke-width="1.2"')}${line(c,top,'stroke="#E8D3D6" stroke-width="1.4"')}<circle cx="${top[0].toFixed(1)}" cy="${top[1].toFixed(1)}" r="5.5" fill="#E8D3D6"/><circle cx="${top[0].toFixed(1)}" cy="${top[1].toFixed(1)}" r="2.2" fill="#9A5B6A"/></g>`; });

  /* frame: corner risers carrying evidence up, and the outcomes loop on the left */
  let V=''; [[0,0],[N,0],[0,N]].forEach(([x,y],i)=>{ const a=P(x,y,Z[0]), b=P(x,y,Z[3]);
    V += `<path id="isoV${IX}_${i}" d="M${pt(a)} L${pt(b)}" class="iso-riser"/>`;
    if(!still) V += `<rect width="4" height="4" x="-2" y="-2" fill="${i?'#9BB3CC':'#C99AA2'}"><animateMotion dur="${(3.6+i*.5).toFixed(1)}s" begin="${(i*.7).toFixed(1)}s" repeatCount="indefinite"><mpath href="#isoV${IX}_${i}"/></animateMotion></rect>`; });
  const lb = P(0,N,Z[0]), lt = P(0,N,Z[3]), bx = lb[0]-56;
  const loop = `<g class="iso-loop"><path d="M${(lb[0]-8).toFixed(1)} ${lb[1].toFixed(1)} H${bx} V${lt[1].toFixed(1)} H${(lt[0]-14).toFixed(1)}" class="iso-loop-p"/>
    <path d="M${(lt[0]-24).toFixed(1)} ${(lt[1]-8).toFixed(1)} L${(lt[0]-12).toFixed(1)} ${lt[1].toFixed(1)} L${(lt[0]-24).toFixed(1)} ${(lt[1]+8).toFixed(1)}" class="iso-loop-a"/>
    <text transform="translate(${bx-14} ${((lb[1]+lt[1])/2).toFixed(1)}) rotate(-90)" text-anchor="middle" class="iso-loop-t">OUTCOMES BECOME NEW EVIDENCE</text></g>`;

  host.innerHTML = `<svg viewBox="180 30 580 1020" role="img" aria-label="The city twin in four layers: physical, process, simulation and decision. Outcomes flow back as new evidence.">
    ${loop}<g class="iso-risers">${V}</g>
    <g class="iso-layer l1" data-layer="1">${L1}</g>
    <g class="iso-layer l2" data-layer="2">${L2}</g>
    <g class="iso-layer l3" data-layer="3">${L3}</g>
    <g class="iso-layer l4" data-layer="4">${L4}</g>
  </svg>`;

  /* labels sit beside each layer's right corner */
  const svg = host.querySelector('svg'), art = host.parentElement, hero = host.closest('.iso-hero');
  const place = ()=>{ const r = svg.getBoundingClientRect(), k = r.width/580, hr = art.getBoundingClientRect();
    [1,2,3,4].forEach(n=>{ const lab = art.querySelector(`.iso-lab[data-layer="${n}"]`); if(!lab) return;
      const [x,y] = P(N,0,Z[n-1]); lab.style.top = (r.top - hr.top + (y-30)*k - 14) + 'px'; lab.style.setProperty('--lx', (r.left - hr.left + (x-180)*k) + 'px'); }); };
  const mq = matchMedia('(max-width:980px)');
  const place0 = place;
  const placeAll = ()=>{ if(mq.matches){ art.querySelectorAll('.iso-lab').forEach(l=>{ l.style.top=''; }); return; } place0(); };
  addEventListener('resize', placeAll); setTimeout(placeAll, 60);

  /* hover a layer or its label: that layer lights up and its label opens with the detail */
  const svgEl = host.querySelector('svg');
  const focus = ns => { hero.classList.toggle('has-focus', !!ns.length);
    host.querySelectorAll('.iso-layer').forEach(g=>g.classList.toggle('on', ns.includes(+g.dataset.layer)));
    art.querySelectorAll('.iso-lab').forEach(l=>l.classList.toggle('on', ns.includes(+l.dataset.layer)));
    const cap = art.querySelector('.iso-cap'); if(!cap) return; cap.dataset.base = cap.dataset.base || cap.innerHTML;
    const l = ns.length===1 ? art.querySelector(`.iso-lab[data-layer="${ns[0]}"]`) : null;
    cap.classList.toggle('detail', !!l); cap.style.setProperty('--c', l ? getComputedStyle(l).getPropertyValue('--c') : '');
    cap.innerHTML = l ? `<b>${l.querySelector('b').textContent}</b>${l.querySelector('p').textContent}` : cap.dataset.base;
    /* phones: a small card floats just above the tapped layer, so the detail sits where the eye is */
    let pop = art.querySelector('.iso-pop'); if(!pop){ pop=document.createElement('div'); pop.className='iso-pop'; pop.setAttribute('role','status'); art.appendChild(pop); }
    if(!(mq.matches && l)){ pop.classList.remove('on'); return; }
    const g = host.querySelector(`.iso-layer[data-layer="${ns[0]}"] .iso-face`), gr = g.getBoundingClientRect(), ar = art.getBoundingClientRect();
    pop.style.setProperty('--c', getComputedStyle(l).getPropertyValue('--c'));
    pop.innerHTML = `<span>${l.querySelector('em').textContent}</span><b>${l.querySelector('b').textContent}</b><p>${l.querySelector('p').textContent}</p>`;
    pop.classList.add('on');
    const h = pop.offsetHeight; pop.style.top = Math.max(0, gr.top - ar.top - h - 8) + 'px'; };
  host.querySelectorAll('.iso-layer').forEach(g=>{ g.addEventListener('pointerenter',()=>focus([+g.dataset.layer])); g.addEventListener('pointerleave',()=>focus([])); });
  art.querySelectorAll('.iso-lab').forEach(l=>l.addEventListener('click',()=>focus(l.classList.contains('on')?[]:[+l.dataset.layer])));
  host.querySelectorAll('.iso-layer').forEach(g=>g.addEventListener('click',()=>focus(g.classList.contains('on')?[]:[+g.dataset.layer])));
  art.querySelectorAll('.iso-lab').forEach(l=>{ l.addEventListener('pointerenter',()=>focus([+l.dataset.layer])); l.addEventListener('pointerleave',()=>focus([])); });
  /* Keep left-column pointer movement independent so the City Twin diagram stays rock-steady */

  /* launch: replay the assembly when the page opens or the band scrolls into view */
  const play = ()=>{ hero.classList.remove('play'); void hero.offsetWidth; hero.classList.add('play'); setTimeout(placeAll, 80); };
  const route = host.closest('.page')?.dataset.route;
  if(route==='platform'){
    addEventListener('routechange', ()=>{ if(state.cur==='platform') play(); });
    if((location.hash||'').replace('#','')==='platform') play();
  } else {
    const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ play(); io.unobserve(hero); } }),{threshold:.3});
    io.observe(hero);
    addEventListener('routechange', ()=>{ if(state.cur===route){ hero.classList.remove('play'); io.observe(hero); } });
  }
});


document.addEventListener('click',e=>{const a=e.target.closest('[data-sol]'); if(!a) return; e.preventDefault();
  const go2=()=>{const t=document.getElementById(a.dataset.sol); if(t) t.scrollIntoView({behavior:'smooth',block:'start'});};
  if(state.cur!=='solutions'){ go('solutions'); setTimeout(go2,150);} else go2(); });
