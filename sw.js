/* MyBadQuiz service worker: network-first (always fresh when online), offline fallback from cache. */
const V = 'mbq-v2.2';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'css/style.css', 'assets/icon.svg', 'assets/icon-192.png', 'assets/icon-512.png', 'config.js', 'lib/peerjs.min.js',
  'js/frames.js', 'js/chaos.js', 'js/secret.js', 'js/ranks.js', 'js/fx.js', 'js/app.js', 'js/profile.js', 'js/tools.js', 'js/bossart.js', 'js/boss.js', 'js/versus.js', 'js/about.js', 'js/tabs.js', 'js/v22.js', 'js/extras.js', 'js/main.js', 'data/terms.js',
  'data/csa.js', 'data/lcd.js', 'data/ddc.js', 'data/fmss.js', 'data/econ.js', 'data/fcs.js', 'data/cad.js', 'data/cad-certif.js', 'data/csa-finals.js', 'data/lcd-finals.js', 'data/ddc-finals.js', 'data/fmss-finals.js'];
/* cache each file on its own so one missing file cannot stop the rest from being cached */
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => Promise.all(ASSETS.map(a => c.add(a).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
