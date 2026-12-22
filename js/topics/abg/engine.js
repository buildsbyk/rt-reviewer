// ABG question engine: seeded generator, classification rules, explanations
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const phOf=(c,h)=>Math.round((6.1+Math.log10(h/(0.03*c)))*100)/100;
function classify(p,c,h){
 if(p<7.35){
  if(c>45&&h<22)return null;
  if(c>45)return{type:"Respiratory acidosis",state:h>26?"partially compensated":"uncompensated"};
  if(h<22)return{type:"Metabolic acidosis",state:c<35?"partially compensated":"uncompensated"};
  return null}
 if(p>7.45){
  if(c<35&&h>26)return null;
  if(c<35)return{type:"Respiratory alkalosis",state:h<22?"partially compensated":"uncompensated"};
  if(h>26)return{type:"Metabolic alkalosis",state:c>45?"partially compensated":"uncompensated"};
  return null}
 if(c>=35&&c<=45&&h>=22&&h<=26)return{type:"Normal",state:""};
 if(p<7.36||p>7.44||Math.abs(p-7.4)<0.01)return null;
 const lo=p<7.4;
 if(c>45&&h>26)return{type:lo?"Respiratory acidosis":"Metabolic alkalosis",state:"fully compensated"};
 if(c<35&&h<22)return{type:lo?"Metabolic acidosis":"Respiratory alkalosis",state:"fully compensated"};
 return null}
function sample(t,s,lvl,R){
 for(let k=0;k<60000;k++){
  const c=15+Math.floor(R()*66),h=8+Math.floor(R()*38),p=phOf(c,h),x=classify(p,c,h);
  if(!x||x.type!==t||x.state!==s)continue;
  if(lvl==="basic"){
   if(t==="Normal"){if(!(c>=38&&c<=42&&h>=23&&h<=25))continue}
   else if(t.startsWith("Resp")){if(!((c>=50||c<=30)&&h>=23&&h<=25))continue}
   else if(!((h>=30||h<=19)&&c>=37&&c<=43))continue}
  return{p,c,h}}
 return null}
function shuffle(a,R){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const lab=(l,lvl)=>l.type==="Normal"?"Normal":lvl==="basic"?l.type:l.type+", "+l.state;
function explain(x,c,h,p){
 const a=p<7.35?"acidemia (below 7.35)":p>7.45?"alkalemia (above 7.45)":"in the normal range (7.35 to 7.45)";
 const cs=c>45?"high":c<35?"low":"normal",hs=h>26?"high":h<22?"low":"normal";
 const tail={"":"All three values are normal.",
  "uncompensated":"Only one of PaCO₂ or HCO₃⁻ is abnormal, and it matches the pH. The other system has not compensated yet.",
  "partially compensated":"Both PaCO₂ and HCO₃⁻ are abnormal but the pH is still off, so compensation is under way but incomplete.",
  "fully compensated":"Both are abnormal and the pH is back in range. A pH below 7.40 points to an acidosis as the primary problem, and above 7.40 to an alkalosis."}[x.state];
 return `<b>1.</b> pH ${p.toFixed(2)} shows ${a}.<br><b>2.</b> PaCO₂ ${c} mmHg is ${cs} (normal 35 to 45).<br><b>3.</b> HCO₃⁻ ${h} mEq/L is ${hs} (normal 22 to 26).<br><b>4.</b> ${tail}`}
function build(lvl,seed){
 const R=rng(seed||(lvl==="basic"?11:22));let T=[];
 if(lvl==="basic"){TYPES.forEach(t=>{for(let i=0;i<3;i++)T.push([t,"uncompensated"])});for(let i=0;i<3;i++)T.push(["Normal",""])}
 else{TYPES.forEach(t=>STATES.forEach(s=>{T.push([t,s],[t,s])}));T.push(["Normal",""],["Normal",""]);for(let i=0;i<4;i++)T.push([TYPES[Math.floor(R()*4)],"fully compensated"])}
 const pool=[];TYPES.forEach(t=>(lvl==="basic"?["uncompensated"]:STATES).forEach(s=>pool.push({type:t,state:s})));pool.push({type:"Normal",state:""});
 const all=[...new Set(pool.map(l=>lab(l,lvl)))];
 return shuffle(T,R).map(([t,s])=>{
  const v=sample(t,s,lvl,R),x={type:t,state:s},ans=lab(x,lvl);
  const others=all.filter(l=>l!==ans),same=shuffle(others.filter(l=>l.startsWith(t)),R),rest=shuffle(others.filter(l=>!l.startsWith(t)),R);
  const d=[same[0],...rest].filter(Boolean).slice(0,3);
  return{ans,opts:shuffle([ans,...d],R),exp:explain(x,v.c,v.h,v.p),stem:`<p>Interpret this ABG${lvl==="basic"?"":", including compensation"}.</p><div class="vals"><div>pH<b>${v.p.toFixed(2)}</b></div><div>PaCO₂<b>${v.c}</b>mmHg</div><div>HCO₃⁻<b>${v.h}</b>mEq/L</div></div>`}})}
