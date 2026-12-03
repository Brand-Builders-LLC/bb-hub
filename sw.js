// Brand Builders Hub service worker: push notifications + app badge.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data && e.data.text() }; }
  const title = d.title || "Brand Builders";
  const opts = {
    body: d.body || "",
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    tag: d.tag || undefined,
    renotify: !!d.tag,
    data: { url: d.url || "/" },
  };
  const jobs = [self.registration.showNotification(title, opts)];
  if (self.navigator && self.navigator.setAppBadge) {
    jobs.push(
      (typeof d.badge === "number" ? self.navigator.setAppBadge(d.badge) : self.navigator.setAppBadge()).catch(() => {})
    );
  }
  e.waitUntil(Promise.all(jobs));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "/", self.location.origin).href;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if (new URL(c.url).origin === self.location.origin) {
          c.postMessage({ bbOpen: url });
          return c.focus();
        }
      }
      return self.clients.openWindow(url);
    })
  );
});
