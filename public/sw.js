// Service worker do Acaso: só cuida das notificações push.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : {};

  event.waitUntil(
    (async () => {
      const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      // Com o app aberto e em foco, a mensagem já aparece na tela.
      if (windows.some((client) => client.focused)) return;

      await self.registration.showNotification(data.title || "Acaso", {
        body: data.body || "",
        tag: data.tag,
        icon: "/icon.svg",
        badge: "/icon.svg",
      });
    })(),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  event.waitUntil(
    (async () => {
      const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      if (windows.length > 0) return windows[0].focus();
      return self.clients.openWindow("/chat");
    })(),
  );
});
