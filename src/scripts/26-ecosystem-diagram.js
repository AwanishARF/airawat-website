/* ================================ ECOSYSTEM DIAGRAM ================================
   Draws a connector from every institution into Airawat, and from Airawat out to every
   kind of city body. Small pulses travel upward along each line to show the direction. */
function drawEco(){
  const dg=$('#ecoDiagram'), svg=$('#dgSvg'); if(!dg||dg.offsetParent===null) return;
  const R=dg.getBoundingClientRect(), hub=$('#dgHub').getBoundingClientRect();
  svg.setAttribute('viewBox',`0 0 ${R.width} ${R.height}`);
  const hx=hub.left+hub.width/2-R.left, hTop=hub.top-R.top, hBot=hub.bottom-R.top;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let out='';
  const path=(x1,y1,x2,y2)=>{const my=(y1+y2)/2;return `M${x1.toFixed(1)},${y1.toFixed(1)} C${x1.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;};
  const pulse=(id,col,dur,delay)=> still?'':`<circle class="pk" r="3.5" fill="${col}"><animateMotion dur="${dur}s" begin="${delay}s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href="#${id}"/></animateMotion></circle>`;
  // institutions -> hub (upward)
  $$('#ecoDiagram [data-down]').forEach((n,i,all)=>{
    const b=n.getBoundingClientRect(); const x=b.left+b.width/2-R.left, y=b.top-R.top-1;
    const id='dgb'+i; out+=`<path id="${id}" class="ln b" data-i="d${i}" d="${path(x,y,hx,hBot+5)}"/>`+pulse(id,'#9A5B6A',2.6,(i*0.43)%2.6);
  });
  // hub -> cities (upward)
  $$('#ecoDiagram [data-up]').forEach((n,i)=>{
    const b=n.getBoundingClientRect(); const x=b.left+b.width/2-R.left, y=b.bottom-R.top+1;
    const id='dgt'+i; out+=`<path id="${id}" class="ln t" data-i="u${i}" d="${path(hx,hTop-5,x,y)}"/>`+pulse(id,'#52769A',2.4,(i*0.6+1.2)%2.4);
  });
  svg.innerHTML=out;
}
// highlight a node's connector on hover
$$('#ecoDiagram .dg-node').forEach(n=>{
  const key=()=>{const list=n.hasAttribute('data-up')?$$('#ecoDiagram [data-up]'):$$('#ecoDiagram [data-down]');return (n.hasAttribute('data-up')?'u':'d')+list.indexOf(n);};
  n.addEventListener('mouseenter',()=>{n.classList.add('hot');const p=$(`#dgSvg [data-i="${key()}"]`);if(p)p.classList.add('hot');});
  n.addEventListener('mouseleave',()=>{n.classList.remove('hot');$$('#dgSvg .hot').forEach(p=>p.classList.remove('hot'));});
});
addEventListener('resize',()=>{clearTimeout(drawEco.t);drawEco.t=setTimeout(drawEco,80);});
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(drawEco);
