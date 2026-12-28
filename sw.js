const CACHE = 'relife-static-v3';
const CORE = [
  './', './index.html', './style.css', './data.js', './game.js',
  './phase11.js', './world-selection.css', './expedition.js',
  './realm-map.css', './realm-map.js', './guide-chat.css', './guide-chat.js',
  './cloud.js', './rewards.css', './rewards.js', './learning-paths.css',
  './learning-paths.js', './adventure.css', './adventure.js', './living-world.css', './living-world.js',
  './manifest.webmanifest', './assets/aveline-lumi.webp', './assets/everlight-plaza.webp', './assets/app-icon.webp'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok) { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); }
    return response;
  }).catch(() => caches.match('./index.html'))));
});
