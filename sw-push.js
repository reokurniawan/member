self.addEventListener('push', e => {
  let m = {};
  try { m = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(m.title || 'ZHEDVANOIS', {
    body: m.body || 'Ada pemberitahuan baru.', tag: m.tag,
    icon: 'logo.png', badge: 'logo.png', vibrate: [200, 100, 200]
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow('./'));
});
