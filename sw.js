/* JantaMart.shop Service Worker — v110.0 Production (Split Assets + Zero-Stale API + Zero-PII Cache) */
const JM_SW_CACHE = "jantamart-static-v110-0";
const PRECACHE_URLS = ["/", "/index.html", "/app.css?v=110", "/app.js?v=110", "/manifest.json"];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(JM_SW_CACHE).then(function (cache) {
      return cache.addAll(PRECACHE_URLS).catch(function () {});
    })
  );
  self.skipWaiting();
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

  /* STRICT API BYPASS: Never cache Google Apps Script or Google Sheets endpoints */
  if (url.hostname.indexOf("script.google.com") >= 0 ||
      url.hostname.indexOf("script.googleusercontent.com") >= 0 ||
      url.hostname.indexOf("docs.google.com") >= 0) {
    return;
  }

  /* SW-002 Privacy & Bloat Guard: Normalize navigation cache strictly to "/index.html" (NEVER cache ?bill=&t= or ?ref=) */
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
          return cached || new Response("Offline — please reconnect to load JantaMart.shop", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
        });
      })
    );
    return;
  }

  /* Network-First for manifest.json */
  if (url.origin === self.location.origin && url.pathname === "/manifest.json") {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(JM_SW_CACHE).then(function (c) { c.put("/manifest.json", copy); });
        }
        return res;
      }).catch(function () {
        return caches.match("/manifest.json").then(function (cached) {
          return cached || new Response("{}", { status: 503, headers: { "Content-Type": "application/json" } });
        });
      })
    );
    return;
  }

  /* Stale-While-Revalidate for versioned /app.css, /app.js & /assets/ with 503 offline fallback */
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
  }
});
