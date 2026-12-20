/* Pantallas: encuesta inicial, Hoy, Mi plan, Historial, Mi gym, sesión y hojas modales. */
'use strict';
/* ---------- encuesta inicial ---------- */
const OB=[
  {id:'goal',type:'single',q:'¿Qué querés lograr?',s:'Elegí lo principal. Podés cambiarlo cuando quieras.',opts:[['recomp','Ganar músculo y perder grasa','Recomposición: la combinación más pedida.'],['musculo','Ganar masa muscular','Crecer, sin tanta prioridad en el cardio.'],['grasa','Perder grasa','Conservar el músculo mientras bajás.'],['fuerza','Ganar fuerza','Levantar más en los básicos.'],['salud','Estar activo y sano','Sesiones simples y sostenibles.']]},
  {id:'exp',type:'single',q:'¿Cuánta experiencia tenés?',s:'Define cuánto trabajo por sesión es razonable.',opts:[['nuevo','Recién empiezo','Menos de 6 meses entrenando.'],['medio','Intermedio','Entre 6 meses y 2 años.'],['pro','Avanzado','Más de 2 años con constancia.']]},
  {id:'freq',type:'freq',q:'¿Cuántas veces por semana?',s:'Ideal es lo que querés. Mínimo es lo que no te perdonás bajar. El coach usa los dos.'},
  {id:'avail',type:'avail',q:'¿Qué días solés poder ir?',s:'Son tus días habituales. Igual podés entrenar cualquier otro día.'},
  {id:'time',type:'time',q:'¿Cuánto dura tu sesión típica?',s:'Después podés cambiarlo día por día.'},
  {id:'focus',type:'multi',max:2,q:'¿Algo que quieras priorizar?',s:'Hasta 2. Si no, dejalo vacío y va parejo.',opts:[['pecho','Pecho'],['espalda','Espalda'],['hombros','Hombros'],['brazos','Brazos'],['piernas','Piernas'],['glúteos','Glúteos'],['abdomen','Abdomen']]},
  {id:'pains',type:'multi',max:9,q:'¿Tenés alguna molestia?',s:'Evito los ejercicios que la cargan. Si no tenés ninguna, seguí.',opts:[['hombro','Hombro'],['rodilla','Rodilla'],['espalda','Espalda baja']]},
  {id:'cardio',type:'single',q:'¿Sumo cardio suave al final?',s:'Solo cuando sobra tiempo, nunca a costa de la pesas.',opts:[['si','Sí, si sobra tiempo','Ayuda a bajar grasa sin comerse la recuperación.'],['no','No, solo pesas','']]},
  {id:'equip',type:'equip',q:'¿Qué hay en tu gimnasio?',s:'Tildá lo que hay. Después lo ajustás en Mi gym.'}
];
function canNext(){
  const st=OB[ob.step],a=ob.ans;
  if(st.id==='goal')return !!a.goal;
  if(st.id==='exp')return !!a.exp;
  if(st.id==='avail')return a.avail.length>=a.min;
  if(st.id==='cardio')return a.cardio!==null;
  return true;
}
/* Bienvenida: cuatro pantallas saltables antes de la encuesta, con "Ya tengo un respaldo" para restaurar datos. */
const WEL=[
  {img:'horni-flex',w:200,t:'¡Hola! Soy Horni',p:'Tu coach de gimnasio. Construimos tu progreso ladrillo a ladrillo.'},
  {img:'horni-listo',w:110,t:'Cada día, tu plan',p:'Te digo qué entrenar según tu semana, tu descanso y el tiempo que tengas. Y siempre te explico por qué.',demo:'<div class="card" style="text-align:left"><b>Hoy · Pecho y tríceps</b><br><span class="muted">45 min · 5 ejercicios</span></div>'},
  {img:'horni-ladrillo',w:110,t:'Anotá y subí de carga',p:'Registrás cada serie con un toque, el descanso corre solo y te aviso cuándo conviene subir el peso.',demo:'<div class="card" style="text-align:left"><b>Press banca</b><br><span class="muted">Serie 2 de 3 · 62,5 kg × 8</span></div>'},
  {rk:true,t:'Crecé con Horni',p:'Cada sesión es un ladrillo. Con ellos subís de rango, de Huevo a Maestro Hornero. Los rangos nunca bajan.'}
];
function viewWelcome(){
  const w=welcome;
  if(w.restore)return `<div class="wel"><h1>Restaurar mis datos</h1><p class="sub">Pegá el respaldo que copiaste desde Mi gym.</p>
  <textarea id="bk" aria-label="Respaldo" placeholder="Pegá acá el respaldo"></textarea>
  <div class="stack" style="margin-top:14px;width:100%"><button class="btn primary block big" data-act="restoredata">Restaurar</button><button class="btn block" data-act="w-restore">Volver</button></div></div>`;
  const st=WEL[w.i],last=w.i===WEL.length-1;
  const pic=st.rk?`<div class="wrk">${['huevo','pichon','volanton','hornero','fornido'].map(k=>`<img src="img/rango-${k}.webp" alt="" decoding="async">`).join('')}</div>`
    :`<img class="wpic" src="img/${st.img}.webp" width="${st.w}" alt="" decoding="async">`;
  return `<div class="wel">
    <div class="wtop">${w.i>0?'<button class="btn small" data-act="w-back">Atrás</button>':'<span></span>'}${last?'<span></span>':'<button class="btn small" data-act="w-skip">Saltar</button>'}</div>
    <div class="wmid">${pic}<h1>${st.t}</h1>${st.demo||''}<p class="wp">${st.p}</p></div>
    <div class="pg" aria-label="Pantalla ${w.i+1} de ${WEL.length}">${WEL.map((_,k)=>`<i class="${k===w.i?'on':''}"></i>`).join('')}</div>
    <div class="stack" style="width:100%">
      <button class="btn primary block big" data-act="${last?'w-skip':'w-next'}">${last?'Armar mi plan':w.i===0?'Empezar':'Seguir'}</button>
      ${last?`<p class="muted" style="text-align:center;font-size:14px">${OB.length} preguntas cortas</p>`:''}
      ${w.i===0?'<button class="btn block" data-act="w-restore">Ya tengo un respaldo</button>':''}
    </div></div>`;
}
function viewOb(){
  const st=OB[ob.step],a=ob.ans,n=OB.length;
  let body='';
  if(st.type==='single')body=st.opts.map(([v,l,d])=>`<button class="opt" data-act="ob-single" data-k="${st.id}" data-v="${v}" aria-pressed="${a[st.id]===v}"><b>${l}</b>${d?`<span>${d}</span>`:''}</button>`).join('');
  else if(st.type==='multi')body=`<div class="chips">${st.opts.map(([v,l])=>`<button class="chip" data-act="ob-multi" data-k="${st.id}" data-v="${v}" aria-pressed="${a[st.id].includes(v)}">${l}</button>`).join('')}</div>`;
  else if(st.type==='freq')body=`<h2>Ideal por semana</h2><div class="chips">${[2,3,4,5,6].map(x=>`<button class="chip" data-act="ob-num" data-k="ideal" data-v="${x}" aria-pressed="${a.ideal===x}">${x}</button>`).join('')}</div><h2>Mínimo aceptable</h2><div class="chips">${Array.from({length:a.ideal},(_,i)=>i+1).map(x=>`<button class="chip" data-act="ob-num" data-k="min" data-v="${x}" aria-pressed="${a.min===x}">${x}</button>`).join('')}</div>`;
  else if(st.type==='avail')body=`<div class="chips">${DOWN.map((d,i)=>`<button class="chip" data-act="ob-day" data-v="${i}" aria-pressed="${a.avail.includes(i)}" style="min-width:52px">${cap(d.slice(0,3))}</button>`).join('')}</div><p class="muted" style="margin-top:12px;font-size:14px">${a.avail.length>=a.min?'Marcaste '+a.avail.length+' días.':'Marcá al menos '+a.min+' días, tu mínimo.'}</p>`;
  else if(st.type==='time')body=`<div class="chips">${[30,45,60,75,90].map(x=>`<button class="chip" data-act="ob-num" data-k="time" data-v="${x}" aria-pressed="${a.time===x}">${x} min</button>`).join('')}</div>`;
  else if(st.type==='equip')body=`<div class="card"><div class="eqs">${EQUIP.map(([k,l])=>`<label class="eq" for="eq-${k}"><input type="checkbox" id="eq-${k}" data-eq="${k}" ${prof().equip[k]!==false?'checked':''}><span>${l}</span></label>`).join('')}</div></div>`;
  const last=ob.step===n-1;
  return `<p class="muted" style="font-size:14px">Paso ${ob.step+1} de ${n}</p>
  <div class="prog"><i style="width:${(ob.step+1)/n*100}%"></i></div>
  <h1>${st.q}</h1><p class="sub" style="margin-bottom:16px">${st.s}</p>
  <div class="stack">${body}</div>
  <div class="row2" style="margin-top:24px">
    ${ob.step>0?'<button class="btn" data-act="ob-back">Atrás</button>':(S.goals?'<button class="btn" data-act="ob-cancel">Cancelar</button>':'')}
    <button class="btn primary" style="flex:1" data-act="ob-next" ${canNext()?'':'disabled'}>${last?'Armar mi plan':'Siguiente'}</button>
  </div>`;
}
function finishOb(){
  const a=ob.ans;
  S.goals={goal:a.goal,exp:a.exp,ideal:a.ideal,min:Math.min(a.min,a.ideal),avail:[...a.avail].sort((x,y)=>x-y),time:a.time,focus:a.focus,pains:a.pains,cardio:a.cardio==='si'};
  S.today=null;S.rotation=0;S.planAt=Date.now();selDay=null;ob=null;tab='hoy';save();render();window.scrollTo(0,0);
}

/* ---------- vistas ---------- */
const chip=(act,k,v,label,on)=>`<button class="chip" data-act="${act}" data-k="${k}" data-v="${v}" aria-pressed="${on}">${label}</button>`;

function weekStrip(c){
  const G=S.goals;
  return `<div class="week">${DOWS.map((l,i)=>{
    const t=c.ws+i*DAY,trained=c.H.some(h=>dayKey(h.date)===dayKey(t));
    return `<div><small>${l}</small><div class="dot ${trained?'on':''} ${i===c.d0?'today':''} ${!G.avail.includes(i)&&!trained?'off':''}" aria-label="${DOWN[i]}${trained?': entrenaste':''}">${trained?'✓':''}</div></div>`;
  }).join('')}</div>`;
}

/* Horni: el coach adulto. La pose cambia con el estado del día. Es decorativo (alt vacío). */
const HORNI={listo:[176,193],ladrillo:[176,163],descanso:[176,172],festejo:[176,147]};
const HORNI_POSE={go:'listo',must:'ladrillo',rest:'descanso',done:'festejo',weekdone:'festejo'};
const horniImg=pose=>{const d=HORNI[pose]||HORNI.listo;return `<img class="horni" src="img/horni-${HORNI[pose]?pose:'listo'}.webp" width="${d[0]}" height="${d[1]}" alt="" decoding="async">`};

/* Hoy: lo secundario (motivos, ajustes, lista, más notas) está plegado. El estado se guarda acá para que sobreviva al render. */
const hoyOpen={};
function viewHoy(){
  if(S.session)return viewSession();
  const R=recommend(),c=R.c,G=S.goals,T=todayCfg(),st=R.state;
  const titles={done:'Hoy ya entrenaste',weekdone:'Semana cumplida',rest:'Hoy conviene descansar',must:'Hoy toca sí o sí',go:'Hoy: '+R.best.d.n};
  const cls=st==='done'||st==='weekdone'?'good':st==='rest'||st==='must'?'warn':'';
  const showB=st==='go'||st==='must'||force;
  let lead='';
  if(st==='must')lead=`<p style="font-weight:600">${esc(R.best.d.n)}</p>`;
  if(st==='done')lead='<p>Buen trabajo. Descansá y comé bien.</p>';
  if(st==='weekdone')lead=`<p>Hiciste ${c.week.length} sesiones y tu ideal era ${G.ideal}. Si te quedan ganas, caminá o hacé cardio suave.</p>`;
  const why=`<button class="tog" data-act="tog" data-v="why" aria-expanded="${!!hoyOpen.why}">¿Por qué?</button>${hoyOpen.why?`<ul class="why">${R.why.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>`:''}`;
  const reco=`<div class="reco ${cls}">${horniImg(HORNI_POSE[st])}<h1>${titles[st]}</h1>${lead}${why}${showB?'':'<div style="margin-top:14px"><button class="btn small" data-act="force">Entrenar igual</button></div>'}</div>`;
  let builder='';
  if(showB){
    const pl=makePlan(),split=SPLITS[G.ideal];
    const rows=pl.kept.map(i=>{const ex=EXMAP[i.exId];return `<div class="plan-row"><span class="t">${esc(ex.name)}${i.pairId?' <span class="tag">superserie</span>':''}</span><span class="s">${i.sets} × ${repTxt(ex)}</span></div>`}).join('')+(pl.cardio?`<div class="plan-row"><span class="t">Cardio suave</span><span class="s">${pl.cardio} min</span></div>`:'');
    const out=pl.dropped.length?`<p class="muted" style="margin-top:10px;font-size:14px">Fuera por tiempo: ${pl.dropped.map(d=>esc(EXMAP[d.exId].name)).join(', ')}.</p>`:'';
    const n=pl.kept.length;
    const adj=hoyOpen.adj?`<div class="card" style="margin-top:8px">
      <h2 style="margin-top:0">¿Cómo venís hoy?</h2>
      <div class="chips">${GANAS.map(([v,l])=>chip('today','ganas',v,l,T.ganas===v)).join('')}</div>
      <h2>Tiempo</h2>
      <div class="chips">${[30,45,60,75,90].map(m=>chip('today','time',m,m+' min',T.time===m)).join('')}</div>
      <h2>Sesión</h2>
      <select id="daySel" aria-label="Día de la rutina">${split.map((d,i)=>`<option value="${i}" ${i===pl.idx?'selected':''}>${d.n}${i===R.best.i?' (recomendado)':''}</option>`).join('')}</select></div>`:'';
    const exs=hoyOpen.ex?`<div class="card" style="margin-top:8px">${rows||'<p class="muted">No hay ejercicios posibles con este equipo y estas molestias. Revisá Mi gym.</p>'}${out}</div>`:'';
    builder=`
    <div class="card" style="margin-top:14px">
      <div class="big" style="font-size:24px">≈ ${pl.totalMin} min · ${n} ${n===1?'ejercicio':'ejercicios'}</div>
      ${deloadOn()?'<p class="tag good" style="margin-top:6px">Semana liviana</p>':''}
      <div style="margin-top:12px"><button class="btn primary block big" data-act="start" ${n?'':'disabled'}>Empezar sesión</button></div>
      <div class="acts" style="margin-top:8px"><button class="tog" data-act="tog" data-v="adj" aria-expanded="${!!hoyOpen.adj}">Ajustar</button><button class="tog" data-act="tog" data-v="ex" aria-expanded="${!!hoyOpen.ex}">Ver ejercicios</button></div>
    </div>${adj}${exs}`;
  }
  const il=insights(R);
  if(!il.length)il.push({m:'Todo en orden: seguí con el plan.'});
  const insHTML=i=>`<div class="insight"><p>${esc(i.m)}</p>${i.b?`<div><button class="btn small primary" data-act="ins" data-v="${i.b[0]}">${i.b[1]}</button></div>`:''}</div>`;
  const rest=il.slice(1);
  const ins=insHTML(il[0])+(rest.length?`<button class="tog" data-act="tog" data-v="more" aria-expanded="${!!hoyOpen.more}">Más del coach (${rest.length})</button>${hoyOpen.more?rest.map(insHTML).join(''):''}`:'');
  return `
  <div class="hdr"><div><h1 style="font-size:30px">${cap(DOWN[c.d0])}</h1><p class="sub">${c.week.length} de ${G.ideal} sesiones esta semana</p></div></div>
  <div class="card" style="margin:8px 0 14px">${weekStrip(c)}</div>
  ${reco}
  ${builder}
  <h2>Tu coach</h2><div class="stack">${ins}</div>`;
}

function itemHTML(it,n){
  if(it.exId==='cardio'){
    const on=it.done[0].ok;
    return `<article class="ex ${on?'done':''}" data-uid="${it.uid}"><div class="ex-top"><div class="num">${n}</div><div style="flex:1"><h3>Cardio suave</h3><p class="meta">${it.min} min · cinta inclinada, bici o elíptico · ritmo en que podés hablar</p></div></div><button class="btn ${on?'':'primary'}" data-act="cardio">${on?'Hecho ✓':'Marcar como hecho'}</button></article>`;
  }
  const ex=EXMAP[it.exId],s=S.session;
  const doneN=it.done.filter(d=>d.ok).length,full=doneN===it.done.length;
  const partner=it.pairId&&s.items.find(x=>x.uid===it.pairId);
  const sup=partner?`<span class="tag">Superserie con ${esc(EXMAP[partner.exId].name)}</span>`:'';
  const yt='https://www.youtube.com/results?search_query='+encodeURIComponent(ex.name+' cómo hacer técnica');
  const rows=it.done.map((d,i)=>`<div class="set"><span class="i">${i+1}</span><input id="w-${it.uid}-${i}" type="text" inputmode="decimal" data-f="w" data-i="${i}" value="${esc(d.w)}" placeholder="kg" aria-label="Peso serie ${i+1}"><input id="r-${it.uid}-${i}" type="text" inputmode="numeric" data-f="r" data-i="${i}" value="${esc(d.r)}" placeholder="${ex.unit?'seg':'reps'}" aria-label="${ex.unit?'Segundos':'Repeticiones'} serie ${i+1}"><button class="tick ${d.ok?'on':''}" data-act="tick" data-i="${i}" aria-pressed="${d.ok}" aria-label="Serie ${i+1} hecha">✓</button></div>`).join('');
  return `<article class="ex ${full?'done':''}" data-uid="${it.uid}">
    <div class="ex-top"><div class="num">${n}</div><div style="flex:1"><h3>${esc(ex.name)}</h3><p class="meta">${ex.muscle} · ${it.sets} × ${repTxt(ex)} · descanso ${mmss(restS(ex))}</p>${sup}</div></div>
    <p class="hint">${esc(hint(it.exId))}</p>
    <div class="lbls"><span></span><span>kg</span><span>${ex.unit?'seg':'reps'}</span><span></span></div>
    ${rows}
    <div class="acts">
      <a class="btn small" href="${yt}" target="_blank" rel="noopener">▶ Ver video</a>
      ${doneN===0?'<button class="btn small" data-act="swap">Cambiar / no hay máquina</button>':''}
      <button class="btn small" data-act="addset">+ Serie</button>
    </div>
  </article>`;
}

/* Vista de sesión: "foco" (una serie a la vez, por defecto) o "lista" (todo el ejercicio a la vista). Se elige en Mi gym. */
const svMode=()=>S.pref.sv==='lista'?'lista':'foco';
function focusPick(s){
  const open=s.items.filter(i=>i.done.some(d=>!d.ok));
  if(!open.length)return null;
  let cur=open[0];
  const partner=cur.pairId&&s.items.find(x=>x.uid===cur.pairId);
  if(partner&&partner.done.some(d=>!d.ok)){
    const nd=x=>x.done.filter(d=>d.ok).length;
    if(nd(partner)<nd(cur))cur=partner; /* superserie: alterna */
  }
  return cur;
}
function viewFocus(){
  const s=S.session,it=focusPick(s);
  const total=s.items.filter(i=>i.exId!=='cardio').length;
  const dn=s.items.filter(i=>i.exId!=='cardio'&&i.done.every(d=>d.ok)).length;
  const head=`<div class="hdr"><p class="sub" style="margin:0">Ejercicio ${Math.min(dn+1,total)} de ${total} · plan ≈ ${s.planMin} min</p><div class="big muted" id="elapsed" style="font-size:22px">0:00</div></div>`;
  const foot=`<div class="acts" style="margin-top:14px"><button class="btn small" data-act="sv" data-v="lista">Ver sesión completa</button><button class="btn small" data-act="timeopen">Me quedan menos minutos</button></div>`;
  if(!it)return `<div class="fwrap">${head}<div class="card" style="margin-top:12px;overflow:hidden">${horniImg('festejo')}<h1>¡Terminaste!</h1><p>Guardá la sesión para sumar tu ladrillo.</p></div><div class="stack" style="margin-top:16px"><button class="btn primary block big" data-act="finish">Terminar y guardar</button></div>${foot}</div>`;
  if(it.exId==='cardio')return `<div class="fwrap">${head}<article class="ex" data-uid="${it.uid}" style="margin-top:12px"><h1>Cardio suave</h1><p class="meta">${it.min} min · cinta inclinada, bici o elíptico · ritmo en que podés hablar</p><button class="btn primary block big" data-act="cardio">Listo, cardio hecho</button></article>${foot}</div>`;
  const ex=EXMAP[it.exId],i=it.done.findIndex(d=>!d.ok),d=it.done[i];
  const lastOk=it.done.map(x=>x.ok).lastIndexOf(true);
  const partner=it.pairId&&s.items.find(x=>x.uid===it.pairId);
  const sup=partner?`<span class="tag">Superserie con ${esc(EXMAP[partner.exId].name)}</span>`:'';
  const yt='https://www.youtube.com/results?search_query='+encodeURIComponent(ex.name+' cómo hacer técnica');
  const first=(!S.last[it.exId]&&!d.w&&ex.needs.length)?startKg(ex):0;
  const dots=it.done.map((x,k)=>`<i class="${x.ok?'ok':k===i?'cur':''}"></i>`).join('');
  const stp=(f,label,val,ph)=>`<div class="fstep"><label for="f-${f}">${label}</label><div class="fctl"><button class="sb" data-act="step" data-f="${f}" data-d="-1" data-i="${i}" aria-label="Bajar ${label}">−</button><input id="f-${f}" type="text" inputmode="${f==='w'?'decimal':'numeric'}" data-f="${f}" data-i="${i}" value="${esc(val)}" placeholder="${ph}" aria-label="${label}"><button class="sb" data-act="step" data-f="${f}" data-d="1" data-i="${i}" aria-label="Subir ${label}">+</button></div></div>`;
  return `<div class="fwrap">${head}
  <article class="ex focus" data-uid="${it.uid}" style="margin-top:12px">
    <div><h1 style="font-size:28px">${esc(ex.name)}</h1><p class="meta">${ex.muscle} · serie ${i+1} de ${it.done.length} · descanso ${mmss(restS(ex))}</p>${sup}</div>
    <div class="fdots" aria-hidden="true">${dots}</div>
    <p class="hint">${esc(hint(it.exId))}</p>
    ${stp('w','Peso (kg)',d.w,'kg')}
    ${first?`<button class="btn small" data-act="usew" data-v="${first}" data-i="${i}">Usar ${first} kg para empezar</button>`:''}
    ${stp('r',ex.unit?'Segundos':'Repeticiones',d.r,ex.unit?'seg':'reps')}
    <button class="btn primary block big" data-act="tick" data-i="${i}">Listo, serie hecha</button>
    <div class="acts">
      <a class="btn small" href="${yt}" target="_blank" rel="noopener">▶ Ver video</a>
      ${lastOk>=0?`<button class="btn small" data-act="tick" data-i="${lastOk}">Deshacer serie ${lastOk+1}</button>`:''}
      <button class="tog" data-act="tog" data-v="ses" aria-expanded="${!!hoyOpen.ses}">Más</button>
    </div>
    ${hoyOpen.ses?`<div class="acts">
      ${dn===0&&it.done.every(x=>!x.ok)?'<button class="btn small" data-act="swap">Cambiar / no hay máquina</button>':''}
      <button class="btn small" data-act="addset">+ Serie</button>
      <button class="btn small" data-act="sv" data-v="lista">Ver sesión completa</button>
      <button class="btn small" data-act="timeopen">Me quedan menos minutos</button>
    </div>`:''}
  </article></div>`;
}

function viewSession(){
  if(svMode()==='foco')return viewFocus();
  const s=S.session;
  const total=s.items.filter(i=>i.exId!=='cardio').length;
  const done=s.items.filter(i=>i.exId!=='cardio'&&i.done.every(d=>d.ok)).length;
  const sk=s.skipped.length?`<h2>Fuera de esta sesión</h2><div class="stack">${s.skipped.map(i=>`<div class="card" data-uid="${i.uid}"><div class="hdr" style="align-items:center"><span style="font-weight:600">${esc(EXMAP[i.exId].name)}</span><button class="btn small" data-act="restore">Volver a agregar</button></div></div>`).join('')}</div>`:'';
  return `
  <div class="hdr"><div><h1>${esc(s.name)}</h1><p class="sub">Ejercicio ${Math.min(done+1,total)} de ${total} · plan ≈ ${s.planMin} min</p></div><div class="big" id="elapsed">0:00</div></div>
  <div class="acts" style="margin:10px 0 14px"><button class="btn small primary" data-act="timeopen">Me quedan menos minutos</button><button class="btn small" data-act="sv" data-v="foco">Una serie a la vez</button></div>
  <div class="stack">${s.items.map((it,i)=>itemHTML(it,i+1)).join('')}</div>
  ${sk}
  <div class="stack" style="margin-top:20px"><button class="btn primary block" data-act="finish">Terminar y guardar</button><button class="btn block danger" data-act="discardopen">Descartar sesión</button></div>`;
}

function whyPlan(){
  const G=S.goals,b=[];
  b.push({2:'2 días: cuerpo completo cada vez. Es lo mínimo para progresar.',3:'3 días: cuerpo completo A, B y C. Cada músculo se entrena 3 veces por semana.',4:'4 días: tren superior e inferior. Cada músculo 2 veces por semana, lo más eficiente para crecer.',5:'5 días: empuje, tirón y piernas, más un superior y un inferior.',6:'6 días: empuje, tirón y piernas, dos veces por semana.'}[G.ideal]);
  b.push({musculo:'Ejercicios pesados de 6-10 repeticiones en los grandes y 10-15 en los de aislamiento, dejando 1-2 repeticiones en reserva.',recomp:'Trabajo de hipertrofia más cardio suave al final cuando sobra tiempo. La comida pesa tanto como el gym: proteína alta y un déficit chico. La sumamos en la próxima etapa.',grasa:'Mantener la carga en la barra para conservar el músculo, con cardio suave cuando hay tiempo.',fuerza:'Básicos con 4-6 repeticiones y descansos de 3 minutos.',salud:'Sesiones simples, buena técnica y cardio suave.'}[G.goal]);
  if(G.focus.length)b.push('Prioridad extra en '+G.focus.join(' y ')+': sube la prioridad de esos ejercicios y suma uno más cuando entra en el tiempo.');
  b.push('Cada día elijo la sesión según qué músculos descansaron, cuántas series te faltan esta semana y cuántos días quedan para llegar a tu mínimo.');
  b.push('Con pocas ganas te propongo una versión corta. Un día corto vale más que un día salteado.');
  return b;
}
function viewPlan(){
  const G=S.goals,c=ctx(),split=SPLITS[G.ideal];
  return `<h1>Mi plan</h1><p class="sub">Tu perfil y tu rutina. Tocá un dato para cambiarlo.</p>
  <h2>Esta semana</h2><div class="card">${weekStrip(c)}<p class="muted" style="font-size:14px;margin-top:10px">${c.week.length} de ${G.ideal} sesiones · mínimo ${G.min} · racha ${streakWeeks(c)} semanas</p></div>
  <h2>Tu perfil</h2>
  <div class="card">
    ${[['goal','Objetivo',GOAL_L[G.goal]],['exp','Nivel',EXP_L[G.exp]],['freq','Frecuencia',G.ideal+' ideal · '+G.min+' mínimo'],['avail','Días habituales',G.avail.map(i=>cap(DOWN[i].slice(0,3))).join(', ')],['time','Tiempo típico',G.time+' min'],['focus','Prioridad',G.focus.length?G.focus.join(', '):'Pareja'],['pains','Molestias',G.pains.length?G.pains.join(', '):'Ninguna'],['cardio','Cardio final',G.cardio?'Sí, si sobra tiempo':'No']].map(([id,l,v])=>`<button class="kv kvb" data-act="ge-open" data-id="${id}"><span>${l}</span><span>${esc(v)} ›</span></button>`).join('')}
  </div>
  <h2>Tu rutina</h2>
  <div class="card">${split.map((d,i)=>`<div class="plan-row"><span class="t">${esc(d.n)}</span><span class="s">${dayMuscles(d).join(', ')}</span></div>`).join('')}<p class="muted" style="font-size:13px;margin-top:8px">No hay orden fijo: cada día el coach elige cuál toca.</p></div>
  <button class="tog" data-act="tog" data-v="whyplan" aria-expanded="${!!hoyOpen.whyplan}">¿Por qué este plan?</button>
  ${hoyOpen.whyplan?`<div class="card"><ul class="why" style="margin:0">${whyPlan().map(w=>`<li>${esc(w)}</li>`).join('')}</ul></div>`:''}
  <div class="stack" style="margin-top:18px"><button class="btn primary block" data-act="tab" data-v="hoy">Ver qué toca hoy</button><button class="btn block" data-act="redo">Rehacer la encuesta</button></div>`;
}

function rankCard(){
  const n=bricks(),i=rankIdx(n),r=RANKS[i],nx=RANKS[i+1];
  const pct=nx?Math.round((n-r.min)/(nx.min-r.min)*100):100;
  const strip=RANKS.map((x,k)=>`<figure class="rk ${k===i?'cur':k<i?'':'lock'}"><img src="img/rango-${x.k}.webp" alt="" decoding="async"><figcaption>${x.n}</figcaption></figure>`).join('');
  return `<div class="card rank"><div class="rtop"><img src="img/rango-${r.k}.webp" alt="" decoding="async"><div><h3>${r.n}</h3><p class="muted" style="font-size:14px">${n} ${n===1?'ladrillo':'ladrillos'} · ${r.d}</p></div></div>
  ${nx?`<div class="rbar" role="progressbar" aria-valuemin="0" aria-valuemax="${nx.min}" aria-valuenow="${n}" aria-label="Progreso al próximo rango"><i style="width:${pct}%"></i></div><p class="muted" style="font-size:13px">Te faltan ${nx.min-n} para ${nx.n}</p>`:'<p class="muted" style="font-size:13px">Llegaste al rango más alto. Seguí sumando ladrillos.</p>'}
  <button class="tog" data-act="tog" data-v="rangos" aria-expanded="${!!hoyOpen.rangos}">Ver todos los rangos</button>
  ${hoyOpen.rangos?`<div class="rstrip" aria-label="Todos los rangos">${strip}</div><p class="muted" style="font-size:13px">Cada sesión guardada es un ladrillo. Los rangos nunca bajan.</p>`:''}</div>`;
}
function viewHist(){
  const now=Date.now(),wk=S.history.filter(h=>now-h.date<7*DAY);
  const sets={};MUSCLES.forEach(m=>sets[m]=0);
  wk.forEach(h=>h.entries.forEach(e=>{const m=EXMAP[e.exId]&&EXMAP[e.exId].muscle;if(m)sets[m]+=e.sets.length}));
  const bars=MUSCLES.map(m=>`<div class="bar"><span>${m}</span><div class="tr"><div class="fl ${sets[m]>=10?'ok':''}" style="width:${Math.min(100,sets[m]/12*100)}%"></div></div><b>${sets[m]}</b></div>`).join('');
  const list=S.history.slice().sort((a,b)=>b.date-a.date).map(h=>{
    const nSets=h.entries.reduce((a,e)=>a+e.sets.length,0);
    const vol=h.entries.reduce((a,e)=>a+e.sets.reduce((b,x)=>b+x.w*x.r,0),0);
    const d=new Date(h.date).toLocaleDateString('es-AR',{weekday:'short',day:'numeric',month:'short'});
    const det=h.entries.map(e=>`<p style="font-size:14px;margin-top:6px"><b>${esc(EXMAP[e.exId]?EXMAP[e.exId].name:e.exId)}</b><br><span class="muted">${e.sets.map(x=>(x.w?nf.format(x.w)+'×':'')+x.r).join(' · ')}</span></p>`).join('');
    return `<details><summary><span>${esc(d)} · ${esc(h.name)}</span><span class="muted">${h.mins} min</span></summary><p class="muted" style="font-size:14px;margin-top:6px">${nSets} series · ${nf.format(Math.round(vol))} kg de volumen${h.cardio?' · cardio '+h.cardio+' min':''}</p>${det}</details>`;
  }).join('');
  return `<h1>Historial</h1><p class="sub">${S.history.length} sesiones guardadas</p>
  <h2>Tu rango</h2>${rankCard()}
  ${S.history.length?`<h2>Series por músculo · últimos 7 días</h2>
  <div class="card">${bars}<p class="muted" style="font-size:13px;margin-top:8px">Meta: 10 series por músculo por semana. En verde si la alcanzaste.</p></div>
  <h2>Sesiones</h2>
  <div class="card">${list}</div>`:'<p class="muted" style="margin-top:16px">Tu primera sesión aparece acá.</p>'}`;
}

function viewGym(){
  const p=prof(),multi=S.profiles.length>1,open=multi||hoyOpen.gyms;
  return `<h1>Mi gym</h1><p class="sub">Tildá lo que hay y solo te propongo lo que podés hacer.</p>
  <h2>Equipamiento</h2>
  <div class="card"><div class="eqs">${EQUIP.map(([k,l])=>`<label class="eq" for="eq-${k}"><input type="checkbox" id="eq-${k}" data-eq="${k}" ${p.equip[k]!==false?'checked':''}><span>${l}</span></label>`).join('')}</div><p class="muted" style="font-size:13px;margin-top:6px">Peso corporal siempre disponible.</p></div>
  <h2>Vista de la sesión</h2>
  <div class="chips">${chip('sv','','foco','Una serie a la vez',svMode()==='foco')}${chip('sv','','lista','Lista completa',svMode()==='lista')}</div>
  <h2>Gimnasios</h2>
  ${multi?'':`<button class="tog" data-act="tog" data-v="gyms" aria-expanded="${!!hoyOpen.gyms}">Tengo más de un gym</button>`}
  ${open?`<div class="stack">
    <select id="profSel" aria-label="Gimnasio activo">${S.profiles.map(x=>`<option value="${x.id}" ${x.id===p.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select>
    <input type="text" id="profName" value="${esc(p.name)}" aria-label="Nombre del gimnasio">
    <div class="row2"><button class="btn small" data-act="newprof">Nuevo gym (copia este)</button>${multi?'<button class="btn small danger" data-act="delprof">Borrar este gym</button>':''}</div>
  </div>`:''}
  <h2>Respaldo</h2>
  <div class="card stack"><p class="muted" style="font-size:14px">Tus datos viven solo en este navegador. Guardá un respaldo en tus notas.</p>
  <textarea id="bk" aria-label="Respaldo de datos" spellcheck="false"></textarea>
  <div class="row2"><button class="btn small" data-act="backup">Generar y copiar</button><button class="btn small" data-act="restoredata">Restaurar</button></div></div>`;
}

function render(){
  const inOb=!!ob;
  $('#nav').hidden=inOb;
  $('#app').innerHTML=inOb?(welcome?viewWelcome():viewOb()):tab==='hoy'?viewHoy():tab==='plan'?viewPlan():tab==='hist'?viewHist():viewGym();
  ['hoy','plan','hist','gym'].forEach(t=>{const b=$('#nav-'+t);if(t===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  renderSheet();
}

function renderSheet(){
  const el=$('#sheet');
  if(!sheet){el.hidden=true;el.innerHTML='';return}
  let h='';
  if(sheet.type==='swap'){
    const it=S.session.items.find(i=>i.uid===sheet.uid),ex=EXMAP[it.exId],al=alts(it);
    h=`<h1>Cambiar</h1><p class="sub">${esc(ex.name)}</p>
    ${ex.needs.length?`<h2>¿Falta algo en este gym?</h2><div class="stack">${ex.needs.map(k=>`<button class="btn" data-act="missing" data-k="${k}">No hay: ${esc(EQL[k])}</button>`).join('')}</div>`:''}
    <h2>Alternativas</h2><div class="stack">${al.map(e=>`<button class="alt" data-act="pickalt" data-id="${e.id}"><span>${esc(e.name)}<small>${e.needs.map(k=>EQL[k]).join(' + ')||'Sin equipo'}</small></span><span class="muted">${e.muscle}</span></button>`).join('')||'<p class="muted">No encontré alternativas con el equipo tildado.</p>'}</div>
    <div style="margin-top:14px"><button class="btn block" data-act="closesheet">Cerrar</button></div>`;
  }else if(sheet.type==='edit'){
    const st=OB.find(o=>o.id===sheet.id),G=S.goals;
    let body='';
    if(st.type==='single'){const cur=st.id==='cardio'?(G.cardio?'si':'no'):G[st.id];body=`<div class="stack">${st.opts.map(([v,l,d])=>`<button class="opt" data-act="ge-single" data-k="${st.id}" data-v="${v}" aria-pressed="${cur===v}"><b>${l}</b>${d?`<span>${d}</span>`:''}</button>`).join('')}</div>`}
    else if(st.type==='multi')body=`<div class="chips">${st.opts.map(([v,l])=>`<button class="chip" data-act="ge-multi" data-k="${st.id}" data-v="${v}" aria-pressed="${G[st.id].includes(v)}">${l}</button>`).join('')}</div>`;
    else if(st.type==='freq')body=`<h2>Ideal por semana</h2><div class="chips">${[2,3,4,5,6].map(x=>`<button class="chip" data-act="ge-num" data-k="ideal" data-v="${x}" aria-pressed="${G.ideal===x}">${x}</button>`).join('')}</div><h2>Mínimo aceptable</h2><div class="chips">${Array.from({length:G.ideal},(_,i)=>i+1).map(x=>`<button class="chip" data-act="ge-num" data-k="min" data-v="${x}" aria-pressed="${G.min===x}">${x}</button>`).join('')}</div>`;
    else if(st.type==='avail')body=`<div class="chips">${DOWN.map((d,i)=>`<button class="chip" data-act="ge-day" data-v="${i}" aria-pressed="${G.avail.includes(i)}" style="min-width:52px">${cap(d.slice(0,3))}</button>`).join('')}</div><p class="muted" style="margin-top:10px;font-size:14px">Mínimo ${G.min} días.</p>`;
    else if(st.type==='time')body=`<div class="chips">${[30,45,60,75,90].map(x=>`<button class="chip" data-act="ge-num" data-k="time" data-v="${x}" aria-pressed="${G.time===x}">${x} min</button>`).join('')}</div>`;
    h=`<h1>${st.q}</h1><div style="margin:14px 0">${body}</div><button class="btn primary block" data-act="closesheet">Listo</button>`;
  }else if(sheet.type==='time'){
    h=`<h1>¿Cuánto te queda?</h1><p class="sub">Dejo lo más importante y descarto el resto.</p><div class="chips" style="margin:14px 0">${[10,15,20,30,40,50].map(m=>`<button class="chip" data-act="replan" data-v="${m}">${m} min</button>`).join('')}</div><button class="btn block" data-act="closesheet">Cerrar</button>`;
  }else if(sheet.type==='rankup'){
    const r=RANKS[sheet.to],o=RANKS[sheet.to-1];
    h=`<div class="up"><h1>¡Subiste de rango!</h1><div class="uprow"><img src="img/rango-${o.k}.webp" alt="" class="was"><span aria-hidden="true">→</span><img src="img/rango-${r.k}.webp" alt=""></div><h3>${r.n}</h3><p class="sub">Ladrillo ${bricks()}. ${r.d}</p>${RANKS[sheet.to+1]?`<p class="muted" style="font-size:14px">Próximo: ${RANKS[sheet.to+1].n} a los ${RANKS[sheet.to+1].min} ladrillos.</p>`:''}<div style="margin-top:14px"><button class="btn primary block big" data-act="closesheet">Seguir sumando</button></div></div>`;
  }else if(sheet.type==='discard'){
    h=`<h1>¿Descartar?</h1><p class="sub">Se pierde lo que registraste en esta sesión.</p><div class="stack" style="margin-top:14px"><button class="btn block danger" data-act="discard">Sí, descartar</button><button class="btn block" data-act="closesheet">Seguir entrenando</button></div>`;
  }
  el.innerHTML=`<div class="in" role="dialog" aria-modal="true">${h}</div>`;
  el.hidden=false;
}

function toast(m){
  const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,2600);
}
