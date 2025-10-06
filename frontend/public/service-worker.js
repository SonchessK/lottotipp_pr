// service-worker.js

// Version 2 – aktualisiert

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('tippspiel-cache').then(cache => {
      return cache.addAll([
        '/',
        '/index.html',
        '/manifest.json',
        '/1024_IOS_AppIcon.png',
        '/1024_IOS_AppIcon.png'
      ]);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(() => console.log('Service Worker registriert'))
      .catch(error => console.error('Fehler beim Registrieren:', error));
  });
}