// Service worker: keeps a copy of the app on the phone so it opens with no internet.
// To force every phone to refresh after a big change, bump the version number below.
const CACHE_NAME = 'inventory-v1';

// Relative paths, so this works from a GitHub Pages subfolder.
const PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './android-chrome-192x192.png',
  './android-chrome-512x512.png',
  './apple-touch-icon.png'
];

// Install: store each file separately; one failure must not block the rest.
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.all(
        PRECACHE.map(url => cache.add(url).catch(() => {}))
      ))
      .then(() => self.skipWaiting())
  );
});

// Activate: remove caches from older versions and take control straight away.
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// Fetch (stale-while-revalidate): answer from the cache at once, then fetch a
// fresh copy in the background for next time. Offline, the cache is the answer.
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith('http')) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(cache =>
      cache.match(request, { ignoreSearch: true }).then(cached => {
        const fresh = fetch(request).then(response => {
          if (response && response.ok) {
            cache.put(request, response.clone());
          }
          return response;
        });

        if (cached) {
          event.waitUntil(fresh.catch(() => {}));
          return cached;
        }

        // Not cached yet: use the network; if offline, show the app page for navigations.
        return fresh.catch(err => {
          if (request.mode === 'navigate') {
            return cache.match('./index.html').then(page => page || Promise.reject(err));
          }
          throw err;
        });
      })
    )
  );
});
