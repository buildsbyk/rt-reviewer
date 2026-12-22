// Landing page listing all topics
const TOPICS=[{name:"Arterial Blood Gas",d:"Interpretation, compensation and, later, oxygenation.",on:true},{name:"Oxygen Therapy"},{name:"Mechanical Ventilation"},{name:"Pulmonary Function Testing"},{name:"Airway Management"},{name:"Aerosol Therapy and Pharmacology"},{name:"Neonatal and Pediatric Care"}];
function landing(){
 Q=null;
 const prog=Object.entries(S.best).map(([k,v])=>LV[k].name+" "+Math.round(v*100)+"%").join(" · ");
 $.innerHTML=`<h1>RT Board Review</h1><p class="sub">Practice for respiratory therapy board exam topics</p>
 <div class="warn">Draft for review by a licensed RT or instructor. Practice tool only. Questions are original and are not copied from any review center.</div>
 ${TOPICS.map(t=>t.on?`<div class="card"><div class="row"><h2>${t.name}</h2><span class="note">Available</span></div><p class="sub">${t.d}</p><div class="row"><span class="note">${prog||"Not started"}</span><button class="p" onclick="abgClusters()">Open</button></div></div>`:`<div class="card" style="opacity:.65"><div class="row"><h2>${t.name}</h2><span class="note">Coming soon</span></div></div>`).join("")}
 <p class="note">The topic list is a placeholder until it matches the official exam coverage.</p>`}
