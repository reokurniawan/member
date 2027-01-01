self.addEventListener('push', e => {
  e.waitUntil(self.registration.showNotification('Transaksi berhasil', {
    body: 'Pengajuan Anda sudah disetujui Admin. Ketuk untuk melihat.',
    icon: 'logo.png', badge: 'logo.png', vibrate: [200, 100, 200]
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow('./'));
});
