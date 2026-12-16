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
    body: 'A new consultation request or update has arrived.',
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
    Promise.all([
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
      // Notify any open Admin Portal window so it plays the unique HALCON "ding" sound immediately
      self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
        for (const client of clients) {
          client.postMessage({ type: 'HALCON_PUSH_RECEIVED', payload })
        }
      }),
    ]),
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
