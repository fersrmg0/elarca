// Muestra las notificaciones en iPhone y ordenador, también con la app cerrada
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
    let datos = {};
    try { datos = e.data.json().data || {}; } catch { /* aviso sin datos */ }
    e.waitUntil(self.registration.showNotification(datos.titulo || 'ELARCA', {
        body: datos.cuerpo || 'Tienes un aviso nuevo',
        icon: 'icono-192.png',
        data: { tab: datos.tab || 'comunidad' }
    }));
});

self.addEventListener('notificationclick', e => {
    e.notification.close();
    const tab = e.notification.data.tab;
    e.waitUntil((async () => {
        const abiertas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        if (abiertas.length) {
            abiertas[0].postMessage({ tab });
            return abiertas[0].focus();
        }
        return self.clients.openWindow('./?ir=' + encodeURIComponent(tab));
    })());
});
