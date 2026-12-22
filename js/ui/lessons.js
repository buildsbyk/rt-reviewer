// ABG cluster list and lesson viewer
(function(){const s=document.createElement("style");s.textContent=".lt{width:100%;border-collapse:collapse;font-size:.9rem;margin:10px 0}.lt th,.lt td{border-bottom:1px solid var(--line);padding:6px 4px;text-align:left;vertical-align:top}";document.head.appendChild(s)})();
function abgClusters(){
 Q=null;
 $.innerHTML=`<button onclick="landing()">← All topics</button><h1 style="margin-top:12px">Arterial Blood Gas</h1><p class="sub">Read the lessons, then take the quiz for each cluster.</p>
 <div class="warn">Draft lessons, pending review by a licensed RT or instructor.</div>
 ${CLUSTERS.map((c,ci)=>{
  if(c.planned)return `<div class="card" style="opacity:.65"><div class="row"><h2>Cluster ${ci+1}: ${c.title}</h2><span class="note">Coming soon</span></div></div>`;
  const n=c.lessons.length,d=c.lessons.filter((_,i)=>S.done[c.id+"."+i]).length,ok=d===n||S.rev;
  return `<div class="card"><h2>Cluster ${ci+1}: ${c.title}</h2><p class="sub">${c.sum}</p><div class="bar"><i style="width:${d/n*100}%"></i></div>
  ${c.lessons.map((l,i)=>`<button class="opt" onclick="lesson(${ci},${i})">${S.done[c.id+"."+i]?"✓ ":""}Lesson ${ci+1}.${i+1}: ${l.t}</button>`).join("")}
  <button class="p opt" ${ok?"":"disabled"} onclick="start('${c.quiz}')">${ok?"Take the cluster quiz":"Finish the lessons to unlock the quiz"}</button></div>`}).join("")}
 <p class="note"><button class="link" onclick="home()">Practice quizzes by level</button></p>`;window.scrollTo(0,0)}
function lesson(ci,i){
 const c=CLUSTERS[ci],l=c.lessons[i],n=c.lessons.length,last=i===n-1;
 $.innerHTML=`<div class="row"><button onclick="abgClusters()">Back</button><span class="note">Cluster ${ci+1} · Lesson ${i+1} of ${n}</span></div>
 <div class="card"><h1>${l.t}</h1>${l.b.join("")}<div class="exp"><b>Key points</b><br>${l.k.map(x=>"• "+x).join("<br>")}</div>
 <div class="row">${i>0?`<button onclick="lesson(${ci},${i-1})">Previous</button>`:"<span></span>"}
 <button class="p" onclick="S.done['${c.id}.${i}']=true;save();${last?"abgClusters()":`lesson(${ci},${i+1})`}">${last?"Finish":"Next"}</button></div></div>`;window.scrollTo(0,0)}
