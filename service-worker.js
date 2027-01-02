const CACHE_NAME = "ramadan-2027-app-v16";
const APP_SHELL = ["./", "./index.html", "./styles.css", "./app.js", "./time-utils.js", "./manifest.json", "./icon.svg", "./assets/ramadan-2027-icon.webp", "./pwa-192x192.png", "./pwa-512x512.png", "./pwa-maskable-512x512.png", "./apple-touch-icon.png", "./districts.json"];
const offlineResponse = () => new Response("Offline: this item has not been saved on this device yet.", {
  status: 503,
  headers: {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store"
  }
});
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("ramadan-2027-app-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;

  const shellFile = url.pathname.endsWith("/") ||
    /\/(index\.html|styles\.css|app\.js|time-utils\.js|service-worker\.js)$/.test(url.pathname);

  if (shellFile) {
    const cacheKey = new Request(url.origin + url.pathname);
    event.respondWith(
      fetch(event.request, {cache:"no-store"}).then(response => {
        if (response && response.status === 200) {
          caches.open(CACHE_NAME).then(cache => cache.put(cacheKey, response.clone()));
        }
        return response;
      }).catch(() => caches.match(cacheKey).then(cached => cached || (event.request.mode === "navigate" ? caches.match("./index.html") : offlineResponse())))
    );
    return;
  }

  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response && response.status === 200) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => event.request.mode === "navigate" ? caches.match("./index.html") : offlineResponse())));
});