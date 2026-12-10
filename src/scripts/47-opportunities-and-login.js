(function(){
  const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
  const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ar='<svg><use href="#i-arrow"/></svg>';
  const pd=s=>{const [d,t]=s.split(' ');const [dd,mm,yy]=d.split('-');return new Date(`${yy}-${mm}-${dd}T${t||'23:59:00'}+05:30`);};
  const fmt=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Kolkata'});
  const tm=d=>d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Kolkata'});
  const now=new Date();

  /* Jobs: from airawat.org/jobs */
  const JOBS=[{title:'Senior Operations Manager',ref:'HR-OPN-2026-0067',place:'Kanpur',type:'Full-time',closes:'15-11-2026 23:59:00',
    jd:'https://airawat.org/files/Sr.%20Operations%20Manager%20Kanpur.pdf',apply:'https://airawat.org/job_application1/new?job_title=HR-OPN-2026-0067'}];
  const jl=q('#jobsList');
  if(jl){ const open=JOBS.filter(j=>pd(j.closes)>now);
    jl.innerHTML=JOBS.map(j=>{const o=pd(j.closes)>now;return `<article class="job"><div><span class="st ${o?'open':'closed'}">${o?'Open':'Closed'}</span><h3>${e(j.title)}</h3><div class="job-meta"><span><b>${e(j.place)}</b></span><span>${e(j.type)}</span><span>Closes <b>${fmt(pd(j.closes))}</b></span><span>Ref. ${e(j.ref)}</span></div></div><div class="job-act"><a class="btn btn-outline" href="${j.jd}" target="_blank" rel="noopener">Job description (PDF) ${ar}</a>${o?`<a class="btn btn-primary" href="${j.apply}" target="_blank" rel="noopener">Apply ${ar}</a>`:''}</div></article>`;}).join('');
    q('#jobsN').textContent=open.length+(open.length===1?' open role':' open roles'); }

  /* Tenders: from airawat.org/tender */
  const F='https://airawat.org/files/';
  const TENDERS=[
    {ref:'ARF/ARF/2025-26/0014',t:'High-end laptop, notebook (Q2)',a:'19-10-2026 12:28:26',b:'29-12-2026 12:28:26',docs:[['Tender document','GeM-Bidding-10056769.pdf']]},
    {ref:'ARF/ARF/2025-26/0013',t:'Continuous Ambient Air Quality Monitoring System, sensor based (Q3)',a:'10-07-2026 18:00:00',b:'10-09-2026 18:30:00',docs:[['Tender document','GeM-Bidding-9476763.pdf']]},
    {ref:'ARF/ARF/2025-26/0012',t:'High-end laptop, notebook (Q2)',a:'29-05-2026 11:30:00',b:'29-08-2026 11:30:00',docs:[['Tender document','GeM-Bidding-9332459.pdf']]},
    {ref:'ARF/ARF/2025-26/0011',t:'Design, supply, installation, commissioning and maintenance of grid-connected ground-mounted solar power plants; design, installation and maintenance of an educational lab or centre; and design, supply, installation, commissioning and maintenance of grid-connected rooftop solar power plants',a:'26-05-2026 19:00:57',b:'26-08-2026 19:00:00',docs:[['Tender document','GeM-Bidding-9286691%20(1).pdf']]},
    {ref:'ARF/ARF/2025-26/0010',t:'Micro UAV as per MHA QR; drone or UAV with customised payload; surveillance drone or UAV (V2); hand-held brush cutter (V2)',a:'06-04-2026 10:30:00',b:'06-07-2026 10:30:00',docs:[['Tender document','GeM-Bidding-9124214.pdf']]},
    {ref:'ARF/ARF/2025-26/0009',t:'Custom bid for cloud-based video conferencing services 2.0; data warehousing services (on-premise or cloud); managed services for cloud',a:'20-03-2026 11:06:34',b:'20-06-2026 11:06:34',docs:[['Tender document','GeM-Bidding-9053259.pdf']]},
    {ref:'ARF/MON/2025-26/0002',t:'Testing, co-location and calibration services for 330 IoT-based ambient air quality monitoring devices against US-EPA FEM/FRM reference monitors',a:'11-03-2026 18:00:00',b:'22-04-2026 16:00:00',note:'Bid end date revised from 1 Apr 2026 to 22 Apr 2026, 16:00, by corrigendum.',docs:[['Corrigendum','calibration330%20corrigendum%20notice.pdf'],['Notice inviting tender','NIT%20for%20Testing_330device_270126..pdf']]},
    {ref:'ARF/ARF/2025-26/0006',t:'Continuous Ambient Air Quality Monitoring System, sensor based (Q3)',a:'05-02-2026 12:30:00',b:'05-05-2026 11:30:00',docs:[['Tender document','GeM-Bidding-8840988.pdf']]},
    {ref:'ARF/MON/2025-26/0001',t:'Supply, deployment and maintenance of an IoT-based air quality monitoring network in Delhi NCT',a:'03-06-2025 13:00:00',b:'14-06-2025 18:00:00',docs:[['Tender document','AQM%20Tender.pdf']]}];
  const tb=q('#tendersBody');
  function drawT(f){ if(!tb) return;
    const rows=TENDERS.map(x=>({...x,o:pd(x.b)>now})).sort((a,b)=>pd(b.b)-pd(a.b)).filter(x=>f==='all'||(f==='open')===x.o);
    tb.innerHTML=rows.length?rows.map(x=>`<tr><td class="ref">${e(x.ref)}</td><td class="ttl">${e(x.t)}${x.note?`<span class="note">${e(x.note)}</span>`:''}</td><td class="dt" data-l="Opens">${fmt(pd(x.a))}<small>${tm(pd(x.a))}</small></td><td class="dt" data-l="Closes">${fmt(pd(x.b))}<small>${tm(pd(x.b))}</small></td><td class="st-c"><span class="st ${x.o?'open':'closed'}">${x.o?'Open':'Closed'}</span></td><td class="docs">${x.docs.map(d=>`<a href="${F+d[1]}" target="_blank" rel="noopener">${e(d[0])} (PDF) ${ar}</a>`).join('')}</td></tr>`).join('')
      :`<tr><td colspan="6" style="color:var(--muted)">No ${f} tenders right now.</td></tr>`;
    const n=TENDERS.filter(x=>pd(x.b)>now).length; q('#tendersN').textContent=`${n} open · ${TENDERS.length} listed`; }
  drawT('all');
  qa('[data-tf]').forEach(b=>b.addEventListener('click',()=>{qa('[data-tf]').forEach(x=>x.classList.toggle('on',x===b));drawT(b.dataset.tf);}));

  /* Opportunities dropdown */
  const od=q('#oppDD');
  if(od){ const btn=od.querySelector('button'); const set=o=>{od.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);};
    btn.addEventListener('click',ev=>{ev.stopPropagation();set(!od.classList.contains('open'));});
    od.addEventListener('mouseenter',()=>set(true)); od.addEventListener('mouseleave',()=>set(false));
    document.addEventListener('click',ev=>{if(!od.contains(ev.target))set(false);});
    document.addEventListener('keydown',ev=>{if(ev.key==='Escape')set(false);});
    const mark=()=>{const r=(typeof state!=='undefined'&&state.cur)?state.cur:(typeof routeFromPath==='function'?routeFromPath(location.pathname):(location.hash||'#home').slice(1));set(false);od.classList.toggle('active',r==='jobs'||r==='tenders');};
    window.addEventListener('routechange',mark); window.addEventListener('hashchange',mark); mark(); }

  /* Login: field-level validation & invalid credential error feedback */
  const card=q('.lg-card');
  if(card){
    const msg=q('.lg-msg',card);
    const emailRe=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const setErr=(inp,errId,text)=>{
      const bad=!!text;
      if(inp){ inp.toggleAttribute('aria-invalid',bad); inp.closest('.jf-f')?.classList.toggle('bad',bad); }
      const el=errId?q('#'+errId,card):null;
      if(el) el.textContent=text||'';
      return bad;
    };
    const clearAll=()=>{
      qa('input',card).forEach(i=>{ i.removeAttribute('aria-invalid'); i.closest('.jf-f')?.classList.remove('bad'); });
      qa('.jf-err',card).forEach(el=>{ el.textContent=''; });
      msg.textContent=''; msg.className='lg-msg';
    };
    const show=n=>{ qa('.lg-p',card).forEach(p=>p.classList.toggle('on',p.dataset.lp===n)); clearAll(); const f=q(`.lg-p[data-lp="${n}"] input`,card); if(f)f.focus(); };
    qa('[data-go-lp]',card).forEach(b=>b.addEventListener('click',()=>show(b.dataset.goLp)));
    const sb=q('.lg-show',card);
    if(sb) sb.addEventListener('click',()=>{ const i=q('#lg_p',card); const v=i.type==='password'; i.type=v?'text':'password'; sb.textContent=v?'Hide':'Show'; sb.setAttribute('aria-label',v?'Hide password':'Show password'); });

    const lgE=q('#lg_e',card), lgP=q('#lg_p',card), lgFE=q('#lg_fe',card);
    const valEmail=(inp,errId)=>{
      const v=(inp?.value||'').trim();
      if(!v) return setErr(inp,errId,'Email address is required.');
      if(!emailRe.test(v)) return setErr(inp,errId,'Please enter a valid email address.');
      return setErr(inp,errId,'');
    };
    const valPass=(inp,errId)=>{
      const v=(inp?.value||'');
      if(!v.trim()) return setErr(inp,errId,'Password is required.');
      if(v.length<6) return setErr(inp,errId,'Password must be at least 6 characters.');
      return setErr(inp,errId,'');
    };

    if(lgE){ lgE.addEventListener('blur',()=>valEmail(lgE,'lg_eErr')); lgE.addEventListener('input',()=>{ setErr(lgE,'lg_eErr',''); msg.textContent=''; msg.className='lg-msg'; }); }
    if(lgP){ lgP.addEventListener('blur',()=>valPass(lgP,'lg_pErr')); lgP.addEventListener('input',()=>{ setErr(lgP,'lg_pErr',''); msg.textContent=''; msg.className='lg-msg'; }); }
    if(lgFE){ lgFE.addEventListener('blur',()=>valEmail(lgFE,'lg_feErr')); lgFE.addEventListener('input',()=>{ setErr(lgFE,'lg_feErr',''); msg.textContent=''; msg.className='lg-msg'; }); }

    qa('.lg-p',card).forEach(f=>f.addEventListener('submit',ev=>{
      ev.preventDefault();
      msg.textContent=''; msg.className='lg-msg';
      if(f.dataset.lp==='login'){
        const badE=valEmail(lgE,'lg_eErr');
        const badP=valPass(lgP,'lg_pErr');
        if(badE || badP){
          msg.className='lg-msg err';
          msg.textContent='Please fix the highlighted fields above.';
          (badE?lgE:lgP).focus();
          return;
        }
        setErr(lgE,'lg_eErr','');
        setErr(lgP,'lg_pErr','');
        lgE.setAttribute('aria-invalid','true'); lgE.closest('.jf-f')?.classList.add('bad');
        lgP.setAttribute('aria-invalid','true'); lgP.closest('.jf-f')?.classList.add('bad');
        msg.className='lg-msg err';
        msg.textContent='Incorrect email or password. Please check your Airawat employee credentials and try again.';
        lgP.focus();
      } else if(f.dataset.lp==='forgot'){
        const badFE=valEmail(lgFE,'lg_feErr');
        if(badFE){
          msg.className='lg-msg err';
          msg.textContent='Please enter a valid Airawat email address.';
          lgFE.focus();
          return;
        }
        if(!/@airawat\.org$/i.test(lgFE.value.trim())){
          setErr(lgFE,'lg_feErr','Please use your official @airawat.org email address.');
          msg.className='lg-msg err';
          msg.textContent='Only official @airawat.org employee accounts can reset passwords here.';
          lgFE.focus();
          return;
        }
        msg.className='lg-msg';
        msg.textContent='If an Airawat employee account exists for this email, password reset instructions will be sent.';
      }
    }));
  }
})();
