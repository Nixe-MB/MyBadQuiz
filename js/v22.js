/* MyBadQuiz v2.2 – Study hub (spaced repetition, mock exams, mastery map, mistake notebook, reports), cheat sheets,
   difficulty tags, seasonal events, boss loot + Boss Rush results, friend challenges, more mini-games,
   login calendar, weekly goals, accessibility, backup, offline badge and tab customization. */
(() => {
const { $, esc, store, toast, app, FX, SUBJ, shuf, go } = QB;
const DAY = 864e5, dayN = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / DAY);
const hero = (h, p) => `<section class="hero"><h1>${h}</h1><p>${p}</p></section>`;
const back = '<button class="btn ghost" id="gback">← All games</button>';
const curTerm = () => store.get('qb_term', '3-1');
const termSubs = () => SUBJ.filter(s => s.term === curTerm());
let QM = null; const qmap = () => QM || (QM = Object.fromEntries(QB.allQ().map(q => [q.q, q])));
QB.qByText = t => qmap()[t];

/* ================= difficulty, report button ================= */
QB.qDiff = q => {
  if (q.d && 'emh'.includes(q.d)) return q.d;
  const r = QB.mas()[q.q]; if (r && r.s >= 2) { const p = r.c / r.s; return p < .5 ? 'h' : p < .8 ? 'm' : 'e'; }
  const len = q.q.length + Math.max(...q.o.map(o => o.length)); return len > 190 ? 'h' : len < 90 ? 'e' : 'm';
};
const DL = { e: ['Easy', '#3ddc97'], m: ['Medium', '#ffc857'], h: ['Hard', '#ff6b6b'] };
QB.qMeta = q => { const d = DL[QB.qDiff(q)]; return `<span class="dtag" style="--d:${d[1]}" title="Difficulty">${d[0]}</span><button class="rpt" data-q="${esc(q.q)}" title="Report a problem with this question" aria-label="Report question">🚩</button>`; };
document.addEventListener('click', e => {
  const b = e.target.closest('.rpt'); if (b) {
    const note = prompt('What looks wrong with this question? (optional)', ''); if (note === null) return;
    const r = store.get('qb_reports', []), q = QB.qByText(b.dataset.q); r.unshift({ q: b.dataset.q, sid: q ? q.sid : '', note: String(note).slice(0, 200), t: Date.now() }); store.set('qb_reports', r.slice(0, 100)); toast('🚩 Saved. See Study → Reports.');
  }
  if (e.target.closest('[data-act=install]') && QB.install) QB.install();
});

/* ================= spaced repetition + mistake notebook ================= */
const STEPS = [1, 3, 7, 14];
const srs = () => store.get('qb_srs', {}), mist = () => store.get('qb_mist', {});
QB.onTrack = (text, ok) => {
  const m = srs(), mi = mist(), q = QB.qByText(text), d = dayN();
  if (!ok) { m[text] = { st: 0, due: d + STEPS[0] }; mi[text] = { sid: q ? q.sid : '', n: ((mi[text] || {}).n || 0) + 1, ok: 0, t: Date.now() }; }
  else {
    const r = m[text];
    if (r && r.due <= d) { r.st++; const n = store.get('qb_srsdone', 0) + 1; store.set('qb_srsdone', n); if (n >= 20) QB.award('srs20'); if (r.st >= STEPS.length) delete m[text]; else r.due = d + STEPS[r.st]; }
    if (mi[text]) { mi[text].ok++; if (mi[text].ok >= 2) delete mi[text]; }
  }
  store.set('qb_srs', m); store.set('qb_mist', mi);
};
const dueList = () => Object.entries(srs()).filter(([, r]) => r.due <= dayN()).map(([t]) => QB.qByText(t)).filter(Boolean);
QB.dueChip = () => { const n = dueList().length; return n ? `<button class="chip hot" data-go="study">🔁 ${n} due today</button>` : ''; };

/* ================= cheat sheets (Tools tab) ================= */
const T = (head, rows) => `<div class="tt"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const SHEETS = [
  ['Boolean algebra laws', T(['Law', 'AND form', 'OR form'], [['Identity', 'A·1 = A', 'A+0 = A'], ['Null', 'A·0 = 0', 'A+1 = 1'], ['Idempotent', 'A·A = A', 'A+A = A'], ['Complement', "A·A' = 0", "A+A' = 1"], ['Commutative', 'A·B = B·A', 'A+B = B+A'], ['Distributive', 'A(B+C) = AB+AC', 'A+BC = (A+B)(A+C)'], ['Absorption', 'A(A+B) = A', 'A+AB = A'], ["De Morgan", "(AB)' = A'+B'", "(A+B)' = A'·B'"]]) + '<p>Double negation: (A\')\' = A</p>'],
  ['Logic gate truth table', T(['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'], [[0, 0, 0, 0, 1, 1, 0, 1], [0, 1, 0, 1, 1, 0, 1, 0], [1, 0, 0, 1, 1, 0, 1, 0], [1, 1, 1, 1, 0, 0, 0, 1]]) + '<p>NAND and NOR are universal gates: any circuit can be built from just one of them.</p>'],
  ['Flip-flops', T(['Type', 'Inputs', 'Behavior'], [['SR', 'S, R', 'S=1 sets Q=1, R=1 resets Q=0, S=R=0 holds, S=R=1 is invalid'], ['D', 'D', 'Q follows D on the clock edge'], ['JK', 'J, K', '00 hold, 01 reset, 10 set, 11 toggle'], ['T', 'T', 'T=1 toggles, T=0 holds']])],
  ['Number systems', T(['Dec', 'Bin', 'Hex'], Array.from({ length: 16 }, (_, i) => [i, i.toString(2).padStart(4, '0'), i.toString(16).toUpperCase()])) + '<p>Powers of 2: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024.<br>Two\'s complement: invert all bits, then add 1.<br>Hex digit = 4 bits. Octal digit = 3 bits.</p>'],
  ['OSI model', T(['#', 'Layer', 'PDU', 'Examples'], [[7, 'Application', 'Data', 'HTTP, FTP, SMTP, DNS'], [6, 'Presentation', 'Data', 'Encryption, compression, JPEG'], [5, 'Session', 'Data', 'Sessions, NetBIOS, RPC'], [4, 'Transport', 'Segment', 'TCP, UDP, ports'], [3, 'Network', 'Packet', 'IP, routers, ICMP'], [2, 'Data link', 'Frame', 'Ethernet, MAC, switches'], [1, 'Physical', 'Bits', 'Cables, hubs, signals']]) + '<p>TCP/IP model: Application, Transport, Internet, Network access.</p>'],
  ['Common ports', T(['Port', 'Service'], [['20/21', 'FTP'], ['22', 'SSH'], ['23', 'Telnet'], ['25', 'SMTP'], ['53', 'DNS'], ['67/68', 'DHCP'], ['80', 'HTTP'], ['110', 'POP3'], ['143', 'IMAP'], ['443', 'HTTPS'], ['3389', 'RDP']])],
  ['Units and prefixes', T(['Prefix', 'Power', 'Prefix', 'Power'], [['kilo (k)', '10³', 'milli (m)', '10⁻³'], ['mega (M)', '10⁶', 'micro (µ)', '10⁻⁶'], ['giga (G)', '10⁹', 'nano (n)', '10⁻⁹'], ['tera (T)', '10¹²', 'pico (p)', '10⁻¹²']]) + '<p>Binary: 1 KiB = 1024 B, 1 MiB = 1024 KiB. 1 byte = 8 bits.</p>'],
  ['Electronics formulas', '<p>V = I·R · P = V·I = I²R = V²/R<br>Series: R = R1 + R2 + … · Parallel: 1/R = 1/R1 + 1/R2 + …<br>Voltage divider: Vout = Vin · R2 / (R1 + R2)<br>Capacitor: Q = C·V · Time constant: τ = R·C<br>Frequency: f = 1/T</p>'],
  ['Computer architecture', '<p><b>Instruction cycle:</b> fetch, decode, execute, store.<br><b>Flynn:</b> SISD, SIMD, MISD, MIMD.<br><b>Memory hierarchy (fast to slow):</b> registers, cache, RAM, SSD, hard disk.<br><b>RAID:</b> 0 striping (speed), 1 mirroring (safety), 5 striping + parity, 10 mirrored stripes.<br><b>Pipeline:</b> overlaps stages of different instructions; hazards are data, control and structural.</p>'],
  ['Economics', '<p>Opportunity cost = value of the next best alternative given up.<br>Price elasticity = %ΔQuantity ÷ %ΔPrice (above 1 is elastic).<br>GDP = C + I + G + (X − M).<br>Inflation rate = (CPI now − CPI before) ÷ CPI before × 100.<br>Law of demand: price up, quantity demanded down. Law of supply: price up, quantity supplied up.</p>']
];
QB.extraTools = { sheets: ['📋 Cheat sheets', box => { box.innerHTML = SHEETS.map(([t, h], i) => `<details class="sheetd" ${i === 0 ? 'open' : ''}><summary>${t}</summary>${h}</details>`).join(''); }] };

/* ================= Study hub ================= */
let SS = 'overview'; const mockPick = new Set(); let mockLen = 20;
QB.views.study = function () {
  const mi = Object.entries(mist()), rp = store.get('qb_reports', []), tabs = [['overview', '🎯 Overview'], ['map', '🗺 Mastery map'], ['mist', `📓 Mistakes (${mi.length})`], ['rep', `🚩 Reports (${rp.length})`]];
  app.innerHTML = hero('Study hub', 'Spaced repetition, mock exams, a mastery map and your mistake notebook.') + `<div class="toolbar"><div class="subtabs">${tabs.map(([k, t]) => `<button class="${k === SS ? 'on' : ''}" data-ss="${k}">${t}</button>`).join('')}</div></div><div id="sb"></div>`;
  app.querySelectorAll('[data-ss]').forEach(b => b.onclick = () => { SS = b.dataset.ss; QB.views.study(); });
  ({ overview: sOverview, map: sMap, mist: sMist, rep: sRep })[SS]($('#sb'));
};
function sOverview(box) {
  const due = dueList(); if (!mockPick.size) termSubs().forEach(s => mockPick.add(s.id));
  box.innerHTML = `<div class="two"><div class="panel"><h2>🔁 Due for review</h2><p class="sub">Questions you missed come back after 1, 3, 7 and 14 days, the schedule memory research recommends.</p><div class="bigno">${due.length}</div><div class="acts" style="justify-content:flex-start"><button class="btn" id="dr" ${due.length ? '' : 'disabled'}>Start review</button></div><small class="sub">${Object.keys(srs()).length} question(s) in your review schedule.</small></div>
  <div class="panel"><h2>🎓 Mock exam</h2><p class="sub">Timed, no hints, no instant answers, then a grade. Mixes easy, medium and hard questions.</p>
  <div class="chips" style="margin:8px 0"><button class="chip" id="mpre">Prefinals only</button><button class="chip" id="mfin">Finals only</button><button class="chip" id="mall">All subjects</button></div>${QB.subjChips(mockPick)}
  <div class="row" style="border:0"><label>Questions</label><div class="chips">${[20, 40, 60].map(n => `<button class="chip ${mockLen === n ? 'on' : ''}" data-ml="${n}">${n}</button>`).join('')}</div></div><div class="acts" style="justify-content:flex-start"><button class="btn" id="mk">Start mock exam</button></div></div></div>`;
  $('#dr').onclick = () => { const p = dueList(); if (p.length) QB.start([...new Set(p.map(q => q.sid))], { ...QB.O }, 'practice', p, { title: 'Due for review' }); };
  box.querySelectorAll('.chip[data-id]').forEach(c => c.onclick = () => { mockPick.has(c.dataset.id) ? mockPick.delete(c.dataset.id) : mockPick.add(c.dataset.id); sOverview(box); });
  box.querySelectorAll('[data-ml]').forEach(c => c.onclick = () => { mockLen = +c.dataset.ml; sOverview(box); });
  const setP = f => () => { mockPick.clear(); SUBJ.filter(f).forEach(s => mockPick.add(s.id)); sOverview(box); };
  $('#mpre').onclick = setP(s => s.stage === 'pre' && s.term === curTerm()); $('#mfin').onclick = setP(s => s.stage === 'fin' && s.term === curTerm()); $('#mall').onclick = setP(s => s.term === curTerm());
  $('#mk').onclick = () => {
    const ids = [...mockPick]; if (!ids.length) return toast('Pick at least one subject.');
    const pool = ids.flatMap(id => QB.bank(QB.sub(id))), n = Math.min(mockLen, pool.length), g = { e: [], m: [], h: [] }; shuf(pool).forEach(q => g[QB.qDiff(q)].push(q));
    const want = { e: Math.round(n * .3), m: Math.round(n * .5) }; want.h = n - want.e - want.m; let out = []; ['e', 'm', 'h'].forEach(k => out.push(...g[k].slice(0, want[k])));
    if (out.length < n) out.push(...shuf(pool.filter(q => !out.includes(q))).slice(0, n - out.length));
    QB.start(ids, { ...QB.O, count: 0, time: Math.max(5, Math.ceil(out.length * .75)), instant: false, sq: true }, 'quiz', shuf(out), { title: 'Mock exam', mock: 1 });
  };
}
function sMap(box) {
  const m = QB.mas(), list = SUBJ.slice().sort((a, b) => (a.term > b.term ? 1 : a.term < b.term ? -1 : 0) || (a.stage > b.stage ? 1 : -1));
  box.innerHTML = `<div class="mlegend"><i class="lv0"></i> new <i class="lv1"></i> missed <i class="lv2"></i> learning <i class="lv3"></i> mastered</div>` + list.map(s => {
    const qs = QB.bank(s), lv = qs.map(q => QB.mlevel(m[q.q])), pct = Math.round(lv.filter(x => x === 3).length / qs.length * 100);
    return `<div class="panel mapc"><div class="mph"><b>${s.icon} ${esc(s.code)} · ${esc(s.title)} <em class="tg ${s.stage}">${s.stage === 'fin' ? 'Finals' : 'Prefinals'}</em></b><span>${pct}% mastered</span><button class="btn ghost" data-pr="${s.id}">Practice</button></div><div class="msq">${lv.map((l, i) => `<i class="lv${l}" title="${esc(qs[i].q)}"></i>`).join('')}</div></div>`;
  }).join('');
  box.querySelectorAll('[data-pr]').forEach(b => b.onclick = () => QB.start([b.dataset.pr], { ...QB.O }, 'practice'));
}
function sMist(box) {
  const mi = Object.entries(mist()).map(([t, v]) => ({ ...v, t, q: QB.qByText(t) })).filter(x => x.q).sort((a, b) => b.n - a.n);
  box.innerHTML = `<div class="acts" style="justify-content:flex-start;margin-bottom:10px"><button class="btn" id="pm" ${mi.length ? '' : 'disabled'}>Practice my mistakes</button></div>` + (mi.length ? mi.map((x, i) => { const s = QB.sub(x.q.sid) || {}; return `<div class="panel mi"><b>${esc(x.t)}</b><div class="sub">${esc(s.code || '')} · missed ${x.n}×</div><div class="ans">✓ ${esc(x.q.o[x.q.a])}</div>${x.q.h ? `<small class="sub">📖 ${esc(x.q.h)}</small>` : ''}<div class="acts" style="justify-content:flex-start;margin-top:8px"><button class="btn ghost" data-nt="${i}">📝 Make a note</button><button class="btn ghost" data-lm="${i}">🔎 Explain it</button><button class="btn ghost" data-gt="${i}">✓ Got it</button></div></div>`; }).join('') : '<div class="empty">No mistakes saved. Wrong answers show up here automatically.</div>');
  const pm = $('#pm'); if (pm) pm.onclick = () => QB.start([...new Set(mi.map(x => x.q.sid))], { ...QB.O }, 'practice', mi.map(x => x.q), { title: 'My mistakes' });
  box.querySelectorAll('[data-lm]').forEach(b => b.onclick = () => { const x = mi[+b.dataset.lm]; QB.wiki(x.q.o[x.q.a], x.t); });
  box.querySelectorAll('[data-gt]').forEach(b => b.onclick = () => { const x = mi[+b.dataset.gt], a = mist(), r = srs(); delete a[x.t]; delete r[x.t]; store.set('qb_mist', a); store.set('qb_srs', r); QB.views.study(); });
  box.querySelectorAll('[data-nt]').forEach(b => b.onclick = () => { const x = mi[+b.dataset.nt], n = store.get('qb_notes', []); n.unshift({ id: 'n' + Date.now(), t: 'Review: ' + x.t.slice(0, 45), b: `Q: ${x.t}\nA: ${x.q.o[x.q.a]}\n${x.q.h ? 'Hint: ' + x.q.h : ''}`, s: x.q.sid, u: Date.now(), pin: 0 }); store.set('qb_notes', n); QB.ev('note'); if (n.length >= 3) QB.award('scribe'); toast('📝 Note saved in the Notes tab.'); });
}
function sRep(box) {
  const r = store.get('qb_reports', []);
  box.innerHTML = `<p class="sub">Questions you flagged with 🚩. Copy the list and send it to whoever maintains the site so they can fix the handouts or answers.</p><div class="acts" style="justify-content:flex-start;margin-bottom:10px"><button class="btn" id="rc" ${r.length ? '' : 'disabled'}>Copy list</button><button class="btn ghost" id="rx" ${r.length ? '' : 'disabled'}>Clear all</button></div>` + (r.length ? r.map(x => `<div class="panel mi"><b>${esc(x.q)}</b><div class="sub">${esc((QB.sub(x.sid) || {}).code || '')} · ${new Date(x.t).toLocaleDateString()}</div>${x.note ? `<div>“${esc(x.note)}”</div>` : ''}</div>`).join('') : '<div class="empty">Nothing reported. Tap the 🚩 on a question if something looks wrong.</div>');
  const rc = $('#rc'); if (rc) rc.onclick = async () => { const t = r.map(x => `[${(QB.sub(x.sid) || {}).code || '?'}] ${x.q}${x.note ? '\n   Note: ' + x.note : ''}`).join('\n\n'); try { await navigator.clipboard.writeText(t); toast('Copied!'); } catch (e) { prompt('Copy this:', t); } };
  const rx = $('#rx'); if (rx) rx.onclick = () => { if (confirm('Clear all reports?')) { store.set('qb_reports', []); QB.views.study(); } };
}

/* ================= seasonal events ================= */
const EVENTS = [
  { id: 'winter', name: 'Winter Festival', icon: '❄️', from: [12, 1], to: [1, 6], badge: 'festive', boss: { id: 'frost', name: 'Frost King', icon: '🥶', art: 'crystal', col: '#8fe3ff', mods: { fog: 1, rush: 1 }, hp: 25, blurb: 'Limited event boss: frozen pods and short timers.' } },
  { id: 'halloween', name: 'Spooky Season', icon: '🎃', from: [10, 15], to: [11, 2], badge: 'spooky', boss: { id: 'pumpk', name: 'Pumpkin Lord', icon: '🎃', art: 'bat', col: '#ff7a1a', mods: { wobble: 1, glitch: 1 }, hp: 25, blurb: 'Limited event boss: wobbling pods and lane swaps.' } },
  { id: 'valentine', name: 'Love Week', icon: '💘', from: [2, 7], to: [2, 15], badge: 'cupid', boss: { id: 'cupid', name: 'Cupid Gone Wrong', icon: '💘', art: 'wizard', col: '#ff7ab6', mods: { glitch: 1, accel: 1 }, hp: 25, blurb: 'Limited event boss: fast pods and swapping lanes.' } }
];
const inRange = e => { const d = new Date(), c = (d.getMonth() + 1) * 100 + d.getDate(), a = e.from[0] * 100 + e.from[1], b = e.to[0] * 100 + e.to[1]; return a <= b ? c >= a && c <= b : c >= a || c <= b; };
QB.event = () => EVENTS.find(inRange) || null;
QB.eventBosses = () => { const e = QB.event(); return e ? [{ ...e.boss }] : []; };
QB.eventBanner = () => { const e = QB.event(); return e ? `<div class="evb"><span>${e.icon}</span><div><b>${e.name} is on!</b><small>Limited frame, title and boss. Finish 3 quizzes for the ${e.icon} badge.</small></div><button class="btn" data-go="shop">Open shop</button></div>` : ''; };

/* ================= loot, grade, challenge, rush ================= */
function loot(times = 1) {
  const out = [];
  for (let i = 0; i < times; i++) {
    const r = Math.random();
    if (r < .45) { const n = 30 + (Math.random() * 61 | 0); QB.addCoins(n); out.push('🪙 ' + n + ' coins'); }
    else if (r < .7) { if (Math.random() < .5) { const v = store.get('qb_inv', { freeze: 0 }); v.freeze = (v.freeze || 0) + 1; store.set('qb_inv', v); out.push('🧊 Streak Freeze'); } else { store.set('qb_xpb', Math.max(Date.now(), store.get('qb_xpb', 0)) + 15 * 60000); out.push('⚡ 15 min Double XP'); } }
    else if (r < .9) { const raw = store.get('qb_own', {}), have = raw.frame || [], pool = Frames.list.filter(f => f.cost > 0 && f.cost <= 330 && !Frames.event[f.id] && !have.includes(f.id)); if (pool.length) { const f = pool[Math.random() * pool.length | 0]; raw.frame = [...have, f.id]; store.set('qb_own', raw); out.push('🖼 Frame: ' + f.name); } else { QB.addCoins(60); out.push('🪙 60 coins'); } }
    else { QB.addCoins(150); out.push('💰 JACKPOT 150 coins'); }
  }
  return out;
}
const hashSeed = s => { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return (h ^= h >>> 16) >>> 0; }; };
const seededPool = (seed, sids) => { const rnd = hashSeed(seed), L = sids.slice().sort().flatMap(id => QB.bank(QB.sub(id))).sort((a, b) => a.q < b.q ? -1 : a.q > b.q ? 1 : 0); for (let i = L.length - 1; i > 0; i--) { const j = rnd() % (i + 1); [L[i], L[j]] = [L[j], L[i]]; } return L.slice(0, 10); };
QB.afterFinish = (Q, info) => {
  const res = document.querySelector('.res'), acts = res && res.querySelector('.acts'), add = h => acts && acts.insertAdjacentHTML('beforebegin', h), x = Q.extra || {};
  if (Q.mode === 'quiz') { const e = QB.event(); if (e) { const c = store.get('qb_evq', {}); c[e.id] = (c[e.id] || 0) + 1; store.set('qb_evq', c); if (c[e.id] >= 3) QB.award(e.badge); } }
  if (Q.mock) { const p = info.pct, g = p >= 90 ? ['A', 'Excellent. You are exam-ready.'] : p >= 80 ? ['B', 'Strong. A little more review.'] : p >= 70 ? ['C', 'Passing. Focus on your mistakes.'] : p >= 60 ? ['D', 'Borderline. Use the Study hub to review.'] : ['F', 'Not yet. Practice your weak spots and try again.']; add(`<div class="loot grade"><span class="gl">${g[0]}</span><div><b>Mock exam grade</b><br>${info.score}/${info.total} (${p}%) · ${g[1]}</div></div>`); }
  if (x.ch) {
    const ch = x.ch; QB.award('chal');
    if (ch.their == null) {
      const link = `${location.origin}${location.pathname}#ch=${ch.seed}.${ch.sids.join('+')}.${info.score}.${encodeURIComponent(QB.myName())}`;
      add(`<div class="loot">🤝 Challenge ready! You scored <b>${info.score}/${info.total}</b>. Send this link to a friend:<input class="search" readonly value="${esc(link)}" id="chl" style="margin:8px 0"><button class="btn" id="chc">Copy / share link</button></div>`);
      const bt = document.getElementById('chc'); if (bt) bt.onclick = async () => { try { if (navigator.share) await navigator.share({ title: 'MyBadQuiz challenge', text: 'Beat my score of ' + info.score + '/' + info.total + '!', url: link }); else { await navigator.clipboard.writeText(link); toast('Link copied!'); } } catch (e) { const i = document.getElementById('chl'); if (i) i.select(); } };
    } else add(`<div class="loot">🤝 ${esc(ch.from)} scored <b>${ch.their}</b>, you scored <b>${info.score}</b>. ${info.score > ch.their ? '🏆 You win!' : info.score === ch.their ? '🤝 It is a tie!' : '😅 They win this time. Rematch?'}</div>`);
  }
  if (Q.mode === 'boss') {
    { const db = QB.dailyBoss && QB.dailyBoss(), tdy = new Date().toDateString(); if (db && x.bdef && x.bdef.name === db.name && info.won && store.get('qb_dbw', '') !== tdy) { store.set('qb_dbw', tdy); QB.addCoins(60); QB.award('dboss'); add('<div class="loot">⭐ Boss of the day bonus: <b>+60 🪙</b></div>'); } }
    const r = x.rush;
    if (r) {
      if (!info.won) { const c = r.i * 20; QB.addCoins(c); add(`<div class="loot">⚔ Boss Rush ended after ${r.i} boss${r.i === 1 ? '' : 'es'}. +${c} 🪙</div>`); }
      else if (r.i >= r.list.length - 1) { QB.addCoins(150); const L = loot(2); QB.award('rush'); FX.confetti(); add(`<div class="loot">⚔ <b>BOSS RUSH CLEARED!</b> +150 🪙 · Loot: <b>${L.join(', ')}</b></div>`); }
      else { const nx = r.list[r.i + 1]; add(`<div class="loot">⚔ Boss ${r.i + 1}/${r.list.length} down! Next: <b>${esc(nx.bdef.name)}</b> <button class="btn" id="rnext">Continue ▶</button></div>`); const bt = document.getElementById('rnext'); if (bt) bt.onclick = () => QB.bossGame(nx.ids, r.diff, nx.bdef, { lives: Math.max(1, Q.lives), rush: { ...r, i: r.i + 1 } }); }
    } else if (info.won && !QB.nixe()) add(`<div class="loot">🎁 Loot drop: <b>${loot(1).join(', ')}</b></div>`);
  }
};
/* open a challenge link */
function parseChallenge() {
  const h = location.hash; if (!h.startsWith('#ch=')) return; const [seed, sids, sc, ...rest] = h.slice(4).split('.');
  history.replaceState(null, '', location.pathname + location.search);
  const ids = String(sids || '').split('+').filter(id => QB.sub(id)), their = +sc, from = decodeURIComponent(rest.join('.') || 'A friend').slice(0, 14);
  if (!/^[a-z0-9]{3,10}$/.test(seed || '') || !ids.length || !(their >= 0 && their <= 10)) return;
  const { modal, close } = QB; modal.hidden = false;
  modal.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><h2>🤝 Challenge!</h2><p><b>${esc(from)}</b> scored <b>${their}/10</b> on this 10 question set. Can you beat it?</p><div class="acts"><button class="btn ghost" id="chn">Not now</button><button class="btn" id="chy">Accept challenge</button></div></div>`;
  document.getElementById('chn').onclick = close;
  document.getElementById('chy').onclick = () => { close(); QB.start(ids, { ...QB.O, count: 0 }, 'quiz', seededPool(seed, ids), { title: 'Challenge from ' + from, ch: { seed, sids: ids, their, from } }); };
}
setTimeout(parseChallenge, 600);

/* ================= extra mini-games ================= */
const bump = () => { store.set('qb_gcount', store.get('qb_gcount', 0) + 1); QB.ev('game'); };
const og = QB.views.games;
QB.views.games = function () {
  og(); const g = app.querySelector('.gm'); if (!g) return;
  g.insertAdjacentHTML('beforeend', `<div class="card" data-g2="scr" style="--c:#7aa7ff"><span class="ic">🔤</span><h3>Word Scramble</h3><small>Unscramble a key word from the handouts. The question is your clue.</small><span class="go">Play →</span></div>
  <div class="card" data-g2="mil" style="--c:#ffc857"><span class="ic">💰</span><h3>Millionaire</h3><small>10 questions from easy to hard with 50/50, Audience and Skip lifelines.</small><div class="mini-stat">Best: <b>${store.get('qb_milbest', 0)}</b> 🪙</div><span class="go">Play →</span></div>
  <div class="card" data-g2="ord" style="--c:#3ddc97"><span class="ic">🔢</span><h3>Put in Order</h3><small>Arrange layers, steps and sizes in the right sequence.</small><span class="go">Play →</span></div>
  <div class="card" data-g2="chl" style="--c:#ff9a5c"><span class="ic">🤝</span><h3>Challenge a friend</h3><small>Take a fixed 10 question set, then share a link. Your friend plays the same set.</small><span class="go">Create →</span></div>`);
  g.querySelectorAll('[data-g2]').forEach(c => c.onclick = () => ({ scr: scramble, mil: mill, ord: order, chl: challenge })[c.dataset.g2]());
};
const gwire = () => { const b = document.getElementById('gback'); if (b) b.onclick = () => QB.views.games(); };

function scramble() {
  const seen = new Set(), rounds = [];
  for (const x of shuf(QB.allQ())) { const w = (x.o[x.a].match(/[A-Za-z]{5,10}/g) || []).find(v => !/^(which|there|their|these|those|about|using|other)$/i.test(v)); if (w && !seen.has(w.toUpperCase())) { seen.add(w.toUpperCase()); rounds.push({ w: w.toUpperCase(), q: x.q }); } if (rounds.length === 5) break; }
  let i = 0, score = 0, perfect = true, reveal = 0;
  const sc = w => { let a; do { a = shuf([...w]); } while (a.join('') === w); return a.join(' '); };
  rounds.forEach(r => r.s = sc(r.w));
  const draw = () => {
    const r = rounds[i]; reveal = 0;
    app.innerHTML = hero('🔤 Word Scramble', `Round ${i + 1} of ${rounds.length} · Score ${score}`) + `<div class="panel" style="text-align:center"><p class="blq">${esc(r.q)}</p><div class="scr">${r.s}</div><input class="search" id="sa" autocomplete="off" autocapitalize="characters" maxlength="12" placeholder="Type the word" style="max-width:260px;margin:12px auto;text-align:center;text-transform:uppercase"><div class="acts" style="justify-content:center"><button class="btn ghost" id="sh">💡 First letter (−3)</button><button class="btn ghost" id="sk">Skip</button><button class="btn" id="sg">Check</button></div><div id="sm" style="min-height:1.6em;font-weight:700"></div></div><div class="acts" style="justify-content:flex-start">${back}</div>`;
    gwire(); const inp = document.getElementById('sa'), msg = document.getElementById('sm'); inp.focus();
    const next = () => { if (++i >= rounds.length) fin(); else draw(); };
    document.getElementById('sh').onclick = () => { reveal = 1; msg.textContent = 'Starts with ' + r.w[0]; };
    document.getElementById('sk').onclick = () => { perfect = false; msg.textContent = 'It was ' + r.w; setTimeout(next, 1100); };
    const chk = () => { if (inp.value.trim().toUpperCase() === r.w) { score += reveal ? 7 : 10; FX.sfx('beep'); msg.textContent = '✓ Correct!'; setTimeout(next, 600); } else { perfect = false; msg.textContent = 'Not yet, try again.'; FX.sfx('hurt'); } };
    document.getElementById('sg').onclick = chk; inp.onkeydown = e => { if (e.key === 'Enter') chk(); };
  };
  const fin = () => { bump(); const coins = Math.floor(score / 4); QB.addCoins(coins); QB.addXP(score); if (perfect && score >= 50) QB.award('scrambler'); FX.sfx('level'); app.innerHTML = hero('🔤 Word Scramble', 'Finished!') + `<div class="panel" style="text-align:center"><div class="stats" style="justify-content:center"><span class="pill">Score <b>${score}</b></span><span class="pill">+${coins} 🪙</span><span class="pill">+${score} XP</span></div><div class="acts" style="justify-content:center"><button class="btn" id="again">Play again</button></div></div><div class="acts" style="justify-content:flex-start">${back}</div>`; document.getElementById('again').onclick = scramble; gwire(); };
  if (rounds.length < 3) { toast('Not enough words yet.'); return QB.views.games(); } draw();
}

function mill() {
  const all = QB.allQ().filter(q => q.o.length === 4), by = k => shuf(all.filter(q => QB.qDiff(q) === k));
  const e = by('e'), m = by('m'), h = by('h'); let picks = [...e.slice(0, 3), ...m.slice(0, 4), ...h.slice(0, 3)]; const used = new Set(picks);
  if (picks.length < 10) picks.push(...shuf(all.filter(q => !used.has(q))).slice(0, 10 - picks.length)); const spare = shuf(all.filter(q => !picks.includes(q)));
  const pay = [5, 10, 15, 25, 40, 60, 80, 120, 160, 250]; let lvl = 0, life = { f: 1, a: 1, s: 1 }, cur = null;
  const mk = q => ({ q, ord: shuf([0, 1, 2, 3]), gone: [] });
  const draw = () => {
    cur = cur || mk(picks[lvl]); const q = cur.q;
    app.innerHTML = hero('💰 Millionaire', `Question ${lvl + 1} of 10 · playing for <b>${pay[lvl]}</b> 🪙 · safe at ${lvl >= 5 ? pay[4] : 0} 🪙`) + `<div class="panel"><div class="mini" style="margin:0 0 12px"><i style="width:${lvl * 10}%"></i></div><p class="blq">${esc(q.q)}</p><div class="opts">${cur.ord.map((oi, p) => `<button class="opt ${cur.gone.includes(p) ? 'gone' : ''}" data-p="${p}" ${cur.gone.includes(p) ? 'disabled' : ''}><b>${'ABCD'[p]}</b><span>${esc(q.o[oi])}</span></button>`).join('')}</div><div id="aud" class="sub"></div>
    <div class="acts" style="justify-content:flex-start"><button class="btn ghost" id="l5" ${life.f ? '' : 'disabled'}>½ 50/50</button><button class="btn ghost" id="la" ${life.a ? '' : 'disabled'}>👥 Audience</button><button class="btn ghost" id="ls" ${life.s ? '' : 'disabled'}>⏭ Skip</button><button class="btn ghost" id="lw" ${lvl ? '' : 'disabled'}>🚪 Walk away (${lvl ? pay[lvl - 1] : 0} 🪙)</button></div></div><div class="acts" style="justify-content:flex-start">${back}</div>`;
    gwire();
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => { const ok = cur.ord[+b.dataset.p] === q.a; b.classList.add(ok ? 'ok' : 'bad'); app.querySelectorAll('.opt').forEach(o => o.disabled = true); FX.sfx(ok ? 'beep' : 'hurt'); setTimeout(() => ok ? (lvl === 9 ? fin(pay[9], true) : (lvl++, cur = null, draw())) : fin(lvl >= 5 ? pay[4] : 0, false), 900); });
    document.getElementById('l5').onclick = () => { life.f = 0; const wrong = cur.ord.map((oi, p) => oi !== q.a ? p : -1).filter(p => p >= 0); shuf(wrong).slice(0, 2).forEach(p => cur.gone.push(p)); draw(); };
    document.getElementById('la').onclick = () => { life.a = 0; const c = cur.ord.indexOf(q.a), pc = 40 + Math.random() * 35 | 0, rest = [0, 1, 2, 3].filter(p => p !== c && !cur.gone.includes(p)), tot = 100 - pc, w = rest.map(() => Math.random() + .2), sw = w.reduce((a, b) => a + b, 0), res = {}; res[c] = pc; rest.forEach((p, k) => res[p] = Math.round(tot * w[k] / sw)); draw(); document.getElementById('aud').innerHTML = '👥 Audience: ' + [0, 1, 2, 3].filter(p => res[p] != null).map(p => `<b>${'ABCD'[p]}</b> ${res[p]}%`).join(' · '); };
    document.getElementById('ls').onclick = () => { life.s = 0; picks[lvl] = spare.pop() || picks[lvl]; cur = null; draw(); };
    document.getElementById('lw').onclick = () => fin(pay[lvl - 1], false);
  };
  const fin = (coins, top) => { bump(); QB.addCoins(coins); QB.addXP(coins); if (coins > store.get('qb_milbest', 0)) store.set('qb_milbest', coins); if (top) { QB.award('millionaire'); FX.confetti(); } FX.sfx(coins ? 'level' : 'lose'); app.innerHTML = hero('💰 Millionaire', top ? 'You reached the top! 🎉' : coins ? 'You walked away with a prize.' : 'Better luck next time.') + `<div class="panel" style="text-align:center"><div class="stats" style="justify-content:center"><span class="pill">Reached question <b>${lvl + 1}</b></span><span class="pill">+${coins} 🪙</span><span class="pill">+${coins} XP</span></div><div class="acts" style="justify-content:center"><button class="btn" id="again">Play again</button></div></div><div class="acts" style="justify-content:flex-start">${back}</div>`; document.getElementById('again').onclick = mill; gwire(); };
  if (all.length < 10) { toast('Not enough questions yet.'); return QB.views.games(); } draw();
}

const PUZ = [['OSI layers, top to bottom', ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data link', 'Physical']], ['CPU instruction cycle', ['Fetch', 'Decode', 'Execute', 'Store result']], ['Binary place values, smallest first', ['1', '2', '4', '8', '16', '32', '64']], ['Memory, fastest to slowest', ['Registers', 'Cache', 'RAM', 'SSD', 'Hard disk']], ['TCP three-way handshake', ['SYN', 'SYN-ACK', 'ACK']], ['Software life cycle', ['Planning', 'Analysis', 'Design', 'Implementation', 'Testing', 'Maintenance']], ['Units, smallest to largest', ['Kilo', 'Mega', 'Giga', 'Tera', 'Peta']], ['Encapsulation, top to bottom', ['Data', 'Segment', 'Packet', 'Frame', 'Bits']]];
function order() {
  const set = shuf(PUZ).slice(0, 3); let i = 0, won = 0, list = null;
  const draw = () => {
    const [t, ans] = set[i]; list = list || (() => { let a; do { a = shuf(ans); } while (a.join() === ans.join()); return a; })();
    app.innerHTML = hero('🔢 Put in Order', `Puzzle ${i + 1} of 3 · ${esc(t)}`) + `<div class="panel"><div class="ordl">${list.map((x, k) => `<div class="ordi"><b>${k + 1}</b><span>${esc(x)}</span><button class="btn ghost" data-u="${k}" ${k ? '' : 'disabled'} aria-label="Move up">▲</button><button class="btn ghost" data-d="${k}" ${k < list.length - 1 ? '' : 'disabled'} aria-label="Move down">▼</button></div>`).join('')}</div><div class="acts" style="justify-content:flex-start"><button class="btn" id="oc">Check order</button></div><div id="om" style="min-height:1.6em;font-weight:700"></div></div><div class="acts" style="justify-content:flex-start">${back}</div>`;
    gwire();
    const mv = (k, d) => { [list[k], list[k + d]] = [list[k + d], list[k]]; draw(); };
    app.querySelectorAll('[data-u]').forEach(b => b.onclick = () => mv(+b.dataset.u, -1)); app.querySelectorAll('[data-d]').forEach(b => b.onclick = () => mv(+b.dataset.d, 1));
    document.getElementById('oc').onclick = () => { if (list.join('|') === ans.join('|')) { won++; FX.sfx('beep'); document.getElementById('om').textContent = '✓ Correct!'; setTimeout(() => { list = null; if (++i >= 3) fin(); else draw(); }, 800); } else { FX.sfx('hurt'); document.getElementById('om').textContent = 'Not quite. Keep rearranging.'; } };
  };
  const fin = () => { bump(); const coins = won * 8; QB.addCoins(coins); QB.addXP(won * 10); FX.sfx('level'); app.innerHTML = hero('🔢 Put in Order', 'Done!') + `<div class="panel" style="text-align:center"><div class="stats" style="justify-content:center"><span class="pill">Solved <b>${won}/3</b></span><span class="pill">+${coins} 🪙</span></div><div class="acts" style="justify-content:center"><button class="btn" id="again">Play again</button></div></div><div class="acts" style="justify-content:flex-start">${back}</div>`; document.getElementById('again').onclick = order; gwire(); };
  draw();
}

function challenge() {
  const pick = new Set(termSubs().map(s => s.id));
  const draw = () => {
    app.innerHTML = hero('🤝 Challenge a friend', 'You and your friend answer the exact same 10 questions. Take it first, then send the link.') + `<div class="panel">${QB.subjChips(pick)}<div class="acts" style="justify-content:flex-start;margin-top:12px"><button class="btn" id="cgo">Start my challenge</button></div></div><div class="acts" style="justify-content:flex-start">${back}</div>`; gwire();
    app.querySelectorAll('.chip[data-id]').forEach(c => c.onclick = () => { pick.has(c.dataset.id) ? pick.delete(c.dataset.id) : pick.add(c.dataset.id); draw(); });
    document.getElementById('cgo').onclick = () => { const ids = [...pick]; if (!ids.length) return toast('Pick at least one subject.'); const seed = Math.random().toString(36).slice(2, 8); const pool = seededPool(seed, ids); if (pool.length < 10) return toast('Pick subjects with at least 10 questions.'); QB.start(ids, { ...QB.O, count: 0 }, 'quiz', pool, { title: 'Challenge', ch: { seed, sids: ids, their: null, from: '' } }); };
  };
  draw();
}

/* ================= quests extras: login calendar + weekly XP goals ================= */
QB.weeklyXp = () => { const wk = QB.weekKey(), p = QB.prog(); let w = store.get('qb_wk', {}); if (w.wk !== wk) { w = { wk, base: p.xp }; store.set('qb_wk', w); } return Math.max(0, p.xp - w.base); };
const oq = QB.views.quests;
QB.views.quests = function () {
  oq(); const box = document.createElement('div'); app.append(box);
  const paint = () => {
    const d = new Date(), ym = d.getFullYear() + '-' + (d.getMonth() + 1); let c = store.get('qb_cal', {}); if (c.m !== ym) c = { m: ym, d: [] };
    const dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), off = new Date(d.getFullYear(), d.getMonth(), 1).getDay(), today = d.getDate();
    const rew = n => 8 + (Math.min(n, 30) >> 1) + (n % 7 === 0 ? 40 : 0) + (n === dim ? 100 : 0);
    const cells = Array.from({ length: off }, () => '<i class="cl blank"></i>').concat(Array.from({ length: dim }, (_, k) => { const n = k + 1, got = c.d.includes(n); return `<button class="cl ${got ? 'got' : n === today ? 'now' : n < today ? 'miss' : ''}" data-cd="${n}" ${n === today && !got ? '' : 'disabled'} title="Day ${n}: ${rew(n)} coins${n % 7 === 0 ? ' + Streak Freeze' : ''}"><b>${n}</b><small>${got ? '✓' : n % 7 === 0 ? '🎁' : rew(n)}</small></button>`; }));
    const wx = QB.weeklyXp(), wk = QB.weekKey(), wc = store.get('qb_wkc', {}), claimed = wc.wk === wk ? wc.c : [], G = [[200, 30], [500, 70], [1000, 150]];
    box.innerHTML = `<div class="two"><div class="panel"><h2>📅 Login calendar · ${d.toLocaleString(undefined, { month: 'long' })}</h2><p class="sub">Tap today to claim. Every 7th day also gives a Streak Freeze, and the last day of the month gives a big bonus.</p><div class="cal"><b>S</b><b>M</b><b>T</b><b>W</b><b>T</b><b>F</b><b>S</b>${cells.join('')}</div><small class="sub">${c.d.length} day(s) claimed this month</small></div>
    <div class="panel"><h2>🗓 Weekly XP goals</h2><p class="sub">XP earned since Monday: <b>${wx}</b>. These also feed the weekly Ranks board.</p>${G.map(([n, r]) => `<div class="ms"><span>${n} XP</span><div class="mini"><i style="width:${Math.min(100, wx / n * 100)}%"></i></div><button class="btn ${claimed.includes(n) ? 'ghost' : ''}" data-wg="${n}" ${wx >= n && !claimed.includes(n) ? '' : 'disabled'}>${claimed.includes(n) ? 'Claimed' : '+' + r + ' 🪙'}</button></div>`).join('')}</div></div>`;
    box.querySelectorAll('[data-cd]').forEach(b => b.onclick = () => { if (c.d.includes(today)) return; c.d.push(today); store.set('qb_cal', c); const r = rew(today); QB.addCoins(r); QB.addXP(10); if (today % 7 === 0) { const v = store.get('qb_inv', { freeze: 0 }); v.freeze = (v.freeze || 0) + 1; store.set('qb_inv', v); } if (c.d.length >= 7) QB.award('login7'); toast('📅 Day claimed: +' + r + ' 🪙'); FX.sfx('coin'); paint(); });
    box.querySelectorAll('[data-wg]').forEach(b => b.onclick = () => { const n = +b.dataset.wg, g = G.find(x => x[0] === n), w2 = store.get('qb_wkc', {}), cl = w2.wk === wk ? w2.c : []; if (cl.includes(n)) return; store.set('qb_wkc', { wk, c: [...cl, n] }); QB.addCoins(g[1]); toast('🗓 Weekly goal reached: +' + g[1] + ' 🪙'); FX.sfx('level'); paint(); });
  };
  paint();
};

/* ================= accessibility, backup, offline, tabs ================= */
QB.applyTabs = hide => document.querySelectorAll('#nav button').forEach(b => { b.hidden = b.dataset.tab !== 'subjects' && hide.includes(b.dataset.tab); });
QB.accessHtml = s => {
  const sw = (id, on) => `<button class="sw ${on ? 'on' : ''}" data-sw="${id}" role="switch" aria-checked="${!!on}"></button>`, hide = s.hide || [];
  return `<p class="sub">Make the app easier on your eyes and ears, and keep your progress safe.</p>
  <div class="row"><label>Dyslexia-friendly text<small>Wider spacing and a clearer font</small></label>${sw('dys', s.dys)}</div>
  <div class="row"><label>High contrast<small>Pure black background and white borders</small></label>${sw('hc', s.hc)}</div>
  <div class="row"><label>Large answers<small>Bigger question and answer text</small></label>${sw('big', s.big)}</div>
  <div class="row"><label>Sound pack</label><div class="chips">${FX.PACKS.map(k => `<button class="chip ${s.pack === k ? 'on' : ''}" data-pack="${k}">${k}</button>`).join('')}</div></div>
  <div class="row" style="display:block"><label>Tabs to show<small>Hide tabs you do not use. Subjects always stays.</small></label><div class="chips">${[...document.querySelectorAll('#nav button')].map(b => `<button class="chip ${hide.includes(b.dataset.tab) ? '' : 'on'}" data-hide="${b.dataset.tab}" ${b.dataset.tab === 'subjects' ? 'disabled' : ''}>${esc(b.textContent)}</button>`).join('')}</div></div>
  <div class="row"><label>Backup<small>Export or restore all progress: XP, badges, notes, shop, history</small></label><div class="chips"><button class="btn ghost" id="bkx">Export</button><button class="btn ghost" id="bki">Import</button></div></div>
  <div class="row"><label>Offline and install<small>${navigator.onLine ? 'You are online.' : 'You are offline.'} After the first visit the app works without internet.</small></label><button class="btn ghost" id="bkinst">Install</button></div>`;
};
QB.accessBind = (modal, up) => {
  modal.querySelectorAll('[data-pack]').forEach(b => b.onclick = () => { up({ pack: b.dataset.pack }); FX.sfx('beep'); });
  modal.querySelectorAll('[data-hide]').forEach(b => b.onclick = () => { const s = QB.settings(), h = new Set(s.hide || []); h.has(b.dataset.hide) ? h.delete(b.dataset.hide) : h.add(b.dataset.hide); up({ hide: [...h] }); });
  modal.querySelector('#bkinst').onclick = () => QB.install && QB.install();
  modal.querySelector('#bkx').onclick = () => {
    const data = {}; Object.keys(localStorage).filter(k => k.startsWith('qb_')).forEach(k => data[k] = localStorage.getItem(k));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'MyBadQuiz', v: 2, saved: new Date().toISOString(), data })], { type: 'application/json' })); a.download = 'mybadquiz-backup-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); QB.award('backup'); toast('💾 Backup downloaded.');
  };
  modal.querySelector('#bki').onclick = () => {
    const f = document.createElement('input'); f.type = 'file'; f.accept = '.json,application/json';
    f.onchange = () => { const r = new FileReader(); r.onload = () => { try { const j = JSON.parse(r.result); if (j.app !== 'MyBadQuiz' || !j.data) throw 0; const keys = Object.keys(j.data).filter(k => k.startsWith('qb_')); if (!keys.length) throw 0; if (!confirm('Replace the progress on this device with the backup (' + keys.length + ' items)?')) return; Object.keys(localStorage).filter(k => k.startsWith('qb_')).forEach(k => localStorage.removeItem(k)); keys.forEach(k => localStorage.setItem(k, String(j.data[k]))); toast('Backup restored. Reloading…'); setTimeout(() => location.reload(), 700); } catch (e) { toast('That file is not a MyBadQuiz backup.'); } }; r.readAsText(f.files[0]); };
    f.click();
  };
};
QB.applyTabs((QB.settings().hide) || []);
const off = document.createElement('div'); off.id = 'offp'; off.textContent = '📴 Offline. Studying still works.'; off.hidden = navigator.onLine; document.body.append(off);
addEventListener('offline', () => { off.hidden = false; }); addEventListener('online', () => { off.hidden = true; toast('Back online ✅'); });
})();
