/* MyBadQuiz v2.1 – extra tabs: Games (True/False Blitz, Memory Match, Daily Spin), Quests, Shop, Tools (calculators) and Notes.
   Each tab registers itself in QB.views[name]; the nav buttons live in index.html. */
(() => {
const { $, esc, store, toast, app, FX, SUBJ, shuf, go } = QB;
const alive = el => el && document.body.contains(el);
const today = () => new Date().toDateString();
const bumpGame = () => { store.set('qb_gcount', store.get('qb_gcount', 0) + 1); QB.ev('game'); };
const hero = (h, p) => `<section class="hero"><h1>${h}</h1><p>${p}</p></section>`;

/* ===================== GAMES ===================== */
QB.views.games = function () {
  const best = store.get('qb_blitz', 0), mem = store.get('qb_membest', 0), ready = store.get('qb_spin', '') !== today();
  app.innerHTML = hero('Mini-games', 'Quick breaks that still make you remember things. Every game pays coins and XP.') + `<div class="grid gm">
  <div class="card" data-g="blitz" style="--c:#ffd166"><span class="ic">⚡</span><h3>True / False Blitz</h3><small>60 seconds. Is the shown answer right for the question? Combos give bonus points.</small><div class="mini-stat">Best: <b>${best}</b></div><span class="go">Play →</span></div>
  <div class="card" data-g="memory" style="--c:#7cf5c9"><span class="ic">🃏</span><h3>Memory Match</h3><small>Flip cards to match each question with its answer. Fewer moves, more coins.</small><div class="mini-stat">Best: <b>${mem ? mem + ' moves' : '–'}</b></div><span class="go">Play →</span></div>
  <div class="card" data-g="spin" style="--c:#ff7ad9"><span class="ic">🎰</span><h3>Daily Spin</h3><small>One free spin every day: coins, XP, a Streak Freeze or a Double XP boost.</small><div class="mini-stat">${ready ? '<b class="live">Ready now!</b>' : 'Come back tomorrow'}</div><span class="go">${ready ? 'Spin →' : 'View →'}</span></div></div>`;
  app.querySelectorAll('[data-g]').forEach(c => c.onclick = () => ({ blitz, memory, spin })[c.dataset.g]());
};
const reward = (coins, xp, msg) => { QB.addCoins(coins); QB.addXP(xp); toast(msg + ' +' + coins + ' 🪙 +' + xp + ' XP'); };
const back = '<button class="btn ghost" id="gback">← All games</button>';

function blitz() {
  const pool = shuf(QB.allQ().filter(q => q.o.length >= 2)); let i = 0, score = 0, streak = 0, end = Date.now() + 60000, cur = null, over = false;
  app.innerHTML = hero('⚡ True / False Blitz', 'Is the answer shown the correct one? Keys: <b>T</b> / <b>F</b> or ← / →.') + `<div class="panel bl"><div class="blh"><span>Score <b id="bs">0</b></span><span id="bc"></span><span>⏱ <b id="bt">60</b></span></div><div class="mini"><i id="bbar" style="width:100%"></i></div>
  <p class="blq" id="bq"></p><div class="bla" id="ba"></div><div class="acts" style="justify-content:center"><button class="btn bad" id="bf">✘ False</button><button class="btn" id="btn">✔ True</button></div></div><div class="acts" style="justify-content:flex-start">${back}</div>`;
  const root = $('#bq'); $('#gback').onclick = () => { over = true; QB.views.games(); };
  const draw = () => { const q = pool[i++ % pool.length], truth = Math.random() < .5, wr = q.o.map((_, k) => k).filter(k => k !== q.a); cur = { truth }; $('#bq').textContent = q.q; $('#ba').textContent = truth ? q.o[q.a] : q.o[wr[Math.random() * wr.length | 0]]; };
  const ans = v => { if (over) return; const ok = v === cur.truth, box = $('.bl'); if (ok) { streak++; score += 1 + (streak >= 5) + (streak >= 10); FX.sfx('beep'); } else { streak = 0; score = Math.max(0, score - 1); end -= 3000; FX.sfx('hurt'); } box.classList.remove('okf', 'badf'); void box.offsetWidth; box.classList.add(ok ? 'okf' : 'badf'); $('#bs').textContent = score; $('#bc').textContent = streak > 1 ? '🔥 x' + streak : ''; draw(); };
  const key = e => { if (!alive(root)) { document.removeEventListener('keydown', key); return; } const k = e.key.toLowerCase(); if (k === 't' || k === 'arrowright') ans(true); else if (k === 'f' || k === 'arrowleft') ans(false); };
  document.addEventListener('keydown', key); $('#btn').onclick = () => ans(true); $('#bf').onclick = () => ans(false); draw();
  const tick = setInterval(() => {
    if (!alive(root) || over) { clearInterval(tick); return; }
    const left = Math.max(0, end - Date.now()); $('#bt').textContent = Math.ceil(left / 1000); $('#bbar').style.width = left / 600 + '%';
    if (left <= 0) { clearInterval(tick); over = true; fin(); }
  }, 100);
  function fin() {
    const old = store.get('qb_blitz', 0), nb = score > old; if (nb) store.set('qb_blitz', score); bumpGame(); if (score >= 20) QB.award('blitz');
    const coins = Math.min(40, Math.floor(score / 2)), xp = Math.min(80, score * 2); QB.addCoins(coins); QB.addXP(xp); FX.sfx(nb ? 'level' : 'claim'); if (nb && score > 0) FX.confetti();
    $('.bl').innerHTML = `<h2 style="text-align:center">Time!</h2><div class="stats" style="justify-content:center"><span class="pill">Score <b>${score}</b></span><span class="pill">Best <b>${Math.max(score, old)}</b></span><span class="pill">+${coins} 🪙</span><span class="pill">+${xp} XP</span></div>${nb && score > 0 ? '<p style="text-align:center">🎉 New personal best!</p>' : ''}<div class="acts" style="justify-content:center"><button class="btn" id="again">Play again</button></div>`;
    $('#again').onclick = blitz;
  }
}

function memory() {
  const used = new Set(), cand = shuf(QB.allQ().filter(q => q.o[q.a].length <= 24 && q.q.length <= 90 && !/\b(not|except|which of)\b/i.test(q.q))).filter(q => { const k = q.o[q.a].toLowerCase(); if (used.has(k)) return false; used.add(k); return true; }).slice(0, 6);
  if (cand.length < 6) { toast('Not enough short questions for this game yet.'); return QB.views.games(); }
  let cards = shuf(cand.flatMap((q, k) => [{ k, t: 'q', x: q.q }, { k, t: 'a', x: q.o[q.a] }])), open = [], done = 0, moves = 0, lock = false;
  app.innerHTML = hero('🃏 Memory Match', 'Match every question with its answer.') + `<div class="panel"><div class="blh"><span>Moves <b id="mm">0</b></span><span>Pairs <b id="mp">0</b>/6</span></div><div class="mgrid" id="mg">${cards.map((c, i) => `<button class="mc" data-i="${i}"><span class="mf">?</span><span class="mb ${c.t}">${esc(c.x)}</span></button>`).join('')}</div></div><div class="acts" style="justify-content:flex-start">${back}</div>`;
  $('#gback').onclick = () => QB.views.games();
  app.querySelectorAll('.mc').forEach(b => b.onclick = () => {
    if (lock || b.classList.contains('up') || b.classList.contains('hit')) return; b.classList.add('up'); open.push(+b.dataset.i); FX.sfx('click');
    if (open.length < 2) return; moves++; $('#mm').textContent = moves; const [x, y] = open.map(n => cards[n]); open = [];
    if (x.k === y.k && x.t !== y.t) { done++; $('#mp').textContent = done; app.querySelectorAll('.mc.up').forEach(e => { e.classList.remove('up'); e.classList.add('hit'); }); FX.sfx('beep'); if (done === 6) setTimeout(fin, 500); }
    else { lock = true; FX.sfx('hurt'); setTimeout(() => { app.querySelectorAll('.mc.up').forEach(e => e.classList.remove('up')); lock = false; }, 900); }
  });
  function fin() {
    const old = store.get('qb_membest', 0); if (!old || moves < old) store.set('qb_membest', moves); bumpGame(); if (moves <= 14) QB.award('memory');
    const coins = Math.max(5, Math.min(30, 42 - moves * 2)); QB.addCoins(coins); QB.addXP(30); FX.confetti(); FX.sfx('level');
    $('#mg').insertAdjacentHTML('beforebegin', `<div class="banner-ok">🎉 Cleared in <b>${moves}</b> moves! +${coins} 🪙 +30 XP <button class="btn" id="again">Play again</button></div>`); $('#again').onclick = memory;
  }
}

const WHEEL = [
  { t: '🪙 10', w: 18, f: () => QB.addCoins(10) }, { t: '🪙 25', w: 16, f: () => QB.addCoins(25) }, { t: '✨ 40 XP', w: 14, f: () => QB.addXP(40) }, { t: '🪙 50', w: 10, f: () => QB.addCoins(50) },
  { t: '🧊 Freeze', w: 8, f: () => { const v = store.get('qb_inv', { freeze: 0 }); v.freeze = (v.freeze || 0) + 1; store.set('qb_inv', v); } }, { t: '⚡ 2x XP', w: 8, f: () => store.set('qb_xpb', Math.max(Date.now(), store.get('qb_xpb', 0)) + 15 * 60000) },
  { t: '✨ 100 XP', w: 6, f: () => QB.addXP(100) }, { t: '💰 150', w: 3, f: () => QB.addCoins(150) }
];
function spin() {
  const ready = store.get('qb_spin', '') !== today(), n = WHEEL.length, seg = 360 / n;
  const cols = ['#ff7ad9', '#7cf5c9', '#ffd166', '#7aa7ff', '#ff9a5c', '#b58cff', '#5be3ff', '#ff6b6b'];
  const svg = `<svg viewBox="-110 -110 220 220" class="wheel" id="wh"><g id="wg">${WHEEL.map((s, i) => { const a0 = (i * seg - 90 - seg / 2) * Math.PI / 180, a1 = a0 + seg * Math.PI / 180, am = (a0 + a1) / 2; return `<path d="M0,0 L${(100 * Math.cos(a0)).toFixed(1)},${(100 * Math.sin(a0)).toFixed(1)} A100,100 0 0 1 ${(100 * Math.cos(a1)).toFixed(1)},${(100 * Math.sin(a1)).toFixed(1)}Z" fill="${cols[i % 8]}" stroke="#0008" stroke-width="1"/><text x="${(66 * Math.cos(am)).toFixed(1)}" y="${(66 * Math.sin(am)).toFixed(1)}" font-size="11" font-weight="800" fill="#10161c" text-anchor="middle" dominant-baseline="middle" transform="rotate(${(i * seg).toFixed(1)} ${(66 * Math.cos(am)).toFixed(1)} ${(66 * Math.sin(am)).toFixed(1)})">${s.t}</text>`; }).join('')}</g><circle r="14" fill="#10161c" stroke="#fff" stroke-width="3"/></svg><div class="pin">▼</div>`;
  app.innerHTML = hero('🎰 Daily Spin', ready ? 'One free spin per day. Good luck!' : 'You already spun today. Come back tomorrow.') + `<div class="panel" style="text-align:center"><div class="wheelw">${svg}</div><div class="acts" style="justify-content:center"><button class="btn" id="go" ${ready ? '' : 'disabled'}>${ready ? 'SPIN!' : 'Spun today'}</button></div><div id="res" class="live" style="min-height:1.6em;font-weight:700"></div></div><div class="acts" style="justify-content:flex-start">${back}</div>`;
  $('#gback').onclick = () => QB.views.games();
  $('#go').onclick = () => {
    if (store.get('qb_spin', '') === today()) return; store.set('qb_spin', today()); $('#go').disabled = true;
    let r = Math.random() * WHEEL.reduce((a, s) => a + s.w, 0), idx = 0; for (; idx < n; idx++) { r -= WHEEL[idx].w; if (r <= 0) break; } idx = Math.min(idx, n - 1);
    const g = $('#wg'), deg = 360 * 6 - idx * seg; g.style.transition = 'transform 4.2s cubic-bezier(.12,.7,.1,1)'; g.style.transform = `rotate(${deg}deg)`; FX.sfx('click');
    setTimeout(() => { WHEEL[idx].f(); bumpGame(); QB.award('spinner'); $('#res').textContent = 'You won: ' + WHEEL[idx].t + '!'; FX.confetti(); FX.sfx('level'); toast('🎰 You won ' + WHEEL[idx].t); }, 4300);
  };
}

/* ===================== QUESTS ===================== */
QB.views.quests = function () {
  const p = QB.prog(), st = QB.stats(), mc = QB.masteredCount(), bn = Object.keys(QB.BADGES).length, boss = Object.values(store.get('qb_boss', {})).filter(r => r && r.w > 0).length;
  const M = [['📚 Answer 1000 questions', st.t, 1000], ['🎓 Reach level 20', QB.lvl(p.xp), 20], ['🧠 Master 200 questions', mc, 200], ['🔥 30-day study streak', QB.dayStreak(), 30], ['🏅 Collect every badge', p.badges.length, bn], ['👑 Defeat 10 different bosses', boss, 10], ['🎮 Play 25 mini-games', store.get('qb_gcount', 0), 25], ['📝 Write 10 notes', store.get('qb_notes', []).length, 10]];
  app.innerHTML = hero('Quests & goals', 'Daily and weekly quests refresh on their own. Long-term milestones are below.') + QB.questsHtml() + `<div class="panel"><h2>🏔 Milestones</h2>${M.map(([t, v, n]) => `<div class="ms"><span>${t}</span><div class="mini"><i style="width:${Math.min(100, v / n * 100)}%"></i></div><small>${Math.min(v, n)} / ${n}${v >= n ? ' ✅' : ''}</small></div>`).join('')}</div>`;
  QB.bindQuests();
};

/* ===================== SHOP ===================== */
QB.views.shop = function () { QB.openShop(true); };

/* ===================== TOOLS ===================== */
const num = v => { const n = parseFloat(String(v).replace(/,/g, '')); return isNaN(n) ? null : n; };
const F = (id, label, val = '', extra = '') => `<label class="tf"><span>${label}</span><input class="search" id="${id}" value="${esc(val)}" ${extra}></label>`;
const fmtN = n => n === null || !isFinite(n) ? '–' : Math.abs(n) >= 1e6 || (Math.abs(n) < 1e-3 && n !== 0) ? n.toExponential(3) : String(+n.toFixed(4));
const TOOLS = {
  base: ['🔢 Number bases', box => {
    box.innerHTML = `<div class="two">${F('t10', 'Decimal', '202')}${F('t2', 'Binary', '')}${F('t8', 'Octal', '')}${F('t16', 'Hex', '')}</div><div class="tres" id="tbr"></div>`;
    const set = (v, from) => { const ids = { 10: 't10', 2: 't2', 8: 't8', 16: 't16' }; Object.entries(ids).forEach(([b, id]) => { if (+b !== from) $('#' + id).value = v === null ? '' : v.toString(+b).toUpperCase(); });
      $('#tbr').innerHTML = v === null ? '' : `<div>8-bit two's complement: <b>${v >= -128 && v <= 255 ? ((v & 255).toString(2).padStart(8, '0')) : 'out of range'}</b></div><div>ASCII: <b>${v >= 32 && v < 127 ? esc(String.fromCharCode(v)) : '–'}</b></div><div>Bits needed: <b>${v < 0 ? '–' : Math.max(1, v.toString(2).length)}</b></div>`; };
    [[10, 't10'], [2, 't2'], [8, 't8'], [16, 't16']].forEach(([b, id]) => $('#' + id).oninput = e => { const s = e.target.value.trim(); const v = s && new RegExp('^-?[' + '0123456789ABCDEF'.slice(0, b) + ']+$', 'i').test(s) ? parseInt(s, b) : null; set(v, b); });
    $('#t10').oninput({ target: $('#t10') });
  }],
  logic: ['🔣 Truth table', box => {
    box.innerHTML = `${F('tx', 'Expression (A–D, ! NOT, & AND, | OR, ^ XOR, parentheses)', 'A & !B | C')}<div class="tres" id="tlr"></div>`;
    const parse = src => { const t = src.replace(/\s+/g, '').toUpperCase().match(/[A-D]|[!&|^()01]/g) || []; if (t.join('') !== src.replace(/\s+/g, '').toUpperCase()) throw 0; let p = 0;
      const or = () => { let l = xor(); while (t[p] === '|') { p++; const r = xor(), a = l; l = e => a(e) | r(e); } return l; }, xor = () => { let l = and(); while (t[p] === '^') { p++; const r = and(), a = l; l = e => a(e) ^ r(e); } return l; },
        and = () => { let l = not(); while (t[p] === '&') { p++; const r = not(), a = l; l = e => a(e) & r(e); } return l; }, not = () => { if (t[p] === '!') { p++; const a = not(); return e => 1 - a(e); } return atom(); },
        atom = () => { const c = t[p++]; if (c === '(') { const a = or(); if (t[p++] !== ')') throw 0; return a; } if (c === '0' || c === '1') return () => +c; if (/[A-D]/.test(c)) return e => e[c]; throw 0; };
      const f = or(); if (p !== t.length) throw 0; return [f, [...new Set(t.filter(c => /[A-D]/.test(c)))].sort()]; };
    const run = () => { try { const [f, vars] = parse($('#tx').value); if (!vars.length) throw 0; const rows = [], mins = []; for (let i = 0; i < 1 << vars.length; i++) { const e = {}; vars.forEach((v, k) => e[v] = (i >> (vars.length - 1 - k)) & 1); const o = f(e); rows.push([vars.map(v => e[v]), o]); if (o) mins.push(i); }
        $('#tlr').innerHTML = `<div class="tt"><table><thead><tr>${vars.map(v => `<th>${v}</th>`).join('')}<th>Out</th></tr></thead><tbody>${rows.map(([a, o]) => `<tr class="${o ? 'one' : ''}">${a.map(x => `<td>${x}</td>`).join('')}<td><b>${o}</b></td></tr>`).join('')}</tbody></table></div><div>Σm(${mins.join(', ') || '–'})</div><div>Minterms (SOP): <b>${mins.map(m => vars.map((v, k) => (m >> (vars.length - 1 - k)) & 1 ? v : v + "'").join('')).join(' + ') || '0'}</b></div>`; } catch (e) { $('#tlr').innerHTML = '<div class="bad">Could not read that expression. Use only A, B, C, D, 0, 1 and ! & | ^ ( ).</div>'; } };
    $('#tx').oninput = run; run();
  }],
  subnet: ['🌐 IP subnet', box => {
    box.innerHTML = `${F('ti', 'IPv4 address / prefix', '192.168.10.37/26')}<div class="tres" id="tsr"></div>`;
    const ip2n = s => { const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s); return m && m.slice(1).every(x => +x < 256) ? (((+m[1] << 24) >>> 0) + (+m[2] << 16) + (+m[3] << 8) + +m[4]) >>> 0 : null; }, n2ip = n => [n >>> 24, n >> 16 & 255, n >> 8 & 255, n & 255].join('.');
    const run = () => { const m = /^\s*([\d.]+)\s*\/\s*(\d{1,2})\s*$/.exec($('#ti').value), a = m && ip2n(m[1]), pre = m && +m[2]; if (a === null || !m || pre > 32) { $('#tsr').innerHTML = '<div class="bad">Enter something like 192.168.1.10/24</div>'; return; }
      const mask = pre ? (0xFFFFFFFF << (32 - pre)) >>> 0 : 0, net = (a & mask) >>> 0, bc = (net | ~mask) >>> 0, hosts = pre >= 31 ? (pre === 32 ? 1 : 2) : Math.pow(2, 32 - pre) - 2, f = a >>> 24, cls = f < 128 ? 'A' : f < 192 ? 'B' : f < 224 ? 'C' : f < 240 ? 'D' : 'E';
      $('#tsr').innerHTML = [['Subnet mask', n2ip(mask)], ['Wildcard', n2ip(~mask >>> 0)], ['Network', n2ip(net)], ['Broadcast', n2ip(bc)], ['First host', n2ip(pre >= 31 ? net : net + 1)], ['Last host', n2ip(pre >= 31 ? bc : bc - 1)], ['Usable hosts', hosts.toLocaleString()], ['Class', cls]].map(([k, v]) => `<div>${k}: <b>${v}</b></div>`).join(''); };
    $('#ti').oninput = run; run();
  }],
  ohm: ['⚡ Ohm\'s law', box => {
    box.innerHTML = `<p class="sub">Fill in any two values, the rest are calculated.</p><div class="two">${F('ov', 'Voltage V (volts)')}${F('oi', 'Current I (amps)')}${F('or', 'Resistance R (ohms)')}${F('op', 'Power P (watts)')}</div><div class="acts" style="justify-content:flex-start"><button class="btn" id="oc">Calculate</button><button class="btn ghost" id="ox">Clear</button></div><div class="tres" id="orr"></div>`;
    $('#ox').onclick = () => { ['ov', 'oi', 'or', 'op'].forEach(i => $('#' + i).value = ''); $('#orr').innerHTML = ''; };
    $('#oc').onclick = () => { let [V, I, R, P] = ['ov', 'oi', 'or', 'op'].map(i => num($('#' + i).value)); const have = [V, I, R, P].filter(x => x !== null).length; if (have < 2) { $('#orr').innerHTML = '<div class="bad">Enter at least two values.</div>'; return; }
      for (let k = 0; k < 3; k++) { if (V === null && I !== null && R !== null) V = I * R; if (V === null && P !== null && I !== null && I) V = P / I; if (V === null && P !== null && R !== null) V = Math.sqrt(P * R); if (I === null && V !== null && R) I = V / R; if (I === null && P !== null && V) I = P / V; if (I === null && P !== null && R) I = Math.sqrt(P / R); if (R === null && V !== null && I) R = V / I; if (R === null && V !== null && P) R = V * V / P; if (R === null && P !== null && I) R = P / (I * I); if (P === null && V !== null && I !== null) P = V * I; }
      ['ov', 'oi', 'or', 'op'].forEach((id, k) => { const v = [V, I, R, P][k]; if (v !== null && isFinite(v)) $('#' + id).value = +v.toFixed(6); }); $('#orr').innerHTML = `<div>V = <b>${fmtN(V)}</b> V · I = <b>${fmtN(I)}</b> A · R = <b>${fmtN(R)}</b> Ω · P = <b>${fmtN(P)}</b> W</div>`; };
  }],
  resistor: ['🎨 Resistor colors', box => {
    const C = ['Black', 'Brown', 'Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Violet', 'Grey', 'White'], hex = ['#111', '#7a4a21', '#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa', '#9e9e9e', '#fff'];
    const sel = (id, opts) => `<label class="tf"><span>${id[1]}</span><select class="search" id="${id[0]}">${opts}</select></label>`, dig = C.map((c, i) => `<option value="${i}">${c} (${i})</option>`).join(''), mul = C.map((c, i) => `<option value="${i}">${c} (×10^${i})</option>`).join('') + '<option value="-1">Gold (×0.1)</option><option value="-2">Silver (×0.01)</option>', tol = '<option value="5">Gold ±5%</option><option value="10">Silver ±10%</option><option value="1">Brown ±1%</option><option value="2">Red ±2%</option>';
    box.innerHTML = `<div class="two">${sel(['rb1', 'Band 1'], dig)}${sel(['rb2', 'Band 2'], dig)}${sel(['rb3', 'Multiplier'], mul)}${sel(['rb4', 'Tolerance'], tol)}</div><div class="tres" id="rr"></div>`; $('#rb1').value = 1; $('#rb3').value = 2;
    const run = () => { const v = (+$('#rb1').value * 10 + +$('#rb2').value) * Math.pow(10, +$('#rb3').value), u = v >= 1e6 ? (v / 1e6) + ' MΩ' : v >= 1e3 ? (v / 1e3) + ' kΩ' : +v.toFixed(2) + ' Ω'; $('#rr').innerHTML = `<div class="resis">${[rb1, rb2].map(e => `<i style="background:${hex[e.value]}"></i>`).join('')}<i style="background:${+rb3.value >= 0 ? hex[rb3.value] : (+rb3.value === -1 ? '#d4af37' : '#c0c0c0')}"></i><i style="background:${{ 5: '#d4af37', 10: '#c0c0c0', 1: '#7a4a21', 2: '#e53935' }[$('#rb4').value]}"></i></div><div>Value: <b>${u}</b> ±${$('#rb4').value}%</div>`; };
    const rb1 = $('#rb1'), rb2 = $('#rb2'), rb3 = $('#rb3'); ['rb1', 'rb2', 'rb3', 'rb4'].forEach(i => $('#' + i).onchange = run); run();
  }],
  transfer: ['📡 Transfer time', box => {
    box.innerHTML = `<div class="two">${F('fs', 'File size', '700')}<label class="tf"><span>Unit</span><select class="search" id="fu"><option value="1">B</option><option value="1024">KB</option><option value="1048576" selected>MB</option><option value="1073741824">GB</option><option value="1099511627776">TB</option></select></label>${F('sp', 'Link speed', '50')}<label class="tf"><span>Unit</span><select class="search" id="su"><option value="1">bps</option><option value="1000">Kbps</option><option value="1000000" selected>Mbps</option><option value="1000000000">Gbps</option></select></label></div><div class="tres" id="fr"></div>`;
    const run = () => { const b = num($('#fs').value) * $('#fu').value * 8, s = num($('#sp').value) * $('#su').value; if (!(b >= 0) || !(s > 0)) { $('#fr').innerHTML = '<div class="bad">Enter a size and a speed.</div>'; return; } const t = b / s, h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), sec = (t % 60).toFixed(t < 10 ? 2 : 0); $('#fr').innerHTML = `<div>Bits to send: <b>${b.toLocaleString()}</b></div><div>Time: <b>${h ? h + ' h ' : ''}${m || h ? m + ' min ' : ''}${sec} s</b></div><div>Speed in bytes: <b>${fmtN(s / 8 / 1048576)} MB/s</b></div>`; };
    ['fs', 'fu', 'sp', 'su'].forEach(i => $('#' + i).oninput = run); run();
  }],
  parity: ['🧮 Parity & checksum', box => {
    box.innerHTML = `${F('pb', 'Binary data bits', '1011001')}<div class="tres" id="pr"></div>`;
    const run = () => { const s = $('#pb').value.replace(/\s/g, ''); if (!/^[01]+$/.test(s)) { $('#pr').innerHTML = '<div class="bad">Use only 0 and 1.</div>'; return; } const ones = [...s].filter(c => c === '1').length, ev = ones % 2;
      const bytes = s.match(/.{1,8}/g).map(x => x.padEnd(8, '0')), lrc = bytes.reduce((a, b) => a ^ parseInt(b, 2), 0), sum = bytes.reduce((a, b) => (a + parseInt(b, 2)) & 255, 0);
      $('#pr').innerHTML = `<div>Number of 1s: <b>${ones}</b></div><div>Even parity bit: <b>${ev}</b> → <b>${s}${ev}</b></div><div>Odd parity bit: <b>${1 - ev}</b> → <b>${s}${1 - ev}</b></div><div>LRC (XOR of bytes): <b>${lrc.toString(2).padStart(8, '0')}</b></div><div>8-bit checksum (sum mod 256): <b>${sum.toString(2).padStart(8, '0')}</b> · complement <b>${(~sum & 255).toString(2).padStart(8, '0')}</b></div>`; };
    $('#pb').oninput = run; run();
  }],
  money: ['💹 Interest', box => {
    box.innerHTML = `<div class="two">${F('mp', 'Principal', '10000')}${F('mr', 'Rate % per year', '6')}${F('my', 'Years', '5')}${F('mn', 'Compounds per year', '12')}</div><div class="tres" id="mo"></div>`;
    const run = () => { const P = num($('#mp').value), r = num($('#mr').value) / 100, y = num($('#my').value), n = num($('#mn').value) || 1; if ([P, r, y].some(x => x === null || isNaN(x))) { $('#mo').innerHTML = '<div class="bad">Enter numbers.</div>'; return; } const simple = P * (1 + r * y), comp = P * Math.pow(1 + r / n, n * y);
      $('#mo').innerHTML = `<div>Simple interest total: <b>${simple.toLocaleString(undefined, { maximumFractionDigits: 2 })}</b></div><div>Compound total: <b>${comp.toLocaleString(undefined, { maximumFractionDigits: 2 })}</b> (gain ${(comp - P).toLocaleString(undefined, { maximumFractionDigits: 2 })})</div><div>Rule of 72: doubles in about <b>${r ? (72 / (r * 100)).toFixed(1) : '–'}</b> years</div>`; };
    ['mp', 'mr', 'my', 'mn'].forEach(i => $('#' + i).oninput = run); run();
  }]
};
let toolSel = 'base';
const allT = () => ({ ...TOOLS, ...(QB.extraTools || {}) });
QB.views.tools = function () {
  app.innerHTML = hero('Toolbox', 'Handy calculators for logic circuits, data communications, electronics and economics. They run offline.') + `<div class="toolbar"><div class="subtabs">${Object.entries(allT()).map(([k, [t]]) => `<button class="${k === toolSel ? 'on' : ''}" data-t="${k}">${t}</button>`).join('')}</div></div><div class="panel" id="tb"></div>`;
  const show = k => { toolSel = k; app.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === k)); (allT()[k] || TOOLS.base)[1]($('#tb')); const u = store.get('qb_toolsused', {}); if (!u[k]) { u[k] = 1; store.set('qb_toolsused', u); QB.ev('tool'); QB.addXP(5); } };
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => show(b.dataset.t)); show(toolSel);
};

/* ===================== NOTES ===================== */
let noteSel = null, noteQ = '';
QB.views.notes = function () {
  let notes = store.get('qb_notes', []); const save = () => store.set('qb_notes', notes);
  const sub = id => (SUBJ.find(s => s.id === id) || {}).code || 'General';
  const list = () => notes.filter(n => !noteQ || (n.t + ' ' + n.b).toLowerCase().includes(noteQ.toLowerCase())).sort((a, b) => (b.pin | 0) - (a.pin | 0) || b.u - a.u);
  const draw = () => {
    const n = notes.find(x => x.id === noteSel), L = list();
    app.innerHTML = hero('Study notes', 'Private notes saved on this device. Write your own summaries, formulas and reminders.') + `<div class="notes"><aside class="panel"><input class="search" id="nq" placeholder="Search notes…" value="${esc(noteQ)}"><div class="acts" style="justify-content:flex-start;margin:8px 0"><button class="btn" id="nn">＋ New note</button><button class="btn ghost" id="nx" ${notes.length ? '' : 'disabled'}>Export</button></div>
    <div class="nl">${L.length ? L.map(x => `<button class="ni ${x.id === noteSel ? 'on' : ''}" data-n="${x.id}">${x.pin ? '📌 ' : ''}<b>${esc(x.t || 'Untitled')}</b><small>${esc(sub(x.s))} · ${esc((x.b || '').slice(0, 40))}</small></button>`).join('') : '<div class="empty">No notes yet.</div>'}</div></aside>
    <section class="panel">${n ? `<input class="search" id="nt" maxlength="60" placeholder="Title" value="${esc(n.t)}"><div class="acts" style="justify-content:flex-start;margin:8px 0"><select class="search" id="ns" style="width:auto;margin:0"><option value="">General</option>${SUBJ.map(s => `<option value="${s.id}" ${n.s === s.id ? 'selected' : ''}>${esc(s.code)} · ${esc(s.title)}</option>`).join('')}</select><button class="btn ghost" id="np">${n.pin ? 'Unpin' : '📌 Pin'}</button><button class="btn ghost" id="nd">🗑 Delete</button></div><textarea class="search" id="nb" rows="12" placeholder="Write here…">${esc(n.b)}</textarea><small class="sub" id="nw"></small>` : '<div class="empty">Pick a note on the left or create a new one.</div>'}</section></div>`;
    const wc = () => { const e = $('#nw'); if (e && n) e.textContent = (n.b.trim() ? n.b.trim().split(/\s+/).length : 0) + ' words · saved automatically'; }; wc();
    $('#nq').oninput = e => { noteQ = e.target.value; const pos = e.target.selectionStart; draw(); const q = $('#nq'); q.focus(); q.setSelectionRange(pos, pos); };
    $('#nn').onclick = () => { const x = { id: 'n' + Date.now(), t: '', b: '', s: '', u: Date.now(), pin: 0 }; notes.unshift(x); noteSel = x.id; save(); QB.ev('note'); QB.addXP(5); if (notes.length >= 3) QB.award('scribe'); draw(); const t = $('#nt'); if (t) t.focus(); };
    $('#nx').onclick = () => { const txt = notes.map(x => `# ${x.t || 'Untitled'} (${sub(x.s)})\n${x.b}\n`).join('\n---\n\n'), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' })); a.download = 'mybadquiz-notes.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); };
    app.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { noteSel = b.dataset.n; draw(); });
    if (n) {
      $('#nt').oninput = e => { n.t = e.target.value; n.u = Date.now(); save(); const b = app.querySelector('.ni.on b'); if (b) b.textContent = n.t || 'Untitled'; };
      $('#nb').oninput = e => { n.b = e.target.value; n.u = Date.now(); save(); wc(); };
      $('#ns').onchange = e => { n.s = e.target.value; save(); draw(); };
      $('#np').onclick = () => { n.pin = n.pin ? 0 : 1; save(); draw(); };
      $('#nd').onclick = () => { if (confirm('Delete this note?')) { notes = notes.filter(x => x.id !== n.id); noteSel = null; save(); draw(); } };
    }
  };
  draw();
};
})();
