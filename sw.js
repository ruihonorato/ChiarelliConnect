const CACHE_NAME = 'chiarelli-v1';
const ASSETS = [
  './index.html',
  './login.html',
  './dashboard.html',
  './dashboard.css',
  './dashboard.js',
  './logo.jpeg'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});