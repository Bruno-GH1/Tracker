// GTA Tracker service worker: lets the app open offline and keeps map tiles cached.
// Bump VERSION whenever you change index.html so phones pick up the new version.
const VERSION = 'v17';
const SHELL = 'gta-tracker-shell-' + VERSION;
const TILES = 'gta-tracker-tiles-v2';

const SHELL_FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon-32.png'
];
// The zoomed-out map is cached up front so the whole map shows offline.
SHELL_FILES.push('tiles/overview/0_0.jpg');

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k.startsWith('gta-tracker-') && k !== SHELL && k !== TILES).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Map tiles: cache first, they never change.
  if (url.origin === location.origin && url.pathname.includes('/tiles/')) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(TILES).then(c => c.put(req, copy)); }
        return res;
      }))
    );
    return;
  }

  // The page itself: try the network first so updates show up, fall back to the cached copy offline.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone(); caches.open(SHELL).then(c => c.put('index.html', copy));
        return res;
      }).catch(() => caches.match('index.html'))
    );
    return;
  }

  // Everything else (icons, fonts): cached copy if we have it, otherwise the network.
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(SHELL).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit))
  );
});
