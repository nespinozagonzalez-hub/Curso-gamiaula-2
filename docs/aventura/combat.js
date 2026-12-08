const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function actorSprite(column,extra){
 return `<span class="actor-sprite ${extra}" style="--actor-x:${column/7*100}%" aria-hidden="true"></span>`;
}

export const playerSprite=(id,extra='')=>actorSprite(id-1,extra);
export const trainerSprite=(id,extra='')=>actorSprite(id+3,extra);

function bar(label,name,value,from,side){
 return `<div class="duel-hud duel-hud-${side}">
  <span class="duel-hud-label">${label}</span>
  <div class="duel-hud-values"><strong>${escape(name)}</strong><span>${value}/100</span></div>
  <div class="duel-meter" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}"><i style="--hp:${value}%;--hp-from:${from}%"></i></div>
 </div>`;
}

function stage(g,state,ui,companionName,companion){
 const b=state.battle;
 const effect=ui.phase==='effect'?ui.effect:'';
 const fromPlayer=b.hp+(effect==='wrong'?25:0)-(effect==='heal'?ui.value:0);
 const fromTrainer=b.enemy+(effect==='correct'?25:0);
 const broken=100-b.enemy;
 return `<div class="duel-arena">
  <div class="scene scene-${g.id} duel-scenery" aria-hidden="true"></div><div class="duel-vignette" aria-hidden="true"></div>
  <div class="duel-huds">
   ${bar('Tu concentración',state.name,b.hp,fromPlayer,'player')}
   ${bar('Sellos del gimnasio',g.trainer,b.enemy,fromTrainer,'trainer')}
  </div>
  <div class="duel-actor duel-player">
   <div class="duel-shadow" aria-hidden="true"></div>
   <div class="duel-motion">${playerSprite(state.avatar)}<div class="duel-companion" aria-hidden="true">${companion}</div></div>
   <span class="duel-actor-name">${escape(state.name)} · ${escape(companionName)}</span>
  </div>
  <div class="duel-actor duel-trainer">
   <div class="duel-shadow" aria-hidden="true"></div>
   <div class="duel-motion">${trainerSprite(g.id)}</div>
   <span class="duel-actor-name">${escape(g.trainer)}</span>
  </div>
  <div class="duel-projectile" aria-hidden="true"></div>
  <div class="duel-shield" aria-hidden="true"></div>
  <div class="duel-hit" aria-hidden="true">✦</div>
  <div class="duel-damage" aria-hidden="true">${effect==='heal'?'+'+ui.value:'−25'}</div>
  <div class="duel-seals" aria-label="${broken/25} de 4 sellos superados">${[25,50,75,100].map(value=>`<span aria-hidden="true" class="${value<=broken?'broken':''}">${value<=broken?'◇':'◆'}</span>`).join('')}</div>
 </div>`;
}

function questionPanel(g,b,q,ui){
 const choices=b.choices[b.order[b.cursor]];
 return `<div class="duel-question" tabindex="-1" aria-labelledby="question-text">
  <p class="eyebrow">DECISIÓN ${b.cursor+1} DE 4</p>
  <h2 id="question-text">${escape(q.text)}</h2>
  ${b.hint?`<p class="duel-hint"><strong>Pista.</strong> ${escape(b.hint)}</p>`:''}
  <div class="duel-choices" role="group" aria-label="Alternativas">
   ${choices.map((id,slot)=>`<button class="duel-answer" data-action="choose-answer" data-choice="${id}" aria-pressed="${ui.choice===id}" ${b.eliminated.includes(id)?'disabled':''}>
    <span class="duel-answer-letter">${String.fromCharCode(65+slot)}</span><span>${escape(q.options[id])}</span>
   </button>`).join('')}
  </div>
  <div class="duel-actions">
   <button class="btn golden" data-action="answer" ${ui.choice===undefined?'disabled':''}>Confirmar respuesta</button>
   <details class="duel-support">
    <summary>Apoyos</summary>
    <div class="duel-tools">
     <button class="text-btn" data-action="hint" ${b.focusUsed?'disabled':''}>✧ Pista</button>
     <button class="text-btn" data-action="heal" ${b.healUsed||b.hp===100?'disabled':''}>◇ Recuperar</button>
     <a class="text-btn" href="#preparar-${g.id}">Revisar práctica</a>
    </div>
   </details>
  </div>
 </div>`;
}

function messagePanel(g,state,b,q,ui,portrait){
 const {phase,effect}=ui;
 let line='',caption='',label='',action='',player=false;
 if(phase==='intro'){
  caption='DESAFÍO';
  line=`Rompe mis cuatro sellos. Un acierto rompe un sello. Cada error te cuesta 25 de concentración. Tienes una pista y una recuperación.`;
  label='Comenzar desafío';action='dialog-advance';
 }else if(phase==='effect'){
  player=effect!=='wrong';
  caption='RESOLVIENDO';
  line={correct:'Tu decisión alcanza el sello.',wrong:`${g.trainer} contraataca.`,heal:'Recuperas concentración.',hint:'Revisas tu cuaderno.'}[effect];
 }else if(phase==='support'){
  player=true;caption=effect==='hint'?'PISTA':'RECUPERACIÓN';
  line=effect==='hint'?b.hint:`Tu concentración ahora es ${b.hp}/100.`;
  label='Volver a la decisión';action='dialog-return';
 }else{
  const win=b.enemy<=0,loss=b.hp<=0,correct=b.pending==='correct';
  caption=win?'GIMNASIO SUPERADO':loss?'CONCENTRACIÓN AGOTADA':correct?'SELLO ROTO':'GOLPE RECIBIDO';
  line=correct?q.explain:q.hint;
  if(win)line+=' Una bioforma está lista para vincularse.';
  label=win?'Descubrir recompensa':loss?'Volver a la práctica':correct?'Siguiente decisión':'Intentar otra estrategia';
  action='next-turn';
 }
 const speaking=phase!=='effect';
 return `<div class="duel-dialogue ${phase==='feedback'?b.pending:''}" tabindex="-1" aria-labelledby="duel-speaker duel-message">
  <div class="duel-portrait">${player?portrait(state.avatar):trainerSprite(g.id)}</div>
  <div class="duel-dialogue-content">
   <div class="duel-dialogue-meta"><strong id="duel-speaker">${escape(player?state.name:g.trainer)}</strong><span>${caption}</span></div>
   <p class="duel-line" ${speaking?'aria-hidden="true" data-type="yes"':'id="duel-message" role="status"'}>${escape(line)}</p>
   ${speaking?`<p class="sr-only" id="duel-message">${escape(line)}</p>`:''}
   ${action?`<div class="duel-actions"><button class="btn golden dialogue-next" data-action="${action}">${label} →</button><button class="text-btn finish-text" data-action="finish-dialog">Mostrar texto</button></div>`:''}
  </div>
 </div>`;
}

export function battleScreen(g,state,ui,portrait,companionName,companion){
 const b=state.battle,q=g.questions[b.order[b.cursor]];
 const accent=['','#9eeac0','#a2d0ff','#ffc282','#d2acff'][g.id];
 return `<div class="duel-heading">
  <a class="back-link" href="#gimnasio-${g.id}">← Salir de la arena</a><h1 id="duel-title">${escape(g.name)}</h1><span>Clase ${g.id}</span>
 </div>
 <section class="duel" data-phase="${ui.phase}" data-effect="${ui.effect||''}" style="--arena-accent:${accent}" aria-labelledby="duel-title">
  ${stage(g,state,ui,companionName,companion)}
  <div class="duel-panel" tabindex="-1">
   ${ui.phase==='question'?questionPanel(g,b,q,ui):messagePanel(g,state,b,q,ui,portrait)}
  </div>
 </section>`;
}

let typingTimer=null;
let typingNode=null;
let fullText='';

export function stopDialogue(){
 clearInterval(typingTimer);
 typingTimer=null;
 typingNode=null;
}

export function finishDialogue(){
 if(!typingTimer)return false;
 clearInterval(typingTimer);
 typingTimer=null;
 if(typingNode?.isConnected){
  typingNode.textContent=fullText;
  typingNode.closest('.duel-dialogue').classList.remove('is-typing');
 }
 return true;
}

export function mountDialogue(reduced){
 stopDialogue();
 const node=document.querySelector('.duel-line[data-type="yes"]');
 if(!node||reduced)return;
 typingNode=node;
 fullText=node.textContent;
 node.textContent='';
 node.closest('.duel-dialogue').classList.add('is-typing');
 let shown=0;
 typingTimer=setInterval(()=>{
  if(!node.isConnected){stopDialogue();return;}
  shown+=5;
  node.textContent=fullText.slice(0,shown);
  if(shown>=fullText.length)finishDialogue();
 },18);
}
