// Saved progress (localStorage) and shared app state
let S={best:{},missed:{},attempts:[],rev:false,done:{}};
try{const j=localStorage.getItem("abgreview");if(j)S=Object.assign(S,JSON.parse(j))}catch(e){}
const save=()=>{try{localStorage.setItem("abgreview",JSON.stringify(S))}catch(e){}};
const open=l=>S.rev||l==="basic"||(S.best.basic||0)>=PASS;
const $=document.getElementById("app");
let Q=null;
