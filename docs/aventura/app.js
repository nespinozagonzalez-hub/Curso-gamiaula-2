import {matchesKey} from './keys.js';
import {GYMS,SOURCES,STARTER} from './content.js?v=biodex2';
import {AVATARS,TRAITS,portrait,introScreen,characterScreen} from './profile.js?v=biodex2';
import {SAVE_KEY,newState,normalizeState,startBattle,answerBattle,availableCompanions} from './core.js?v=biodex2';
import {battleScreen,trainerSprite,mountDialogue,finishDialogue,stopDialogue} from './combat.js?v=biodex2';
import {fullscreenControl,leaveExpandedView,toggleFullscreen} from './immersive.js?v=moodle1';
const $=s=>document.querySelector(s), e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state=newState(),storageOK=true,slide=0,lastGym=0,revealed=0,tutorialDemo=false,audioContext;
let combatUI={id:0,phase:'intro',effect:''},effectTimer=null,effectToken=0;
const reducedMotion=()=>state.motion==='reduced'||window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function resetCombatUI(){clearTimeout(effectTimer);effectToken++;combatUI={id:0,phase:'intro',effect:''};stopDialogue();}
function animateCombat(kind,value){clearTimeout(effectTimer);const token=++effectToken;combatUI={id:state.battle.id,phase:'effect',effect:kind,value};render();effectTimer=setTimeout(()=>{if(token!==effectToken||routeView().view!=='combate'||!state.battle)return;combatUI.phase=state.battle.pending?'feedback':'support';render();},reducedMotion()?80:950);}
try{const raw=localStorage.getItem(SAVE_KEY);if(raw)state=normalizeState(JSON.parse(raw));}catch{storageOK=false;}
const gym=id=>GYMS.find(g=>g.id===Number(id));
const entryGym=gym(document.body.dataset.gym);
const defaultRoute=entryGym?`gimnasio-${entryGym.id}`:'ruta';
let afterForge=defaultRoute;
if(window.parent!==window) document.documentElement.dataset.embedded='true';
const companionName=id=>id?gym(id).creature:STARTER.name;
const stageLabel=id=>`Clase ${id}`;
const previousCaptured=g=>g.id===1||state.captured.includes(g.id-1);
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));storageOK=true;}catch{storageOK=false;toast('No se pudo guardar en este navegador. Descarga una copia desde Partida.');}}
function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').classList.remove('show'),4500);}
function beep(win=false){if(!state.sound)return;try{audioContext??=new(window.AudioContext||window.webkitAudioContext)();audioContext.resume();[0,1,2].slice(0,win?3:1).forEach((n)=>{const o=audioContext.createOscillator(),v=audioContext.createGain(),t=audioContext.currentTime+n*.13;o.type='square';o.frequency.value=win?[440,554,660][n]:330;v.gain.setValueAtTime(.035,t);v.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(v);v.connect(audioContext.destination);o.start(t);o.stop(t+.2);});}catch{}}
const scene=(id,cls='')=>`<div class="scene scene-${id} ${cls}" role="img" aria-label="${e(gym(id).name)}, escenario pixel art"></div>`;
const sprite=(id,cls='')=>`<div class="sprite sprite-${id} ${cls}" role="img" aria-label="${e(gym(id).creature)}"></div>`;
function go(route){if(location.hash===`#${route}`)render();else location.hash=route;}
function modal(title,body){$('#dialog-content').innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${title}</h2><button class="icon-btn" data-action="close" aria-label="Cerrar ventana">×</button></div>${body}`;if(!$('#dialog').open)$('#dialog').showModal();}
function sourceLink(key){return key?`<button class="source-link" data-action="source" data-key="${key}">↗ ${e(SOURCES[key].short)} · Ver fuente</button>`:'';}
function sourceModal(key){
 const source=SOURCES[key];
 if(!source)return;
 modal('Material de consulta',`<h3>${e(source.title)}</h3><a class="btn" href="${e(source.url)}" target="_blank" rel="noopener noreferrer">Abrir fuente ↗</a>`);
}
function mountConsole(){
 $('#app').innerHTML=`<div class="game-console">
  <header class="console-header">
   <a class="console-brand" href="#ruta" aria-label="AulaDex, la ruta"><img src="../assets/logo-gamiaula.png" alt="" width="82" height="33"><span>AulaDex</span></a>
   <div class="console-screen-label" id="console-title"></div>
   <div class="console-controls"><button class="console-menu" data-action="menu" aria-haspopup="dialog"><span aria-hidden="true">☰</span> Menú</button>${fullscreenControl()}</div>
  </header>
  <main id="main" class="console-screen" tabindex="-1"></main>
  <footer class="console-dock">
   <nav id="console-nav" aria-label="Navegación de AulaDex" hidden>
    <a href="#ruta"><span aria-hidden="true">◇</span> Ruta</a>
    <a href="#biodex"><span aria-hidden="true">▣</span> BioDex</a>
    <a href="#personaje"><span aria-hidden="true">✦</span> Forja</a>
   </nav>
   <span id="console-progress"></span>
   <span id="console-save" class="console-save"></span>
  </footer>
 </div>`;
}

function shell(body,view,title){
 const screen=$('#main');
 const scroll=screen.dataset.view===view?screen.scrollTop:0;
 screen.dataset.view=view;
 screen.innerHTML=`${storageOK?'':'<p class="storage-notice" role="status">El navegador bloqueó el guardado. Puedes descargar tu partida desde el menú.</p>'}${body}`;
 screen.scrollTop=scroll;
 $('#console-title').textContent=title;
 $('#console-nav').hidden=!state.profileReady;
 for(const link of $('#console-nav').querySelectorAll('a')){
  if(link.hash===`#${view}`)link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 }
 $('#console-progress').textContent=state.profileReady?`${state.captured.length}/${GYMS.length} capturas`:'';
 $('#console-save').textContent=storageOK?'Guardado local':'Guardado bloqueado';
 $('#console-save').classList.toggle('warning',!storageOK);
}
function routeView(){
 const route=location.hash.slice(1)||defaultRoute;
 const match=route.match(/^(gimnasio|preparar|combate|captura)-(\d)$/);
 return match?{view:match[1],id:Number(match[2])}:{view:route};
}
function render(){
 const r=routeView();
 stopDialogue();
 document.documentElement.dataset.motion=reducedMotion()?'reduced':'full';
 document.documentElement.dataset.font=state.font;
 if(r.view!=='combate')resetCombatUI();
 if(r.view==='personaje'){
  shell(characterScreen(state),'personaje','Forja');
  document.title='Mi personaje · AulaDex';
  return;
 }
 if(!state.profileReady||r.view==='inicio'){
  shell(introScreen(state,storageOK,starterSprite()),'inicio','Ingreso');
  document.title='Ingreso a la aventura · AulaDex';
  return;
 }
 if(r.view==='captura-guia'){
  shell(captureTutorial(),'captura-guia','Tutorial de captura');
  document.title='Tutorial de captura · AulaDex';
  return;
 }
 if(r.view==='biodex'){
  shell(dex(),'biodex','Mi BioDex');
  document.title='Mi BioDex · AulaDex';
  return;
 }
 const g=gym(r.id);
 if(!g){
  shell(expeditionMap(),'ruta','La ruta');
  document.title='La ruta · AulaDex';
  return;
 }
 if(!state.unlocked.includes(g.id)&&r.view!=='gimnasio'){go(`gimnasio-${g.id}`);return;}
 if(r.view==='preparar'){
  if(lastGym!==g.id){slide=Math.min(2,Math.max(0,(state.prepared[g.id]||0)-1));lastGym=g.id;}
  if((state.prepared[g.id]||0)<slide+1){state.prepared[g.id]=slide+1;save();}
 }
 if(r.view==='combate'&&state.battle?.id!==g.id){go(`preparar-${g.id}`);return;}
 if(r.view==='captura'&&!state.completed.includes(g.id)){go(`gimnasio-${g.id}`);return;}
 const views={gimnasio:gate,preparar:prepare,combate:battle,captura:capture};
 shell(views[r.view](g),r.view,g.name);
 if(r.view==='combate'){mountDialogue(reducedMotion());$('.duel-dialogue, .duel-question')?.focus({preventScroll:true});}
 document.title=`${g.name} · AulaDex`;
}
function gymStage(g){
 if(state.captured.includes(g.id))return {label:'Bioforma capturada',action:'Revisitar gimnasio',route:`gimnasio-${g.id}`};
 if(state.completed.includes(g.id))return {label:'Captura disponible',action:'Capturar bioforma',route:`captura-${g.id}`};
 if(state.battle?.id===g.id)return {label:'Combate en curso',action:'Retomar combate',route:`combate-${g.id}`};
 if(state.unlocked.includes(g.id))return {label:'Gimnasio abierto',action:'Ir a la práctica',route:`preparar-${g.id}`};
 const ready=previousCaptured(g);
 return {label:ready?'Falta la clave':`Completa primero el gimnasio ${g.id-1}`,action:ready?'Ingresar clave':'Ver requisito',route:`gimnasio-${g.id}`};
}

function expeditionMap(){
 const next=GYMS.find(g=>!state.captured.includes(g.id));
 const stage=next&&gymStage(next);
 const count=state.captured.length;
 return `<section class="expedition-hero" aria-labelledby="expedition-title">
  <div class="expedition-lead">
   <p class="eyebrow">ENTRENADOR/A · ${e(state.name)}</p>
   <h1 id="expedition-title">La ruta de AulaDex</h1>
   <p>${next?'Abre el gimnasio con la clave que recibirás en clase. Practica, combate y descubre una bioforma.':'Las cuatro bioformas ya están registradas. Regresa a cualquiera de los gimnasios para seguir practicando.'}</p>
   <div class="expedition-actions">${next?`<a class="btn golden" href="#${stage.route}">${stage.action} · Clase ${next.id} →</a>`:''}<a class="btn secondary" href="#biodex">Ver mi BioDex</a></div>
  </div>
  <div class="expedition-companion">${starterSprite()}<div><strong>Chispa</strong><small>Tu bioforma inicial</small><span class="expedition-progress">${count} de ${GYMS.length} capturas</span></div></div>
 </section>
 <section aria-labelledby="gym-route-title">
  <h2 id="gym-route-title" class="expedition-heading">Gimnasios</h2>
  <ol class="expedition-grid">${GYMS.map(g=>{
   const status=gymStage(g);
   return `<li class="expedition-card" style="--gym:${g.color}">
    <div class="expedition-art" aria-hidden="true">${scene(g.id)}</div>
    <div class="expedition-card-body"><p class="eyebrow">${stageLabel(g.id)}</p><h3>${e(g.name)}</h3><p>${e(g.theme.charAt(0).toUpperCase()+g.theme.slice(1))}</p>
     <span class="expedition-status">${e(status.label)}</span><a href="#${status.route}" aria-label="${e(status.action)} · ${e(g.name)}">${e(status.action)} <span aria-hidden="true">→</span></a>
    </div>
   </li>`;
  }).join('')}</ol>
 </section>`;
}

function gate(g){
 const unlocked=state.unlocked.includes(g.id),won=state.captured.includes(g.id);
 let entry;
 if(unlocked){
  entry=`<div class="expedition-actions"><button class="btn" data-action="prepare" data-id="${g.id}">${won?'Volver a las diapositivas':state.prepared[g.id]?'Continuar práctica':'Ver diapositivas de práctica'} →</button>
   ${state.battle?.id===g.id?`<a class="btn golden" href="#combate-${g.id}">Retomar combate →</a>`:''}
   ${state.completed.includes(g.id)&&!won?`<button class="btn golden" data-action="reward" data-id="${g.id}">Capturar a ${g.creature} ✦</button>`:''}</div>`;
 } else if(!previousCaptured(g)){
  const previous=gym(g.id-1);
  entry=`<p class="gym-requirement">Primero captura la bioforma de <strong>${e(previous.name)}</strong>.</p><a class="btn secondary" href="#${gymStage(previous).route}">Ir al gimnasio anterior →</a>`;
 } else {
  entry=`<form id="unlock-form" data-id="${g.id}">
   <label for="gym-code">Ingresa la clave de 8 caracteres compartida en la clase ${g.id}.</label>
   <div class="input-row"><input id="gym-code" name="code" inputmode="text" autocapitalize="characters" spellcheck="false" maxlength="8" autocomplete="off" required aria-describedby="code-error"><button class="btn" type="submit">Abrir gimnasio →</button></div>
   <p id="code-error" class="error-text" role="alert"></p>
  </form>`;
 }
 return `<a class="back-link" href="#ruta">← La ruta</a><section class="gate-panel" style="--gym:${g.color}">
  <div class="gate-art-wrap">${scene(g.id,'gate-art')}<div class="gate-trainer">${trainerSprite(g.id)}</div></div>
  <div class="gate-copy"><p class="eyebrow">CLASE ${g.id} / ${e(g.region)}</p><h1>${e(g.name)}</h1><p class="lead">${e(g.opening)}</p>
   <div class="trainer-line"><span>${g.glyph}</span><div><strong>${e(g.trainer)}</strong><small>${e(g.title)}</small></div></div>
   <div class="lesson-meta"><span>◷ 8–12 minutos</span><span>▤ 3 diapositivas</span><span>⚑ 4 decisiones</span></div>
   ${entry}<p class="muted small">${won?'Puedes repetir la batalla para practicar. Tu captura se conserva.':'Puedes volver a las lecturas y reintentar el combate.'}</p>
  </div></section>`;
}
function prepare(g){const s=g.slides[slide];return `<div class="reading-top"><a class="back-link" href="#gimnasio-${g.id}">← ${e(g.name)}</a><span class="eyebrow">PRÁCTICA · DIAPOSITIVA ${slide+1} DE 3</span></div><section class="novel" style="--gym:${g.color}"><div class="novel-art">${scene(g.id)}<div class="preparation-trainer is-speaking">${trainerSprite(g.id)}</div><span class="novel-number">0${slide+1}</span><div class="speech"><span>${e(g.trainer)}</span><p>${e(s.story)}</p></div></div><div class="novel-page"><p class="eyebrow">${e(s.chapter)}</p><h1>${e(s.title)}</h1><div class="lesson-divider"></div><p class="lesson-text">${e(s.text)}</p>${sourceLink(s.source)}<div class="thinking"><span>PAUSA DE ENTRENAMIENTO</span><p>${e(s.prompt)}</p></div>${slide===2&&state.battle?.id!==g.id?companionPicker(g):''}<div class="slide-nav"><button class="icon-btn" data-action="prev-slide" ${slide===0?'disabled':''} aria-label="Escena anterior">←</button><div class="dots">${[0,1,2].map(n=>`<span class="${n<=slide?'filled':''}"></span>`).join('')}</div><button class="btn" data-action="${slide<2?'next-slide':'start'}" data-id="${g.id}">${slide<2?'Siguiente diapositiva →':state.battle?.id===g.id?'Retomar batalla ⚑':'Entrar en batalla ⚑'}</button></div></div></section>`;}
function companionPicker(g){
 const choices=availableCompanions(state,g.id);
 return `<div class="thinking"><label for="companion">Bioforma para el combate</label><select id="companion">${choices.map(id=>`<option value="${id}">${e(companionName(id))}${id?'':' · Inicial'}</option>`).join('')}</select><small>${g.id===1?'Chispa te acompaña en tu primer combate.':'Cada bioforma ofrece las mismas opciones de apoyo.'}</small></div>`;
}
function battle(g){const b=state.battle;if(combatUI.id!==g.id)combatUI={id:g.id,phase:b.pending?'feedback':b.introSeen?'question':'intro',effect:b.pending||''};return battleScreen(g,state,combatUI,portrait,companionName(b.companion),b.companion?sprite(b.companion):starterSprite());}
function capture(g){
 const caught=state.captured.includes(g.id),fresh=revealed===g.id;
 return `<section class="capture-console ${fresh?'capture-success':''}" style="--capture-accent:${g.color}">
  <div class="capture-platform">${caught?sprite(g.id,'registered-sprite'):`<div class="sprite sprite-${g.id} silhouette" aria-hidden="true"></div>`}<span class="capture-light" aria-hidden="true"></span></div>
  <div class="capture-copy">
   <p class="eyebrow">${caught?'BIODEX ACTUALIZADO':'CAPTURA DISPONIBLE'}</p>
   <h1>${caught?`¡${e(g.creature)} se ha unido!`:'Vincula la bioforma'}</h1>
   <p>${caught?e(g.lore):`Superaste los cuatro sellos de ${e(g.name)}. Activa el vínculo para registrar la bioforma que encontraste.`}</p>
   ${caught?`<p class="capture-counter">${state.captured.length} de ${GYMS.length} capturas</p>
    <div class="reward-note"><label for="reward-note">Una idea para tu aula <span>(opcional)</span></label><textarea id="reward-note" data-note="${g.id}" maxlength="1200" placeholder="${e(g.reflection)}">${e(state.notes[g.id]||'')}</textarea></div>
    <div class="button-row"><a class="btn golden" href="#biodex">Ver mi BioDex →</a><a class="btn secondary" href="#ruta">Volver a la ruta</a></div>
    ${state.captured.length===GYMS.length?'<p class="capture-counter">Colección completa. Consulta el cierre del curso en Moodle.</p>':''}`
    :`<button class="btn golden" data-action="capture" data-id="${g.id}">Vincular y capturar bioforma ✦</button>`}
  </div>
 </section>`;
}

const starterSprite=()=>'<img class="starter-sprite" src="./assets/chispa-luz.png" alt="Chispa" width="460" height="350">';

function captureTutorial(){
 return `<section class="capture-console ${tutorialDemo?'capture-success':''}" style="--capture-accent:#80e8dc">
  <div class="capture-platform">${starterSprite()}<span class="capture-light" aria-hidden="true"></span></div>
  <div class="capture-copy">
   <p class="eyebrow">BIOFORMA INICIAL · LUZ</p>
   <h1>${tutorialDemo?'Chispa registrada':'Conoce a Chispa'}</h1>
   <p>${tutorialDemo?'Revisa tu BioDex después de cada vínculo. Las bioformas registradas podrán acompañarte en los próximos gimnasios.':'Chispa te acompaña desde el inicio. Prueba con ella cómo funciona el registro en el BioDex.'}</p>
   <ol class="capture-steps">
    <li><strong>Supera el combate.</strong> Rompe los cuatro sellos del gimnasio.</li>
    <li><strong>Vincula la bioforma.</strong> Usa el botón de captura al ganar.</li>
    <li><strong>Revisa el BioDex.</strong> La criatura queda registrada al instante.</li>
   </ol>
   <div class="button-row">
    ${tutorialDemo?'<button class="btn golden" data-action="finish-tutorial">Ir a la ruta →</button>':'<button class="btn golden" data-action="demo-capture">Practicar con Chispa ✦</button><button class="text-btn" data-action="finish-tutorial">Ir a la ruta →</button>'}
   </div>
   <p class="muted small">Chispa es tu compañera inicial. Las cuatro capturas se consiguen en los gimnasios.</p>
  </div>
 </section>`;
}

function gameMenu(){
 modal('Menú de AulaDex',`<div class="console-menu-list">
  ${state.profileReady?'<button class="btn secondary" data-action="tutorial">Cómo capturar</button>':'<button class="btn secondary" data-action="create-character">Crear mi personaje</button>'}
  <button class="btn secondary" data-action="backup">Mi partida</button>
  <button class="btn secondary" data-action="font-settings">Elegir tipografía</button>
  <button class="btn secondary" data-action="motion">${state.motion==='reduced'?'Movimiento según el dispositivo':'Reducir movimiento'}</button>
  <button class="btn secondary" data-action="sound">${state.sound?'Desactivar sonido':'Activar sonido'}</button>
 </div>`);
}
function dex(){
 const count=state.captured.length;
 return `<a class="back-link" href="#ruta">← La ruta</a><div class="page-intro"><div><p class="eyebrow">ENTRENADOR/A · ${e(state.name)}</p><h1>Mi <em>BioDex.</em></h1><p>Chispa inicia tu equipo. Captura cuatro bioformas más en los gimnasios de la ruta.</p></div><div class="chapter-seal"><strong>0${count}</strong><span>/ 04<br>CAPTURADAS</span></div></div>
 <section class="field-note starter-card">${starterSprite()}<div><span class="eyebrow">BIOFORMA INICIAL · LUZ</span><h2>${STARTER.name}</h2><p>${STARTER.lore}</p><p>Disponible desde tu primer combate.</p></div></section>
 <section class="dex-grid" aria-label="Colección de cuatro bioformas">${GYMS.map(g=>{
  const captured=state.captured.includes(g.id);
  return `<article class="dex-card ${captured?'registered':''}" style="--gym:${g.color}"><div class="dex-label"><span>${stageLabel(g.id)}</span><span>${captured?'CAPTURADA':'POR DESCUBRIR'}</span></div><div class="dex-sprite">${captured?sprite(g.id):`<div class="sprite sprite-${g.id} silhouette" aria-hidden="true"></div>`}</div><h2>${captured?e(g.creature):'???'}</h2><span class="tag">${captured?e(g.element):e(g.name)}</span><p>${captured?e(g.lore):`Supera el gimnasio de la clase ${g.id} para descubrirla.`}</p>${captured&&state.notes[g.id]?`<p class="saved-reflection">${e(state.notes[g.id])}</p>`:''}</article>`;
 }).join('')}</section>
 ${count===4?'<section class="field-note"><div><strong>Colección completa</strong><p>Encontraste las cuatro bioformas. Consulta el cierre del curso en Moodle.</p></div></section>':''}`;
}
function backup(){modal('Tu partida',`<p>Tu personaje, capturas, claves abiertas y reflexiones se guardan en este navegador. Si empezaste desde un enlace directo, puedes cargar aquí una copia de esa partida.</p>${state.profileReady?`<div class="backup-profile">${portrait(state.avatar)}<div><strong>${e(state.name)}</strong><button class="text-btn" data-action="edit-character">Personalizar mi personaje ↗</button></div></div>`:''}<div class="button-row"><button class="btn" data-action="export">Descargar copia</button><button class="btn secondary" data-action="import">Cargar copia</button></div><p class="muted small">Guarda tu copia para usar otro dispositivo o antes de borrar los datos del navegador.</p><button class="text-btn restart-link" data-action="restart">Reiniciar mi aventura ↺</button>`);}
function fontSettings(){modal('Elige tu tipografía',`<p>Usa la letra que te resulte más cómoda. El arte y los personajes mantienen su estilo retro.</p><div class="font-options" role="group" aria-label="Tipografía de la aventura">${[['readable','Lectura clara','Letra familiar y texto amplio. Recomendada para leer historias y preguntas.'],['retro','Retro','Letra pixelada para vivir la aventura con su aspecto original.']].map(([id,label,description])=>`<button class="font-option font-preview-${id}" data-action="choose-font" data-font="${id}" aria-pressed="${state.font===id}"><strong>${label}</strong><span>${description}</span><small>${state.font===id?'✓ En uso':'Usar esta letra'}</small></button>`).join('')}</div><p class="muted small">Puedes cambiarla en cualquier momento desde Aa. Se conserva tu progreso.</p>`);}
function restartPrompt(){modal('¿Reiniciar tu aventura?',`<p>Volverás al prólogo para crear un nuevo personaje. Se borrarán de este navegador tu personaje actual, gimnasios abiertos, insignias, bioformas y reflexiones.</p><p class="muted small">Puedes descargar una copia antes de reiniciar para recuperar esta aventura cuando quieras.</p><div class="button-row"><button class="btn secondary" data-action="export">Descargar copia</button><button class="btn secondary" data-action="close">Conservar mi aventura</button><button class="btn danger" data-action="confirm-restart">Sí, reiniciar desde cero</button></div>`);}
function restartAdventure(){
 const fresh={...newState(),sound:state.sound,motion:state.motion,font:state.font};
 try{localStorage.setItem(SAVE_KEY,JSON.stringify(fresh));}catch{toast('No se pudo reiniciar la partida. Revisa el almacenamiento de este navegador.');return;}
 resetCombatUI();state=fresh;storageOK=true;slide=0;lastGym=0;revealed=0;tutorialDemo=false;afterForge=defaultRoute;pendingImport=null;$('#import-file').value='';$('#dialog').close();go('inicio');toast('Tu nueva aventura empieza aquí.');
}
document.addEventListener('click',async ev=>{const el=ev.target.closest('[data-action]');if(!el||el.disabled)return;const a=el.dataset.action,g=gym(el.dataset.id);
 switch(a){
 case 'create-character':{
  const requestedGym=gym(routeView().id);
  afterForge=requestedGym?`gimnasio-${requestedGym.id}`:defaultRoute;
  if($('#dialog').open)$('#dialog').close();
  go('personaje');break;
 }
 case 'enter-league':go('ruta');break;
 case 'menu':gameMenu();break;
 case 'tutorial':tutorialDemo=false;$('#dialog').close();go('captura-guia');break;
 case 'demo-capture':tutorialDemo=true;beep(true);render();$('#main').focus({preventScroll:true});break;
 case 'finish-tutorial':{
  state.tutorialSeen=true;save();
  const next=afterForge;
  afterForge='ruta';
  go(next);break;
 }
 case 'edit-character':$('#dialog').close();go('personaje');break;
 case 'choose-avatar':{const id=Number(el.dataset.avatar);if(!AVATARS.some(a=>a.id===id))return;state.avatar=id;save();render();$('[data-avatar="'+id+'"]')?.focus({preventScroll:true});break;}
 case 'choose-trait':{if(!TRAITS.some(t=>t.id===el.dataset.trait))return;state.trait=el.dataset.trait;save();render();$('[data-trait="'+state.trait+'"]')?.focus({preventScroll:true});break;}
 case 'prepare':slide=state.captured.includes(g.id)?0:Math.min(2,Math.max(0,(state.prepared[g.id]||0)-1));lastGym=g.id;go(`preparar-${g.id}`);break;
 case 'next-slide':slide=Math.min(2,slide+1);render();$('#main').focus({preventScroll:true});break;
 case 'prev-slide':slide=Math.max(0,slide-1);render();break;
 case 'start':if((state.prepared[g.id]||0)<3)return;resetCombatUI();if(state.battle?.id!==g.id){
  if(state.battle&&!state.captured.includes(state.battle.id)){toast('Termina primero el combate pendiente en su gimnasio.');return;}
  const pick=Number($('#companion')?.value||0);
  state.battle=startBattle(g.id,availableCompanions(state,g.id).includes(pick)?pick:0);
 }save();go(`combate-${g.id}`);break;
 case 'finish-dialog':finishDialogue();break;
 case 'dialog-advance':if(combatUI.phase!=='intro'||!state.battle)return;finishDialogue();state.battle.introSeen=true;combatUI.phase='question';save();render();break;
 case 'dialog-return':if(combatUI.phase!=='support')return;finishDialogue();combatUI.phase='question';combatUI.effect='';render();break;
 case 'choose-answer':{
  const b=state.battle,choice=Number(el.dataset.choice);
  if(!b||b.pending||combatUI.phase!=='question'||b.eliminated.includes(choice))return;
  combatUI.choice=choice;
  for(const option of document.querySelectorAll('.duel-answer')) option.setAttribute('aria-pressed',String(Number(option.dataset.choice)===choice));
  $('[data-action="answer"]').disabled=false;
  break;
 }
 case 'answer':{
  const b=state.battle,choice=combatUI.choice;
  if(!b||b.pending||combatUI.phase!=='question'||choice===undefined)return;
  const result=answerBattle(b,gym(b.id).questions[b.order[b.cursor]],choice);
  if(result===b)return;
  state.battle=result;save();beep(result.pending==='correct');animateCombat(result.pending);break;
 }
 case 'next-turn':{const b=state.battle;if(!b?.pending||combatUI.phase!=='feedback')return;finishDialogue();if(b.hp<=0){state.battle=null;save();lastGym=0;toast('Tu concentración vuelve a 100 en la próxima batalla. Repasa y reintenta.');go(`preparar-${b.id}`);}else if(b.enemy<=0){state.completed=[...new Set([...state.completed,b.id])];state.battle=null;save();go(`captura-${b.id}`);}else{if(b.pending==='correct'){b.cursor++;b.eliminated=[];}b.pending=null;b.selected=null;b.hint='';combatUI.phase='question';combatUI.effect='';delete combatUI.choice;save();render();}break;}
 case 'hint':{const b=state.battle;if(!b||b.pending||b.focusUsed||combatUI.phase!=='question')return;b.hint=gym(b.id).questions[b.order[b.cursor]].hint;b.focusUsed=true;save();animateCombat('hint');break;}
 case 'heal':{const b=state.battle;if(!b||b.pending||b.healUsed||b.hp===100||combatUI.phase!=='question')return;const restored=Math.min(30,100-b.hp);b.hp+=restored;b.healUsed=true;save();beep(true);animateCombat('heal',restored);break;}
 case 'capture':if(!g||!state.completed.includes(g.id)||state.captured.includes(g.id))return;state.captured.push(g.id);revealed=g.id;save();beep(true);render();break;
 case 'reward':go(`captura-${g.id}`);break;
 case 'font-settings':fontSettings();break;
 case 'choose-font':if(!['readable','retro'].includes(el.dataset.font))return;state.font=el.dataset.font;save();document.documentElement.dataset.font=state.font;$('#dialog').close();break;
 case 'motion':state.motion=state.motion==='reduced'?'system':'reduced';save();if($('#dialog').open)gameMenu();render();toast(reducedMotion()?'Movimiento reducido activado':'Movimiento según tu dispositivo');break;
 case 'sound':state.sound=!state.sound;save();beep();if($('#dialog').open)gameMenu();render();toast(state.sound?'Sonido activado':'Sonido desactivado');break;
 case 'fullscreen':{const message=await toggleFullscreen();if(message)toast(message);break;}
 case 'source':sourceModal(el.dataset.key);break;case 'close':$('#dialog').close();break;case 'backup':backup();break;
 case 'restart':restartPrompt();break;
 case 'confirm-restart':restartAdventure();break;
 case 'export':{save();const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Mi-partida-AulaDex.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('Copia de partida descargada.');break;}
 case 'import':$('#import-file').click();break;
 case 'confirm-import':state=normalizeState(pendingImport);pendingImport=null;resetCombatUI();save();$('#dialog').close();go('ruta');toast('Partida cargada. ¡Buen regreso!');break;
 }
});
document.addEventListener('submit',async ev=>{
 if(ev.target.id==='character-form'){
  ev.preventDefault();
  const name=$('#character-name').value.trim();
  if(name.length<2){$('#character-error').textContent='Escribe un nombre o alias de al menos dos caracteres.';$('#character-name').focus();return;}
  const next=state.profileReady?'ruta':state.tutorialSeen?afterForge:'captura-guia';
  state.name=name.slice(0,32);state.profileReady=true;
  tutorialDemo=false;save();beep(true);go(next);return;
 }
 if(ev.target.id!=='unlock-form')return;
 ev.preventDefault();
 const form=ev.target,g=gym(form.dataset.id),input=form.elements.code,button=form.querySelector('button');
 if(!g||!state.profileReady||button.disabled)return;
 const error=form.querySelector('#code-error');
 if(!previousCaptured(g)){error.textContent='Captura primero la bioforma del gimnasio anterior.';return;}
 button.disabled=true;
 try{
  if(!await matchesKey(g.id,input.value)){
   error.textContent='La clave no coincide. Revisa la que compartimos en clase.';
   input.setAttribute('aria-invalid','true');
   return;
  }
  if(!form.isConnected||!state.profileReady)return;
  state.unlocked=[...new Set([...state.unlocked,g.id])];
  save();beep();toast(`${g.name} está abierto.`);slide=0;lastGym=g.id;go(`preparar-${g.id}`);
 }catch{
  error.textContent='La validación requiere abrir el enlace publicado por HTTPS.';
 }finally{button.disabled=false;}
});
document.querySelector('.skip').addEventListener('click',event=>{
 event.preventDefault();
 $('#main')?.focus();
});
document.addEventListener('input',ev=>{
 if(ev.target.dataset.note){state.notes[ev.target.dataset.note]=ev.target.value.slice(0,1200);save();}
 if(ev.target.id==='character-name'){
  state.name=ev.target.value.slice(0,32);
  const preview=$('#preview-name');
  if(preview)preview.textContent=state.name||'Tu nombre';
  save();
 }
});
$('#dialog').addEventListener('close',()=>{const reading=!!$('#dialog-content').querySelector('.font-options');render();if(reading)document.querySelector('[data-action="menu"]')?.focus({preventScroll:true});});
let pendingImport=null;
$('#import-file').addEventListener('change',async ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;try{if(f.size>128000)throw new Error('La copia supera el tamaño esperado. Selecciona una partida AulaDex.');pendingImport=normalizeState(JSON.parse(await f.text()));modal('Continuar con esta partida',`<p>La copia de <strong>${e(pendingImport.name||'Entrenador/a')}</strong> contiene ${pendingImport.captured.length} bioformas. Cargarla reemplazará la partida de este navegador.</p><p>Puedes cerrar esta ventana y descargar primero una copia de tu partida actual.</p><button class="btn" data-action="confirm-import">Cargar esta partida</button>`);}catch(err){toast(err instanceof SyntaxError?'El archivo no contiene una partida JSON válida.':err.message);}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!$('#dialog').open&&leaveExpandedView()){ev.preventDefault();return;}if(!['Enter',' '].includes(ev.key)||ev.repeat||routeView().view!=='combate'||$('#dialog').open||ev.target.closest('button,a,input,textarea,select'))return;ev.preventDefault();if(finishDialogue())return;document.querySelector('.dialogue-next')?.click();});
window.addEventListener('hashchange',()=>{render();$('#main').scrollTop=0;$('#main').focus({preventScroll:true});});
window.addEventListener('storage',ev=>{if(ev.key===SAVE_KEY&&ev.newValue){try{resetCombatUI();state=normalizeState(JSON.parse(ev.newValue));render();toast('Partida actualizada desde otra pestaña.');}catch{}}});
mountConsole();
render();
