'use strict';

(() => {
  const message = () => document.getElementById('message');
  const setOffline = (offline) => {
    let banner = document.getElementById('ux-offline-banner');
    if (!offline) { banner?.remove(); return; }
    if (banner) return;
    banner = document.createElement('div');
    banner.id = 'ux-offline-banner';
    banner.className = 'ux-offline-banner';
    banner.setAttribute('role', 'status');
    banner.innerHTML = '<span>La conexión privada no responde. Tus borradores locales no se han enviado.</span><button type="button">Recargar</button>';
    banner.querySelector('button').addEventListener('click', () => window.location.reload());
    document.querySelector('.main')?.prepend(banner);
  };
  window.addEventListener('online', () => setOffline(false));
  window.addEventListener('offline', () => setOffline(true));
  if (!navigator.onLine) setOffline(true);
  document.addEventListener('click', (event) => {
    const starter = event.target.closest('[data-starter-prompt]');
    if (!starter) return;
    const input = message();
    if (!input) return;
    input.value = starter.dataset.starterPrompt || '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.focus();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      event.preventDefault();
      message()?.focus();
    }
  });
})();
