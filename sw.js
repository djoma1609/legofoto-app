/* Speichert nur die App selbst, nie Fotos. Netz zuerst, ohne Netz die letzte Fassung.
   Die 3D-Bibliothek kommt von einem fremden Server und wird hier nicht gespeichert: Ohne Internet läuft die App nicht. */
const NAME = 'steineauto' + new URL(self.registration.scope).pathname, CACHE = NAME + 'v7';
const SHELL = ['./', './index.html', './config.js', './netz.css', './wissen/farben.js', './wissen/teile.js', './wissen/techniken.js', './wissen/sets.js', './wissen/vorkommen.js', './wissen/autos.js', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(NAME) && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = u.origin + u.pathname;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(key, k)); } return r; }).catch(() => caches.open(CACHE).then(c => c.match(key))));
});
