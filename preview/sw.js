/* The Thirty-One Run: keeps the app opening when the connection is poor or gone. */
const CACHE = 't31p-7064ba70ea';
const HOME = new URL(self.registration.scope).pathname;
const SHELL = ["./", "index.html", "config.js", "manifest.webmanifest", "fonts/archivo-latin-wdth-normal.woff2", "fonts/montserrat-latin-400-normal.woff2", "fonts/montserrat-latin-500-normal.woff2", "fonts/montserrat-latin-600-normal.woff2", "fonts/montserrat-latin-700-normal.woff2", "fonts/montserrat-latin-800-normal.woff2", "fonts/montserrat-latin-900-normal.woff2", "fonts/playfair-display-latin-400-italic.woff2", "fonts/playfair-display-latin-500-italic.woff2", "fonts/playfair-display-latin-500-normal.woff2", "fonts/playfair-display-latin-600-italic.woff2", "fonts/playfair-display-latin-600-normal.woff2", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "img/31-mark.jpg", "img/bib-top-gold.webp", "img/logo-ink.webp", "img/logo.webp", "img/map-dark.webp", "img/map-light.webp", "img/rw-1.webp", "img/rw-2.webp", "img/rw-3.webp", "img/rw-4.webp", "img/rw-5.webp", "img/rw-6.webp", "img/rw-7.webp", "img/rw-foot.webp", "img/share.jpg"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('t31p-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;                      // sign-ups go straight to the Google Sheet
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if ('t31p' === 't31' && (url.pathname.startsWith(HOME + 'preview/') || url.pathname.startsWith(HOME + 'old/'))) return;   // the new-look preview is a separate app in its own folder

  if (url.pathname.endsWith('.ics')) return;             // the calendar file goes straight to the phone's calendar, never into the saved copy of the app

  const page = req.mode === 'navigate';
  const fresh = page || url.pathname.endsWith('/config.js');
  if (fresh) {
    // Newest copy when online; saved copy when not.
    event.respondWith(
      // Ask the server every time, so an updated app shows up on the next open.
      fetch(req.url, { cache: 'no-cache' }).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(page ? 'index.html' : req, copy)); }
        return res;
      }).catch(() => caches.match(page ? 'index.html' : req).then((hit) => hit || Response.error()))
    );
    return;
  }
  // Images, fonts and icons: saved copy first, refreshed quietly.
  event.respondWith(
    caches.match(req).then((hit) => {
      const refresh = fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => hit);
      return hit || refresh;
    })
  );
});
