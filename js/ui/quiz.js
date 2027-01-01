// Shared quiz runner for lesson quizzes, topic exams and cluster exams
function startQuiz(o){Q={...o,qs:o.make(),i:0,score:0,t0:Date.now()};showQ()}
function retry(){startQuiz(Q)}
function showQ(){
 const q=Q.qs[Q.i],n=Q.qs.length;
 $.innerHTML=`<div class="row"><button onclick="Q.back()">Exit</button><span class="note">${Q.title} · ${Q.i+1} of ${n}</span></div>
 <div class="bar"><i style="width:${Q.i/n*100}%"></i></div>
 <div class="card">${q.stem}${q.opts.map((o,i)=>`<button class="opt" onclick="pick(${i})">${o}</button>`).join("")}<div id="fb"></div></div>`}
function pick(i){
 const q=Q.qs[Q.i];if(q.done)return;q.done=true;
 const ok=q.opts[i]===q.ans;if(ok)Q.score++;else S.missed[q.ans]=(S.missed[q.ans]||0)+1;track(q,ok);
 document.querySelectorAll(".opt").forEach((b,j)=>{b.disabled=true;if(q.opts[j]===q.ans)b.classList.add("ok");else if(j===i)b.classList.add("bad")});
 document.getElementById("fb").innerHTML=`<p><b>${ok?"Correct.":"Not quite. Answer: "+q.ans}</b></p><div class="exp">${q.exp}</div><div class="row" style="justify-content:flex-start;gap:8px;margin:8px 0"><button onclick="saveQ(this)">☆ Save</button><button onclick="reportQ(this)">Report</button></div><button class="p" onclick="nextQ()">${Q.i===Q.qs.length-1?"See results":"Next"}</button>`}
function nextQ(){Q.i++;Q.i>=Q.qs.length?finish():showQ()}
function finish(){
 const n=Q.qs.length,sc=Q.score/n,pass=sc>=PASS;
 S.best[Q.key]=Math.max(S.best[Q.key]||0,sc);S.attempts.push({k:Q.key,s:Q.score,n,secs:Math.round((Date.now()-Q.t0)/1000),d:new Date().toISOString().slice(0,10)});save();
 $.innerHTML=`<div class="card" style="text-align:center"><p class="sub">${Q.title}</p><div class="big">${Q.score}/${n}</div>
 <p>${Math.round(sc*100)}% · ${pass?"Passed":"Pass mark is "+PASS*100+"%"}</p><p class="sub">${pass?"Nice work.":"Review the explanations and try again."}</p>
 <div class="row" style="justify-content:center"><button onclick="retry()">Retry</button><button class="p" onclick="Q.back()">Continue</button></div></div>`}
