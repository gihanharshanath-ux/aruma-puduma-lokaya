const CACHE_NAME = 'amaru-lokaya-v1';
const urlsToCache = [
  './',
  './index.html',
  './all-articles.html',
  // ඔබට අවශ්‍ය නම් අනිත් ලිපි වල ලින්ක්ස් මෙතනට එකතු කරන්න පුළුවන්
];

// Install event - Caching files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event - Serving from cache if offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response; // Cache එකේ තියෙනවා නම් ඒක දෙනවා
        }
        return fetch(event.request); // නැත්නම් ඉන්ටර්නෙට් එකෙන් ගන්නවා
      })
  );
});
