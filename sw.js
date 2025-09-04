
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('seguro-cache-v1').then(cache => cache.addAll([
      '/', '/index.html', '/assets/styles.css', '/assets/app.js', '/manifest.webmanifest'
    ]))
  );
});
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
