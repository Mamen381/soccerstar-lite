self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(clients.claim()); });
self.addEventListener('fetch', (event) => {
  // Network-first
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});
