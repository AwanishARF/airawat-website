/* ==================================================================
   CONTENT DATA  (mirrors 01_Website_Flow_and_Dev_Spec, 24 Sep 2026)
   Product pages are one template filled from PRODUCTS, as the CMS
   collection should be. Adding a product = adding an entry.
   ================================================================== */
const LOGOS = {iitk:"assets/images/institutions/iitk.png",iisc:"assets/images/institutions/iisc.jpg",iitgn:"assets/images/institutions/iitgn.png",iitd:"assets/images/institutions/iitd.png",nitc:"assets/images/institutions/nitc.png",mark:"assets/images/platform/airawat.png"};

LOGOS.iiitd = "assets/images/institutions/iiitd.png";
LOGOS.iitm = "assets/images/institutions/iitm.png";
LOGOS.iith = "assets/images/institutions/iith.png";
const INSTITUTIONS = [
  {name:'IIT Kanpur', logo:'iitk', line:'Lead institution. Air quality research with Prof. S.N. Tripathi, Prof. Piyush Rai and Prof. Nisheeth Srivastava.', tbc:false},
  {name:'IISc Bangalore', logo:'iisc', line:'Area of research', tbc:false},
  {name:'IIT Gandhinagar', logo:'iitgn', line:'Urban flood intelligence with Prof. Udit Bhatia.', tbc:false},
  {name:'IIT Hyderabad', logo:'iith', line:'Area of research', tbc:false},
  {name:'IIT Delhi', logo:'iitd', line:'Area of research', tbc:false},
  {name:'NIT Calicut', logo:'nitc', line:'Area of research', tbc:false},
  {name:'IIT Madras', logo:'iitm', line:'Area of research', tbc:false},
  {name:'IIIT Delhi', logo:'iiitd', line:'Area of research', tbc:false},
];
const VMS_POSTER = "assets/images/products/screens/vms-poster.jpg";
const FIELD = [
  {place:'Kanpur, Lucknow, Delhi', line:'AI models that predict air pollution hotspots and apportion sources.', to:'air-quality', photo:'Kanpur air quality sensor on a pole', video:'Air Intelligence', local:'https://youtu.be/LTwL6GHUios?si=MmeVYwvAsZGNP7G8'},
  {place:'UP and Delhi Jal Board', line:'A digital twin for resilient water management.', to:'grievance-redressal', photo:'Delhi Jal Board or UP water site'},
  {place:'Gurugram', line:'IIT Gandhinagar is mapping flood hotspots and planning where to deploy water pumps.', to:'flood', photo:'Gurugram flood hotspot / pump deployment', video:'Flood Decision Support', local:'https://youtu.be/QMZuahBzIuE?si=p7afmkGG_8lUug5b'},
  {place:'Odisha', line:'Working with the Principal Secretary, UD, to link spending on every central and state programme to its outputs.', to:'expenditure-management', photo:'Odisha dashboard in use'},
  {place:'Kanpur Smart City', line:'Vehicle dashcams that detect 23 categories of civic issues.', to:'video-management', photo:'Kanpur Smart City dashcam vehicle', video:'Video Decision Support', local:'https://youtu.be/qoB5bUs7Jyw?si=gtYKQB2AJPSkFF6l', poster:VMS_POSTER},
  {place:'Punjab', line:'Cleaner property records for ULBs, built from satellite, water and electricity data.', to:'property-tax', photo:'Mohali field survey', video:'Property Intelligence', local:'https://youtu.be/u50q5FhON0E?si=qmRtuMOUXIFxixLW'},
];
const PT_POSTER = "assets/images/products/thumbs/property-tax.jpg";
const VID = (src, poster, cls = '', title = 'Airawat product video') => {
  const yt = typeof src === 'string' && src.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  if (yt) {
    return `<div class="vbox vbox-yt ${cls}"><iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0&modestbranding=1" title="${title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
  }
  return `<div class="vbox ${cls}"><video poster="${poster}" controls playsinline preload="none"><source src="${src}" type="video/mp4"></video></div>`;
};
const PIMG = {"bi_overview": "assets/images/products/screens/bi-overview.webp", "bi_districts": "assets/images/products/screens/bi-districts.webp", "bi_subdistricts": "assets/images/products/screens/bi-subdistricts.webp", "bi_bands": "assets/images/products/screens/bi-bands.webp", "bi_household": "assets/images/products/screens/bi-household.webp", "bi_household2": "assets/images/products/screens/bi-household2.webp", "bi_case": "assets/images/home/case-cards/beneficiary-intelligence.webp", "en_health": "assets/images/products/screens/en-health.jpg", "en_forecast": "assets/images/products/screens/en-forecast.jpg", "fl_dash": "assets/images/products/screens/fl-dash.jpg", "fl_map": "assets/images/products/screens/fl-map.jpg", "fl_vr": "assets/images/products/screens/fl-vr.webp", "in_twin": "assets/images/products/screens/in-twin.jpg", "in_platform": "assets/images/products/screens/in-platform.jpg", "in_rail": "assets/images/products/screens/in-rail.webp", "in_site": "assets/images/products/screens/in-site.jpg", "in_truss": "assets/images/products/screens/in-truss.jpg", "wa_mrf": "assets/images/products/screens/wa-mrf.webp", "wa_detect": "assets/images/products/screens/wa-detect.webp", "wa_dash": "assets/images/products/screens/wa-dash.jpg", "aq_map": "assets/images/products/screens/aq-map.jpg", "vm_cctv": "assets/images/products/screens/vm-cctv.webp", "gr_dash": "assets/images/products/screens/gr-dash.jpg", "pt_dash": "assets/images/products/screens/pt-dash.webp", "ex_dash": "assets/images/products/screens/ex-dash.jpg"};
const PRODUCTS = [
 {slug:'grievance-redressal', demo:'https://youtu.be/AB6YItGUAV8?si=W4D-tWQJhe0BO7iM', name:'Grievance Intelligence', card:'Every complaint routed, tracked and closed, with proof.', promise:'Every complaint routed, tracked and closed, with proof.', status:'Live', cat:'Governance',
  problem:'Citizen complaints arrive through many channels and sit in department silos. Nobody sees the whole picture, deadlines slip quietly, and a complaint marked closed may not have been fixed.',
  features:[['One intake for every channel','Portal, WhatsApp, call centre and field app complaints land in one queue.'],['Automatic routing','Each complaint is categorised and sent to the right department and officer.'],['Deadlines and escalation','Every complaint carries a service deadline; misses escalate automatically.'],['Proof of closure','Before-and-after camera checks confirm whether the issue was actually fixed.'],['Citizen chat on WhatsApp','Citizens file and track complaints in a conversation, built on the same system.'],['Hotspot maps','Repeat complaints show where a street or ward has a deeper problem.'],['A view for every role','Commissioners see trends, managers see backlogs, field staff see their task list.']],
  videoFootage:'Kanpur or DJB',
  script:[['0:00–0:10','Street at night, a broken streetlight. Cut to a pile of paper complaint registers.','Every day, cities receive thousands of complaints. Most get lost between departments, and many marked closed were never fixed.'],['0:10–0:22','Phone: citizen sends a photo of the streetlight on WhatsApp; chatbot replies with a complaint number.','A citizen reports a broken streetlight on WhatsApp, the same way they message anyone.'],['0:22–0:34','Dashboard: complaint auto-tagged "Streetlight", routed to the electrical wing, deadline timer starts.','The complaint is categorised and sent to the right officer in seconds, with a deadline attached.'],['0:34–0:48','Field app: officer marks it fixed with a photo. Split screen before/after, green check.','The officer closes it from the field. A nearby camera confirms the light is actually working.'],['0:48–1:02','Commissioner view: ward heat map, deadlines met, repeat-complaint hotspots.','Commissioners see every ward at once: what is late, where problems keep returning, and which teams are delivering.'],['1:02–1:12','Citizen phone: "Your complaint is resolved". Street, light on.','Every complaint routed, tracked and closed, with proof.'],['1:12–1:17','End card','Grievance Intelligence. Runs on the Airawat Stack.']],
  built:'Built by the Airawat product team.', experts:[],
  cases:[{place:'Kanpur',title:'AI evidence checks, live on Kanpur\'s grievance system',body:'In Kanpur, AI checks the photo evidence officers upload when they close a complaint. Between 17 September and 17 October 2025, it closed 329 of 1,240 grievances, and those were resolved 3.5 days faster on average.',num:'3.5 days',numLabel:'faster resolution for complaints closed with AI evidence checks',photo:'Kanpur field officer closing a complaint'},
         {place:'Delhi Jal Board',title:'Water complaints on WhatsApp',body:'DJB\'s citizen chatbot on WhatsApp runs on this grievance layer, so water complaints are filed and tracked in the same conversation.',num:null,numLabel:'Result number',photo:'DJB WhatsApp chatbot in use'}],
  related:['video-management','property-tax']},
 {slug:'property-tax', demo:'https://youtu.be/u50q5FhON0E?si=qmRtuMOUXIFxixLW', name:'Property Intelligence', card:'Finds the property revenue your city is already owed.', promise:'Find the property revenue your city is already owed.', status:'Live', cat:'Governance',
  problem:'The property problem is reconciliation, not mapping. Survey data goes stale because collecting it is expensive, tax records do not match GIS maps, and neither matches water or electricity connections. Parcels end up under-assessed, miscategorised or missing from the rolls.',
  features:[['One picture of every property','Reads tax records, GIS, satellite imagery, water and electricity data together.'],['Gap detection','Flags properties that are under-assessed, in the wrong category, or not on the rolls at all.'],['Field verification','Sends a ranked list to survey teams, who confirm on a mobile app.'],['Write-back','Verified corrections update the city\'s own record, so it gets more accurate with every campaign.'],['Revenue tracking','Shows new demand raised and collected against each correction.'],['ULB or statewide','Runs for a single city or across every ULB in a state.']],
  videoFootage:'Mohali',
  script:[['0:00–0:10','Aerial shot of a dense ward. Overlay: three map layers that do not line up.','Cities lose revenue on properties they cannot see. Tax records, maps and utility connections all tell a different story.'],['0:10–0:24','Tax, GIS, satellite, water and electricity layers switching on one by one, then merging.','Property Intelligence reads them together: tax rolls, GIS, satellite imagery, water and electricity data, as one picture.'],['0:24–0:38','A building in red: "Electricity connection, no tax record". Ranked list of flagged parcels.','It flags what does not add up: properties missing from the rolls, under-assessed, or in the wrong category.'],['0:38–0:52','Surveyor at the building with the field app, photo taken, record confirmed.','Survey teams get a ranked list and verify on the ground.'],['0:52–1:04','Record updates; ward counter of new demand raised ticks up.','Every verified correction is written back, so the city\'s record gets more accurate with every campaign.'],['1:04–1:12','Ward view, fully green.','Find the property revenue your city is already owed.'],['1:12–1:17','End card','Property Intelligence. Runs on the Airawat Stack.']],
  built:'Built by the Airawat product team.', experts:[],
  cases:[{place:'Punjab: Mohali, Amritsar, Barnala and Batala',title:'Cleaner property records for four ULBs',body:'Airawat is helping these ULBs clean their property records using satellite, water and electricity data. Mohali passed the ground truth test, where flagged properties were checked on site against the system\'s findings. The client has issued a work order and approved the functional and system requirements, with a three-month build now under way.',num:null,numLabel:'Revenue identified in Mohali',photo:'Mohali surveyor at a flagged building'}],
  related:['expenditure-management','grievance-redressal']},
 {slug:'video-management', demo:'https://youtu.be/qoB5bUs7Jyw?si=gtYKQB2AJPSkFF6l', name:'Video Intelligence', card:'Every camera on one screen, with AI that flags what matters.', promise:'Every camera on one screen, with AI that flags what matters.', status:'Live', cat:'Infrastructure',
  problem:'Cities own hundreds of cameras across departments and vendors. Footage is expensive to store, cameras fail without anyone noticing, and nobody can watch every feed.',
  features:[['One screen for every camera','Brings feeds from different vendors and departments into one system.'],['Cheaper storage','A compression pipeline cuts the cost of keeping footage.'],['Camera health','Tracks which cameras are down, blurred or blocked.'],['AI detection','A catalogue of 40+ detection models for civic issues, with more added over time.'],['Beyond CCTV','The same detection runs on vehicle dashcams and mobile phones.'],['Evidence and encryption','Footage is encrypted and clips can be pulled as evidence.'],['Feeds grievances','Detected issues become complaints automatically, and cameras verify when they are fixed.']],
  videoFootage:'Kanpur command centre and a dashcam vehicle',
  script:[['0:00–0:10','Wall of camera feeds, several black or frozen. An operator scrolling.','Cities own hundreds of cameras. Footage is costly to store, cameras fail unnoticed, and no one can watch every feed.'],['0:10–0:22','600+ live feeds from different vendors in one grid; health panel shows cameras offline or blurred.','Video Management brings every camera onto one screen, and shows which ones are down before anyone asks.'],['0:22–0:36','Two feeds zoom in: a garbage pile and a waterlogged road, each boxed with a detection label.','AI models watch the feeds and flag civic issues as they happen.'],['0:36–0:48','Dashcam footage from a moving vehicle, potholes and debris boxed in sequence.','The same detection runs on vehicle dashcams, covering streets no fixed camera can see.'],['0:48–1:02','Each detection becomes a complaint. Same spot a week later: clean, green check.','Every detection becomes a complaint for the right team, and the camera confirms when it is fixed.'],['1:02–1:12','Storage meter dropping; evidence clip exported with an encryption lock icon.','Footage is compressed, encrypted and ready as evidence when it is needed.'],['1:12–1:17','End card','Video Intelligence. Runs on the Airawat Stack.']],
  built:'Built by the Airawat product team.', experts:[],
  cases:[{place:'Kanpur',title:'600+ cameras live, four AI models running',body:'Of roughly 700 cameras in the city, over 600 are integrated into the system and live, with four AI detection models running across them. The same CCTV analysis is deployed in Surat Smart City.',num:'600+',numLabel:'of Kanpur\'s ~700 cameras live on the system',photo:'Kanpur command centre wall',img:'vm_cctv'},
         {place:'Kanpur Smart City',title:'Dashcams that see civic issues',body:'Vehicle dashcams detect 23 categories of civic issues as vehicles move through the city.',num:'23',numLabel:'categories of civic issues detected from dashcams',photo:'Kanpur Smart City dashcam vehicle'}],
  related:['grievance-redressal','air-quality']},
 {slug:'expenditure-management', demo:'https://youtu.be/F6gRkiO4OkY?si=n0uYRW3zGejVmXVV', name:'Expense Intelligence', card:'Tracks every scheme\'s money from budget to outcome.', promise:'Track every scheme\'s money from budget to outcome.', status:'Live', cat:'Governance',
  problem:'Treasury systems record what was paid, not what it achieved. Departments running dozens of central and state schemes cannot see in one place where money sits, how fast it moves, or what it produced.',
  features:[['Every scheme in one view','Central and state programmes tracked together, from allocation to release to spend.'],['Outlay to output','Links money spent to the work delivered on the ground.'],['Sits above treasury systems','Reads from PFMS and IFMS instead of replacing them.'],['Bottlenecks surfaced','Shows where funds are stuck and which schemes are behind.'],['Down to the city','Tracks spending by ULB, down to each scheme\'s budget.'],['Spend against impact','Predictive models linking spending to results are on the roadmap.']],
  videoFootage:'Odisha dashboard',
  script:[['0:00–0:10','Stacks of files, a treasury screen full of payment entries.','Treasury systems record what was paid. They cannot tell a department what that money achieved.'],['0:10–0:22','State view: every scheme on one screen, allocation, release and spend side by side.','Expense Intelligence puts every scheme in one view, from allocation to release to spend.'],['0:22–0:36','One scheme turns amber: funds released but unspent in three districts.','It shows where money is stuck, and which schemes are falling behind.'],['0:36–0:50','Drill-down into a single ULB: list of works, two marked stalled.','Officers can go down to a single city, and to each scheme\'s budget within it.'],['0:50–1:04','Spend linked to completed assets: roads, drains, housing units, with photos.','Every rupee spent is linked to the work delivered on the ground.'],['1:04–1:12','State view again, amber turning green.','Track every scheme\'s money from budget to outcome.'],['1:12–1:17','End card','Expense Intelligence. Runs on the Airawat Stack.']],
  built:'Built by the Airawat product team.', experts:[],
  cases:[{place:'Odisha, Housing and Urban Development Department',title:'Live since May 2026 with 60 users',body:'Built with the Principal Secretary, UD, to link spending on every central and state programme to its outputs. The dashboard has been live since May 2026 with 60 users. User acceptance testing is approved and version two is being built, taking tracking down to individual ULBs.',num:'60',numLabel:'users on the dashboard since May 2026',photo:'Odisha dashboard in use'}],
  related:['property-tax','grievance-redressal']},
 {"slug": "beneficiary-intelligence", "demo": "assets/videos/products/beneficiary-intelligence.mp4", "name": "Beneficiary Intelligence", "card": "Beneficiary targeting, made easy.", "promise": "Beneficiary targeting, made easy.", "status": "Pilot", "cat": "Governance", "problem": "Welfare eligibility rests on surveys that are costly and quickly out of date, and on self-declared income that is easy to game. A state's own records sit in separate departments, so nobody sees the household as a whole, and benefits miss families who need them while reaching some who don't.", "features": [["Bands set to the state's own criteria, with a profile of each", "The number of bands, their cut-offs and their names follow the state's own categories, and each band is profiled indicator by indicator."], ["Districts and sub-districts side by side", "One bar per area split across the bands, ordered by average score."], ["A reason for every score", "The records behind a household's score and the points each one adds or takes away."], ["Access by role", "State and district views, filtered on the server; any view exports as a spreadsheet."]], "videoFootage": "Family Score dashboard, demonstration data", "script": [["0:00–0:08", "Montage: records held by different departments, each stamped with a different office.", "A state already knows a lot about its households, held by separate departments."], ["0:08–0:15", "Inside a state data centre, each department's records stay where they are and are read in place. Super: The state's own records.", "Airawat Beneficiary Intelligence reads those records as they are, with no new forms."], ["0:15–0:22", "Signals from those records feed a scoring model on the state's own server.", "A proprietary classical machine learning algorithm reads the signals in them."], ["0:22–0:30", "Household dots across a district shade into the state's prosperity bands, from Struggling to Prosperous.", "It scores each household on a prosperity index and shows where vulnerability lies."], ["0:30–0:36", "Score card opens its reasons: each record and the points it adds or takes away.", "Each score comes with its reasons, so officers can defend every decision."], ["0:36–0:42", "District bars, one per district, ordered by average score; one district opens into its sub-districts.", "A state decides which districts to prioritise, and a district which sub-districts to work in."], ["0:42–0:50", "Server rack in a state data centre, padlock on; internet cable unplugged. Pins: Haryana, Andhra Pradesh.", "It runs offline in the state's own data centre; the data never leaves. Piloted in Haryana, now in Andhra Pradesh."], ["0:50–0:56", "End card: Airawat logo · Beneficiary Intelligence · Beneficiary targeting, made easy. · airawat.org", "Airawat Beneficiary Intelligence. Beneficiary targeting, made easy."]], "built": "Developed by Airawat, with help from CDIS and Wadhwani Foundation, IIT Kanpur.", "experts": [], "cases": [{"place": "Andhra Pradesh", "title": "A household score from the state's own records", "body": "With the Andhra Pradesh government, Phase 1 tested how well AI could assess socio-economic conditions from the state's own records, and the findings were presented to the Chief Minister. The system now moves into the state data centre.", "num": "1.35 crore", "numLabel": "of 1.72 crore households in Andhra Pradesh can be scored from existing government data", "img": "bi_case"}, {"place": "Haryana", "title": "Income estimation for the family registry", "body": "CDIS worked with the Haryana government to bring together data from across the state's databases and estimate household income, so families can be matched to benefits they may be eligible for but do not know about yet.", "num": null, "numLabel": null}], "related": ["expenditure-management", "property-tax"]},
 {slug:'air-quality', demo:'https://youtu.be/LTwL6GHUios?si=MmeVYwvAsZGNP7G8', name:'Air Intelligence', card:'Forecasts pollution hotspots, finds sources, recommends action.', promise:'Know where the air is worst, why, and what to do next.', status:'Live', cat:'Environment',
  problem:'Cities have monitoring stations but little help acting on the readings. Sensors are sparse, sources are unclear, and action plans are written once a year instead of each day.',
  features:[['Dense sensor network','Low-cost sensors deployed and integrated alongside official monitors.'],['Hotspot forecasts','Predicts where pollution will spike, ahead of time.'],['Source apportionment','Estimates how much comes from traffic, dust, burning or industry.'],['Recommended actions','Suggests the next intervention for each hotspot, such as water sprinkling, enforcement or traffic diversion.'],['Field app','Inspectors log action on the ground; the same app collects grievance data for the city.'],['Works with other products','Shares data with grievance redressal and flood tools on the same platform.']],
  videoFootage:'Kanpur sensor site',
  script:[['0:00–0:10','Hazy city skyline; a single official monitoring station.','Cities measure their air, but a few monitors cannot say where it is worst, or why.'],['0:10–0:22','Close-up of a low-cost sensor on a pole. City map fills with sensor points.','Air Intelligence adds a dense network of sensors across the city.'],['0:22–0:34','Forecast map: tomorrow\'s hotspots glowing red.','It forecasts where pollution will spike, a day ahead.'],['0:34–0:46','One hotspot opened: source breakdown chart, construction dust largest.','For each hotspot, it estimates the source: traffic, dust, burning or industry.'],['0:46–1:00','Recommendation card: "Sprinkle water, inspect site". Inspector logs the action with a photo.','It recommends the next action, and inspectors log what was done from the field.'],['1:00–1:12','Line chart: readings at that spot falling over the following days.','Know where the air is worst, why, and what to do next.'],['1:12–1:17','End card','Air Intelligence. Runs on the Airawat Stack.']],
  built:'Built by the Airawat product team, with domain experts from IIT Kanpur.', experts:[['Prof. S.N. Tripathi','IIT Kanpur'],['Prof. Piyush Rai','IIT Kanpur']],
  cases:[{place:'Kanpur and Lucknow',title:'40+ sensors across two cities',body:'Over 40 sensors are deployed and integrated across the two cities. The system is live in Kanpur, where it is being integrated with grievance redressal, and running as a prototype in Lucknow.',num:'40+',numLabel:'sensors deployed and integrated across Kanpur and Lucknow',photo:'Kanpur sensor on a pole',img:'aq_map'}],
  related:['grievance-redressal','video-management']},

 {slug:'flood', demo:'https://youtu.be/QMZuahBzIuE?si=p7afmkGG_8lUug5b', name:'Flood Intelligence', card:'Street-level flood forecasts and where to send the pumps.', promise:'Know which streets will flood, and what to do before they do.', status:'Pilot', cat:'Environment',
  lead:'Prof. Udit Bhatia, IIT Gandhinagar', partner:{inst:'IIT Gandhinagar', logo:'iitgn', note:'Developed at IIT Gandhinagar\'s Machine Intelligence and Resilience Lab and its spin-out AIResQ ClimSols, with support from Airawat and the AI CoE.'},
  gallery:[['fl_dash','Flood decision cockpit for the Gurugram Municipal Corporation'],['fl_map','Street-level flood depth, simulated in 3D'],['fl_vr','Exploring the city flood twin in VR']],
  problem:'Cities have rainfall forecasts but no way to tell which streets will flood, for how long, or what it will do to traffic and services. Without reliable early warning, heavy rain turns into waterlogging, closed roads and economic loss.',
  features:[['Hyperlocal flood forecasts','Physics-guided AI emulators predict flood depth and duration street by street.'],['Live sensor feed','Indigenous water-level sensors fill data gaps and keep forecasts honest.'],['Test interventions','Compare drainage, pumping and road closures under different rainfall intensities.'],['Road access impact','MobiResQ shows which roads close, how traffic shifts and how to reroute.'],['3D flood twin','FloodTwin shows the city in 3D for planning, drills and briefing.'],['Decision cockpit','Replaces static PDF reports with a live dashboard for city officers.']],
  built:'Built with IIT Gandhinagar.', experts:['Prof. Udit Bhatia'],
  cases:[{place:'Gurugram',title:'Decision support system deployed with the city',body:'Gurugram is onboarded and deployment of the flood decision support system began in December 2025, mapping flood hotspots and planning where water pumps go.',num:'Dec 2025',numLabel:'deployment began with the city',img:'fl_dash'},
         {place:'Gandhinagar',title:'Agreement approved by the Chief Minister',body:'The Gandhinagar agreement was approved by the Chief Minister, and the project secured its first work order from the city. The underlying research was published in Nature Cities.',num:'1st',numLabel:'work order, from Gandhinagar',img:'fl_map'}],
  related:['air-quality','video-management']},
 {slug:'energy-analytics', demo:'https://youtu.be/hGjB3vnz2oA?si=pJddU4GCqJMx7sEm', name:'Energy Intelligence', card:'Forecasts demand and predicts cable failures for utilities.', promise:'Forecast demand accurately and fix cables before they fail.', status:'Pilot', cat:'Environment',
  lead:'Prof. Nitin Saxena and Prof. Sayak Ray Chowdhury, IIT Kanpur', partner:{inst:'IIT Kanpur', logo:'iitk', note:'Developed at IIT Kanpur and built on the Airawat Stack.'},
  gallery:[['en_forecast','Day-ahead electricity load forecast'],['en_health','Health scores for high-tension cables']],
  problem:'Utilities plan with static, inaccurate consumption forecasts, so they pay penalties for mismatched supply and demand. Cable faults are found only after they fail, causing outages and costly repairs.',
  features:[['Electricity demand forecasting','Day-ahead load forecasts for distribution companies.'],['Gas demand forecasting','Forecasts city gas demand across the network.'],['Cable health scores','Scores every high-tension cable and flags the ones likely to fail.'],['Predictive maintenance','Ranked lists so crews repair before an outage, not after.'],['Transparent planning','Clear dashboards that cut forecasting penalties and downtime.']],
  built:'Built with IIT Kanpur.', experts:['Prof. Nitin Saxena','Prof. Sayak Ray Chowdhury'],
  cases:[{place:'Mumbai: AEML',title:'Electricity demand and cable health, in validation',body:'A proof of concept with Adani Electricity Mumbai Limited covers electricity demand forecasting and predictive maintenance of high-tension cables.',num:'91.2%',numLabel:'accuracy for HT cable predictive maintenance',img:'en_health'},
         {place:'ATGL',title:'City gas demand forecasting',body:'A proof of concept with Adani Total Gas Limited forecasts gas demand, with electricity forecasting reaching 3.2% overall error.',num:'7.3%',numLabel:'overall error (MAPE) for gas demand forecasts',img:'en_forecast'}],
  related:['vidyut-ai','air-quality']},
 {slug:'vidyut-ai', demo:'https://youtu.be/3l-nMT1NwSw?si=ACLEZMJLDkWedx-w', name:'Microgrid Intelligence', card:'AI that runs microgrids for lower cost and carbon.', promise:'Run solar, storage and EV charging for the lowest cost and carbon.', status:'Prototype', cat:'Environment',
  lead:'Prof. Pallavi Bharadwaj, IIT Gandhinagar', partner:{inst:'IIT Gandhinagar', logo:'iitgn', note:'Developed at IIT Gandhinagar\'s Smart Power Electronics Laboratory, with industry partner REPlus Engitech.'},
  gallery:[],
  problem:'Unreliable grids, intermittent solar and growing EV demand make energy hard to manage. Most sites still use manual, rule-based control and fall back on diesel generators, which raises cost and emissions.',
  features:[['Source and load forecasting','Forecasts solar generation and demand under Indian conditions.'],['Optimal scheduling','Schedules storage, grid and EV charging for cost and carbon.'],['Digital twin','Electro-thermal ageing models for solar, batteries and EVs.'],['Real-time control','A web dashboard running on live IoT data.'],['Power quality','Keeps voltage stable as renewables come and go.']],
  built:'Built with IIT Gandhinagar\'s Smart Power Electronics Laboratory.', experts:['Prof. Pallavi Bharadwaj'],
  cases:[{place:'IIT Gandhinagar',title:'20 kW solar and EV microgrid',body:'A 20 kW PV and EV microgrid at IIT Gandhinagar demonstrates forecasting, dispatch optimisation and power quality improvement.',num:'30%',numLabel:'lower CO2 emissions',num2:'20%',numLabel2:'lower cost',img:null},
         {place:'Gujarat',title:'Industrial pilot and state policy work',body:'REPlus Engitech is piloting the system for its gigawatt factory. The team is also helping Gujarat\'s Climate Change Department shape its EV transition policy, and works with Gujarat Power Corporation.',num:null,numLabel:null,img:null}],
  related:['energy-analytics','flood']},
 {slug:'infrastructure-inspection', demo:'https://youtu.be/fdbF4kl3b8w?si=kYo5xRVS1QOVI9zZ', name:'Infrastructure Intelligence', card:'Drone inspection and digital twins for bridges.', promise:'Find structural defects early, safely, and on record.', status:'Prototype', cat:'Infrastructure',
  lead:'Dr. Prateek Negi and Dr. Robin Davis P, NIT Calicut', partner:{inst:'NIT Calicut', logo:'nitc', note:'Developed at NIT Calicut as Nireekshan.AI, with support from Airawat and the AI CoE.'},
  gallery:[['in_twin','3D digital twin of a Kerala bridge, built from drone images'],['in_platform','Nireekshan.AI: digital twin, damage statistics and health index'],['in_site','Field data collection on RC and steel bridges']],
  problem:'India\'s ageing bridges and structures are still inspected by eye, from ladders and boats. It is slow, hazardous and subjective, so defects are missed and failures can be catastrophic.',
  features:[['Drone inspection','Automated flight paths cover the whole structure.'],['AI defect detection','Finds cracks, spalling, corrosion and efflorescence in images.'],['3D digital twin','Every defect is mapped onto a navigable model of the structure.'],['Structural health index','Scores each section by damage size and severity.'],['Code-based reports','Reports aligned with RDSO and IRC SP:35 inspection codes.'],['Inspection assistant','A chatbot that answers questions from inspection codes and data.']],
  built:'Built with NIT Calicut.', experts:['Dr. Prateek Negi','Dr. Robin Davis P'],
  cases:[{place:'Kerala',title:'Digital twins of four bridges',body:'Digital twins are being built for the Chethukadavu road bridge and three Kadalundi bridges: a steel railway bridge, a concrete railway bridge and a PWD road bridge. One is complete and three are in progress.',num:'8,000',numLabel:'UAV images collected across five field visits',img:'in_rail'},
         {place:'Outreach',title:'Presented to metro and state agencies',body:'Nireekshan.AI has been presented to Kochi Metro Rail Limited and to Samagra for the Government of Odisha, and was shown at Bharat Innovates 2026.',num:null,numLabel:null,img:'in_site'}],
  related:['video-management','flood']},
 {slug:'waste-management', demo:'https://youtu.be/DX5Dr_5iTwI?si=1bvCY_HONYHzmCXj', name:'Waste Intelligence', card:'AI that sorts and counts waste at recovery facilities.', promise:'Recover more value from every tonne of waste.', status:'Pilot', cat:'Environment',
  lead:'Prof. Srijith P.K., IIT Hyderabad, and Dr. Madhuvanti Kale, Avartan Labs', partner:{inst:'IIT Hyderabad', logo:null, note:'Developed at IIT Hyderabad and its spin-out Avartan Labs, with support from Airawat and the AI CoE.'},
  gallery:[['wa_mrf','Camera frame over a sorting line at a material recovery facility'],['wa_detect','AI detecting waste categories on the belt'],['wa_dash','Plant manager dashboard']],
  problem:'Material recovery facilities sort waste by hand with little data on what comes in or what is lost. Recovery rates and revenue stay low. Lack of system-wide traceability of waste recovery and recycling undermines trust in the circular economy.',
  features:[['Waste detection','Cameras over the sorting line detect 17 waste categories.'],['High-value focus','Tuned to catch the materials worth most, like PET bottles, clear LDPE and metal cans.'],['Plant dashboard','Shows managers what is coming in and what is being missed, in real time.'],['Affordable hardware','A simple frame with cameras that fits existing sorting lines.'],['Collection and routes','Collection monitoring, route optimisation and garbage point mitigation, in development with ULBs.']],
  built:'Built with IIT Hyderabad and Avartan Labs.', experts:['Prof. Srijith P.K.','Dr. Madhuvanti Kale'],
  cases:[{place:'Goa and beyond',title:'Live at eight recovery facilities',body:'Live as pilots at seven material recovery facilities, including Bicholim and Saligaon under an MoU between IIT Hyderabad and the Goa Waste Management Corporation, and as a commercial deployment at one facility.',num:'8',numLabel:'facilities live: 7 pilots, 1 commercial',img:'wa_mrf'},
         {place:'Hyderabad',title:'Private operators and GHMC',body:'Agreements are signed with Goa Waste Management Corporation, Mangala Resource Management, Recompose Waste Management, Waste Ventures India and others. An MoU with GHMC is in progress.',num:'65',numLabel:'waste categories the model is being trained to recognise',img:'wa_detect'}],
  related:['flood','air-quality']},
 {slug:'urban-mobility', name:'Mobility Intelligence', card:'Live bus tracking, contactless ticketing and AI passenger counts for transit agencies.', promise:'Run every bus on data, from ticket to timetable.', status:'Live', cat:'Infrastructure',
  lead:'Prof. Pravesh Biyani, IIIT Delhi, with Chartr', partner:{inst:'Chartr', logo:null, note:'Built with Chartr, the full-stack transit technology company founded by Prof. Pravesh Biyani of IIIT Delhi, with support from Airawat and the AI CoE.'},
  gallery:[],
  problem:'City buses carry millions of riders every day, yet many agencies still run on paper tickets, fixed timetables and little live data. Riders cannot see when the next bus will come, and operators cannot see where their buses are, how full they run, or where service falls short.',
  features:[['Live bus tracking','A live map of every bus, feeding the rider app, depot screens and the operations dashboard.'],['Contactless fare collection','UPI, card, smart card and QR ticketing, with more than 23 crore tickets issued.'],['AI passenger counting','Cameras on buses send images to AI that counts riders, at 90% accuracy or better.'],['Operations dashboard','More than 21 KPI views on fleet status, ridership, efficiency and compliance.'],['Open transit data','A GTFS editor publishes standard transit datasets. Delhi\'s bus network released India\'s first open GTFS dataset.'],['Rider information','Real-time arrival boards at stops, and a talking box that answers travel questions in Hindi or English with no app.'],['One app for riders','Bus and metro tickets, monthly passes, live tracking and journey planning in one app, also sold on ONDC.'],['Traffic and signal AI','Next on the stack: traffic and crowd prediction and signal timing, using city camera feeds through Video Intelligence.']],
  built:'Built with Chartr and IIIT Delhi.', experts:['Prof. Pravesh Biyani'],
  cases:[{place:'Delhi',title:'3,500 buses tracked and ticketed',body:'Delhi\'s buses run on live tracking and contactless ticketing across 37 depots, with the Delhi Transport Corporation and the Transport Department. Airawat has an MoU with the Delhi Transport Corporation to advance Delhi\'s digital mobility ecosystem.',num:'3,500+',numLabel:'buses live in Delhi',img:null},
         {place:'Odisha, Pune and more',title:'Transit agencies across India',body:'The same stack serves the Odisha State Road Transport Corporation, 1,700 buses in Pune, Rajkot BRTS, Surat and Shillong. Chartr won the Transport4All challenge of the Ministry of Housing and Urban Affairs.',num:'7,100+',numLabel:'buses monitored on the operations dashboard',img:null}],
  related:['video-management','flood']},
];
const SOON = [
];
const PHOTOS = {"agrawal": "assets/images/people/leadership/agrawal.jpg", "moona": "assets/images/people/leadership/moona.jpg", "murty": "assets/images/people/leadership/murty.jpg", "krishna": "assets/images/people/leadership/krishna.jpg", "gheewalla": "assets/images/people/leadership/gheewalla.webp", "tyagi": "assets/images/people/leadership/tyagi.jpg", "rajvanshi": "assets/images/people/leadership/rajvanshi.jpg", "tripathi": "assets/images/people/leadership/tripathi.jpg", "nisheeth": "assets/images/people/leadership/nisheeth.webp", "ayushi": "assets/images/people/leadership/ayushi.jpg", "gaurav": "assets/images/people/leadership/gaurav.webp", "manish": "assets/images/people/leadership/manish.jpg", "manpreet": "assets/images/people/leadership/manpreet.jpg", "sabareesh": "assets/images/people/leadership/sabareesh.jpg", "aditya_medury": "assets/images/people/partners/aditya-medury.jpg", "vijay_kovvali": "assets/images/people/partners/vijay-kovvali.jpg", "hemant_gehlot": "assets/images/people/partners/hemant-gehlot.jpg", "salil_goel": "assets/images/people/partners/salil-goel.jpg", "gitakrishnan": "assets/images/people/partners/gitakrishnan-ramadurai.webp", "saurabh_mani": "assets/images/people/partners/saurabh-mani-tripathi.jpg"};
const CORE = [
  {k:'manish', name:'Manish Srivastava', role:'Chief Executive Officer', li:'https://www.linkedin.com/in/manishsv/', bio:'Former Chief Technology Officer at eGov Foundation and CTO at LitmusWorld, and earlier an Associate Vice President at Infosys. B.Tech from IIT (BHU) Varanasi.'},
  {k:'manpreet', name:'Manpreet Singh', role:'Chief Operating Officer', li:'https://www.linkedin.com/in/manpreet-singh-1423617/', bio:'Previously led the National Urban Digital Mission at the National Institute of Urban Affairs. Over 20 years in technology, e-governance and public policy.'},
  {k:'sabareesh', name:'K Sabareesh', role:'Chief Finance Officer', li:'https://www.linkedin.com/in/sabareesh-kornipalli/', bio:'More than 15 years in finance at Fortune 500 companies, including as Director of Finance at Analog Devices. Founder of FinAlance.'},
  {k:'ayushi', name:'Ayushi Mishra', role:'Head of Product & Growth', li:'https://www.linkedin.com/in/ayushimishra/', bio:'Serial entrepreneur, Forbes 30 Under 30 Asia, Oxford Chevening Fellow and Johns Hopkins engineer. Co-founded DronaMaps, a drone analytics company deployed with NHAI, and Marigold Health.'},
];
const PARTNERS_EXTRA = ['Prof. S.N. Tripathi','Prof. Piyush Rai','Prof. Nitin Saxena','Prof. Sayak Ray Chowdhury','Prof. Pallavi Bharadwaj','Dr. Prateek Negi','Dr. Robin Davis P','Prof. Srijith P.K.','Dr. Madhuvanti Kale'];
const PARTNER_WORK = {'Prof. S.N. Tripathi':'Air Intelligence','Prof. Piyush Rai':'Air Intelligence','Prof. Nitin Saxena':'Energy Intelligence','Prof. Sayak Ray Chowdhury':'Energy Intelligence','Prof. Pallavi Bharadwaj':'Microgrid Intelligence','Dr. Prateek Negi':'Infrastructure Intelligence','Dr. Robin Davis P':'Infrastructure Intelligence','Prof. Srijith P.K.':'Waste Intelligence','Dr. Madhuvanti Kale':'Waste Intelligence'};
const PARTNERS = [
  {k:null, name:'Prof. Udit Bhatia', role:'IIT Gandhinagar', work:'Flood Intelligence', li:'https://in.linkedin.com/in/udit-bhatia-a0986b3a', bio:'Associate Professor of Civil Engineering at IIT Gandhinagar, applying physics-guided machine learning to urban flooding and infrastructure resilience. Leads the urban flooding work of the CoE, with Surat, Gurugram and the Government of Gujarat.'},
  {k:null, name:'Prof. Pravesh Biyani', role:'IIIT Delhi', work:'Mobility Intelligence', li:'https://in.linkedin.com/in/praveshbiyani', bio:'Heads the Centre for Sustainable Mobility at IIIT Delhi and founded Chartr. With the Delhi Transport Department, his team built the Open Transit Data platform and contactless ticketing for Delhi buses.'},
  {k:'nisheeth', name:'Prof. Nisheeth Srivastava', role:'IIT Kanpur', work:null, li:'https://in.linkedin.com/in/nisheeth-srivastava-4a65999', bio:'Professor of Computer Science and Cognitive Science at IIT Kanpur and founder of its Center for Developing Intelligent Systems. Co-Project Director of Airawat Research Foundation.'},
  {k:'gitakrishnan', name:'Prof. Gitakrishnan Ramadurai', role:'IIT Madras', web:'https://ioe.iitm.ac.in/people/gitakrishnan-ramadurai.da/', bio:'Professor of Civil Engineering at IIT Madras, working on data-driven modelling of transport, public transit networks, urban freight and vehicle emissions. PhD from Rensselaer Polytechnic Institute.'},
  {k:null, name:'Prof. Partha Chakroborty', role:'IIT Kanpur', web:'https://www.iitk.ac.in/partha-chakroborty', bio:'Professor of Civil Engineering at IIT Kanpur, working on traffic flow theory and the routing and scheduling of urban transit networks. PhD from the University of Delaware.'},
  {k:'aditya_medury', name:'Prof. Aditya Medury', role:'IIT Kanpur', web:'https://www.iitk.ac.in/aditya-medury', bio:'Assistant Professor of Civil Engineering at IIT Kanpur, working on road safety management and the management of transport infrastructure.'},
  {k:'salil_goel', name:'Prof. Salil Goel', role:'IIT Kanpur', web:'https://iitk.ac.in/salil-goel', bio:'Faculty in Civil Engineering at IIT Kanpur, fusing LiDAR, camera, inertial and GNSS data for localisation, mapping and tracking. Young Geospatial Scientist Award, 2018.'},
  {k:'hemant_gehlot', name:'Prof. Hemant Gehlot', role:'IIT Kanpur', web:'https://www.iitk.ac.in/hemant-gehlot', bio:'Assistant Professor of Civil Engineering at IIT Kanpur, working on transport network modelling, intelligent transportation systems and disaster management. PhD from Purdue University.'},
  {k:'vijay_kovvali', name:'Dr. Vijay Kovvali', role:'IISc Bangalore', li:'https://www.linkedin.com/in/vijay-kovvali', bio:'Research Professor at CiSTUP, IISc, working on intelligent transportation systems, traffic engineering, road safety and public transport.'},
  {k:'saurabh_mani', name:'Prof. Saurabh Mani Tripathi', role:'IIT Delhi', web:'https://opc.iitd.ac.in/faculty/prof-saurabh-mani-tripathi', bio:'Professor at the Optics and Photonics Centre, IIT Delhi, working on fibre-optic and photonic sensing, including low-cost sensors for air quality. Earlier on the Physics faculty at IIT Kanpur.'},
];
const PARTNER_VERT = {
  'Prof. Pravesh Biyani':'Mobility','Prof. Gitakrishnan Ramadurai':'Mobility','Prof. Partha Chakroborty':'Mobility','Prof. Aditya Medury':'Mobility','Prof. Salil Goel':'Mobility','Prof. Hemant Gehlot':'Mobility','Dr. Vijay Kovvali':'Mobility',
  'Prof. Nisheeth Srivastava':'Governance',
  'Prof. Sachchida Nand Tripathi':'Monitoring','Prof. Piyush Rai':'Monitoring','Prof. Saurabh Mani Tripathi':'Monitoring','Prof. Udit Bhatia':'Monitoring','Dr. Prateek Negi':'Monitoring','Dr. Robin Davis P':'Monitoring','Prof. Srijith P.K.':'Monitoring','Dr. Madhuvanti Kale':'Monitoring',
  'Prof. Nitin Saxena':'Energy','Prof. Sayak Ray Chowdhury':'Energy','Prof. Pallavi Bharadwaj':'Energy'};
const VERTS = [['Mobility','Transit, traffic, road safety and transport networks'],['Governance','Decision systems for public services'],['Monitoring','Air, floods, waste and infrastructure'],['Energy','Grids, demand and microgrids']];
const BOARD = [
  {k:'agrawal', name:'Prof. Manindra Agrawal', role:'Director, IIT Kanpur', li:'https://in.linkedin.com/in/agrawalmanindra', bio:'Director of IIT Kanpur and Chairman of the Airawat board. Co-creator of the AKS primality test; awarded the Gödel Prize, the Fulkerson Prize and the Padma Shri.'},
  {k:'moona', name:'Prof. Rajat Moona', role:'Director, IIT Gandhinagar', li:'https://in.linkedin.com/in/rajatmoona', bio:'Director of IIT Gandhinagar since 2022. Previously Director of IIT Bhilai, Director General of C-DAC, and Professor of Computer Science at IIT Kanpur.'},
  {k:'murty', name:'Prof. B.S. Murty', role:'Director, IIT Hyderabad', li:null, bio:'Director of IIT Hyderabad since 2019, formerly at IIT Madras and IIT Kharagpur. Materials scientist and Shanti Swarup Bhatnagar Prize recipient.'},
  {k:'krishna', name:'Prof. Prasad Krishna', role:'Director, NIT Calicut', li:null, bio:'Director of NIT Calicut and Professor of Mechanical Engineering at NIT Karnataka, Surathkal. PhD in manufacturing from the University of Michigan, with experience at ISRO and DRDO.'},
  {k:'gheewalla', name:'Mr. Devang Gheewalla', role:'Group CFO, Kotak Mahindra Bank', li:null, bio:'Group CFO of Kotak Mahindra Bank, with the group since 2004 after a decade at KPMG India. Chartered Accountant and Cost Accountant.'},
  {k:'tyagi', name:'Mr. Viraj Tyagi', role:'CEO, e-Gov Foundation', li:'https://in.linkedin.com/in/virajtyagi', bio:'CEO of eGov Foundation. Co-founded the analytics firm NettPositive and the fintech Finnable; alumnus of IIT-BHU and IIM Bangalore.'},
  {k:'rajvanshi', name:'Mr. Ashish Rajvanshi', role:'CEO, Defence & Aerospace', li:'https://in.linkedin.com/in/arajvanshi', bio:'CEO of Adani Defence & Aerospace, which he joined in 2014 after a leadership role at Booz & Co in London. MBA from IIM Ahmedabad.'},
  {k:'tripathi', name:'Prof. Sachchida Nand Tripathi', role:'Professor, IIT Kanpur', li:'https://www.linkedin.com/in/sachchida-nand-tripathi-b608a23/', bio:'Professor of Civil Engineering and Sustainable Energy Engineering at IIT Kanpur and founding Dean of its Kotak School of Sustainability. Project Director of the CoE; Shanti Swarup Bhatnagar and Infosys Prize recipient.'},
  {k:'nisheeth', name:'Prof. Nisheeth Srivastava', role:'Professor, IIT Kanpur', li:'https://in.linkedin.com/in/nisheeth-srivastava-4a65999', bio:'Professor of Computer Science and Cognitive Science at IIT Kanpur and founder of its Center for Developing Intelligent Systems. Co-Project Director of Airawat Research Foundation.'},
];
function personCard(p){
  const photo = p.k && PHOTOS[p.k] ? `<img class="pphoto" src="${PHOTOS[p.k]}" alt="${esc(p.name)}" loading="lazy">` : ph({kind:'photo', desc:p.name, spec:'Headshot, square'});
  const li = p.li ? `<a class="li" href="${p.li}" target="_blank" rel="noopener" aria-label="${esc(p.name)} on LinkedIn"><svg><use href="#i-li"/></svg></a>`
           : p.web ? `<a class="li" href="${p.web}" target="_blank" rel="noopener" aria-label="${esc(p.name)}, faculty page" title="Faculty page"><svg><use href="#i-arrow"/></svg></a>`
                  : `<span class="li off" title="LinkedIn link to add"><svg><use href="#i-li"/></svg></span>`;
  const work = p.work ? `<small class="pw">${esc(p.work)}</small>` : '';
  const bio = p.bio ? `<p class="pbio">${esc(p.bio)}</p>` : `<p class="pbio">${TBC('bio to add')}</p>`;
  return `<div class="person">${photo}<div class="pi"><div><b>${esc(p.name)}</b><small>${esc(p.role)}</small>${work}</div>${li}</div>${bio}</div>`;
}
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
/* ================================ API SERVICE LAYER ================================
   Centralized client for all Airawat serverless proxy endpoints (/api/*).
   - Same-origin requests only (avoids browser CORS blocks against ERPNext).
   - Never contains secrets or API keys; server env vars stay on the server.
   - Normalized { ok, status, data, error } return shape with request timeout.
   =================================================================================== */
(function(){
  const DEFAULT_TIMEOUT_MS = 12000;

  const config = Object.freeze({
    siteUrl: 'https://airawat.org',
    filesBaseUrl: 'https://airawat.org/files',
    platformVideoUrl: '',
    propertyTaxVideoUrl: ''
  });

  async function request(path, opts = {}){
    const { method = 'GET', body, timeoutMs = DEFAULT_TIMEOUT_MS } = opts;
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

    try {
      const headers = { Accept: 'application/json' };
      const init = { method, headers };
      if(controller) init.signal = controller.signal;
      if(body !== undefined){
        headers['Content-Type'] = 'application/json';
        init.body = JSON.stringify(body);
      }
      const resp = await fetch(path, init);
      const data = await resp.json().catch(() => null);
      return {
        ok: resp.ok && (!data || data.ok !== false),
        status: resp.status,
        data: data || {},
        error: (data && data.error) || (!resp.ok ? `Request failed (${resp.status})` : '')
      };
    } catch(err){
      return {
        ok: false,
        status: 0,
        data: {},
        error: err && err.name === 'AbortError'
          ? 'The request timed out. Please try again.'
          : 'Network error. Please check your connection and try again.'
      };
    } finally {
      if(timer) clearTimeout(timer);
    }
  }

  function toYouTubeEmbed(url){
    if(!url || !/^https?:\/\//i.test(url)) return '';
    try {
      const u = new URL(url);
      let id = '';
      if(u.hostname.includes('youtu.be')) id = u.pathname.replace(/^\/+/, '').split('/')[0];
      else if(u.pathname.startsWith('/embed/')) id = u.pathname.split('/embed/')[1].split('/')[0];
      else id = u.searchParams.get('v') || '';
      if(!id) return '';
      return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&modestbranding=1`;
    } catch(_){ return ''; }
  }

  // Optional YouTube embed activation for Platform walkthrough when PLATFORM_VIDEO_URL is configured
  function initPlatformYouTube(){
    const embed = toYouTubeEmbed(config.platformVideoUrl);
    if(!embed) return;
    const frame = document.querySelector('#platform .pvid-frame, [data-route="platform"] .pvid-frame');
    if(!frame || frame.querySelector('iframe')) return;
    frame.innerHTML = `<iframe src="${embed}" title="AirawatOS Platform Walkthrough" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width:100%;height:100%;border:0;display:block"></iframe>`;
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPlatformYouTube);
  else initPlatformYouTube();

  window.AirawatAPI = Object.freeze({
    config,
    request,
    getJobs: () => request('/api/jobs'),
    getTenders: () => request('/api/tenders'),
    submitContact: payload => request('/api/contact', { method: 'POST', body: payload }),
    submitJobApplication: payload => request('/api/job-apply', { method: 'POST', body: payload, timeoutMs: 20000 }),
    loginEmployee: (email, password) => request('/api/auth/login', { method: 'POST', body: { email, password } })
  });
})();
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
const IND = [{"n": "Tata Consultancy Services", "k": "tata", "u": "https://www.tcs.com/", "d": "AI and remote sensing for urban planning"}, {"n": "IBM", "k": "ibm", "u": "https://www.ibm.com/in-en", "d": "Air quality monitoring for Uttar Pradesh"}, {"n": "KPMG in India", "k": "kpmg", "u": "https://kpmg.com/in/en/home.html", "d": "Taking AI for air, waste and energy to governments"}, {"n": "Adani Electricity Mumbai", "k": "adani", "u": "https://www.adanielectricity.com/", "d": "Demand forecasting and cable health"}, {"n": "Adani Total Gas", "k": "adani", "u": "https://www.adanigas.com/", "d": "Gas demand forecasting"}, {"n": "EY", "k": "ey", "u": "https://www.ey.com/en_in", "d": "Infrastructure inspection"}, {"n": "A-PAG", "k": "apag", "w": "A-PAG", "u": "https://a-pag.org/", "d": "Construction dust and biomass burning interventions"}, {"n": "Samagra", "k": "samagra", "w": "Samagra", "u": "https://samagragovernance.in/", "d": "Governance transformation with state governments"}, {"n": "eGov Foundation", "k": "egov", "w": "eGov", "u": "https://egov.org.in/", "d": "Digital public goods for urban governance"}];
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
    ${p.demo ? VID(p.demo, PTH[p.slug] || PT_POSTER, 'r169', `${esc(p.name)} demo video`) : ph({kind:'video', desc:`${p.name}: demo walkthrough`, spec:`70–80s, captioned, 1080p 16:9. Footage: ${p.videoFootage||'product in use, from the deployment city'}. Lazy-load, no autoplay with sound.`, cls:'r169'})}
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

  <div class="sec dark"><div class="wrap">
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
/* ================================ NEWS ================================
   Items and images from airawat.org (image file names kept so the dev can swap them in). */
const NEWS = [{"cat": "Media", "date": "2026-09-08", "t": "An AI \"Family Score\" to help governments target welfare", "d": "IIT Kanpur and Airawat built a household score from existing government data; Phase 1 results were shown to the Andhra Pradesh Chief Minister.", "img": null, "src": "The Tribune", "url": "https://www.tribuneindia.com/news/india/iit-kanpurs-ai-solution-could-help-governments-identify-households-needing-welfare-support"}, {"cat": "Media", "date": "2026-08-04", "t": "AI command centre helps Indian cities prepare for floods", "d": "IIT Gandhinagar's flood centre, supported by Airawat and the AI CoE, forecasts urban flooding with physics-guided AI and digital twins.", "img": null, "src": "The Better India", "url": "https://thebetterindia.com/innovation/iit-gandhinagar-arc-centre-ai-urban-flooding-udit-bhatia-indian-cities-monsoon-12227116"}, {"cat": "MoU", "date": "2026-05-22", "t": "Delhi Government partners with Airawat on AI air quality", "d": "A five-year MoU for AI air quality management, with 48 to 72 hour forecasts and a decision support system.", "img": "DTC3", "src": "The Tribune", "url": "https://www.tribuneindia.com/news/delhi/delhi-govt-signs-pact-with-iit-kanpur-for-ai-operated-air-pollution-monitoring-system/"}, {"cat": "MoU", "date": "2026-02-11", "t": "Odisha signs MoU for AI-driven urban governance", "d": "The Housing and Urban Development Department and Airawat will set up an AI Project Management Unit for urban local bodies.", "img": null, "src": "Sambad English", "url": "https://sambadenglish.com/latest-news/odisha-inks-mou-with-iit-kanpur-to-strengthen-ai-driven-governance-11096985/amp"}, {"cat": "MoU", "date": "2026-01-22", "t": "MoU with KPMG in India", "d": "KPMG and Airawat will develop and take to market AI tools for air quality, waste and energy in Indian cities.", "img": "kpmg", "src": "KPMG India", "url": "https://kpmg.com/in/en/media/press-releases/2026/01/kpmg-in-india-and-airawat-research-foundation-sign-mou-to-advance-ai-driven-tools-and-services-for-sustainable-cities.html"}, {"cat": "MoU", "date": "2025-12-09", "t": "Partnership with EPIC India on Delhi vehicle emissions", "d": "EPIC India and Airawat will tackle vehicle emissions and congestion in Delhi with data-driven research and decision support.", "img": "epic", "src": "EPIC India", "url": "https://epic.uchicago.in/epic-india-and-airawat-research-foundation-iit-kanpur-join-forces-to-tackle-delhis-in-use-vehicular-emissions-through-data-driven-solutions/"}, {"cat": "MoU", "date": "2025-10-16", "t": "MoU with IISc Bangalore", "d": "Turning scientific breakthroughs into real-world solutions for cleaner, better cities.", "img": "xVADkQW", "src": "airawat.org", "url": "https://airawat.org/"}, {"cat": "MoU", "date": "2025-09-03", "t": "MoU with Tata Consultancy Services", "d": "Using AI and remote sensing for digital twins, air quality mapping, flood prediction and green space planning.", "img": "ULzVjuk", "src": "TCS", "url": "https://www.tcs.com/who-we-are/newsroom/press-release/tcs-iit-kanpur-partner-ai-powered-urban-planning-sustainable-cities"}, {"cat": "MoU", "date": "2025-09", "t": "Partnership with PCI on industrial air quality", "d": "Strengthening industrial air quality management across Kanpur and the NCR.", "img": "i7tHp3X", "src": "airawat.org", "url": "https://airawat.org/"}, {"cat": "MoU", "date": "2025-07-30", "t": "MoU with NIT Calicut", "d": "Jointly developing AI-driven solutions for sustainable urban development.", "img": "hf3ioFl", "src": "airawat.org", "url": "https://airawat.org/"}, {"cat": "MoU", "date": "2025-07-28", "t": "MoU with IIT Madras", "d": "Collaboration on AI-driven, sustainable urban innovation.", "img": "ILRbG6y", "src": "airawat.org", "url": "https://airawat.org/"}, {"cat": "Media", "date": "2025-07-07", "t": "AI air sensors reveal rural pollution in Uttar Pradesh", "d": "A network of over 1,300 low-cost sensors run by Airawat and IBM finds rural districts polluted at levels close to Delhi.", "img": null, "src": "The Week", "url": "https://www.theweek.in/news/sci-tech/2025/07/07/ai-powered-air-quality-sensors-in-uttar-pradesh-reveal-disturbing-pollution-trend-iit-kanpur-ibm.html"}, {"cat": "MoU", "date": "2025-07-06", "t": "MoU with IIT Delhi", "d": "AI-led innovations for sustainable and resilient cities.", "img": "2vdHFM9", "src": "airawat.org", "url": "https://airawat.org/"}, {"cat": "MoU", "date": "2025-07-02", "t": "MoU with IBM on air quality monitoring", "d": "An AI air quality dashboard for Uttar Pradesh, starting with a Lucknow pilot on low-cost sensors.", "img": "x7wjCWI", "src": "ThePrint", "url": "https://theprint.in/india/iit-kanpurs-airawat-foundation-ibm-ink-mou-to-use-ai-for-ups-air-quality-monitoring/2677521/"}, {"cat": "MoU", "date": "2025-06-25", "t": "Partnership with eGov Foundation", "d": "A four-year partnership on a digital twin framework and machine learning for citizen grievance platforms.", "img": "egov", "src": "eGov Foundation", "url": "https://egov.org.in/news-and-media/ai-for-sustainable-cities-airawat-and-egov-foundation-launch-strategic-partnership-for-urban-governance/"}, {"cat": "MoU", "date": "2025-05-16", "t": "MoU with IIT Gandhinagar", "d": "Harnessing AI for smarter, sustainable and future-ready cities.", "img": "o80cS9R", "src": "airawat.org", "url": "https://airawat.org/"}, {"cat": "MoU", "date": "2025-05-05", "t": "MoU with UPSIDA", "d": "Joint research with the UP State Industrial Development Authority.", "img": "1stzXmm", "src": "airawat.org", "url": "https://airawat.org/"}, {"cat": "MoU", "date": "2025-03-22", "t": "MoU with CPMU", "d": "A strategic partnership agreement signed in New Delhi.", "img": "9cM5w1v", "src": "airawat.org", "url": "https://airawat.org/"}, {"cat": "Milestone", "date": "2024-11-19", "t": "Consortium meeting in New Delhi", "d": "Partner institutions of the AI CoE meet to plan the work ahead.", "img": "xL3G2Mp", "src": "airawat.org", "url": "https://airawat.org/"}, {"cat": "Media", "date": "2024-11-16", "t": "IIT Kanpur's AI CoE sets out to solve urban problems", "d": "A look at the Centre's plans for energy forecasting, air quality and mobility.", "img": null, "src": "Governance Now", "url": "https://www.governancenow.com/news/regular-story/iitks-aidriven-coe-for-sustainable-cities-to-address-existing-problems"}, {"cat": "Milestone", "date": "2024-10-15", "t": "IIT Kanpur chosen to lead the AI CoE for Sustainable Cities", "d": "The Union Education Minister announces three AI Centres of Excellence, with IIT Kanpur leading Sustainable Cities.", "img": "HxB8E0B", "src": "PIB", "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2064990&reg=48&lang=2"}, {"cat": "MoU", "date": null, "t": "DTC and Airawat on Delhi's digital mobility", "d": "Advancing Delhi's digital mobility ecosystem with the Delhi Transport Corporation.", "img": "DTC1", "src": "airawat.org", "url": "https://airawat.org/"}, {"cat": "MoU", "date": null, "t": "AI-driven urban solutions for Madhya Pradesh", "d": "Airawat partners with Madhya Pradesh on AI for its cities.", "img": "DTC2", "src": "airawat.org", "url": "https://airawat.org/"}, {"cat": "MoU", "date": null, "t": "MoU with KratiTech", "d": "An engineering partnership to take solutions from pilot to production.", "img": "onKspCN", "src": "airawat.org", "url": "https://airawat.org/"}, {"cat": "Milestone", "date": null, "t": "New office at Technopark, IIT Kanpur", "d": "Airawat signs for its office in the Technopark Phase-I building.", "img": "bv5SIEG", "src": "airawat.org", "url": "https://airawat.org/"}, {"cat": "Milestone", "date": null, "t": "Meeting with UP's Directorate of Urban Local Bodies", "d": "Exploring how Airawat can work with ULBs across Uttar Pradesh.", "img": "gCcBnIS", "src": "airawat.org", "url": "https://airawat.org/"}];
const NEWS_IMG = {"DTC3": "assets/images/news/dtc3.jpg", "kpmg": "assets/images/news/kpmg.jpg", "epic": "assets/images/news/epic.webp", "xVADkQW": "assets/images/news/xvadkqw.webp", "ULzVjuk": "assets/images/news/ulzvjuk.jpg", "i7tHp3X": "assets/images/news/i7thp3x.jpg", "hf3ioFl": "assets/images/news/hf3iofl.jpg", "ILRbG6y": "assets/images/news/ilrbg6y.jpg", "2vdHFM9": "assets/images/news/2vdhfm9.jpg", "x7wjCWI": "assets/images/news/x7wjcwi.jpg", "egov": "assets/images/news/egov.jpg", "o80cS9R": "assets/images/news/o80cs9r.jpg", "1stzXmm": "assets/images/news/1stzxmm.jpg", "9cM5w1v": "assets/images/news/9cm5w1v.jpg", "xL3G2Mp": "assets/images/news/xl3g2mp.jpg", "HxB8E0B": "assets/images/news/hxb8e0b.jpg", "DTC1": "assets/images/news/dtc1.jpg", "DTC2": "assets/images/news/dtc2.jpg", "onKspCN": "assets/images/news/onkspcn.jpg", "bv5SIEG": "assets/images/news/bv5sieg.jpg", "gCcBnIS": "assets/images/news/gccbnis.jpg"};
function fmtDate(d){ if(!d) return null; const [y,m,dd]=d.split('-'); const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+m-1]; return dd?`${+dd} ${M} ${y}`:`${M} ${y}`; }
const NCAT={MoU:'MoU',Media:'In the media',Milestone:'Milestone'};
$('#newsGrid').innerHTML = NEWS.map((n,i)=>`<article class="ncard" data-cat="${n.cat}" data-i="${i}">
  <a class="nmedia" href="${n.url}" target="_blank" rel="noopener">${ n.img && NEWS_IMG[n.img] ? `<img class="nimg" src="${NEWS_IMG[n.img]}" alt="${esc(n.t)}" loading="lazy" decoding="async">` : `<div class="ntile"><span>${esc(n.src)}</span><small>${NCAT[n.cat]}</small></div>` }</a>
  <div class="nmeta"><span class="ntag ${n.cat}">${NCAT[n.cat]}</span>${n.date?`<span class="ndate">${fmtDate(n.date)}</span>`:''}</div>
  <h3>${esc(n.t)}</h3><p>${esc(n.d)}</p>
  <a class="nsrc" href="${n.url}" target="_blank" rel="noopener">${n.src==='airawat.org'?'View on airawat.org':'Read on '+esc(n.src)} <svg><use href="#i-arrow"/></svg></a></article>`).join('');
let newsAll=false, newsCat='All';
function newsApply(){ let shown=0; const lim=innerWidth<760?2:3; $$('#newsGrid .ncard').forEach(c=>{ const ok=newsCat==='All'||c.dataset.cat===newsCat; const vis=ok&&(newsAll||shown<lim); c.hidden=!vis; if(ok) shown++; });
  const total=$$('#newsGrid .ncard').filter(c=>newsCat==='All'||c.dataset.cat===newsCat).length; $('#newsMore').hidden = newsAll || total<=lim; }
$$('#newsFilters button').forEach(b=>b.addEventListener('click',()=>{ $$('#newsFilters button').forEach(x=>x.setAttribute('aria-pressed',x===b)); newsCat=b.dataset.nf; newsApply(); }));
$('#newsMore').addEventListener('click',()=>{ newsAll=true; newsApply(); });
newsApply();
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
/* ================================ ROUTER ================================ */
const state = {interest:'', idea:'', from:'home'};
const PATHS = {
  home:'/', 'how-we-work':'/how-we-work', platform:'/platform', solutions:'/solutions',
  products:'/products', marketplace:'/marketplace', 'case-studies':'/case-studies',
  blogs:'/blogs', team:'/team', jobs:'/jobs', 'job-apply':'/jobs/apply', tenders:'/tenders', join:'/join', login:'/login'
};
const pathOf = r => {
  if(PATHS[r]) return PATHS[r];
  if(r.startsWith('product-')) return '/products/' + r.slice(8);
  if(r.startsWith('case-')) return '/case-studies/' + r.slice(5);
  if(r.startsWith('blog-')) return '/blogs/' + r.slice(5);
  return '/';
};
const routeFromPath = pathname => {
  const p = String(pathname || '/').replace(/\/+$/, '') || '/';
  for(const k in PATHS){ if(PATHS[k] === p) return k; }
  if(p.startsWith('/products/')) return 'product-' + p.slice(10);
  if(p.startsWith('/case-studies/')) return 'case-' + p.slice(14);
  if(p.startsWith('/blogs/')) return 'blog-' + p.slice(7);
  return 'home';
};
function interestLabel(v){ if(!v) return ''; if(v==='demo') return 'AirawatOS Platform Demo'; if(v==='solutions') return 'City Solutions Bundle'; if(v==='partner') return 'Building on Airawat'; return bySlug[v] ? bySlug[v].name : v; }

/* Navigation supports both clean path URLs (/platform, /products/<slug>) and legacy #hash deep links. */
function readInitialRoute(){
  try{
    const h = (location.hash || '').replace(/^#/, '');
    if(h && $(`.page[data-route="${h}"]`)) return h;
    return routeFromPath(location.pathname);
  }catch(_){ return 'home'; }
}
function swapHeadingTag(el, tag){
  const n = document.createElement(tag);
  for(const a of el.attributes) n.setAttribute(a.name, a.value);
  if(tag === 'h2') n.setAttribute('data-spa-h1', '1'); else n.removeAttribute('data-spa-h1');
  n.innerHTML = el.innerHTML;
  el.replaceWith(n);
}
function syncSingleH1(activePage){
  $$('.page').forEach(pg => {
    if(pg === activePage){
      const demoted = pg.querySelector('h2[data-spa-h1]');
      if(demoted) swapHeadingTag(demoted, 'h1');
    } else {
      const activeH1 = pg.querySelector('h1');
      if(activeH1) swapHeadingTag(activeH1, 'h2');
    }
  });
}
function go(r, push=true){
  if(!$(`.page[data-route="${r}"]`)) r='home';
  if(push && r!==state.cur){
    try{ history.pushState(null, '', pathOf(r)); }
    catch(_){ try{ location.hash=r; }catch(__){} }
  }
  route(r);
}
function route(r){
  if(r===undefined) r = readInitialRoute();
  state.cur = r;
  let page = $(`.page[data-route="${r}"]`);
  if(!page){ r='home'; page=$('.page[data-route="home"]'); }
  $$('.page').forEach(p=>p.classList.toggle('is-active', p===page));
  syncSingleH1(page);
  const fullTitle = (r==='home' ? 'Airawat Research Foundation · National AI CoE for Sustainable Cities' : page.dataset.title + ' · Airawat Research Foundation');
  document.title = fullTitle;
  const cleanUrl = 'https://airawat.org' + pathOf(r);
  const canon = $('link[rel="canonical"]'); if(canon) canon.href = cleanUrl;
  const ogU = $('meta[property="og:url"]'); if(ogU) ogU.content = cleanUrl;
  const ogT = $('meta[property="og:title"]'); if(ogT) ogT.content = fullTitle;
  const twT = $('meta[name="twitter:title"]'); if(twT) twT.content = fullTitle;
  const leadEl = $('.lead', page);
  const pageDesc = r==='home'
    ? "Airawat Research Foundation is India's National AI Centre of Excellence for Sustainable Cities, led by IIT Kanpur. Turning urban AI research into live city products."
    : (leadEl ? leadEl.textContent.trim().replace(/\s+/g,' ').slice(0,160) : '');
  if(pageDesc){
    const md = $('meta[name="description"]'); if(md) md.content = pageDesc;
    const ogD = $('meta[property="og:description"]'); if(ogD) ogD.content = pageDesc;
    const twD = $('meta[name="twitter:description"]'); if(twD) twD.content = pageDesc;
  }
  // active nav
  $$('.nav>a[data-route-link]').forEach(a=>a.classList.toggle('active', a.dataset.routeLink===r));
  $('#techDD').classList.toggle('active', r==='platform'||r==='solutions'||r==='products'||r.startsWith('product-'));
  if(r==='join'){ fillJoin(); } else { state.from = r; }
  closeMenus(); if(window.scrollY>0) window.scrollTo({top:0,behavior:'instant'});
  if(r==='home') requestAnimationFrame(()=>drawEco());
  window.dispatchEvent(new Event('routechange'));
}
window.addEventListener('routechange',()=>{const v=$('#platformVideo');if(v&&!v.paused&&state.cur!=='platform')v.pause();});
function fillJoin(){
  $('#f_interest').value = state.interest; $('#f_source').value = pathOf(state.from);
  const fIdea = $('#f_idea'); if(fIdea) fIdea.value = state.idea || '';
  const ideaBox = $('#jideaBox'), ideaTx = $('#jideaText');
  if(ideaBox && ideaTx){ ideaBox.hidden = !state.idea; ideaTx.textContent = state.idea || ''; }
  $('#dn_i').textContent = state.interest||'(none)'; $('#dn_s').textContent = pathOf(state.from);
  $('#jint').hidden = !state.interest; $('#jintName').textContent = interestLabel(state.interest);
  if(typeof window.__syncJoinProductDropdown === 'function') window.__syncJoinProductDropdown(state.interest);
}
document.addEventListener('click',e=>{
  const a = e.target.closest('a[href^="#"]'); if(!a) return;
  const r = a.getAttribute('href').slice(1);
  if(!r || !$(`.page[data-route="${r}"]`)) return;          // not a page link: leave it alone
  e.preventDefault();
  if(r==='join') state.interest = a.dataset.interest || '';
  go(r);
});
window.addEventListener('popstate',()=>route(routeFromPath(location.pathname)));
window.addEventListener('hashchange',()=>{ const h=(location.hash||'').replace(/^#/,''); if(h && h!==state.cur) route(h); });
/* ================================ MENUS ================================ */
const dd=$('#techDD'), prodItem=$('#prodItem'), resDD=$('#resDD'), burger=$('#burger'), mnav=$('#mnav');
function closeMenus(restoreFocus){
  const wasMenuOpen = document.body.classList.contains('menu-open');
  dd.classList.remove('open'); prodItem.classList.remove('sub-open'); dd.querySelector('button').setAttribute('aria-expanded','false');
  if(resDD){ resDD.classList.remove('open'); resDD.querySelector('button').setAttribute('aria-expanded','false'); }
  document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded','false');
  if(restoreFocus && wasMenuOpen) burger.focus();
}
let ddOpenedAt=0;
function ddSet(o){dd.classList.toggle('open',o);dd.querySelector('button').setAttribute('aria-expanded',String(!!o));if(o)ddOpenedAt=performance.now();else prodItem.classList.remove('sub-open');}
dd.querySelector('button').addEventListener('click',e=>{
  e.stopPropagation();
  const isOpen = dd.classList.contains('open');
  if(isOpen && performance.now() - ddOpenedAt > 250) ddSet(false);
  else ddSet(true);
});
dd.addEventListener('mouseenter',()=>{if(!dd.classList.contains('open'))ddSet(true)});
dd.addEventListener('mouseleave',()=>ddSet(false));
prodItem.addEventListener('mouseenter',()=>prodItem.classList.add('sub-open'));
prodItem.addEventListener('mouseleave',()=>prodItem.classList.remove('sub-open'));
prodItem.addEventListener('focusin',()=>prodItem.classList.add('sub-open'));
document.addEventListener('click',e=>{ if(!dd.contains(e.target)) ddSet(false); });
if(resDD){
  const rbtn=resDD.querySelector('button');
  const rset=o=>{ resDD.classList.toggle('open',o); rbtn.setAttribute('aria-expanded',String(!!o)); };
  rbtn.addEventListener('click',e=>{ e.stopPropagation(); rset(!resDD.classList.contains('open')); });
  resDD.addEventListener('mouseenter',()=>rset(true));
  resDD.addEventListener('mouseleave',()=>rset(false));
  document.addEventListener('click',e=>{ if(!resDD.contains(e.target)) rset(false); });
  const rmark=()=>{ const r=state.cur||(typeof routeFromPath==='function'?routeFromPath(location.pathname):(location.hash||'#home').slice(1)); rset(false); resDD.classList.toggle('active', r==='team'||r==='case-studies'||r.startsWith('case-')||r==='blogs'||r.startsWith('blog-')); };
  window.addEventListener('routechange',rmark); window.addEventListener('hashchange',rmark); rmark();
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') closeMenus(true);
  if(e.key==='Tab' && document.body.classList.contains('menu-open') && mnav){
    const focusables = [burger, ...mnav.querySelectorAll('a[href], button:not([disabled])')];
    if(focusables.length){
      const first = focusables[0], last = focusables[focusables.length - 1];
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  }
});
burger.addEventListener('click',()=>{
  const o=document.body.classList.toggle('menu-open');
  burger.setAttribute('aria-expanded',String(o));
  if(o && mnav){ const firstLink = mnav.querySelector('a[href]'); if(firstLink) firstLink.focus(); }
});
/* ================================ HOURGLASS ================================ */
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
/* ================================ JOIN FORM ================================ */
$('#jintClear')?.addEventListener('click',()=>{state.interest='';fillJoin()});
$('#jideaClear')?.addEventListener('click',()=>{state.idea='';fillJoin()});

(function(){
  const F = $('#jform');
  if(!F) return;
  const nameEl = $('#jname');
  const emailEl = $('#jemail');
  const nameErr = $('#jnameErr');
  const emailErr = $('#jemailErr');
  const formErr = $('#jerr');
  const submitBtn = $('#jSubmitBtn') || F.querySelector('.jf-submit');
  const jokSub = $('#jokSub');
  const jokMailto = $('#jokMailto');
  const jokReset = $('#jokReset');
  let submitting = false;

  function setFieldError(el, errEl, msg){
    const bad = !!msg;
    el.toggleAttribute('aria-invalid', bad);
    el.closest('.jf-f')?.classList.toggle('bad', bad);
    if(errEl) errEl.textContent = msg || '';
    return bad;
  }

  function validateName(){
    const val = nameEl.value.trim();
    if(!val) return setFieldError(nameEl, nameErr, 'Full name is required.');
    if(val.length < 2) return setFieldError(nameEl, nameErr, 'Full name must be at least 2 characters.');
    if(!/^[a-zA-Z\u00C0-\u024F\s.'-]+$/.test(val)) return setFieldError(nameEl, nameErr, 'Please enter a valid full name using letters only.');
    return setFieldError(nameEl, nameErr, '');
  }

  function validateEmail(){
    const val = emailEl.value.trim();
    if(!val) return setFieldError(emailEl, emailErr, 'Email address is required.');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) return setFieldError(emailEl, emailErr, 'Please enter a valid email address.');
    return setFieldError(emailEl, emailErr, '');
  }

  function buildMailto(data){
    const subj = 'Airawat Inquiry' + (data.interest ? ' — ' + interestLabel(data.interest) : '');
    const lines = [
      'Name: ' + (data.name || '(not provided)'),
      'Email: ' + data.email,
      data.interest ? 'Interest: ' + interestLabel(data.interest) : '',
      data.idea ? '\n' + data.idea : '',
      data.source_page ? '\nSource page: ' + data.source_page : ''
    ].filter(Boolean);
    return 'mailto:office@airawat.org?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines.join('\n'));
  }

  nameEl.addEventListener('blur', validateName);
  emailEl.addEventListener('blur', validateEmail);
  nameEl.addEventListener('input', ()=>{ setFieldError(nameEl, nameErr, ''); formErr.textContent = ''; });
  emailEl.addEventListener('input', ()=>{ setFieldError(emailEl, emailErr, ''); formErr.textContent = ''; });

  /* Solution / Product selector dropdown (.jf-dd) */
  const prodDD = $('#jprodDD');
  const prodBtn = $('#jprodBtn');
  const prodMenu = $('#jprodMenu');
  const prodVal = $('#jprodVal');
  const DEFAULT_PROD_LABEL = 'Select a solution or product (optional)';

  function closeProdDD(){
    if(!prodDD || !prodBtn || !prodMenu) return;
    prodDD.classList.remove('open');
    prodBtn.setAttribute('aria-expanded', 'false');
    prodMenu.hidden = true;
  }

  function syncProdDD(val){
    if(!prodDD || !prodBtn || !prodMenu || !prodVal) return;
    const v = String(val || '').trim();
    const opts = [...prodMenu.querySelectorAll('li[role="option"]')];
    const match = opts.find(o => o.dataset.v === v);
    opts.forEach(o => o.setAttribute('aria-selected', String(o === match)));
    if(match){
      prodVal.textContent = match.textContent.trim();
      prodBtn.classList.remove('is-placeholder');
    } else if(v){
      prodVal.textContent = typeof interestLabel === 'function' ? interestLabel(v) : v;
      prodBtn.classList.remove('is-placeholder');
    } else {
      prodVal.textContent = DEFAULT_PROD_LABEL;
      prodBtn.classList.add('is-placeholder');
    }
  }
  window.__syncJoinProductDropdown = syncProdDD;

  if(prodDD && prodBtn && prodMenu){
    prodBtn.addEventListener('click', ev => {
      ev.stopPropagation();
      const willOpen = !prodDD.classList.contains('open');
      prodDD.classList.toggle('open', willOpen);
      prodBtn.setAttribute('aria-expanded', String(willOpen));
      prodMenu.hidden = !willOpen;
    });
    prodMenu.addEventListener('click', ev => {
      const li = ev.target.closest('li[role="option"]');
      if(!li) return;
      const v = li.dataset.v || '';
      state.interest = v;
      $('#f_interest').value = v;
      syncProdDD(v);
      if(typeof fillJoin === 'function') fillJoin();
      closeProdDD();
      prodBtn.focus();
    });
    document.addEventListener('click', ev => { if(!prodDD.contains(ev.target)) closeProdDD(); });
    document.addEventListener('keydown', ev => { if(ev.key === 'Escape') closeProdDD(); });
    syncProdDD(state.interest);
  }

  jokReset?.addEventListener('click', ()=>{
    $('#jok').hidden = true;
    $('#jfields').hidden = false;
    F.reset();
    state.interest = '';
    state.idea = '';
    fillJoin();
    nameEl.focus();
  });

  F.addEventListener('submit', async e => {
    e.preventDefault();
    if(submitting) return;
    const badName = validateName();
    const badEmail = validateEmail();
    if(badName || badEmail){
      formErr.textContent = 'Please fix the highlighted fields above.';
      (badName ? nameEl : emailEl).focus();
      return;
    }
    submitting = true;
    formErr.textContent = '';
    const origLabel = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    $('#f_ts').value = new Date().toISOString();
    const data = Object.fromEntries(new FormData(F).entries());
    const firstName = nameEl.value.trim().split(/\s+/)[0];
    const mailtoHref = buildMailto(data);

    try {
      const apiRes = window.AirawatAPI
        ? await window.AirawatAPI.submitContact(data)
        : await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
          }).then(async r => ({ ok: r.ok, status: r.status, data: await r.json().catch(() => ({})) }));

      if(apiRes.status >= 200 && apiRes.status < 300){
        const res = apiRes.data || {};
        $('#jfields').hidden = true;
        $('#jok').hidden = false;
        if(res && res.delivered){
          $('#jok h2').textContent = firstName ? `Thank you, ${firstName}. Your message has been sent.` : 'Thank you. Your message has been sent.';
          if(jokSub) jokSub.textContent = 'Our team at office@airawat.org will get back to you within five working days.';
          if(jokMailto) jokMailto.hidden = true;
        } else {
          $('#jok h2').textContent = firstName ? `Almost done, ${firstName} — send via your email app.` : 'Almost done — send via your email app.';
          if(jokSub) jokSub.textContent = 'Your details are ready. Click below to send directly to office@airawat.org so nothing is lost.';
          if(jokMailto){ jokMailto.href = mailtoHref; jokMailto.hidden = false; }
          window.location.href = mailtoHref;
        }
      } else if(apiRes.status === 404 || apiRes.status === 405){
        $('#jfields').hidden = true;
        $('#jok').hidden = false;
        $('#jok h2').textContent = firstName ? `Almost done, ${firstName} — send via your email app.` : 'Almost done — send via your email app.';
        if(jokSub) jokSub.textContent = 'Your details are ready. Click below to send directly to office@airawat.org so nothing is lost.';
        if(jokMailto){ jokMailto.href = mailtoHref; jokMailto.hidden = false; }
        window.location.href = mailtoHref;
      } else {
        formErr.textContent = apiRes.error || 'Could not send your message right now. Please try again or email office@airawat.org directly.';
      }
    } catch(_){
      formErr.textContent = 'Network issue — your details are still here. Please retry or email office@airawat.org directly.';
    } finally {
      submitting = false;
      submitBtn.disabled = false;
      submitBtn.innerHTML = origLabel;
    }
  });
})();
/* ================================ COPY ================================ */
(function(){
  let live = document.getElementById('copyLiveStatus');
  if(!live){
    live = document.createElement('span');
    live.id = 'copyLiveStatus';
    live.setAttribute('aria-live', 'polite');
    live.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';
    document.body.appendChild(live);
  }
  $$('[data-copy]').forEach(b=>b.addEventListener('click',()=>{
    const target = $('#'+b.dataset.copy);
    if(!target) return;
    const t = target.textContent.trim();
    const done=()=>{ b.textContent='copied'; live.textContent='Copied '+t+' to clipboard.'; setTimeout(()=>{b.textContent='copy';},1400); };
    const fallback=()=>{
      const r=document.createRange(); r.selectNodeContents(target);
      const s=getSelection(); s.removeAllRanges(); s.addRange(r);
      b.textContent='press Ctrl+C';
      live.textContent='Selected '+t+'. Press Control C to copy.';
      setTimeout(()=>{b.textContent='copy';},2400);
    };
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done).catch(fallback);
    else fallback();
  }));
})();
/* ================================ ASSET DOCK ================================ */
function buildDock(){
  if(!$('#dockList') || !$('#dockN')) return;
  const seen=new Set(), groups={};
  $$('.ph').forEach(el=>{
    if(el.closest('.f-logos')||el.closest('[data-logos]')) return; // logos listed once via Team page
    const page=el.closest('.page'); const r=page?page.dataset.route:'home'; const title=page?page.dataset.title:'Site-wide';
    const key=r+'|'+el.dataset.desc; if(seen.has(key)) return; seen.add(key);
    (groups[title]=groups[title]||[]).push({el,r,kind:el.dataset.ph,desc:el.dataset.desc});
  });
  let n=0, html='';
  for(const g in groups){ html+=`<div class="grp">${esc(g)}</div>`; groups[g].forEach((it,i)=>{n++; html+=`<button class="it" type="button" data-r="${it.r}" data-i="${n}"><i class="${it.kind==='video'?'v':''}">${it.kind}</i><span>${esc(it.desc)}</span></button>`; it.el.dataset.dock=n;}); }
  $('#dockList').innerHTML=html; $('#dockN').textContent=n;
}
/* ================= MEDIA SLOTS: filled from the 2026 profile and product thumbnails ================= */
const ECO_MAP = "<div class=\"em bp-panel\" role=\"img\" aria-label=\"The Airawat ecosystem: who supplies research and products, which problems cities bring, and where Airawat sits in the network and in a deployment\">\n  <div class=\"em-band\"><span class=\"em-k\">In the ecosystem</span><span class=\"em-k r\">Supply \u00b7 Airawat \u00b7 Demand</span></div>\n  <div class=\"em-grid\">\n    <div class=\"em-col\"><h5>Who builds</h5><div class=\"em-n sup\"><b>Research institutions</b><span>Validated models and methods</span><small>IIT Kanpur, IISc, IIT Gandhinagar, IIT Hyderabad, IIT Delhi, NIT Calicut, IIT Madras, IIIT Delhi</small></div><div class=\"em-n sup\"><b>Startups and spin-outs</b><span>Apps, engines and AI agents</span><small>AIResQ, Avartan Labs, Chartr, Nireekshan.AI, KratiTech</small></div><div class=\"em-n sup\"><b>Industry and integrators</b><span>Delivery at state scale</span><small>TCS, IBM, KPMG, EY, PCI</small></div><div class=\"em-n sup\"><b>Data and infrastructure</b><span>Satellite, sensors, cameras, cloud</span><small>Utilities, telecom, data providers</small></div></div>\n    <div class=\"em-arrow\" aria-hidden=\"true\"><span>Publish</span></div>\n    <div class=\"em-core\"><div class=\"em-ch\"><span>Airawat</span><small>The trusted middle</small></div><div class=\"em-r\"><b>Shared language</b><span>One way to describe places, assets and actions, so nothing is rebuilt per city</span></div><div class=\"em-r\"><b>Certified marketplace</b><span>Research and products reviewed and versioned before a city installs them</span></div><div class=\"em-r\"><b>Governance and trust</b><span>Decisions explained, audited and written back to the record</span></div>\n      <div class=\"em-off\"><h6>Building blocks, take what you need</h6><div class=\"em-os\"><span class=\"em-o\"><b>Products</b><small>Ten ready to deploy</small></span><span class=\"em-o\"><b>Backend models</b><small>Validated on city data</small></span><span class=\"em-o\"><b>Engines</b><small>Forecasting, detection, matching</small></span><span class=\"em-o\"><b>Connectors</b><small>Satellite, sensors, city systems</small></span><span class=\"em-o\"><b>AI agents</b><small>Goals to tasks to outcomes</small></span><span class=\"em-o\"><b>Data standards</b><small>One common schema</small></span></div></div>\n      <p class=\"em-cn\">Not another vendor. Airawat offers products, backend models, engines and connectors as options, not a package, so new solutions can be assembled from proven parts and reach the remotest town as easily as a metro.</p></div>\n    <div class=\"em-arrow r\" aria-hidden=\"true\"><span>Install</span></div>\n    <div class=\"em-col\"><h5>Who needs it, and the problem they bring</h5><div class=\"em-n dem\"><b>Urban local bodies</b><span>Grievances closed without proof, revenue left uncollected</span></div><div class=\"em-n dem\"><b>State departments</b><span>Spend tracked by hand, schemes reviewed from spreadsheets</span></div><div class=\"em-n dem\"><b>Parastatals and utilities</b><span>Assets fail before anyone sees them coming</span></div><div class=\"em-n dem\"><b>Environment and disaster agencies</b><span>Pollution and floods handled after the fact</span></div></div>\n  </div>\n  <div class=\"em-band b2\"><span class=\"em-k\">In a deployment</span><span class=\"em-legend\"><i class=\"city\"></i>City leads<i class=\"airawat\"></i>Airawat leads<i class=\"partner\"></i>Partners lead</span></div>\n  <ol class=\"em-steps\"><li class=\"w-city\"><span class=\"em-i\">01</span><b>Discover</b><p>City names the problem; Airawat scopes it with the officer who will use the result</p><em>City leads</em></li><li class=\"w-airawat\"><span class=\"em-i\">02</span><b>Pilot</b><p>Airawat and the research team test the model on the city&#x27;s own data</p><em>Airawat leads</em></li><li class=\"w-airawat\"><span class=\"em-i\">03</span><b>Certify</b><p>The solution is reviewed, versioned and published to the marketplace</p><em>Airawat leads</em></li><li class=\"w-partner\"><span class=\"em-i\">04</span><b>Scale</b><p>Integrators deploy across ULBs and states; Airawat stays the steward of the standard</p><em>Partners lead</em></li><li class=\"w-either\"><span class=\"em-i\">05</span><b>Operate</b><p>The city runs it, or a partner runs it for the city; outcomes flow back as evidence for the next city</p><em>City or partner leads</em></li></ol>\n  <div class=\"em-cap\">SYS-ECO-02 \u00b7 Ecosystem and deployment roles \u00b7 Schematic \u00b7 2026</div>\n</div>";
const ASSET = {"bi": "assets/images/products/thumbs/beneficiary-intelligence.jpg", "pgr": "assets/images/products/thumbs/grievance-redressal.jpg", "pt": "assets/images/products/thumbs/property-tax.jpg", "vms": "assets/images/products/thumbs/video-management.jpg", "exp": "assets/images/products/thumbs/expenditure-management.jpg", "aq": "assets/images/products/thumbs/air-quality.jpg", "flood": "assets/images/products/thumbs/flood.jpg", "energy": "assets/images/products/thumbs/energy-analytics.jpg", "vidyut": "assets/images/products/thumbs/vidyut-ai.jpg", "sii": "assets/images/products/thumbs/infrastructure-inspection.jpg", "waste": "assets/images/products/thumbs/waste-management.jpg", "djb": "assets/images/home/case-cards/grievance-intelligence-delhi-jal-board.jpg", "odisha": "assets/images/media/odisha.jpg", "dashcam": "assets/images/media/dashcam.jpg", "mkt": "assets/images/media/mkt.jpg", "lodge": "assets/images/media/lodge.jpg", "survey": "assets/images/media/survey.jpg"};
const HEAD = {"Prof. Udit Bhatia": "assets/images/people/researchers/prof-udit-bhatia.jpg", "Prof. Pravesh Biyani": "assets/images/people/researchers/prof-pravesh-biyani.jpg", "Prof. Piyush Rai": "assets/images/people/researchers/prof-piyush-rai.jpg", "Prof. Nitin Saxena": "assets/images/people/researchers/prof-nitin-saxena.jpg", "Prof. Sayak Ray Chowdhury": "assets/images/people/researchers/prof-sayak-ray-chowdhury.jpg", "Prof. Pallavi Bharadwaj": "assets/images/people/researchers/prof-pallavi-bharadwaj.jpg", "Dr. Prateek Negi": "assets/images/people/researchers/dr-prateek-negi.jpg", "Dr. Robin Davis P": "assets/images/people/researchers/dr-robin-davis-p.webp", "Prof. Srijith P.K.": "assets/images/people/researchers/prof-srijith-p-k.jpg", "Dr. Madhuvanti Kale": "assets/images/people/researchers/dr-madhuvanti-kale.jpg", "Prof. S.N. Tripathi": "assets/images/people/researchers/prof-sachchida-nand-tripathi.jpg"};
function phAsset(kind, d){
  if(kind==='photo') return HEAD[d] ? {src:HEAD[d]} : {mono:d};
  if(kind==='video'){
    if(/Marketplace/.test(d)) return {html:ECO_MAP};
    const k = /Air Quality|Air Intelligence/.test(d)?'aq':/Flood/.test(d)?'flood':/VidyutAI|Microgrid/.test(d)?'vidyut':/Energy/.test(d)?'energy':/Grievance/.test(d)?'pgr':
      /Property/.test(d)?'pt':/Expenditure|Expense|Revenue/.test(d)?'exp':/Infrastructure/.test(d)?'sii':/Waste/.test(d)?'waste':/Video/.test(d)?'vms':null;
    return k ? {src:ASSET[k], video:1, tag:'Demo walkthrough on request'} : null;
  }
  if(kind==='image'){
    if(/Jal Board|WhatsApp/.test(d)) return {src:ASSET.djb, alt:'Delhi Jal Board 1916 WhatsApp assistant'};
    if(/Odisha/.test(d)) return {src:ASSET.odisha, fit:1, alt:'Odisha scheme-wise financial progress dashboard'};
    if(/field officer|complaint/.test(d)) return {src:ASSET.lodge, alt:'Grievance closed with photo evidence'};
    if(/Mohali|surveyor/.test(d)) return {src:ASSET.survey, fit:1, alt:'Property verification field app'};
    if(/dashcam|vehicle/.test(d)) return {src:ASSET.dashcam, alt:'Detection on a Kanpur city camera feed'};
  }
  return null;
}
function fillPH(){
  $$('.ph').forEach(el=>{
    const kind=el.dataset.ph, d=el.dataset.desc||'', a=phAsset(kind,d); if(!a) return;
    if(kind==='photo'){
      el.outerHTML = a.src ? `<img class="pphoto" src="${a.src}" alt="${esc(d)}" loading="lazy">`
        : `<div class="pphoto mono" role="img" aria-label="${esc(d)}">${esc(d.replace(/^(Prof|Dr)\.\s*/,'').split(/\s+/).filter(w=>/^[A-Z]/.test(w)).map(w=>w[0]).filter((c,i,a)=>i===0||i===a.length-1).join(''))}</div>`;
      return;
    }
    const keep=[...el.classList].filter(c=>!['ph','video','dark-ph','has-poster','flash'].includes(c)).join(' ');
    if(a.html){ el.outerHTML = a.html; return; }
    el.outerHTML = `<figure class="phf ${kind} ${a.fit?'fit':''} ${keep}"><img src="${a.src}" alt="${esc(a.alt||d)}" loading="lazy">${a.video?`<span class="phf-tag">${a.tag}</span>`:''}</figure>`;
  });
}
fillPH();

buildDock();
/* ================= PRODUCT PAGES: detail from the AirOS portfolio roadmap ================= */
(function(){ const PX={"grievance-redressal": "<div class=\"px\" data-t=\"pgr\">\n  <div class=\"sec px-a\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">How it works</span><h2 class=\"h-md\">What it does for you, in plain terms.</h2></div>\n    <div class=\"hw\"><div class=\"hw-top\"><div class=\"hw-offer\"><span class=\"eyebrow\">The main offering</span><p>One place where every citizen complaint is received, sent to the right officer, tracked against a deadline and closed only with proof.</p></div>\n      <div class=\"hw-who\"><span class=\"eyebrow\">Who it is for</span><p>Municipal corporations, ULBs and Smart City command centres, and the state departments that oversee them.</p></div></div>\n      <div class=\"hw-use\"><span class=\"eyebrow\">How it is used</span><ol><li><span>1</span><b>A citizen reports</b><small>on WhatsApp, the app, a call or in person; a camera can raise it too</small></li><li><span>2</span><b>The system sorts it</b><small>duplicates merge, the category and urgency are set, the right officer is assigned</small></li><li><span>3</span><b>The officer fixes it</b><small>and closes it from the field with a geotagged photo</small></li><li><span>4</span><b>Leadership sees it</b><small>closure rates, late cases and hotspots, ward by ward</small></li></ol></div>\n      <div class=\"hw-helps\"><span class=\"eyebrow\">What it helps with</span><ul><li>Fewer lost or duplicated complaints</li><li>Closures that are actually resolved</li><li>Problems fixed before they recur</li><li>A record that survives officer transfers</li></ul></div></div>\n    <div class=\"px-intro\" style=\"margin-top:clamp(40px,5vw,64px)\"><span class=\"eyebrow\">What it will be</span><p class=\"lead\">Turns a city&#x27;s scattered complaints across WhatsApp, calls, social media and field reports into one tracked lifecycle, and uses evidence to confirm a complaint was actually resolved, not just closed. The record holds the history, so it survives the officer-transfer cycle.</p></div>\n    <ol class=\"px-flow\"><li><span>01</span><b>Intake</b><small>every channel, one queue</small></li><li><span>02</span><b>De-duplicate</b><small>many reports, one issue</small></li><li><span>03</span><b>Decide and route</b><small>prioritise, assign, time</small></li><li><span>04</span><b>Verify closure</b><small>proof, not just &quot;closed&quot;</small></li></ol>\n    <div class=\"sec-head\" style=\"margin-top:clamp(40px,5vw,64px)\"><span class=\"eyebrow\">Solution modules</span><h2 class=\"h-md\">5 tiers, composed per deployment.</h2><p class=\"lead\" style=\"max-width:64ch\">Take one tier or all of them. Each tier works on its own and every tier shares the same foundation, so modules can be added later without a rebuild.</p></div>\n    <div class=\"tm\"><div class=\"tm-t\" style=\"--i:0\"><div class=\"tm-h\"><span>Tier 1</span><b>Foundation</b></div><div class=\"tm-c\"><div><b>Provenance-stamped record</b><small>every event, traceable</small></div><div><b>Geo-reference IDs</b><small>tied to ward and location</small></div><div><b>Spatio-temporal tagging</b><small>where and when, always</small></div><div><b>Role-based views</b><small>officer to oversight</small></div></div></div><div class=\"tm-t\" style=\"--i:1\"><div class=\"tm-h\"><span>Tier 2</span><b>Data Pro</b></div><div class=\"tm-c\"><div><b>Multi-channel intake</b><small>WhatsApp, voice, social, web</small></div><div><b>De-duplication</b><small>many reports, one issue</small></div><div><b>Classification</b><small>routed to the right category</small></div><div><b>Sentiment and urgency</b><small>what needs attention first</small></div></div></div><div class=\"tm-t\" style=\"--i:2\"><div class=\"tm-h\"><span>Tier 3</span><b>Decision Pro</b></div><div class=\"tm-c\"><div><b>Hotspot detection</b><small>where problems cluster</small></div><div><b>Volume forecasting</b><small>surges before they arrive</small></div><div><b>Prioritisation</b><small>fixed block, fair ranking</small></div></div></div><div class=\"tm-t\" style=\"--i:3\"><div class=\"tm-h\"><span>Tier 4</span><b>Workstream Manager</b></div><div class=\"tm-c\"><div><b>Routing and assignment</b><small>backfilled where the base system lacks it</small></div><div><b>SLA timers</b><small>a clock on every step</small></div><div><b>Escalation</b><small>when a deadline slips</small></div></div></div><div class=\"tm-t\" style=\"--i:4\"><div class=\"tm-h\"><span>Tier 5</span><b>Performance Pro</b></div><div class=\"tm-c\"><div><b>Closure-quality scoring</b><small>was it really resolved?</small></div><div><b>Officer and ward dashboards</b><small>performance, visible</small></div><div><b>Oversight view</b><small>state and department line of sight</small></div></div></div></div>\n  </div></div>\n  <div class=\"sec white px-f\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">Features</span><h2 class=\"h-md\">What it does, feature by feature.</h2><p class=\"px-count\"><b>2</b> live \u00b7 <b>3</b> in progress</p></div>\n    <div class=\"fx-grid\"><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"12\" y=\"18.0\" width=\"84\" height=\"20\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><text x=\"18\" y=\"31.0\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">WhatsApp</text><path d=\"M96 28 C150 28 150 92 196 92\" fill=\"none\" stroke=\"#9BB3CC\" stroke-width=\"1.4\" class=\"vx-flow\"/><rect x=\"12\" y=\"48.0\" width=\"84\" height=\"20\" fill=\"#1C2A38\" stroke=\"#C99AA2\" stroke-width=\"1\" class=\"\"/><text x=\"18\" y=\"61.0\" fill=\"#C99AA2\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Citizen app</text><path d=\"M96 58 C150 58 150 92 196 92\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.4\" class=\"vx-flow\"/><rect x=\"12\" y=\"78.0\" width=\"84\" height=\"20\" fill=\"#1C2A38\" stroke=\"#C99AA2\" stroke-width=\"1\" class=\"\"/><text x=\"18\" y=\"91.0\" fill=\"#C99AA2\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Call centre</text><path d=\"M96 88 C150 88 150 92 196 92\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.4\" class=\"vx-flow\"/><rect x=\"12\" y=\"108.0\" width=\"84\" height=\"20\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><text x=\"18\" y=\"121.0\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Walk-in</text><path d=\"M96 118 C150 118 150 92 196 92\" fill=\"none\" stroke=\"#9BB3CC\" stroke-width=\"1.4\" class=\"vx-flow\"/><rect x=\"12\" y=\"138.0\" width=\"84\" height=\"20\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><text x=\"18\" y=\"151.0\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Field report</text><path d=\"M96 148 C150 148 150 92 196 92\" fill=\"none\" stroke=\"#9BB3CC\" stroke-width=\"1.4\" class=\"vx-flow\"/><rect x=\"196\" y=\"70\" width=\"112\" height=\"44\" fill=\"#9BB3CC\" stroke=\"#F5F3EC\" stroke-width=\"1\" class=\"\"/><text x=\"252\" y=\"89\" fill=\"#111\" font-size=\"10\" text-anchor=\"middle\" class=\"vx-t\">ONE TICKET</text><text x=\"252\" y=\"103\" fill=\"#111\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">duplicates merged</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 01 of 05</span><em class=\"live\">Live</em></div><h3>Cross-channel intake and dedup</h3><p>Every complaint from WhatsApp, the citizen app, the call centre, walk-ins and field reports lands in one inbox instead of five. Likely duplicates (same place, same category, same reporter within 24 hours) merge into one ticket with one closure workflow.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><line x1=\"20\" y1=\"150\" x2=\"300\" y2=\"150\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><path d=\"M148 110 L148 94 L172 76 L196 60 L220 54 L244 42 L268 36 L292 32 L292 64 L268 68 L244 74 L220 86 L196 92 L172 108 L148 126 Z\" fill=\"#C99AA2\" fill-opacity=\".18\"/><polyline points=\"20,110 36,104 52,112 68,100 84,106 100,98 116,114 132,102 148,110\" fill=\"none\" stroke=\"#9BB3CC\" stroke-width=\"1.6\"/><polyline points=\"148,110 172,92 196,76 220,70 244,58 268,52 292,48\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.8\" stroke-dasharray=\"4 4\" class=\"vx-flow\"/><line x1=\"148\" y1=\"24\" x2=\"148\" y2=\"150\" stroke=\"#F5F3EC\" stroke-dasharray=\"2 3\"/><text x=\"152\" y=\"30\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">TODAY</text><text x=\"230\" y=\"30\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">7\u201314 DAYS OUT</text><text x=\"20\" y=\"166\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">WARD 12 \u00b7 COMPLAINT VOLUME</text><circle cx=\"292\" cy=\"48\" r=\"4\" fill=\"#C99AA2\" class=\"vx-pulse\"/></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 02 of 05</span><em class=\"live\">Live</em></div><h3>Complaint volume forecasting</h3><p>A model trained on twelve months of complaints predicts where volumes will surge 7 to 14 days out, down to the ward, and maps the sites that keep generating complaints, so crews are scheduled before the next one.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"12\" y=\"18.0\" width=\"84\" height=\"20\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><text x=\"18\" y=\"31.0\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">X / Twitter</text><path d=\"M96 28 C150 28 150 92 196 92\" fill=\"none\" stroke=\"#9BB3CC\" stroke-width=\"1.4\" class=\"vx-flow\"/><rect x=\"12\" y=\"55.5\" width=\"84\" height=\"20\" fill=\"#1C2A38\" stroke=\"#C99AA2\" stroke-width=\"1\" class=\"\"/><text x=\"18\" y=\"68.5\" fill=\"#C99AA2\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Facebook</text><path d=\"M96 66 C150 66 150 92 196 92\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.4\" class=\"vx-flow\"/><rect x=\"12\" y=\"93.0\" width=\"84\" height=\"20\" fill=\"#1C2A38\" stroke=\"#C99AA2\" stroke-width=\"1\" class=\"\"/><text x=\"18\" y=\"106.0\" fill=\"#C99AA2\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Instagram</text><path d=\"M96 103 C150 103 150 92 196 92\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.4\" class=\"vx-flow\"/><rect x=\"12\" y=\"130.5\" width=\"84\" height=\"20\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><text x=\"18\" y=\"143.5\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Phone \u00b7 app</text><path d=\"M96 140 C150 140 150 92 196 92\" fill=\"none\" stroke=\"#9BB3CC\" stroke-width=\"1.4\" class=\"vx-flow\"/><rect x=\"196\" y=\"70\" width=\"112\" height=\"44\" fill=\"#9BB3CC\" stroke=\"#F5F3EC\" stroke-width=\"1\" class=\"\"/><text x=\"252\" y=\"89\" fill=\"#111\" font-size=\"10\" text-anchor=\"middle\" class=\"vx-t\">SAME QUEUE</text><text x=\"252\" y=\"103\" fill=\"#111\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">tagged and routed</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 03 of 05</span><em class=\"wip\">In progress</em></div><h3>Social media integration</h3><p>Complaints raised on X, Facebook and Instagram are pulled into the same queue as phone and app intake, tagged and routed the same way, so nothing posted publicly is missed.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"14\" y=\"22\" width=\"120\" height=\"96\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><polyline points=\"14,104 48,70 72,92 96,62 134,100\" fill=\"none\" stroke=\"#B9C4B3\" stroke-width=\"1.4\"/><circle cx=\"108\" cy=\"44\" r=\"8\" fill=\"#C9A273\" fill-opacity=\".7\"/><text x=\"14\" y=\"136\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">FIELD OFFICER EVIDENCE</text><rect x=\"150\" y=\"30\" width=\"156\" height=\"22\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><text x=\"158\" y=\"44\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Geotagged photo</text><path d=\"M286 41 l5 5 l9 -10\" fill=\"none\" stroke=\"#B9C4B3\" stroke-width=\"2\" class=\"vx-tick\" style=\"--d:0.0s\"/><rect x=\"150\" y=\"60\" width=\"156\" height=\"22\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><text x=\"158\" y=\"74\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Location matches</text><path d=\"M286 71 l5 5 l9 -10\" fill=\"none\" stroke=\"#B9C4B3\" stroke-width=\"2\" class=\"vx-tick\" style=\"--d:0.3s\"/><rect x=\"150\" y=\"90\" width=\"156\" height=\"22\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><text x=\"158\" y=\"104\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Timestamp valid</text><path d=\"M286 101 l5 5 l9 -10\" fill=\"none\" stroke=\"#B9C4B3\" stroke-width=\"2\" class=\"vx-tick\" style=\"--d:0.6s\"/><g class=\"vx-stamp\"><rect x=\"186\" y=\"128\" width=\"120\" height=\"26\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.5\"/><text x=\"246\" y=\"145\" fill=\"#C99AA2\" font-size=\"9\" text-anchor=\"middle\" class=\"vx-t\">RESOLVED, VERIFIED</text></g></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 04 of 05</span><em class=\"wip\">In progress</em></div><h3>Closure-quality scoring</h3><p>Before a ticket can close, the officer&#x27;s evidence (geotagged photo, location match, timestamp) is checked against what the complaint asked for. Closures that fall short are sent back.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><path d=\"M14 64 h46 v30 h-46z M60 72 l18 -8 v34 l-18 -8z\" fill=\"#1C2A38\" stroke=\"#9BB3CC\"/><text x=\"14\" y=\"112\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">CAMERA 041</text><path d=\"M80 80 H118\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.4\" class=\"vx-flow\"/><rect x=\"118\" y=\"58\" width=\"84\" height=\"44\" fill=\"#1C2A38\" stroke=\"#C99AA2\" stroke-width=\"1\" class=\"\"/><text x=\"126\" y=\"76\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Garbage pile</text><text x=\"126\" y=\"90\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">Ward 12 \u00b7 94%</text><path d=\"M202 80 H236\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.4\" class=\"vx-flow\"/><rect x=\"236\" y=\"50\" width=\"72\" height=\"60\" fill=\"#9BB3CC\" stroke=\"#F5F3EC\" stroke-width=\"1\" class=\"\"/><text x=\"272\" y=\"72\" fill=\"#111\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">GRIEVANCE</text><text x=\"272\" y=\"86\" fill=\"#111\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">auto-lodged</text><text x=\"272\" y=\"100\" fill=\"#111\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">officer assigned</text><text x=\"14\" y=\"150\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">NO ONE TYPES A WORD</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 05 of 05</span><em class=\"wip\">In progress</em></div><h3>CCTV integration bridge</h3><p>When a camera detects garbage, waterlogging or a stray-animal cluster, a grievance is lodged straight into the queue, tagged to the right ward and category and assigned to the responsible officer.</p></div></article></div>\n  </div></div>\n  <div class=\"sec px-i\"><div class=\"wrap\"><div class=\"ix\"><div class=\"ix-h\"><span class=\"eyebrow\">Impact</span><b class=\"ix-big\">3.5 days faster</b><p>for AI-redressed complaints, Kanpur, 17 Sep to 17 Oct 2025 (1,240 grievances)</p></div><div class=\"ix-body\"><div class=\"ix-bar\"><span>AI-redressed \u00b7 26.5% of volume, n = 329</span><div><i style=\"--w:74.8%\" class=\"on\"></i><b>10.5 days</b></div></div><div class=\"ix-bar\"><span>Without AI \u00b7 73.5% of volume</span><div><i style=\"--w:100.0%\" class=\"\"></i><b>14.04 days</b></div></div><p class=\"ix-note\">The gap holds even though AI handled about a quarter of the volume: the lift comes from verified, evidence-backed closure, not an easier caseload.</p></div></div></div></div>\n  <div class=\"sec white\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">Who it serves</span><h2 class=\"h-md\">Built for the people who use it every day.</h2></div>\n    <div class=\"ux-grid\"><div class=\"ux\"><b>Field officers</b><span>Municipal workers and field staff assigned to wards</span><p>A live queue with ward assignment, and a closure checklist that needs photo and GPS evidence</p><em>Daily, on the mobile app</em></div><div class=\"ux\"><b>Complaint processors</b><span>Call-centre agents and social media monitors</span><p>One multi-channel inbox, a structured intake form and automatic duplicate alerts</p><em>Through every shift</em></div><div class=\"ux\"><b>Ward and ICCC supervisors</b><span>Officers running one or two wards day to day</span><p>Trend lines, short-term forecasts, staff load and SLA breach alerts for the next 48 hours</p><em>2 to 3 times a shift</em></div><div class=\"ux\"><b>City leadership</b><span>Collector, Commissioner and senior municipal leaders</span><p>A city-wide view of hotspots, closure rates and forecasts to steer policy and resourcing</p><em>Weekly review</em></div></div>\n    <div class=\"io\">\n      <div class=\"io-c\"><span class=\"eyebrow\">Reads from</span><div class=\"io-chips\"><i>WhatsApp</i><i>Voice / IVR</i><i>Social media</i><i>News</i><i>Web portal</i><i>Field app</i><i>Image evidence</i><i>CCTV detections</i></div></div>\n      <div class=\"io-core\"><span>AirawatOS</span><b>{NAME}</b></div>\n      <div class=\"io-c\"><span class=\"eyebrow\">Generates</span><div class=\"io-chips g\"><i>Officer console</i><i>Citizen WhatsApp app</i><i>ICCC dashboard</i></div></div>\n      <p class=\"io-ext\">Works alongside an existing PGR or DIGIT (eNagarsewa, UPYOG) for lifecycle, SLA and routing.</p>\n    </div>\n    <div class=\"st\"><div><span class=\"eyebrow\">Where it stands</span><ul><li>Kanpur: 24 capabilities across 5 modules, live and scaling</li><li>Madhya Pradesh: 13 capabilities across 2 modules</li></ul></div><div><span class=\"eyebrow\">Next up</span><ul class=\"n\"><li>API integration ready for Kanpur expansion</li><li>Social media and CCTV bridge moving from pilot to production</li></ul></div></div>\n  </div></div>\n</div>", "property-tax": "<div class=\"px\" data-t=\"pt\">\n  <div class=\"sec px-a\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">How it works</span><h2 class=\"h-md\">What it does for you, in plain terms.</h2></div>\n    <div class=\"hw\"><div class=\"hw-top\"><div class=\"hw-offer\"><span class=\"eyebrow\">The main offering</span><p>A ranked, verified list of properties that owe the city tax, built by reading the city&#x27;s own records, utility data and satellite imagery together.</p></div>\n      <div class=\"hw-who\"><span class=\"eyebrow\">Who it is for</span><p>Revenue departments, tax assessors and inspectors in ULBs and municipal corporations.</p></div></div>\n      <div class=\"hw-use\"><span class=\"eyebrow\">How it is used</span><ol><li><span>1</span><b>Load what you have</b><small>the property roll, GIS survey, electricity connections; any format</small></li><li><span>2</span><b>See the gap</b><small>every parcel scored by how many sources agree</small></li><li><span>3</span><b>Verify in the field</b><small>inspectors follow a ranked list on a phone</small></li><li><span>4</span><b>Recover and update</b><small>notices and payments are tracked, and the record is corrected</small></li></ol></div>\n      <div class=\"hw-helps\"><span class=\"eyebrow\">What it helps with</span><ul><li>More property tax collected</li><li>Field time spent on the strongest leads</li><li>New construction added as it appears</li><li>A property record that gets truer each campaign</li></ul></div></div>\n    <div class=\"px-intro\" style=\"margin-top:clamp(40px,5vw,64px)\"><span class=\"eyebrow\">What it will be</span><p class=\"lead\">Finds the property revenue a city is already owed: parcels that are under-assessed, mis-categorised or missing from the rolls, by reading property, utility, satellite and GIS data as one picture. What it verifies, it writes back, so the city&#x27;s property record gets truer with every campaign.</p></div>\n    <ol class=\"px-flow\"><li><span>01</span><b>Compile</b><small>one record per parcel</small></li><li><span>02</span><b>Detect the gap</b><small>under-assessed, missing</small></li><li><span>03</span><b>Verify</b><small>field and satellite</small></li><li><span>04</span><b>Recover and write back</b><small>truer data each time</small></li></ol>\n    <div class=\"sec-head\" style=\"margin-top:clamp(40px,5vw,64px)\"><span class=\"eyebrow\">Solution modules</span><h2 class=\"h-md\">4 tiers, composed per deployment.</h2><p class=\"lead\" style=\"max-width:64ch\">Take one tier or all of them. Each tier works on its own and every tier shares the same foundation, so modules can be added later without a rebuild.</p></div>\n    <div class=\"tm\"><div class=\"tm-t\" style=\"--i:0\"><div class=\"tm-h\"><span>Tier 1</span><b>Foundational</b></div><div class=\"tm-c\"><div><b>Property golden record</b><small>one trusted record per parcel</small></div><div><b>Triangulation</b><small>property, utility, satellite</small></div><div><b>Confidence scoring</b><small>how sure, parcel by parcel</small></div><div><b>Geo-reference IDs</b><small>a stable property identity</small></div></div></div><div class=\"tm-t\" style=\"--i:1\"><div class=\"tm-h\"><span>Tier 2</span><b>Tool Kit</b></div><div class=\"tm-c\"><div><b>Field survey app</b><small>ground truth from a phone</small></div><div><b>Discovery app</b><small>surfaces unassessed property</small></div><div><b>Change-detection review</b><small>new construction, from satellite</small></div><div><b>Bulk verification</b><small>clear a queue, not one record</small></div></div></div><div class=\"tm-t\" style=\"--i:2\"><div class=\"tm-h\"><span>Tier 3</span><b>Decision Pro</b></div><div class=\"tm-c\"><div><b>Revenue-gap analysis</b><small>owed versus billed</small></div><div><b>Anomaly detection</b><small>mismatches worth a look</small></div><div><b>Ward prioritisation</b><small>where effort pays back fastest</small></div><div><b>Forecast and targets</b><small>set and track collection goals</small></div></div></div><div class=\"tm-t\" style=\"--i:3\"><div class=\"tm-h\"><span>Tier 4</span><b>Campaign Manager</b></div><div class=\"tm-c\"><div><b>Defaulter lists</b><small>ranked by recoverable value</small></div><div><b>Notice and contact</b><small>from flag to served notice</small></div><div><b>Recovery tracking</b><small>identified, verified, contacted, paid</small></div><div><b>Collection dashboards</b><small>progress by ward and zone</small></div></div></div></div>\n  </div></div>\n  <div class=\"sec white px-f\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">Features</span><h2 class=\"h-md\">What it does, feature by feature.</h2><p class=\"px-count\"><b>4</b> live \u00b7 <b>1</b> in progress</p></div>\n    <div class=\"fx-grid\"><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><circle cx=\"120\" cy=\"70\" r=\"42\" fill=\"#9BB3CC\" fill-opacity=\".14\" stroke=\"#9BB3CC\"/><circle cx=\"180\" cy=\"70\" r=\"42\" fill=\"#B9C4B3\" fill-opacity=\".14\" stroke=\"#B9C4B3\"/><circle cx=\"150\" cy=\"116\" r=\"42\" fill=\"#C99AA2\" fill-opacity=\".14\" stroke=\"#C99AA2\"/><text x=\"70\" y=\"40\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">mSeva roll</text><text x=\"196\" y=\"40\" fill=\"#B9C4B3\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">GIS survey</text><text x=\"150\" y=\"172\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">Electricity</text><circle cx=\"150\" cy=\"86\" r=\"5\" fill=\"#F5F3EC\"/><text x=\"160\" y=\"90\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">agree</text><rect x=\"92\" y=\"56\" width=\"8\" height=\"8\" fill=\"#C99AA2\" class=\"vx-pulse\"/><rect x=\"200\" y=\"60\" width=\"8\" height=\"8\" fill=\"#C99AA2\" class=\"vx-pulse\"/><rect x=\"146\" y=\"132\" width=\"8\" height=\"8\" fill=\"#C99AA2\" class=\"vx-pulse\"/><text x=\"250\" y=\"120\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">mismatch</text><text x=\"250\" y=\"132\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">= lead</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 01 of 05</span><em class=\"live\">Live</em></div><h3>Property triangulation</h3><p>The mSeva roll, GIS survey records and electricity connections come together in one database keyed by location. Wherever the sources disagree, the mismatch becomes a lead for field verification instead of a citywide re-survey.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"18\" y=\"20\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"18\" y=\"46\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"18\" y=\"72\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"18\" y=\"98\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"18\" y=\"124\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"46\" y=\"20\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"46\" y=\"46\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"46\" y=\"72\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"46\" y=\"98\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"46\" y=\"124\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"74\" y=\"20\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"74\" y=\"46\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"74\" y=\"72\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"74\" y=\"98\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"74\" y=\"124\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"102\" y=\"20\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"102\" y=\"46\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"102\" y=\"72\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"102\" y=\"98\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"102\" y=\"124\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"130\" y=\"20\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"130\" y=\"46\" width=\"20\" height=\"16\" fill=\"#C99AA2\" fill-opacity=\".55\" stroke=\"#C99AA2\" class=\"vx-pulse\"/><rect x=\"130\" y=\"72\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"130\" y=\"98\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"130\" y=\"124\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"158\" y=\"20\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"158\" y=\"46\" width=\"20\" height=\"16\" fill=\"#C99AA2\" fill-opacity=\".55\" stroke=\"#C99AA2\" class=\"vx-pulse\"/><rect x=\"158\" y=\"72\" width=\"20\" height=\"16\" fill=\"#C99AA2\" fill-opacity=\".55\" stroke=\"#C99AA2\" class=\"vx-pulse\"/><rect x=\"158\" y=\"98\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"158\" y=\"124\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"186\" y=\"20\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"186\" y=\"46\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"186\" y=\"72\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"186\" y=\"98\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"186\" y=\"124\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"214\" y=\"20\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"214\" y=\"46\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"214\" y=\"72\" width=\"20\" height=\"16\" fill=\"#C99AA2\" fill-opacity=\".55\" stroke=\"#C99AA2\" class=\"vx-pulse\"/><rect x=\"214\" y=\"98\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"214\" y=\"124\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"242\" y=\"20\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"242\" y=\"46\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"242\" y=\"72\" width=\"20\" height=\"16\" fill=\"#C99AA2\" fill-opacity=\".55\" stroke=\"#C99AA2\" class=\"vx-pulse\"/><rect x=\"242\" y=\"98\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"242\" y=\"124\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"270\" y=\"20\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"270\" y=\"46\" width=\"20\" height=\"16\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".25\" stroke-dasharray=\"2 2\"/><rect x=\"270\" y=\"72\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"270\" y=\"98\" width=\"20\" height=\"16\" fill=\"#3E5A78\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"270\" y=\"124\" width=\"20\" height=\"16\" fill=\"#C99AA2\" fill-opacity=\".55\" stroke=\"#C99AA2\" class=\"vx-pulse\"/><rect x=\"18\" y=\"156\" width=\"10\" height=\"8\" fill=\"#C99AA2\"/><text x=\"32\" y=\"163\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">BUILT, NOT YET TAXED</text><text x=\"200\" y=\"163\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">SENTINEL-2 \u00b7 MONTHLY</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 02 of 05</span><em class=\"live\">Live</em></div><h3>Satellite change detection</h3><p>Monthly Sentinel-2 imagery is analysed for new rooftops and foundation pads. Each change is cross-checked against the roll, and anything built but not yet taxed goes to inspectors first.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><text x=\"16\" y=\"26\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">mSeva + GIS + satellite</text><rect x=\"16\" y=\"30\" width=\"290\" height=\"14\" fill=\"#22354A\"/><rect x=\"16\" y=\"30\" width=\"250\" height=\"14\" fill=\"#B9C4B3\" class=\"vx-grow\" style=\"--d:0.0s\"/><text x=\"224\" y=\"41\" fill=\"#111\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">85+</text><text x=\"16\" y=\"68\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">mSeva + GIS</text><rect x=\"16\" y=\"72\" width=\"290\" height=\"14\" fill=\"#22354A\"/><rect x=\"16\" y=\"72\" width=\"200\" height=\"14\" fill=\"#9BB3CC\" class=\"vx-grow\" style=\"--d:0.2s\"/><text x=\"222\" y=\"83\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">70\u201384</text><text x=\"16\" y=\"110\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">One source</text><rect x=\"16\" y=\"114\" width=\"290\" height=\"14\" fill=\"#22354A\"/><rect x=\"16\" y=\"114\" width=\"110\" height=\"14\" fill=\"#C99AA2\" class=\"vx-grow\" style=\"--d:0.4s\"/><text x=\"132\" y=\"125\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">&lt;70</text><text x=\"16\" y=\"166\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">WORK THE HIGHEST CONFIDENCE FIRST</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 03 of 05</span><em class=\"live\">Live</em></div><h3>Confidence scoring</h3><p>Every property gets a 0 to 100 score from how many sources agree: mSeva, GIS and satellite together score 85 and above; mSeva and GIS alone 70 to 84; a single source lower. Inspectors work the strongest leads first.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><circle cx=\"160\" cy=\"90\" r=\"58\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".35\"/><circle cx=\"160\" cy=\"90\" r=\"58\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.6\" stroke-dasharray=\"10 8\" class=\"vx-spin\"/><circle cx=\"160\" cy=\"32\" r=\"5\" fill=\"#F5F3EC\"/><text x=\"160.0\" y=\"24.0\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">Verify</text><circle cx=\"218\" cy=\"90\" r=\"5\" fill=\"#F5F3EC\"/><text x=\"228.0\" y=\"94.0\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Write back</text><circle cx=\"160\" cy=\"148\" r=\"5\" fill=\"#F5F3EC\"/><text x=\"160.0\" y=\"164.0\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">Foundation</text><circle cx=\"102\" cy=\"90\" r=\"5\" fill=\"#F5F3EC\"/><text x=\"92.0\" y=\"94.0\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"end\" class=\"vx-t\">Next campaign</text><text x=\"160\" y=\"94\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">TRUER EACH TIME</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 04 of 05</span><em class=\"live\">Live</em></div><h3>Write-back to foundational data</h3><p>Once a property is verified or recovered, the ground truth (actual use, structure type, contact details) returns to the shared foundational data, so every campaign starts from a truer picture.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"30.0\" y=\"24\" width=\"260\" height=\"24\" fill=\"#9BB3CC\" fill-opacity=\"0.9\" class=\"vx-grow\" style=\"--d:0.0s\"/><text x=\"160\" y=\"40\" fill=\"#111\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">Flagged</text><rect x=\"65.0\" y=\"58\" width=\"190\" height=\"24\" fill=\"#B9C4B3\" fill-opacity=\"0.78\" class=\"vx-grow\" style=\"--d:0.15s\"/><text x=\"160\" y=\"74\" fill=\"#111\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">Notice served</text><rect x=\"95.0\" y=\"92\" width=\"130\" height=\"24\" fill=\"#C9A273\" fill-opacity=\"0.66\" class=\"vx-grow\" style=\"--d:0.3s\"/><text x=\"160\" y=\"108\" fill=\"#111\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">Contacted</text><rect x=\"120.0\" y=\"126\" width=\"80\" height=\"24\" fill=\"#C99AA2\" fill-opacity=\"0.54\" class=\"vx-grow\" style=\"--d:0.44999999999999996s\"/><text x=\"160\" y=\"142\" fill=\"#111\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">Paid</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 05 of 05</span><em class=\"wip\">In progress</em></div><h3>Campaign manager</h3><p>Defaulters are ranked by ward, assessed value and recoverable potential into one campaign list, tracked from flagged to notice served to payment received, with recovery dashboards by zone.</p></div></article></div>\n  </div></div>\n  <div class=\"sec px-i\"><div class=\"wrap\"><div class=\"ix\"><div class=\"ix-h\"><span class=\"eyebrow\">Impact</span><b class=\"ix-big\">9,682 defaulters</b><p>found in Mohali without a citywide re-survey</p></div><div class=\"ix-body\"><div class=\"ix-stack\"><i style=\"--w:14.7%\" class=\"s0\"><b>14.7%</b></i><i style=\"--w:76.8%\" class=\"s1\"><b>76.8%</b></i><i style=\"--w:8.5%\" class=\"s2\"><b>8.5%</b></i></div><div class=\"ix-leg\"><div class=\"s0\"><b>mSeva + GIS, electricity confirmed</b><span>1,428 properties \u00b7 highest-confidence leads</span></div><div class=\"s1\"><b>mSeva + GIS, unconfirmed</b><span>7,433 properties \u00b7 need field verification</span></div><div class=\"s2\"><b>Satellite-only detection</b><span>821 properties \u00b7 new construction, not yet on the roll</span></div></div><p class=\"ix-note\">82% ground-truth accuracy against field inspection. Recovery campaigns run 25% above baseline when leads are worked by confidence score instead of roll order.</p></div></div></div></div>\n  <div class=\"sec white\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">Who it serves</span><h2 class=\"h-md\">Built for the people who use it every day.</h2></div>\n    <div class=\"ux-grid\"><div class=\"ux\"><b>Field inspectors</b><span>Tax officers and surveyors doing ground verification</span><p>A ranked list with confidence scores, a map of where to go next and an inspection checklist</p><em>Daily, on the mobile app</em></div><div class=\"ux\"><b>Revenue officers</b><span>Assessment staff running recovery campaigns</span><p>High-confidence leads, live recovery tracking and campaign status at a glance</p><em>Weekly, before campaign planning</em></div><div class=\"ux\"><b>GIS and data team</b><span>Technical staff maintaining property master data</span><p>Data quality metrics, satellite change alerts and a view of where sources disagree</p><em>Continuous, monthly reconciliation</em></div><div class=\"ux\"><b>Municipal commissioner</b><span>City leadership signing off recovery campaigns</span><p>Campaign return by zone and a running measure of how much truer the roll has become</p><em>Monthly and quarterly review</em></div></div>\n    <div class=\"io\">\n      <div class=\"io-c\"><span class=\"eyebrow\">Reads from</span><div class=\"io-chips\"><i>Property rolls</i><i>mSeva</i><i>Electricity (PSPCL)</i><i>Satellite imagery</i><i>GIS layers</i><i>MIS</i><i>Field survey</i><i>Building permits</i><i>Mutation records</i></div></div>\n      <div class=\"io-core\"><span>AirawatOS</span><b>{NAME}</b></div>\n      <div class=\"io-c\"><span class=\"eyebrow\">Generates</span><div class=\"io-chips g\"><i>Property-tax dashboard</i><i>Field-ops app</i><i>Campaign manager</i><i>Discovery app</i></div></div>\n      <p class=\"io-ext\">Each verified parcel returns to the shared foundational data as a confidence-scored record.</p>\n    </div>\n    <div class=\"st\"><div><span class=\"eyebrow\">Where it stands</span><ul><li>Mohali: 1,428 confirmed, 7,433 unconfirmed and 821 satellite-only leads in the defaulter pool</li><li>Data extending to Amritsar, Barnala and Batala</li></ul></div><div><span class=\"eyebrow\">Next up</span><ul class=\"n\"><li>Campaign Manager to production</li><li>Field app rollout for ground verification</li><li>Scale to Tier-2 ULBs beyond Mohali</li></ul></div></div>\n  </div></div>\n</div>", "video-management": "<div class=\"px\" data-t=\"vms\">\n  <div class=\"sec px-a\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">How it works</span><h2 class=\"h-md\">What it does for you, in plain terms.</h2></div>\n    <div class=\"hw\"><div class=\"hw-top\"><div class=\"hw-offer\"><span class=\"eyebrow\">The main offering</span><p>Turns the cameras a city already owns into a working tool: problems are spotted automatically and become tasks, and footage costs far less to store.</p></div>\n      <div class=\"hw-who\"><span class=\"eyebrow\">Who it is for</span><p>ICCC and command-centre operators, Smart City teams, police and event authorities.</p></div></div>\n      <div class=\"hw-use\"><span class=\"eyebrow\">How it is used</span><ol><li><span>1</span><b>Connect existing cameras</b><small>any vendor, through a guided setup</small></li><li><span>2</span><b>AI watches the feeds</b><small>garbage, waterlogging, crowding, stray animals</small></li><li><span>3</span><b>One click to act</b><small>a detection becomes a grievance for the right ward</small></li><li><span>4</span><b>Find footage fast</b><small>playback across cameras, with evidence kept on legal hold</small></li></ol></div>\n      <div class=\"hw-helps\"><span class=\"eyebrow\">What it helps with</span><ul><li>Problems acted on, not just recorded</li><li>Up to 99% less storage</li><li>No new camera purchase needed</li><li>Evidence with a clear chain of custody</li></ul></div></div>\n    <div class=\"px-intro\" style=\"margin-top:clamp(40px,5vw,64px)\"><span class=\"eyebrow\">What it will be</span><p class=\"lead\">Runs on the cameras a city already owns. It watches for civic problems (garbage, waterlogging, fire, crowding, stray animals), maps each detection to a ward and zone, and lodges it into the grievance system for dispatch. It also makes city-scale video affordable by keeping only what matters.</p></div>\n    <ol class=\"px-flow\"><li><span>01</span><b>Watch</b><small>existing cameras</small></li><li><span>02</span><b>Detect</b><small>the civic event</small></li><li><span>03</span><b>Auto-lodge</b><small>it becomes a grievance</small></li><li><span>04</span><b>Dispatch</b><small>to the field, to closure</small></li></ol>\n    <div class=\"sec-head\" style=\"margin-top:clamp(40px,5vw,64px)\"><span class=\"eyebrow\">Solution modules</span><h2 class=\"h-md\">4 tiers, composed per deployment.</h2><p class=\"lead\" style=\"max-width:64ch\">Take one tier or all of them. Each tier works on its own and every tier shares the same foundation, so modules can be added later without a rebuild.</p></div>\n    <div class=\"tm\"><div class=\"tm-t\" style=\"--i:0\"><div class=\"tm-h\"><span>Tier 1</span><b>Foundation</b></div><div class=\"tm-c\"><div><b>Camera registry</b><small>every feed, located</small></div><div><b>On-prem processing</b><small>video stays in the city</small></div><div><b>Spatio-temporal tagging</b><small>where and when of each event</small></div><div><b>Geo-reference IDs</b><small>detection tied to place</small></div></div></div><div class=\"tm-t\" style=\"--i:1\"><div class=\"tm-h\"><span>Tier 2</span><b>Detection Pro</b></div><div class=\"tm-c\"><div><b>Event models</b><small>garbage, waterlogging, fire, crowd, stray animals, parking, encroachment</small></div><div><b>Confidence thresholds</b><small>tunable, to cut false alarms</small></div><div><b>Clip evidence</b><small>the proof, attached</small></div></div></div><div class=\"tm-t\" style=\"--i:2\"><div class=\"tm-h\"><span>Tier 3</span><b>Dispatch Pro</b></div><div class=\"tm-c\"><div><b>Grievance auto-lodge bridge</b><small>detection becomes a grievance</small></div><div><b>Ward and zone routing</b><small>to the responsible team</small></div><div><b>Dispatch tracking</b><small>from alert to closure</small></div></div></div><div class=\"tm-t\" style=\"--i:3\"><div class=\"tm-h\"><span>Tier 4</span><b>Analytics Pro</b></div><div class=\"tm-c\"><div><b>Storage optimisation</b><small>keep what matters</small></div><div><b>Hotspot trends</b><small>recurring problem sites</small></div><div><b>Live wall and alerts</b><small>the command-centre view</small></div></div></div></div>\n  </div></div>\n  <div class=\"sec white px-f\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">Features</span><h2 class=\"h-md\">What it does, feature by feature.</h2><p class=\"px-count\"><b>4</b> live \u00b7 <b>4</b> in progress</p></div>\n    <div class=\"fx-grid\"><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"16\" y=\"16\" width=\"60\" height=\"42\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.6\" class=\"\"/><polyline points=\"16,50 36,40 52,46 76,34\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><rect x=\"16\" y=\"64\" width=\"60\" height=\"42\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.6\" class=\"\"/><polyline points=\"16,98 36,88 52,94 76,82\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><rect x=\"16\" y=\"112\" width=\"60\" height=\"42\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.6\" class=\"\"/><polyline points=\"16,146 36,136 52,142 76,130\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><rect x=\"82\" y=\"16\" width=\"60\" height=\"42\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.6\" class=\"\"/><polyline points=\"82,50 102,40 118,46 142,34\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><rect x=\"82\" y=\"64\" width=\"60\" height=\"42\" fill=\"#22354A\" stroke=\"#C99AA2\" stroke-width=\"1.6\" class=\"\"/><polyline points=\"82,98 102,88 118,94 142,82\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><rect x=\"82\" y=\"112\" width=\"60\" height=\"42\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.6\" class=\"\"/><polyline points=\"82,146 102,136 118,142 142,130\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><rect x=\"148\" y=\"16\" width=\"60\" height=\"42\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.6\" class=\"\"/><polyline points=\"148,50 168,40 184,46 208,34\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><rect x=\"148\" y=\"64\" width=\"60\" height=\"42\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.6\" class=\"\"/><polyline points=\"148,98 168,88 184,94 208,82\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><rect x=\"148\" y=\"112\" width=\"60\" height=\"42\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.6\" class=\"\"/><polyline points=\"148,146 168,136 184,142 208,130\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><rect x=\"96\" y=\"72\" width=\"26\" height=\"18\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.4\" class=\"vx-pulse\"/><rect x=\"220\" y=\"40\" width=\"88\" height=\"30\" fill=\"#1C2A38\" stroke=\"#C99AA2\" stroke-width=\"1\" class=\"\"/><text x=\"228\" y=\"59\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Anomaly queue \u00b7 3</text><rect x=\"220\" y=\"82\" width=\"88\" height=\"30\" fill=\"#C99AA2\" stroke=\"#C99AA2\" stroke-width=\"1\" class=\"\"/><text x=\"264\" y=\"101\" fill=\"#111\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">Lodge grievance</text><path d=\"M150 82 C185 82 190 97 220 97\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.4\" class=\"vx-flow\"/><text x=\"220\" y=\"130\" fill=\"#C99AA2\" font-size=\"6\" text-anchor=\"start\" class=\"vx-t\">ONE CLICK, NO RETYPE</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 01 of 08</span><em class=\"live\">Live</em></div><h3>Live monitoring dashboard</h3><p>One view of every onboarded camera, with an anomaly queue of detections that need attention. An operator reviews a flagged event and lodges it as a grievance in one click.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"14\" y=\"14\" width=\"292\" height=\"150\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.6\" class=\"\"/><polyline points=\"14,130 90,96 150,118 220,84 306,104\" fill=\"none\" stroke=\"#9BB3CC\" stroke-opacity=\".35\"/><rect x=\"40\" y=\"92\" width=\"60\" height=\"40\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.6\" class=\"vx-pulse\"/><rect x=\"40\" y=\"80\" width=\"68\" height=\"11\" fill=\"#C99AA2\"/><text x=\"44\" y=\"89\" fill=\"#111\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">garbage 0.93</text><rect x=\"170\" y=\"110\" width=\"50\" height=\"28\" fill=\"none\" stroke=\"#C9A273\" stroke-width=\"1.6\" class=\"vx-pulse\"/><rect x=\"170\" y=\"98\" width=\"68\" height=\"11\" fill=\"#C9A273\"/><text x=\"174\" y=\"107\" fill=\"#111\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">pothole 0.88</text><rect x=\"200\" y=\"50\" width=\"54\" height=\"40\" fill=\"none\" stroke=\"#B9C4B3\" stroke-width=\"1.6\" class=\"vx-pulse\"/><rect x=\"200\" y=\"38\" width=\"98\" height=\"11\" fill=\"#B9C4B3\"/><text x=\"204\" y=\"47\" fill=\"#111\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">stray animals 0.81</text><text x=\"22\" y=\"30\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">LIVE \u00b7 CAM 112 \u00b7 AUTO-SCREENED</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 02 of 08</span><em class=\"wip\">In progress</em></div><h3>AI video analytics</h3><p>Live feeds are screened automatically for garbage, potholes, stray-animal clusters and crowding, so nobody has to happen to notice a problem on a wall of cameras.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"20\" y=\"24\" width=\"130\" height=\"130\" fill=\"#3E5A78\" stroke=\"#9BB3CC\"/><text x=\"85\" y=\"94\" fill=\"#F5F3EC\" font-size=\"9\" text-anchor=\"middle\" class=\"vx-t\">raw footage</text><path d=\"M160 90 H210\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.4\" class=\"vx-flow\"/><text x=\"185\" y=\"82\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">GPU</text><rect x=\"222\" y=\"62\" width=\"62\" height=\"62\" fill=\"#B9C4B3\" stroke=\"#F5F3EC\" class=\"vx-pulse\"/><text x=\"253\" y=\"97\" fill=\"#111\" font-size=\"9\" text-anchor=\"middle\" class=\"vx-t\">\u221240\u201360%</text><text x=\"20\" y=\"170\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">RUNS OFF-PEAK \u00b7 EVIDENCE QUALITY KEPT</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 03 of 08</span><em class=\"live\">Live</em></div><h3>Intelligent video compression</h3><p>A GPU-accelerated pipeline cuts raw footage by 40 to 60% without visibly degrading evidentiary quality, running off-peak so it never competes with live monitoring.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"16\" y=\"64\" width=\"96\" height=\"26\" fill=\"#9BB3CC\"/><text x=\"22\" y=\"81\" fill=\"#111\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">NVMe \u00b7 0\u20138 days</text><rect x=\"112\" y=\"64\" width=\"150\" height=\"26\" fill=\"#B9C4B3\" fill-opacity=\".8\"/><text x=\"118\" y=\"81\" fill=\"#111\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">HDD \u00b7 8\u201330 days</text><path d=\"M268 64 l24 26 M292 64 l-24 26\" stroke=\"#C99AA2\" stroke-width=\"2\"/><text x=\"266\" y=\"104\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">purge</text><rect x=\"16\" y=\"116\" width=\"276\" height=\"22\" fill=\"none\" stroke=\"#C9A273\" stroke-dasharray=\"4 3\"/><text x=\"24\" y=\"131\" fill=\"#C9A273\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">LEGAL HOLD \u00b7 original quality, kept indefinitely</text><text x=\"16\" y=\"40\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">FOOTAGE LIFECYCLE</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 04 of 08</span><em class=\"live\">Live</em></div><h3>Tiered storage management</h3><p>Footage moves from fast NVMe to cheaper HDD after 8 days and is purged after 30, unless an operator places it under legal hold.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><text x=\"16\" y=\"44\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">CAM 012</text><rect x=\"60\" y=\"32\" width=\"244\" height=\"18\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"64\" y=\"35\" width=\"18\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"104\" y=\"35\" width=\"24\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"144\" y=\"35\" width=\"30\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"184\" y=\"35\" width=\"18\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"224\" y=\"35\" width=\"24\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"264\" y=\"35\" width=\"30\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><text x=\"16\" y=\"78\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">CAM 019</text><rect x=\"60\" y=\"66\" width=\"244\" height=\"18\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"64\" y=\"69\" width=\"24\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"104\" y=\"69\" width=\"30\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"144\" y=\"69\" width=\"18\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"184\" y=\"69\" width=\"24\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"224\" y=\"69\" width=\"30\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"264\" y=\"69\" width=\"18\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><text x=\"16\" y=\"112\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">CAM 026</text><rect x=\"60\" y=\"100\" width=\"244\" height=\"18\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\".5\"/><rect x=\"64\" y=\"103\" width=\"30\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"104\" y=\"103\" width=\"18\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"144\" y=\"103\" width=\"24\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"184\" y=\"103\" width=\"30\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"224\" y=\"103\" width=\"18\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><rect x=\"264\" y=\"103\" width=\"24\" height=\"12\" fill=\"#9BB3CC\" fill-opacity=\".35\"/><line x1=\"196\" y1=\"22\" x2=\"196\" y2=\"140\" stroke=\"#C99AA2\" stroke-width=\"1.6\"/><path d=\"M190 18 h12 l-6 8z\" fill=\"#C99AA2\"/><path d=\"M110 146 v10 l4 -3 l4 3 v-10z\" fill=\"#C9A273\"/><path d=\"M196 146 v10 l4 -3 l4 3 v-10z\" fill=\"#C9A273\"/><path d=\"M262 146 v10 l4 -3 l4 3 v-10z\" fill=\"#C9A273\"/><text x=\"16\" y=\"170\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">BOOKMARK \u00b7 REWIND \u00b7 JUMP ACROSS CAMERAS</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 05 of 08</span><em class=\"live\">Live</em></div><h3>Smart playback and DVR</h3><p>Investigators bookmark moments, rewind at variable speed and jump to a timestamp across several cameras at once, turning hours of review into a focused reconstruction.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><polyline points=\"14,90 60,90 70,60 80,120 90,90 140,90 150,62 160,118 170,90 196,90\" fill=\"none\" stroke=\"#B9C4B3\" stroke-width=\"1.8\"/><line x1=\"196\" y1=\"90\" x2=\"300\" y2=\"90\" stroke=\"#C99AA2\" stroke-width=\"1.8\" stroke-dasharray=\"3 4\"/><circle cx=\"250\" cy=\"90\" r=\"6\" fill=\"#C99AA2\" class=\"vx-pulse\"/><text x=\"226\" y=\"74\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">CAM 207 OFFLINE</text><text x=\"14\" y=\"40\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">LIVENESS, CHECKED CONTINUOUSLY</text><text x=\"14\" y=\"150\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Flagged before it becomes a blind spot</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 06 of 08</span><em class=\"wip\">In progress</em></div><h3>Camera health monitoring</h3><p>Every camera is checked continuously for liveness, so an offline or degraded feed is flagged before it becomes a blind spot.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><path d=\"M14.0 66 h60.5 l10 22 l-10 22 h-60.5 l10 -22z\" fill=\"#9BB3CC\" fill-opacity=\".85\" class=\"vx-grow\" style=\"--d:0.0s\"/><text x=\"50.25\" y=\"92\" fill=\"#111\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">RTSP URL</text><path d=\"M86.5 66 h60.5 l10 22 l-10 22 h-60.5 l10 -22z\" fill=\"#B9C4B3\" fill-opacity=\".85\" class=\"vx-grow\" style=\"--d:0.2s\"/><text x=\"122.75\" y=\"92\" fill=\"#111\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">Test feed</text><path d=\"M159.0 66 h60.5 l10 22 l-10 22 h-60.5 l10 -22z\" fill=\"#C9A273\" fill-opacity=\".85\" class=\"vx-grow\" style=\"--d:0.4s\"/><text x=\"195.25\" y=\"92\" fill=\"#111\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">Map ward</text><path d=\"M231.5 66 h60.5 l10 22 l-10 22 h-60.5 l10 -22z\" fill=\"#C99AA2\" fill-opacity=\".85\" class=\"vx-grow\" style=\"--d:0.6000000000000001s\"/><text x=\"267.75\" y=\"92\" fill=\"#111\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">Live</text><text x=\"14\" y=\"140\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">A configuration step, not an integration cycle</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 07 of 08</span><em class=\"wip\">In progress</em></div><h3>Camera onboarding</h3><p>New cameras join through a guided RTSP setup, turning a manual integration cycle into a configuration step any IT administrator can run.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><path d=\"M80 30 l50 18 v40 c0 34 -24 54 -50 64 c-26 -10 -50 -30 -50 -64 v-40z\" fill=\"#22354A\" stroke=\"#C9A273\" stroke-width=\"1.6\"/><rect x=\"64\" y=\"84\" width=\"32\" height=\"26\" fill=\"#C9A273\"/><path d=\"M70 84 v-10 a10 10 0 0 1 20 0 v10\" fill=\"none\" stroke=\"#C9A273\" stroke-width=\"3\"/><rect x=\"160\" y=\"34\" width=\"146\" height=\"18\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"0.5\" class=\"\"/><text x=\"166\" y=\"46\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">14:02 flagged by Op. Sharma</text><rect x=\"160\" y=\"60\" width=\"146\" height=\"18\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"0.5\" class=\"\"/><text x=\"166\" y=\"72\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">14:02 retention exempted</text><rect x=\"160\" y=\"86\" width=\"146\" height=\"18\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"0.5\" class=\"\"/><text x=\"166\" y=\"98\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">14:05 hash recorded</text><rect x=\"160\" y=\"112\" width=\"146\" height=\"18\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"0.5\" class=\"\"/><text x=\"166\" y=\"124\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">14:06 audit entry signed</text><rect x=\"160\" y=\"138\" width=\"146\" height=\"18\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"0.5\" class=\"\"/><text x=\"166\" y=\"150\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">Who protected it, and when</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 08 of 08</span><em class=\"wip\">In progress</em></div><h3>Security and legal hold</h3><p>Authorised operators can place bookmarked footage on legal hold, exempting it from retention and leaving a permanent, auditable record of who protected it and when.</p></div></article></div>\n  </div></div>\n  <div class=\"sec px-i\"><div class=\"wrap\"><div class=\"ix\"><div class=\"ix-h\"><span class=\"eyebrow\">Impact</span><b class=\"ix-big\">99% lighter</b><p>to store Kanpur&#x27;s camera network, at the same retention window</p></div><div class=\"ix-body\"><div class=\"ix-area\"><div class=\"big\"><span>Before compression</span><b>5,528 TB</b><small>TB raw, continuous recording</small></div><div class=\"arrow\">\u2192</div><div class=\"small\"><i></i><span>After compression</span><b>41.88 TB</b><small>TB GPU-compressed and tiered</small></div></div><p class=\"ix-note\">Detections are bridged into the grievance and dispatch pipeline, live in Kanpur Smart City.</p></div></div></div></div>\n  <div class=\"sec white\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">Who it serves</span><h2 class=\"h-md\">Built for the people who use it every day.</h2></div>\n    <div class=\"ux-grid\"><div class=\"ux\"><b>ICCC operators</b><span>City surveillance operators and grievance teams</span><p>Live monitoring across every camera, playback, AI alerts and one-click grievance lodging</p><em>Continuous, 24\u00d77</em></div><div class=\"ux\"><b>Police and investigators</b><span>Teams working an incident</span><p>Multi-camera playback for reconstruction and evidence export with a defensible chain of custody</p><em>As cases arise</em></div><div class=\"ux\"><b>IT administrators</b><span>Staff running the platform</span><p>Camera onboarding, health monitoring and retention policy configuration</p><em>Daily administration</em></div><div class=\"ux\"><b>Municipal leadership</b><span>Officials and emergency response leaders</span><p>City-wide situational awareness in routine reviews and live emergencies</p><em>Reviews and emergencies</em></div></div>\n    <div class=\"io\">\n      <div class=\"io-c\"><span class=\"eyebrow\">Reads from</span><div class=\"io-chips\"><i>CCTV feeds</i><i>RTSP / ONVIF</i><i>Camera registry</i><i>Detection models</i><i>Event clips</i></div></div>\n      <div class=\"io-core\"><span>AirawatOS</span><b>{NAME}</b></div>\n      <div class=\"io-c\"><span class=\"eyebrow\">Generates</span><div class=\"io-chips g\"><i>Live wall</i><i>Alert dashboard</i><i>Clip library</i><i>Command-centre API</i></div></div>\n      <p class=\"io-ext\">Works alongside an existing VMS or NVR, the command centre and the grievance auto-lodge bridge.</p>\n    </div>\n    <div class=\"st\"><div><span class=\"eyebrow\">Where it stands</span><ul><li>Core VMS platform with the end-to-end surveillance workflow</li><li>Low-latency live streaming across cameras</li><li>GPU compression pipeline, 40 to 60% storage reduction</li><li>AI integration framework for analytics providers</li></ul></div><div><span class=\"eyebrow\">Next up</span><ul class=\"n\"><li>Evidence export with certificate generation and verification</li><li>Key management service</li><li>Additional AI analytics models</li></ul></div></div>\n  </div></div>\n</div>", "expenditure-management": "<div class=\"px\" data-t=\"exp\">\n  <div class=\"sec px-a\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">How it works</span><h2 class=\"h-md\">What it does for you, in plain terms.</h2></div>\n    <div class=\"hw\"><div class=\"hw-top\"><div class=\"hw-offer\"><span class=\"eyebrow\">The main offering</span><p>One live view of every scheme, from money allocated to money spent to work delivered, with early warning on funds at risk of lapsing.</p></div>\n      <div class=\"hw-who\"><span class=\"eyebrow\">Who it is for</span><p>State finance and urban development leadership, programme teams, and finance officers in ULBs.</p></div></div>\n      <div class=\"hw-use\"><span class=\"eyebrow\">How it is used</span><ol><li><span>1</span><b>Connect the systems</b><small>IFMS, HRMS, scheme allocations and KPI submissions</small></li><li><span>2</span><b>Officers keep it current</b><small>simple, structured data entry at the ULB</small></li><li><span>3</span><b>See risk early</b><small>utilisation by scheme, lapse-risk flags and anomalies</small></li><li><span>4</span><b>Review in minutes</b><small>the meeting pack and &quot;what changed&quot; digest are ready</small></li></ol></div>\n      <div class=\"hw-helps\"><span class=\"eyebrow\">What it helps with</span><ul><li>Funds used before they lapse</li><li>Reviews without the spreadsheet chase</li><li>Answers in the meeting, not after it</li><li>An audit-ready record of every decision</li></ul></div></div>\n    <div class=\"px-intro\" style=\"margin-top:clamp(40px,5vw,64px)\"><span class=\"eyebrow\">What it will be</span><p class=\"lead\">Gives state urban leadership one line of sight from money allocated, to money spent, to outcome delivered, and flags schemes at risk of lapsing before the funds lapse. A review that took a week of chasing spreadsheets becomes a single view of what changed since the last meeting.</p></div>\n    <ol class=\"px-flow\"><li><span>01</span><b>Ingest</b><small>IFMS, KPIs, schemes</small></li><li><span>02</span><b>Track</b><small>spend against allocation</small></li><li><span>03</span><b>Flag risk</b><small>before funds lapse</small></li><li><span>04</span><b>Review</b><small>&quot;what changed&quot;</small></li></ol>\n    <div class=\"sec-head\" style=\"margin-top:clamp(40px,5vw,64px)\"><span class=\"eyebrow\">Solution modules</span><h2 class=\"h-md\">4 tiers, composed per deployment.</h2><p class=\"lead\" style=\"max-width:64ch\">Take one tier or all of them. Each tier works on its own and every tier shares the same foundation, so modules can be added later without a rebuild.</p></div>\n    <div class=\"tm\"><div class=\"tm-t\" style=\"--i:0\"><div class=\"tm-h\"><span>Tier 1</span><b>Foundation</b></div><div class=\"tm-c\"><div><b>Scheme and fund \u00d7 time model</b><small>one reconciled ledger</small></div><div><b>Geo-reference IDs</b><small>money tied to ULB and ward</small></div><div><b>Role-based views</b><small>leadership to scheme owner</small></div></div></div><div class=\"tm-t\" style=\"--i:1\"><div class=\"tm-h\"><span>Tier 2</span><b>Intelligence</b></div><div class=\"tm-c\"><div><b>Anomaly detection</b><small>spend that looks off</small></div><div><b>Lapse-risk score</b><small>what may not be spent in time</small></div><div><b>Trend forecasting</b><small>where the line is heading</small></div><div><b>Cross-scheme correlation</b><small>patterns across the portfolio</small></div></div></div><div class=\"tm-t\" style=\"--i:2\"><div class=\"tm-h\"><span>Tier 3</span><b>Automation</b></div><div class=\"tm-c\"><div><b>Auto-reports</b><small>generated, not assembled</small></div><div><b>&quot;What changed&quot; digest</b><small>since the last review</small></div><div><b>WhatsApp nudges</b><small>reminders that reach owners</small></div><div><b>Review scheduling</b><small>cadence, kept</small></div></div></div><div class=\"tm-t\" style=\"--i:3\"><div class=\"tm-h\"><span>Tier 4</span><b>Enterprise</b></div><div class=\"tm-c\"><div><b>Approval chain</b><small>configurable per department</small></div><div><b>Audit trail</b><small>every decision logged</small></div><div><b>SSO</b><small>secure access</small></div><div><b>Oversight dashboards</b><small>state-level line of sight</small></div></div></div></div>\n  </div></div>\n  <div class=\"sec white px-f\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">Features</span><h2 class=\"h-md\">What it does, feature by feature.</h2><p class=\"px-count\"><b>4</b> live \u00b7 <b>1</b> in progress</p></div>\n    <div class=\"fx-grid\"><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"14\" y=\"18\" width=\"140\" height=\"56\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><text x=\"24\" y=\"36\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">BUDGET</text><text x=\"24\" y=\"60\" fill=\"#F5F3EC\" font-size=\"16\" text-anchor=\"start\" class=\"vx-t\">~\u20b910,000 Cr</text><rect x=\"162\" y=\"18\" width=\"140\" height=\"56\" fill=\"#22354A\" stroke=\"#B9C4B3\" stroke-width=\"1\" class=\"\"/><text x=\"172\" y=\"36\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">SCHEMES</text><text x=\"172\" y=\"60\" fill=\"#F5F3EC\" font-size=\"16\" text-anchor=\"start\" class=\"vx-t\">36</text><rect x=\"14\" y=\"84\" width=\"140\" height=\"56\" fill=\"#22354A\" stroke=\"#C99AA2\" stroke-width=\"1\" class=\"\"/><text x=\"24\" y=\"102\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">UTILISATION</text><text x=\"24\" y=\"126\" fill=\"#F5F3EC\" font-size=\"16\" text-anchor=\"start\" class=\"vx-t\">6.7%</text><rect x=\"162\" y=\"84\" width=\"140\" height=\"56\" fill=\"#22354A\" stroke=\"#C9A273\" stroke-width=\"1\" class=\"\"/><text x=\"172\" y=\"102\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">USERS</text><text x=\"172\" y=\"126\" fill=\"#F5F3EC\" font-size=\"16\" text-anchor=\"start\" class=\"vx-t\">60</text><text x=\"14\" y=\"168\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">ONE LIVE VIEW, NOT SIX SPREADSHEETS</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 01 of 05</span><em class=\"live\">Live</em></div><h3>Executive dashboard</h3><p>Budget, expenditure, utilisation and schemes monitored in one live view, replacing the ritual of compiling numbers from six spreadsheets before every review.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><path d=\"M40 140 A80 80 0 0 1 200 140\" fill=\"none\" stroke=\"#22354A\" stroke-width=\"16\"/><path d=\"M40 140 A80 80 0 0 1 112 61\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"16\" class=\"vx-grow\"/><line x1=\"120\" y1=\"140\" x2=\"110\" y2=\"77\" stroke=\"#F5F3EC\" stroke-width=\"2\"/><text x=\"120\" y=\"132\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">UTILISATION</text><rect x=\"222\" y=\"90\" width=\"10\" height=\"60\" fill=\"#9BB3CC\" fill-opacity=\".4\"/><rect x=\"233\" y=\"128\" width=\"10\" height=\"22\" fill=\"#B9C4B3\"/><rect x=\"252\" y=\"106\" width=\"10\" height=\"44\" fill=\"#9BB3CC\" fill-opacity=\".4\"/><rect x=\"263\" y=\"120\" width=\"10\" height=\"30\" fill=\"#B9C4B3\"/><rect x=\"282\" y=\"98\" width=\"10\" height=\"52\" fill=\"#9BB3CC\" fill-opacity=\".4\"/><rect x=\"293\" y=\"138\" width=\"10\" height=\"12\" fill=\"#B9C4B3\"/><text x=\"222\" y=\"166\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">BE vs ACTUAL</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 02 of 05</span><em class=\"live\">Live</em></div><h3>Fund utilisation monitoring</h3><p>Budget estimate against actual expenditure by scheme and funding source, with a running utilisation gauge that shows under-spend immediately, not at year-end.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"40\" y=\"30\" width=\"120\" height=\"140\" fill=\"#22354A\" stroke=\"#9BB3CC\"/><rect x=\"54\" y=\"22\" width=\"120\" height=\"140\" fill=\"#2F4E6D\" stroke=\"#9BB3CC\"/><rect x=\"68\" y=\"14\" width=\"120\" height=\"140\" fill=\"#F5F3EC\" stroke=\"#9BB3CC\"/><text x=\"82\" y=\"46\" fill=\"#111\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">MEETING PACK</text><rect x=\"82\" y=\"56\" width=\"90\" height=\"5\" fill=\"#9BB3CC\"/><rect x=\"82\" y=\"68\" width=\"72\" height=\"5\" fill=\"#9BB3CC\"/><rect x=\"82\" y=\"80\" width=\"54\" height=\"5\" fill=\"#9BB3CC\"/><rect x=\"82\" y=\"92\" width=\"90\" height=\"5\" fill=\"#9BB3CC\"/><rect x=\"82\" y=\"104\" width=\"72\" height=\"5\" fill=\"#9BB3CC\"/><rect x=\"82\" y=\"116\" width=\"54\" height=\"5\" fill=\"#9BB3CC\"/><rect x=\"82\" y=\"132\" width=\"40\" height=\"24\" fill=\"#C99AA2\" fill-opacity=\".7\"/><rect x=\"128\" y=\"124\" width=\"40\" height=\"32\" fill=\"#9BB3CC\"/><text x=\"200\" y=\"70\" fill=\"#F5F3EC\" font-size=\"9\" text-anchor=\"start\" class=\"vx-t\">Ready before</text><text x=\"200\" y=\"84\" fill=\"#F5F3EC\" font-size=\"9\" text-anchor=\"start\" class=\"vx-t\">the meeting</text><text x=\"200\" y=\"104\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">AUTO-GENERATED</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 03 of 05</span><em class=\"live\">Live</em></div><h3>Report generation</h3><p>Meeting packs and adoption reports are generated automatically ahead of each review, so the document is ready before the meeting starts.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"70\" y=\"26\" width=\"238\" height=\"34\" fill=\"#2F4E6D\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><text x=\"78\" y=\"47\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Which schemes may lapse?</text><rect x=\"14\" y=\"74\" width=\"230\" height=\"50\" fill=\"#9BB3CC\" stroke=\"#F5F3EC\" stroke-width=\"1\" class=\"\"/><text x=\"22\" y=\"94\" fill=\"#111\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">3 schemes below 20% utilisation;</text><text x=\"22\" y=\"110\" fill=\"#111\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">AMRUT 2.0 at highest risk.</text><text x=\"14\" y=\"150\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">ANSWERED FROM LIVE DATA, IN THE ROOM</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 04 of 05</span><em class=\"wip\">In progress</em></div><h3>AI assistant</h3><p>A command-centre assistant answers questions about any scheme, budget line or ULB from live data, so a question in a review is answered on the spot.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><text x=\"16\" y=\"30\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">Scheme</text><rect x=\"110\" y=\"18\" width=\"196\" height=\"20\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.6\" class=\"\"/><text x=\"118\" y=\"32\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">AMRUT 2.0</text><text x=\"16\" y=\"60\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">ULB</text><rect x=\"110\" y=\"48\" width=\"196\" height=\"20\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.6\" class=\"\"/><text x=\"118\" y=\"62\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Cuttack MC</text><text x=\"16\" y=\"90\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">Expenditure (\u20b9 Cr)</text><rect x=\"110\" y=\"78\" width=\"196\" height=\"20\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.6\" class=\"\"/><text x=\"118\" y=\"92\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">12.48</text><text x=\"16\" y=\"120\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">Month</text><rect x=\"110\" y=\"108\" width=\"196\" height=\"20\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.6\" class=\"\"/><text x=\"118\" y=\"122\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Sep 2026</text><rect x=\"206\" y=\"140\" width=\"100\" height=\"24\" fill=\"#B9C4B3\" stroke=\"#B9C4B3\" stroke-width=\"1\" class=\"\"/><text x=\"256\" y=\"156\" fill=\"#111\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">Validate &amp; submit</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 05 of 05</span><em class=\"live\">Live</em></div><h3>Nodal officer data entry</h3><p>A structured workflow lets ULB finance officers keep scheme-level expenditure current without a spreadsheet template, keeping everyone&#x27;s numbers accurate in near real time.</p></div></article></div>\n  </div></div>\n  <div class=\"sec px-i\"><div class=\"wrap\"><div class=\"ix\"><div class=\"ix-h\"><span class=\"eyebrow\">Impact</span><b class=\"ix-big\">\u20b910,000 Cr+</b><p>governed across 36 schemes at Odisha HUDD, weekly review cadence since May 2026</p></div><div class=\"ix-body\"><div class=\"ix-tiles\"><div><b>36</b><span>schemes tracked</span></div><div><b>60</b><span>users across HUDD and ULBs</span></div><div><b>6.7%</b><span>utilisation, visible live</span></div><div><b>Weekly</b><span>review, no spreadsheet chase</span></div></div><p class=\"ix-note\">Live since May 2026 (V1.0 and V1.1) with the Housing and Urban Development Department, Government of Odisha.</p></div></div></div></div>\n  <div class=\"sec white\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">Who it serves</span><h2 class=\"h-md\">Built for the people who use it every day.</h2></div>\n    <div class=\"ux-grid\"><div class=\"ux\"><b>Department leadership</b><span>ACS and HUDD leadership setting direction</span><p>A high-level read on financial health, utilisation and district-by-district comparison</p><em>Weekly, ahead of reviews</em></div><div class=\"ux\"><b>Programme team</b><span>TASU and the programme management unit</span><p>Implementation progress, early sight of bottlenecks and verification of submissions</p><em>Daily monitoring</em></div><div class=\"ux\"><b>Finance and nodal officers</b><span>ULB officers entering data</span><p>A structured way to upload, validate and maintain expenditure data as it happens</p><em>Daily data entry</em></div><div class=\"ux\"><b>Sponsor</b><span>HUDD, Government of Odisha</span><p>Departmental accountability and a transparent, defensible expenditure record</p><em>Ongoing oversight</em></div></div>\n    <div class=\"io\">\n      <div class=\"io-c\"><span class=\"eyebrow\">Reads from</span><div class=\"io-chips\"><i>IFMS actuals</i><i>HRMS</i><i>Scheme and budget allocations</i><i>KPI submissions</i><i>TASU action items</i><i>Utilisation certificates</i><i>DPR and milestones</i></div></div>\n      <div class=\"io-core\"><span>AirawatOS</span><b>{NAME}</b></div>\n      <div class=\"io-c\"><span class=\"eyebrow\">Generates</span><div class=\"io-chips g\"><i>HUDD dashboard</i><i>KPI review console</i><i>Auto-reports</i><i>WhatsApp nudges</i></div></div>\n      <p class=\"io-ext\">Reads from IFMS and HRMS as systems of record, alongside the approval chain and TASU workflow.</p>\n    </div>\n    <div class=\"st\"><div><span class=\"eyebrow\">Where it stands</span><ul><li>V1.0 and V1.1 live in production since May 2026</li><li>60 users across HUDD and ULBs</li><li>Over \u20b910,000 Cr tracked across 36 schemes</li></ul></div><div><span class=\"eyebrow\">Next up</span><ul class=\"n\"><li>Agentic AI layer and AI assistant</li><li>WhatsApp integration and notifications</li><li>Expansion to ULB-level users</li></ul></div></div>\n  </div></div>\n</div>", "air-quality": "<div class=\"px\" data-t=\"aq\">\n  <div class=\"sec px-a\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">How it works</span><h2 class=\"h-md\">What it does for you, in plain terms.</h2></div>\n    <div class=\"hw\"><div class=\"hw-top\"><div class=\"hw-offer\"><span class=\"eyebrow\">The main offering</span><p>Turns air quality readings into action: a checked, fine-grained map of where pollution is, where it comes from and what tomorrow looks like, with the right fix sent to the field.</p></div>\n      <div class=\"hw-who\"><span class=\"eyebrow\">Who it is for</span><p>Pollution control boards, environment departments and municipal field teams.</p></div></div>\n      <div class=\"hw-use\"><span class=\"eyebrow\">How it is used</span><ol><li><span>1</span><b>Bring in every sensor</b><small>low-cost, regulatory, satellite and weather data</small></li><li><span>2</span><b>Trust the signal</b><small>8 automatic quality checks on every reading</small></li><li><span>3</span><b>Act on the source</b><small>an AI-recommended SOP goes to a field officer</small></li><li><span>4</span><b>Close with proof</b><small>a geo-tagged report ties the action to the alert</small></li></ol></div>\n      <div class=\"hw-helps\"><span class=\"eyebrow\">What it helps with</span><ul><li>Hotspots found at 500 m, not city averages</li><li>Action a day ahead of bad air</li><li>Clear accountability for every alert</li><li>Evidence for policy and reporting</li></ul></div></div>\n    <div class=\"px-intro\" style=\"margin-top:clamp(40px,5vw,64px)\"><span class=\"eyebrow\">What it will be</span><p class=\"lead\">Moves air quality from monitoring to accountable action: every sensor source is validated, pollution is mapped and forecast with its likely source, and a source-specific SOP is dispatched to the field and closed with evidence.</p></div>\n    <ol class=\"px-flow\"><li><span>01</span><b>Ingest</b><small>every sensor source</small></li><li><span>02</span><b>Validate</b><small>8 automated QA checks</small></li><li><span>03</span><b>Forecast and apportion</b><small>tomorrow, and the source</small></li><li><span>04</span><b>Dispatch SOP</b><small>to the field, to closure</small></li></ol>\n    <div class=\"sec-head\" style=\"margin-top:clamp(40px,5vw,64px)\"><span class=\"eyebrow\">Solution modules</span><h2 class=\"h-md\">5 tiers, composed per deployment.</h2><p class=\"lead\" style=\"max-width:64ch\">Take one tier or all of them. Each tier works on its own and every tier shares the same foundation, so modules can be added later without a rebuild.</p></div>\n    <div class=\"tm\"><div class=\"tm-t\" style=\"--i:0\"><div class=\"tm-h\"><span>Tier 1</span><b>Ingestion</b></div><div class=\"tm-c\"><div><b>Unified sensor API</b><small>low-cost, CAAQMS, third-party, met, synthetic</small></div><div><b>Spatio-temporal tagging</b><small>every reading, placed in time</small></div><div><b>Geo-reference IDs</b><small>signal tied to location</small></div></div></div><div class=\"tm-t\" style=\"--i:1\"><div class=\"tm-h\"><span>Tier 2</span><b>Validation</b></div><div class=\"tm-c\"><div><b>8 automated QA checks</b><small>before any signal drives action</small></div><div><b>Confidence scoring</b><small>how much to trust a reading</small></div><div><b>Gap-filling</b><small>coverage where sensors thin out</small></div></div></div><div class=\"tm-t\" style=\"--i:2\"><div class=\"tm-h\"><span>Tier 3</span><b>Intelligence</b></div><div class=\"tm-c\"><div><b>PM2.5 interpolation</b><small>at a 500 m grid</small></div><div><b>Source apportionment</b><small>where pollution comes from</small></div><div><b>24\u201348 hour forecasting</b><small>tomorrow&#x27;s air, today</small></div><div><b>Exceedance detection</b><small>when a limit is crossed</small></div></div></div><div class=\"tm-t\" style=\"--i:3\"><div class=\"tm-h\"><span>Tier 4</span><b>Alert Engine</b></div><div class=\"tm-c\"><div><b>Threshold alerts</b><small>tuned to standards</small></div><div><b>CPCB-aligned SOP triggers</b><small>the right action for the level</small></div><div><b>Ward and zone mapping</b><small>action, located</small></div></div></div><div class=\"tm-t\" style=\"--i:4\"><div class=\"tm-h\"><span>Tier 5</span><b>Dispatch</b></div><div class=\"tm-c\"><div><b>Geo-tagged SOP dispatch</b><small>to the field officer</small></div><div><b>Field-evidence app</b><small>proof the action happened</small></div><div><b>SLA tracking to closure</b><small>response, accounted for</small></div></div></div></div>\n  </div></div>\n  <div class=\"sec white px-f\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">Features</span><h2 class=\"h-md\">What it does, feature by feature.</h2><p class=\"px-count\"><b>1</b> live \u00b7 <b>5</b> in progress</p></div>\n    <div class=\"fx-grid\"><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"20\" y=\"20\" width=\"280\" height=\"140\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.2\"/><text x=\"26\" y=\"33\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">SuperAdmin</text><rect x=\"42\" y=\"38\" width=\"236\" height=\"104\" fill=\"none\" stroke=\"#C9A273\" stroke-width=\"1.2\"/><text x=\"48\" y=\"51\" fill=\"#C9A273\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">TechAdmin</text><rect x=\"64\" y=\"56\" width=\"192\" height=\"68\" fill=\"none\" stroke=\"#9BB3CC\" stroke-width=\"1.2\"/><text x=\"70\" y=\"69\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">Senior officer</text><rect x=\"86\" y=\"74\" width=\"148\" height=\"32\" fill=\"none\" stroke=\"#B9C4B3\" stroke-width=\"1.2\"/><text x=\"92\" y=\"87\" fill=\"#B9C4B3\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">Field officer</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 01 of 06</span><em class=\"live\">Live</em></div><h3>Role-based access</h3><p>SuperAdmin, TechAdmin, senior officer and field officer each get a scoped view, so nobody sees more configuration than their role needs.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><path d=\"M20 40 C80 10 180 30 230 20 C290 40 300 120 260 150 C200 170 90 168 40 140 C10 110 14 70 20 40Z\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-opacity=\".6\"/><circle cx=\"110\" cy=\"80\" r=\"30\" fill=\"#C99AA2\" fill-opacity=\"0.12\"/><circle cx=\"110\" cy=\"80\" r=\"21\" fill=\"#C99AA2\" fill-opacity=\"0.27\"/><circle cx=\"110\" cy=\"80\" r=\"12\" fill=\"#C99AA2\" fill-opacity=\"0.42\"/><circle cx=\"200\" cy=\"110\" r=\"22\" fill=\"#C9A273\" fill-opacity=\"0.12\"/><circle cx=\"200\" cy=\"110\" r=\"13\" fill=\"#C9A273\" fill-opacity=\"0.27\"/><circle cx=\"200\" cy=\"110\" r=\"4\" fill=\"#C9A273\" fill-opacity=\"0.42\"/><circle cx=\"240\" cy=\"60\" r=\"14\" fill=\"#B9C4B3\" fill-opacity=\"0.12\"/><circle cx=\"240\" cy=\"60\" r=\"5\" fill=\"#B9C4B3\" fill-opacity=\"0.27\"/><circle cx=\"240\" cy=\"60\" r=\"-4\" fill=\"#B9C4B3\" fill-opacity=\"0.42\"/><rect x=\"57\" y=\"57\" width=\"6\" height=\"6\" fill=\"#F5F3EC\"/><rect x=\"147\" y=\"47\" width=\"6\" height=\"6\" fill=\"#F5F3EC\"/><rect x=\"177\" y=\"137\" width=\"6\" height=\"6\" fill=\"#F5F3EC\"/><rect x=\"87\" y=\"127\" width=\"6\" height=\"6\" fill=\"#F5F3EC\"/><rect x=\"257\" y=\"97\" width=\"6\" height=\"6\" fill=\"#F5F3EC\"/><text x=\"110\" y=\"84\" fill=\"#111\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">hotspot</text><text x=\"20\" y=\"172\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">LIVE \u00b7 HISTORY \u00b7 FORECAST LAYERS</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 02 of 06</span><em class=\"wip\">In progress</em></div><h3>Map view and analytics</h3><p>Live and historical readings, the pollution map, hotspot clusters and forecast layers sit on one map, from what&#x27;s happening now to what&#x27;s coming next.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"14\" y=\"18\" width=\"292\" height=\"28\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.5\" class=\"\"/><text x=\"22\" y=\"36\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Kalyanpur \u00b7 road dust</text><rect x=\"226\" y=\"25\" width=\"72\" height=\"14\" fill=\"#9BB3CC\"/><text x=\"262\" y=\"35\" fill=\"#111\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">Assigned</text><rect x=\"14\" y=\"54\" width=\"292\" height=\"28\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.5\" class=\"\"/><text x=\"22\" y=\"72\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Panki \u00b7 biomass burning</text><rect x=\"226\" y=\"61\" width=\"72\" height=\"14\" fill=\"#C9A273\"/><text x=\"262\" y=\"71\" fill=\"#111\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">In progress</text><rect x=\"14\" y=\"90\" width=\"292\" height=\"28\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.5\" class=\"\"/><text x=\"22\" y=\"108\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Ward 7 \u00b7 construction</text><rect x=\"226\" y=\"97\" width=\"72\" height=\"14\" fill=\"#C99AA2\"/><text x=\"262\" y=\"107\" fill=\"#111\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">Verify</text><rect x=\"14\" y=\"126\" width=\"292\" height=\"28\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"0.5\" class=\"\"/><text x=\"22\" y=\"144\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Naubasta \u00b7 traffic</text><rect x=\"226\" y=\"133\" width=\"72\" height=\"14\" fill=\"#B9C4B3\"/><text x=\"262\" y=\"143\" fill=\"#111\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">Closed</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 03 of 06</span><em class=\"wip\">In progress</em></div><h3>Issue dashboard</h3><p>Senior officers see every open alert, its status, the likely source and the recommended remedy in one working queue.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><path d=\"M50 50 l26 15 v30 l-26 15 l-26 -15 v-30z\" fill=\"#2F4E6D\" stroke=\"#9BB3CC\"/><text x=\"50\" y=\"84\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">AI agent</text><text x=\"16\" y=\"140\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">wind NE \u00b7 land use \u00b7 signal timing</text><path d=\"M80 80 H128\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.4\" class=\"vx-flow\"/><rect x=\"124\" y=\"50\" width=\"108\" height=\"60\" fill=\"#1C2A38\" stroke=\"#C99AA2\" stroke-width=\"1\" class=\"\"/><text x=\"130\" y=\"68\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">SOP-07 road dust</text><text x=\"130\" y=\"84\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">water sprinkling</text><text x=\"130\" y=\"98\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">reasoning attached</text><path d=\"M232 80 H258\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.4\" class=\"vx-flow\"/><circle cx=\"280\" cy=\"70\" r=\"10\" fill=\"#B9C4B3\"/><path d=\"M262 104 a18 14 0 0 1 36 0z\" fill=\"#B9C4B3\"/><text x=\"280\" y=\"124\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">field officer</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 04 of 06</span><em class=\"wip\">In progress</em></div><h3>SOP recommendation</h3><p>An AI agent reads the evidence behind an alert (wind, signal timing, land use) and assigns a source-specific SOP to a ground officer, with the reasoning attached.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"14\" y=\"22\" width=\"120\" height=\"96\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><polyline points=\"14,104 48,70 72,92 96,62 134,100\" fill=\"none\" stroke=\"#B9C4B3\" stroke-width=\"1.4\"/><circle cx=\"108\" cy=\"44\" r=\"8\" fill=\"#C9A273\" fill-opacity=\".7\"/><text x=\"14\" y=\"136\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">SOP-07 \u00b7 GEO-TAGGED</text><rect x=\"150\" y=\"30\" width=\"156\" height=\"22\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><text x=\"158\" y=\"44\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Linked to alert #A-3391</text><path d=\"M286 41 l5 5 l9 -10\" fill=\"none\" stroke=\"#B9C4B3\" stroke-width=\"2\" class=\"vx-tick\" style=\"--d:0.0s\"/><rect x=\"150\" y=\"60\" width=\"156\" height=\"22\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><text x=\"158\" y=\"74\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">GPS at source</text><path d=\"M286 71 l5 5 l9 -10\" fill=\"none\" stroke=\"#B9C4B3\" stroke-width=\"2\" class=\"vx-tick\" style=\"--d:0.3s\"/><rect x=\"150\" y=\"90\" width=\"156\" height=\"22\" fill=\"#1C2A38\" stroke=\"#9BB3CC\" stroke-width=\"1\" class=\"\"/><text x=\"158\" y=\"104\" fill=\"#F5F3EC\" font-size=\"8\" text-anchor=\"start\" class=\"vx-t\">Before / after photos</text><path d=\"M286 101 l5 5 l9 -10\" fill=\"none\" stroke=\"#B9C4B3\" stroke-width=\"2\" class=\"vx-tick\" style=\"--d:0.6s\"/><g class=\"vx-stamp\"><rect x=\"186\" y=\"128\" width=\"120\" height=\"26\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.5\"/><text x=\"246\" y=\"145\" fill=\"#C99AA2\" font-size=\"9\" text-anchor=\"middle\" class=\"vx-t\">CLOSED WITH PROOF</text></g></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 05 of 06</span><em class=\"wip\">In progress</em></div><h3>Verified report generation</h3><p>Every completed SOP produces a geo-tagged evidence report tied back to the original alert, so closed comes with proof.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><text x=\"16\" y=\"35\" fill=\"#F5F3EC\" font-size=\"9\" text-anchor=\"start\" class=\"vx-t\">Sensors</text><rect x=\"120\" y=\"24\" width=\"30\" height=\"16\" rx=\"8\" fill=\"#B9C4B3\" stroke=\"#9BB3CC\"/><circle cx=\"142\" cy=\"32\" r=\"6\" fill=\"#F5F3EC\"/><line x1=\"176\" y1=\"32\" x2=\"300\" y2=\"32\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><circle cx=\"190\" cy=\"32\" r=\"5\" fill=\"#C99AA2\"/><text x=\"16\" y=\"69\" fill=\"#F5F3EC\" font-size=\"9\" text-anchor=\"start\" class=\"vx-t\">Interventions</text><rect x=\"120\" y=\"58\" width=\"30\" height=\"16\" rx=\"8\" fill=\"#B9C4B3\" stroke=\"#9BB3CC\"/><circle cx=\"142\" cy=\"66\" r=\"6\" fill=\"#F5F3EC\"/><line x1=\"176\" y1=\"66\" x2=\"300\" y2=\"66\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><circle cx=\"218\" cy=\"66\" r=\"5\" fill=\"#C99AA2\"/><text x=\"16\" y=\"103\" fill=\"#F5F3EC\" font-size=\"9\" text-anchor=\"start\" class=\"vx-t\">Alerts</text><rect x=\"120\" y=\"92\" width=\"30\" height=\"16\" rx=\"8\" fill=\"#22354A\" stroke=\"#9BB3CC\"/><circle cx=\"128\" cy=\"100\" r=\"6\" fill=\"#F5F3EC\"/><line x1=\"176\" y1=\"100\" x2=\"300\" y2=\"100\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><circle cx=\"246\" cy=\"100\" r=\"5\" fill=\"#C99AA2\"/><text x=\"16\" y=\"137\" fill=\"#F5F3EC\" font-size=\"9\" text-anchor=\"start\" class=\"vx-t\">Users</text><rect x=\"120\" y=\"126\" width=\"30\" height=\"16\" rx=\"8\" fill=\"#B9C4B3\" stroke=\"#9BB3CC\"/><circle cx=\"142\" cy=\"134\" r=\"6\" fill=\"#F5F3EC\"/><line x1=\"176\" y1=\"134\" x2=\"300\" y2=\"134\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><circle cx=\"274\" cy=\"134\" r=\"5\" fill=\"#C99AA2\"/><text x=\"16\" y=\"170\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">NEW ULB, NO CUSTOM BUILD</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 06 of 06</span><em class=\"wip\">In progress</em></div><h3>Configurator</h3><p>Sensors, interventions, alerts and users are managed from one surface, so a new ULB comes on board without a custom build.</p></div></article></div>\n  </div></div>\n  <div class=\"sec px-i\"><div class=\"wrap\"><div class=\"ix\"><div class=\"ix-h\"><span class=\"eyebrow\">Impact</span><b class=\"ix-big\">198 sensors</b><p>across Kanpur, Delhi and Lucknow, quality-checked before they drive action</p></div><div class=\"ix-body\"><div class=\"ix-tiles\"><div><b>500 m</b><span>PM2.5 grid</span></div><div><b>24\u201348 h</b><span>forecast horizon</span></div><div><b>8</b><span>automated QA checks</span></div><div><b>3</b><span>cities in pilot</span></div></div><p class=\"ix-note\">Pilots run with IIT Kanpur, IBM and the Delhi Environment Department.</p></div></div></div></div>\n  <div class=\"sec white\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">Who it serves</span><h2 class=\"h-md\">Built for the people who use it every day.</h2></div>\n    <div class=\"ux-grid\"><div class=\"ux\"><b>Field officers</b><span>Ground staff executing SOPs on pollution sources</span><p>A source-tagged task with exact location, a deadline and an evidence checklist</p><em>Daily, on the mobile app</em></div><div class=\"ux\"><b>Senior officers</b><span>Reviewers working the issue dashboard</span><p>Alert status, a detailed source analysis and a way to verify resolution before closure</p><em>Daily review</em></div><div class=\"ux\"><b>Platform administrators</b><span>The technical team supporting each deployment</span><p>Sensor, intervention and user management through one configurator</p><em>Continuous</em></div><div class=\"ux\"><b>Department leadership</b><span>MoHUA and ULB sponsors</span><p>A city-wide air quality trend and a clear accountability record behind it</p><em>Periodic review</em></div></div>\n    <div class=\"io\">\n      <div class=\"io-c\"><span class=\"eyebrow\">Reads from</span><div class=\"io-chips\"><i>Low-cost sensors</i><i>CAAQMS</i><i>CPCB</i><i>Airveda, Aurassure</i><i>Meteorological data</i><i>Satellite AOD</i><i>Traffic and met forecasts</i></div></div>\n      <div class=\"io-core\"><span>AirawatOS</span><b>{NAME}</b></div>\n      <div class=\"io-c\"><span class=\"eyebrow\">Generates</span><div class=\"io-chips g\"><i>AQ governance map</i><i>Alert console</i><i>SOP dispatch</i><i>Field-evidence app</i></div></div>\n      <p class=\"io-ext\">Works alongside SOP dispatch workflows, pollution-board systems and the grievance bridge for field action.</p>\n    </div>\n    <div class=\"st\"><div><span class=\"eyebrow\">Where it stands</span><ul><li>Model improvements: forecasting, source pinpointing, apportionment</li><li>Traffic, fire and grievance data layers being added</li><li>Agentic workflow upgrades and mobile app build</li></ul></div><div><span class=\"eyebrow\">Next up</span><ul class=\"n\"><li>Ground-truthing and calibration of model outputs</li><li>Deployment in Kanpur after workflow ground-truthing</li><li>Customisation and rollout for Lucknow and Delhi</li></ul></div></div>\n  </div></div>\n</div>"};
PX["beneficiary-intelligence"] = "<div class=\"px\" data-t=\"bi\">\n  <div class=\"sec px-a\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">How it works</span><h2 class=\"h-md\">What it does for you, in plain terms.</h2></div>\n    <div class=\"hw\"><div class=\"hw-top\"><div class=\"hw-offer\"><span class=\"eyebrow\">The main offering</span><p>An explainable prosperity index for every household, so each scheme reaches the families that need it. Built on the state&#x27;s own records using proprietary classical machine learning.</p></div>\n      <div class=\"hw-who\"><span class=\"eyebrow\">Who it is for</span><p>State governments with a social or family registry, their planning and welfare departments, and the departments that run schemes.</p></div></div>\n      <div class=\"hw-use\"><span class=\"eyebrow\">How it is used</span><ol><li><span>1</span><b>Connect</b><small>records as they are, inside the state&#x27;s own data centre</small></li><li><span>2</span><b>Score</b><small>an explainable prosperity index, with the reasons behind every score</small></li><li><span>3</span><b>Target beneficiaries</b><small>the households each scheme should reach, district by district</small></li><li><span>4</span><b>Track impact</b><small>households moving between bands as records change</small></li></ol></div>\n      <div class=\"hw-helps\"><span class=\"eyebrow\">What it helps with</span><ul><li>Scores that stay current as records change, from a model that keeps learning</li><li>Benefits that reach the households that need them: fewer ineligible beneficiaries, and fewer eligible families missed</li><li>Decisions officers can explain and defend</li><li>Beneficiary targeting that is harder to game than self-declaration and more current than door-to-door surveys</li></ul></div></div>\n    <div class=\"px-intro\" style=\"margin-top:clamp(40px,5vw,64px)\"><span class=\"eyebrow\">What it will be</span><p class=\"lead\">Turns the records a state already holds into one living picture of household prosperity and vulnerability. The score updates as records change, so the state tracks conditions over time instead of waiting for the next survey, and every result traces back to its source. Next, beneficiary lists can be compared with the score to flag benefits that may be misdirected and households no scheme reaches. It can be taken by any state with a social registry.</p></div>\n    <ol class=\"px-flow\"><li><span>01</span><b>Connect</b><small>records as they are</small></li><li><span>02</span><b>Score</b><small>an explainable prosperity index</small></li><li><span>03</span><b>Target beneficiaries</b><small>the households each scheme should reach</small></li><li><span>04</span><b>Track impact</b><small>households moving between bands as records change</small></li></ol>\n    <div class=\"sec-head\" style=\"margin-top:clamp(40px,5vw,64px)\"><span class=\"eyebrow\">Solution modules</span><h2 class=\"h-md\">3 tiers, each building on the last.</h2><p class=\"lead\" style=\"max-width:64ch\">Static Foundation scores the state's records once. Responsive keeps the scores current on a set schedule, with a way to question a score. Fully dynamic updates them as records change.</p></div>\n    <div class=\"tm\"><div class=\"tm-t\" style=\"--i:0\"><div class=\"tm-h\"><span>Tier 1</span><b>Static Foundation</b></div><div class=\"tm-c\"><div><b>Jumpstart</b><small>set-up on the state&#x27;s data</small></div><div><b>Data ingestion</b><small>five data sets, loaded once</small></div><div><b>Model training</b><small>the score trained on the state&#x27;s own records</small></div><div><b>API and dashboard</b><small>scores for officers and for other systems</small></div><div><b>Support</b><small>base round-the-clock retainer</small></div></div></div><div class=\"tm-t\" style=\"--i:1\"><div class=\"tm-h\"><span>Tier 2</span><b>Responsive</b></div><div class=\"tm-c\"><div><b>Everything in Static Foundation</b><small>all of tier 1, plus:</small></div><div><b>Appeals procedure</b><small>a set way to question a score</small></div><div><b>Refresh module</b><small>scores updated every quarter</small></div><div><b>Retrain module</b><small>the model retrained every six months</small></div></div></div><div class=\"tm-t\" style=\"--i:2\"><div class=\"tm-h\"><span>Tier 3</span><b>Fully dynamic</b></div><div class=\"tm-c\"><div><b>Everything in Responsive</b><small>all of tier 2, plus:</small></div><div><b>Dashboard assistant</b><small>questions answered inside the dashboard</small></div><div><b>Field app</b><small>for officers in the field</small></div><div><b>Event-based refresh</b><small>scores updated as records change</small></div><div><b>Drift-driven retrain</b><small>the model retrained when the data shifts</small></div></div></div></div>\n  </div></div>\n  <div class=\"sec white px-f\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">Features</span><h2 class=\"h-md\">What it does, feature by feature.</h2><p class=\"px-count\"><b>4</b> live</p></div>\n    <div class=\"fx-grid\"><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"14\" y=\"14\" width=\"292\" height=\"40\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"1\"/><text x=\"22\" y=\"28\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">THE STATE'S CRITERIA</text><text x=\"22\" y=\"44\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">CUT-OFFS</text><line x1=\"96\" y1=\"38\" x2=\"300\" y2=\"38\" stroke=\"#9BB3CC\" stroke-opacity=\".5\"/><path d=\"M138 30 l0 16\" stroke=\"#F5F3EC\" stroke-width=\"1.6\" class=\"vx-tick\" style=\"--d:0.00s\"/><circle cx=\"138\" cy=\"30\" r=\"3\" fill=\"#F5F3EC\"/><path d=\"M180 30 l0 16\" stroke=\"#F5F3EC\" stroke-width=\"1.6\" class=\"vx-tick\" style=\"--d:0.15s\"/><circle cx=\"180\" cy=\"30\" r=\"3\" fill=\"#F5F3EC\"/><path d=\"M222 30 l0 16\" stroke=\"#F5F3EC\" stroke-width=\"1.6\" class=\"vx-tick\" style=\"--d:0.30s\"/><circle cx=\"222\" cy=\"30\" r=\"3\" fill=\"#F5F3EC\"/><path d=\"M264 30 l0 16\" stroke=\"#F5F3EC\" stroke-width=\"1.6\" class=\"vx-tick\" style=\"--d:0.45s\"/><circle cx=\"264\" cy=\"30\" r=\"3\" fill=\"#F5F3EC\"/><circle cx=\"222\" cy=\"30\" r=\"4\" fill=\"#C99AA2\" class=\"vx-pulse\"/><text x=\"14\" y=\"73\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">BANDS</text><rect x=\"97\" y=\"62\" width=\"40\" height=\"16\" fill=\"#9A5B6A\" class=\"vx-grow\" style=\"--d:0.0s\"/><rect x=\"139\" y=\"62\" width=\"40\" height=\"16\" fill=\"#C99AA2\" class=\"vx-grow\" style=\"--d:0.1s\"/><rect x=\"181\" y=\"62\" width=\"40\" height=\"16\" fill=\"#C9A273\" class=\"vx-grow\" style=\"--d:0.2s\"/><rect x=\"223\" y=\"62\" width=\"40\" height=\"16\" fill=\"#B9C4B3\" class=\"vx-grow\" style=\"--d:0.3s\"/><rect x=\"265\" y=\"62\" width=\"40\" height=\"16\" fill=\"#7E9A86\" class=\"vx-grow\" style=\"--d:0.4s\"/><text x=\"14\" y=\"98\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">INDICATOR 1</text><rect x=\"97\" y=\"88\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.10\" class=\"vx-grow\" style=\"--d:0.50s\"/><rect x=\"139\" y=\"88\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.21\" class=\"vx-grow\" style=\"--d:0.55s\"/><rect x=\"181\" y=\"88\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.35\" class=\"vx-grow\" style=\"--d:0.60s\"/><rect x=\"223\" y=\"88\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.52\" class=\"vx-grow\" style=\"--d:0.65s\"/><rect x=\"265\" y=\"88\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.66\" class=\"vx-grow\" style=\"--d:0.70s\"/><text x=\"14\" y=\"118\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">INDICATOR 2 ▼</text><rect x=\"97\" y=\"108\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.63\" class=\"vx-grow\" style=\"--d:0.60s\"/><rect x=\"139\" y=\"108\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.49\" class=\"vx-grow\" style=\"--d:0.65s\"/><rect x=\"181\" y=\"108\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.35\" class=\"vx-grow\" style=\"--d:0.70s\"/><rect x=\"223\" y=\"108\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.21\" class=\"vx-grow\" style=\"--d:0.75s\"/><rect x=\"265\" y=\"108\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.10\" class=\"vx-grow\" style=\"--d:0.80s\"/><text x=\"14\" y=\"138\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">INDICATOR 3</text><rect x=\"97\" y=\"128\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.14\" class=\"vx-grow\" style=\"--d:0.70s\"/><rect x=\"139\" y=\"128\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.24\" class=\"vx-grow\" style=\"--d:0.75s\"/><rect x=\"181\" y=\"128\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.39\" class=\"vx-grow\" style=\"--d:0.80s\"/><rect x=\"223\" y=\"128\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.49\" class=\"vx-grow\" style=\"--d:0.85s\"/><rect x=\"265\" y=\"128\" width=\"40\" height=\"14\" fill=\"#9BB3CC\" fill-opacity=\"0.63\" class=\"vx-grow\" style=\"--d:0.90s\"/><rect x=\"10\" y=\"105\" width=\"300\" height=\"20\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.2\" class=\"vx-flow\"/><text x=\"14\" y=\"160\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">EACH BAND PROFILED, INDICATOR BY INDICATOR</text><text x=\"306\" y=\"160\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"end\" class=\"vx-t\">ANY NUMBER OF BANDS</text><text x=\"14\" y=\"174\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">▼ A SIGNAL THAT FALLS AS THE SCORE RISES</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 01 of 04</span><em class=\"live\">Live</em></div><h3>Bands set to the state&#x27;s own criteria, with a profile of each</h3><p>Every scored household is placed in prosperity bands that follow the state&#x27;s own way of categorising households: the number of bands, their cut-offs and their names. The demonstration uses five, from Struggling to Prosperous, with the share in the priority bands. Every indicator is then recomputed for each band, so officers see what a struggling or a prosperous household looks like, and which signals pull a score down. Households with too few records are counted, not guessed.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><text x=\"14\" y=\"22\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">ONE BAR PER DISTRICT, ORDERED BY AVERAGE SCORE</text><text x=\"14\" y=\"42\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">STATE</text><rect x=\"80.0\" y=\"32\" width=\"43.0\" height=\"13\" fill=\"#9A5B6A\" class=\"vx-grow\" style=\"--d:0.00s\"/><rect x=\"124.0\" y=\"32\" width=\"51.8\" height=\"13\" fill=\"#C99AA2\" class=\"vx-grow\" style=\"--d:0.04s\"/><rect x=\"176.8\" y=\"32\" width=\"56.2\" height=\"13\" fill=\"#C9A273\" class=\"vx-grow\" style=\"--d:0.08s\"/><rect x=\"234.0\" y=\"32\" width=\"38.6\" height=\"13\" fill=\"#B9C4B3\" class=\"vx-grow\" style=\"--d:0.12s\"/><rect x=\"273.6\" y=\"32\" width=\"25.4\" height=\"13\" fill=\"#7E9A86\" class=\"vx-grow\" style=\"--d:0.16s\"/><line x1=\"14\" y1=\"50\" x2=\"306\" y2=\"50\" stroke=\"#9BB3CC\" stroke-opacity=\".6\" class=\"vx-flow\"/><circle cx=\"205\" cy=\"38\" r=\"4\" fill=\"#F5F3EC\" class=\"vx-pulse\"/><text x=\"14\" y=\"63\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">DISTRICT A</text><rect x=\"80.0\" y=\"53\" width=\"21.0\" height=\"13\" fill=\"#9A5B6A\" class=\"vx-grow\" style=\"--d:0.08s\"/><rect x=\"102.0\" y=\"53\" width=\"38.6\" height=\"13\" fill=\"#C99AA2\" class=\"vx-grow\" style=\"--d:0.12s\"/><rect x=\"141.6\" y=\"53\" width=\"65.0\" height=\"13\" fill=\"#C9A273\" class=\"vx-grow\" style=\"--d:0.16s\"/><rect x=\"207.6\" y=\"53\" width=\"51.8\" height=\"13\" fill=\"#B9C4B3\" class=\"vx-grow\" style=\"--d:0.20s\"/><rect x=\"260.4\" y=\"53\" width=\"38.6\" height=\"13\" fill=\"#7E9A86\" class=\"vx-grow\" style=\"--d:0.24s\"/><text x=\"14\" y=\"84\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">DISTRICT B</text><rect x=\"80.0\" y=\"74\" width=\"29.8\" height=\"13\" fill=\"#9A5B6A\" class=\"vx-grow\" style=\"--d:0.16s\"/><rect x=\"110.8\" y=\"74\" width=\"47.4\" height=\"13\" fill=\"#C99AA2\" class=\"vx-grow\" style=\"--d:0.20s\"/><rect x=\"159.2\" y=\"74\" width=\"65.0\" height=\"13\" fill=\"#C9A273\" class=\"vx-grow\" style=\"--d:0.24s\"/><rect x=\"225.2\" y=\"74\" width=\"43.0\" height=\"13\" fill=\"#B9C4B3\" class=\"vx-grow\" style=\"--d:0.28s\"/><rect x=\"269.2\" y=\"74\" width=\"29.8\" height=\"13\" fill=\"#7E9A86\" class=\"vx-grow\" style=\"--d:0.32s\"/><text x=\"14\" y=\"105\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">DISTRICT C</text><rect x=\"80.0\" y=\"95\" width=\"47.4\" height=\"13\" fill=\"#9A5B6A\" class=\"vx-grow\" style=\"--d:0.24s\"/><rect x=\"128.4\" y=\"95\" width=\"65.0\" height=\"13\" fill=\"#C99AA2\" class=\"vx-grow\" style=\"--d:0.28s\"/><rect x=\"194.4\" y=\"95\" width=\"51.8\" height=\"13\" fill=\"#C9A273\" class=\"vx-grow\" style=\"--d:0.32s\"/><rect x=\"247.2\" y=\"95\" width=\"29.8\" height=\"13\" fill=\"#B9C4B3\" class=\"vx-grow\" style=\"--d:0.36s\"/><rect x=\"278.0\" y=\"95\" width=\"21.0\" height=\"13\" fill=\"#7E9A86\" class=\"vx-grow\" style=\"--d:0.40s\"/><text x=\"14\" y=\"126\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">DISTRICT D</text><rect x=\"80.0\" y=\"116\" width=\"65.0\" height=\"13\" fill=\"#9A5B6A\" class=\"vx-grow\" style=\"--d:0.32s\"/><rect x=\"146.0\" y=\"116\" width=\"56.2\" height=\"13\" fill=\"#C99AA2\" class=\"vx-grow\" style=\"--d:0.36s\"/><rect x=\"203.2\" y=\"116\" width=\"47.4\" height=\"13\" fill=\"#C9A273\" class=\"vx-grow\" style=\"--d:0.40s\"/><rect x=\"251.6\" y=\"116\" width=\"29.8\" height=\"13\" fill=\"#B9C4B3\" class=\"vx-grow\" style=\"--d:0.44s\"/><rect x=\"282.4\" y=\"116\" width=\"16.6\" height=\"13\" fill=\"#7E9A86\" class=\"vx-grow\" style=\"--d:0.48s\"/><text x=\"14\" y=\"147\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">DISTRICT E</text><rect x=\"80.0\" y=\"137\" width=\"87.0\" height=\"13\" fill=\"#9A5B6A\" class=\"vx-grow\" style=\"--d:0.40s\"/><rect x=\"168.0\" y=\"137\" width=\"60.6\" height=\"13\" fill=\"#C99AA2\" class=\"vx-grow\" style=\"--d:0.44s\"/><rect x=\"229.6\" y=\"137\" width=\"38.6\" height=\"13\" fill=\"#C9A273\" class=\"vx-grow\" style=\"--d:0.48s\"/><rect x=\"269.2\" y=\"137\" width=\"18.8\" height=\"13\" fill=\"#B9C4B3\" class=\"vx-grow\" style=\"--d:0.52s\"/><rect x=\"289.0\" y=\"137\" width=\"10.0\" height=\"13\" fill=\"#7E9A86\" class=\"vx-grow\" style=\"--d:0.56s\"/><text x=\"14\" y=\"172\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">SELECT A DISTRICT: THE SAME CHART FOR ITS SUB-DISTRICTS</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 02 of 04</span><em class=\"live\">Live</em></div><h3>Districts and sub-districts side by side</h3><p>Every district is one bar split across the bands, ordered by average score against the state as a whole; select a district and the same chart shows its sub-districts. A state decides which districts to prioritise, a district which sub-districts to work in.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><line x1=\"14\" y1=\"130\" x2=\"306\" y2=\"130\" stroke=\"#9BB3CC\" stroke-opacity=\".4\"/><rect x=\"18\" y=\"60\" width=\"28\" height=\"70\" fill=\"#9BB3CC\" class=\"vx-grow\" style=\"--d:0.00s\"/><text x=\"32\" y=\"144\" fill=\"#9BB3CC\" font-size=\"6\" text-anchor=\"middle\" class=\"vx-t\">BASELINE</text><rect x=\"58\" y=\"42\" width=\"28\" height=\"18\" fill=\"#B9C4B3\" class=\"vx-grow\" style=\"--d:0.12s\"/><text x=\"72\" y=\"144\" fill=\"#9BB3CC\" font-size=\"6\" text-anchor=\"middle\" class=\"vx-t\">+ POINTS</text><rect x=\"98\" y=\"42\" width=\"28\" height=\"10\" fill=\"#C99AA2\" class=\"vx-grow\" style=\"--d:0.24s\"/><text x=\"112\" y=\"144\" fill=\"#9BB3CC\" font-size=\"6\" text-anchor=\"middle\" class=\"vx-t\">− POINTS</text><rect x=\"138\" y=\"52\" width=\"28\" height=\"14\" fill=\"#C99AA2\" class=\"vx-grow\" style=\"--d:0.36s\"/><text x=\"152\" y=\"144\" fill=\"#9BB3CC\" font-size=\"6\" text-anchor=\"middle\" class=\"vx-t\">− POINTS</text><rect x=\"178\" y=\"57\" width=\"28\" height=\"9\" fill=\"#B9C4B3\" class=\"vx-grow\" style=\"--d:0.48s\"/><text x=\"192\" y=\"144\" fill=\"#9BB3CC\" font-size=\"6\" text-anchor=\"middle\" class=\"vx-t\">+ POINTS</text><rect x=\"218\" y=\"57\" width=\"28\" height=\"6\" fill=\"#C9A273\" class=\"vx-grow\" style=\"--d:0.60s\"/><text x=\"232\" y=\"144\" fill=\"#9BB3CC\" font-size=\"6\" text-anchor=\"middle\" class=\"vx-t\">CORRECTION</text><polyline points=\"46,60 58,60 58,42 86,42 98,42 98,52 126,52 138,52 138,66 166,66 178,66 178,57 206,57 218,57 218,63 250,63\" fill=\"none\" stroke=\"#F5F3EC\" stroke-opacity=\".7\" stroke-width=\"1\" class=\"vx-flow\"/><circle cx=\"282\" cy=\"98\" r=\"4\" fill=\"#C99AA2\" class=\"vx-pulse\"/><g class=\"vx-stamp\"><rect x=\"256\" y=\"48\" width=\"52\" height=\"34\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.5\"/><text x=\"282\" y=\"62\" fill=\"#C99AA2\" font-size=\"7\" text-anchor=\"middle\" class=\"vx-t\">SCORE</text><text x=\"282\" y=\"76\" fill=\"#F5F3EC\" font-size=\"10\" text-anchor=\"middle\" class=\"vx-t\">67</text></g><text x=\"14\" y=\"22\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">EVERY RECORD AND THE POINTS IT MOVED</text><text x=\"14\" y=\"166\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">\"NO RECORD\" IS KEPT APART FROM ZERO</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 03 of 04</span><em class=\"live\">Live</em></div><h3>A reason for every score</h3><p>For any household, the records behind its score, with &quot;no record&quot; kept apart from zero, and the arithmetic: a shared baseline, the points each record adds or takes away, and the model&#x27;s final correction. Two households can be compared line by line.</p></div></article><article class=\"fx\"><div class=\"fx-v\"><svg viewBox=\"0 0 320 180\" class=\"vx\" aria-hidden=\"true\"><rect x=\"14\" y=\"18\" width=\"142\" height=\"116\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"1\"/><text x=\"24\" y=\"34\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">STATE OFFICER</text><rect x=\"24\" y=\"44\" width=\"122\" height=\"11\" fill=\"#9BB3CC\" fill-opacity=\"0.75\" class=\"vx-grow\" style=\"--d:0.00s\"/><rect x=\"24\" y=\"61\" width=\"122\" height=\"11\" fill=\"#9BB3CC\" fill-opacity=\"0.75\" class=\"vx-grow\" style=\"--d:0.08s\"/><rect x=\"24\" y=\"78\" width=\"122\" height=\"11\" fill=\"#9BB3CC\" fill-opacity=\"0.75\" class=\"vx-grow\" style=\"--d:0.16s\"/><rect x=\"24\" y=\"95\" width=\"122\" height=\"11\" fill=\"#9BB3CC\" fill-opacity=\"0.75\" class=\"vx-grow\" style=\"--d:0.24s\"/><rect x=\"24\" y=\"112\" width=\"122\" height=\"11\" fill=\"#9BB3CC\" fill-opacity=\"0.75\" class=\"vx-grow\" style=\"--d:0.32s\"/><rect x=\"164\" y=\"18\" width=\"142\" height=\"116\" fill=\"#22354A\" stroke=\"#9BB3CC\" stroke-width=\"1\"/><text x=\"174\" y=\"34\" fill=\"#9BB3CC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">DISTRICT OFFICER</text><rect x=\"174\" y=\"44\" width=\"122\" height=\"11\" fill=\"#1C2A38\" fill-opacity=\"1\" class=\"\" style=\"--d:0.00s\"/><rect x=\"174\" y=\"61\" width=\"122\" height=\"11\" fill=\"#1C2A38\" fill-opacity=\"1\" class=\"\" style=\"--d:0.08s\"/><rect x=\"174\" y=\"78\" width=\"122\" height=\"11\" fill=\"#9BB3CC\" fill-opacity=\"0.75\" class=\"vx-grow\" style=\"--d:0.16s\"/><rect x=\"174\" y=\"95\" width=\"122\" height=\"11\" fill=\"#1C2A38\" fill-opacity=\"1\" class=\"\" style=\"--d:0.24s\"/><rect x=\"174\" y=\"112\" width=\"122\" height=\"11\" fill=\"#1C2A38\" fill-opacity=\"1\" class=\"\" style=\"--d:0.32s\"/><path d=\"M156 84 L174 84\" stroke=\"#C99AA2\" stroke-width=\"1.6\" class=\"vx-flow\"/><circle cx=\"290\" cy=\"84\" r=\"4\" fill=\"#B9C4B3\" class=\"vx-pulse\"/><path d=\"M222 96 l5 5 l9 -10\" fill=\"none\" stroke=\"#B9C4B3\" stroke-width=\"2\" class=\"vx-tick\"/><g class=\"vx-stamp\"><rect x=\"164\" y=\"142\" width=\"142\" height=\"24\" fill=\"none\" stroke=\"#C99AA2\" stroke-width=\"1.5\"/><text x=\"235\" y=\"158\" fill=\"#C99AA2\" font-size=\"8\" text-anchor=\"middle\" class=\"vx-t\">FILTERED ON THE SERVER</text></g><text x=\"14\" y=\"158\" fill=\"#F5F3EC\" font-size=\"7\" text-anchor=\"start\" class=\"vx-t\">EXPORTS AS A SPREADSHEET</text></svg></div><div class=\"fx-b\"><div class=\"fx-k\"><span>Feature 04 of 04</span><em class=\"live\">Live</em></div><h3>Access by role</h3><p>A state officer sees the whole state; a district officer sees only their district, with every chart, export and lookup filtered on the server, not just hidden on the page. Any view exports as a spreadsheet.</p></div></article></div>\n  </div></div>\n  <div class=\"sec px-i\"><div class=\"wrap\"><div class=\"ix\"><div class=\"ix-h\"><span class=\"eyebrow\">Impact</span><b class=\"ix-big\">1.35 crore</b><p>households in Andhra Pradesh can be scored from existing government data, out of 1.72 crore</p></div><div class=\"ix-body\"><div class=\"ix-bar\"><span>Scorable from existing records</span><div><i style=\"--w:78.5%\" class=\"on\"></i><b>1.35 crore</b></div></div><div class=\"ix-bar\"><span>All households in the state</span><div><i style=\"--w:100.0%\" class=\"\"></i><b>1.72 crore</b></div></div><p class=\"ix-note\">Phase 1 findings were presented to the Chief Minister of Andhra Pradesh and senior government officials.</p></div></div></div></div>\n  <div class=\"sec white\"><div class=\"wrap\">\n    <div class=\"sec-head\"><span class=\"eyebrow\">Who it serves</span><h2 class=\"h-md\">Built for the people who use it every day.</h2></div>\n    <div class=\"ux-grid\"><div class=\"ux\"><b>State leadership</b><span>Secretaries, planning and welfare heads</span><p>A state-wide view of prosperity bands and scheme coverage to steer policy</p></div><div class=\"ux\"><b>District officers</b><span>Collectors and district teams</span><p>Their own district&#x27;s sub-districts and bands, and any household&#x27;s score with its reasons</p></div><div class=\"ux\"><b>Scheme departments</b><span>Departments running welfare schemes</span><p>Band profiles and household lookups to check who a scheme should reach</p></div><div class=\"ux\"><b>State data centre team</b><span>IT and data officers</span><p>Runs the system offline, refreshes the records, manages access</p></div></div>\n    <div class=\"io\">\n      <div class=\"io-c\"><span class=\"eyebrow\">Reads from</span><div class=\"io-chips\"><i>Administrative records the state already holds<sup class=\"bi-ast\">*</sup></i><span class=\"bi-sub\"><em class=\"bi-eg\">For example</em><i>Property ownership</i><i>Electricity consumption</i><i>Vehicle registration</i><i class=\"bi-more\">and other records</i></span><span class=\"bi-br\"></span><i>Earlier household surveys</i><span class=\"bi-br\"></span><i>Open data</i><small class=\"bi-fn\">* No single record is enough, and the full set depends on what each state holds.</small></div></div>\n      <div class=\"io-core\"><span>AirawatOS</span><b>{NAME}</b></div>\n      <div class=\"io-c\"><span class=\"eyebrow\">Generates</span><div class=\"io-chips g\"><i>Family Score for every household</i><i>A reason for every score</i><i>State and district dashboard</i><i>Band profiles</i><i>Spreadsheet exports</i></div></div>\n      <p class=\"io-ext\">Works alongside the state&#x27;s social or family registry; no new data infrastructure.</p>\n    </div>\n    <div class=\"st\"><div><span class=\"eyebrow\">Where it stands</span><ul><li>Andhra Pradesh: demonstrated on the state&#x27;s own data; in user acceptance testing, with integration into the state data centre under way</li><li>Haryana: piloted</li></ul></div><div><span class=\"eyebrow\">Next up</span><ul class=\"n\"><li>Integration with Andhra Pradesh&#x27;s state data centre (RTGS) and go-live, with a larger validation</li><li>Most states are moving to a social registry to deliver benefits: 25 of India&#x27;s 36 states and UTs already have one, are building one or have announced one. Any state with a registry can take Beneficiary Intelligence.</li></ul></div></div>\n  </div></div>\n</div>";
  Object.entries(PX).forEach(([slug,html])=>{ const pg=document.querySelector(`.page[data-route="product-${slug}"]`); if(!pg) return;
    const p=PRODUCTS.find(x=>x.slug===slug); const h=html.replace('{NAME}', p?esc(p.name):'');
    const feat=[...pg.children].find(c=>/Features/.test((c.querySelector('.eyebrow')||{}).textContent||''));
    const prob=[...pg.children].find(c=>/The problem/.test((c.querySelector('.eyebrow')||{}).textContent||''));
    const t=document.createElement('div'); t.innerHTML=h; const node=t.firstElementChild;
    if(feat) feat.replaceWith(node); else if(prob) prob.after(node); else pg.appendChild(node);
  });
})();
/* ================= SOLUTIONS: pick-what-you-need network ================= */
(function(){ const N=document.getElementById('pickNet'); if(!N) return;
  const EX={"valid": {"t": "Only the evidence check", "d": "Keep the grievance system you run today. Plug in the evidence validation API so every closure photo is checked against the complaint, by place and time, before it is signed off.", "e": [["photos", "valid"], ["valid", "pgr"]]}, "pgr": {"t": "The full grievance system", "d": "Take the complete foundation: every channel in one queue, automatic routing, deadlines and escalation, camera proof of closure, and dashboards for every role.", "e": [["complaints", "classify"], ["classify", "sla"], ["photos", "valid"], ["cctv", "valid"], ["classify", "wa"], ["sla", "dash"], ["valid", "dash"], ["sla", "field"], ["wa", "agi"], ["dash", "agi"], ["field", "agi"]]}, "prop": {"t": "A property data stack", "d": "Combine water connections, GST registrations and property records with satellite change tracking. Geo-matching links them to each parcel, gaps are ranked, and verified findings flow into the property tax system you already use.", "e": [["prop", "geo"], ["water", "geo"], ["gst", "geo"], ["sat", "change"], ["geo", "gap"], ["change", "gap"], ["gap", "field"], ["gap", "list"], ["field", "ulb"], ["list", "ulb"]]}};
  const show=k=>{ const ex=EX[k], on=new Set(); ex.e.forEach(([a,b])=>{on.add(a);on.add(b);});
    N.querySelectorAll('.pn-tab').forEach(t=>t.setAttribute('aria-pressed', t.dataset.ex===k));
    N.querySelectorAll('.pn-n').forEach(g=>g.classList.toggle('on', on.has(g.dataset.n)));
    const es=new Set(ex.e.map(([a,b])=>a+'-'+b)); N.querySelectorAll('.pn-e').forEach(p=>p.classList.toggle('on', es.has(p.dataset.e)));
    N.querySelector('#pnDesc').innerHTML=`<b>${ex.t}.</b> ${ex.d}`; };
  N.querySelectorAll('.pn-tab').forEach(t=>t.addEventListener('click',()=>show(t.dataset.ex)));
  show(Object.keys(EX)[0]);
})();
/* ================= ARCHITECTURE MAP: make every box read as clickable; on phones the detail opens as a sheet ================= */
(function(){
  const map=document.getElementById('axMap'), panel=document.getElementById('axPanel'); if(!map||!panel) return;
  const mq=matchMedia('(max-width:900px)');
  if(!panel.querySelector('.ax-close')){ const c=document.createElement('button'); c.type='button'; c.className='ax-close'; c.setAttribute('aria-label','Close'); c.textContent='×'; panel.prepend(c);
    c.addEventListener('click',e=>{ e.stopPropagation(); panel.classList.remove('sheet'); }); }
  map.addEventListener('click',e=>{ if(!e.target.closest('.ax-t')) return; if(mq.matches){ panel.classList.add('sheet'); } });
  addEventListener('routechange',()=>panel.classList.remove('sheet'));
})();
/* ================= TIMELINE: dot tooltips ================= */
$$('.tl-chart').forEach(ch=>{ const tip=ch.querySelector('.tl-tip');
  const show=c=>{ const r=ch.getBoundingClientRect(), b=c.getBoundingClientRect();
    tip.innerHTML=`<span class="k t-${c.dataset.k}">${c.dataset.k==='mou'?'MoU':c.dataset.k}</span><small>${c.dataset.d}</small><b>${c.dataset.t}</b>`;
    tip.hidden=false; tip.style.left=(b.left-r.left+b.width/2)+'px'; tip.style.top=(b.top-r.top)+'px'; };
  ch.querySelectorAll('.tl-d').forEach(c=>{ c.addEventListener('pointerenter',()=>show(c)); c.addEventListener('focus',()=>show(c));
    c.addEventListener('pointerleave',()=>tip.hidden=true); c.addEventListener('blur',()=>tip.hidden=true); }); });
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
/* ================= ATLAS: hotspots open case studies; list rows light up their site ================= */
$$('.atl').forEach(A=>{
  A.addEventListener('click',e=>{ const b=e.target.closest('.atl-pt button'); if(!b) return;
    if(b.dataset.go){ location.hash='case-'+b.dataset.go; return; }
    const p=b.parentElement, on=p.classList.contains('pin'); A.querySelectorAll('.atl-pt.pin').forEach(x=>x.classList.remove('pin')); if(!on) p.classList.add('pin'); });
  A.querySelectorAll('.atl-row').forEach(r=>{
    r.addEventListener('mouseenter',()=>A.querySelectorAll('.atl-pt').forEach(p=>p.classList.toggle('lit',p.dataset.cases.split(' ').includes(r.dataset.case))));
    r.addEventListener('mouseleave',()=>A.querySelectorAll('.atl-pt').forEach(p=>p.classList.remove('lit')));
  });
});
document.addEventListener('click',e=>{ const bk=e.target.closest('[data-back]'); if(bk){ if(history.length>1) history.back(); else location.hash='case-studies'; return; }
  if(!e.target.closest('.atl-pt')) $$('.atl-pt.pin').forEach(x=>x.classList.remove('pin')); });
if(!$$('.ph').length) $('#dock').hidden=true;
/* ================= CASE PAGES: embed the product each case runs on ================= */
(function(){
  const ASL = {"beneficiary-intelligence": "bi", "grievance-redressal": "pgr", "property-tax": "pt", "video-management": "vms", "expenditure-management": "exp", "air-quality": "aq", "flood": "flood", "energy-analytics": "energy", "vidyut-ai": "vidyut", "infrastructure-inspection": "sii", "waste-management": "waste", "urban-mobility": "mob"};
  const media = p => p.demo ? VID(p.demo, ASSET[ASL[p.slug]] || PTH[p.slug] || PT_POSTER, 'r169', `${esc(p.name)} demo video`)
    : `<figure class="phf video"><img src="${ASSET[ASL[p.slug]] || PTH[p.slug]}" alt="${esc(p.name)}" loading="lazy"><span class="phf-tag">Demo walkthrough on request</span></figure>`;
  $$('[data-cprod]').forEach(el=>{
    const ps = el.dataset.cprod.split(' ').map(s=>PRODUCTS.find(p=>p.slug===s)).filter(Boolean);
    const [m, ...rest] = ps;
    el.innerHTML = `<div class="cpe">
      <div class="cpe-media">${media(m)}</div>
      <div class="cpe-body"><span class="cs-k">${esc(m.cat||'')} · ${esc(m.status||'')}</span><h3 class="h-md">${esc(m.name)}</h3><p class="lead">${esc(m.promise||m.card||'')}</p>
        <ul class="cpe-f">${(m.features||[]).slice(0,4).map(f=>`<li><b>${esc(f[0])}</b><span>${esc(f[1])}</span></li>`).join('')}</ul>
        <div class="btn-row"><a class="btn btn-primary" href="#product-${m.slug}">See the product <svg><use href="#i-arrow"/></svg></a><a class="btn btn-outline" href="#join" data-cta="Request a demo" data-interest="${m.slug}">Request a demo</a></div></div>
    </div>` + (rest.length ? `<div class="cpe-more"><span class="eyebrow">Also running here</span><div>${rest.map(p=>`<a class="cpe-mini" href="#product-${p.slug}"><img src="${ASSET[ASL[p.slug]] || PTH[p.slug]}" alt=""><span><b>${esc(p.name)}</b><small>${esc(p.card||'')}</small></span><svg><use href="#i-arrow"/></svg></a>`).join('')}</div></div>` : '');
  });
})();
if($('#dockBtn')) $('#dockBtn').addEventListener('click',()=>{const p=$('#dockPanel');p.hidden=!p.hidden;$('#dockBtn').setAttribute('aria-expanded',!p.hidden)});
if($('#dockList')) $('#dockList').addEventListener('click',e=>{
  const b=e.target.closest('button.it'); if(!b) return;
  if(state.cur!==b.dataset.r) go(b.dataset.r);
  setTimeout(()=>{const el=$(`.ph[data-dock="${b.dataset.i}"]`); if(!el) return; el.scrollIntoView({behavior:'smooth',block:'center'}); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');},80);
});
if($('#notesToggle')) $('#notesToggle').addEventListener('change',e=>document.body.classList.toggle('hide-notes',!e.target.checked));
/* ================================ SCROLL PROGRESS ================================ */
let spTick=false;addEventListener('scroll',()=>{if(spTick)return;spTick=true;requestAnimationFrame(()=>{spTick=false;const m=document.documentElement.scrollHeight-innerHeight;$('#sp').style.transform=`scaleX(${m>0?scrollY/m:0})`;});},{passive:true});
/* ============ HERO: six city layers dissolving under a smoke veil that parts at the cursor ============ */
const HERO_LAYERS = [
  {name:'Satellite', src:"assets/images/hero/satellite.jpg"},
  {name:'Green cover', src:"assets/images/hero/green-cover.jpg"},
  {name:'Built form', src:"assets/images/hero/built-form.jpg"},
  {name:'Water and drainage', src:"assets/images/hero/water-and-drainage.jpg"},
  {name:'Terrain', src:"assets/images/hero/terrain.jpg"},
  {name:'Urban heat', src:"assets/images/hero/urban-heat.jpg"},
];
(function(){
  /* Three passes so motion stays fluid and the imagery stays sharp:
     1. MASK  (tiny, ~256px): a soft opening that follows an eased cursor, grows in gently,
              diffuses outward and fades back slowly. Persistent between frames.
     2. SMOKE (half-res): white smoke, gently pushed aside by the opening. Alpha = how much city shows.
     3. COMPOSITE (full-res): the two current city layers, noise-dissolved, under the smoke. No warping of the images. */
  const c=$('#heroShader'), hero=c.closest('.hero');
  const hlDots=$('#hlDots'); if(hlDots) hlDots.innerHTML=HERO_LAYERS.map((l,i)=>`<i class="${i?'':'on'}"></i>`).join('');
  const ink=document.createElement('div'); ink.className='hero-ink'; ink.setAttribute('aria-hidden','true'); ink.setAttribute('inert','');
  const inkClone=hero.querySelector(':scope>.wrap').cloneNode(true);
  inkClone.querySelectorAll('a,button,input,select,textarea,[tabindex]').forEach(el=>{ el.setAttribute('tabindex','-1'); el.setAttribute('aria-hidden','true'); });
  ink.appendChild(inkClone); hero.appendChild(ink);
  const gl=c.getContext('webgl',{antialias:false,alpha:false});
  if(!gl){ hero.style.background=`#F5F3EC url(${HERO_LAYERS[0].src}) center/cover`; return; }

  const NOISE=`
  float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
  float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
  float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}`;
  const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';

  const FS_MASK=`precision highp float;varying vec2 v;
  uniform sampler2D u_prev;uniform vec2 u_px;uniform vec2 u_a;uniform vec2 u_b;uniform float u_s;uniform float u_r;uniform float u_asp;
  uniform float u_keep;uniform float u_sub;uniform float u_rate;
  float M(vec2 o){return texture2D(u_prev,v+o).r;}
  void main(){
    vec2 o=u_px*1.5;
    float m=M(vec2(0.))*.6+(M(vec2(o.x,0.))+M(vec2(-o.x,0.))+M(vec2(0.,o.y))+M(vec2(0.,-o.y)))*.1;   // slow diffusion
    m=max(0.,m*u_keep-u_sub);                                                                        // slow fade
    vec2 P=vec2(v.x*u_asp,v.y),A=vec2(u_a.x*u_asp,u_a.y),B=vec2(u_b.x*u_asp,u_b.y);
    vec2 pa=P-A,ba=B-A;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);float d=length(pa-ba*h);   // brush along the eased path
    float br=u_s*(1.-smoothstep(u_r*.15,u_r,d));
    m=mix(m,max(m,br),u_rate);                                                                        // grow in, never pop
    gl_FragColor=vec4(m,m,m,1.);
  }`;

  const FS_SMOKE=`precision highp float;varying vec2 v;
  uniform sampler2D u_mask;uniform vec2 u_px;uniform float u_time;uniform float u_asp;${NOISE}
  void main(){
    float m=texture2D(u_mask,v).r;
    vec2 g=vec2(texture2D(u_mask,v+vec2(u_px.x,0.)).r-texture2D(u_mask,v-vec2(u_px.x,0.)).r,
                texture2D(u_mask,v+vec2(0.,u_px.y)).r-texture2D(u_mask,v-vec2(0.,u_px.y)).r);
    vec2 p=vec2(v.x*u_asp,v.y);
    float t=u_time*.05;
    vec2 st=p*1.5+g*.9;                                         // smoke drifts aside from the opening
    vec2 q=vec2(fbm(st+t),fbm(st+vec2(5.2,1.3)-t));
    vec2 r=vec2(fbm(st+2.2*q+vec2(1.7,9.2)+t*.9),fbm(st+2.2*q+vec2(8.3,2.8)-t*.8));
    float f=fbm(st*1.2+2.6*r);
    // brand cloud: paper highlights, folds tinted slate -> oxide rose across the screen (layered gradient), sage in the thin wisps
    vec3 white=vec3(.961,.953,.925);                                    // paper #F5F3EC
    float dg=clamp(v.x*.85+(1.-v.y)*.35-.1,0.,1.);                       // diagonal, like the 115-125deg layered gradients
    vec3 slateT=vec3(.745,.800,.862),roseT=vec3(.858,.760,.780);         // light slate #BECCDC, light rose #DBC2C7
    vec3 shade=mix(slateT,roseT,smoothstep(.2,.95,dg));
    vec3 sageT=vec3(.800,.835,.795),deep=vec3(.600,.680,.765);           // light sage #CCD5CB, slate mid #99ADC3
    vec3 smoke=mix(shade,white,smoothstep(.25,.85,f));
    smoke=mix(smoke,sageT,smoothstep(.55,1.,f+.15*length(r))*.22);smoke=mix(smoke,deep,smoothstep(.1,.45,f)*.16);
    float thin=1.-smoothstep(.18,.62,f);
    float a=clamp(m*1.35-(f-.5)*.5*smoothstep(0.,.35,m),0.,1.);  // wispy edge, only where it is opening
    a=smoothstep(0.,1.,a);
    a=max(a,thin*.16);
    gl_FragColor=vec4(smoke,a);
  }`;

  const FS_COMP=`precision highp float;varying vec2 v;
  uniform sampler2D u_smoke;uniform sampler2D u_a;uniform sampler2D u_b;uniform sampler2D u_noise;uniform float u_mix;uniform float u_ar;uniform vec2 u_res;uniform float u_time;uniform float u_ready;${NOISE}
  vec2 cover(vec2 uv){float car=u_res.x/u_res.y;vec2 s=car>u_ar?vec2(1.,u_ar/car):vec2(car/u_ar,1.);uv=(uv-.5)*s+.5;uv.y=1.-uv.y;return uv;}
  void main(){
    vec2 uv=cover(v);
    vec3 A=texture2D(u_a,uv).rgb,B=texture2D(u_b,uv).rgb;
    float n=texture2D(u_noise,v).r*.76+.12;
    float w=smoothstep(n-.09,n+.09,u_mix*1.2-.1);
    vec3 img=mix(A,B,w);
    vec4 S=texture2D(u_smoke,v);
    vec3 col=mix(S.rgb,img,S.a*u_ready);
    col+=(hash(gl_FragCoord.xy+u_time)-.5)*.008;
    gl_FragColor=vec4(col,1.);
  }`;

  function prog(fs){const sh=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o};
    const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);
    const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name);}return {p,u};}
  const PM=prog(FS_MASK), PS=prog(FS_SMOKE), PC=prog(FS_COMP);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);

  function mkTex(w,h,data){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,data||null);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t;}
  function mkTarget(w,h){const tex=mkTex(w,h);const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return {tex,fb,w,h};}

  // city layers
  const tex=HERO_LAYERS.map(()=>mkTex(1,1,new Uint8Array([246,247,249,255])));
  // dissolve noise, computed once (was an fbm per screen pixel per frame)
  const noiseTex=(()=>{const W=320,H=180,d=new Uint8Array(W*H*4);
    const hsh=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
    const vn=(x,y)=>{const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy);
      const a=hsh(ix,iy),b=hsh(ix+1,iy),c=hsh(ix,iy+1),e=hsh(ix+1,iy+1);return a+(b-a)*ux+(c-a)*uy+(a-b-c+e)*ux*uy;};
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){let px=x/H*2.6+7,py=y/H*2.6+3,v=0,a=.5;for(let o=0;o<5;o++){v+=a*vn(px,py);const nx=1.6*px-1.2*py,ny=1.2*px+1.6*py;px=nx;py=ny;a*=.5;}
      const i=(y*W+x)*4,q=Math.max(0,Math.min(255,v*255));d[i]=d[i+1]=d[i+2]=q;d[i+3]=255;}
    return mkTex(W,H,d);})();
  let loaded=0,ready=0,imgAR=16/9;
  const layerReady=HERO_LAYERS.map(()=>false);
  function loadLayer(i){
    if(i>=HERO_LAYERS.length||layerReady[i]) return;
    const im=new Image(); im.decoding='async';
    im.onload=()=>{
      gl.bindTexture(gl.TEXTURE_2D,tex[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
      if(i===0) imgAR=im.naturalWidth/im.naturalHeight;
      layerReady[i]=true; loaded++; kick();
      if(i===0){ setTimeout(()=>loadLayer(1), 600); }
      else if(i+1<HERO_LAYERS.length){ setTimeout(()=>loadLayer(i+1), 1200); }
    };
    im.src=HERO_LAYERS[i].src;
  }
  loadLayer(0);

  // targets (rebuilt on resize)
  let W=2,H=2,mA,mB,smk;
  function size(){
    const d=Math.min(devicePixelRatio||1,1.25), cw=c.clientWidth, ch=c.clientHeight; if(!cw||!ch) return false;
    const w=Math.round(cw*d), h=Math.round(ch*d); if(w===W&&h===H&&smk) return true;
    W=c.width=w;H=c.height=h;
    const mw=192, mh=Math.max(48,Math.round(192*ch/cw));
    [mA,mB,smk].forEach(t=>{if(t){gl.deleteTexture(t.tex);gl.deleteFramebuffer(t.fb);}});
    mA=mkTarget(mw,mh);mB=mkTarget(mw,mh);
    const sw=Math.min(480,Math.round(cw*.35)); smk=mkTarget(sw,Math.round(sw*ch/cw));
    return true;
  }

  // eased cursor (graceful for small moves, still keeps up with big ones)
  const cur={x:.62,y:.52,px:.62,py:.52,tx:.62,ty:.52,s:0,ts:0};
  let inside=false,lastMove=-1e9;
  hero.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();cur.tx=(e.clientX-r.left)/r.width;cur.ty=1-(e.clientY-r.top)/r.height;inside=true;lastMove=performance.now();kick();});
  hero.addEventListener('pointerleave',()=>{inside=false;});

  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOLD=4200,FADE=2400;let layer=0,phaseStart=performance.now(),shown=0;
  function caption(i){if(i===shown)return;shown=i;const n=$('#hlName');if(n)n.textContent=HERO_LAYERS[i].name;$$('#hlDots i').forEach((d,k)=>d.classList.toggle('on',k===i));}

  let visible=true;new IntersectionObserver(es=>{visible=es[0].isIntersecting;kick();}).observe(hero);
  const t0=performance.now();let prev=t0,running=false;
  function kick(){if(!running){running=true;requestAnimationFrame(frame);}}
  addEventListener('resize',kick);window.addEventListener('routechange',kick);

  let scrolling=false, scrollTimer=null;
  addEventListener('scroll',()=>{ scrolling=true; clearTimeout(scrollTimer); scrollTimer=setTimeout(()=>{ scrolling=false; prev=performance.now(); kick(); },150); },{passive:true});
  function frame(now){
    running=false;
    if(!visible||scrolling||hero.offsetParent===null) return;
    if(!size()) return;
    const dt=Math.min(50,now-prev);prev=now;
    if(layerReady[0]) ready=Math.min(1,ready+dt/900);

    // cursor target: the pointer, or a slow wander when idle / on touch screens
    const idle=!inside||now-lastMove>3000;
    if(idle){const k=now/1000;cur.tx=.6+.24*Math.sin(k*.16)+.07*Math.sin(k*.41);cur.ty=.5+.24*Math.sin(k*.13+1.3);cur.ts=.65;} else cur.ts=1;
    const hl=idle?900:170;                                   // half-life in ms: soft follow
    const k=1-Math.pow(.5,dt/hl);
    cur.px=cur.x;cur.py=cur.y;cur.x+=(cur.tx-cur.x)*k;cur.y+=(cur.ty-cur.y)*k;
    cur.s+=(cur.ts-cur.s)*(1-Math.pow(.5,dt/600));
    { const ch=c.clientHeight, cw=c.clientWidth, sr=Math.max(0,(cur.s-.15)/.85);
      ink.style.setProperty('--mx',(cur.x*cw).toFixed(1)+'px'); ink.style.setProperty('--my',((1-cur.y)*ch).toFixed(1)+'px');
      ink.style.setProperty('--mr',(ready*sr*.24*ch).toFixed(1)+'px'); }

    const asp=c.clientWidth/c.clientHeight;
    // 1. mask
    gl.useProgram(PM.p);gl.bindFramebuffer(gl.FRAMEBUFFER,mB.fb);gl.viewport(0,0,mB.w,mB.h);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,mA.tex);gl.uniform1i(PM.u.u_prev,0);
    gl.uniform2f(PM.u.u_px,1/mA.w,1/mA.h);gl.uniform2f(PM.u.u_a,cur.px,cur.py);gl.uniform2f(PM.u.u_b,cur.x,cur.y);
    gl.uniform1f(PM.u.u_s,cur.s);gl.uniform1f(PM.u.u_r,.2);gl.uniform1f(PM.u.u_asp,asp);
    gl.uniform1f(PM.u.u_keep,Math.pow(.5,dt/1400));gl.uniform1f(PM.u.u_sub,.0015*dt/16.7);gl.uniform1f(PM.u.u_rate,1-Math.pow(.5,dt/140));
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);[mA,mB]=[mB,mA];

    // 2. smoke
    gl.useProgram(PS.p);gl.bindFramebuffer(gl.FRAMEBUFFER,smk.fb);gl.viewport(0,0,smk.w,smk.h);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,mA.tex);gl.uniform1i(PS.u.u_mask,0);
    gl.uniform2f(PS.u.u_px,1/mA.w,1/mA.h);gl.uniform1f(PS.u.u_time,still?20:(now-t0)/1000);gl.uniform1f(PS.u.u_asp,asp);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);

    // 3. composite
    let el=now-phaseStart,mixv=0;
    const nextIdx=(layer+1)%HERO_LAYERS.length;
    if(!still && layerReady[nextIdx]){if(el>HOLD+FADE){layer=nextIdx;phaseStart=now;el=0;} if(el>HOLD) mixv=(el-HOLD)/FADE; caption(mixv>.5?(layer+1)%HERO_LAYERS.length:layer);}
    gl.useProgram(PC.p);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,smk.tex);gl.uniform1i(PC.u.u_smoke,0);
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex[layer]);gl.uniform1i(PC.u.u_a,1);
    gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tex[layerReady[nextIdx]?nextIdx:layer]);gl.uniform1i(PC.u.u_b,2);
    gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,noiseTex);gl.uniform1i(PC.u.u_noise,3);
    gl.uniform1f(PC.u.u_mix,mixv);gl.uniform1f(PC.u.u_ar,imgAR);gl.uniform2f(PC.u.u_res,W,H);gl.uniform1f(PC.u.u_time,still?20:(now-t0)/1000);gl.uniform1f(PC.u.u_ready,ready);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);

    if(!still||ready<1||Math.abs(cur.tx-cur.x)+Math.abs(cur.ty-cur.y)>.001||now-lastMove<4000) kick();
  }
  kick();
})();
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
/* ============ PAGE VIDEOS: pause off-screen videos & preload active page metadata ============ */
window.addEventListener('routechange',()=>{
  $$('video').forEach(v=>{ if(!v.paused && !v.closest('.page.is-active')) v.pause(); });
  const activePage = $('.page.is-active');
  if(activePage) $$('video', activePage).forEach(v=>{ if(v.preload === 'none') v.preload = 'metadata'; });
  if(state.cur==='platform'){ setTimeout(drawPf,40); }
});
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
(function(){
  var url=null;
  function blobUrl(){ return 'assets/docs/airawat-punjab-property-tax-white-paper.pdf'; }
  document.addEventListener('click',function(e){
    var d=e.target.closest('[data-wp-dl]'), o=e.target.closest('[data-wp-open]');
    if(d){ e.preventDefault(); var a=document.createElement('a'); a.href=blobUrl(); a.download='Airawat_Punjab_Property_Tax_White_Paper.pdf'; document.body.appendChild(a); a.click(); a.remove(); }
    if(o){ e.preventDefault(); window.open(blobUrl(),'_blank','noopener'); }
  });
})();
(function(){
  function wire(root){
    root.querySelectorAll('.ux:not([tabindex])').forEach(function(c){c.setAttribute('tabindex','0');});
    root.querySelectorAll('.io:not([data-wired])').forEach(function(io){
      io.setAttribute('data-wired','1');
      var ins=io.querySelectorAll('.io-chips:not(.g) i'), outs=io.querySelectorAll('.io-chips.g i');
      function on(list){io.classList.add('live');list.forEach(function(x){x.classList.add('on');});}
      function off(){io.classList.remove('live');io.querySelectorAll('.io-chips i.on').forEach(function(x){x.classList.remove('on');});}
      ins.forEach(function(c){c.addEventListener('mouseenter',function(){on([c].concat([].slice.call(outs)));});c.addEventListener('mouseleave',off);});
      outs.forEach(function(c){c.addEventListener('mouseenter',function(){on([c].concat([].slice.call(ins)));});c.addEventListener('mouseleave',off);});
    });
  }
  wire(document);
  window.addEventListener('routechange',function(){ var p=document.querySelector('.page.is-active'); if(p) wire(p); });
})();
(function(){
  var f=document.getElementById('ideaForm'); if(!f) return;
  f.querySelectorAll('.idea-tags button').forEach(function(b){b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');});});
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var t=document.getElementById('ideaTxt'), m=document.getElementById('ideaMsg'), v=t.value.trim();
    if(v.length<10){m.textContent='Add a line or two about your idea first.';t.focus();return;}
    m.textContent='';
    var tags=[].map.call(f.querySelectorAll('.idea-tags button[aria-pressed="true"]'),function(b){return b.dataset.t;});
    var msg='Partner idea: '+v+(tags.length?' (Can bring: '+tags.join(', ')+')':'');
    if(typeof state !== 'undefined'){ state.idea = msg; state.interest = 'partner'; }
    if(typeof go === 'function') go('join'); else location.hash='join';
    var n=document.getElementById('jname'); if(n) n.focus();
  });
})();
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
(function(){
  const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
  const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ar='<svg><use href="#i-arrow"/></svg>';
  const pd=s=>{const [d,t]=s.split(' ');const [dd,mm,yy]=d.split('-');return new Date(`${yy}-${mm}-${dd}T${t||'23:59:00'}+05:30`);};
  const fmt=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Kolkata'});
  const tm=d=>d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Kolkata'});
  const now=new Date();
  const FILES_BASE = ((window.AirawatAPI && window.AirawatAPI.config && window.AirawatAPI.config.filesBaseUrl) || 'https://airawat.org/files').replace(/\/+$/, '') + '/';

  /* ================================ JOBS (/jobs) ================================ */
  let liveJobs = [
    {
      title: 'Senior Operations Manager',
      ref: 'HR-OPN-2026-0067',
      loc: 'Kanpur',
      type: 'Full-time',
      status: 'open',
      jd: FILES_BASE + 'Sr.%20Operations%20Manager%20Kanpur.pdf'
    }
  ];

  const jl = q('#jobsList');
  const jobsCountEl = q('#jobsN');

  function renderJobs(list){
    if(!jl) return;
    const openJobs = (list || []).filter(j => String(j.status || 'open').toLowerCase() === 'open');
    jl.innerHTML = openJobs.length
      ? openJobs.map(j => {
          const jdBtn = j.jd
            ? `<a class="btn btn-outline" href="${e(j.jd)}" target="_blank" rel="noopener">Job description (PDF) ${ar}</a>`
            : '';
          return `<article class="job"><div><span class="st open">Open</span><h3>${e(j.title)}</h3><div class="job-meta"><span><b>${e(j.loc || j.place || 'Kanpur')}</b></span><span>${e(j.type || 'Full-time')}</span><span>Ref. <b>${e(j.ref)}</b></span>${j.closes && j.closes !== 'Open' ? `<span>Closes <b>${e(j.closes)}</b></span>` : ''}</div></div><div class="job-act">${jdBtn}<a class="btn btn-primary" href="#job-apply" data-apply-job="${e(j.ref)}">Apply now ${ar}</a></div></article>`;
        }).join('')
      : `<p style="color:var(--muted);padding:24px 0">No open roles right now.</p>`;
    if(jobsCountEl) jobsCountEl.textContent = openJobs.length + (openJobs.length === 1 ? ' open role' : ' open roles');
  }

  async function loadJobs(){
    if(!jl) return;
    jl.innerHTML = `<p style="color:var(--muted);padding:24px 0">Loading open roles…</p>`;
    if(jobsCountEl) jobsCountEl.textContent = 'Loading…';

    if(!window.AirawatAPI){
      renderJobs(liveJobs);
      return;
    }

    const res = await window.AirawatAPI.getJobs();
    if(res.ok && Array.isArray(res.data.jobs)){
      liveJobs = res.data.jobs;
      renderJobs(liveJobs);
      if(typeof window.__syncJobApplyMeta === 'function') window.__syncJobApplyMeta();
      return;
    }

    jl.innerHTML = `<div style="padding:20px 0;color:var(--muted)"><p style="margin:0 0 12px">${e(res.error || 'Could not load live open roles right now.')}</p><button type="button" class="btn btn-outline" id="jobsRetryBtn">Retry</button></div>`;
    if(jobsCountEl) jobsCountEl.textContent = 'Unavailable';
    q('#jobsRetryBtn', jl)?.addEventListener('click', loadJobs);
  }

  if(jl) loadJobs();

  /* ================================ TENDERS (/tenders) ================================ */
  const VERIFIED_TENDERS = [
    {ref:'ARF/ARF/2025-26/0014',t:'High-end laptop, notebook (Q2)',a:'19-10-2026 12:28:26',b:'29-12-2026 12:28:26',docs:[['Tender document','GeM-Bidding-10056769.pdf']]}
  ];

  const tb = q('#tendersBody');
  const tendersCountEl = q('#tendersN');

  function renderFallbackTenders(){
    if(!tb) return;
    const openTenders = VERIFIED_TENDERS.filter(x => pd(x.b) > now).sort((a,b) => pd(b.b) - pd(a.b));
    tb.innerHTML = openTenders.length
      ? openTenders.map(x => `<tr><td class="ref">${e(x.ref)}</td><td class="ttl">${e(x.t)}${x.note ? `<span class="note">${e(x.note)}</span>` : ''}</td><td class="dt" data-l="Opens">${fmt(pd(x.a))}<small>${tm(pd(x.a))}</small></td><td class="dt" data-l="Closes">${fmt(pd(x.b))}<small>${tm(pd(x.b))}</small></td><td class="st-c"><span class="st open">Open</span></td><td class="docs">${x.docs.map(d => `<a href="${FILES_BASE + d[1]}" target="_blank" rel="noopener">${e(d[0])} (PDF) ${ar}</a>`).join('')}</td></tr>`).join('')
      : `<tr><td colspan="6" style="color:var(--muted)">No open tenders right now.</td></tr>`;
    if(tendersCountEl) tendersCountEl.textContent = openTenders.length + (openTenders.length === 1 ? ' open tender' : ' open tenders');
  }

  function renderLiveTenders(list){
    if(!tb) return;
    const openTenders = (list || []).filter(t => String(t.status || 'open').toLowerCase() === 'open');
    tb.innerHTML = openTenders.length
      ? openTenders.map(x => `<tr><td class="ref">${e(x.ref)}</td><td class="ttl">${e(x.title)}</td><td class="dt" data-l="Opens">${e(x.published || '—')}</td><td class="dt" data-l="Closes">${e(x.closes || '—')}</td><td class="st-c"><span class="st open">Open</span></td><td class="docs">${x.nit ? `<a href="${e(x.nit)}" target="_blank" rel="noopener">Tender document (PDF) ${ar}</a>` : '—'}</td></tr>`).join('')
      : `<tr><td colspan="6" style="color:var(--muted)">No open tenders right now.</td></tr>`;
    if(tendersCountEl) tendersCountEl.textContent = openTenders.length + (openTenders.length === 1 ? ' open tender' : ' open tenders');
  }

  async function loadTenders(){
    if(!tb) return;
    tb.innerHTML = `<tr><td colspan="6" style="color:var(--muted)">Loading open tenders…</td></tr>`;
    if(tendersCountEl) tendersCountEl.textContent = 'Loading…';

    if(!window.AirawatAPI){
      renderFallbackTenders();
      return;
    }

    const res = await window.AirawatAPI.getTenders();
    if(res.ok && Array.isArray(res.data.tenders)){
      renderLiveTenders(res.data.tenders);
      return;
    }

    // If ERPNext API credentials are not yet configured on the server, show verified open public tender
    if(res.data && res.data.configured === false){
      renderFallbackTenders();
      return;
    }

    tb.innerHTML = `<tr><td colspan="6" style="color:var(--muted)">${e(res.error || 'Could not load tenders right now.')} <button type="button" class="btn btn-outline" id="tendersRetryBtn" style="margin-left:10px;padding:6px 12px;font-size:12px">Retry</button></td></tr>`;
    if(tendersCountEl) tendersCountEl.textContent = 'Unavailable';
    q('#tendersRetryBtn', tb)?.addEventListener('click', loadTenders);
  }

  if(tb) loadTenders();

  /* ================================ OPPORTUNITIES DROPDOWN ================================ */
  const od=q('#oppDD');
  if(od){ const btn=od.querySelector('button'); const set=o=>{od.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);};
    btn.addEventListener('click',ev=>{ev.stopPropagation();set(!od.classList.contains('open'));});
    od.addEventListener('mouseenter',()=>set(true)); od.addEventListener('mouseleave',()=>set(false));
    document.addEventListener('click',ev=>{if(!od.contains(ev.target))set(false);});
    document.addEventListener('keydown',ev=>{if(ev.key==='Escape')set(false);});
    const mark=()=>{const r=(typeof state!=='undefined'&&state.cur)?state.cur:(typeof routeFromPath==='function'?routeFromPath(location.pathname):(location.hash||'#home').slice(1));set(false);od.classList.toggle('active',r==='jobs'||r==='job-apply'||r==='tenders');};
    window.addEventListener('routechange',mark); window.addEventListener('hashchange',mark); mark(); }

  /* ================================ EMPLOYEE LOGIN (/login) ================================ */
  const card=q('.lg-card');
  if(card){
    const msg=q('.lg-msg',card);
    const emailRe=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let loginBusy = false;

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
      if(v.length<4) return setErr(inp,errId,'Password must be at least 4 characters.');
      return setErr(inp,errId,'');
    };

    if(lgE){ lgE.addEventListener('blur',()=>valEmail(lgE,'lg_eErr')); lgE.addEventListener('input',()=>{ setErr(lgE,'lg_eErr',''); msg.textContent=''; msg.className='lg-msg'; }); }
    if(lgP){ lgP.addEventListener('blur',()=>valPass(lgP,'lg_pErr')); lgP.addEventListener('input',()=>{ setErr(lgP,'lg_pErr',''); msg.textContent=''; msg.className='lg-msg'; }); }
    if(lgFE){ lgFE.addEventListener('blur',()=>valEmail(lgFE,'lg_feErr')); lgFE.addEventListener('input',()=>{ setErr(lgFE,'lg_feErr',''); msg.textContent=''; msg.className='lg-msg'; }); }

    qa('.lg-p',card).forEach(f=>f.addEventListener('submit', async ev => {
      ev.preventDefault();
      if(loginBusy) return;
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
        const submitBtn = f.querySelector('button[type="submit"]');
        const origHtml = submitBtn ? submitBtn.innerHTML : '';
        loginBusy = true;
        if(submitBtn){ submitBtn.disabled = true; submitBtn.textContent = 'Signing in…'; }

        try {
          const res = window.AirawatAPI
            ? await window.AirawatAPI.loginEmployee(lgE.value.trim(), lgP.value)
            : { ok: false, error: 'Authentication service is unavailable.' };

          if(res.ok && res.data && res.data.redirectUrl){
            msg.className='lg-msg';
            msg.textContent = `Welcome${res.data.user ? ', ' + res.data.user : ''}. Redirecting to Airawat workspace…`;
            window.location.href = res.data.redirectUrl;
            return;
          }

          lgE.setAttribute('aria-invalid','true'); lgE.closest('.jf-f')?.classList.add('bad');
          lgP.setAttribute('aria-invalid','true'); lgP.closest('.jf-f')?.classList.add('bad');
          msg.className='lg-msg err';
          msg.textContent = res.error || 'Incorrect email or password. Please check your Airawat employee credentials and try again.';
          lgP.focus();
        } finally {
          loginBusy = false;
          if(submitBtn){ submitBtn.disabled = false; submitBtn.innerHTML = origHtml; }
        }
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
        msg.innerHTML='Password resets are handled on the official Airawat workspace. <a href="https://airawat.org/login#forgot" target="_blank" rel="noopener" style="text-decoration:underline;color:inherit">Open password reset →</a>';
      }
    }));
  }

  /* ================================ JOB APPLICATION (/jobs/apply) ================================ */
  const jaForm = q('#jaForm');
  if(jaForm){
    const MAX_RESUME_BYTES = 2 * 1024 * 1024; // 2 MB (matches ERPNext limit)
    const openingEl = q('#ja_opening');
    const fileEl = q('#ja_resume');
    const attachBtn = q('#jaAttachBtn');
    const fileNameEl = q('#jaFileName');
    const fileClearBtn = q('#jaFileClear');
    const statusBadge = q('#jaStatus');
    const formErr = q('#jaFormErr');
    const submitBtn = q('#jaSubmitBtn');
    const captchaBox = q('#jaCaptchaBox');
    const captchaErr = q('#ja_captchaErr');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let captchaWidgetId = null;
    let captchaLoading = false;
    let jaSubmitting = false;

    function fileToBase64(file){
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Could not read resume file.'));
        reader.readAsDataURL(file);
      });
    }

    function renderRecaptcha(){
      if(!captchaBox || captchaWidgetId !== null) return;
      if(window.grecaptcha && typeof window.grecaptcha.render === 'function'){
        try {
          captchaWidgetId = window.grecaptcha.render(captchaBox, {
            sitekey: captchaBox.dataset.sitekey,
            callback: () => { if(captchaErr) captchaErr.textContent = ''; formErr.textContent = ''; },
            'expired-callback': () => { if(captchaErr) captchaErr.textContent = 'Verification expired. Please check the box again.'; }
          });
        } catch(_) {}
      }
    }

    function ensureRecaptcha(){
      if(!captchaBox || captchaWidgetId !== null) return;
      if(window.grecaptcha && typeof window.grecaptcha.render === 'function'){ renderRecaptcha(); return; }
      if(captchaLoading) return;
      captchaLoading = true;
      window.__onAirawatRecaptchaLoad = () => renderRecaptcha();
      const s = document.createElement('script');
      s.src = 'https://www.google.com/recaptcha/api.js?onload=__onAirawatRecaptchaLoad&render=explicit';
      s.async = true;
      s.defer = true;
      document.head.appendChild(s);
    }

    function syncJobMeta(ref){
      const match = liveJobs.find(j => j.ref === ref) || liveJobs[0];
      const val = ref || (match && match.ref) || 'HR-OPN-2026-0067';
      if(openingEl) openingEl.value = val;
      const hiddenEl = q('#ja_opening_val'); if(hiddenEl) hiddenEl.value = val;
      if(match){
        const rt = q('#jaRoleTitle'), rr = q('#jaRoleRef'), rl = q('#jaRoleLoc'), jd = q('#jaJdLink');
        if(rt) rt.textContent = match.title;
        if(rr) rr.textContent = 'Ref. ' + match.ref;
        if(rl) rl.textContent = (match.loc || match.place || 'Kanpur') + ' · ' + (match.type || 'Full-time');
        if(jd){
          if(match.jd){ jd.href = match.jd; jd.hidden = false; }
          else { jd.hidden = true; }
        }
      }
    }

    function syncJobFromUrl(){
      const params = new URLSearchParams(location.search);
      syncJobMeta(params.get('job'));
    }
    window.__syncJobApplyMeta = syncJobFromUrl;

    document.addEventListener('click', ev => {
      const btn = ev.target.closest('a[data-apply-job]');
      if(!btn) return;
      const ref = btn.dataset.applyJob;
      syncJobMeta(ref);
      setTimeout(() => {
        try { history.replaceState(null, '', '/jobs/apply?job=' + encodeURIComponent(ref)); } catch(_) {}
        ensureRecaptcha();
      }, 20);
    });

    const onRouteApply = () => {
      const r = (typeof state !== 'undefined' && state.cur) || '';
      if(r === 'job-apply' || location.pathname.startsWith('/jobs/apply')){
        syncJobFromUrl();
        ensureRecaptcha();
      }
    };
    window.addEventListener('routechange', onRouteApply);
    onRouteApply();

    if(attachBtn && fileEl){
      attachBtn.addEventListener('click', () => fileEl.click());
      fileEl.addEventListener('change', () => {
        const f = fileEl.files && fileEl.files[0];
        if(!f){
          fileNameEl.textContent = 'PDF, DOC, DOCX · max 2 MB';
          fileClearBtn.hidden = true;
          return;
        }
        if(f.size > MAX_RESUME_BYTES){
          fileEl.value = '';
          fileNameEl.textContent = 'PDF, DOC, DOCX · max 2 MB';
          fileClearBtn.hidden = true;
          setJaErr(fileEl, 'ja_resumeErr', 'Resume file must be 2 MB or smaller.');
          return;
        }
        fileNameEl.textContent = f.name + ' (' + (f.size / 1024).toFixed(0) + ' KB)';
        fileClearBtn.hidden = false;
        setJaErr(fileEl, 'ja_resumeErr', '');
      });
    }
    if(fileClearBtn && fileEl){
      fileClearBtn.addEventListener('click', () => {
        fileEl.value = '';
        fileNameEl.textContent = 'PDF, DOC, DOCX · max 2 MB';
        fileClearBtn.hidden = true;
      });
    }

    function setJaErr(el, errId, msg){
      const bad = !!msg;
      if(el){ el.toggleAttribute('aria-invalid', bad); el.closest('.ja-f')?.classList.toggle('bad', bad); }
      const sp = q('#' + errId);
      if(sp) sp.textContent = msg || '';
      return bad;
    }

    function clearJaErrors(){
      qa('.ja-f', jaForm).forEach(f => f.classList.remove('bad'));
      qa('.ja-err', jaForm).forEach(s => { s.textContent = ''; });
      qa('input, select', jaForm).forEach(i => i.removeAttribute('aria-invalid'));
      formErr.textContent = '';
    }

    qa('input, select', jaForm).forEach(inp => {
      inp.addEventListener('input', () => {
        inp.removeAttribute('aria-invalid');
        inp.closest('.ja-f')?.classList.remove('bad');
        const desc = inp.getAttribute('aria-describedby');
        if(desc){ const sp = q('#' + desc); if(sp) sp.textContent = ''; }
        formErr.textContent = '';
      });
    });

    /* Custom sleek dropdowns (.ja-dd) for Employment Status & Country Code */
    const dds = qa('.ja-dd', jaForm);
    function closeAllDds(except){
      dds.forEach(d => {
        if(d === except) return;
        d.classList.remove('open');
        const b = d.querySelector('.ja-dd-btn'), m = d.querySelector('.ja-dd-menu');
        if(b) b.setAttribute('aria-expanded', 'false');
        if(m) m.hidden = true;
      });
    }
    function resetCustomDds(){
      dds.forEach(d => {
        const key = d.dataset.jaDd;
        const inp = d.querySelector('input[type="hidden"]'), btn = d.querySelector('.ja-dd-btn'), valEl = d.querySelector('.ja-dd-val');
        const opts = qa('.ja-dd-menu li', d);
        if(key === 'cc'){
          if(inp) inp.value = '+91';
          if(valEl) valEl.textContent = '+91 (IN)';
          if(btn) btn.classList.remove('is-placeholder');
          opts.forEach(o => o.setAttribute('aria-selected', String(o.dataset.v === '+91')));
        } else {
          if(inp) inp.value = '';
          if(valEl) valEl.textContent = 'Select status';
          if(btn) btn.classList.add('is-placeholder');
          opts.forEach(o => o.setAttribute('aria-selected', 'false'));
        }
      });
    }
    dds.forEach(d => {
      const btn = d.querySelector('.ja-dd-btn'), menu = d.querySelector('.ja-dd-menu'), valEl = d.querySelector('.ja-dd-val'), inp = d.querySelector('input[type="hidden"]');
      if(!btn || !menu) return;
      btn.addEventListener('click', ev => {
        ev.stopPropagation();
        const willOpen = !d.classList.contains('open');
        closeAllDds(d);
        d.classList.toggle('open', willOpen);
        btn.setAttribute('aria-expanded', String(willOpen));
        menu.hidden = !willOpen;
      });
      menu.addEventListener('click', ev => {
        const li = ev.target.closest('li[role="option"]');
        if(!li) return;
        const v = li.dataset.v || '';
        if(inp){ inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); }
        if(valEl) valEl.textContent = li.textContent.trim();
        btn.classList.toggle('is-placeholder', !v);
        qa('li[role="option"]', menu).forEach(o => o.setAttribute('aria-selected', String(o === li)));
        d.closest('.ja-f')?.classList.remove('bad');
        const errEl = d.closest('.ja-f')?.querySelector('.ja-err'); if(errEl) errEl.textContent = '';
        closeAllDds(null);
        btn.focus();
      });
    });
    document.addEventListener('click', () => closeAllDds(null));
    document.addEventListener('keydown', ev => { if(ev.key === 'Escape') closeAllDds(null); });

    q('#jaDiscardBtn')?.addEventListener('click', () => {
      jaForm.reset();
      resetCustomDds();
      clearJaErrors();
      if(fileNameEl) fileNameEl.textContent = 'PDF, DOC, DOCX · max 2 MB';
      if(fileClearBtn) fileClearBtn.hidden = true;
      if(window.grecaptcha && captchaWidgetId !== null){ try { window.grecaptcha.reset(captchaWidgetId); } catch(_) {} }
      if(typeof go === 'function') go('jobs'); else location.hash = 'jobs';
    });

    q('#jaNewBtn')?.addEventListener('click', () => {
      jaForm.reset();
      resetCustomDds();
      clearJaErrors();
      if(fileNameEl) fileNameEl.textContent = 'PDF, DOC, DOCX · max 2 MB';
      if(fileClearBtn) fileClearBtn.hidden = true;
      if(statusBadge){ statusBadge.textContent = 'Not Saved'; statusBadge.classList.remove('saved'); }
      if(window.grecaptcha && captchaWidgetId !== null){ try { window.grecaptcha.reset(captchaWidgetId); } catch(_) {} }
      q('#jaOk').hidden = true;
      q('#jaFields').hidden = false;
      q('#ja_email')?.focus();
    });

    jaForm.addEventListener('submit', async ev => {
      ev.preventDefault();
      if(jaSubmitting) return;
      clearJaErrors();
      let firstBad = null;
      const fail = (el, errId, msg) => { setJaErr(el, errId, msg); if(!firstBad) firstBad = el; };

      const email = q('#ja_email'), name = q('#ja_name'), dob = q('#ja_dob'), addr = q('#ja_addr');
      const cc = q('#ja_cc'), mobile = q('#ja_mobile'), qual = q('#ja_qual'), exp = q('#ja_exp');
      const emp = q('#ja_emp'), notice = q('#ja_notice'), cctc = q('#ja_cctc'), ectc = q('#ja_ectc');

      if(!email.value.trim()) fail(email, 'ja_emailErr', 'Email address is required.');
      else if(!emailRe.test(email.value.trim())) fail(email, 'ja_emailErr', 'Please enter a valid email address.');

      if(!name.value.trim() || name.value.trim().length < 2) fail(name, 'ja_nameErr', 'Applicant name is required.');
      if(!dob.value) fail(dob, 'ja_dobErr', 'Date of birth is required.');
      if(!addr.value.trim() || addr.value.trim().length < 5) fail(addr, 'ja_addrErr', 'Present residential address is required.');
      if(!mobile.value.trim() || !/^\d{7,15}$/.test(mobile.value.replace(/[\s-]/g, ''))) fail(mobile, 'ja_mobileErr', 'Enter a valid 7 to 15 digit mobile number.');
      if(!qual.value.trim()) fail(qual, 'ja_qualErr', 'Highest qualification is required.');
      if(!exp.value.trim() || !/^\d{1,2}(\.\d{1,2})?$/.test(exp.value.trim())) fail(exp, 'ja_expErr', 'Enter experience in yy.mm format (e.g. 05.06).');
      if(!fileEl.files || !fileEl.files.length) fail(attachBtn, 'ja_resumeErr', 'Please attach your resume (PDF, DOC, or DOCX · max 2 MB).');
      else if(fileEl.files[0].size > MAX_RESUME_BYTES) fail(attachBtn, 'ja_resumeErr', 'Resume file must be 2 MB or smaller.');
      if(!emp.value) fail(q('#ja_empBtn') || emp, 'ja_empErr', 'Please select your current employment status.');
      if(!ectc.value.trim() || Number(ectc.value) <= 0) fail(ectc, 'ja_ectcErr', 'Expected CTC (in Lakhs) is required.');

      const captchaToken = (window.grecaptcha && captchaWidgetId !== null) ? window.grecaptcha.getResponse(captchaWidgetId) : '';
      if(!captchaToken){
        if(captchaErr) captchaErr.textContent = 'Please complete the Google reCAPTCHA verification before submitting.';
        if(!firstBad) firstBad = captchaBox;
      }

      if(firstBad){
        formErr.textContent = 'Please complete all required fields and verify the Google reCAPTCHA above.';
        if(firstBad.focus) firstBad.focus();
        firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      jaSubmitting = true;
      const origHtml = submitBtn ? submitBtn.innerHTML : '';
      if(submitBtn){ submitBtn.disabled = true; submitBtn.textContent = 'Submitting…'; }

      try {
        const resumeFile = fileEl.files[0];
        const resumeBase64 = await fileToBase64(resumeFile);
        const payload = {
          job_title: (openingEl && openingEl.value) || (q('#ja_opening_val')?.value) || '',
          email_id: email.value.trim(),
          applicant_name: name.value.trim(),
          date_of_birth: dob.value,
          address: addr.value.trim(),
          phone_number: `${(cc && cc.value) || '+91'}-${mobile.value.replace(/[\s-]/g, '')}`,
          qualification: qual.value.trim(),
          total_experience_in_years: exp.value.trim(),
          current_employment_status: emp.value,
          current_ctc: cctc ? cctc.value.trim() : '',
          expected_ctc: ectc.value.trim(),
          notice_period: notice ? notice.value.trim() : '',
          resume_filename: resumeFile.name,
          resume_base64: resumeBase64,
          recaptcha_token: captchaToken
        };

        const res = window.AirawatAPI
          ? await window.AirawatAPI.submitJobApplication(payload)
          : { ok: false, error: 'Application service is unavailable.' };

        if(res.ok){
          if(statusBadge){ statusBadge.textContent = 'Submitted'; statusBadge.classList.add('saved'); }
          q('#jaFields').hidden = true;
          q('#jaOk').hidden = false;
          q('#jaOkTitle').textContent = `Thank you, ${name.value.trim().split(/\s+/)[0]}. Your application has been submitted.`;
          q('#jaOkSub').textContent = `Reference: ${payload.job_title}${res.data && res.data.id ? ' · Application ID: ' + res.data.id : ''} · We have recorded your application for review and will reach out to ${payload.email_id} if shortlisted.`;
          return;
        }

        // Honest error handling — preserve form inputs and show official ERPNext fallback link if available
        const fb = res.data && res.data.fallbackUrl;
        formErr.innerHTML = e(res.error || 'Could not submit your application right now. Please try again.')
          + (fb ? ` <a href="${e(fb)}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:600;color:inherit">Submit on airawat.org portal →</a>` : '');
        if(window.grecaptcha && captchaWidgetId !== null){ try { window.grecaptcha.reset(captchaWidgetId); } catch(_) {} }
      } catch(err){
        formErr.textContent = (err && err.message) || 'Could not submit your application right now. Please try again.';
      } finally {
        jaSubmitting = false;
        if(submitBtn){ submitBtn.disabled = false; submitBtn.innerHTML = origHtml; }
      }
    });
  }
})();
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

  /* 4. Tier 1-3 auto-cycling accordion (starts collapsed, opens one by one every 5s, pauses on hover) */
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