/* ================================ PLATFORM DIAGRAM ================================ */
function drawPf(){
  const dg=$('#pfDiagram'), svg=$('#pfSvg'); if(!dg||dg.offsetParent===null) return;
  const R=dg.getBoundingClientRect(), H=$('#pfHub').getBoundingClientRect();
  svg.setAttribute('viewBox',`0 0 ${R.width} ${R.height}`);
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches, narrow=innerWidth<900;
  const cx=H.left+H.width/2-R.left, top=H.top-R.top, bot=H.bottom-R.top, lft=H.left-R.left, rgt=H.right-R.left, cy=(top+bot)/2;
  const C=(x1,y1,x2,y2,h)=>h?`M${x1},${y1} C${(x1+x2)/2},${y1} ${(x1+x2)/2},${y2} ${x2},${y2}`:`M${x1},${y1} C${x1},${(y1+y2)/2} ${x2},${(y1+y2)/2} ${x2},${y2}`;
  const pulse=(id,col,dur,d)=>still?'':`<circle r="3.5" fill="${col}"><animateMotion dur="${dur}s" begin="${d}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`;
  let o='',n=0;
  const b=el=>el.getBoundingClientRect();
  // data sources -> hub (down)
  $$('#pfDiagram [data-pf="src"]').forEach((e,i)=>{const r=b(e);const id='pf'+(n++);o+=`<path id="${id}" class="ln g" d="${C(r.left+r.width/2-R.left,r.bottom-R.top,cx+(i-2.5)*14,top,false)}"/>`+pulse(id,'#9BB3CC',2.6,i*.35);});
  // hub -> services (down)
  $$('#pfDiagram [data-pf="out"]').forEach((e,i)=>{const r=b(e);const id='pf'+(n++);o+=`<path id="${id}" class="ln g" d="${C(cx+(i-1.5)*16,bot,r.left+r.width/2-R.left,r.top-R.top,false)}"/>`+pulse(id,'#9BB3CC',2.4,i*.5+.4);});
  if(!narrow){
    // hub -> cities (install)
    $$('#pfDiagram [data-pf="city"]').forEach((e,i)=>{const r=b(e);const id='pf'+(n++);o+=`<path id="${id}" class="ln t" d="${C(lft,cy+(i-1)*18,r.right-R.left,r.top+r.height/2-R.top,true)}"/>`+pulse(id,'#52769A',2.2,i*.6);});
    // innovators -> hub (publish)
    $$('#pfDiagram [data-pf="inno"]').forEach((e,i)=>{const r=b(e);const id='pf'+(n++);o+=`<path id="${id}" class="ln b" d="${C(r.left-R.left,r.top+r.height/2-R.top,rgt,cy+(i-1)*18,true)}"/>`+pulse(id,'#9A5B6A',2.2,i*.6+.3);});
  }
  svg.innerHTML=o;
}
addEventListener('resize',()=>{clearTimeout(drawPf.t);drawPf.t=setTimeout(drawPf,80);});
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(drawPf);
