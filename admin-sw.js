// HALCON Admin-Only Service Worker — Background Web Push & App Shell

self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})

self.addEventListener('push', (event) => {
  let payload = {
    title: 'HALCON Admin Notification',
    body: 'A new engineering inquiry or update has arrived.',
    url: '/Halcon/admin/',
  }
  try {
    if (event.data) {
      payload = { ...payload, ...event.data.json() }
    }
  } catch {
    if (event.data) {
      payload.body = event.data.text()
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: '/Halcon/icons/admin-192.png',
      badge: '/Halcon/icons/admin-192.png',
      tag: 'halcon-admin-alert',
      renotify: true,
      silent: false,
      requireInteraction: true,
      vibrate: [220, 100, 220],
      data: { url: payload.url || '/Halcon/admin/' },
    }),
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const targetUrl = event.notification.data?.url || '/Halcon/admin/'
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes('/admin') && 'focus' in client) {
          return client.focus()
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl)
      }
    }),
  )
})
