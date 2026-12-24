// Service worker de Tycoon Métro : tout le jeu est gardé sur l'appareil, il marche sans réseau.
// VERSION et FICHIERS sont remplis par installateurs/build.mjs : tout changement du jeu crée un nouveau cache.
const VERSION = '6.0.0-5b68d64058', PREFIXE = 'tycoon-metro-', CACHE = PREFIXE + VERSION;
const FICHIERS = ["./","favicon.ico","icones/apple-touch-icon.png","icones/favicon.svg","icones/icone-192.png","icones/icone-512.png","icones/masquable-192.png","icones/masquable-512.png","jeu-83230e520e.js","manifest.webmanifest","medias/TwemojiCountryFlags-BHAR3PD3.woff2","medias/fredoka-latin-400-normal-GDVHMTGO.woff2","medias/fredoka-latin-500-normal-MUH7PC4F.woff2","medias/fredoka-latin-600-normal-4RELULYA.woff2","medias/fredoka-latin-700-normal-457OFEIL.woff2","medias/fredoka-latin-ext-400-normal-DEWQVU3Q.woff2","medias/fredoka-latin-ext-500-normal-W3J3YALF.woff2","medias/fredoka-latin-ext-600-normal-OZTDTULI.woff2","medias/fredoka-latin-ext-700-normal-LUWPWBD2.woff2","style-3d953ee0b1.css"];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' }))); // tout ou rien : jamais une version à moitié
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  // la page déjà ouverte a son code en mémoire ; elle prendra la nouvelle version au prochain chargement
  for (const k of await caches.keys()) if (k.startsWith(PREFIXE) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const r = await c.match(q.mode === 'navigate' ? './' : q, { ignoreSearch: true });
    return r || fetch(q);
  })());
});
