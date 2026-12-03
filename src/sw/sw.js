/*
 * NEXORA service worker — hand-written, no library (~3 kB).
 * Built by vite.config.ts: __VERSION__ and __PRECACHE__ are replaced with the build's file list.
 *
 *  - install  : precache the app shell (HTML, JS, CSS, Latin fonts, manifest, icons): the whole site and
 *               NEXORA AI (engine + documents are inside the JS) work offline after the first visit;
 *  - navigate : network first (3 s timeout), then the cached page — the site uses hash routes, so one page;
 *  - /assets  : cache first (file names carry a content hash, they never change);
 *  - /images  : cache first, filled when a photo is viewed or with "Save the photos for offline";
 *  - other servers (Supabase): never cached, never intercepted.
 */
const VERSION = '__VERSION__';
const PRECACHE = __PRECACHE__;
const CORE = `nexora-core-${VERSION}`;
const RUNTIME = 'nexora-runtime-v1';
const IMAGES = 'nexora-images-v1';
const MAX_IMAGES = 80;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CORE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('nexora-core-') && k !== CORE) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function trim(cacheName, max) {
  const c = await caches.open(cacheName);
  const keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

async function cacheFirst(req, cacheName) {
  const hit = await caches.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok && res.type === 'basic') {
    const c = await caches.open(cacheName);
    await c.put(req, res.clone());
    if (cacheName === IMAGES) trim(IMAGES, MAX_IMAGES);
  }
  return res;
}

async function networkFirstPage(req) {
  try {
    const res = await Promise.race([
      fetch(req),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 3000)),
    ]);
    if (res.ok) { const c = await caches.open(CORE); c.put('/index.html', res.clone()); }
    return res;
  } catch {
    return (await caches.match('/index.html')) || (await caches.match('/')) ||
      new Response('<!doctype html><meta charset="utf-8"><title>NEXORA</title><p>Hors ligne. Offline. غير متصل.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
}

async function staleWhileRevalidate(req) {
  const hit = await caches.match(req);
  const net = fetch(req).then(async (res) => {
    if (res.ok && res.type === 'basic') (await caches.open(RUNTIME)).put(req, res.clone());
    return res;
  }).catch(() => hit);
  return hit || net;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Supabase and every other server: untouched
  if (req.mode === 'navigate') { event.respondWith(networkFirstPage(req)); return; }
  if (url.pathname.startsWith('/assets/')) { event.respondWith(cacheFirst(req, RUNTIME)); return; }
  if (url.pathname.startsWith('/images/')) { event.respondWith(cacheFirst(req, IMAGES)); return; }
  if (url.pathname === '/sw.js') return;
  event.respondWith(staleWhileRevalidate(req));
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});
