// Confort Maison : le service worker ne garde plus de copie de l'application.
// Il efface les anciennes copies et laisse toujours le téléphone charger la version en ligne.
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== self.location.origin) return;   // MELCloud, Tempo, météo : direct
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
