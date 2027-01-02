/* JantaMart.shop Service Worker — v120.0 Razorpay-Instant-Pay+Phase2+PWA+APK (Direct CDN Pass-Through + Zero-PII API Bypass + Offline Fallback) */
const JM_SW_CACHE = "jantamart-static-v124-8";
const PRECACHE_URLS = [
  "/",
  "/index.html",
  "/offline.html",
  "/app.css?v=1243",
  "/app.js?v=1243",
  "/download-app.html",
  "/manifest.json",
  "/assets/icon-192.png",
  "/assets/icon-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(JM_SW_CACHE).then(function (cache) {
      return cache.addAll(PRECACHE_URLS).catch(function () {});
    })
  );
  /* Immediate recovery so broken v113-0 cache is replaced automatically */
  self.skipWaiting();
});

self.addEventListener("message", function (event) {
  if (event && event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== JM_SW_CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  /* STRICT SAME-ORIGIN ONLY: Let browser handle all cross-origin CDNs (Font Awesome, QR Code JS, Google Fonts, APIs) directly without SW CSP blocks */
  if (url.origin !== self.location.origin || url.pathname.indexOf("/api/") === 0 || url.pathname === "/ops.html") {
    return;
  }

  /* Navigation: Network-First -> Normalized "/index.html" cache (NEVER caches ?bill=&t=) -> Branded "/offline.html" */
  if (req.mode === "navigate" || (req.headers.get("accept") || "").indexOf("text/html") >= 0) {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(JM_SW_CACHE).then(function (c) { c.put("/index.html", copy); });
        }
        return res;
      }).catch(function () {
        return caches.match("/index.html").then(function (cached) {
          if (cached) return cached;
          return caches.match("/offline.html").then(function (off) {
            return off || new Response("Offline — please reconnect to load JantaMart.shop", {
              status: 503,
              headers: { "Content-Type": "text/plain; charset=utf-8" }
            });
          });
        });
      })
    );
    return;
  }

  /* Network-First for manifest.json, offline.html & download-app.html */
  if (url.pathname === "/manifest.json" || url.pathname === "/offline.html" || url.pathname === "/download-app.html") {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(JM_SW_CACHE).then(function (c) { c.put(url.pathname, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(url.pathname).then(function (cached) {
          return cached || new Response("", { status: 503 });
        });
      })
    );
    return;
  }

  /* Stale-While-Revalidate for versioned first-party assets (/app.css, /app.js, /assets/) */
  if (url.pathname === "/app.css" || url.pathname === "/app.js" || url.pathname.indexOf("/assets/") === 0) {
    event.respondWith(
      caches.match(req).then(function (cached) {
        const netFetch = fetch(req).then(function (res) {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(JM_SW_CACHE).then(function (c) { c.put(req, copy); });
          }
          return res;
        }).catch(function () {
          return cached || new Response("", { status: 503, statusText: "Offline" });
        });
        return cached || netFetch;
      })
    );
  }
});
