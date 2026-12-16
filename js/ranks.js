/* MyBadQuiz – Ranks: leaderboards.
   • "This device": players you have met in online games (works everywhere, no server).
   • "Global": needs a free Firebase Realtime Database URL in config.js (see README). Sharing your stats is OFF by default (Settings → Online & privacy). */
(() => {
const { $, esc, store, toast, app, FX } = QB;
const PICRE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
const baseUrl = () => ((window.MBQ_CONFIG && MBQ_CONFIG.firebaseUrl) || '').trim().replace(/\/$/, '');
const uid = () => { let u = store.get('qb_uid', null); if (!u) { const b = new Uint8Array(16); (window.crypto || { getRandomValues: a => a.forEach((_, i) => a[i] = Math.random() * 256) }).getRandomValues(b); u = Array.from(b, x => 'abcdefghijklmnopqrstuvwxyz0123456789'[x % 36]).join(''); store.set('qb_uid', u); } return u; };
const share = () => !!(store.get('qb_set', {}).lb);
const num = v => Math.max(0, Math.min(1e9, Number(v) || 0));
const mastered = () => Object.values(QB.mas()).filter(r => QB.mlevel(r) === 3).length;
QB.lbStats = () => {
  const p = QB.prog(), st = QB.stats(), boss = store.get('qb_boss', {}), me = QB.me();
  return { n: QB.myName().slice(0, 14), l: QB.lvl(p.xp), x: p.xp, b: Object.values(boss).reduce((n, r) => n + (r.w || 0), 0), r: store.get('qb_rw', 0), m: mastered(), a: st.t >= 30 ? Math.round(st.c / st.t * 100) : 0, e: me.k === 'e' ? me.v : '', f: me.f || 'none', t: (QB.myTitle ? QB.myTitle() : '').slice(0, 30), o: (QB.myBio ? QB.myBio() : '').slice(0, 60), bd: p.badges.length, s: QB.dayStreak(), q: st.t, p: me.k === 'i' ? 1 : 0, cl: QB.myClass ? QB.myClass() : '', w: QB.weeklyXp ? QB.weeklyXp() : 0, wk: QB.weekKey ? QB.weekKey() : '', sb: QB.mySB ? QB.mySB() : '', u: Date.now() };
};
let last = 0, myId = null;
const apiKey = () => ((window.MBQ_CONFIG && MBQ_CONFIG.firebaseApiKey) || '').trim();
/* optional anonymous sign-in (REST) so database rules can bind each entry to its owner */
const authInfo = async () => {
  if (!apiKey()) return null;
  let a = store.get('qb_fbauth', null);
  try {
    if (a && a.exp > Date.now() + 60000) { myId = a.id; return a; }
    if (a && a.rt) {
      const d = await (await fetch('https://securetoken.googleapis.com/v1/token?key=' + apiKey(), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(a.rt) })).json();
      if (d.id_token) { a = { t: d.id_token, rt: d.refresh_token, id: d.user_id, exp: Date.now() + (+d.expires_in || 3600) * 1000 }; store.set('qb_fbauth', a); myId = a.id; return a; }
    }
    const d = await (await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + apiKey(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ returnSecureToken: true }) })).json();
    if (d.idToken) { a = { t: d.idToken, rt: d.refreshToken, id: d.localId, exp: Date.now() + (+d.expiresIn || 3600) * 1000 }; store.set('qb_fbauth', a); myId = a.id; return a; }
  } catch (e) {}
  return null;
};
const meId = () => myId || uid();
const nodeUrl = async () => { const a = await authInfo(); if (apiKey() && !a) return null; return `${baseUrl()}/lb/${a ? a.id : uid()}.json${a ? '?auth=' + encodeURIComponent(a.t) : ''}`; };
QB.lbPush = async force => {
  if (!baseUrl() || !share()) return; if (!force && Date.now() - last < 30000) return; last = Date.now();
  try { const u = await nodeUrl(); if (u) { await fetch(u, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(QB.lbStats()) }); await picSync(u); } } catch (e) {}
};
/* the profile picture lives in its own node (/pic/<id>) so the leaderboard list stays small; it is only fetched when someone opens your profile */
const picHash = d => d ? d.length + ':' + d.slice(-16) : '';
async function picSync(u) {
  const me = QB.me(), want = me.k === 'i' ? me.v : '', h = picHash(want); if (h === store.get('qb_picsent', '')) return;
  const pu = u.replace('/lb/', '/pic/');
  try { const r = want ? await fetch(pu, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(want) }) : await fetch(pu, { method: 'DELETE' }); if (r.ok) store.set('qb_picsent', h); } catch (e) {}
}
const picCache = {};
const getPic = async id => {
  if (!id || !baseUrl() || QB.settings().blockPics) return null; if (id in picCache) return picCache[id]; picCache[id] = null;
  try { const d = await (await fetch(`${baseUrl()}/pic/${encodeURIComponent(id)}.json`)).json(); if (typeof d === 'string' && d.length < 30000 && PICRE.test(d)) picCache[id] = d; } catch (e) {}
  return picCache[id];
};
QB.lbToggle = async on => { if (on) { QB.lbPush(true); toast('Your stats are now visible on the leaderboard.'); } else if (baseUrl()) { try { const u = await nodeUrl(); if (u) { await fetch(u, { method: 'DELETE' }); await fetch(u.replace('/lb/', '/pic/'), { method: 'DELETE' }); store.set('qb_picsent', ''); } } catch (e) {} toast('Your stats were removed from the leaderboard.'); } };

const CATS = [['x', 'XP & level', r => num(r.x) + ' XP · Lv ' + num(r.l)], ['w', 'This week', r => num(r.w) + ' XP this week'], ['b', 'Boss wins', r => num(r.b) + ' 👑'], ['bd', 'Badges', r => num(r.bd) + ' 🏅'], ['s', 'Streak', r => num(r.s) + ' days 🔥'], ['q', 'Answered', r => num(r.q) + ' ✅'], ['r', 'Online wins', r => num(r.r) + ' 🏁'], ['m', 'Mastered', r => num(r.m) + ' 🧠'], ['a', 'Accuracy', r => num(r.a) + '%']];
const S = { cat: 'x', scope: 'global' };
const hofRows = () => {
  const m = {}; store.get('qb_hof', []).forEach(g => g.rows.forEach((r, i) => { const k = r.n; const o = m[k] || (m[k] = { n: k, e: r.e || '', f: r.f || 'none', games: 0, wins: 0, best: 0, x: 0, b: 0, r: 0, m: 0, a: 0, l: 0 }); o.games++; if (i === 0 && g.rows.length > 1) o.wins++; o.best = Math.max(o.best, r.s || 0); o.x = o.wins * 100 + o.games * 10; }));
  return Object.values(m).map(o => ({ ...o, r: o.wins, b: o.best, l: Math.floor(o.x / 200) + 1 }));
};
QB.hofAdd = (mode, rows) => { const h = store.get('qb_hof', []); h.unshift({ d: Date.now(), mode, rows: rows.map(r => ({ n: String(r.name).slice(0, 14), e: r.av && r.av.k === 'e' ? r.av.v : '', f: (r.av && r.av.f) || 'none', s: r.score != null ? r.score : r.dmg || 0 })) }); store.set('qb_hof', h.slice(0, 60)); };

let seq = 0;
QB.viewRanks = async () => {
  const my = ++seq, url = baseUrl(), mine = QB.lbStats();
  app.innerHTML = `<section class="hero"><h1>Leaderboards</h1><p>See how you stack up. Your stats are private unless you choose to share them.</p></section>
  <div class="toolbar"><div class="subtabs">${[['global', '🌍 Global'], ['friends', '👥 Friends'], ['class', '🏫 Class'], ['local', '📱 This device']].map(([k, t]) => `<button class="${S.scope === k ? 'on' : ''}" data-sc="${k}">${t}</button>`).join('')}</div>
  ${S.scope !== 'local' ? `<div class="subtabs">${CATS.map(([k, t]) => `<button class="${S.cat === k ? 'on' : ''}" data-ct="${k}">${t}</button>`).join('')}</div>` : ''}
  <label class="shr"><button class="sw ${share() ? 'on' : ''}" id="shsw" role="switch" aria-checked="${share()}"></button> Share my stats</label></div>
  <div id="lbb"><div class="empty">Loading…</div></div>`;
  app.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => { S.scope = b.dataset.sc; QB.viewRanks(); });
  app.querySelectorAll('[data-ct]').forEach(b => b.onclick = () => { S.cat = b.dataset.ct; QB.viewRanks(); });
  $('#shsw').onclick = () => { const s = store.get('qb_set', {}); store.set('qb_set', { ...s, lb: !s.lb }); QB.lbToggle(!s.lb); QB.viewRanks(); };
  const box = $('#lbb'); let rows = [], note = '';
  if (S.scope === 'local') { rows = hofRows(); note = rows.length ? '' : 'Play an online game with friends and everyone you meet shows up here.'; }
  else if (!url) note = 'The global board is not set up yet. The person hosting this site can enable it with a free Firebase database (see README → Global leaderboard). Until then, use the "This device" board.';
  else { QB.lbPush(true); try { const d = await (await fetch(`${url}/lb.json`)).json(); rows = Object.entries(d || {}).map(([id, v]) => ({ ...v, _id: id, w: v && v.wk === QB.weekKey() ? num(v.w) : 0 }));
    if (S.scope === 'friends') { const fl = store.get('qb_friends', []); rows = rows.filter(r => fl.includes(r._id) || r._id === meId()); note = rows.length > 1 ? '' : 'Open a player\'s profile and tap Add friend. They show up here.'; }
    else if (S.scope === 'class') { const cc = QB.myClass(); if (!cc) { rows = []; note = 'Set a class / group code in your Profile. Everyone with the same code appears here.'; } else { rows = rows.filter(r => r.cl === cc); note = rows.length > 1 ? '' : 'Share the code ' + cc + ' with your classmates and turn on Share my stats.'; } }
    else if (!rows.length) note = 'Nobody has shared their stats yet. Be the first!'; } catch (e) { note = 'Could not load the global leaderboard. Check your connection.'; } }
  if (my !== seq || !document.body.contains(box)) return; /* a newer tab click replaced this view */
  const cat = S.scope === 'local' ? [['r', 'Online wins', r => num(r.wins) + ' wins · ' + num(r.games) + ' games · best ' + num(r.best)]] : CATS, c = (cat.find(x => x[0] === S.cat) || cat[0]);
  if (S.scope !== 'local' && (c[0] === 'a' || c[0] === 'w')) rows = rows.filter(r => num(r[c[0]]) > 0);
  rows = rows.filter(r => r && r.n).sort((a, b) => S.scope === 'local' ? (b.wins - a.wins) || (b.best - a.best) : num(b[c[0]]) - num(a[c[0]]) || num(b.x) - num(a.x)).slice(0, 50);
  const medal = ['🥇', '🥈', '🥉'];
  box.innerHTML = (rows.length ? `<div class="lb">${rows.map((r, i) => `<div role="button" tabindex="0" data-i="${i}" class="lbr ${r.n === mine.n && S.scope === 'local' || r._id === meId() ? 'me' : ''}" style="animation-delay:${Math.min(i, 14) * 35}ms"><span class="rk">${medal[i] || i + 1}</span><span class="lav">${QB.avatar({ k: 'e', v: r.e || '🙂', f: r.f }, 34)}</span><b>${esc(String(r.n).slice(0, 14))}${r.n === 'MyBadNixe' ? ' ✨' : ''}</b><span class="rs">${esc(c[2](r))}</span></div>`).join('')}</div>` : '') + (note ? `<div class="empty">${esc(note)}</div>` : '') +
    `<div class="panel" style="margin-top:16px"><h3 style="font-size:1.1rem">Your stats ${share() ? '' : '<small style="color:var(--mut)">(private)</small>'}</h3><div class="stats"><span class="pill">Lv <b>${mine.l}</b></span><span class="pill"><b>${mine.x}</b> XP</span><span class="pill">Boss wins <b>${mine.b}</b></span><span class="pill">Online wins <b>${mine.r}</b></span><span class="pill">Mastered <b>${mine.m}</b></span><span class="pill">Accuracy <b>${mine.a}%</b></span><span class="pill">Badges <b>${mine.bd}</b></span><span class="pill">Streak <b>${mine.s}</b></span></div><div class="acts" style="justify-content:flex-start;margin-top:12px"><button class="btn ghost" id="prevme">👁 Preview my public profile</button></div></div>`;
  const open = (r, i) => openProf(r, i + 1, mine);
  box.querySelectorAll('.lbr').forEach(el => { const r = rows[+el.dataset.i]; if (!r) return; el.onclick = () => open(r, +el.dataset.i); el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(r, +el.dataset.i); } }; });
  const pv = $('#prevme'); if (pv) pv.onclick = () => openProf({ ...mine, _id: meId() }, 0, mine);
  /* load the real pictures of the first rows in the background */
  if (S.scope !== 'local') (async () => { const els = [...box.querySelectorAll('.lbr')].slice(0, 15); for (const el of els) { const r = rows[+el.dataset.i]; if (!r || !r.p || !r._id) continue; const d = await getPic(r._id); if (d && document.body.contains(el)) el.querySelector('.lav').innerHTML = QB.avatar({ k: 'i', v: d, f: r.f }, 34); } })();
};

const RX = { a: '👏', b: '🔥', c: '💪', d: '🎉' };
const authQ = async () => { if (!apiKey()) return ''; const a = await authInfo(); return a ? '?auth=' + encodeURIComponent(a.t) : null; };
async function loadRx(id) { try { const d = await (await fetch(`${baseUrl()}/rx/${encodeURIComponent(id)}.json`)).json(); return d && typeof d === 'object' ? d : {}; } catch (e) { return {}; } }
async function profExtras(r, isMe, local) {
  const sb = String(r.sb || '').split(',').filter(k => QB.BADGES[k]).slice(0, 3), h2 = document.querySelector('.prof .pcard h2');
  if (h2 && sb.length) h2.insertAdjacentHTML('afterend', `<div class="showc" title="Showcase badges">${sb.map(k => `<span title="${esc(QB.BADGES[k][1])}">${QB.BADGES[k][0]}</span>`).join('')}</div>`);
  if (isMe || local || !r._id) return;
  const row = $('#rxrow'), fb = $('#pfr'); if (!row || !fb) return;
  const paintF = () => { const on = store.get('qb_friends', []).includes(r._id); fb.textContent = on ? '✓ Friend · tap to remove' : '➕ Add friend'; fb.className = 'btn ' + (on ? 'ghost' : ''); };
  paintF(); fb.onclick = () => { let l = store.get('qb_friends', []); if (l.includes(r._id)) l = l.filter(x => x !== r._id); else { l = [...l, r._id].slice(-100); QB.award('social'); } store.set('qb_friends', l); paintF(); };
  if (!baseUrl()) return; if (apiKey()) await authInfo();
  const rx = await loadRx(r._id);
  const draw = () => {
    const cnt = {}, me = meId(); Object.values(rx).forEach(v => { if (RX[v]) cnt[v] = (cnt[v] || 0) + 1; });
    if (!document.body.contains(row)) return;
    row.innerHTML = Object.entries(RX).map(([k, e]) => `<button class="rx ${rx[me] === k ? 'on' : ''}" data-k="${k}" aria-label="React ${e}">${e} <b>${cnt[k] || 0}</b></button>`).join('');
    row.querySelectorAll('.rx').forEach(b => b.onclick = async () => {
      const k = b.dataset.k, q = await authQ(); if (q === null) return toast('Could not sign in to react right now.');
      const mid = meId(), url = `${baseUrl()}/rx/${encodeURIComponent(r._id)}/${encodeURIComponent(mid)}.json${q}`;
      try { if (rx[mid] === k) { await fetch(url, { method: 'DELETE' }); delete rx[mid]; } else { const res = await fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(k) }); if (!res.ok) throw 0; rx[mid] = k; QB.award('reacted'); } draw(); }
      catch (e) { toast('Reaction failed. Re-publish the database rules (see README).'); }
    });
  };
  draw();
}
const ago = t => { const m = Math.max(0, Math.round((Date.now() - num(t)) / 60000)); return !t ? 'unknown' : m < 2 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : Math.round(m / 1440) + ' days ago'; };
const tier = l => l >= 20 ? ['💎', 'Diamond'] : l >= 15 ? ['🔷', 'Platinum'] : l >= 10 ? ['🥇', 'Gold'] : l >= 5 ? ['🥈', 'Silver'] : ['🥉', 'Bronze'];
function openProf(r, rank, mine) {
  const { modal, close } = QB, local = S.scope === 'local' && !r._id, isMe = !!r._id && r._id === meId(), t = tier(num(r.l)), me = QB.me();
  const pill = (k, v) => `<span class="pill">${k} <b>${v}</b></span>`;
  const cmp = [['Level', 'l'], ['XP', 'x'], ['Boss wins', 'b'], ['Online wins', 'r'], ['Mastered', 'm'], ['Accuracy', 'a'], ['Badges', 'bd'], ['Streak', 's'], ['Answered', 'q']];
  modal.hidden = false;
  modal.innerHTML = `<div class="sheet prof" role="dialog" aria-modal="true" aria-label="Player profile"><div class="pcard"><div class="pav" id="pav">${QB.avatar({ k: 'e', v: r.e || '🙂', f: r.f }, 104)}</div>
    <h2>${esc(String(r.n).slice(0, 14))}${r.n === 'MyBadNixe' ? ' ✨' : ''}</h2>${r.t ? `<em class="ttl">${esc(String(r.t).slice(0, 30))}</em>` : ''}${r.o ? `<p class="bio">“${esc(String(r.o).slice(0, 60))}”</p>` : ''}
    <div class="stats" style="justify-content:center">${local ? pill('Games', num(r.games)) + pill('Wins', num(r.wins)) + pill('Best score', num(r.best)) : (rank ? pill('Rank', '#' + rank) : '') + pill('Tier', t[0] + ' ' + t[1]) + pill('Level', num(r.l)) + pill('XP', num(r.x))}</div>
    ${local ? '' : `<div class="mini" title="Progress to next level"><i style="width:${(num(r.x) % 200) / 2}%"></i></div>
    <div class="stats" style="justify-content:center">${pill('Boss wins', num(r.b) + ' 👑') + pill('Online wins', num(r.r) + ' 🏁') + pill('Mastered', num(r.m) + ' 🧠') + (num(r.a) ? pill('Accuracy', num(r.a) + '%') : '') + pill('Badges', num(r.bd) + ' 🏅') + pill('Streak', num(r.s) + ' 🔥') + pill('Answered', num(r.q))}</div>
    <small class="sub">Last active: ${ago(r.u)}</small>`}</div>
    ${local || isMe ? '' : `<table class="cmp"><thead><tr><th></th><th>${esc(String(r.n).slice(0, 14))}</th><th>You</th></tr></thead><tbody>${cmp.map(([k, f]) => { const a = num(r[f]), b = num(mine[f]); return `<tr><td>${k}</td><td class="${a > b ? 'win' : ''}">${a}${f === 'a' ? '%' : ''}</td><td class="${b > a ? 'win' : ''}">${b}${f === 'a' ? '%' : ''}</td></tr>`; }).join('')}</tbody></table>`}
    ${isMe || local || !r._id ? '' : `<div class="rxrow" id="rxrow"></div><div class="acts" style="justify-content:center"><button class="btn ghost" id="pfr">➕ Add friend</button></div>`}
    <div class="acts"><button class="btn" id="pcl">Close</button></div></div>`;
  $('#pcl').onclick = () => close();
  profExtras(r, isMe, local);
  const setPic = d => { const el = $('#pav'); if (el && d) el.innerHTML = QB.avatar({ k: 'i', v: d, f: r.f }, 104); };
  if (isMe) { if (me.k === 'i') setPic(me.v); } else if (r.p && r._id) getPic(r._id).then(setPic);
}
})();
