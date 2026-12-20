/* Coach: contexto de la semana, recomendación del día e insights. */
'use strict';
/* ---------- el coach: contexto y recomendación ---------- */
function ctx(){
  const now=Date.now(),ws=weekStartOf(now),d0=(new Date(now).getDay()+6)%7,H=S.history;
  const mh={},m7={};MUSCLES.forEach(m=>{mh[m]=Infinity;m7[m]=0});
  H.forEach(h=>h.entries.forEach(e=>{
    const ex=EXMAP[e.exId];if(!ex)return;
    mh[ex.muscle]=Math.min(mh[ex.muscle],(now-h.date)/HR);
    if(now-h.date<7*DAY)m7[ex.muscle]+=e.sets.length;
  }));
  const last=H.reduce((a,h)=>!a||h.date>a.date?h:a,null);
  return{now,ws,d0,H,week:H.filter(h=>h.date>=ws),doneToday:H.some(h=>dayKey(h.date)===dayKey(now)),last,hrsLast:last?(now-last.date)/HR:Infinity,mh,m7,daysLeft:7-d0};
}
function tgt(m){
  const G=S.goals;let t=G.exp==='nuevo'?8:G.exp==='pro'?12:10;
  if(m==='core'||m==='gemelos')t=6;
  if(focusMuscles().includes(m))t+=3;
  return t;
}
const recF=h=>h<24?-2:h<48?-0.5:h<72?1:1.5;
function dayMuscles(d){
  return [...new Set(TPL[d.t].filter(([,p])=>p<=2).map(([s])=>SLOT_MUSCLE[s]))];
}
function ago(h){
  if(h===Infinity)return 'todavía no los entrenaste';
  if(h<24)return 'entrenados hoy';
  const n=Math.floor(h/24);return 'hace '+n+(n===1?' día':' días');
}
function recommend(){
  const c=ctx(),G=S.goals,split=SPLITS[G.ideal],nextIdx=S.rotation%split.length;
  const cand=split.map((d,i)=>{
    const mus=dayMuscles(d);
    const rec=avg(mus.map(m=>recF(c.mh[m])));
    const def=avg(mus.map(m=>Math.max(0,tgt(m)-c.m7[m])/tgt(m)));
    const score=rec+2*def+(i===nextIdx?0.4:0)-(c.last&&d.n===c.last.name?1:0);
    return{i,d,mus,rec,def,score};
  }).sort((a,b)=>b.score-a.score);
  const best=cand[0];
  const needMin=Math.max(0,G.min-c.week.length),needIdeal=Math.max(0,G.ideal-c.week.length);
  const availToday=G.avail.includes(c.d0);
  /* Primera semana de un plan nuevo (o sin historial): no se exige el mínimo, porque quedan pocos días y todavía no hubo chance de empezar. */
  const fresh=!c.H.length||(S.planAt&&S.planAt>=c.ws);
  let state='go';
  if(c.doneToday)state='done';
  else if(needMin>0&&c.daysLeft<=needMin&&!fresh)state='must';
  else if(c.week.length>=G.ideal)state='weekdone';
  else if(!availToday&&c.week.length>=G.min)state='rest';
  else if(best.rec<0)state='rest';
  const why=[];
  why.push('Llevás '+c.week.length+' de '+G.ideal+' sesiones esta semana (tu mínimo es '+G.min+').');
  if(fresh&&needMin>0&&state==='go')why.push('Es tu primera semana: sin presión por el mínimo, arrancá cuando puedas.');
  if(state==='must')why.push('Quedan '+c.daysLeft+(c.daysLeft===1?' día':' días')+' contando hoy y te faltan '+needMin+' para tu mínimo.');
  if(state==='rest'&&!availToday&&c.week.length>=G.min)why.push('Ya cumpliste tu mínimo y hoy no es uno de tus días habituales.');
  if(state==='rest'&&best.rec<0)why.push('Los músculos de la próxima sesión se entrenaron hace menos de 48 h.');
  if(state==='go'&&!availToday)why.push('Hoy no es uno de tus días habituales, pero te acerca a tu ideal.');
  const rested=best.mus.filter(m=>c.mh[m]>=72).sort((a,b)=>c.mh[b]-c.mh[a]).slice(0,2);
  rested.forEach(m=>why.push(cap(m)+': '+ago(c.mh[m])+'.'));
  const lag=best.mus.map(m=>[m,Math.max(0,tgt(m)-c.m7[m])]).filter(x=>x[1]>=tgt(x[0])*0.6).map(x=>x[0]).slice(0,2);
  if(lag.length&&c.H.length)why.push('Esta semana te faltan series de '+lag.join(' y ')+'.');
  if(c.last&&c.hrsLast<36&&state!=='done')why.push('Ayer entrenaste '+c.last.name+'.');
  return{c,G,best,cand,state,why,needMin,needIdeal,availToday};
}
function streakWeeks(c){
  const G=S.goals;if(!c.H.length)return 0;
  const oldest=Math.min(...c.H.map(h=>h.date));let k=0;
  for(let i=1;i<=52;i++){
    const a=c.ws-i*7*DAY,b=a+7*DAY;
    if(b<=oldest)break;
    if(c.H.filter(h=>h.date>=a&&h.date<b).length>=G.min)k++;else break;
  }
  return k+(c.week.length>=G.min?1:0);
}
function insights(R){
  const c=R.c,G=S.goals,out=[],H=c.H;
  if(!H.length){out.push({m:'Todavía no tengo historial tuyo. Con 2 semanas de sesiones empiezo a ajustar el plan a tu ritmo real.'});return out}
  const sw=streakWeeks(c);
  if(sw>=2)out.push({m:'Racha: '+sw+' semanas seguidas cumpliendo tu mínimo.'});
  if(deloadOn())out.push({m:'Semana liviana activa: 2 series por ejercicio y pesos al 90%. Es para que el cuerpo se recupere y rinda más después.'});
  else if(sw>=6&&c.ws-(S.deload||0)>=6*7*DAY)out.push({m:'Hace '+sw+' semanas que entrenás sin parar. Una semana liviana ayuda a recuperar y seguir progresando.',b:['deload','Activar semana liviana']});
  const oldest=Math.min(...H.map(h=>h.date));
  if(Math.floor((c.ws-oldest)/(7*DAY))>=2){
    const n=H.filter(h=>h.date>=c.ws-14*DAY&&h.date<c.ws).length,av=n/2;
    if(av<=G.ideal-1.5&&G.ideal>2){
      const ni=Math.max(G.min,Math.round(av),2);
      if(ni<G.ideal)out.push({m:'En las últimas 2 semanas hiciste '+nf.format(av)+' sesiones por semana y tu plan pide '+G.ideal+'. Un plan que se cumple rinde más que uno ideal que no.',b:['setideal:'+ni,'Pasar a '+ni+' días']});
    }else if(av>=G.ideal+1&&G.ideal<6){
      out.push({m:'Venís entrenando '+nf.format(av)+' veces por semana, más que tu plan de '+G.ideal+'. Si te sentís bien, podés subir a '+(G.ideal+1)+'.',b:['setideal:'+(G.ideal+1),'Subir a '+(G.ideal+1)+' días']});
    }
  }
  if(c.d0>=3){
    const l=MUSCLES.filter(m=>m!=='core'&&m!=='gemelos'&&c.m7[m]<tgt(m)*0.4&&c.mh[m]>=96);
    if(l.length)out.push({m:'Vas flojo de '+l.slice(0,3).join(', ')+' esta semana: '+(l.length>1?'llevan':'lleva')+' más de 4 días sin trabajo.'});
  }
  const byEx={};
  H.slice().sort((a,b)=>b.date-a.date).forEach(h=>h.entries.forEach(e=>{(byEx[e.exId]=byEx[e.exId]||[]).push(Math.max(...e.sets.map(x=>x.w*(1+x.r/30))))}));
  for(const id in byEx){
    const a=byEx[id];
    if(a.length>=3&&a[2]>0&&a[0]<=a[2]*1.01&&a[1]<=a[2]*1.01&&EXMAP[id]){
      out.push({m:EXMAP[id].name+': 3 sesiones sin mejorar. Probá bajar un 10% el peso y apuntar al tope de repeticiones, o cambiá a otra variante.'});break;
    }
  }
  return out.slice(0,4);
}
