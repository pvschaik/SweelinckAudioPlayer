// Service worker: lets the player's own files load offline.
// Bump CACHE_VERSION whenever you upload changed files, so phones pick them up.
const CACHE_VERSION = "v2";
const CACHE_NAME = "s-player-" + CACHE_VERSION;

const SHELL = [
  "./S2.html",
  "./S2.css",
  "./S2.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

// Newest first, but not at any price: if the network has not answered within
// NETWORK_TIMEOUT ms (no signal, or a connection that hangs), the saved copy is used.
// The request keeps running in the background and refreshes the saved copy when it arrives.
const NETWORK_TIMEOUT = 5000;
// After one timeout or failure the network is skipped for this long, so the other files
// of the page (CSS, JS, ...) do not each wait for their own timeout.
const SKIP_NETWORK_MS = 30000;
let networkDownUntil = 0;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith("s-player-") && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Leave alone: non-GET, other sites (e.g. the demo file), and audio/video Range requests
  if (req.method !== "GET") return;
  if (url.origin !== self.location.origin) return;
  if (req.headers.has("range")) return;

  event.respondWith(answer(event, req));
});

async function answer(event, req) {
  const cache = await caches.open(CACHE_NAME);
  // ignoreSearch: "S2.html?x=1" is the same page as "S2.html"
  const saved = await cache.match(req, { ignoreSearch: true });

  // The network failed a moment ago: use the saved copy straight away
  if (saved && Date.now() < networkDownUntil) return saved;

  const network = fetch(req).then((response) => {
    if (response.ok) cache.put(req, response.clone());
    return response;
  });
  event.waitUntil(network.catch(() => {}));   // let it finish (and refresh the copy) in the background

  // Nothing saved yet (first visit): the network is the only option
  if (!saved) {
    try { return await network; }
    catch (e) {
      return (req.mode === "navigate" && await cache.match("./S2.html")) || Response.error();
    }
  }

  const timeout = new Promise((resolve) => setTimeout(() => resolve(null), NETWORK_TIMEOUT));
  const result = await Promise.race([network.catch(() => null), timeout]);
  if (result) { networkDownUntil = 0; return result; }

  networkDownUntil = Date.now() + SKIP_NETWORK_MS;   // failed or too slow
  return saved;
}
