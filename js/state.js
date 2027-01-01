// Saved progress (localStorage). best["<topic>.<quiz>"] is the best score from 0 to 1.
let S={best:{},missed:{},attempts:[],rev:false,done:{},wrong:[],last:null,marks:{},saved:[]};
try{const j=localStorage.getItem("abgreview");if(j)S=Object.assign(S,JSON.parse(j))}catch(e){}
["basic","intermediate"].forEach(l=>{if(S.best[l]!=null&&S.best["abg."+l]==null)S.best["abg."+l]=S.best[l]});
const save=()=>{try{localStorage.setItem("abgreview",JSON.stringify(S))}catch(e){}};
const $=document.getElementById("app");
let Q=null;
