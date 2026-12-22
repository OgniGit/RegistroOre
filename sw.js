/* Registro ore - service worker
 * Serve solo a far aprire l'app anche senza rete. I DATI dell'utente NON stanno qui:
 * sono nel localStorage del dispositivo, quindi aggiornare o svuotare queste copie
 * (cache) non li tocca. */
const CACHE = 'registro-ore-app-v1';
const FONTS = 'registro-ore-fonts';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('registro-ore-') && k !== CACHE && k !== FONTS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    // la pagina: prima la rete (così ricevi gli aggiornamenti), se non c'è rete la copia salvata
    if (req.mode === 'navigate' || url.pathname.endsWith('/index.html')) {
      e.respondWith(
        fetch(req, { cache: 'no-cache' })
          .then((res) => {
            if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./index.html', copy)); }
            return res;
          })
          .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
      );
      return;
    }
    // icone e manifest: prima la copia salvata
    e.respondWith(
      caches.match(req).then((r) => r || fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }))
    );
    return;
  }

  // caratteri di Google Fonts: copia salvata subito, aggiornata in sottofondo
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(FONTS).then((c) => c.match(req).then((hit) => {
        const net = fetch(req).then((res) => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      }))
    );
  }
});
