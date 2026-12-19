self.addEventListener('push', (event) => {
    let data = {};
    try {
        data = event.data ? event.data.json() : {};
    } catch (_) {
        data = { body: event.data ? event.data.text() : '' };
    }

    const fileName = data.fileName || data.title || 'A new file';
    const title = data.subject || 'Academic Folio';
    const body = data.body || `${fileName} is uploaded check it`;
    const url = data.url || '/sibaAccademicFolio18/';

    event.waitUntil(
        self.registration.showNotification(title, {
            body,
            tag: data.tag || `upload-${fileName}`,
            renotify: true,
            data: { url }
        })
    );
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const targetUrl = event.notification?.data?.url || '/sibaAccademicFolio18/';

    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            for (const client of clientList) {
                if (client.url.includes('/sibaAccademicFolio18/') && 'focus' in client) {
                    return client.focus();
                }
            }
            if (clients.openWindow) {
                return clients.openWindow(targetUrl);
            }
        })
    );
});
