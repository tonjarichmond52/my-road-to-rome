const CACHE = "my-road-to-rome-v8";
const FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./icons/favicon-32.png",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./art/hero-home.jpg",
  "./art/welcome-glass.jpg",
  "./art/tile-adoration.jpg",
  "./art/tile-anointing.jpg",
  "./art/tile-baptism.jpg",
  "./art/tile-catechism.jpg",
  "./art/tile-confession.jpg",
  "./art/tile-cross.jpg",
  "./art/tile-journal.jpg",
  "./art/tile-marriage.jpg",
  "./art/tile-mass.jpg",
  "./art/tile-ocia.jpg",
  "./art/tile-parish.jpg",
  "./art/tile-pew.jpg",
  "./art/tile-prayer.jpg",
  "./art/tile-rhythm.jpg",
  "./art/tile-rosary.jpg",
  "./art/tile-scripture.jpg",
  "./art/tile-spirit.jpg",
  "./art/tile-vigil.jpg",
  "./art/tile-words.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(
        FILES.map((file) =>
          fetch(file)
            .then((response) => (response.ok ? cache.put(file, response) : null))
            .catch(() => null)
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
  );
});
