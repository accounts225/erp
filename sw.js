/* NG Brothers ERP app (v10.0): makes the app installable and shows a page when there is no internet.
   It keeps no ERP data: every page and every answer comes from the network. Only offline.html and its icon are kept. */
'use strict';
const CACHE = 'ngb-erp-v10.0';
const KEEP = ['offline.html', 'icons/icon-192.png'];
self.addEventListener('install', e => {
  /* every call to the ERP (POST) goes straight to the network, past this worker: so the last call of a page that is going away
     (the app was closed or reloaded: appLeave) is never dropped. Browsers without this ask go through the fetch handler below. */
  try { if (e.addRoutes) e.addRoutes([{ condition: { requestMethod: 'POST' }, source: 'network' }]); } catch (x) { /* older browser */ }
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(KEEP)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;   /* data, scripts, pictures: straight to the network, as without the app */
  e.respondWith(fetch(e.request).catch(() => caches.match('offline.html')));
});
