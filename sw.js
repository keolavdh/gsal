// GSAL service worker: keeps the app shell available offline.
// Chapter text is cached separately by the app itself.
// The version comes from the registration (sw.js?v=1.3.0, from version.js), so a new
// version always gets a fresh cache.
const VERSION = 'gsal-' + (new URL(self.location.href).searchParams.get('v') || 'dev');
// Paths are relative to this file, so GSAL works at https://you.github.io/gsal/
const SHELL = ['./', './index.html', './styles.css', './config.js', './pronounce.js', './firebase-config.js', './js/app.js', './js/api.js', './js/church.js',
  './js/data.js', './js/srs.js', './js/store.js', './js/sync.js', './js/voice.js', './js/tts-worker.js', './js/words.js', './js/usage.js', './js/pasted.js', './js/biblecom.js', './js/lessons.js', './version.js',
  './img/gsal-mark-light.svg', './img/gsal-mark-dark.svg', './img/gsal-logo-light.svg', './img/gsal-logo-dark.svg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // The 14 MB speech engine is cached by the voice itself, only once it's downloaded.
  if (url.pathname.includes('/vendor/ort/')) return;
  // Network first so updates show straight away; fall back to the cache offline.
  // Network first, checking with the server each time (cache: 'no-cache'), so
  // updates show straight away; fall back to the saved copy offline.
  const fresh = new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' });
  e.respondWith(
    fetch(fresh).then((r) => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html'))),
  );
});
