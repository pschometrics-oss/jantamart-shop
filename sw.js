/* JantaMart.shop Service Worker — v113.0 PWA Production (Zero-PII API Bypass + Offline Fallback + Controlled Update) */
const JM_SW_CACHE = "jantamart-static-v113-0";
const JM_CDN_CACHE = "jantamart-cdn-v113-0";
const PRECACHE_URLS = [
  "/",
  "/index.html",
  "/offline.html",
  "/app.css?v=113",
  "/app.js?v=113",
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
        if (k !== JM_SW_CACHE && k !== JM_CDN_CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  /* STRICT ZERO-PII API BYPASS: Never cache Google Apps Script or Google Sheets endpoints */
  if (url.hostname.indexOf("script.google.com") >= 0 ||
      url.hostname.indexOf("script.googleusercontent.com") >= 0 ||
      url.hostname.indexOf("docs.google.com") >= 0) {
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

  /* Network-First for manifest.json & offline.html */
  if (url.origin === self.location.origin && (url.pathname === "/manifest.json" || url.pathname === "/offline.html")) {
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
  if (url.origin === self.location.origin &&
      (url.pathname === "/app.css" || url.pathname === "/app.js" || url.pathname.indexOf("/assets/") === 0)) {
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
    return;
  }

  /* Safe Stale-While-Revalidate for Static Public Fonts & UI Icon Libraries (Offline Icons & Devanagari Fonts) */
  if (url.hostname === "fonts.googleapis.com" ||
      url.hostname === "fonts.gstatic.com" ||
      url.hostname === "cdnjs.cloudflare.com") {
    event.respondWith(
      caches.match(req).then(function (cached) {
        const netFetch = fetch(req).then(function (res) {
          if (res && (res.status === 200 || res.type === "opaque")) {
            const copy = res.clone();
            caches.open(JM_CDN_CACHE).then(function (c) { c.put(req, copy); });
          }
          return res;
        }).catch(function () {
          return cached || new Response("", { status: 503 });
        });
        return cached || netFetch;
      })
    );
  }
});
