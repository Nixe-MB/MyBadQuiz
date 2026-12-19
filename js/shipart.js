/* MyBadQuiz v2.4 – ShipArt: one set of ship designs drawn both in the boss arena (canvas) and in the Shop (SVG).
   Coordinates: nose at y = -37, engines at y ~ +22. skin = { color, shape: 'delta' | 'dart' | 'twin', flame?: '#hex' } */
window.ShipArt = (() => {
  const hx = c => { const n = parseInt(String(c || '#4fd1c5').replace('#', '').padEnd(6, '0').slice(0, 6), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const rgb = a => `rgb(${a.map(v => Math.round(Math.max(0, Math.min(255, v)))).join(',')})`;
  const rgba = (c, a) => { const [r, g, b] = hx(c); return `rgba(${r},${g},${b},${a})`; };
  const mix = (a, b, t) => { const x = hx(a), y = hx(b); return rgb(x.map((v, i) => v + (y[i] - v) * t)); };
  const shade = (c, k) => rgb(hx(c).map(v => v * k));
  const DATA = {
    delta: { fl: [[-4.5, 22], [4.5, 22]], lamps: [[-26, 20], [26, 20]], cock: [0, -9, 3.6, 7.5], layers: [
      { r: 'wing', both: 1, p: [[-6, -7], [-28, 19], [-22, 22], [-11, 16], [-6, 13]] },
      { r: 'acc', both: 1, p: [[-13, 11], [-24, 19.5], [-21.5, 20.8], [-11.5, 15]] },
      { r: 'dark', both: 1, p: [[-7, 20], [-2.5, 20], [-2.5, 25], [-7, 25]] },
      { r: 'hull', p: [[0, -32], [5, -15], [8, 5], [7, 18], [3.5, 23], [-3.5, 23], [-7, 18], [-8, 5], [-5, -15]] },
      { r: 'hi', p: [[0, -29], [2.2, -12], [2.2, 17], [-2.2, 17], [-2.2, -12]] }] },
    dart: { fl: [[0, 23]], lamps: [[-19, 23], [19, 23]], cock: [0, -15, 2.8, 6.5], layers: [
      { r: 'wing', both: 1, p: [[-6, 3], [-20, 23], [-13, 24], [-6, 16]] },
      { r: 'wing', both: 1, p: [[-5, -13], [-14, -5], [-5, -4]] },
      { r: 'acc', both: 1, p: [[-6, 10], [-14, 21.5], [-12, 22], [-6, 15]] },
      { r: 'dark', p: [[-3, 21], [3, 21], [3, 26], [-3, 26]] },
      { r: 'hull', p: [[0, -37], [4, -19], [6, 4], [6, 19], [0, 24], [-6, 19], [-6, 4], [-4, -19]] },
      { r: 'hi', p: [[0, -31], [1.8, -8], [1.8, 17], [-1.8, 17], [-1.8, -8]] }] },
    twin: { fl: [[-18.5, 20], [18.5, 20], [0, 22]], lamps: [[-23.5, 18], [23.5, 18]], cock: [0, -7, 3.8, 8], layers: [
      { r: 'wing', both: 1, p: [[-23, -12], [-14, -12], [-13, 19], [-24, 19]] },
      { r: 'acc', both: 1, p: [[-23, -12], [-18.5, -23], [-14, -12]] },
      { r: 'dark', both: 1, p: [[-19.5, -31], [-17.5, -31], [-17.5, -22], [-19.5, -22]] },
      { r: 'dark', both: 1, p: [[-21, 19], [-16, 19], [-16, 24], [-21, 24]] },
      { r: 'wing', p: [[-22, 1], [22, 1], [22, 10], [-22, 10]] },
      { r: 'hull', p: [[0, -28], [7, -5], [8.5, 16], [3.5, 22], [-3.5, 22], [-8.5, 16], [-7, -5]] },
      { r: 'hi', p: [[0, -24], [2.2, -6], [2.2, 17], [-2.2, 17], [-2.2, -6]] }] }
  };
  const mir = p => p.map(([x, y]) => [-x, y]);
  const polys = L => L.flatMap(l => l.both ? [l, { ...l, p: mir(l.p) }] : [l]);
  const FL = skin => skin.flame ? { core: '#ffffff', mid: skin.flame, end: rgba(skin.flame, 0) } : { core: '#ffffff', mid: '#ffb347', end: 'rgba(255,80,20,0)' };
  /* ---------- canvas ---------- */
  function draw(c, skin, t = 0, o = {}) {
    const D = DATA[skin.shape] || DATA.delta, col = skin.color || '#4fd1c5', F = FL(skin), thrust = o.thrust == null ? 1 : o.thrust;
    c.save();
    D.lamps.forEach(([x, y]) => { const g = c.createLinearGradient(0, y, 0, y + 48); g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.strokeStyle = g; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(t * 5 + x) * 1.6, y + 48); c.stroke(); });
    D.fl.forEach(([x, y], i) => {
      const len = (13 + Math.sin(t * 40 + i * 2) * 3.5 + Math.random() * 6) * thrust, w = (skin.shape === 'dart' ? 3.6 : 4.2);
      const g = c.createLinearGradient(0, y, 0, y + len); g.addColorStop(0, F.core); g.addColorStop(.35, F.mid); g.addColorStop(1, F.end);
      c.fillStyle = g; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * .6, y + len * .6, x, y + len); c.quadraticCurveTo(x + w * .6, y + len * .6, x + w, y); c.closePath(); c.fill();
      c.globalCompositeOperation = 'lighter'; const gl = c.createRadialGradient(x, y + 2, 0, x, y + 2, 11); gl.addColorStop(0, skin.flame ? rgba(skin.flame, .5) : 'rgba(255,170,70,.5)'); gl.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = gl; c.beginPath(); c.arc(x, y + 2, 11, 0, 6.3); c.fill(); c.globalCompositeOperation = 'source-over';
    });
    c.shadowColor = col; c.shadowBlur = o.glow == null ? 20 : o.glow;
    polys(D.layers).forEach(l => {
      c.beginPath(); l.p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath();
      if (l.r === 'hull') { const g = c.createLinearGradient(-9, 0, 9, 0); g.addColorStop(0, mix(col, '#ffffff', .38)); g.addColorStop(.5, col); g.addColorStop(1, shade(col, .5)); c.fillStyle = g; }
      else if (l.r === 'wing') { const g = c.createLinearGradient(0, -8, 0, 24); g.addColorStop(0, shade(col, .85)); g.addColorStop(1, shade(col, .38)); c.fillStyle = g; }
      else if (l.r === 'acc') c.fillStyle = mix(col, '#ffffff', .6);
      else if (l.r === 'hi') { c.shadowBlur = 0; c.fillStyle = 'rgba(255,255,255,.26)'; }
      else c.fillStyle = shade(col, .22);
      c.fill(); if (l.r === 'hull' || l.r === 'wing') { c.shadowBlur = 0; c.strokeStyle = 'rgba(255,255,255,.38)'; c.lineWidth = .7; c.stroke(); c.shadowBlur = o.glow == null ? 20 : o.glow; }
    });
    c.shadowBlur = 0;
    const [cx, cy, rx, ry] = D.cock, gg = c.createRadialGradient(cx - rx * .3, cy - ry * .4, .5, cx, cy, ry);
    gg.addColorStop(0, '#f3fdff'); gg.addColorStop(.45, '#5fc8f2'); gg.addColorStop(1, '#0d3b66'); c.fillStyle = gg; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 6.3); c.fill(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = .8; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(cx - rx * .3, cy - ry * .35, rx * .28, ry * .3, -.3, 0, 6.3); c.fill();
    D.lamps.forEach(([x, y], i) => { const a = .45 + .55 * Math.max(0, Math.sin(t * 7 + i * 3)); c.fillStyle = i ? `rgba(93,255,122,${a})` : `rgba(255,77,77,${a})`; c.beginPath(); c.arc(x, y, 1.6, 0, 6.3); c.fill(); });
    c.restore();
  }
  /* ---------- svg (shop preview) ---------- */
  let n = 0;
  function svg(skin, size = 46) {
    const D = DATA[skin.shape] || DATA.delta, col = skin.color || '#4fd1c5', F = FL(skin), id = 'sa' + (n++), pts = p => p.map(p2 => p2.join(',')).join(' ');
    let defs = `<linearGradient id="${id}h" x1="-9" y1="0" x2="9" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${mix(col, '#ffffff', .38)}"/><stop offset=".5" stop-color="${col}"/><stop offset="1" stop-color="${shade(col, .5)}"/></linearGradient>
    <linearGradient id="${id}w" x1="0" y1="-8" x2="0" y2="24" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${shade(col, .85)}"/><stop offset="1" stop-color="${shade(col, .38)}"/></linearGradient>
    <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${F.core}"/><stop offset=".35" stop-color="${F.mid}"/><stop offset="1" stop-color="${F.mid}" stop-opacity="0"/></linearGradient>
    <radialGradient id="${id}g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f3fdff"/><stop offset=".45" stop-color="#5fc8f2"/><stop offset="1" stop-color="#0d3b66"/></radialGradient>`;
    let o = '';
    D.fl.forEach(([x, y]) => { o += `<path fill="url(#${id}f)" d="M${x - 4},${y} Q${x - 2.5},${y + 9} ${x},${y + 14} Q${x + 2.5},${y + 9} ${x + 4},${y}Z"><animate attributeName="d" dur=".35s" repeatCount="indefinite" values="M${x - 4},${y} Q${x - 2.5},${y + 9} ${x},${y + 13} Q${x + 2.5},${y + 9} ${x + 4},${y}Z;M${x - 4},${y} Q${x - 2.5},${y + 12} ${x},${y + 19} Q${x + 2.5},${y + 12} ${x + 4},${y}Z;M${x - 4},${y} Q${x - 2.5},${y + 10} ${x},${y + 15} Q${x + 2.5},${y + 10} ${x + 4},${y}Z;M${x - 4},${y} Q${x - 2.5},${y + 9} ${x},${y + 13} Q${x + 2.5},${y + 9} ${x + 4},${y}Z"/></path>`; });
    o += `<g style="filter:drop-shadow(0 0 4px ${col})">`;
    polys(D.layers).forEach(l => { const f = l.r === 'hull' ? `url(#${id}h)` : l.r === 'wing' ? `url(#${id}w)` : l.r === 'acc' ? mix(col, '#ffffff', .6) : l.r === 'hi' ? 'rgba(255,255,255,.26)' : shade(col, .22); o += `<polygon points="${pts(l.p)}" fill="${f}" ${l.r === 'hull' || l.r === 'wing' ? 'stroke="rgba(255,255,255,.4)" stroke-width=".7"' : ''}/>`; });
    o += '</g>';
    const [cx, cy, rx, ry] = D.cock; o += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${id}g)" stroke="rgba(255,255,255,.7)" stroke-width=".8"/><ellipse cx="${cx - rx * .3}" cy="${cy - ry * .35}" rx="${rx * .28}" ry="${ry * .3}" fill="rgba(255,255,255,.85)"/>`;
    D.lamps.forEach(([x, y], i) => { o += `<circle cx="${x}" cy="${y}" r="1.6" fill="${i ? '#5dff7a' : '#ff4d4d'}"><animate attributeName="opacity" values="1;.25;1" dur="${1.2 + i * .3}s" repeatCount="indefinite"/></circle>`; });
    return `<svg class="shipv" viewBox="-30 -40 60 74" width="${size}" height="${Math.round(size * 1.23)}" aria-hidden="true"><defs>${defs}</defs>${o}</svg>`;
  }
  return { draw, svg, rgba, mix, shade };
})();
