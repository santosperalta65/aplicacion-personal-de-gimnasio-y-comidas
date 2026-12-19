/* Motor de sesión: armado según tiempo, series sugeridas, alternativas y cambios de ejercicio. */
'use strict';
/* ---------- motor de sesión ---------- */
function setsFor(p,ex){
  const g=S.today?S.today.ganas:'normal';
  if(deloadOn()||g==='nada')return 2;
  if(g==='poco')return p<=1?3:2;
  if(S.goals.exp==='nuevo'&&ex.kind==='i')return 2;
  return 3;
}
const dur=(ex,sets)=>sets*(40+restS(ex))+45;
function pick(slot,v){
  const el=EX.filter(e=>e.slot===slot&&okEx(e));
  if(!el.length)return null;
  const pid=S.pref[slot+':'+v];
  return (pid&&el.find(e=>e.id===pid))||el[v%el.length];
}
function sug(exId,i){
  const ex=EXMAP[exId],L=S.last[exId],[lo,hi]=repR(ex);
  if(!L)return{w:'',r:String(lo)};
  const top=L.reps.length>=2&&L.reps.every(r=>r>=hi);
  const step=ex.kind==='c'?2.5:1;
  let w=L.w?(top?L.w+step:L.w):0;
  if(w&&deloadOn())w=Math.round(w*0.9*2)/2;
  const r=top?(L.w?lo:hi):(L.reps[i]!==undefined?L.reps[i]:L.reps[L.reps.length-1]);
  return{w:w?String(w).replace('.',','):'',r:String(r)};
}
/* Peso para arrancar la primera vez, liviano: barra vacía, mancuernas chicas o un bloque de máquina. */
function startKg(ex){return ex.needs.includes('barra')||ex.needs.includes('smith')?20:ex.needs.includes('mancuernas')?5:10}
function hint(exId){
  const ex=EXMAP[exId],L=S.last[exId],[lo,hi]=repR(ex);
  if(!L)return 'Primera vez: arrancá liviano y buscá '+lo+'-'+hi+(ex.unit?' s':' reps')+' con buena técnica.';
  const top=L.reps.length>=2&&L.reps.every(r=>r>=hi);
  let t='Última vez: '+(L.w?nf.format(L.w)+' kg · ':'')+L.reps.join('/');
  if(deloadOn())t+=' → semana liviana: 90% del peso';
  else if(top&&L.w)t+=' → hoy probá '+nf.format(L.w+(ex.kind==='c'?2.5:1))+' kg';
  else if(top)t+=' → llegaste al tope, sumá dificultad';
  else t+=' → mismo peso, buscá una rep más';
  return t;
}
function rebuildDone(it){
  it.done=Array.from({length:it.sets},(_,i)=>{const s=sug(it.exId,i);return{w:s.w,r:s.r,ok:false}});
}
function sortItems(list){
  const key=i=>{if(i.second){const p=list.find(x=>x.uid===i.pairId);if(p)return p.order+0.5}return i.order};
  return list.sort((a,b)=>key(a)-key(b));
}
function planner(items,budget){
  items.forEach(i=>{i.pairId=null;i.second=false});
  const ord=[...items].sort((a,b)=>a.p-b.p||a.order-b.order);
  let used=0;const kept=[],dropped=[];
  for(const it of ord){
    const ex=EXMAP[it.exId];
    const d=dur(ex,it.sets);
    if(used+d<=budget){it.cost=d;kept.push(it);used+=d;continue}
    if(it.sets>2&&used+dur(ex,2)<=budget){it.sets=2;it.cost=dur(ex,2);kept.push(it);used+=it.cost;continue}
    if(ex.kind==='i'){
      const pt=kept.find(k=>!k.pairId&&EXMAP[k.exId].kind==='i'&&EXMAP[k.exId].muscle!==ex.muscle);
      const ds=Math.round(dur(ex,it.sets)*0.55);
      if(pt&&used+ds<=budget){it.pairId=pt.uid;it.second=true;pt.pairId=it.uid;it.cost=ds;kept.push(it);used+=ds;continue}
    }
    dropped.push(it);
  }
  sortItems(kept);
  return{kept,dropped,used};
}
function cardioFor(leftover){
  const T=todayCfg();
  if(!S.goals.cardio||T.ganas==='nada'||leftover<480)return 0;
  return Math.min(15,Math.floor(leftover/60));
}
function makePlan(){
  const G=S.goals,T=todayCfg(),split=SPLITS[G.ideal];
  const idx=selDay!==null&&selDay<split.length?selDay:recommend().best.i;
  const day=split[idx];
  const tpl=TPL[day.t].map(x=>x.slice());
  focusMuscles().forEach(m=>{
    if(m==='glúteos'){if(tpl.some(([s])=>['squat','hinge','lunge'].includes(s))&&!tpl.some(([s])=>s==='glute'))tpl.push(['glute',2]);return}
    const present=tpl.filter(([s])=>SLOT_MUSCLE[s]===m);
    if(!present.length)return;
    present.forEach(x=>{x[1]=Math.min(x[1],2)});
    const missing=(FOCUS_ADD[m]||[]).find(s=>!tpl.some(([x])=>x===s));
    if(missing)tpl.push([missing,2]);
  });
  const mini=T.ganas==='nada';
  const items=[];
  tpl.forEach(([slot,p],order)=>{
    if(mini&&p>1)return;
    const ex=pick(slot,day.v);
    if(ex)items.push({uid:slot+order,slot,v:day.v,p,order,exId:ex.id,sets:setsFor(p,ex),pairId:null,second:false});
  });
  const minutes=mini?Math.min(T.time,30):T.time;
  const budget=minutes*60-300;
  const res=planner(items,budget);
  const cardio=cardioFor(budget-res.used);
  return{day,idx,kept:res.kept,dropped:res.dropped,cardio,totalMin:Math.round((300+res.used+cardio*60)/60),mini};
}
function startSession(){
  const pl=makePlan();
  if(!pl.kept.length)return;
  const items=pl.kept.map(i=>Object.assign({},i));
  items.forEach(rebuildDone);
  if(pl.cardio)items.push({uid:'cardio',slot:'cardio',exId:'cardio',min:pl.cardio,order:99,done:[{ok:false}]});
  S.session={id:Date.now(),start:Date.now(),name:pl.day.n+(pl.mini?' (mínima)':''),planMin:pl.totalMin,items,skipped:pl.dropped.map(d=>Object.assign({},d)),note:''};
  force=false;save();render();
}
function replan(min){
  const s=S.session;
  const all=s.items.filter(i=>i.exId!=='cardio');
  const started=all.filter(i=>i.done.some(d=>d.ok));
  const rest=all.filter(i=>!started.includes(i));
  let budget=min*60;
  started.forEach(i=>{budget-=i.done.filter(d=>!d.ok).length*(40+restS(EXMAP[i.exId]))});
  started.forEach(i=>{i.pairId=null;i.second=false});
  rest.forEach(i=>{i.sets=setsFor(i.p,EXMAP[i.exId])});
  const res=planner(rest,Math.max(budget,0));
  res.kept.forEach(rebuildDone);
  s.skipped=s.skipped.concat(res.dropped);
  const merged=sortItems([...started,...res.kept]);
  const cm=cardioFor(budget-res.used);
  if(cm)merged.push({uid:'cardio',slot:'cardio',exId:'cardio',min:cm,order:99,done:[{ok:false}]});
  s.items=merged;save();
  toast('Listo: te quedan '+merged.filter(i=>i.exId!=='cardio').length+' ejercicios para '+min+' min');
}
function alts(it){
  const cur=EXMAP[it.exId];
  const used=new Set(S.session.items.map(i=>i.exId));
  let l=EX.filter(e=>e.id!==cur.id&&!used.has(e.id)&&e.slot===cur.slot&&okEx(e));
  if(l.length<3){
    const extra=EX.filter(e=>e.id!==cur.id&&!used.has(e.id)&&e.muscle===cur.muscle&&e.slot!==cur.slot&&okEx(e)&&!l.includes(e));
    l=l.concat(extra);
  }
  return l.slice(0,8);
}
function swapTo(uid,newId){
  const it=S.session.items.find(i=>i.uid===uid);
  it.exId=newId;rebuildDone(it);
  S.pref[it.slot+':'+it.v]=newId;save();
}
