export const SAVE_KEY='gamiaula-creatividad-auladex-v1';
const optionIds=[0,1,2,3];
const ids=value=>Array.isArray(value)?[...new Set(value.filter(n=>Number.isInteger(n)&&n>=1&&n<=4))]:[];
const validOrder=value=>Array.isArray(value)&&value.length===4&&optionIds.every(n=>value.includes(n));

export function newState(){
 return {version:2,name:'',avatar:1,trait:'curiosidad',profileReady:false,tutorialSeen:false,unlocked:[],completed:[],captured:[],prepared:{},notes:{},sound:false,motion:'system',font:'readable',battle:null};
}

export function normalizeState(v){
 if(!v||typeof v!=='object'||v.version!==2)throw new Error('Selecciona una copia de partida de este curso.');
 const s=newState();
 s.name=typeof v.name==='string'?v.name.slice(0,32):'';
 s.unlocked=ids(v.unlocked);
 s.avatar=Number.isInteger(v.avatar)&&v.avatar>=1&&v.avatar<=4?v.avatar:1;
 s.trait=['curiosidad','ingenio','constancia','colaboracion'].includes(v.trait)?v.trait:'curiosidad';
 s.profileReady=v.profileReady===true&&s.name.trim().length>=2;
 s.tutorialSeen=v.tutorialSeen===true;
 s.completed=ids(v.completed).filter(id=>s.unlocked.includes(id));
 s.captured=ids(v.captured).filter(id=>s.completed.includes(id));
 for(let id=1;id<=4;id++){
  s.prepared[id]=Math.max(0,Math.min(3,Math.floor(Number(v.prepared?.[id])||0)));
  s.notes[id]=typeof v.notes?.[id]==='string'?v.notes[id].slice(0,1200):'';
 }
 s.sound=v.sound===true;
 s.motion=v.motion==='reduced'?'reduced':'system';
 s.font=v.font==='retro'?'retro':'readable';
 const b=v.battle;
 if(b&&s.unlocked.includes(b.id)&&validOrder(b.order)&&optionIds.includes(b.cursor)&&Number.isFinite(b.hp)&&b.hp>=0&&b.hp<=100){
  const selected=optionIds.includes(b.selected)?b.selected:null;
  const pending=selected!==null&&['correct','wrong'].includes(b.pending)?b.pending:null;
  s.battle={
   id:b.id,companion:availableCompanions(s,b.id).includes(b.companion)?b.companion:0,
   order:[...b.order],choices:optionIds.map(i=>validOrder(b.choices?.[i])?[...b.choices[i]]:[...optionIds]),
   cursor:b.cursor,hp:b.hp,enemy:100-b.cursor*25-(pending==='correct'?25:0),
   focusUsed:b.focusUsed===true,healUsed:b.healUsed===true,hint:typeof b.hint==='string'?b.hint.slice(0,250):'',
   selected,pending,eliminated:Array.isArray(b.eliminated)?[...new Set(b.eliminated.filter(n=>optionIds.includes(n)))]:[],introSeen:b.introSeen!==false
  };
 }
 return s;
}

export function shuffled(items){
 const result=[...items];
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [result[i],result[j]]=[result[j],result[i]];
 }
 return result;
}

export function availableCompanions(state,gymId){
 return gymId===1?[0]:[0,...state.captured.filter(id=>id<gymId)];
}

export function startBattle(id,companion=0){
 return {id,companion,order:shuffled(optionIds),choices:optionIds.map(()=>shuffled(optionIds)),cursor:0,hp:100,enemy:100,focusUsed:false,healUsed:false,hint:'',selected:null,pending:null,eliminated:[],introSeen:false};
}

export function answerBattle(b,q,choice){
 if(b.pending||!Number.isInteger(choice)||choice<0||choice>=q.options.length||b.eliminated.includes(choice))return b;
 const correct=choice===q.answer;
 return {...b,hp:correct?b.hp:Math.max(0,b.hp-25),enemy:correct?Math.max(0,b.enemy-25):b.enemy,selected:choice,pending:correct?'correct':'wrong',eliminated:correct?b.eliminated:[...b.eliminated,choice]};
}
