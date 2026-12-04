/* ============================================================
   PERFORMANCE, SCROLL REVEALS, PRECISION CURSOR & PACING
   ============================================================ */
(function(){
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Pause infinite decorative animations when off-screen */
  if('IntersectionObserver' in window){
    const animSel = '.dg, .iso-hero, .atl, .marquee, .logos-rail, .ax-map, .adopt';
    const animIO = new IntersectionObserver(es=>{
      es.forEach(e=>e.target.classList.toggle('in-view', e.isIntersecting));
    },{rootMargin:'80px 0px'});
    document.querySelectorAll(animSel).forEach(el=>animIO.observe(el));
  } else {
    document.querySelectorAll('.dg, .iso-hero, .atl, .marquee, .logos-rail, .ax-map, .adopt').forEach(el=>el.classList.add('in-view'));
  }

  /* 2. Quiet scroll-reveal observer (per active page, GPU transform+opacity only) */
  let srIO = null;
  const SR_SEL = '.sec-head, .stat, .why-two, .vb-in > *, .hc, .tcard, .pcard, .indc, .ncard, .fcard, .inst-c, .cs-card';
  function initReveals(){
    const page = document.querySelector('.page.is-active');
    if(!page) return;
    if(reduced || !('IntersectionObserver' in window)){
      page.querySelectorAll('.sr').forEach(el=>el.classList.add('sr-in'));
      return;
    }
    if(srIO) srIO.disconnect();
    srIO = new IntersectionObserver(es=>{
      es.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('sr-in');
          srIO.unobserve(e.target);
        }
      });
    },{threshold:0.06, rootMargin:'0px 0px -32px 0px'});

    const targets = page.querySelectorAll(SR_SEL);
    targets.forEach((el, idx)=>{
      if(el.classList.contains('sr-in')) return;
      el.classList.add('sr');
      // Subtle stagger for sibling cards/items
      const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : idx;
      el.style.setProperty('--sr-d', Math.min(sib, 4) * 45 + 'ms');
      srIO.observe(el);
    });
  }
  initReveals();
  window.addEventListener('routechange', ()=>setTimeout(initReveals, 30));

  /* 3. Progressive disclosure for Home case studies (reduces cognitive load) */
  const hcards = document.querySelector('.page[data-route="home"] .hcards');
  const hbtn = document.getElementById('hcardsToggle');
  const hcnt = document.getElementById('hcardsCount');
  if(hcards && hbtn){
    const cards = [...hcards.querySelectorAll('.hc')];
    const INITIAL = 4;
    let expanded = false;
    const syncCards = ()=>{
      cards.forEach((c, i)=>{ c.hidden = !expanded && i >= INITIAL; });
      hbtn.textContent = expanded ? 'Show fewer deployments' : `Show all ${cards.length} deployments`;
      hbtn.setAttribute('aria-expanded', String(expanded));
      if(hcnt) hcnt.textContent = expanded ? `Showing all ${cards.length} deployments` : `Showing ${Math.min(INITIAL, cards.length)} of ${cards.length} deployments`;
      if(expanded) setTimeout(initReveals, 20);
    };
    hbtn.addEventListener('click', ()=>{ expanded = !expanded; syncCards(); });
    syncCards();
  }

  /* 4. Precision brand cursor (desktop fine pointer only; sleeps at 0% CPU when still) */
  if(!reduced && matchMedia('(hover: hover) and (pointer: fine)').matches){
    const dot = document.createElement('div'); dot.className = 'arw-cur-dot'; dot.setAttribute('aria-hidden','true');
    const ring = document.createElement('div'); ring.className = 'arw-cur-ring'; ring.setAttribute('aria-hidden','true');
    document.body.append(ring, dot);

    let mx = -100, my = -100, rx = -100, ry = -100, vis = false, raf = 0;
    const INTERACTIVE = 'a, button, [role="button"], input, select, textarea, summary, .dg-node, .ax-t';

    function step(){
      raf = 0;
      rx += (mx - rx) * 0.22;
      ry += (my - ry) * 0.22;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
      if(Math.abs(mx - rx) > 0.35 || Math.abs(my - ry) > 0.35){
        raf = requestAnimationFrame(step);
      }
    }

    document.addEventListener('pointermove', e=>{
      mx = e.clientX; my = e.clientY;
      if(!vis){
        vis = true; rx = mx; ry = my;
        dot.classList.add('is-vis'); ring.classList.add('is-vis');
      }
      const t = e.target;
      const hover = !!(t && t.closest && t.closest(INTERACTIVE));
      const dark = !!(t && t.closest && t.closest('.dark, .iso-hero, .dg, footer.footer'));
      dot.classList.toggle('is-hover', hover);
      ring.classList.toggle('is-hover', hover);
      dot.classList.toggle('on-dark', dark);
      ring.classList.toggle('on-dark', dark);
      if(!raf) raf = requestAnimationFrame(step);
    }, {passive:true});

    document.addEventListener('pointerdown', ()=>ring.classList.add('is-down'), {passive:true});
    document.addEventListener('pointerup', ()=>ring.classList.remove('is-down'), {passive:true});
    document.addEventListener('pointerleave', ()=>{
      vis = false; dot.classList.remove('is-vis'); ring.classList.remove('is-vis');
    });
  }

  /* 5. Tier 1-3 auto-cycling accordion (starts collapsed, opens one by one every 5s, pauses on hover) */
  document.querySelectorAll('.iso-tiers').forEach(list=>{
    const items = [...list.querySelectorAll('li[data-tier]')];
    if(!items.length) return;
    let cur = -1, hovered = false, visible = false, timer = null;

    items.forEach((li, idx)=>{
      li.setAttribute('tabindex', '0');
      li.setAttribute('role', 'button');
      li.setAttribute('aria-expanded', 'false');
      const activate = ()=>{
        const next = (cur === idx) ? -1 : idx;
        open(next);
        restart();
      };
      li.addEventListener('click', activate);
      li.addEventListener('keydown', e=>{
        if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); activate(); }
      });
    });

    function open(idx){
      cur = idx;
      list.classList.remove('is-running');
      items.forEach((li, i)=>{
        const on = i === cur;
        li.classList.toggle('is-open', on);
        li.setAttribute('aria-expanded', String(on));
      });
      if(cur >= 0 && !reduced){
        void list.offsetWidth; // restart 5s progress hairline cleanly
        list.classList.add('is-running');
      }
    }

    function clear(){ if(timer){ clearTimeout(timer); timer = null; } }
    function schedule(){
      clear();
      if(reduced || hovered || !visible) return;
      timer = setTimeout(()=>{
        const next = (cur + 1) % items.length;
        open(next);
        schedule();
      }, 5000);
    }
    function restart(){ clear(); schedule(); }

    list.addEventListener('mouseenter', ()=>{ hovered = true; list.classList.add('is-paused'); clear(); });
    list.addEventListener('mouseleave', ()=>{ hovered = false; list.classList.remove('is-paused'); schedule(); });
    list.addEventListener('focusin', ()=>{ hovered = true; list.classList.add('is-paused'); clear(); });
    list.addEventListener('focusout', e=>{ if(!list.contains(e.relatedTarget)){ hovered = false; list.classList.remove('is-paused'); schedule(); } });

    if('IntersectionObserver' in window){
      new IntersectionObserver(es=>{
        visible = es[0].isIntersecting;
        if(visible){ schedule(); }
        else { clear(); }
      }, {threshold:0.25}).observe(list);
    } else {
      visible = true; schedule();
    }
  });
})();
