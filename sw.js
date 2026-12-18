/* Chitas Booklet Builder service worker.
   Stale-while-revalidate: repeat visits open instantly from cache while a
   fresh copy downloads in the background for next time. Versioned CDN
   libraries and font files are cache-first. Offline still works. */
const V = "cbb-v6";
const SHELL = ["./", "index.html", "assets/icon-192.png", "manifest.webmanifest"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const immutable = url.hostname === "fonts.gstatic.com" ||
    url.hostname === "cdnjs.cloudflare.com" || url.hostname === "cdn.jsdelivr.net";
  const cacheable = url.origin === location.origin || immutable ||
    url.hostname === "fonts.googleapis.com";
  if (!cacheable) return;
  e.respondWith(caches.open(V).then(async cache => {
    const hit = await cache.match(req);
    if (hit && immutable) return hit;
    const network = fetch(req).then(r => {
      if (r && (r.ok || r.type === "opaque")) cache.put(req, r.clone());
      return r;
    }).catch(() => hit || (req.mode === "navigate" ? cache.match("index.html") : undefined));
    return hit || network;
  }));
});
