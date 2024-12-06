// Service Worker installation
self.addEventListener('install', (event) => {
  console.log('Service Worker installed:', event);
  self.skipWaiting();
});

// Service Worker activation
self.addEventListener('activate', (event) => {
  console.log('Service Worker activated:', event);
  return self.clients.claim();
});

// Push notification handler
self.addEventListener('push', function (event) {
  console.log('Push received with data:', event.data ? event.data.text() : 'no data');

  if (event.data) {
    try {
      const data = event.data.json();
      console.log('Parsed notification data:', data);

      const options = {
        body: data.body,
        icon: '/icon-192x192.png',
        badge: '/icon-192x192.png',
        vibrate: [100, 50, 100],
        data: {
          dateOfArrival: Date.now(),
          primaryKey: '1',
          url: data.url || '/'
        },
        requireInteraction: true,
        silent: false,
        tag: 'notification-' + Date.now()
      };

      console.log('Showing notification with options:', options);

      event.waitUntil(
        self.registration.showNotification(data.title, options)
          .then(() => {
            console.log('✅ Notification shown successfully');
          })
          .catch(err => {
            console.error('❌ Error showing notification:', err);
          })
      );
    } catch (error) {
      console.error('Error processing push event:', error);
    }
  }
});

// Notification click handler
self.addEventListener('notificationclick', function (event) {
  console.log('Notification clicked:', event);
  event.notification.close();

  event.waitUntil(
    clients.openWindow(event.notification.data.url || '/')
  );
});

// Basic offline functionality
self.addEventListener('fetch', (event) => {
  // Add basic offline caching if needed
  event.respondWith(
    fetch(event.request)
      .catch(() => {
        return new Response('Offline content');
      })
  );
});