self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  // Passe-plat réseau (évite les caches obsolètes Firebase)
  e.respondWith(fetch(e.request));
});
