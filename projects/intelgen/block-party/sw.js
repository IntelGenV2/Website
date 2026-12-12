// Installed copies can still start at the old address, even when offline.
const home = self.registration.scope;
const destination = new URL('/block-party/', home);
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const target = new URL(destination);
      target.search = new URL(request.url).search;
      if (await caches.match(destination)) return Response.redirect(target.href);
      // Until the new worker has cached the app, retain the old offline shell.
      try { return await fetch(request); }
      catch { return await caches.match(home) || Response.redirect(target.href); }
    })());
  } else if (request.url.startsWith(home) || /^\/(assets|css|js)\//.test(new URL(request.url).pathname)) {
    event.respondWith(caches.match(request).then(hit => hit || fetch(request)));
  }
});
