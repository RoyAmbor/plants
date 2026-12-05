// Service worker for reminders. Receives the daily push and shows it as a notification.
importScripts('config.js');
importScripts(
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js'
);

firebase.initializeApp(self.FIREBASE_CONFIG);
// The reminder job sends a "notification" payload, which the Firebase SDK shows on its own.
firebase.messaging();

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list =>
      list.length ? list[0].focus() : clients.openWindow('./')
    )
  );
});
