/* Arranque: reloj de descanso, acciones de la interfaz, eventos y service worker. */
'use strict';
/* ---------- descanso y reloj ---------- */
function startRest(sec){timer={end:Date.now()+sec*1000,total:sec,fin:0}}
setInterval(()=>{
  const r=$('#rest');
  if(timer){
    const left=Math.ceil((timer.end-Date.now())/1000);
    r.hidden=false;
    if(left>0){r.classList.remove('go');$('#restT').textContent=mmss(left);$('#restbar').style.width=(100*left/timer.total)+'%'}
    else{
      if(!timer.fin){timer.fin=Date.now();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
      r.classList.add('go');$('#restT').textContent='¡Dale!';$('#restbar').style.width='0';
      if(Date.now()-timer.fin>3500){timer=null;r.hidden=true}
    }
  }else r.hidden=true;
  const el=$('#elapsed');if(el&&S.session)el.textContent=mmss(Math.floor((Date.now()-S.session.start)/1000));
},500);

/* ---------- acciones ---------- */
function finish(){
  const s=S.session,entries=[];
  s.items.forEach(i=>{
    if(i.exId==='cardio')return;
    const sets=i.done.filter(d=>d.ok).map(d=>({w:num(d.w),r:num(d.r)}));
    if(sets.length){entries.push({exId:i.exId,sets});S.last[i.exId]={w:Math.max(...sets.map(x=>x.w)),reps:sets.map(x=>x.r),date:Date.now()}}
  });
  const c=s.items.find(i=>i.exId==='cardio'),cardio=c&&c.done[0].ok?c.min:0;
  if(!entries.length&&!cardio){S.session=null;save();toast('No había series hechas: no se guardó');tab='hoy';render();return}
  const r0=rankIdx(bricks());
  S.history.unshift({id:s.id,date:s.start,mins:Math.max(1,Math.round((Date.now()-s.start)/60000)),name:s.name.replace(' (mínima)',''),entries,cardio});
  S.rotation++;S.session=null;selDay=null;force=false;timer=null;save();tab='hoy';toast('Sesión guardada');
  const r1=rankIdx(bricks());if(r1>r0)sheet={type:'rankup',to:r1};
  render();window.scrollTo(0,0);
}

document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');
  if(!b)return;
  const act=b.dataset.act,card=b.closest('[data-uid]'),uid=card?card.dataset.uid:null;
  const it=uid&&S.session?S.session.items.find(i=>i.uid===uid):null;
  switch(act){
    case 'tab':tab=b.dataset.v;sheet=null;render();window.scrollTo(0,0);break;
    case 'w-next':welcome.i++;render();window.scrollTo(0,0);break;
    case 'w-back':welcome.i--;render();window.scrollTo(0,0);break;
    case 'w-skip':S.pref.welcomed=true;save();welcome=null;render();window.scrollTo(0,0);break;
    case 'w-restore':welcome.restore=!welcome.restore;render();break;
    case 'ob-single':{const k=b.dataset.k;ob.ans[k]=b.dataset.v;if(k==='goal'&&ob.ans.cardio===null)ob.ans.cardio=(b.dataset.v==='grasa'||b.dataset.v==='recomp'||b.dataset.v==='salud')?'si':'no';render();break}
    case 'ob-multi':{const a=ob.ans[b.dataset.k],v=b.dataset.v,st=OB[ob.step],i=a.indexOf(v);if(i>=0)a.splice(i,1);else if(a.length<st.max)a.push(v);else{a.shift();a.push(v)}render();break}
    case 'ob-num':{const k=b.dataset.k,v=Number(b.dataset.v);ob.ans[k]=v;if(k==='ideal'&&ob.ans.min>v)ob.ans.min=v;render();break}
    case 'ob-day':{const a=ob.ans.avail,v=Number(b.dataset.v),i=a.indexOf(v);if(i>=0)a.splice(i,1);else a.push(v);render();break}
    case 'ob-next':if(canNext()){if(ob.step===OB.length-1)finishOb();else{ob.step++;render();window.scrollTo(0,0)}}break;
    case 'ob-back':ob.step--;render();window.scrollTo(0,0);break;
    case 'ob-cancel':ob=null;render();break;
    case 'redo':ob={step:0,ans:Object.assign(newOb().ans,S.goals,{avail:[...S.goals.avail],focus:[...S.goals.focus],pains:[...S.goals.pains],cardio:S.goals.cardio?'si':'no'})};render();window.scrollTo(0,0);break;
    case 'today':{const T=todayCfg();T[b.dataset.k]=b.dataset.k==='time'?Number(b.dataset.v):b.dataset.v;save();render();break}
    case 'tog':hoyOpen[b.dataset.v]=!hoyOpen[b.dataset.v];render();break;
    case 'usew':{it.done[Number(b.dataset.i)].w=String(b.dataset.v);save();render();break}
    case 'ge-open':sheet={type:'edit',id:b.dataset.id};render();break;
    case 'ge-single':{const k=b.dataset.k,v=b.dataset.v;if(k==='cardio')S.goals.cardio=v==='si';else S.goals[k]=v;geDone();break}
    case 'ge-multi':{const k=b.dataset.k,a=S.goals[k],v=b.dataset.v,st=OB.find(o=>o.id===k),i=a.indexOf(v);if(i>=0)a.splice(i,1);else if(a.length<st.max)a.push(v);else{a.shift();a.push(v)}geDone();break}
    case 'ge-num':{const k=b.dataset.k,v=Number(b.dataset.v),G=S.goals;G[k]=v;if(k==='ideal'){if(G.min>v)G.min=v;S.rotation=0;selDay=null}if(k==='time')S.today=null;if(k==='min'&&G.avail.length<v)toast('Marcá al menos '+v+' días habituales');geDone();break}
    case 'ge-day':{const a=S.goals.avail,v=Number(b.dataset.v),i=a.indexOf(v);if(i>=0){if(a.length<=S.goals.min){toast('Necesitás al menos '+S.goals.min+' días');break}a.splice(i,1)}else a.push(v);a.sort((x,y)=>x-y);geDone();break}
    case 'force':force=true;render();break;
    case 'ins':{
      const [k,v]=b.dataset.v.split(':');
      if(k==='setideal'){S.goals.ideal=Number(v);S.goals.min=Math.min(S.goals.min,S.goals.ideal);S.rotation=0;selDay=null;toast('Plan ajustado a '+v+' días')}
      if(k==='deload'){S.deload=weekStartOf(Date.now());toast('Semana liviana activada')}
      save();render();break}
    case 'start':startSession();window.scrollTo(0,0);break;
    case 'tick':{
      const d=it.done[Number(b.dataset.i)];d.ok=!d.ok;
      if(d.ok){
        if(!String(d.r).trim())d.r=String(repR(EXMAP[it.exId])[0]);
        if(String(d.w).trim())it.done.forEach(x=>{if(!x.ok&&!String(x.w).trim())x.w=d.w}); /* las series que siguen arrancan con el mismo peso */
        startRest(it.pairId&&!it.second?20:restS(EXMAP[it.exId]));
      }
      save();render();break}
    case 'sv':S.pref.sv=b.dataset.v;save();render();window.scrollTo(0,0);break;
    case 'step':{
      const dd=it.done[Number(b.dataset.i)],f=b.dataset.f,ex=EXMAP[it.exId];
      const st=f==='w'?(ex.kind==='c'?2.5:1):(ex.unit?5:1);
      dd[f]=String(Math.max(0,Math.round((num(dd[f])+Number(b.dataset.d)*st)*100)/100)).replace('.',',');
      save();render();break}
    case 'addset':{const s=sug(it.exId,it.done.length);const last=it.done[it.done.length-1];it.sets++;it.done.push({w:last?last.w:s.w,r:last?last.r:s.r,ok:false});save();render();break}
    case 'cardio':it.done[0].ok=!it.done[0].ok;save();render();break;
    case 'swap':sheet={type:'swap',uid};render();break;
    case 'pickalt':swapTo(sheet.uid,b.dataset.id);sheet=null;render();toast('Cambiado. Lo recuerdo para las próximas sesiones');break;
    case 'missing':{
      const cur=S.session.items.find(i=>i.uid===sheet.uid);
      prof().equip[b.dataset.k]=false;
      const a=alts(cur)[0];
      if(a){swapTo(sheet.uid,a.id);toast('Anotado: no hay '+EQL[b.dataset.k]+'. Ahora: '+a.name)}
      else{save();toast('Anotado, pero no encontré reemplazo')}
      sheet=null;render();break}
    case 'timeopen':sheet={type:'time'};render();break;
    case 'replan':replan(Number(b.dataset.v));sheet=null;render();break;
    case 'restore':{
      const i=S.session.skipped.findIndex(x=>x.uid===uid);
      if(i>=0){const [x]=S.session.skipped.splice(i,1);x.sets=setsFor(x.p,EXMAP[x.exId]);x.pairId=null;x.second=false;rebuildDone(x);
        const cj=S.session.items.findIndex(y=>y.exId==='cardio');
        if(cj>=0)S.session.items.splice(cj,0,x);else S.session.items.push(x);save();render()}
      break}
    case 'finish':finish();break;
    case 'discardopen':sheet={type:'discard'};render();break;
    case 'discard':S.session=null;sheet=null;timer=null;save();render();break;
    case 'closesheet':sheet=null;render();break;
    case 'restadd':if(timer){timer.fin=0;timer.end=Math.max(timer.end,Date.now())+15000;timer.total+=15}break;
    case 'restskip':timer=null;break;
    case 'newprof':{
      const p=prof(),id='p'+Date.now();
      S.profiles.push({id,name:'Gym nuevo',equip:Object.assign({},p.equip)});
      S.profileId=id;save();render();break}
    case 'delprof':{
      const id=prof().id;S.profiles=S.profiles.filter(x=>x.id!==id);S.profileId=S.profiles[0].id;save();render();break}
    case 'backup':{
      const ta=$('#bk');ta.value=JSON.stringify(S);ta.select();
      try{navigator.clipboard.writeText(ta.value).then(()=>toast('Respaldo copiado')).catch(()=>toast('Copialo a mano desde el cuadro'))}catch(err){toast('Copialo a mano desde el cuadro')}
      break}
    case 'restoredata':{
      try{const o=JSON.parse($('#bk').value);if(!o||!o.profiles)throw new Error('x');S=Object.assign(defaults(),o);save();selDay=null;welcome=null;ob=S.goals?null:newOb();render();toast('Datos restaurados')}
      catch(err){toast('El texto no es un respaldo válido')}
      break}
  }
});
/* Cambio de un dato del perfil desde Mi plan: guarda y se vuelve a dibujar con la hoja abierta. */
function geDone(){save();render()}
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.dataset&&t.dataset.f&&S.session){
    const card=t.closest('[data-uid]'),it=S.session.items.find(i=>i.uid===card.dataset.uid);
    if(it){it.done[Number(t.dataset.i)][t.dataset.f]=t.value;save()}
  }else if(t.id==='profName'){prof().name=t.value;save()}
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='daySel'){selDay=Number(t.value);render()}
  else if(t.id==='profSel'){S.profileId=t.value;save();render()}
  else if(t.dataset&&t.dataset.eq){prof().equip[t.dataset.eq]=t.checked;save()}
});
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet'){sheet=null;render()}});
render();
/* PWA: copia local para abrir sin conexión (solo en http/https). */
if('serviceWorker' in navigator&&/^https?:/.test(location.protocol)){
  window.addEventListener('load',()=>{try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}});
}
