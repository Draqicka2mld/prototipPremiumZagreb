// Service worker: offline za sučelje i već učitane podatke.
// Karte (OpenFreeMap, Esri, OSM) i Nominatim nisu u predmemoriji: uvijek idu na mrežu.
const CACHE = 'oz-shell-v1';
const SHELL = [
  './', './index.html', './style.css', './app.js', './legal.html', './manifest.json',
  './lib/leaflet.css', './lib/leaflet.js', './lib/MarkerCluster.css',
  './lib/leaflet.markercluster.js', './lib/maplibre-gl.css', './lib/maplibre-gl.js',
  './lib/leaflet-maplibre-gl.js', './icons/icon-192.png', './icons/icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok) caches.open(CACHE).then(c => c.put(e.request, res.clone()));
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
