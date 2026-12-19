/* Estado persistente (localStorage), perfil del gym y ayudas derivadas del estado. */
'use strict';
function newOb(){
  return{step:0,ans:{goal:null,exp:null,ideal:3,min:2,avail:[],time:60,focus:[],pains:[],cardio:null}};
}

/* ---------- estado ---------- */
const KEY='rutina-adaptable.v1';
function defaults(){
  const eq={};EQUIP.forEach(([k])=>eq[k]=true);
  return {goals:null,today:null,deload:0,profiles:[{id:'p1',name:'Mi gym',equip:eq}],profileId:'p1',rotation:0,history:[],last:{},pref:{},session:null};
}
function load(){
  const d=defaults();
  try{
    const raw=localStorage.getItem(KEY);
    if(raw){
      const o=JSON.parse(raw);
      const s=Object.assign(d,o);
      if(o.settings&&o.settings.profileId&&!o.profileId)s.profileId=o.settings.profileId;
      delete s.settings;
      return s;
    }
  }catch(e){}
  return d;
}
let S=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let tab=S.goals?'hoy':'plan',selDay=null,sheet=null,timer=null,toastT=null,ob=S.goals?null:newOb(),force=false,welcome=(!S.goals&&!S.pref.welcomed)?{i:0,restore:false}:null;

const prof=()=>S.profiles.find(p=>p.id===S.profileId)||S.profiles[0];
const pains=()=>S.goals?S.goals.pains:[];
const okEx=e=>e.needs.every(k=>prof().equip[k]!==false)&&!e.stress.some(s=>pains().includes(s));
const goalIs=g=>S.goals&&S.goals.goal===g;
const repR=ex=>(goalIs('fuerza')&&ex.kind==='c')?[4,6]:ex.rep;
const restS=ex=>(goalIs('fuerza')&&ex.kind==='c')?180:ex.rest;
const repTxt=ex=>{const r=repR(ex);return r[0]+'-'+r[1]+(ex.unit?' s':'')};
const focusMuscles=()=>S.goals?[].concat(...S.goals.focus.map(f=>FOCUS[f]||[])):[];
function todayCfg(){
  const k=dayKey(Date.now());
  if(!S.today||S.today.d!==k)S.today={d:k,ganas:'normal',time:S.goals?S.goals.time:60};
  return S.today;
}
const deloadOn=()=>S.deload===weekStartOf(Date.now());

/* Rangos de Horni: cada sesión guardada es un "ladrillo". Solo suben, nunca bajan (el historial no se borra). */
const RANKS=[
  {k:'huevo',n:'Huevo',min:0,d:'Todavía no salió, pero ya tiene la vincha puesta.'},
  {k:'pichon',n:'Pichón',min:3,d:'Chiquito y esponjoso. Ya arrancó.'},
  {k:'volanton',n:'Volantón',min:12,d:'Ya abre las alas.'},
  {k:'hornero',n:'Hornero',min:36,d:'Atlético y constante.'},
  {k:'fornido',n:'Hornero Fornido',min:81,d:'Trabado de verdad.'},
  {k:'maestro',n:'Maestro Hornero',min:200,d:'Medalla de oro y ladrillo en alto.'}
];
const bricks=()=>S.history.length;
const rankIdx=n=>{let r=0;RANKS.forEach((x,i)=>{if(n>=x.min)r=i});return r};
