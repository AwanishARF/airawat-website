/* ================================ ARCHITECTURE (interactive) ================================ */
const ARCH = [
 {id:'people', cls:'b-people', title:'People and ecosystem', sub:'Who benefits, and who sets the rules', rows:[
   {label:'Ecosystem governance', hint:'Who sets the rules', tiles:[
     {id:'gov-inst', t:'Institutional governance', s:'Who decides, at each level', p:'The bodies and frameworks that decide how the city network is run, from the ULB up to national standards.', ex:['ULB governance','Parastatal coordination','State digital missions','National standard bodies']},
     {id:'gov-data', t:'Data governance', s:'Rules for sharing data safely', p:'Rules that decide who can see what, how data is shared and checked, and how every access is recorded.', ex:['Access control','Data sharing policies','Data quality guidelines','Provenance','Audit logs','Consent and privacy']},
     {id:'gov-eco', t:'Ecosystem participation', s:'Who else builds and watches', p:'The wider community that contributes models, products and oversight.', ex:['Academia','Startups','Private sector','Civil society','Urban observatory']},
     {id:'gov-inv', t:'Investment and sustainability', s:'How it is paid for', p:'How the network is funded and kept running over time.', ex:['PPP models','Data monetisation','Capex and opex financing','Capacity building']}]},
   {label:'People', hint:'Who benefits', tiles:[
     {id:'pp-cit', t:'Citizens', s:'Safer streets, better services', p:'What residents get when the city runs on shared data and better decisions.', ex:['Safer streets','Better services','Lower cost of living','More transparency and participation','Climate resilience']},
     {id:'pp-bus', t:'Businesses', s:'Lower costs, faster approvals', p:'What firms get from a city that is easier to plan around and deal with.', ex:['Lower logistics costs','Less risk and uncertainty','Easier compliance','Faster approvals']},
     {id:'pp-gov', t:'Government', s:'Faster delivery, better revenue', p:'What departments and ULBs get from decisions backed by one shared picture of the city.', ex:['Data-driven governance','Faster programme execution','Efficient fund use','Climate and disaster preparedness','Better revenue']}]}]},
 {flow:'Decisions and services reach people'},
 {id:'twin', cls:'b-twin', title:'Urban digital twin network', sub:'What Airawat builds, on the Airawat Stack', rows:[
   {label:'Agents', hint:'Turn goals into action', tiles:[
     {id:'ag', wide:true, t:'Agentic layer', s:'Goals to tasks to messages to outcomes', p:'AI agents take a goal, such as clearing waterlogging in a ward, break it into tasks, send them to the right people and systems, and track the outcome.', ex:['Break goals into tasks','Route tasks to teams','Follow up until done','Report the outcome']}]},
   {label:'Apps', hint:'What people use', tiles:[
     {id:'ap-ops', t:'Operational', s:'Field work and dispatch', p:'Apps for the people who keep the city running day to day.', ex:['Field force apps','Command and dispatch','Alerts and early warnings','Maintenance workflows']},
     {id:'ap-plan', t:'Planning and governance', s:'Plans, permits, assets', p:'Apps for planners and officers who approve, plan and maintain.', ex:['Urban planning dashboards','Permitting and zoning','Decision support','Asset management']},
     {id:'ap-cit', t:'Citizen-facing', s:'Maps, alerts, assistants', p:'Apps residents use directly.', ex:['City maps and open data','Flood alerts','Mobility assistants','Energy saving','Climate apps','Safety']},
     {id:'ap-bus', t:'Business-facing', s:'Logistics, valuation, compliance', p:'Apps and data services for firms.', ex:['Logistics optimisation','Urban mobility','Real estate and valuation','ESG and compliance']},
     {id:'ap-gov', t:'Governance', s:'Programmes and KPIs', p:'Apps for leaders who track programmes and test policies.', ex:['Programme monitoring','Live KPI dashboards','Policy simulation']}]},
   {label:'Intelligence', hint:'What the AI works out', tiles:[
     {id:'in-desc', t:'Descriptive', s:'What is happening?', p:'Shows the current state of the city and where the problems are.', ex:['Dashboards','Heatmaps','Hotspot detection','KPIs and SLAs','Trend analysis']},
     {id:'in-diag', t:'Diagnostic', s:'Why is it happening?', p:'Finds the cause behind a problem.', ex:['Root cause analysis','Anomaly detection','Failure patterns','Network analysis']},
     {id:'in-pred', t:'Predictive', s:'What will happen next?', p:'Forecasts what is coming so the city can act early.', ex:['Demand forecasting','Water leakage','Waste generation','Traffic and crowds','Flood modelling']},
     {id:'in-pres', t:'Prescriptive', s:'What should we do?', p:'Recommends the best action and tests options before they are tried.', ex:['Waste route optimisation','Traffic signal timing','Decision optimisation','Scenario analysis','Planning simulation']}]},
   {label:'Shared rails', hint:'One common base', tiles:[
     {id:'sr-data', t:'Common data foundations', s:'One description of the city', p:'Every property, street, drain and building is described the same way, with one ID and one address, so every app talks about the same thing.', ex:['Unified city entity model','Shared definitions','Registries: property, street, drain, water asset, building, road','Digital addresses and geo IDs']},
     {id:'sr-int', t:'Data integration', s:'Pipes that bring data in', p:'Connects the city\'s existing systems and sensors and keeps their data current.', ex:['IoT pipelines','API gateways','Metadata catalogue','Streaming','Data lakes','Real-time harmonisation']}]}]},
 {flow:'Existing data connects in'},
 {id:'exist', cls:'b-exist', title:'Existing systems', sub:'What the city already has', rows:[
   {label:'Source systems', hint:'Where data comes from', tiles:[
     {id:'so-map', t:'Spatial and mapping', s:'Maps and imagery', p:'Maps and images of the city.', ex:['GIS base layers','Drone imagery','Satellite imagery','LiDAR scans','3D models']},
     {id:'so-ops', t:'Operational systems', s:'Control rooms and sensors', p:'Systems that run city services in real time.', ex:['Smart ICCCs','SCADA for water, energy, STP, WTP','Traffic management','Waste fleet GPS','Sensors']},
     {id:'so-adm', t:'Administrative', s:'Services, billing, permits', p:'Records from the city\'s own service and finance systems.', ex:['Citizen service delivery','Grievance systems','Billing and finance','Building permits','Public health','Sanitation','Social welfare','Parastatal IT']},
     {id:'so-crowd', t:'Crowdsourced and human', s:'Reports from people', p:'What people report and observe on the ground.', ex:['Mobile phones','Ground surveys','Call centre logs','Social media','Community mapping']}]},
   {label:'Physical world', hint:'The city itself', tiles:[
     {id:'ph-nat', t:'Natural systems', s:'Land, water, weather', p:'The natural setting the city sits in.', ex:['Geography and topography','Hydrography','Soil and groundwater','Weather and climate','Biodiversity and green cover']},
     {id:'ph-built', t:'Built infrastructure', s:'Buildings, roads, drains', p:'Everything the city has built.', ex:['Buildings','Roads','Drainage networks','Water supply','Power','Communications','Public amenities']},
     {id:'ph-flow', t:'Urban flows', s:'Movement and demand', p:'What moves through the city every day.', ex:['Traffic and transport','Pedestrians','Water and sewage','Energy','Service requests','Emergencies and incidents']}]}]},
];
const SCEN = {
 flood:{name:'Waterlogging alert', steps:[
   {ids:['ph-nat','ph-built'], txt:'Heavy rain falls on low-lying streets where the drains are already near capacity.'},
   {ids:['so-map','so-ops','so-crowd'], txt:'Terrain maps, water-level sensors and citizen reports all record what is happening.'},
   {ids:['sr-int','sr-data'], txt:'The platform brings these together and ties each reading to the same drain and street IDs.'},
   {ids:['in-pred','in-pres'], txt:'Flood models forecast which streets will flood next, and recommend where to send pumps.'},
   {ids:['ag','ap-ops','ap-cit'], txt:'Agents turn the plan into tasks for pump crews, and residents in the area get an alert.'},
   {ids:['pp-cit','pp-gov'], txt:'Streets clear faster, and officers can see what was done and where.'}]},
 property:{name:'Property tax gap', steps:[
   {ids:['ph-built'], txt:'New buildings go up, and existing ones change use or add floors.'},
   {ids:['so-map','so-adm'], txt:'Satellite imagery, tax rolls, building permits and utility billing each hold part of the picture.'},
   {ids:['sr-data','sr-int'], txt:'Every parcel gets one ID, so the tax record, the map and the electricity connection line up.'},
   {ids:['in-desc','in-diag'], txt:'The system flags parcels that are missing, under-assessed or in the wrong category, and why.'},
   {ids:['ag','ap-plan','ap-gov'], txt:'Surveyors get a ranked list to verify, and leaders track new revenue as corrections come in.'},
   {ids:['pp-gov','pp-cit'], txt:'The city collects what it is owed, and tax is shared more fairly.'}]},
 air:{name:'Air pollution hotspot', steps:[
   {ids:['ph-nat','ph-flow'], txt:'Weather, traffic and construction push pollution up in parts of the city.'},
   {ids:['so-ops','so-map'], txt:'Low-cost sensors and satellite data measure the air street by street.'},
   {ids:['sr-int'], txt:'Readings from every sensor arrive in one place, cleaned and on the same scale.'},
   {ids:['in-desc','in-diag','in-pred','in-pres'], txt:'The system finds hotspots, estimates the source, forecasts tomorrow and recommends an action.'},
   {ids:['ag','ap-ops','ap-gov'], txt:'Inspectors get tasks such as sprinkling or enforcement, and results show on the KPI dashboard.'},
   {ids:['pp-cit','pp-gov'], txt:'Cleaner air at the hotspot, with evidence of what worked.'}]},
};
const AXT={}; ARCH.forEach(b=>b.rows&&b.rows.forEach(r=>r.tiles.forEach(t=>{AXT[t.id]={...t,band:b.title,row:r.label};})));
$('#axMap').innerHTML = '<div class="bp-scan" aria-hidden="true"></div>' + ARCH.map(b=> b.flow
  ? `<div class="ax-flow" aria-hidden="true"><i></i>${esc(b.flow)}</div>`
  : `<div class="ax-band ${b.cls}"><div class="ax-band-h"><b>${esc(b.title)}</b><span>${esc(b.sub)}</span></div>${
      b.rows.map(r=>`<div class="ax-row"><div class="ax-rl"><b>${esc(r.label)}</b><small>${esc(r.hint)}</small></div><div class="ax-tiles" style="--n:${r.tiles.length}">${
        r.tiles.map(t=>`<button type="button" class="ax-t ${t.wide?'wide':''}" data-t="${t.id}"><span class="st"></span><b>${esc(t.t)}</b><small>${esc(t.s)}</small></button>`).join('')}</div></div>`).join('')}</div>`).join('');

let axSc=null, axStep=0;
function axIntro(){
  $('#axPanel').innerHTML=`<span class="k">How to read this</span><h3>Bottom to top</h3>
  <p><b style="color:var(--fg)">Existing systems</b> are what the city already runs. <b style="color:var(--fg)">The digital twin network</b> connects them into one picture of the city and adds intelligence and apps. <b style="color:var(--fg)">People and ecosystem</b> are who benefits and who sets the rules.</p>
  <p>Select any box to see what it holds, or pick an example above to follow one problem all the way through.</p>`;
}
function axTile(id){
  const t=AXT[id]; $$('#axMap .ax-t').forEach(e=>e.classList.toggle('sel',e.dataset.t===id));
  $('#axPanel').innerHTML=`<span class="k">${esc(t.band)} · ${esc(t.row)}</span><h3>${esc(t.t)}</h3><p>${esc(t.p)}</p><div class="ex">${t.ex.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`;
}
function axRender(){
  const sc=SCEN[axSc], map=$('#axMap');
  map.classList.toggle('sc',!!sc); $('#axClear').hidden=!sc;
  $$('.ax-chip[data-sc]').forEach(c=>c.setAttribute('aria-pressed',String(!!sc&&c.dataset.sc===axSc)));
  $$('#axMap .ax-t').forEach(e=>{e.classList.remove('on','now','sel');e.querySelector('.st').textContent='';});
  if(!sc){ axIntro(); return; }
  sc.steps.forEach((s,i)=>{ if(i>axStep) return; s.ids.forEach(id=>{const e=$(`#axMap .ax-t[data-t="${id}"]`); if(!e) return; e.classList.add(i===axStep?'now':'on'); e.querySelector('.st').textContent=i+1;}); });
  $('#axPanel').innerHTML=`<span class="k">Example · step ${axStep+1} of ${sc.steps.length}</span><h3>${esc(sc.name)}</h3>
    <div class="ax-steps">${sc.steps.map((s,i)=>`<button type="button" class="${i===axStep?'cur':''}" data-step="${i}"><i>${i+1}</i><span>${esc(s.txt)}</span></button>`).join('')}</div>
    <div class="ax-nav"><button type="button" data-nav="-1" ${axStep===0?'disabled':''}>Back</button><button type="button" class="pri" data-nav="1">${axStep===sc.steps.length-1?'Start again':'Next step'}</button></div>`;
}
$('#axMap').addEventListener('click',e=>{const b=e.target.closest('.ax-t'); if(!b) return; if(axSc){axSc=null;axRender();} axTile(b.dataset.t);});
$$('.ax-chip[data-sc]').forEach(c=>c.addEventListener('click',()=>{axSc=c.dataset.sc||null;axStep=0;axRender();}));
$('#axPanel').addEventListener('click',e=>{
  const s=e.target.closest('[data-step]'), n=e.target.closest('[data-nav]'); if(!axSc) return;
  const L=SCEN[axSc].steps.length;
  if(s) axStep=+s.dataset.step;
  if(n){ const d=+n.dataset.nav; axStep = d>0 && axStep===L-1 ? 0 : Math.max(0,Math.min(L-1,axStep+d)); }
  if(s||n) axRender();
});
axRender();

route();
