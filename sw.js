// Service worker minimal : rend la page installable. Aucun cache ; les vidéos Jellyfin (autre domaine) ne sont pas interceptées.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => new Response('Hors connexion : la bibliothèque nécessite internet.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })));
  }
});
