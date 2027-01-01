// Study tools: weak-spot review, resume, quick review, saved items and question reports
function track(q,ok){
 const i=S.wrong.findIndex(w=>w.q.stem===q.stem);
 if(ok){if(i>=0){S.wrong[i].s++;if(S.wrong[i].s>=2)S.wrong.splice(i,1)}}
 else{const r={q:{stem:q.stem,opts:q.opts,ans:q.ans,exp:q.exp},s:0};if(i>=0)S.wrong[i]=r;else S.wrong.unshift(r);if(S.wrong.length>200)S.wrong.length=200}
 save()}
function review(){
 if(!S.wrong.length)return;
 startQuiz({key:"review",title:"Weak-spot review",back:()=>landing(),make:()=>shuffle(S.wrong.slice(0,15).map(w=>({stem:w.q.stem,opts:w.q.opts,ans:w.q.ans,exp:w.q.exp})),rng(Date.now()%100000))})}
function resume(){const l=S.last;if(!l)return;l.l!=null?lesson(l.c,l.t,l.l,l.p):topic(l.c,l.t)}
function toolsRow(){
 const l=S.last,nm=l?REG[l.c].topics[l.t][1]:"";
 return `<div class="row" style="justify-content:flex-start;gap:8px;margin:12px 0">${l?`<button class="p" onclick="resume()">Continue: ${nm}${l.l!=null?" · Lesson "+(l.l+1):""}</button>`:""}<button ${S.wrong.length?"":"disabled"} onclick="review()">Weak spots (${S.wrong.length})</button><button onclick="saved()">Saved (${Object.keys(S.marks).length+S.saved.length})</button></div>`}
function summary(ci,ti){
 const [id,name]=REG[ci].topics[ti],t=TOPIC[id];
 $.innerHTML=`${btn("← "+name,`topic(${ci},${ti})`)}<h1 style="margin-top:12px">${name}: quick review</h1><p class="sub">Key points from every lesson page.</p>${t.lessons.map((l,li)=>`<div class="card"><h2>Lesson ${li+1}: ${l.title}</h2>${l.pages.map(g=>`<p><b>${g.t}</b></p><ul>${(g.k||[]).map(k=>`<li>${k}</li>`).join("")}</ul>`).join("")}</div>`).join("")}`;window.scrollTo(0,0)}
const mkey=(c,t,l,p)=>[c,t,l,p].join(".");
function markBtn(c,t,l,p){return `<button onclick="toggleMark(${c},${t},${l},${p},this)">${S.marks[mkey(c,t,l,p)]?"★ Saved":"☆ Save page"}</button>`}
function toggleMark(c,t,l,p,el){const k=mkey(c,t,l,p);if(S.marks[k])delete S.marks[k];else S.marks[k]=1;save();el.textContent=S.marks[k]?"★ Saved":"☆ Save page"}
function saveQ(el){const q=Q.qs[Q.i],i=S.saved.findIndex(s=>s.stem===q.stem);if(i>=0)S.saved.splice(i,1);else{S.saved.unshift({stem:q.stem,opts:q.opts,ans:q.ans,exp:q.exp});if(S.saved.length>100)S.saved.length=100}save();el.textContent=i>=0?"☆ Save":"★ Saved"}
function unsave(i){S.saved.splice(i,1);save();saved()}
function saved(){
 const pages=Object.keys(S.marks).map(k=>k.split(".").map(Number));
 $.innerHTML=`${btn("← Home","landing()")}<h1 style="margin-top:12px">Saved</h1><h2 class="sec">Pages</h2>${pages.length?pages.map(([c,t,l,p])=>{const [id,nm]=REG[c].topics[t],g=TOPIC[id].lessons[l];return `<button class="opt" onclick="lesson(${c},${t},${l},${p})">${nm} · Lesson ${l+1} · ${g.pages[p].t}</button>`}).join(""):'<p class="note">No saved pages yet. Use Save page on any lesson page.</p>'}<h2 class="sec">Questions</h2>${S.saved.length?S.saved.map((q,i)=>`<div class="card">${q.stem}<details><summary>Show answer</summary><p><b>${q.ans}</b></p><div class="exp">${q.exp}</div></details><button onclick="unsave(${i})">Remove</button></div>`).join(""):'<p class="note">No saved questions yet. Use Save after answering a question.</p>'}`;window.scrollTo(0,0)}
function reportQ(el){
 const q=Q.qs[Q.i],txt=`Question report\nQuiz: ${Q.title}\nQuestion: ${q.stem.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim()}\nShown answer: ${q.ans}\nProblem: `;
 if(REPORT.email){location.href="mailto:"+REPORT.email+"?subject="+encodeURIComponent("Question report")+"&body="+encodeURIComponent(txt);return}
 try{navigator.clipboard.writeText(txt)}catch(e){}
 if(REPORT.form)window.open(REPORT.form,"_blank");
 el.textContent="Copied ✓"}
