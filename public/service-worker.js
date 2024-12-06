import { precacheAndRoute } from 'workbox-precaching';

// Workbox will inject the precache manifest here
precacheAndRoute(self.__WB_MANIFEST);
// Log when service worker is installed
self.addEventListener('install', (event) => {
    console.log('Service Worker installed:', event);
});

// Log when service worker is activated
self.addEventListener('activate', (event) => {
    console.log('Service Worker activated:', event);
});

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