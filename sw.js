// Service worker: precachea la app para que funcione sin conexión.
// Sube VERSION cuando cambie la lista de ARCHIVOS; así se borra la caché vieja.
const VERSION = 'v15';
const CACHE = `cmdt-${VERSION}`;
const ARCHIVOS = [
  './',
  'index.html',
  'calcular.html',
  'estilos.css',
  'app.js',
  'inicio.js',
  'reglas.json',
  'manifest.webmanifest',
  'src/calculo.js',
  'src/plazos.js',
  'src/calendario.js',
  'src/texto.js',
  'src/almacen.js',
  'src/reglas.js',
  'src/juntas.js',
  'src/esfera.js',
  'fuentes/atkinson-hyperlegible-next-latin.woff2',
  'fuentes/barlow-condensed-600-latin.woff2',
  'fuentes/barlow-condensed-700-latin.woff2',
  'icons/icono.svg',
  'icons/icono-192.png',
  'icons/icono-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Red primero: las reglas (reglas.json) pueden cambiar y deben llegar frescas;
// sin conexión se sirve la copia guardada. `no-cache` revalida con el servidor: sin él, la caché
// HTTP puede dar un app.js nuevo con un src/*.js viejo y el módulo no carga.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then((resp) => {
        if (resp.ok) {
          const copia = resp.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copia));
        }
        return resp;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
});
