import {playerSprite} from './combat.js?v=biodex2';

const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export const AVATARS=[
 {id:1,label:'Sendero',description:'Abrigo verde y brújula',color:'#79d9aa'},
 {id:2,label:'Nexo',description:'Chaqueta azul y lentes',color:'#8fbaff'},
 {id:3,label:'Brasa',description:'Chaqueta de cobre',color:'#ffad83'},
 {id:4,label:'Aurora',description:'Capa violeta y cabello plateado',color:'#d0a7ff'}
];

export const TRAITS=[
 {id:'curiosidad',label:'Curiosidad',symbol:'◇'},
 {id:'ingenio',label:'Ingenio',symbol:'✧'},
 {id:'constancia',label:'Constancia',symbol:'◈'},
 {id:'colaboracion',label:'Colaboración',symbol:'✦'}
];

export function portrait(id,extra=''){
 const a=AVATARS.find(item=>item.id===id)||AVATARS[0];
 return `<span class="avatar avatar-${a.id} ${extra}" role="img" aria-label="Avatar ${a.label}"></span>`;
}

export function introScreen(state,storageOK,starter){
 return `<section class="console-intro">
  <div class="intro-copy">
   <p class="eyebrow">DESATA TU CREATIVIDAD LÚDICA</p>
   <h1>Ingreso a la aventura</h1>
   <p>Forja tu personaje y conoce a Chispa. Cada gimnasio de la Liga reúne una práctica del curso, un combate y una bioforma por descubrir.</p>
   <button class="btn golden" data-action="${state.profileReady?'enter-league':'create-character'}">${state.profileReady?'Continuar mi aventura':'Crear mi entrenador/a'} →</button>
   <small>${storageOK?'Tu avance se guarda en este navegador.':'El guardado local está bloqueado. Puedes descargar una copia desde el menú.'}</small>
  </div>
  <div class="intro-chispa">${starter}<strong>Chispa</strong><small>Bioforma inicial · Luz</small></div>
 </section>`;
}

export function characterScreen(state){
 const a=AVATARS.find(item=>item.id===state.avatar)||AVATARS[0];
 const t=TRAITS.find(item=>item.id===state.trait)||TRAITS[0];
 return `<div class="forge-heading"><a class="back-link" href="#${state.profileReady?'ruta':'inicio'}">← ${state.profileReady?'La ruta':'Inicio'}</a><h1>Forja tu personaje</h1></div>
 <div class="forge-layout">
  <aside class="forge-stage" style="--skin:${a.color}" aria-label="Vista previa del personaje">
   <span class="eyebrow">TU PERSONAJE</span>
   <div class="forge-platform">${playerSprite(a.id,'forge-preview-actor')}</div>
   <div><strong id="preview-name">${escape(state.name||'Tu nombre')}</strong><span class="forge-avatar-label">${escape(a.label)} · ${t.symbol} ${t.label}</span></div>
  </aside>
  <form id="character-form" class="forge-form">
   <div class="forge-name"><label for="character-name">Nombre o alias</label><input id="character-name" name="trainer" minlength="2" maxlength="32" required autocomplete="off" value="${escape(state.name)}" placeholder="Entre 2 y 32 caracteres"></div>
   <fieldset><legend>Elige tu avatar</legend><div class="forge-roster">
    ${AVATARS.map(avatar=>`<button type="button" class="forge-choice" data-action="choose-avatar" data-avatar="${avatar.id}" aria-pressed="${state.avatar===avatar.id}" aria-label="Elegir avatar ${avatar.label}" title="${escape(avatar.description)}" style="--skin:${avatar.color}">
     ${playerSprite(avatar.id,'forge-card-actor')}<span>${escape(avatar.label)}</span>
    </button>`).join('')}
   </div></fieldset>
   <fieldset><legend>Sello de aventura</legend><div class="forge-traits">
    ${TRAITS.map(trait=>`<button type="button" class="forge-trait" data-action="choose-trait" data-trait="${trait.id}" aria-pressed="${state.trait===trait.id}"><span aria-hidden="true">${trait.symbol}</span> ${trait.label}</button>`).join('')}
   </div></fieldset>
   <p id="character-error" class="error-text" role="alert"></p>
   <button class="btn golden" type="submit">${state.profileReady?'Guardar mi personaje':'Forjar y conocer a Chispa'} →</button>
  </form>
 </div>`;
}
