/* Keeps the app itself on the phone, and shows notifications. Job data is never cached here. */
const CACHE = 'tt-v1';
const LIB = 'https://cdn.jsdelivr.net/npm/@simplewebauthn/browser@13.3.0/dist/bundle/index.umd.min.js';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(['./','manifest.json','icon-192.png',LIB].map(u => c.add(u).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || (url.origin !== location.origin && req.url !== LIB)) return;   // Supabase is left alone
  const saved = () => caches.match(req, { ignoreSearch:true }).then(r => r || (req.mode === 'navigate' ? caches.match('./') : undefined));
  const fresh = fetch(req).then(res => {
    if (res.ok){ const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  });
  // newest version when there is signal; the saved one if there is none, or after 4 seconds
  e.respondWith(Promise.race([fresh, new Promise((_, no) => setTimeout(no, 4000))])
    .catch(() => saved().then(r => r || fresh)));
});
self.addEventListener('push', e => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(d.title || 'New job', { body: d.body || '', icon:'icon-192.png', badge:'icon-192.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type:'window' }).then(w => w.length ? w[0].focus() : self.clients.openWindow('./')));
});
