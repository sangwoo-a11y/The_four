/* THE FOUR offline support.
   When you change style.css or app.js, raise the ?v= numbers in index.html
   and VERSION below to the same number, so phones pick up the new files. */
const VERSION = '15';
const CACHE = 'thefour-v' + VERSION;
const FONT_CACHE = 'thefour-fonts';

const CORE = [
  './',
  'index.html',
  'style.css?v=' + VERSION,
  'app.js?v=' + VERSION,
  'vendor/qrcode.js?v=1',
  'manifest.webmanifest',
  'icon.svg',
  'icon-180.png',
  'icon-192.png',
  'icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CORE.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

/* remove saved copies of older versions (never newer ones: during an update
   the old worker may still be running and must not delete the new copy) */
function dropOldCaches() {
  return caches.keys().then(keys => Promise.all(keys
    .filter(k => {
      const m = /^thefour-v(\d+)$/.exec(k);
      return m && Number(m[1]) < Number(VERSION);
    })
    .map(k => caches.delete(k))));
}

self.addEventListener('activate', event => {
  event.waitUntil(dropOldCaches().then(() => self.clients.claim()));
});

/* the page itself: newest from the network, the saved copy when offline
   (or when the network takes more than a few seconds) */
function pageFirstFromNetwork(request) {
  const saved = () => caches.match(request, { ignoreSearch: true })
    .then(hit => hit || caches.match('./'));
  const network = fetch(request).then(res => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put('./', copy));
    }
    return res;
  });
  const slow = new Promise(resolve => setTimeout(resolve, 4000)).then(saved);
  return Promise.race([
    network.catch(saved),
    slow.then(hit => hit || network)
  ]).then(res => res || network);
}

/* our own files carry a version in their address, so the saved copy is current */
function savedFirst(request) {
  return caches.match(request).then(hit => hit || fetch(request).then(res => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(request, copy));
    }
    return res;
  }));
}

/* Google Fonts: show the saved font at once, refresh it in the background */
function fontsSavedThenRefresh(request) {
  return caches.open(FONT_CACHE).then(cache => cache.match(request).then(hit => {
    const refresh = fetch(request).then(res => {
      if (res.ok || res.type === 'opaque') cache.put(request, res.clone());
      return res;
    });
    if (hit) {
      refresh.catch(() => {});
      return hit;
    }
    return refresh;
  }));
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (request.mode === 'navigate' && url.origin === self.location.origin) {
    event.respondWith(pageFirstFromNetwork(request));
    event.waitUntil(dropOldCaches()); // tidy up anything the old worker saved while switching
  } else if (url.origin === self.location.origin) {
    event.respondWith(savedFirst(request));
  } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(fontsSavedThenRefresh(request));
  }
});
