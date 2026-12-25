const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js'];
self.addEventListener('install', e => e.waitUntil(caches.open('hog-v1').then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET') e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
