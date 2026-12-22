// Quiz flow: start, question, answer feedback, results
function start(l){Q={l,qs:build(l),i:0,score:0,t0:Date.now(),done:false};show()}
function show(){
 const q=Q.qs[Q.i],n=Q.qs.length;
 $.innerHTML=`<div class="row"><button onclick="home()">Exit</button><span class="note">${LV[Q.l].name} · ${Q.i+1} of ${n}</span></div>
 <div class="bar"><i style="width:${Q.i/n*100}%"></i></div>
 <div class="card"><p>Interpret this ABG${Q.l==="basic"?"":", including compensation"}.</p>
 <div class="vals"><div>pH<b>${q.p.toFixed(2)}</b></div><div>PaCO₂<b>${q.c}</b>mmHg</div><div>HCO₃⁻<b>${q.h}</b>mEq/L</div></div>
 ${q.opts.map((o,i)=>`<button class="opt" onclick="pick(${i})">${o}</button>`).join("")}
 <div id="fb"></div></div>`}
function pick(i){
 const q=Q.qs[Q.i];if(q.done)return;q.done=true;
 const ok=q.opts[i]===q.ans;if(ok)Q.score++;else S.missed[q.ans]=(S.missed[q.ans]||0)+1;
 document.querySelectorAll(".opt").forEach((b,j)=>{b.disabled=true;if(q.opts[j]===q.ans)b.classList.add("ok");else if(j===i)b.classList.add("bad")});
 const last=Q.i===Q.qs.length-1;
 document.getElementById("fb").innerHTML=`<p><b>${ok?"Correct.":"Not quite. Answer: "+q.ans}</b></p><div class="exp">${q.exp}</div><button class="p" onclick="next()">${last?"See results":"Next"}</button>`}
function next(){Q.i++;if(Q.i>=Q.qs.length)return finish();show()}
function finish(){
 const n=Q.qs.length,sc=Q.score/n,pass=sc>=PASS,secs=Math.round((Date.now()-Q.t0)/1000);
 S.best[Q.l]=Math.max(S.best[Q.l]||0,sc);S.attempts.push({l:Q.l,s:Q.score,n,secs,d:new Date().toISOString().slice(0,10)});save();
 $.innerHTML=`<div class="card" style="text-align:center"><p class="sub">${LV[Q.l].name} result</p><div class="big">${Q.score}/${n}</div>
 <p>${Math.round(sc*100)}% · ${pass?"Passed":"Pass mark is "+PASS*100+"%"}</p>
 <p class="sub">${pass&&Q.l==="basic"?"Intermediate is now unlocked.":pass?"Nice work.":"Review the explanations and try again."}</p>
 <div class="row" style="justify-content:center"><button onclick="start('${Q.l}')">Retry</button><button class="p" onclick="home()">Home</button></div></div>`}
