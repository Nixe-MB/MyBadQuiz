/* MyBadQuiz service worker: network-first (always fresh when online), offline fallback from cache. */
const V = 'mbq-v2.3';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'css/style.css', 'assets/icon.svg', 'assets/icon-192.png', 'assets/icon-512.png', 'config.js', 'lib/peerjs.min.js',
  'js/frames.js', 'js/chaos.js', 'js/secret.js', 'js/ranks.js', 'js/fx.js', 'js/app.js', 'js/profile.js', 'js/tools.js', 'js/bossart.js', 'js/boss.js', 'js/versus.js', 'js/about.js', 'js/tabs.js', 'js/v22.js', 'js/v23.js', 'js/extras.js', 'js/main.js', 'data/terms.js',
  'data/csa.js', 'data/lcd.js', 'data/ddc.js', 'data/fmss.js', 'data/econ.js', 'data/fcs.js', 'data/cad.js', 'data/cad-certif.js', 'data/csa-finals.js', 'data/lcd-finals.js', 'data/ddc-finals.js', 'data/fmss-finals.js', 'data/econ-finals.js', 'data/fcs-finals.js',
  'images/eco/e-bc-conv.svg', 'images/eco/e-bc-gen.svg', 'images/eco/e-bc-mod.svg', 'images/eco/e-bcclass.svg', 'images/eco/e-costpush.svg', 'images/eco/e-defchall.svg', 'images/eco/e-demandpull.svg', 'images/eco/e-econlife.svg', 'images/eco/e-ex1.svg', 'images/eco/e-ex2.svg', 'images/eco/e-outsider.svg', 'images/eco/e-pw.svg', 'images/eco/e-spiral.svg', 'images/eco/e-sunk.svg', 'images/eco/e-table.svg', 'images/fcs/f-barkhausen.svg', 'images/fcs/f-bode-sample.svg', 'images/fcs/f-bw.svg', 'images/fcs/f-combined.svg', 'images/fcs/f-differentiator.svg', 'images/fcs/f-first-freq.svg', 'images/fcs/f-first-step.svg', 'images/fcs/f-first-tf.svg', 'images/fcs/f-gexample.svg', 'images/fcs/f-int-tf.svg', 'images/fcs/f-integrator.svg', 'images/fcs/f-linear.svg', 'images/fcs/f-loop.svg', 'images/fcs/f-looptest.svg', 'images/fcs/f-mr.svg', 'images/fcs/f-overshoot.svg', 'images/fcs/f-pole1.svg', 'images/fcs/f-pole2.svg', 'images/fcs/f-pos.svg', 'images/fcs/f-risewave.svg', 'images/fcs/f-second-example.svg', 'images/fcs/f-second-freq.svg', 'images/fcs/f-second-step.svg', 'images/fcs/f-second-tf.svg', 'images/fcs/f-tr.svg', 'images/fcs/f-ts-gcf.svg', 'images/fcs/f-ts2.svg', 'images/fcs/f-wd.svg', 'images/fcs/f-zero1.svg', 'images/fcs/f-zero2.svg', 'images/fcs/f-zeta-pm.svg'];
/* cache each file on its own so one missing file cannot stop the rest from being cached */
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => Promise.all(ASSETS.map(a => c.add(a).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
