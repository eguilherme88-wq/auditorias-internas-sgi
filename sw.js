/* Service worker do app "Auditorias SGI" (Partner Sistemas Modulares).
   Atua somente dentro de /auditorias-internas-sgi/ e usa caches com prefixo próprio,
   para não interferir nos outros sistemas publicados no mesmo domínio. */
const PREFIX = 'partner-audsgi-';
const VERSION = 'v18';
const CACHE = PREFIX + VERSION;
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
const LIBS = ['cdnjs.cloudflare.com/ajax/libs/jspdf', 'cdn.jsdelivr.net/npm/jspdf', 'fonts.googleapis.com', 'fonts.gstatic.com', 'www.gstatic.com/firebasejs/'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = req.url;
  const inScope = url.startsWith(self.registration.scope);
  const isLib = LIBS.some(l => url.includes(l));
  if (!inScope && !isLib) return; // outros sistemas do domínio não são tocados

  // Página: rede primeiro (recebe atualizações), cache se estiver offline.
  if (inScope && req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('./index.html', c)); return r; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Demais arquivos e bibliotecas: cache primeiro, atualizando em segundo plano.
  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(r => {
        if (r && (r.ok || r.type === 'opaque')) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
