// keeps the whole app on the phone. The page itself fills the store with the pictures of light, one after the other
const NAME = "shrine-app-a1701b047b", SHELL = ["./", "manifest.webmanifest", "jost-200.woff2", "jost-300.woff2", "icon-180.png", "icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(NAME).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("shrine-app-") && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => { const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (e.request.mode === "navigate") { e.respondWith(caches.open(NAME).then(c => c.match("./")).then(r => r || fetch(e.request))); e.waitUntil(self.registration.update().catch(() => { })); return; }      // from the phone at once; a newer version is fetched beside it and shows next time
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
