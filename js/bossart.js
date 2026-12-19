/* MyBadQuiz – BossArt: procedurally drawn, animated 2D bosses (no images, no emoji).
   BossArt.draw(ctx, type, o)  o = { x, y, s, t, col, look:{x,y}, hit, rage, charge, dead }
   Types: eye, kraken, golem, drake, robot, ghost, skull, hive, wizard, serpent, crystal, spider, bat.
   BossArt.mount(canvas, boss) animates one boss in a small canvas (used by the co-op raid banner). */
window.BossArt = (() => {
  const TAU = Math.PI * 2, clamp = (v, a = -1, b = 1) => Math.max(a, Math.min(b, v));
  const rgb = hex => { const n = parseInt(String(hex).replace('#', '').padEnd(6, '0').slice(0, 6), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const shade = (hex, k) => { const [r, g, b] = rgb(hex); return `rgb(${clamp(r * k, 0, 255) | 0},${clamp(g * k, 0, 255) | 0},${clamp(b * k, 0, 255) | 0})`; };
  const rgba = (hex, a) => { const [r, g, b] = rgb(hex); return `rgba(${r},${g},${b},${a})`; };
  const rad = (c, x, y, r0, r1, stops) => { const g = c.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; };
  const lin = (c, x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; };
  const rrect = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  const glowEye = (c, x, y, rx, ry, col) => { c.fillStyle = rad(c, x, y, 0, rx * 1.8, [[0, '#fff'], [.35, col], [1, rgba(col, 0)]]); c.beginPath(); c.ellipse(x, y, rx * 1.8, ry * 1.8, 0, 0, TAU); c.fill(); };

  const T = {
    /* ===== v2.4 bosses ===== */
    reaper(c, o) {
      const { t, col } = o, sw = Math.sin(t * 1.8);
      for (let i = 0; i < 6; i++) { const a = t * .9 + i * 1.047, x = Math.cos(a) * 108, y = 20 + Math.sin(a * 1.3) * 62; c.fillStyle = rgba(col, .35); c.beginPath(); c.ellipse(x, y, 9, 14, 0, 0, TAU); c.fill(); c.fillStyle = rgba('#ffffff', .55); c.beginPath(); c.arc(x - 2, y - 4, 2, 0, TAU); c.fill(); }
      c.fillStyle = lin(c, 0, -120, 0, 120, [[0, shade(col, .55)], [1, shade(col, .12)]]);
      c.beginPath(); c.moveTo(0, -122); c.bezierCurveTo(46, -112, 62, -40, 78, 30); c.lineTo(88, 100);
      for (let i = 0; i <= 8; i++) c.lineTo(88 - i * 22, 100 + (i % 2 ? 22 : 0) + Math.sin(t * 3 + i) * 5);
      c.lineTo(-78, 30); c.bezierCurveTo(-62, -40, -46, -112, 0, -122); c.closePath(); c.fill();
      c.fillStyle = '#04060b'; c.beginPath(); c.ellipse(0, -66, 30, 40, 0, 0, TAU); c.fill();
      [-1, 1].forEach(s => glowEye(c, s * 11 + o.look.x * 3, -66, 5, 4, '#9dffcf'));
      [-1, 1].forEach(s => { c.fillStyle = shade(col, .38); c.beginPath(); c.ellipse(s * 52, 24 + s * sw * 6, 16, 34, s * .4, 0, TAU); c.fill(); c.fillStyle = '#d8dde6'; c.beginPath(); c.arc(s * 66, 52 + s * sw * 6, 8, 0, TAU); c.fill(); });
      c.save(); c.translate(70, 54 + sw * 6); c.rotate(-.16 + sw * .04);
      c.strokeStyle = '#8a7656'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 90); c.lineTo(0, -170); c.stroke();
      c.fillStyle = lin(c, -96, -190, 0, -150, [[0, '#ffffff'], [1, shade(col, .85)]]); c.beginPath(); c.moveTo(0, -176); c.quadraticCurveTo(-70, -196, -96, -130); c.quadraticCurveTo(-60, -170, 0, -156); c.closePath(); c.fill();
      c.restore();
    },
    phoenix(c, o) {
      const { t, col } = o, fl = Math.sin(t * 3.2) * .42;
      for (let i = 0; i < 5; i++) { const L = 112 - Math.abs(i - 2) * 14; c.save(); c.translate(0, 56); c.rotate((i - 2) * .22 + Math.sin(t * 2 + i) * .06); c.fillStyle = lin(c, 0, 0, 0, L, [[0, '#fff2a8'], [.5, col], [1, rgba(col, 0)]]); c.beginPath(); c.moveTo(-9, 0); c.quadraticCurveTo(-16, L * .6, 0, L); c.quadraticCurveTo(16, L * .6, 9, 0); c.closePath(); c.fill(); c.restore(); }
      [-1, 1].forEach(s => { c.save(); c.translate(s * 22, -8); c.rotate(s * (-.25 + fl)); for (let i = 0; i < 6; i++) { const L = 150 - i * 12; c.save(); c.rotate(s * (-.2 + i * .23)); c.fillStyle = lin(c, 0, 0, 0, -L, [[0, '#ffd23f'], [.6, col], [1, shade(col, .35)]]); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * 22, -L * .5, s * 4, -L); c.quadraticCurveTo(-s * 6, -L * .5, -s * 8, 0); c.closePath(); c.fill(); c.restore(); } c.restore(); });
      c.fillStyle = lin(c, 0, -40, 0, 70, [[0, '#ffe27a'], [1, col]]); c.beginPath(); c.ellipse(0, 16, 26, 48, 0, 0, TAU); c.fill();
      c.fillStyle = lin(c, 0, -62, 0, -14, [[0, '#fff2a8'], [1, col]]); c.beginPath(); c.arc(0, -34, 20, 0, TAU); c.fill();
      for (let i = -2; i <= 2; i++) { c.fillStyle = i % 2 ? '#ffd23f' : col; c.beginPath(); c.moveTo(i * 6 - 4, -48); c.quadraticCurveTo(i * 10, -76 + Math.abs(i) * 6 + Math.sin(t * 4 + i) * 4, i * 7 + 4, -48); c.closePath(); c.fill(); }
      c.fillStyle = '#ffb02e'; c.beginPath(); c.moveTo(-6, -30); c.lineTo(0, -12); c.lineTo(6, -30); c.closePath(); c.fill();
      [-1, 1].forEach(s => glowEye(c, s * 8 + o.look.x * 2, -38, 4, 3, '#ffffff'));
    },
    /* ===== v2.1 bosses ===== */
    wizard(c, o) {
      const { t, col } = o, bob = Math.sin(t * 2) * 4;
      c.strokeStyle = rgba(col, .4); c.lineWidth = 3; for (let i = 0; i < 2; i++) { c.beginPath(); c.ellipse(0, 70, 118 - i * 24, 26 - i * 5, 0, 0, TAU); c.stroke(); }
      c.fillStyle = lin(c, 0, -20, 0, 112, [[0, shade(col, .8)], [1, shade(col, .22)]]); c.beginPath(); c.moveTo(-34, -10); c.lineTo(34, -10); c.lineTo(80, 106 + bob); c.quadraticCurveTo(0, 124, -80, 106 - bob); c.closePath(); c.fill();
      [-1, 1].forEach(s => { const y = 28 + Math.sin(t * 2.4 + s) * 7; c.fillStyle = shade(col, .5); c.beginPath(); c.ellipse(s * 58, y, 16, 27, s * .5, 0, TAU); c.fill(); c.fillStyle = '#f1d3b0'; c.beginPath(); c.arc(s * 70, y + 24, 9, 0, TAU); c.fill(); });
      c.fillStyle = '#e9eef5'; c.beginPath(); c.moveTo(-20, -30); c.quadraticCurveTo(0, 90, 20, -30); c.closePath(); c.fill();
      c.fillStyle = '#f1d3b0'; c.beginPath(); c.ellipse(0, -38, 22, 19, 0, 0, TAU); c.fill();
      [-1, 1].forEach(s => glowEye(c, s * 9 + o.look.x * 3, -42, 4, 3, col));
      c.fillStyle = lin(c, 0, -146, 0, -52, [[0, shade(col, .95)], [1, shade(col, .3)]]); c.beginPath(); c.moveTo(-46, -52); c.quadraticCurveTo(-20, -62, -8, -110); c.quadraticCurveTo(14, -150, 26, -128); c.quadraticCurveTo(10, -100, 46, -52); c.closePath(); c.fill();
      c.fillStyle = shade(col, .35); c.beginPath(); c.ellipse(0, -52, 58, 10, 0, 0, TAU); c.fill();
      c.strokeStyle = '#7a5a3a'; c.lineWidth = 7; c.beginPath(); c.moveTo(98, 112); c.lineTo(98, -30); c.stroke();
      const oy = -46 + Math.sin(t * 3) * 4, or = 15 + o.charge * 9; c.fillStyle = rad(c, 98, oy, 1, or * 1.9, [[0, '#fff'], [.4, col], [1, rgba(col, 0)]]); c.beginPath(); c.arc(98, oy, or * 1.9, 0, TAU); c.fill();
      for (let i = 0; i < 5; i++) { const a = t * .8 + i * 1.256; c.fillStyle = rgba(col, .85); c.font = 'bold 18px serif'; c.fillText('✦', Math.cos(a) * 112 - 7, -10 + Math.sin(a) * 42); }
    },
    serpent(c, o) {
      const { t, col } = o, seg = i => ({ x: Math.sin(t * 1.6 + i * .55) * (26 + i * 2.6), y: -70 + i * 12, r: Math.max(9, 30 - i * 1.4) });
      for (let i = 15; i >= 1; i--) { const p = seg(i); c.fillStyle = lin(c, p.x - p.r, p.y, p.x + p.r, p.y, [[0, shade(col, .3)], [.5, shade(col, i % 2 ? .95 : .72)], [1, shade(col, .3)]]); c.beginPath(); c.arc(p.x, p.y, p.r, 0, TAU); c.fill(); }
      const h = seg(0), hx = h.x, hy = h.y - 6;
      for (let k = -1; k <= 1; k++) { c.fillStyle = shade(col, .5); c.beginPath(); c.moveTo(hx + k * 14 - 7, hy - 24); c.lineTo(hx + k * 18, hy - 54 + Math.abs(k) * 10); c.lineTo(hx + k * 14 + 7, hy - 24); c.fill(); }
      c.fillStyle = lin(c, hx, hy - 36, hx, hy + 40, [[0, shade(col, 1)], [1, shade(col, .35)]]); c.beginPath(); c.ellipse(hx, hy, 40, 36, 0, 0, TAU); c.fill();
      c.fillStyle = shade(col, .25); c.beginPath(); c.ellipse(hx, hy + 26, 28, 13, 0, 0, TAU); c.fill();
      c.fillStyle = '#fff'; [-1, 1].forEach(s => { c.beginPath(); c.moveTo(hx + s * 16 - 4, hy + 22); c.lineTo(hx + s * 16, hy + 40 + o.charge * 8); c.lineTo(hx + s * 16 + 4, hy + 22); c.fill(); });
      [-1, 1].forEach(s => glowEye(c, hx + s * 17 + o.look.x * 3, hy - 6, 6, 4, '#ffe14d'));
      c.strokeStyle = '#ff3b5c'; c.lineWidth = 3; c.beginPath(); c.moveTo(hx, hy + 30); c.lineTo(hx + Math.sin(t * 14) * 5, hy + 54); c.lineTo(hx - 7 + Math.sin(t * 14) * 5, hy + 62); c.moveTo(hx + Math.sin(t * 14) * 5, hy + 54); c.lineTo(hx + 8 + Math.sin(t * 14) * 5, hy + 62); c.stroke();
    },
    crystal(c, o) {
      const { t, col } = o, P = [[0, -126], [62, -52], [74, 26], [0, 112], [-74, 26], [-62, -52]];
      for (let i = 0; i < 6; i++) { const a = t * .9 + i * 1.047, x = Math.cos(a) * 118, y = Math.sin(a) * 40 + 10; c.fillStyle = shade(col, .9); c.beginPath(); c.moveTo(x, y - 13); c.lineTo(x + 7, y); c.lineTo(x, y + 13); c.lineTo(x - 7, y); c.closePath(); c.fill(); }
      const fac = (pts, k) => { c.fillStyle = shade(col, k); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; c.stroke(); };
      const C = [0, 0]; for (let i = 0; i < 6; i++) fac([P[i], P[(i + 1) % 6], C], [1.05, .8, .55, .35, .6, .95][i]);
      const p = .6 + Math.sin(t * 3) * .25 + o.charge * .4; c.fillStyle = rad(c, 0, -4, 2, 48 * p + 16, [[0, '#fff'], [.4, shade(col, 1.2)], [1, rgba(col, 0)]]); c.beginPath(); c.arc(0, -4, 48 * p + 16, 0, TAU); c.fill();
      c.fillStyle = '#10081c'; c.beginPath(); c.ellipse(o.look.x * 8, -4, 8, 22, 0, 0, TAU); c.fill();
    },
    spider(c, o) {
      const { t, col } = o;
      [-1, 1].forEach(s => { for (let k = 0; k < 4; k++) { const w = Math.sin(t * 3 + k * 1.3 + s) * 9, bx = s * 22, by = -12 + k * 15, mx = s * (74 + k * 7), my = -62 + k * 30 + w, tx = s * (122 + k * 3), ty = 18 + k * 30 - w; c.strokeStyle = shade(col, .45); c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(bx, by); c.lineTo(mx, my); c.lineTo(tx, ty); c.stroke(); c.strokeStyle = shade(col, .9); c.lineWidth = 3; c.beginPath(); c.moveTo(bx, by); c.lineTo(mx, my); c.lineTo(tx, ty); c.stroke(); } });
      c.fillStyle = lin(c, 0, -10, 0, 100, [[0, shade(col, .7)], [1, shade(col, .2)]]); c.beginPath(); c.ellipse(0, 52, 56, 54, 0, 0, TAU); c.fill();
      c.strokeStyle = rgba(col, .9); c.lineWidth = 2; c.beginPath(); c.moveTo(0, 8); c.lineTo(0, 100); c.moveTo(-34, 34); c.lineTo(-10, 34); c.lineTo(-10, 60); c.moveTo(34, 34); c.lineTo(10, 34); c.lineTo(10, 60); c.stroke();
      [[0, 30], [-30, 34], [30, 34], [0, 78]].forEach(([x, y], i) => { c.fillStyle = Math.sin(t * 4 + i) > -.2 ? col : shade(col, .4); c.beginPath(); c.arc(x, y, 4, 0, TAU); c.fill(); });
      c.fillStyle = lin(c, 0, -60, 0, 14, [[0, shade(col, 1)], [1, shade(col, .3)]]); c.beginPath(); c.ellipse(0, -22, 36, 32, 0, 0, TAU); c.fill();
      [[-14, -32], [14, -32], [-22, -22], [22, -22], [-8, -38], [8, -38]].forEach(([x, y], i) => glowEye(c, x + o.look.x * 2, y, i < 2 ? 5 : 3, i < 2 ? 5 : 3, '#ff3b5c'));
      c.fillStyle = '#fff'; [-1, 1].forEach(s => { c.beginPath(); c.moveTo(s * 10 - 3, -2); c.lineTo(s * 10, 14 + o.charge * 8); c.lineTo(s * 10 + 3, -2); c.fill(); });
    },
    bat(c, o) {
      const { t, col } = o, fl = Math.sin(t * 3.2) * .38;
      [-1, 1].forEach(s => { c.save(); c.translate(s * 22, -14); c.rotate(s * (-.25 + fl)); c.fillStyle = lin(c, 0, 0, s * 130, 0, [[0, shade(col, .55)], [1, shade(col, .2)]]); c.beginPath(); c.moveTo(0, 0); c.lineTo(s * 70, -78); c.lineTo(s * 128, -34); c.quadraticCurveTo(s * 108, -22, s * 118, 8); c.quadraticCurveTo(s * 88, -4, s * 86, 36); c.quadraticCurveTo(s * 60, 12, s * 44, 52); c.quadraticCurveTo(s * 24, 24, 0, 40); c.closePath(); c.fill(); c.strokeStyle = shade(col, .9); c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(s * 70, -78); c.moveTo(0, 0); c.lineTo(s * 118, 8); c.moveTo(0, 0); c.lineTo(s * 86, 36); c.stroke(); c.restore(); });
      c.fillStyle = lin(c, 0, -30, 0, 80, [[0, shade(col, .8)], [1, shade(col, .25)]]); c.beginPath(); c.ellipse(0, 24, 34, 52, 0, 0, TAU); c.fill();
      c.fillStyle = shade(col, .95); c.beginPath(); c.arc(0, -42, 28, 0, TAU); c.fill();
      [-1, 1].forEach(s => { c.fillStyle = shade(col, .6); c.beginPath(); c.moveTo(s * 12, -62); c.lineTo(s * 30, -102); c.lineTo(s * 30, -50); c.closePath(); c.fill(); glowEye(c, s * 11 + o.look.x * 2, -44, 5, 4, '#ff3b5c'); });
      c.fillStyle = '#fff'; [-1, 1].forEach(s => { c.beginPath(); c.moveTo(s * 8 - 3, -30); c.lineTo(s * 8, -16 + o.charge * 8); c.lineTo(s * 8 + 3, -30); c.fill(); });
    },
    /* floating eyeball with tentacles */
    eye(c, o) {
      const { t, col } = o, lk = o.look || { x: 0, y: 1 };
      for (let i = 0; i < 7; i++) {
        const a = (i / 6 - .5) * 2.3; c.beginPath(); c.moveTo(Math.sin(a) * 38, 40);
        for (let k = 1; k <= 9; k++) c.lineTo(Math.sin(a) * (38 + k * 9) + Math.sin(t * 2.4 + i * 1.3 + k * .55) * (4 + k * 1.6), 40 + k * 13);
        c.lineWidth = 12 - (i % 2) * 3; c.lineCap = 'round'; c.strokeStyle = shade(col, .5); c.stroke(); c.lineWidth = 4; c.strokeStyle = shade(col, .9); c.stroke();
      }
      for (let i = -2; i <= 2; i++) { c.fillStyle = shade(col, .45); c.beginPath(); c.moveTo(i * 26 - 8, -62 + Math.abs(i) * 8); c.lineTo(i * 26, -92 + Math.abs(i) * 14); c.lineTo(i * 26 + 8, -62 + Math.abs(i) * 8); c.fill(); }
      c.fillStyle = rad(c, -22, -30, 8, 90, [[0, shade(col, 1.4)], [.6, shade(col, .8)], [1, shade(col, .4)]]); c.beginPath(); c.arc(0, 0, 78, 0, TAU); c.fill();
      c.fillStyle = rad(c, 0, -8, 6, 60, [[0, '#fffaf0'], [1, '#e2d6c6']]); c.beginPath(); c.ellipse(0, 0, 58, 50, 0, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(200,40,40,.35)'; c.lineWidth = 1.5; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .3; c.beginPath(); c.moveTo(Math.cos(a) * 56, Math.sin(a) * 48); c.lineTo(Math.cos(a) * 34, Math.sin(a) * 28); c.stroke(); }
      const ix = clamp(lk.x) * 16, iy = clamp(lk.y) * 12 + 4;
      c.fillStyle = rad(c, ix, iy, 2, 28, [[0, '#fff'], [.18, shade(col, 1.5)], [.75, shade(col, .7)], [1, '#111']]); c.beginPath(); c.arc(ix, iy, 27 + o.charge * 4, 0, TAU); c.fill();
      c.fillStyle = '#05060a'; c.beginPath(); c.ellipse(ix, iy, 8 - o.charge * 3, 17 + o.rage * 4, 0, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(ix - 9, iy - 10, 4.5, 0, TAU); c.fill();
      const bl = Math.pow(Math.max(0, Math.sin(t * .9)), 40) * 52 + o.dead * 30; if (bl > 1) { c.fillStyle = shade(col, .6); c.beginPath(); c.ellipse(0, -52 + bl / 2, 62, bl / 2 + 2, 0, 0, TAU); c.fill(); }
    },
    /* tentacled kraken */
    kraken(c, o) {
      const { t, col } = o;
      for (let i = 0; i < 8; i++) {
        const a = (i / 7 - .5) * 2.8, bx = Math.sin(a) * 34; c.beginPath(); c.moveTo(bx, 28); const pts = [];
        for (let k = 1; k <= 10; k++) { const x = bx + Math.sin(a) * k * 11 + Math.sin(t * 2 + i * .9 + k * .5) * (5 + k * 1.8), y = 28 + k * 14 - Math.abs(Math.sin(a)) * k * 3; c.lineTo(x, y); pts.push([x, y, k]); }
        c.lineWidth = 15; c.lineCap = 'round'; c.strokeStyle = shade(col, .55); c.stroke(); c.lineWidth = 6; c.strokeStyle = shade(col, .95); c.stroke();
        c.fillStyle = 'rgba(255,230,230,.75)'; pts.forEach(([x, y, k]) => { if (k % 2 === 0) { c.beginPath(); c.arc(x, y + 3, 3.2 - k * .15, 0, TAU); c.fill(); } });
      }
      c.fillStyle = rad(c, -20, -50, 10, 110, [[0, shade(col, 1.45)], [.55, shade(col, .85)], [1, shade(col, .4)]]); c.beginPath(); c.ellipse(0, -12, 72, 78, 0, 0, TAU); c.fill();
      c.fillStyle = shade(col, .55); [[-34, -52, 10], [24, -60, 8], [40, -36, 7], [-12, -76, 6], [-48, -24, 6]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); });
      [-1, 1].forEach(s => { const ex = s * 28, ey = -2; c.fillStyle = '#fff4c8'; c.beginPath(); c.ellipse(ex, ey, 19, 15, 0, 0, TAU); c.fill(); c.fillStyle = '#121212'; c.beginPath(); c.ellipse(ex + (o.look ? clamp(o.look.x) * 5 : 0), ey + 2, 6, 12, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(ex - 20, ey - 17, 40, 8 - o.charge * 3); });
      c.strokeStyle = '#201015'; c.lineWidth = 5; c.beginPath(); c.arc(0, 34, 18 + o.charge * 6, .15 * Math.PI, .85 * Math.PI); c.stroke();
    },
    /* rune golem */
    golem(c, o) {
      const { t, col } = o, fl = Math.sin(t * 2) * 6;
      c.fillStyle = rgba(col, .35); c.beginPath(); c.moveTo(-28, 70); c.lineTo(0, 120 + Math.sin(t * 9) * 10); c.lineTo(28, 70); c.fill();
      [-1, 1].forEach(s => {
        const x = s * 98, y = 8 + (s > 0 ? -fl : fl); c.fillStyle = lin(c, x - 24, y - 24, x + 24, y + 24, [[0, shade(col, .95)], [1, shade(col, .35)]]); rrect(c, x - 24, y - 26, 48, 52, 12); c.fill();
        c.fillStyle = rgba('#000000', .25); c.fillRect(x - 24, y + 2, 48, 3); c.fillStyle = col; c.fillRect(x - 6, y - 10, 12, 4);
        c.strokeStyle = shade(col, .5); c.lineWidth = 8; c.beginPath(); c.moveTo(s * 62, -26); c.lineTo(x - s * 18, y - 20); c.stroke();
      });
      c.fillStyle = lin(c, -58, -50, 58, 80, [[0, shade(col, .85)], [.5, shade(col, .5)], [1, shade(col, .28)]]); rrect(c, -58, -54, 116, 132, 18); c.fill();
      c.strokeStyle = rgba(col, .9); c.lineWidth = 2; c.beginPath(); c.moveTo(-40, -30); c.lineTo(-18, -8); c.lineTo(-30, 18); c.moveTo(38, -34); c.lineTo(20, -6); c.lineTo(34, 24); c.stroke();
      const pulse = .6 + Math.sin(t * 4) * .25 + o.charge * .6; c.fillStyle = rad(c, 0, 18, 2, 46, [[0, '#fff'], [.3, col], [1, rgba(col, 0)]]); c.globalAlpha = Math.min(1, pulse); c.beginPath(); c.arc(0, 18, 46, 0, TAU); c.fill(); c.globalAlpha = 1;
      c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 4); c.lineTo(-11, 26); c.lineTo(11, 26); c.closePath(); c.stroke();
      c.fillStyle = lin(c, -32, -102, 32, -58, [[0, shade(col, .8)], [1, shade(col, .35)]]); rrect(c, -32, -100, 64, 50, 12); c.fill();
      glowEye(c, -12, -78, 6, 4, col); glowEye(c, 12, -78, 6, 4, col); c.fillStyle = rgba('#000', .5); c.fillRect(-26, -70, 52, 4);
      c.fillStyle = shade(col, .4); c.beginPath(); c.moveTo(-26, -100); c.lineTo(-18, -122); c.lineTo(-8, -100); c.moveTo(8, -100); c.lineTo(18, -122); c.lineTo(26, -100); c.fill();
    },
    /* winged drake */
    drake(c, o) {
      const { t, col } = o, flap = Math.sin(t * 3.2);
      [-1, 1].forEach(s => {
        c.save(); c.scale(s, 1); c.translate(26, -18); c.rotate(-.35 - flap * .28);
        c.fillStyle = lin(c, 0, 0, 150, -40, [[0, shade(col, .75)], [1, rgba(col, .25)]]); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(70, -110, 168, -70); c.quadraticCurveTo(136, -38, 150, 4); c.quadraticCurveTo(108, -14, 112, 46); c.quadraticCurveTo(70, 8, 64, 62); c.quadraticCurveTo(34, 24, 0, 34); c.closePath(); c.fill();
        c.strokeStyle = shade(col, .45); c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(70, -110, 168, -70); c.moveTo(0, 0); c.lineTo(150, 4); c.moveTo(0, 0); c.lineTo(112, 46); c.stroke(); c.restore();
      });
      c.fillStyle = lin(c, 0, -20, 0, 100, [[0, shade(col, 1)], [1, shade(col, .35)]]); c.beginPath(); c.ellipse(0, 30, 40, 66, 0, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,230,170,.75)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(0, 4 + i * 14, 24 - i * 1.5, 5, 0, 0, TAU); c.fill(); }
      c.fillStyle = shade(col, .4); for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-6, -18 + i * 20); c.lineTo(0, -34 + i * 20); c.lineTo(6, -18 + i * 20); c.fill(); }
      const jaw = o.charge * 18 + o.hit * 8;
      c.fillStyle = shade(col, .85); c.beginPath(); c.moveTo(-34, -34); c.quadraticCurveTo(0, -112, 34, -34); c.quadraticCurveTo(14, -12, 0, -14 + jaw * .1); c.quadraticCurveTo(-14, -12, -34, -34); c.fill();
      c.fillStyle = shade(col, .55); c.beginPath(); c.moveTo(-20, -34); c.lineTo(0, -8 + jaw); c.lineTo(20, -34); c.closePath(); c.fill();
      c.fillStyle = '#fff'; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 7 - 3, -30); c.lineTo(i * 7, -22 + jaw * .4); c.lineTo(i * 7 + 3, -30); c.fill(); }
      c.fillStyle = shade(col, .35); [-1, 1].forEach(s => { c.beginPath(); c.moveTo(s * 18, -78); c.quadraticCurveTo(s * 50, -112, s * 40, -140); c.quadraticCurveTo(s * 34, -108, s * 8, -86); c.fill(); });
      glowEye(c, -13, -62, 5, 3, '#ffd23a'); glowEye(c, 13, -62, 5, 3, '#ffd23a');
      if (o.charge > .55) { c.fillStyle = rad(c, 0, 0, 2, 40, [[0, '#fff'], [.4, '#ffb347'], [1, 'rgba(255,90,20,0)']]); c.beginPath(); c.arc(0, -10 + jaw, 12 + o.charge * 26, 0, TAU); c.fill(); }
    },
    /* hovering mech */
    robot(c, o) {
      const { t, col } = o;
      c.fillStyle = rad(c, 0, 100, 2, 50, [[0, '#fff'], [.3, '#7ad7ff'], [1, 'rgba(60,160,255,0)']]); c.beginPath(); c.ellipse(0, 96, 34 + Math.sin(t * 20) * 3, 54 + Math.sin(t * 17) * 6, 0, 0, TAU); c.fill();
      [-1, 1].forEach(s => {
        const x = s * 92, y = 22 + Math.sin(t * 2 + s) * 6; c.fillStyle = lin(c, x - 26, y - 30, x + 26, y + 30, [[0, shade(col, .9)], [1, shade(col, .3)]]); rrect(c, x - 26, y - 30, 52, 60, 14); c.fill();
        c.fillStyle = '#10161c'; rrect(c, x - 10, y + 6, 20, 54, 6); c.fill(); c.fillStyle = col; c.fillRect(x - 5, y + 54, 10, 8 + o.charge * 14);
        c.strokeStyle = shade(col, .4); c.lineWidth = 9; c.beginPath(); c.moveTo(s * 54, -10); c.lineTo(x - s * 16, y - 18); c.stroke();
      });
      c.fillStyle = lin(c, -60, -30, 60, 84, [[0, shade(col, .9)], [1, shade(col, .3)]]); c.beginPath(); c.moveTo(-62, -30); c.lineTo(62, -30); c.lineTo(42, 84); c.lineTo(-42, 84); c.closePath(); c.fill();
      c.fillStyle = '#0b1218'; rrect(c, -30, 6, 60, 40, 8); c.fill(); c.fillStyle = col; for (let i = 0; i < 4; i++) c.fillRect(-22 + i * 12, 14 + (Math.sin(t * 3 + i) > 0 ? 0 : 8), 8, 22);
      c.fillStyle = lin(c, -42, -102, 42, -34, [[0, shade(col, 1)], [1, shade(col, .4)]]); rrect(c, -42, -98, 84, 66, 18); c.fill();
      c.fillStyle = '#060a10'; rrect(c, -34, -80, 68, 26, 12); c.fill();
      const sx = Math.sin(t * 2.2) * 24; c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 14; rrect(c, sx - 10, -76, 20, 18, 8); c.fill(); c.shadowBlur = 0;
      c.strokeStyle = shade(col, .6); c.lineWidth = 4; c.beginPath(); c.moveTo(22, -98); c.lineTo(34, -126); c.stroke(); c.fillStyle = Math.sin(t * 6) > 0 ? '#ff5a5a' : '#661111'; c.beginPath(); c.arc(34, -128, 6, 0, TAU); c.fill();
    },
    /* cloaked phantom */
    ghost(c, o) {
      const { t, col } = o;
      c.fillStyle = lin(c, 0, -100, 0, 110, [[0, rgba(shade(col, 1.2).replace('rgb', 'rgb'), 1)], [1, rgba('#000000', 0)]]);
      c.fillStyle = lin(c, 0, -100, 0, 120, [[0, shade(col, 1.1)], [.7, shade(col, .55)], [1, rgba(col, 0)]]);
      c.beginPath(); c.moveTo(-70, 40); c.bezierCurveTo(-84, -70, -40, -108, 0, -108); c.bezierCurveTo(40, -108, 84, -70, 70, 40);
      for (let i = 6; i >= 0; i--) { const x = -70 + i * (140 / 6), y = 96 + Math.sin(t * 3 + i * 1.2) * 12 + (i % 2) * 20; c.lineTo(x, y); }
      c.closePath(); c.fill();
      c.fillStyle = rad(c, 0, -52, 4, 52, [[0, '#02050a'], [1, '#0a1620']]); c.beginPath(); c.ellipse(0, -48, 40, 46, 0, 0, TAU); c.fill();
      glowEye(c, -16, -52, 7, 11, '#aef'); glowEye(c, 16, -52, 7, 11, '#aef');
      c.fillStyle = '#02050a'; c.beginPath(); c.ellipse(0, -22, 8, 10 + o.charge * 12, 0, 0, TAU); c.fill();
      [-1, 1].forEach(s => { const x = s * 96, y = 18 + Math.sin(t * 2.6 + s) * 12; c.fillStyle = rgba(col, .9); c.beginPath(); c.ellipse(x, y, 20, 15, s * .5, 0, TAU); c.fill(); for (let f = 0; f < 4; f++) { c.fillRect(x + s * 10 - 2 + f * s * 4, y + 8, 4, 16 + f % 2 * 4); } });
      c.fillStyle = rgba('#ffffff', .7); for (let i = 0; i < 6; i++) { const a = t * .9 + i * 1.05, r = 100 + Math.sin(t * 2 + i) * 14; c.beginPath(); c.arc(Math.cos(a) * r, Math.sin(a) * r * .62 + 10, 3, 0, TAU); c.fill(); }
    },
    /* lich skull */
    skull(c, o) {
      const { t, col } = o;
      for (let k = 0; k < 2; k++) { c.save(); c.rotate(t * (k ? -.5 : .4)); c.scale(1, .34 + k * .1); c.strokeStyle = rgba(col, .55); c.lineWidth = 3; c.setLineDash([12, 9]); c.beginPath(); c.arc(0, 0, 112 + k * 22, 0, TAU); c.stroke(); c.restore(); }
      c.setLineDash([]);
      const jaw = o.charge * 14 + o.hit * 8 + o.dead * 20;
      c.fillStyle = lin(c, 0, 20, 0, 80, [[0, '#d8d2c0'], [1, '#8d8774']]); rrect(c, -34, 36 + jaw, 68, 36, 10); c.fill();
      c.fillStyle = '#2a251c'; for (let i = -3; i <= 3; i++) c.fillRect(i * 9 - 1, 38 + jaw, 2, 30);
      c.fillStyle = rad(c, -14, -34, 6, 78, [[0, '#fbf6e6'], [.7, '#d2cbb4'], [1, '#8a8470']]); c.beginPath(); c.arc(0, -10, 66, 0, TAU); c.fill(); rrect(c, -40, 10, 80, 38, 12); c.fill();
      [-1, 1].forEach(s => { c.fillStyle = '#07080c'; c.beginPath(); c.ellipse(s * 26, -8, 20, 24, s * .2, 0, TAU); c.fill(); glowEye(c, s * 26, -6, 7 + o.charge * 3, 9 + o.charge * 3, col); });
      c.fillStyle = '#0a0a10'; c.beginPath(); c.moveTo(0, 14); c.lineTo(-8, 32); c.lineTo(8, 32); c.fill();
      c.fillStyle = '#e8d9ff'; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 9 - 4, 36 + jaw * .1); c.lineTo(i * 9, 46 + jaw * .1); c.lineTo(i * 9 + 4, 36 + jaw * .1); c.fill(); }
      c.fillStyle = shade(col, .75); for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 26 - 10, -62 + Math.abs(i) * 8); c.lineTo(i * 26, -112 + Math.abs(i) * 18 + Math.sin(t * 3 + i) * 3); c.lineTo(i * 26 + 10, -62 + Math.abs(i) * 8); c.fill(); }
    },
    /* hive queen */
    hive(c, o) {
      const { t, col } = o, w = Math.sin(t * 34) * .22;
      [-1, 1].forEach(s => [0, 1].forEach(k => { c.save(); c.scale(s, 1); c.translate(18, -22 + k * 18); c.rotate(-.5 + k * .7 + w * (k ? -1 : 1)); c.fillStyle = 'rgba(180,235,255,.38)'; c.strokeStyle = 'rgba(210,245,255,.8)'; c.lineWidth = 2; c.beginPath(); c.ellipse(70, 0, 76 - k * 18, 30 - k * 6, 0, 0, TAU); c.fill(); c.stroke(); c.restore(); }));
      c.fillStyle = lin(c, 0, 20, 0, 150, [[0, col], [1, shade(col, .5)]]); c.beginPath(); c.ellipse(0, 78, 42, 66, 0, 0, TAU); c.fill();
      c.fillStyle = '#17120a'; for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(0, 52 + i * 24, 42 - i * 3, 8, 0, 0, Math.PI); c.fill(); }
      c.fillStyle = '#17120a'; c.beginPath(); c.moveTo(-9, 134); c.lineTo(0, 168 + o.charge * 16); c.lineTo(9, 134); c.fill();
      c.fillStyle = lin(c, 0, -40, 0, 50, [[0, shade(col, 1.2)], [1, shade(col, .55)]]); c.beginPath(); c.ellipse(0, 10, 44, 48, 0, 0, TAU); c.fill();
      c.fillStyle = '#2a2010'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(Math.cos(i) * 30, 8 + Math.sin(i) * 32, 4, 0, TAU); c.fill(); }
      c.fillStyle = shade(col, .8); c.beginPath(); c.arc(0, -48, 36, 0, TAU); c.fill();
      [-1, 1].forEach(s => { c.fillStyle = '#d63b2a'; c.beginPath(); c.ellipse(s * 20, -52, 14, 18, s * .3, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(s * 20 + (k % 2 - .5) * 9, -58 + (k >> 1) * 12, 3, 0, TAU); c.fill(); } c.strokeStyle = '#17120a'; c.lineWidth = 4; c.beginPath(); c.moveTo(s * 10, -78); c.quadraticCurveTo(s * 34, -110, s * 56, -100 + Math.sin(t * 3) * 6); c.stroke(); c.beginPath(); c.moveTo(s * 8, -20); c.lineTo(s * 24 + s * o.charge * 8, -6); c.stroke(); });
      glowEye(c, 0, -62, 5, 4, '#ffe38a');
    }
  };

  /* finishing pass: every boss is rendered off-screen, then lit (sheen, core glow, scanlines, rim light) and composited with an aura and drifting sparks */
  const OFF = document.createElement('canvas'), OX = OFF.getContext('2d'), RIM = document.createElement('canvas'), RX = RIM.getContext('2d'); let offN = 0;
  function draw(c, type, o) {
    const fn = T[type] || T.eye; o = { look: { x: 0, y: 1 }, hit: 0, rage: 0, charge: 0, dead: 0, s: 1, t: 0, col: '#4fd1c5', ...o };
    c.save(); c.translate(o.x, o.y); const sc = o.s * (1 + Math.sin(o.t * 1.6) * .015 + o.charge * .05); c.scale(sc, sc);
    if (o.dead) { c.globalAlpha = Math.max(0, 1 - o.dead * .9); c.rotate(Math.sin(o.t * 40) * .05 * o.dead); }
    c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 0, 12, 20, 178, [[0, rgba(o.rage > .3 ? '#ff3030' : o.col, .24 + Math.sin(o.t * 1.4) * .05)], [1, rgba(o.col, 0)]]); c.beginPath(); c.arc(0, 12, 178, 0, TAU); c.fill(); c.globalCompositeOperation = 'source-over';
    let k = 1; try { const m = c.getTransform(); k = Math.hypot(m.a, m.b); } catch (e) {} k = Math.max(.5, Math.min(2, Math.ceil(k * 2) / 2)); const N = Math.round(400 * k);
    if (offN !== N) { OFF.width = OFF.height = RIM.width = RIM.height = N; offN = N; }
    OX.setTransform(1, 0, 0, 1, 0, 0); OX.globalCompositeOperation = 'source-over'; OX.clearRect(0, 0, N, N); OX.setTransform(k, 0, 0, k, N / 2, N / 2);
    fn(OX, o);
    OX.save(); OX.globalCompositeOperation = 'source-atop';
    const lg = OX.createLinearGradient(-110, -150, 120, 130); lg.addColorStop(0, 'rgba(255,255,255,.28)'); lg.addColorStop(.45, 'rgba(255,255,255,0)'); lg.addColorStop(1, 'rgba(0,6,24,.45)'); OX.fillStyle = lg; OX.fillRect(-200, -200, 400, 400);
    OX.fillStyle = rad(OX, 0, -8, 0, 140, [[0, rgba(o.col, .22 + Math.sin(o.t * 2.2) * .06 + o.charge * .25)], [1, rgba(o.col, 0)]]); OX.fillRect(-200, -200, 400, 400);
    OX.fillStyle = 'rgba(255,255,255,.045)'; for (let y = -200 + ((o.t * 16) % 7); y < 200; y += 7) OX.fillRect(-200, y, 400, 1.6);
    OX.restore();
    RX.setTransform(1, 0, 0, 1, 0, 0); RX.globalCompositeOperation = 'source-over'; RX.clearRect(0, 0, N, N); RX.drawImage(OFF, 0, 0);
    RX.globalCompositeOperation = 'destination-out'; RX.drawImage(OFF, 2.4 * k, 3.2 * k); RX.globalCompositeOperation = 'source-in'; RX.fillStyle = 'rgba(255,255,255,.6)'; RX.fillRect(0, 0, N, N);
    OX.setTransform(1, 0, 0, 1, 0, 0); OX.globalCompositeOperation = 'source-over'; OX.drawImage(RIM, 0, 0);
    c.shadowColor = o.rage > .3 ? '#ff3030' : o.col; c.shadowBlur = 26 + o.rage * 26 + o.charge * 36;
    c.drawImage(OFF, -200, -200, 400, 400); c.shadowBlur = 0;
    c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 10; i++) { const a = o.t * .7 + i * .628, r = 118 + Math.sin(o.t * .9 + i * 1.7) * 26, x = Math.cos(a) * r * 1.12, y = Math.sin(a) * r * .6 - 6, s = 2.2 + Math.sin(i + o.t * 3) * 1.1; c.fillStyle = rad(c, x, y, 0, s * 4, [[0, rgba(o.col, .85)], [1, rgba(o.col, 0)]]); c.beginPath(); c.arc(x, y, s * 4, 0, TAU); c.fill(); }
    for (let j = 0; j < 8; j++) { const ph = (o.t * .35 + j / 8) % 1, x = ((j * 47) % 100 - 50) * 2.2 + Math.sin(o.t * 2 + j) * 10, y = 115 - ph * 235; c.fillStyle = rgba(o.col, Math.sin(ph * Math.PI) * .6); c.fillRect(x, y, 2.4, 2.4); }
    c.globalCompositeOperation = 'source-over';
    if (o.rage > .01) { c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 0, 0, 10, 150, [[0, `rgba(255,40,40,${.16 * o.rage})`], [1, 'rgba(255,40,40,0)']]); c.beginPath(); c.arc(0, 0, 150, 0, TAU); c.fill(); c.globalCompositeOperation = 'source-over'; }
    if (o.hit > 0) { c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 0, 0, 4, 130, [[0, `rgba(255,255,255,${Math.min(1, o.hit * 1.6)})`], [1, 'rgba(255,255,255,0)']]); c.beginPath(); c.arc(0, 0, 130, 0, TAU); c.fill(); c.globalCompositeOperation = 'source-over'; }
    if (o.charge > .05) { c.strokeStyle = rgba('#ffffff', o.charge * .8); c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 150 - o.charge * 60, 0, TAU); c.stroke(); }
    c.restore();
  }
  /* small animated canvas for the co-op raid banner */
  function mount(canvas, boss) {
    const ctx = canvas.getContext('2d'); let on = true, hit = 0, charge = 0, shake = 0, atk = 0, last = performance.now(), clock = 0, dead = 0;
    const api = {
      hit() { hit = .5; shake = 8; }, atk() { atk = 1; }, kill() { dead = .001; }, stop() { on = false; },
      set(boss2) { boss = boss2; }
    };
    (function loop(now) {
      if (!on || !canvas.isConnected) return; requestAnimationFrame(loop);
      if (document.hidden) { last = now; return; }
      const dt = Math.min((now - last) / 1000, .05); last = now; clock += dt; hit = Math.max(0, hit - dt); shake = Math.max(0, shake - dt * 30);
      if (atk > 0) { atk -= dt * .8; charge = Math.sin(Math.min(1, (1 - atk)) * Math.PI); } else charge = 0;
      if (dead > 0) dead = Math.min(1, dead + dt * .6);
      const w = canvas.clientWidth || 300, h = canvas.clientHeight || 190, d = Math.min(devicePixelRatio || 1, 2);
      if (canvas.width !== w * d) { canvas.width = w * d; canvas.height = h * d; }
      ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h);
      const g = ctx.createRadialGradient(w / 2, h * .5, 10, w / 2, h * .5, w * .6); g.addColorStop(0, rgba(boss.col || '#4fd1c5', .22)); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      draw(ctx, boss.art || 'eye', { x: w / 2 + (shake ? (Math.random() - .5) * shake : 0), y: h * .52 + Math.sin(clock * 1.7) * 5, s: Math.min(h / 250, w / 330, 1.1), t: clock, col: boss.col || '#4fd1c5', hit, charge, dead, rage: boss.rage || 0, look: { x: Math.sin(clock * .8), y: .8 } });
    })(performance.now());
    return api;
  }
  return { draw, mount, TYPES: Object.keys(T), rgba, shade };
})();
