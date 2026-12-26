const C = "v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  const url = e.request.url.split(/[?#]/)[0];
  e.respondWith((async () => {
    const cache = await caches.open(C);
    try {
      const r = await fetch(url);
      if (r.ok) await cache.put(url, r.clone());
      return r;
    } catch {
      return (await cache.match(url)) ?? Response.error();
    }
  })());
});
