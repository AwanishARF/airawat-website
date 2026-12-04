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
