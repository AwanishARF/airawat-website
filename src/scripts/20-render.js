/* ================================ RENDER ================================ */
// Field cards (home + how we work)
$$('[data-field]').forEach(el=>{
  el.innerHTML = FIELD.map(f=>{
    let media;
    if(f.local){ media = VID(f.local, PT_POSTER, 'r43'); }
    else if(f.video){
      const box = f.poster
        ? `<div class="ph video r43 has-poster" data-ph="video" data-desc="${esc(f.video)} video" data-spec="Embed ${esc(f.src)}" style="background-image:url(${f.poster})"><div class="ph-ic"><svg><use href="#i-play"/></svg></div><div class="ph-kind">Video to embed</div></div>`
        : ph({kind:'video', desc:f.video+' video', spec:`Embed ${f.src} from the MP UD deck`, cls:'r43'});
      media = `<a class="vlink" href="${f.drive}" target="_blank" rel="noopener">${box}<span class="vgo">Watch current video on Google Drive <svg><use href="#i-arrow"/></svg></span></a>`;
    } else media = ph({desc:f.photo, spec:'Site photo, 4:3, rights cleared', cls:'r43'});
    const to = f.to ? `<a class="to" href="#product-${f.to}">${esc(bySlug[f.to].name)} ${f.tbc?TBC(f.tbc):''}${arrow}</a>` : `<span class="to">Flood page coming soon</span>`;
    return `<div class="fcard ${f.to?'linked':'nolink'}">${media}<div class="fcard-body"><span class="place">${esc(f.place)}</span><p>${esc(f.line)}</p>${to}</div></div>`;
  }).join('');
});

// Logo strips
const logoTile = (i,cls) => i.logo ? `<img src="${LOGOS[i.logo]}" alt="${esc(i.name)}" loading="lazy" decoding="async">` : ph({kind:'logo', desc:i.name+' logo', spec:'Usage approval needed', cls:'small '+(cls||'')});
$('[data-logos]').innerHTML = [...INSTITUTIONS,...INSTITUTIONS].map(i=>`<div><div class="logo-tile">${logoTile(i)}</div><div class="logo-cap">${esc(i.name)}</div></div>`).join('');
$('[data-flogos]').innerHTML = INSTITUTIONS.map(i=>`<div class="lg" title="${esc(i.name)}">${logoTile(i)}</div>`).join('');
$('#inst').innerHTML = INSTITUTIONS.map(i=>`<div class="inst-c"><div class="lg">${logoTile(i)}</div><div><b>${esc(i.name)}</b><small>${esc(i.line)} ${i.tbc?TBC('to confirm'):''}</small></div></div>`).join('');

// Stack accordion

// Integration mesh illustrations (animated)
(function(){
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pts=[[40,30],[140,20],[260,28],[360,40],[70,120],[190,128],[300,118],[370,110]];
  let a='',k=0;
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const id='mt'+(k++);a+=`<path id="${id}" d="M${pts[i][0]},${pts[i][1]} L${pts[j][0]},${pts[j][1]}" stroke="#9BB3CC" stroke-opacity=".35" stroke-width="1" fill="none"/>`;}
  if(!still){ for(let n=0;n<14;n++){const id='mt'+Math.floor(Math.random()*k);const dur=(1.2+Math.random()*1.8).toFixed(2), d=(Math.random()*3).toFixed(2);
    a+=`<circle r="2.6" fill="#C99AA2" opacity=".95"><animateMotion dur="${dur}s" begin="-${d}s" repeatCount="indefinite" keyPoints="${Math.random()<.5?'0;1':'1;0'}" keyTimes="0;1" calcMode="linear"><mpath href="#${id}"/></animateMotion></circle>`;} }
  a+=pts.map((p,i)=>`<rect x="${p[0]-11}" y="${p[1]-9}" width="22" height="18" rx="0" fill="#1C2A38" stroke="#9BB3CC" stroke-width="1.2">${still?'':`<animate attributeName="stroke" values="#9BB3CC;#C99AA2;#9BB3CC" dur="${(2+i*.37).toFixed(2)}s" repeatCount="indefinite"/>`}</rect>`).join('');
  a+=`<g font-family="Space Grotesk, sans-serif"><rect x="150" y="62" width="100" height="26" rx="0" fill="#111111" stroke="#C99AA2" stroke-opacity=".5"/><text x="200" y="79" text-anchor="middle" font-size="11" fill="#C99AA2">28 integrations</text></g>`;
  $('#meshToday').innerHTML=a;
  let b='';const c=[200,75];
  pts.forEach((p,i)=>{b+=`<path id="mw${i}" d="M${p[0]},${p[1]} L${c[0]},${c[1]}" stroke="#9BB3CC" stroke-opacity=".45" stroke-width="1.2" fill="none"/>`;});
  if(!still){ pts.forEach((p,i)=>{ const d=(i*.35).toFixed(2);
    b+=`<circle r="2.8" fill="#9BB3CC"><animateMotion dur="1.8s" begin="-${d}s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href="#mw${i}"/></animateMotion></circle>`;
    b+=`<circle r="2.8" fill="#C99AA2"><animateMotion dur="1.8s" begin="-${(+d+0.9).toFixed(2)}s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear"><mpath href="#mw${i}"/></animateMotion></circle>`; }); }
  b+=pts.map(p=>`<rect x="${p[0]-11}" y="${p[1]-9}" width="22" height="18" rx="0" fill="#1C2A38" stroke="#9BB3CC" stroke-width="1.2"/>`).join('');
  b+=`<rect x="146" y="54" width="108" height="42" rx="0" fill="#9BB3CC" opacity=".25">${still?'':'<animate attributeName="opacity" values=".35;0;.35" dur="2.4s" repeatCount="indefinite"/><animate attributeName="x" values="150;140;150" dur="2.4s" repeatCount="indefinite"/><animate attributeName="width" values="100;120;100" dur="2.4s" repeatCount="indefinite"/><animate attributeName="y" values="58;52;58" dur="2.4s" repeatCount="indefinite"/><animate attributeName="height" values="34;46;34" dur="2.4s" repeatCount="indefinite"/>'}</rect>`;
  b+=`<rect x="150" y="58" width="100" height="34" rx="0" fill="#9BB3CC"/><text x="200" y="80" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="13" fill="#111111">Airawat Stack</text>`;
  b+=`<g font-family="Space Grotesk, sans-serif"><text x="396" y="11" text-anchor="end" font-size="11" fill="#9BB3CC">8 connections</text></g>`;
  $('#meshWith').innerHTML=b;
})();

// Products grid
const THUMB = {"beneficiary-intelligence": ["bi_overview", ["Dynamic scoring, continual learning", "Explainable prosperity index", "Runs inside the state data centre"]], "grievance-redressal": ["gr_dash", ["Every channel in one queue", "Auto-routing", "Camera proof of closure"]], "property-tax": ["pt_dash", ["Finds missing and under-assessed properties", "Field verification app", "Revenue tracking"]], "video-management": ["vm_cctv", ["Every camera on one screen", "AI issue detection", "Camera health"]], "expenditure-management": ["ex_dash", ["Every scheme in one view", "Outlay to output", "Bottlenecks surfaced"]], "air-quality": ["aq_map", ["Hotspot forecasts", "Source apportionment", "Recommended actions"]], "flood": ["fl_dash", ["Street-level flood forecasts", "Pump deployment planning", "3D flood twin"]], "energy-analytics": ["en_forecast", ["Electricity and gas demand forecasts", "Cable health scores", "Predictive maintenance"]], "vidyut-ai": [null, ["Solar and load forecasting", "Optimal scheduling", "Real-time microgrid control"]], "infrastructure-inspection": ["in_twin", ["Drone inspection", "AI defect detection", "Bridge digital twins"]], "waste-management": ["wa_detect", ["Detects 17 waste types", "Plant manager dashboard", "Fits existing sorting lines"]], "urban-mobility": [null, ["Live bus tracking", "Contactless ticketing", "AI passenger counting"]]};
const PTH = {"beneficiary-intelligence": "assets/images/products/thumbs/beneficiary-intelligence.jpg", "grievance-redressal": "assets/images/products/thumbs/grievance-redressal.jpg", "property-tax": "assets/images/products/thumbs/property-tax.jpg", "video-management": "assets/images/products/thumbs/video-management.jpg", "expenditure-management": "assets/images/products/thumbs/expenditure-management.jpg", "air-quality": "assets/images/products/thumbs/air-quality.jpg", "flood": "assets/images/products/thumbs/flood.jpg", "energy-analytics": "assets/images/products/thumbs/energy-analytics.jpg", "vidyut-ai": "assets/images/products/thumbs/vidyut-ai.jpg", "infrastructure-inspection": "assets/images/products/thumbs/infrastructure-inspection.jpg", "waste-management": "assets/images/products/thumbs/waste-management.jpg", "urban-mobility": "assets/images/products/thumbs/urban-mobility.jpg"};
const pcard = p => { const th=THUMB[p.slug]||[null,[]]; return `<a class="pcard" href="#product-${p.slug}" data-cat="${p.cat}"><div class="pthumb">${PTH[p.slug]||(th[0]&&PIMG[th[0]])?`<img src="${PTH[p.slug]||PIMG[th[0]]}" alt="${esc(p.name)}" loading="lazy">`:`<div class="pthumb-ph"><svg><use href="#i-img"/></svg><span>Product image to add</span></div>`}<span class="tag ${p.status==='Live'?'live':'pilot'}">${p.status}</span></div><div class="top"><span class="cat">${p.cat}</span></div><h3>${esc(p.name)}</h3><p>${esc(p.card)}</p><ul class="pfun">${th[1].map(f=>`<li>${esc(f)}</li>`).join('')}</ul><div class="by"><span>${p.partner?'Built with '+esc(p.partner.inst):'Built by Airawat'}</span>${arrow}</div></a>`; };
$('#pgrid').innerHTML = PRODUCTS.map(pcard).join('') + SOON.map(s=>`<div class="pcard soon" data-cat="${s.cat}"><div class="top"><span class="tag soon">Coming soon</span><span class="cat">${s.cat}</span></div><h3>${esc(s.name)}</h3><div class="by"><span>${s.credit?esc(s.credit):'&nbsp;'}</span>${s.li?`<a class="li" href="${s.li}" target="_blank" rel="noopener" aria-label="${esc(s.credit)} on LinkedIn"><svg><use href="#i-li"/></svg></a>`:''}</div></div>`).join('');
$$('.filters:not(#newsFilters) button').forEach(b=>b.addEventListener('click',()=>{
  $$('.filters:not(#newsFilters) button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const f=b.dataset.f;$$('#pgrid .pcard').forEach(c=>c.hidden = !(f==='All'||c.dataset.cat===f));
}));

// Nav flyout + mobile product list
(function(){
  const all=PRODUCTS, soon=SOON;
  const n=s=>all.filter(p=>p.status===s).length;
  if(!$('#tsum')) return;
  $('#tsum').innerHTML=[[all.length+soon.length,'solutions in the portfolio'],[n('Live'),'live with cities'],[n('Pilot'),'in pilots'],[n('Prototype'),'prototypes'],[soon.length,'coming soon']].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');
  $('#ttable tbody').innerHTML=all.map(p=>`<tr><td><a href="#product-${p.slug}"><b>${esc(p.name)}</b></a><small>${p.cat}</small></td><td>${esc(p.lead||'Airawat product team')}</td><td><span class="tag ${p.status==='Live'?'live':'pilot'}">${p.status}</span></td><td>${esc(p.cases.map(c=>c.place.split(':')[0]).join(', '))}</td></tr>`).join('')
   + soon.map(s=>`<tr class="soon"><td><b>${esc(s.name)}</b><small>${s.cat}</small></td><td>${s.credit?esc(s.credit.replace('With ','')):'To be announced'}</td><td><span class="tag soon">Coming soon</span></td><td>–</td></tr>`).join('');
})();
const IND = [{"n": "Tata Consultancy Services", "k": "tata", "u": "https://www.tcs.com/", "d": "AI and remote sensing for urban planning"}, {"n": "IBM", "k": "ibm", "u": "https://www.ibm.com/in-en", "d": "Air quality monitoring for Uttar Pradesh"}, {"n": "KPMG in India", "k": "kpmg", "u": "https://kpmg.com/in/en/home.html", "d": "Taking AI for air, waste and energy to governments"}, {"n": "PCI India", "k": "pci2", "u": "https://www.pciglobal.in/", "d": "Industrial air quality, Kanpur and NCR"}, {"n": "Adani Electricity Mumbai", "k": "adani", "u": "https://www.adanielectricity.com/", "d": "Demand forecasting and cable health"}, {"n": "Adani Total Gas", "k": "adani", "u": "https://www.adanigas.com/", "d": "Gas demand forecasting"}, {"n": "EY", "k": "ey", "u": "https://www.ey.com/en_in", "d": "Infrastructure inspection"}, {"n": "A-PAG", "k": "apag", "w": "A-PAG", "u": "https://a-pag.org/", "d": "Construction dust and biomass burning interventions"}, {"n": "Samagra", "k": "samagra", "w": "Samagra", "u": "https://samagragovernance.in/", "d": "Governance transformation with state governments"}, {"n": "eGov Foundation", "k": "egov", "w": "eGov", "u": "https://egov.org.in/", "d": "Digital public goods for urban governance"}];
const INDLOGO = {"apag": "assets/images/partners/industry/apag.png", "samagra": "assets/images/partners/industry/samagra.png", "egov": "assets/images/partners/industry/egov.png", "tcs": "assets/images/partners/industry/tcs.webp", "pci": "assets/images/partners/industry/pci.png"};
Object.assign(INDLOGO,{"tata": "assets/images/partners/industry/tata.png", "ibm": "assets/images/partners/industry/ibm.png", "kpmg": "assets/images/partners/industry/kpmg.png", "pci2": "assets/images/partners/industry/pci2.png", "adani": "assets/images/partners/industry/adani.png", "ey": "assets/images/partners/industry/ey.png"});
$$('[data-ind]').forEach(el=>el.innerHTML=IND.map(p=>`<a class="indc" href="${p.u}" target="_blank" rel="noopener" aria-label="${esc(p.n)}, opens their website"><div class="indl">${p.k?`<img src="${INDLOGO[p.k]}" alt="${esc(p.n)}" loading="lazy" decoding="async">`:`<span class="wm">${esc(p.w)}</span>`}</div><b>${esc(p.n)}</b><small>${esc(p.d)}</small><span class="ind-go">Visit site <svg><use href="#i-arrow"/></svg></span></a>`).join(''));
$('#prodFlyout').innerHTML = PRODUCTS.map(p=>`<a href="#product-${p.slug}">${esc(p.name)}</a>`).join('') + `<a href="#products" class="all">All products</a>`;
$('#mProd').innerHTML = PRODUCTS.map(p=>`<a href="#product-${p.slug}">${esc(p.name)}</a>`).join('');

// Product pages from template
$('#productPages').innerHTML = PRODUCTS.map(p=>`
<section class="page" data-route="product-${p.slug}" data-title="${esc(p.name)}">
  <div class="phead prod-head"><div class="wrap">
    <div class="stack">
      <span class="crumb"><a href="#products">Products</a> / ${esc(p.name)}</span>
      <h1 class="h-xl" style="font-size:clamp(2.3rem,1.1rem + 4.2vw,4.6rem);max-width:18ch">${esc(p.name)}</h1>
      <p class="lead" style="color:var(--fg);font-weight:400">${esc(p.promise)}</p>
      <div class="meta"><span class="tag ${p.status==='Live'?'live':'pilot'}">${p.status}</span><span class="cat">${p.cat}</span></div>${p.lead?`<p class="plead">Led by <b>${esc(p.lead)}</b></p>`:''}
    </div>
    <div><a href="#join" class="btn btn-primary" data-cta="Request a demo" data-interest="${p.slug}">Request a demo ${arrow}</a></div>
  </div></div>

  <div class="wrap prod-video">
    ${p.demo ? VID(p.demo, PT_POSTER, 'r169') : ph({kind:'video', desc:`${p.name}: demo walkthrough`, spec:`70–80s, captioned, 1080p 16:9. Footage: ${p.videoFootage||'product in use, from the deployment city'}. Lazy-load, no autoplay with sound.`, cls:'r169'})}
    ${p.gallery&&p.gallery.length?`<div class="pgal n${p.gallery.length}">${p.gallery.map(g=>`<figure><img src="${PIMG[g[0]]}" alt="${esc(g[1])}" loading="lazy"><figcaption>${esc(g[1])}</figcaption></figure>`).join('')}</div>`:''}
    ${p.script&&p.script.length?`<details class="shots"><summary>Shot list for this video <span>7 shots · ~75s</span></summary>
      <div class="shots-tbl"><table><thead><tr><th>Time</th><th>On screen</th><th>Voiceover</th></tr></thead><tbody>
      ${p.script.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}
      </tbody></table></div></details>`:''}
  </div>

  <div class="sec"><div class="wrap problem">
    <div class="stack"><span class="eyebrow">The problem</span></div>
    <p>${esc(p.problem)}</p>
  </div></div>

  <div class="sec white" style="border-block:1px solid var(--line)"><div class="wrap">
    <div class="sec-head"><span class="eyebrow">Features</span><h2 class="h-md">What it does.</h2></div>
    <div class="feats">${p.features.map((f,i)=>`<div class="feat"><span class="fi">${String(i+1).padStart(2,'0')}</span><h3>${esc(f[0])}</h3><p>${esc(f[1])}</p></div>`).join('')}</div>
  </div></div>

  <div class="sec-tight"><div class="wrap">
    <div class="built">
      <div class="bl">${p.partner&&p.partner.logo?`<img src="${LOGOS[p.partner.logo]}" alt="" style="border-radius:50%">`:`<img src="${LOGOS.mark}" alt="">`}<div><span class="eyebrow">${p.partner?'Built with':'Built by'}</span><div class="h-sm" style="margin-top:4px">${p.partner?esc(p.partner.inst):'Airawat'}</div></div></div>
      <div><p class="muted">${p.partner?esc(p.partner.note):esc(p.built)} Runs on the Airawat Stack, so it shares data with the other products.</p>
        ${p.experts.length?`<div class="experts" data-experts="${p.slug}"></div>`:''}
      </div>
    </div>
  </div></div>

  <div class="sec" style="padding-top:clamp(24px,4vw,48px)"><div class="wrap">
    <div class="sec-head"><span class="eyebrow">From the ground</span><h2 class="h-md">Where it runs today.</h2></div>
    <div class="cases">${p.cases.map(c=>`
      <article class="case" ${(c.photo||c.img)?'':'style="grid-template-columns:1fr"'}>
        ${c.img?`<div class="case-img"><img src="${PIMG[c.img]}" alt="${esc(c.title)}" loading="lazy"></div>`:c.photo?ph({desc:c.photo, spec:'High resolution, rights cleared, client sign-off'}):''}
        <div class="case-body"><span class="place">${esc(c.place)}</span><h3>${esc(c.title)}</h3><p>${esc(c.body)}</p>
          ${c.numLabel?`<div class="case-num">${c.num?`<b class="grad">${esc(c.num)}</b><span>${esc(c.numLabel)}</span>`:`<b style="color:var(--muted-2)">[ ]</b><span>${esc(c.numLabel)} ${TBC('to confirm')}</span>`}</div>`:''}
          ${c.num2?`<div class="case-num"><b class="grad">${esc(c.num2)}</b><span>${esc(c.numLabel2)}</span></div>`:''}
        </div>
      </article>`).join('')}</div>
  </div></div>

  <div class="closing dark"><div class="wrap">
    <h2 class="h-lg">See ${esc(p.name)} on your city's data.</h2>
    <div class="btn-row">
      <a href="#join" class="btn btn-primary" data-cta="Request a demo" data-interest="${p.slug}">Request a demo ${arrow}</a>
      <a href="#platform" class="btn btn-outline" data-cta="See the platform">See the platform</a>
    </div>
    <div><span class="eyebrow">Related products</span>
      <div class="related">${p.related.map(s=>`<a class="rcard" href="#product-${s}"><span><b>${esc(bySlug[s].name)}</b><small>${esc(bySlug[s].card)}</small></span>${arrow}</a>`).join('')}</div>
    </div>
  </div></div>
</section>`).join('');

// Team
const EXPERTS = {
  'Prof. S.N. Tripathi': {k:'tripathi', name:'Prof. Sachchida Nand Tripathi', role:'Domain expert, IIT Kanpur', li:'https://www.linkedin.com/in/sachchida-nand-tripathi-b608a23/', bio:'Professor of Civil Engineering and Sustainable Energy Engineering at IIT Kanpur and founding Dean of its Kotak School of Sustainability. Project Director of the CoE; Shanti Swarup Bhatnagar and Infosys Prize recipient.'},
  'Prof. Udit Bhatia': {k:null, name:'Prof. Udit Bhatia', role:'Lead, IIT Gandhinagar', li:'https://in.linkedin.com/in/udit-bhatia-a0986b3a', bio:'Associate Professor of Civil Engineering at IIT Gandhinagar, applying physics-guided machine learning to urban flooding and infrastructure resilience.'},
  'Prof. Nitin Saxena': {k:null, name:'Prof. Nitin Saxena', role:'Principal Investigator, IIT Kanpur', li:'https://www.linkedin.com/in/nitin-saxena-672983bb/', bio:'Professor of Computer Science and Engineering at IIT Kanpur and Dean of its Wadhwani School of AI and Intelligent Systems. Co-author of "PRIMES is in P", winner of the Gödel Prize.'},
  'Prof. Sayak Ray Chowdhury': {k:null, name:'Prof. Sayak Ray Chowdhury', role:'Principal Investigator, IIT Kanpur', li:'https://in.linkedin.com/in/sayak-ray-chowdhury-54878154', bio:'Assistant Professor of Computer Science and Engineering at IIT Kanpur, working on sequential decision making and learning theory. PhD from IISc; postdoc at Boston University and Microsoft Research India.'},
  'Prof. Pallavi Bharadwaj': {k:null, name:'Prof. Pallavi Bharadwaj', role:'Principal Investigator, IIT Gandhinagar', li:'https://www.linkedin.com/in/bpallavi/', bio:'Assistant Professor of Electrical Engineering at IIT Gandhinagar, leading its Smart Power Electronics Laboratory. PhD from IISc; postdoc at MIT.'},
  'Dr. Prateek Negi': {k:null, name:'Dr. Prateek Negi', role:'Principal Investigator, NIT Calicut', li:'https://www.linkedin.com/in/prateek-negi-92971164/', bio:'Assistant Professor of Civil Engineering at NIT Calicut, working on structural health monitoring, digital twins and AI inspection. PhD from IIT Delhi.'},
  'Dr. Robin Davis P': {k:null, name:'Dr. Robin Davis P', role:'Co-Principal Investigator, NIT Calicut', li:'https://www.linkedin.com/in/robin-davis-p-473533268/', bio:'Associate Professor of Civil Engineering at NIT Calicut, working on seismic engineering and IoT-based structural monitoring. PhD from IIT Madras.'},
  'Prof. Srijith P.K.': {k:null, name:'Prof. Srijith P.K.', role:'Principal Investigator, IIT Hyderabad', li:'https://in.linkedin.com/in/srijith-p-k-51b57a20', bio:'Associate Professor of CSE and AI at IIT Hyderabad, working on Bayesian machine learning. Leads the AISwARYAM Centre for AI in sustainable cities.'},
  'Dr. Madhuvanti Kale': {k:null, name:'Dr. Madhuvanti Kale', role:'Avartan Labs', li:null, bio:'Leads the Avartan Labs team taking the waste segregation system to recovery facilities. Previously led environment sustainability work at United Way of Hyderabad.'},
  'Prof. Piyush Rai': {k:null, name:'Prof. Piyush Rai', role:'Domain expert, IIT Kanpur', li:'https://in.linkedin.com/in/piyushr', bio:'Professor of Computer Science and Engineering at IIT Kanpur, working on machine learning and Bayesian statistics for large, complex data. PhD in Computer Science from the University of Utah.'},
};
$$('[data-experts]').forEach(el=>{ const p=bySlug[el.dataset.experts]; el.innerHTML=p.experts.map(e=>{const x=EXPERTS[e[0]]; return x?personCard(x):'';}).join(''); });
{ const all=[...PARTNERS, ...PARTNERS_EXTRA.map(n=>({...EXPERTS[n], role:EXPERTS[n].role.replace(/^(Lead|Principal Investigator|Co-Principal Investigator|Domain expert), /,''), work:PARTNER_WORK[n]}))];
  const groups=VERTS.map(([v,d])=>[v,d,all.filter(p=>(PARTNER_VERT[p.name]||'Monitoring')===v)]).filter(g=>g[2].length);
  $('#partners').innerHTML = groups.map(([v,d,ps])=>`<div class="pvert"><div class="pvert-h"><b>${esc(v)}</b><span>${esc(d)}</span><small>${ps.length} ${ps.length===1?'researcher':'researchers'}</small></div><div class="people partners-row">${ps.map(personCard).join('')}</div></div>`).join(''); }
$('#leaders').innerHTML = CORE.map(personCard).join('');
$('#board').innerHTML = BOARD.map(personCard).join('');
