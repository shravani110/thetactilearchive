const CACHE_NAME = 'archive-cache-v1';
const urlsToCache = [
  './index.html',
  './manifest.json'
];

// Install the Service Worker and cache files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch files from cache if offline, otherwise use network
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return from cache if found
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});