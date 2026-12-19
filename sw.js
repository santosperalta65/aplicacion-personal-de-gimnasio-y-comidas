/* Service worker de Rutina adaptable.
   Subir VERSION cada vez que cambie index.html, el manifest o los íconos. */
const VERSION = 'v7';
const APP_CACHE = 'app-' + VERSION;
const FONT_CACHE = 'fonts-v1';
const APP_FILES = [
  './',
  './index.html',
  './estilos.css',
  './js/base.js',
  './js/ejercicios.js',
  './js/estado.js',
  './js/coach.js',
  './js/sesion.js',
  './js/pantallas.js',
  './js/app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './img/horni-listo.webp',
  './img/horni-ladrillo.webp',
  './img/horni-descanso.webp',
  './img/horni-festejo.webp',
  './img/horni-flex.webp',
  './img/rango-huevo.webp',
  './img/rango-pichon.webp',
  './img/rango-volanton.webp',
  './img/rango-hornero.webp',
  './img/rango-fornido.webp',
  './img/rango-maestro.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(APP_CACHE).then(c => c.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== APP_CACHE && k !== FONT_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Tipografías de Google: primero la copia guardada, se llena en el primer uso con conexión.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONT_CACHE).then(cache =>
        cache.match(req).then(hit => hit || fetch(req).then(res => {
          if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
          return res;
        }))
      )
    );
    return;
  }

  // Archivos de la app: responde al instante desde la copia y se actualiza en segundo plano.
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(APP_CACHE).then(cache =>
        cache.match(req, { ignoreSearch: true }).then(hit => {
          const net = fetch(req).then(res => {
            if (res.ok) cache.put(req, res.clone());
            return res;
          }).catch(() => hit);
          return hit || net;
        })
      )
    );
  }
});
