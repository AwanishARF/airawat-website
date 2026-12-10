(function(){
  var SLUG='beneficiary-intelligence';
  document.querySelectorAll('img[data-pimg]').forEach(function(i){ if(typeof PIMG!=='undefined' && PIMG[i.dataset.pimg]) i.src=PIMG[i.dataset.pimg]; });
  var pg=document.querySelector('.page[data-route="product-'+SLUG+'"]');
  if(pg){
    var m=pg.querySelector('.built p.muted');
    if(m) m.textContent=m.textContent.replace('Runs on the Airawat Stack, so it shares data with the other products.','Runs on AirawatOS inside the state’s own data centre, and shares with other products only what the state chooses.');
    var s=pg.querySelector('details.shots summary span'); if(s) s.textContent='8 shots · ~56s';
    pg.querySelectorAll('.case-img img').forEach(function(i){
      i.setAttribute('data-bi-zoom','');
      i.setAttribute('tabindex','0');
      i.setAttribute('role','button');
      i.setAttribute('aria-label','Enlarge image: '+(i.alt||'case study figure'));
    });
    var cl=pg.querySelector('.closing h2'); if(cl) cl.textContent=cl.textContent.replace("on your city’s data","on your state’s data").replace("on your city's data","on your state's data");
  }
  document.querySelectorAll('a.pcard[href="#product-'+SLUG+'"] .by span').forEach(function(e){ e.textContent='Built by Airawat, with CDIS, IIT Kanpur'; });
  var z=document.getElementById('biZoom'), zi=z.querySelector('img'), zc=z.querySelector('figcaption'), zbtn=z.querySelector('button'), opener=null;
  function openZoom(im){
    opener=im; zi.src=im.currentSrc||im.src; zi.alt=im.alt; zc.textContent=im.alt; z.hidden=false;
    if(zbtn) zbtn.focus();
  }
  function close(){ z.hidden=true; zi.removeAttribute('src'); if(opener){ try{ opener.focus(); }catch(_){} opener=null; } }
  document.addEventListener('click',function(e){
    var im=e.target.closest && e.target.closest('img[data-bi-zoom]');
    if(im){ e.preventDefault(); openZoom(im); return; }
    if(!z.hidden && (e.target===z || e.target.closest('.bi-zoom button') || e.target===zi)) close();
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape' && !z.hidden){ close(); return; }
    if(!z.hidden && e.key==='Tab' && zbtn){ e.preventDefault(); zbtn.focus(); return; }
    if((e.key==='Enter' || e.key===' ') && document.activeElement && document.activeElement.matches && document.activeElement.matches('img[data-bi-zoom]')){
      e.preventDefault(); openZoom(document.activeElement);
    }
  });
})();
