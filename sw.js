const CACHE = 'vaxreach-shell-v4';
const SHELL = ['./', './index.html', './manifest.webmanifest', './assets/icon.svg', './enhancements.js'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    let response = await caches.match(request);
    if (!response) {
      response = await fetch(request);
      if (response.ok && response.type === 'basic') {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(request, copy));
      }
    }
    const url = new URL(request.url);
    const isAppPage = request.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/');
    if (!isAppPage || !response.ok) return response;
    const html = await response.text();
    if (html.includes('enhancements.js')) {
      return new Response(html, { status: response.status, statusText: response.statusText, headers: response.headers });
    }
    const updatedHtml = html.replace(/<\/body>/i, '<script src="./enhancements.js" defer></script></body>');
    const headers = new Headers(response.headers);
    headers.delete('content-length');
    headers.delete('content-encoding');
    return new Response(updatedHtml, { status: response.status, statusText: response.statusText, headers });
  })());
});
