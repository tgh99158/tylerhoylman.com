// Keeps the whole game on the device so it opens with no signal.
// The name changes with every build; a new one is fetched in the background and used from the next launch.
const CACHE = 'mulligan-bay-e715ffd056';
const FILES = [
  "./",
  "three.min.js",
  "manifest.webmanifest",
  "fonts/dela-gothic-one-latin-400-normal.woff2",
  "fonts/m-plus-rounded-1c-latin-500-normal.woff2",
  "fonts/m-plus-rounded-1c-latin-700-normal.woff2",
  "fonts/m-plus-rounded-1c-latin-800-normal.woff2",
  "fonts/m-plus-rounded-1c-latin-900-normal.woff2",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png"
];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('mulligan-bay-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CACHE).then(c => c.match(key, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
