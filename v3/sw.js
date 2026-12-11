// Service worker: offline za sučelje. MREŽA PRVO: uvijek najnovija verzija kad postoji veza,
// a spremljena kopija samo kad veze nema. Karte, rute i Nominatim nikad se ne spremaju.
const CACHE = 'oz-shell-v4';
const SHELL = [
  './', './index.html', './style.css', './app.js', './radno-vrijeme.js', './kviz.js', './legal.html', './manifest.json',
  './lib/leaflet.css', './lib/leaflet.js', './lib/MarkerCluster.css', './lib/leaflet.markercluster.js',
  './lib/maplibre-gl.css', './lib/maplibre-gl.js', './lib/leaflet-maplibre-gl.js',
  './icons/icon-192.png', './icons/katarina.jpg', './icons/icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html')))
  );
});
