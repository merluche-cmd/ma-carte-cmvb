// Service worker de « Ma carte CMVB » : garde en mémoire l'enveloppe de la page
// (page, icônes, manifeste) pour qu'elle s'ouvre instantanément. La carte elle-même
// vient toujours de la web-app du club (connexion internet nécessaire).
const CACHE = "ma-carte-cmvb-v1";
const SHELL = ["./", "./index.html", "./config.js", "./manifest.webmanifest",
               "./icones/icone-192.png", "./icones/icone-512.png"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord (pour recevoir les mises à jour), mémoire en secours.
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);

  if (event.request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});
