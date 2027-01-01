// Landing, cluster, topic and lesson screens
const LV=["basic","intermediate","expert"],LVN={basic:"Basic",intermediate:"Intermediate",expert:"Expert"};
const pass=k=>(S.best[k]||0)>=PASS;
const unlocked=(id,l)=>S.rev||l==="basic"||(l==="intermediate"&&pass(id+".basic"))||(l==="expert"&&pass(id+".intermediate"));
const btn=(t,f)=>`<button onclick="${f}">${t}</button>`;
const per=c=>Math.min(PER_TOPIC,Math.floor(EXAM_CAP/c.topics.length));
function landing(){
 Q=null;
 $.innerHTML=`<h1>RT Board Review</h1><p class="sub">Practice for respiratory therapy board exam topics</p>
 <div class="warn">Draft for review by a licensed RT or instructor. Practice tool only. Questions are original and are not copied from any review center.</div>${toolsRow()}
 ${REG.map((c,ci)=>`<div class="card"><div class="row"><h2>${c.name}</h2><span class="note">${c.topics.filter(t=>TOPIC[t[0]]).length} of ${c.topics.length} topics ready</span></div><p class="sub">${c.topics.map(t=>t[1]).join(" · ")}</p><button class="p" onclick="cluster(${ci})">Open</button></div>`).join("")}
 <p class="note"><button class="link" onclick="S.rev=!S.rev;save();landing()">${S.rev?"Turn off":"Turn on"} reviewer mode</button> (unlocks everything)</p>`}
function cluster(ci){
 Q=null;const c=REG[ci],all=c.topics.every(t=>pass(t[0]+".expert")),n=per(c)*c.topics.length;
 $.innerHTML=`${btn("← Clusters","landing()")}<h1 style="margin-top:12px">${c.name}</h1>
 ${c.topics.map((t,ti)=>TOPIC[t[0]]?`<div class="card"><div class="row"><h2>${t[1]}</h2><span class="note">${TOPIC[t[0]].lessons.length} lessons</span></div><button class="p" onclick="topic(${ci},${ti})">Open</button></div>`:`<div class="card" style="opacity:.65"><div class="row"><h2>${t[1]}</h2><span class="note">Coming soon</span></div></div>`).join("")}
 <div class="card"><h2>Cluster exam</h2><p class="sub">About ${n} shuffled questions from every topic. Unlocks after you pass the Expert exam in each topic.</p>
 <p class="note">${S.best["x"+ci]!=null?"Best: "+Math.round(S.best["x"+ci]*100)+"%":""}</p>
 <button class="p" ${all||S.rev?"":"disabled"} onclick="clusterExam(${ci})">${all||S.rev?"Start":"Locked"}</button></div>`}
function clusterExam(ci){
 const c=REG[ci],R=rng(900+ci);
 startQuiz({key:"x"+ci,title:c.name+" exam",back:()=>cluster(ci),make:()=>shuffle(c.topics.flatMap(([id])=>{const t=TOPIC[id];if(!t)return[];const seen=new Set(),pool=LV.flatMap(l=>t.exams[l]?t.exams[l].make():[]).filter(q=>!seen.has(q.stem)&&seen.add(q.stem));return shuffle(pool,R).slice(0,per(c))}),R)})}
function topic(ci,ti){
 Q=null;const [id,name]=REG[ci].topics[ti],t=TOPIC[id];S.last={c:ci,t:ti};save();
 $.innerHTML=`${btn("← "+REG[ci].name,`cluster(${ci})`)}<h1 style="margin-top:12px">${name}</h1><div class="warn">Draft lessons, pending review by a licensed RT or instructor.</div><p><button onclick="summary(${ci},${ti})">Quick review of this topic</button></p>
 <h2 class="sec">Lessons</h2>
 ${t.lessons.map((l,li)=>{const q=S.best[id+".l"+li];return `<div class="card"><div class="row"><h2>Lesson ${li+1}: ${l.title}</h2><span class="note">${S.done[id+"."+li]?"✓ read":""}${q!=null?" · quiz "+Math.round(q*100)+"%":""}</span></div><button class="p" onclick="lesson(${ci},${ti},${li},0)">${S.done[id+"."+li]?"Review":"Start"}</button></div>`}).join("")}
 <h2 class="sec">Exams</h2>
 ${LV.map(l=>{const e=t.exams[l],ok=e&&unlocked(id,l),b=S.best[id+"."+l];return `<div class="card"><div class="row"><h2>${LVN[l]}</h2><span class="note">${e?e.n+" questions":""}</span></div><p class="note">${b!=null?"Best: "+Math.round(b*100)+"%":""}</p>
 <button class="p" ${ok?"":"disabled"} onclick="exam(${ci},${ti},'${l}')">${!e?"Coming soon":ok?"Start":"Pass "+(l==="expert"?"Intermediate":"Basic")+" first"}</button></div>`}).join("")}`}
function exam(ci,ti,l){const [id,name]=REG[ci].topics[ti];startQuiz({key:id+"."+l,title:name+" "+LVN[l],make:TOPIC[id].exams[l].make,back:()=>topic(ci,ti)})}
function lessonQuiz(ci,ti,li){const [id,name]=REG[ci].topics[ti],l=TOPIC[id].lessons[li];startQuiz({key:id+".l"+li,title:"Lesson "+(li+1)+" quiz",make:l.quiz.make,back:()=>topic(ci,ti)})}
function lesson(ci,ti,li,pi){
 const [id,name]=REG[ci].topics[ti],l=TOPIC[id].lessons[li],n=l.pages.length;if(pi<n){S.last={c:ci,t:ti,l:li,p:pi};save()}
 if(pi>=n){S.done[id+"."+li]=true;save();
  $.innerHTML=`<div class="card" style="text-align:center"><h1>Lesson complete</h1><p class="sub">${l.title}</p>${l.quiz?`<button class="p opt" onclick="lessonQuiz(${ci},${ti},${li})">Take the lesson quiz (${l.quiz.n} questions)</button>`:`<p class="note">The quiz for this lesson is coming soon.</p>`}<button class="opt" onclick="topic(${ci},${ti})">Back to ${name}</button></div>`;return}
 const g=l.pages[pi];
 $.innerHTML=`<div class="row">${btn("Back",`topic(${ci},${ti})`)}<span class="note">Lesson ${li+1} · page ${pi+1} of ${n}</span>${markBtn(ci,ti,li,pi)}</div>
 <div class="card"><h1>${g.t}</h1>${g.b.join("")}<div class="exp"><b>Key points</b><br>${g.k.map(x=>"• "+x).join("<br>")}</div>
 <div class="row">${pi>0?btn("Previous",`lesson(${ci},${ti},${li},${pi-1})`):"<span></span>"}<button class="p" onclick="lesson(${ci},${ti},${li},${pi+1})">${pi===n-1?"Finish":"Next"}</button></div></div>`;window.scrollTo(0,0)}
