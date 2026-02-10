(() => {
  // src/sw.js
  var CACHE = "transmission-pwa-client-v1";
  var SHARED_CACHE = "shared-torrent";
  var ASSETS = [
    "/",
    "/index.html",
    "/manifest.json",
    "/transmission-app.js",
    "/transmission-app.js.map",
    "/transmission-app.js.LEGAL.txt",
    "/transmission-app.css",
    "/transmission-app.css.map",
    "/transmission-app.css.LEGAL.txt",
    "/images/favicon.ico",
    "/images/favicon.png",
    "/images/webclip-icon.png",
    "/icons/icon-72.png",
    "/icons/icon-96.png",
    "/icons/icon-128.png",
    "/icons/icon-144.png",
    "/icons/icon-192.png",
    "/icons/icon-512.png"
  ];
  self.addEventListener("install", (event) => {
    event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
    globalThis.skipWaiting();
  });
  self.addEventListener("activate", (event) => {
    event.waitUntil(
      caches.keys().then(
        (keys) => Promise.all(
          keys.filter((k) => k !== CACHE && k !== SHARED_CACHE).map((k) => caches.delete(k))
        )
      )
    );
    globalThis.clients.claim();
  });
  self.addEventListener("fetch", (event) => {
    const { request } = event;
    const url = new URL(request.url);
    if (request.method === "POST" && url.pathname === "/") {
      event.respondWith(
        (async () => {
          const formData = await request.formData();
          const file = formData.get("torrent");
          if (!file || file.size === 0) {
            return Response.redirect("/", 302);
          }
          const headers = new Headers();
          headers.set("X-Shared-Name", file.name || "shared.torrent");
          const response = new Response(file, { headers });
          const cache = await caches.open(SHARED_CACHE);
          await cache.put("shared-file", response);
          return Response.redirect("/?share=1", 302);
        })()
      );
      return;
    }
    if (request.mode === "navigate" || request.destination === "document") {
      event.respondWith(
        fetch(request).catch(
          () => caches.match("/") || caches.match("/index.html")
        )
      );
      return;
    }
    event.respondWith(
      caches.match(request).then((cached) => cached || fetch(request))
    );
  });
  addEventListener("message", (ev) => {
    if (ev.data === "SKIP_WAITING") {
      return skipWaiting();
    }
  });
})();
//# sourceMappingURL=sw.js.map
