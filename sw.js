const CACHE_NAME = "Luilingo-offline-v35";
const FONT_CACHE_NAME = "Luilingo-fonts-v2";
const NETWORK_TIMEOUT_MS = 2600;
const GOOGLE_FONTS_CSS = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap";

const CORE_ASSETS = [
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./idiomas/cursos.json",
  "./idiomas/es/index.json"
];

const FONT_ORIGINS = new Set([
  "https://fonts.googleapis.com",
  "https://fonts.gstatic.com"
]);

function normalizeCacheKey(requestOrUrl) {
  const url = new URL(typeof requestOrUrl === "string" ? requestOrUrl : requestOrUrl.url, self.location.href);
  if (url.origin !== self.location.origin) return url.href;
  let pathname = url.pathname;
  if (pathname.endsWith("/")) pathname += "index.html";
  return `${url.origin}${pathname}`;
}

function isIconAsset(pathname) {
  return /\.(?:png|svg|ico|webp)$/i.test(pathname);
}

function isUnitJsonAsset(pathname) {
  return /\/idiomas\/[a-z0-9_-]+\/(?:i18n\/[a-z0-9_-]+\/)?u\d+\.json$/i.test(pathname);
}

async function fetchWithTimeout(request, options = {}, timeoutMs = NETWORK_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(request, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function matchFromCache(cacheName, request, normalizedKey) {
  const cache = await caches.open(cacheName);
  const direct = await cache.match(normalizedKey);
  if (direct) return direct;
  const fallback = await cache.match(request, { ignoreSearch: true });
  if (fallback) return fallback;
  if (request.mode === "navigate") {
    return cache.match(normalizeCacheKey("./index.html"));
  }
  return null;
}

async function purgeCachedUnitJsons(courseBase = "") {
  const cache = await caches.open(CACHE_NAME);
  const keys = await cache.keys();
  const cleanBase = String(courseBase || "").replace(/^\/+|\/+$/g, "");
  const needle = cleanBase ? `/${cleanBase}/u` : "/idiomas/";
  await Promise.all(
    keys
      .filter((req) => {
        const { pathname } = new URL(req.url);
        if (!isUnitJsonAsset(pathname)) return false;
        return cleanBase ? pathname.includes(needle) : true;
      })
      .map((req) => cache.delete(req))
  );
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then((cache) =>
        Promise.all(
          CORE_ASSETS.map(async (asset) => {
            try {
              const res = await fetch(asset, { cache: "no-cache" });
              if (res && res.ok) {
                await cache.put(normalizeCacheKey(asset), res);
              }
            } catch (e) {}
          })
        )
      ),
      caches.open(FONT_CACHE_NAME).then(async (fontCache) => {
        try {
          const res = await fetchWithTimeout(GOOGLE_FONTS_CSS, {}, 4000);
          if (res && (res.ok || res.type === "opaque")) {
            await fontCache.put(GOOGLE_FONTS_CSS, res);
          }
        } catch (e) {}
      })
    ])
  );
});

self.addEventListener("activate", (event) => {
  const keepCaches = new Set([CACHE_NAME, FONT_CACHE_NAME]);
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !keepCaches.has(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (!event.data) return;
  if (event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  } else if (event.data.type === "PURGE_COURSE_UNITS") {
    event.waitUntil(purgeCachedUnitJsons(event.data.courseBase || ""));
  }
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  // Cache-First para Google Fonts (hojas CSS y fuentes .woff2)
  if (FONT_ORIGINS.has(url.origin)) {
    event.respondWith(
      caches.open(FONT_CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(event.request);
        if (cached) return cached;
        try {
          const networkRes = await fetchWithTimeout(event.request, {}, 5000);
          if (networkRes && (networkRes.ok || networkRes.type === "opaque")) {
            cache.put(event.request, networkRes.clone());
          }
          return networkRes;
        } catch (e) {
          if (url.origin === "https://fonts.googleapis.com") {
            return new Response("", { status: 200, headers: { "Content-Type": "text/css" } });
          }
          return Response.error();
        }
      })
    );
    return;
  }

  // No interceptar otros orígenes externos (ej. GEMINI_PROXY_URL / Google AI API)
  if (url.origin !== self.location.origin) return;

  const cacheKey = normalizeCacheKey(url.href);

  // Cache-First para iconos e imágenes estáticas del propio origen
  if (isIconAsset(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(cacheKey);
        if (cached) return cached;
        try {
          const networkRes = await fetch(event.request);
          if (networkRes && networkRes.ok) {
            cache.put(cacheKey, networkRes.clone());
          }
          return networkRes;
        } catch (e) {
          return new Response("", { status: 503 });
        }
      })
    );
    return;
  }

  // Stale-While-Revalidate para unidades individuales idiomas/*/u*.json (apertura instantánea)
  if (isUnitJsonAsset(url.pathname)) {
    const forceFresh = url.searchParams.has("fresh");
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = forceFresh ? null : await cache.match(cacheKey);
        const networkPromise = fetchWithTimeout(event.request, { cache: "no-cache" }, 4000)
          .then((res) => {
            if (res && res.ok) {
              cache.put(cacheKey, res.clone());
            }
            return res;
          })
          .catch(() => null);

        if (cached) {
          event.waitUntil(networkPromise);
          return cached;
        }

        const fresh = await networkPromise;
        if (fresh) return fresh;
        const fallback = await matchFromCache(CACHE_NAME, event.request, cacheKey);
        return fallback || new Response("Offline", { status: 503, statusText: "Offline" });
      })()
    );
    return;
  }

  // Network-First con timeout rápido (~2,6 s) para app shell e index.json / cursos.json
  event.respondWith(
    (async () => {
      try {
        const networkRes = await fetchWithTimeout(event.request, { cache: "no-cache" }, NETWORK_TIMEOUT_MS);
        if (networkRes && networkRes.ok) {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, clone));
          return networkRes;
        }
        const cachedOnHttpErr = await matchFromCache(CACHE_NAME, event.request, cacheKey);
        return cachedOnHttpErr || networkRes;
      } catch (e) {
        const cached = await matchFromCache(CACHE_NAME, event.request, cacheKey);
        if (cached) return cached;
        return new Response("Offline", { status: 503, statusText: "Offline" });
      }
    })()
  );
});