/* Datos: equipamiento, biblioteca de ejercicios, plantillas de día y divisiones semanales. */
'use strict';
/* ---------- equipamiento ---------- */
const EQUIP=[['barra','Barra y discos'],['rack','Rack / jaula'],['banco','Banco regulable'],['mancuernas','Mancuernas'],['smith','Smith (barra guiada)'],['polea','Poleas / cruce'],['jalon','Jalón al pecho'],['remo_maq','Remo en máquina'],['prensa','Prensa de piernas'],['maq_pecho','Press de pecho en máquina'],['maq_hombro','Press de hombros en máquina'],['peck','Peck deck / contractora'],['ext_cuad','Sillón de cuádriceps'],['curl_fem','Curl femoral'],['gemelos','Máquina de gemelos'],['dominadas','Barra de dominadas'],['paralelas','Paralelas / fondos']];
const EQL=Object.fromEntries(EQUIP);

/* ---------- ejercicios ---------- */
const EX=[];
function E(name,slot,muscle,needs,kind,stress,o){
  const rep=(o&&o.rep)||(slot==='core'?[10,20]:kind==='c'?[6,10]:[10,15]);
  EX.push({id:slug(name),name,slot,muscle,needs:needs?needs.split(','):[],kind,stress:stress?stress.split(','):[],rep,unit:(o&&o.unit)||'',rest:kind==='c'?120:(slot==='core'?60:75)});
}
E('Press de banca con barra','horizontal_press','pecho','barra,banco','c','hombro');
E('Press inclinado con mancuernas','horizontal_press','pecho','mancuernas,banco','c','hombro');
E('Press de pecho en máquina','horizontal_press','pecho','maq_pecho','c','');
E('Press plano con mancuernas','horizontal_press','pecho','mancuernas,banco','c','hombro');
E('Press inclinado en Smith','horizontal_press','pecho','smith,banco','c','hombro');
E('Flexiones de brazos','horizontal_press','pecho','','c','');
E('Aperturas con mancuernas','chest_fly','pecho','mancuernas,banco','i','hombro');
E('Contractora (peck deck)','chest_fly','pecho','peck','i','');
E('Cruce de poleas','chest_fly','pecho','polea','i','');
E('Press militar con mancuernas sentado','vertical_press','hombros','mancuernas,banco','c','hombro');
E('Press de hombros en máquina','vertical_press','hombros','maq_hombro','c','');
E('Press militar con barra','vertical_press','hombros','barra,rack','c','hombro,espalda');
E('Press Arnold','vertical_press','hombros','mancuernas,banco','c','hombro');
E('Press de hombros en Smith','vertical_press','hombros','smith,banco','c','hombro');
E('Elevaciones laterales con mancuernas','lateral_raise','hombros','mancuernas','i','');
E('Elevaciones laterales en polea','lateral_raise','hombros','polea','i','');
E('Elevaciones laterales a un brazo apoyado','lateral_raise','hombros','mancuernas','i','');
E('Pájaros con mancuernas inclinado','rear_delt','hombros','mancuernas,banco','i','');
E('Pájaros en peck deck inverso','rear_delt','hombros','peck','i','');
E('Face pull en polea','rear_delt','hombros','polea','i','');
E('Extensión de tríceps en polea','triceps','tríceps','polea','i','');
E('Press francés con mancuernas','triceps','tríceps','mancuernas,banco','i','');
E('Extensión de tríceps sobre la cabeza con mancuerna','triceps','tríceps','mancuernas','i','');
E('Fondos en paralelas','triceps','tríceps','paralelas','c','hombro');
E('Fondos en banco','triceps','tríceps','banco','i','hombro');
E('Curl con barra','biceps','bíceps','barra','i','');
E('Curl alterno con mancuernas','biceps','bíceps','mancuernas','i','');
E('Curl martillo','biceps','bíceps','mancuernas','i','');
E('Curl en polea baja','biceps','bíceps','polea','i','');
E('Curl en banco inclinado','biceps','bíceps','mancuernas,banco','i','');
E('Remo con barra','horizontal_pull','espalda','barra','c','espalda');
E('Remo en polea baja sentado','horizontal_pull','espalda','polea','c','');
E('Remo con mancuerna a un brazo','horizontal_pull','espalda','mancuernas,banco','c','');
E('Remo en máquina','horizontal_pull','espalda','remo_maq','c','');
E('Remo pecho apoyado con mancuernas','horizontal_pull','espalda','mancuernas,banco','c','');
E('Remo en Smith','horizontal_pull','espalda','smith','c','espalda');
E('Jalón al pecho','vertical_pull','espalda','jalon','c','');
E('Dominadas','vertical_pull','espalda','dominadas','c','');
E('Jalón con agarre cerrado','vertical_pull','espalda','jalon','c','');
E('Dominadas supinas','vertical_pull','espalda','dominadas','c','');
E('Pullover con brazos rectos en polea','vertical_pull','espalda','polea','i','');
E('Sentadilla con barra','squat','cuádriceps','barra,rack','c','rodilla,espalda');
E('Prensa de piernas','squat','cuádriceps','prensa','c','rodilla');
E('Sentadilla goblet con mancuerna','squat','cuádriceps','mancuernas','c','rodilla');
E('Sentadilla en Smith','squat','cuádriceps','smith','c','rodilla');
E('Peso muerto rumano con barra','hinge','isquios','barra','c','espalda');
E('Peso muerto rumano con mancuernas','hinge','isquios','mancuernas','c','espalda');
E('Peso muerto rumano en Smith','hinge','isquios','smith','c','espalda');
E('Peso muerto convencional','hinge','isquios','barra','c','espalda');
E('Sentadilla búlgara con mancuernas','lunge','cuádriceps','mancuernas,banco','c','rodilla');
E('Zancadas caminando con mancuernas','lunge','cuádriceps','mancuernas','c','rodilla');
E('Step-up al banco con mancuernas','lunge','cuádriceps','mancuernas,banco','c','rodilla');
E('Zancadas en el lugar sin peso','lunge','cuádriceps','','c','rodilla');
E('Sillón de cuádriceps','leg_ext','cuádriceps','ext_cuad','i','rodilla');
E('Curl femoral acostado','leg_curl','isquios','curl_fem','i','');
E('Curl femoral sentado','leg_curl','isquios','curl_fem','i','');
E('Peso muerto rumano a una pierna con mancuerna','leg_curl','isquios','mancuernas','i','espalda');
E('Gemelos de pie en máquina','calf','gemelos','gemelos','i','');
E('Gemelos en prensa','calf','gemelos','prensa','i','');
E('Gemelos de pie en escalón','calf','gemelos','','i','');
E('Hip thrust con barra','glute','glúteos','barra,banco','c','');
E('Hip thrust con mancuerna','glute','glúteos','mancuernas,banco','c','');
E('Patada de glúteo en polea','glute','glúteos','polea','i','');
E('Puente de glúteos','glute','glúteos','','i','');
E('Plancha','core','core','','i','',{rep:[30,60],unit:'s'});
E('Plancha lateral','core','core','','i','',{rep:[20,45],unit:'s'});
E('Elevación de piernas colgado','core','core','dominadas','i','');
E('Crunch en polea','core','core','polea','i','');
E('Dead bug','core','core','','i','');
const EXMAP=Object.fromEntries(EX.map(e=>[e.id,e]));
const MUSCLES=['pecho','espalda','hombros','bíceps','tríceps','cuádriceps','isquios','glúteos','gemelos','core'];
const SLOT_MUSCLE={horizontal_press:'pecho',chest_fly:'pecho',vertical_press:'hombros',lateral_raise:'hombros',rear_delt:'hombros',triceps:'tríceps',biceps:'bíceps',horizontal_pull:'espalda',vertical_pull:'espalda',squat:'cuádriceps',hinge:'isquios',lunge:'cuádriceps',leg_ext:'cuádriceps',leg_curl:'isquios',calf:'gemelos',glute:'glúteos',core:'core'};
const FOCUS={pecho:['pecho'],espalda:['espalda'],hombros:['hombros'],brazos:['bíceps','tríceps'],piernas:['cuádriceps','isquios'],glúteos:['glúteos'],abdomen:['core']};
const FOCUS_ADD={pecho:['chest_fly'],espalda:['vertical_pull','horizontal_pull'],hombros:['lateral_raise','rear_delt'],'bíceps':['biceps'],'tríceps':['triceps'],'cuádriceps':['leg_ext','lunge'],isquios:['leg_curl','hinge'],'glúteos':['glute'],core:['core']};

/* ---------- plantillas de día y splits ---------- */
const TPL={
  FULL_A:[['squat',1],['horizontal_press',1],['vertical_pull',1],['hinge',2],['lateral_raise',3],['triceps',3],['biceps',3],['core',4]],
  FULL_B:[['hinge',1],['vertical_press',1],['horizontal_pull',1],['lunge',2],['chest_fly',3],['biceps',3],['calf',4],['core',4]],
  FULL_C:[['squat',1],['horizontal_press',1],['horizontal_pull',1],['vertical_pull',2],['leg_curl',3],['lateral_raise',3],['triceps',3],['core',4]],
  UPPER:[['horizontal_press',1],['horizontal_pull',1],['vertical_press',2],['vertical_pull',2],['lateral_raise',3],['triceps',3],['biceps',3],['rear_delt',4]],
  LOWER:[['squat',1],['hinge',1],['lunge',2],['leg_curl',2],['leg_ext',3],['calf',3],['core',4]],
  PUSH:[['horizontal_press',1],['vertical_press',1],['chest_fly',2],['lateral_raise',2],['triceps',3]],
  PULL:[['vertical_pull',1],['horizontal_pull',1],['rear_delt',2],['biceps',2],['core',4]]
};
const SPLITS={
  2:[{t:'FULL_A',v:0,n:'Cuerpo completo A'},{t:'FULL_B',v:0,n:'Cuerpo completo B'}],
  3:[{t:'FULL_A',v:0,n:'Cuerpo completo A'},{t:'FULL_B',v:0,n:'Cuerpo completo B'},{t:'FULL_C',v:1,n:'Cuerpo completo C'}],
  4:[{t:'UPPER',v:0,n:'Tren superior A'},{t:'LOWER',v:0,n:'Tren inferior A'},{t:'UPPER',v:1,n:'Tren superior B'},{t:'LOWER',v:1,n:'Tren inferior B'}],
  5:[{t:'PUSH',v:0,n:'Empuje'},{t:'PULL',v:0,n:'Tirón'},{t:'LOWER',v:0,n:'Piernas'},{t:'UPPER',v:1,n:'Tren superior B'},{t:'LOWER',v:1,n:'Tren inferior B'}],
  6:[{t:'PUSH',v:0,n:'Empuje A'},{t:'PULL',v:0,n:'Tirón A'},{t:'LOWER',v:0,n:'Piernas A'},{t:'PUSH',v:1,n:'Empuje B'},{t:'PULL',v:1,n:'Tirón B'},{t:'LOWER',v:1,n:'Piernas B'}]
};
const GOAL_L={musculo:'Ganar masa muscular',grasa:'Perder grasa',recomp:'Ganar músculo y perder grasa',fuerza:'Ganar fuerza',salud:'Estar activo y sano'};
const EXP_L={nuevo:'Recién empiezo',medio:'Intermedio',pro:'Avanzado'};
const GANAS=[['todo','Con todo','Sesión completa.'],['normal','Normal','Plan de siempre.'],['poco','Pocas ganas','Menos series: igual sumás.'],['nada','Casi nada','Versión mínima de ~30 min con lo esencial, para no cortar la racha.']];
