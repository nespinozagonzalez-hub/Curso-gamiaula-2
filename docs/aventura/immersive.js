const fallbackClass = 'immersive-fallback';
const root = document.documentElement;

function nativeFullscreen() {
 const element = document.fullscreenElement || document.webkitFullscreenElement;
 return Boolean(element);
}

function fullscreenLabel() {
 if (nativeFullscreen()) return 'Salir de pantalla completa';
 return root.classList.contains(fallbackClass) ? 'Salir de vista ampliada' : 'Pantalla completa';
}

export function fullscreenControl() {
 const label = fullscreenLabel();
 return `<button class="icon-btn fullscreen-toggle" data-action="fullscreen" aria-label="${label}" title="${label}" aria-pressed="${nativeFullscreen() || root.classList.contains(fallbackClass)}">
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6"/></svg>
  <span class="fullscreen-label">${label}</span>
 </button>`;
}

function syncControl() {
 const label = fullscreenLabel();
 for (const button of document.querySelectorAll('.fullscreen-toggle')) {
  button.setAttribute('aria-label', label);
  button.setAttribute('aria-pressed', String(nativeFullscreen() || root.classList.contains(fallbackClass)));
  button.title = label;
  button.querySelector('.fullscreen-label').textContent = label;
 }
}

export function leaveExpandedView() {
 if (!root.classList.contains(fallbackClass)) return false;
 root.classList.remove(fallbackClass);
 syncControl();
 return true;
}

export async function toggleFullscreen() {
 if (leaveExpandedView()) return '';
 if (nativeFullscreen()) {
  const exit = document.exitFullscreen || document.webkitExitFullscreen;
  try {
   await exit.call(document);
   return '';
  } catch {
   return 'Puedes salir de pantalla completa con el control de tu navegador.';
  }
 }

 const request = document.fullscreenEnabled && root.requestFullscreen
  || document.webkitFullscreenEnabled && root.webkitRequestFullscreen;
 if (request) {
  try {
   await request.call(root);
   return '';
  } catch {
   // The host or browser may reject fullscreen even when the API is present.
  }
 }
 root.classList.add(fallbackClass);
 syncControl();
 return 'Vista ampliada activada dentro de la aventura.';
}

document.addEventListener('fullscreenchange', syncControl);
document.addEventListener('webkitfullscreenchange', syncControl);
