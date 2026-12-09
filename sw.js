// SVP · service worker: notificações e instalação como app
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {}); // necessário para o app ser instalável; não guarda cache

self.addEventListener('push', (event) => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch { d = { title: 'SVP', body: event.data && event.data.text() }; }
  event.waitUntil(self.registration.showNotification(d.title || 'SVP', {
    body: d.body || '',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    data: { url: d.url || '/' },
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const alvo = new URL(event.notification.data?.url || '/', self.registration.scope).href;
  event.waitUntil((async () => {
    const abas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of abas) { if (c.url.startsWith(self.registration.scope)) { await c.navigate(alvo); return c.focus(); } }
    return self.clients.openWindow(alvo);
  })());
});
