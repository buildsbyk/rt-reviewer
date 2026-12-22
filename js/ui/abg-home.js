// ABG topic screen: level cards and weak spots
function home(){
 Q=null;
 const weak=Object.entries(S.missed).sort((a,b)=>b[1]-a[1]).slice(0,3);
 $.innerHTML=`<button onclick="abgClusters()">← Lessons</button><h1 style="margin-top:12px">Arterial Blood Gas</h1><p class="sub">Interpretation practice</p>
 <div class="warn">Draft for review by a licensed RT or instructor. Reference ranges used: pH 7.35 to 7.45, PaCO₂ 35 to 45 mmHg, HCO₃⁻ 22 to 26 mEq/L. Practice tool only.</div>
 ${Object.entries(LV).map(([k,v])=>`<div class="card"><div class="row"><h2>${v.name}</h2><span class="note">${v.n} questions</span></div>
  <p class="sub">${v.d} Pass mark ${PASS*100}%.</p>
  <div class="row"><span class="note">${S.best[k]!=null?"Best: "+Math.round(S.best[k]*100)+"%":"Not attempted"}</span>
  <button class="p" ${open(k)?"":"disabled"} onclick="start('${k}')">${open(k)?"Start":"Locked: pass Basic first"}</button></div></div>`).join("")}
 <div class="card" style="opacity:.7"><div class="row"><h2>Expert</h2><span class="note">50 questions</span></div><p class="sub">Mixed disorders, anion gap and clinical cases. Coming next.</p></div>
 ${weak.length?`<div class="card"><h2>Weak spots</h2><p class="sub">${weak.map(([k,n])=>`${k} (${n} missed)`).join("<br>")}</p></div>`:""}
 <p class="note"><button class="link" onclick="S.rev=!S.rev;save();home()">${S.rev?"Turn off":"Turn on"} reviewer mode</button> (unlocks all levels)</p>`}
