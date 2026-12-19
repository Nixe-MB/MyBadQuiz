/* MyBadQuiz – profile: avatar (emoji or your own photo), coins, daily quests, shop (ship skins + avatar frames), boss trophies. */
(() => {
const { $, esc, store, toast, modal, close, FX, app, lvl, prog } = QB;
const EMO = ['🦊', '🐺', '🦝', '🦥', '🦦', '🐳', '🦈', '🐢', '🦋', '🐝', '🍄', '🌵', '🍕', '🍩', '☕', '⚽', '🏀', '🎸', '🎲', '🧩', '📚', '💻', '🛰️', '🧬', '🔭', '⚙️', '🛠️', '🔋', '🐼', '🐸', '🐙', '🦄', '🐯', '🐵', '🐶', '🐱', '🦁', '🐨', '🐰', '🐻', '🦉', '🐧', '🦖', '🐲', '🤖', '👾', '👽', '🥷', '🧙', '🦸', '🎃', '🔥', '⚡', '🌟', '💎', '🚀', '🎮', '🧠', '🎧'];
const SHIPS = [
  { id: 'classic', name: 'Classic', color: null, shape: 'delta', cost: 0 },
  { id: 'dart', name: 'Neon Dart', color: '#ff5fd2', shape: 'dart', cost: 80 },
  { id: 'twin', name: 'Gold Twin', color: '#ffd166', shape: 'twin', cost: 150 },
  { id: 'ghost', name: 'Ghost Wing', color: '#cfe0ff', shape: 'delta', cost: 220 },
  { id: 'void', name: 'Void Runner', color: '#a06bff', shape: 'dart', cost: 280 },
  { id: 'phoenix', name: 'Phoenix', color: '#ff7a3d', shape: 'twin', cost: 360 },
  { id: 'emerald', name: 'Emerald Dart', color: '#3ddc97', shape: 'dart', cost: 300 },
  { id: 'comet', name: 'Ice Comet', color: '#4fd1ff', shape: 'delta', cost: 420 },
  { id: 'inferno', name: 'Inferno Twin', color: '#ff3b30', shape: 'twin', cost: 500 },
  { id: 'aurora', name: 'Aurora', color: '#7cf5c9', shape: 'dart', cost: 640 },
  { id: 'royal', name: 'Royal Crown', color: '#ffd700', shape: 'twin', cost: 750 },
  { id: 'hydro', name: 'Hydro Jet', color: '#35d0ff', shape: 'delta', cost: 340 },
  { id: 'solar', name: 'Solar Flare', color: '#ffd23f', shape: 'dart', cost: 380 },
  { id: 'stealth', name: 'Stealth', color: '#8892a6', shape: 'dart', cost: 450 },
  { id: 'nebula', name: 'Nebula', color: '#b58cff', shape: 'twin', cost: 560 },
  { id: 'bloom', name: 'Pink Bloom', color: '#ff7ab6', shape: 'twin', cost: 610 }
];
/* a live preview of a ship skin (same designs as the boss arena) */
QB.shipSvg = (sk, size = 46, flame) => window.ShipArt ? ShipArt.svg({ ...sk, flame: flame === undefined ? QB.skin().flame : flame }, size) : '';
const TITLES = [
  { id: 'none', name: 'No title', cost: 0 }, { id: 'rookie', name: '🌱 Rookie Reviewer', cost: 40 }, { id: 'night', name: '🌙 Night Crawler', cost: 80 },
  { id: 'bug', name: '🐛 Bug Hunter', cost: 120 }, { id: 'circuit', name: '⚡ Circuit Breaker', cost: 180 }, { id: 'slayer', name: '⚔️ Exam Slayer', cost: 260 },
  { id: 'sage', name: '📜 Handout Sage', cost: 340 }, { id: 'bode', name: '📈 Bode Master', cost: 220 }, { id: 'cutter', name: '💹 Cost Cutter', cost: 220 }, { id: 'loopw', name: '🎛️ Loop Whisperer', cost: 260 }, { id: 'frost', name: '❄️ Frost Walker', cost: 120, ev: 'winter' }, { id: 'pumpk', name: '🎃 Pumpkin Lord', cost: 120, ev: 'halloween' }, { id: 'heartb', name: '💘 Heartbreaker', cost: 120, ev: 'valentine' }, { id: 'legend', name: '👑 Living Legend', cost: 700 }
];
const TRAILS = [{ id: 'default', name: 'Theme color', col: '', cost: 0 }, { id: 'gold', name: 'Gold dust', col: '#ffd166', cost: 60 }, { id: 'pink', name: 'Bubblegum', col: '#ff7ad9', cost: 60 }, { id: 'ice', name: 'Frost', col: '#7fe0ff', cost: 80 }, { id: 'lime', name: 'Toxic lime', col: '#9dff2e', cost: 80 }, { id: 'fire', name: 'Embers', col: '#ff7a3d', cost: 100 }, { id: 'rainbow', name: 'Rainbow', col: 'rainbow', cost: 160 }];
const FLAMES = [{ id: 'default', name: 'Classic fire', col: '', cost: 0 }, { id: 'blue', name: 'Ion blue', col: '#4fd1ff', cost: 80 }, { id: 'green', name: 'Toxic green', col: '#7dff8a', cost: 80 }, { id: 'pink', name: 'Plasma pink', col: '#ff7ad9', cost: 100 }, { id: 'violet', name: 'Void violet', col: '#b58cff', cost: 120 }, { id: 'gold', name: 'Solar gold', col: '#ffd23f', cost: 120 }, { id: 'white', name: 'Pure white', col: '#ffffff', cost: 140 }];
const BOOSTS = [
  { id: 'xp2', name: '⚡ Double XP · 30 min', info: 'All XP you earn counts twice. Buying again adds 30 more minutes.', cost: 120 },
  { id: 'freeze', name: '🧊 Streak Freeze', info: 'Automatically saves your day streak if you miss exactly one day.', cost: 180 },
  { id: 'chest', name: '🎁 Lucky Chest', info: 'Opens at once: 30 to 250 coins, with a small chance of a 400 coin jackpot.', cost: 90 }
];
const FRAMES = Frames.list.filter(f => f.cost >= 0);
const QUESTS = [
  { id: 'answer20', t: 'Answer 20 questions', ev: 'answer', n: 20, xp: 30, c: 15 }, { id: 'correct15', t: 'Get 15 correct answers', ev: 'correct', n: 15, xp: 35, c: 15 },
  { id: 'answer40', t: 'Answer 40 questions', ev: 'answer', n: 40, xp: 50, c: 25 }, { id: 'correct30', t: 'Get 30 correct answers', ev: 'correct', n: 30, xp: 55, c: 25 }, { id: 'streak10', t: 'Reach a 10-answer streak', ev: 'streak', max: true, n: 10, xp: 70, c: 35 },
  { id: 'game3', t: 'Play 3 mini-games', ev: 'game', n: 3, xp: 35, c: 18 }, { id: 'focus1', t: 'Finish a Focus session', ev: 'focus', n: 1, xp: 40, c: 20 }, { id: 'note1', t: 'Write a study note', ev: 'note', n: 1, xp: 20, c: 10 }, { id: 'tool1', t: 'Use a Toolbox calculator', ev: 'tool', n: 1, xp: 20, c: 10 },
  { id: 'streak5', t: 'Reach a 5-answer streak', ev: 'streak', max: true, n: 5, xp: 40, c: 20 }, { id: 'quiz', t: 'Finish a quiz', ev: 'quiz', n: 1, xp: 25, c: 12 },
  { id: 'quiz80', t: 'Score 80%+ on a quiz of 10+ questions', ev: 'quiz80', n: 1, xp: 50, c: 25 }, { id: 'bossWin', t: 'Defeat a boss', ev: 'bossWin', n: 1, xp: 60, c: 30 },
  { id: 'race', t: 'Finish an online race', ev: 'race', n: 1, xp: 50, c: 25 }, { id: 'cards', t: 'Review 15 flashcards', ev: 'card', n: 15, xp: 30, c: 15 }
];
const getSet = () => store.get('qb_set', {});
const putSet = o => store.set('qb_set', { ...getSet(), ...o });
const eq = () => ({ ship: 'classic', frame: 'none', title: 'none', trail: 'default', flame: 'default', ...store.get('qb_eq', {}) });
const own = () => { if (QB.nixe()) return { ship: SHIPS.map(x => x.id), frame: Frames.ids, title: TITLES.map(x => x.id), trail: TRAILS.map(x => x.id), flame: FLAMES.map(x => x.id) }; const o = store.get('qb_own', {}); return { ship: ['classic', ...(o.ship || [])], frame: ['none', ...(o.frame || [])], title: ['none', ...(o.title || [])], trail: ['default', ...(o.trail || [])], flame: ['default', ...(o.flame || [])] }; };
const applyTrail = () => { const t = TRAILS.find(x => x.id === eq().trail); if (window.FX && FX.setTrailColor) FX.setTrailColor(t && own().trail.includes(t.id) ? t.col : ''); };
setTimeout(applyTrail, 0);
const inv = () => ({ freeze: 0, ...store.get('qb_inv', {}) });
QB.xpMult = () => Date.now() < store.get('qb_xpb', 0) ? 2 : 1;
QB.useFreeze = () => { const v = inv(); if (v.freeze > 0) { v.freeze--; store.set('qb_inv', v); setTimeout(() => toast('🧊 Streak Freeze saved your day streak!'), 400); return true; } return false; };
QB.myTitle = () => { const t = TITLES.find(x => x.id === eq().title); return t && t.id !== 'none' && own().title.includes(t.id) ? t.name : ''; };
const coins = () => store.get('qb_coins', 0);
const today = () => QB.dkey();

/* ---------- avatar ---------- */
QB.me = () => { const a = getSet().avatar || { k: 'e', v: '🦊' }; let f = eq().frame; if (f === 'nixe' && !QB.nixe()) f = 'none'; return { ...a, f }; };
QB.nixe = () => QB.myName() === 'MyBadNixe';
QB.myClass = () => String(getSet().cls || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 12);
QB.mySB = () => { const have = QB.prog().badges; return (getSet().sb || []).filter(k => have.includes(k)).slice(0, 3).join(',').slice(0, 40); };
QB.myBio = () => (getSet().bio || '').trim().slice(0, 60);
QB.myName = () => (getSet().name || '').trim() || 'Player';
QB.cleanAvatar = a => {
  if (!a || typeof a !== 'object') return { k: 'e', v: '🙂' };
  const f = Frames.ids.includes(a.f) ? a.f : 'none';
  if (a.k === 'i' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(a.v || '') && a.v.length < 30000) return { k: 'i', v: a.v, f };
  return { k: 'e', v: String(a.v || '🙂').slice(0, 4), f };
};
QB.avatar = (a, px = 40) => {
  a = QB.cleanAvatar(a); const framed = a.f && a.f !== 'none' && window.Frames, nb = framed ? ' nb' : '';
  const core = a.k === 'i' ? `<img class="av${nb}" src="${a.v}" alt="" width="${px}" height="${px}" style="width:${px}px;height:${px}px">`
    : `<span class="av${nb}" style="width:${px}px;height:${px}px;font-size:${Math.round(px * .58)}px">${esc(a.v)}</span>`;
  return framed ? `<span class="avw" style="width:${px}px;height:${px}px;margin:${Math.round(px * .2)}px">${core}${Frames.svg(a.f)}</span>` : core;
};
const paintPf = () => {
  const b = $('#pf');
  if (b) { const p = prog(), need = 200, pc = (p.xp % need) / need, C = 2 * Math.PI * 17; b.innerHTML = `<svg class="xpring" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="var(--bd)" stroke-width="3"/><circle cx="20" cy="20" r="17" fill="none" stroke="var(--c)" stroke-width="3" stroke-linecap="round" stroke-dasharray="${(C * pc).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 20 20)"/></svg>${QB.avatar({ ...QB.me(), f: 'none' }, 26)}<i class="lvb">${lvl(p.xp)}</i>`; b.title = `Level ${lvl(p.xp)} · ${p.xp % need}/${need} XP`; }
  const h = $('#coinh b'); if (h) h.textContent = QB.nixe() ? '∞' : coins();
};
QB.paintPf = paintPf;
QB.heroUser = () => { const p = prog(); return `<div class="me">${QB.avatar(QB.me(), 54)}<div><b>${esc(QB.myName())}</b>${QB.myTitle() ? `<em class="ttl">${esc(QB.myTitle())}</em>` : ''}<small>Level ${lvl(p.xp)} · 🪙 <span data-count="${coins()}">${coins()}</span> coins</small></div><button class="btn ghost" id="pfb" style="margin-left:auto">Profile</button></div>`; };
function fromFile(file, cb) {
  const r = new FileReader();
  r.onload = () => { const img = new Image(); img.onload = () => { const S = 96, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), m = Math.min(img.width, img.height); x.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, S, S); cb(c.toDataURL('image/jpeg', .8)); }; img.onerror = () => toast('Could not read that image.'); img.src = r.result; };
  r.readAsDataURL(file);
}
function openProfile() {
  const paint = () => {
    const a = getSet().avatar || { k: 'e', v: '🦊' }, o = own(), e = eq();
    modal.hidden = false;
    modal.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><h2>Your profile</h2><p class="sub">Shown in races, boss raids and on your score card.</p>
    <div class="me" style="margin-bottom:12px">${QB.avatar(QB.me(), 64)}<div><input class="search" id="pn" style="margin:0 0 6px;width:220px" maxlength="14" placeholder="Display name" value="${esc(getSet().name || '')}"><input class="search" id="pbio" style="margin:0 0 6px;width:220px" maxlength="60" placeholder="Short bio / status (shown in Ranks)" value="${esc(getSet().bio || '')}"><input class="search" id="pcls" style="margin:0;width:220px;text-transform:uppercase" maxlength="12" placeholder="Class / group code (optional)" value="${esc(getSet().cls || '')}"></div></div>
    <label class="sub" style="display:block;margin-bottom:6px">Pick an avatar</label>
    <div class="avgrid">${EMO.map(m => `<button class="avb ${a.k === 'e' && a.v === m ? 'on' : ''}" data-e="${m}">${m}</button>`).join('')}</div>
    <div class="acts" style="justify-content:flex-start;margin-top:10px"><button class="btn ghost" id="up">📷 Upload your own photo</button>${a.k === 'i' ? '<button class="btn ghost" id="rm">Remove photo</button>' : ''}<input type="file" id="uf" accept="image/*" hidden></div>
    <p class="sub" style="font-size:.8rem">Photos are cropped to a small square and stay on your device. They are only shared with people in a room you join, and they appear on your Ranks profile only if you turn on "Share my stats".</p>
    <div class="row" style="display:block"><label>Avatar frame<small>Buy more in the Shop</small></label><div class="fgrid">${FRAMES.concat(QB.nixe() ? [Frames.list.find(f => f.id === 'nixe')] : []).filter(f => o.frame.includes(f.id)).map(f => `<button class="fbtn ${e.frame === f.id ? 'on' : ''}" data-f="${f.id}" title="${f.name}">${QB.avatar({ ...QB.me(), f: f.id }, 42)}<small>${f.name}</small></button>`).join('')}</div></div>
    <div class="row" style="display:block"><label>Showcase badges<small>Pick up to 3. They show on your Ranks profile.</small></label><div class="chips">${QB.prog().badges.length ? QB.prog().badges.map(k => `<button class="chip ${(getSet().sb || []).includes(k) ? 'on' : ''}" data-sb="${k}" title="${esc(QB.BADGES[k] ? QB.BADGES[k][1] : k)}">${QB.BADGES[k] ? QB.BADGES[k][0] : '🏅'}</button>`).join('') : '<small class="sub">Earn a badge first.</small>'}</div></div>
    <div class="acts"><button class="btn" id="ok">Done</button></div></div>`;
    modal.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { putSet({ avatar: { k: 'e', v: b.dataset.e } }); FX.sfx('equip'); paintPf(); paint(); });
    modal.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { store.set('qb_eq', { ...eq(), frame: b.dataset.f }); FX.sfx('equip'); paintPf(); paint(); });
    $('#pcls').onchange = ev => { const v = ev.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 12); ev.target.value = v; putSet({ cls: v }); toast(v ? 'Class code set: ' + v : 'Class code cleared'); };
    modal.querySelectorAll('[data-sb]').forEach(b => b.onclick = () => { let l = getSet().sb || []; const k = b.dataset.sb; l = l.includes(k) ? l.filter(x => x !== k) : [...l, k].slice(-3); putSet({ sb: l }); if (l.length >= 3) QB.award('showcase'); FX.sfx('equip'); paint(); });
    $('#pbio').onchange = ev => { putSet({ bio: ev.target.value.trim().slice(0, 60) }); };
    $('#pn').onchange = ev => { putSet({ name: ev.target.value.trim().slice(0, 14) }); };
    $('#up').onclick = () => $('#uf').click();
    $('#uf').onchange = ev => { const f = ev.target.files[0]; if (f) fromFile(f, d => { putSet({ avatar: { k: 'i', v: d } }); FX.sfx('equip'); paintPf(); paint(); }); };
    const rm = $('#rm'); if (rm) rm.onclick = () => { putSet({ avatar: { k: 'e', v: '🦊' } }); paintPf(); paint(); };
    $('#ok').onclick = () => { close(); const t = $('.hero .me'); if (t) QB.go('subjects'); };
  };
  paint();
}
document.addEventListener('click', e => { if (e.target.closest('#pf') || e.target.closest('#pfb')) openProfile(); });

/* ---------- coins + quests (daily + weekly) ---------- */
const WEEKLY = [
  { id: 'w_answer150', t: 'Answer 150 questions this week', ev: 'answer', n: 150, xp: 150, c: 80 }, { id: 'w_boss3', t: 'Defeat 3 bosses this week', ev: 'bossWin', n: 3, xp: 200, c: 120 },
  { id: 'w_quiz5', t: 'Finish 5 quizzes this week', ev: 'quiz', n: 5, xp: 120, c: 70 }, { id: 'w_race2', t: 'Finish 2 online games this week', ev: 'race', n: 2, xp: 160, c: 100 }, { id: 'w_game10', t: 'Play 10 mini-games this week', ev: 'game', n: 10, xp: 120, c: 70 }, { id: 'w_focus3', t: 'Finish 3 Focus sessions this week', ev: 'focus', n: 3, xp: 130, c: 75 }, { id: 'w_cards40', t: 'Review 40 flashcards this week', ev: 'card', n: 40, xp: 100, c: 60 }
];
QB.weekKey = () => weekKey();
const weekKey = () => { const d = new Date(); const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return t.getUTCFullYear() + '-W' + Math.ceil(((t - y0) / 864e5 + 1) / 7); };
const seeded = key => { let seed = [...key].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 11); return () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296; };
const pickIds = (list, key, n) => { const rnd = seeded(key); return list.map(q => [rnd(), q.id]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]); };
const COIN_FIX = n => { store.set('qb_coins', coins() + n); const c = $('#coinv'); if (c) c.textContent = coins(); const hc = document.querySelector('.hero .me small [data-count]'); if (hc) { hc.dataset.count = coins(); hc.textContent = coins(); } const h = $('#coinh b'); if (h) { h.textContent = QB.nixe() ? '∞' : coins(); const p = h.parentElement; p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); } };
QB.addCoins = n => { if (n) COIN_FIX(n); };
function qstate(kind) {
  const key = kind === 'w' ? 'qb_wq' : 'qb_quest', stamp = kind === 'w' ? weekKey() : today(), list = kind === 'w' ? WEEKLY : QUESTS;
  let s = store.get(key, null);
  if (!s || (s.date || s.week) !== stamp) { s = { [kind === 'w' ? 'week' : 'date']: stamp, ids: pickIds(list, stamp, kind === 'w' ? 2 : 3), prog: {}, claimed: {} }; store.set(key, s); }
  return s;
}
QB.ev = (name, n = 1) => {
  if (name === 'correct') QB.addCoins(1);
  [['d', QUESTS, 'qb_quest'], ['w', WEEKLY, 'qb_wq']].forEach(([k, list, key]) => {
    const s = qstate(k); let ch = false;
    s.ids.forEach(id => {
      const q = list.find(x => x.id === id); if (!q || q.ev !== name) return;
      const b = s.prog[id] || 0, v = Math.min(q.max ? Math.max(b, n) : b + n, q.n);
      if (v !== b) { s.prog[id] = v; ch = true; if (b < q.n && v >= q.n) { toast('✅ ' + (k === 'w' ? 'Weekly' : 'Daily') + ' quest complete: ' + q.t); FX.sfx('level'); } }
    });
    if (ch) store.set(key, s);
  });
};
QB.arenaBar = () => `<div class="stats" style="margin:0 0 18px"><span class="pill">🪙 <b id="coinv">${coins()}</b> coins</span><button class="btn ghost" id="shopb">🛍️ Shop</button><button class="btn ghost" id="pfb">${QB.avatar(QB.me(), 22)} Profile</button></div>`;
const questBlock = (kind, title, sub) => {
  const s = qstate(kind), list = kind === 'w' ? WEEKLY : QUESTS;
  return `<div class="panel quests"><h2 style="font-size:1.3rem">${title}</h2><p class="sub" style="margin-bottom:12px">${sub}</p>${s.ids.map(id => {
    const q = list.find(x => x.id === id), p = s.prog[id] || 0, done = p >= q.n, got = s.claimed[id];
    return `<div class="qrow ${done ? 'done' : ''}"><div class="grow"><b>${esc(q.t)}</b><div class="mini"><i style="width:${p / q.n * 100}%"></i></div><small>${p}/${q.n} · reward ${q.xp} XP + ${q.c} 🪙</small></div>
    <button class="btn ${done && !got ? '' : 'ghost'}" data-claim="${kind}:${id}" ${done && !got ? '' : 'disabled'}>${got ? 'Claimed' : done ? 'Claim' : 'In progress'}</button></div>`;
  }).join('')}</div>`;
};
QB.questsHtml = () => `<div class="two">${questBlock('d', 'Daily quests', 'Fresh every day. Claim rewards for XP and coins.')}${questBlock('w', 'Weekly quests', 'Bigger goals, bigger rewards. Resets every Monday.')}</div>`;
QB.bindQuests = () => {
  const sb = $('#shopb'); if (sb) sb.onclick = () => openShop();
  app.querySelectorAll('[data-claim]').forEach(b => b.onclick = () => {
    const [k, id] = b.dataset.claim.split(':'), s = qstate(k), q = (k === 'w' ? WEEKLY : QUESTS).find(x => x.id === id); if (!q || s.claimed[id] || (s.prog[id] || 0) < q.n) return;
    s.claimed[id] = 1; store.set(k === 'w' ? 'qb_wq' : 'qb_quest', s); QB.addXP(q.xp); QB.addCoins(q.c); FX.sfx('claim'); FX.confetti(); toast(`+${q.xp} XP, +${q.c} coins`); QB.go('arena');
  });
};
/* daily login bonus (grows with your streak) */
(() => {
  const dl = store.get('qb_login', { d: '', n: 0 }), t = today(); if (dl.d === t) return;
  const y = QB.dkey(new Date(Date.now() - 864e5)), n = dl.d === y ? dl.n + 1 : 1, extra = { 3: 50, 7: 150, 14: 300, 30: 600 }[n] || 0, bonus = 10 + Math.min(n, 7) * 5 + extra;
  store.set('qb_login', { d: t, n }); setTimeout(() => { QB.addCoins(bonus); toast(`🎁 Daily bonus: +${bonus} coins (day ${n} in a row${extra ? ', milestone!' : ''})`); FX.sfx('coin'); }, 1200);
})();
QB.earnHtml = () => `<h3 style="margin:14px 0 6px">Ways to earn coins</h3><ul class="earn"><li>🎁 Daily login bonus, bigger every day in a row</li><li>✅ Claim daily and weekly quests</li><li>🎯 +1 per correct answer, +8 to +20 per finished quiz</li><li>💯 +30 for a perfect score, +20 for the daily challenge</li><li>👑 +40 for beating a boss, +60 the first time for each boss</li><li>🏅 +25 for every badge, +10 × level when you level up</li><li>🧠 +20 for every 10 questions mastered</li><li>📦 Mystery chest every 50 answers</li><li>🌐 +10 to +30 for online games</li></ul>`;

/* ---------- shop ---------- */
QB.skin = () => { const sk = SHIPS.find(s => s.id === eq().ship) || SHIPS[0], f = FLAMES.find(x => x.id === eq().flame); return { ...sk, flame: f && own().flame.includes(f.id) ? f.col : '' }; };
function openShop(page) {
  const paint = () => {
    const o = own(), e = eq();
    const row = (kind, it, label) => { const has = o[kind].includes(it.id), on = e[kind] === it.id; return `<div class="qrow">${kind === 'frame' ? QB.avatar({ ...QB.me(), f: it.id }, 40) : ''}${kind === 'ship' ? QB.shipSvg(it, 40) : ''}${kind === 'flame' ? QB.shipSvg(QB.skin(), 40, it.col) : ''}${kind === 'trail' ? `<i class="swc" style="background:${it.col === 'rainbow' ? 'conic-gradient(red,yellow,lime,cyan,blue,magenta,red)' : it.col || 'var(--c)'}"></i>` : ''}<div class="grow"><b>${it.name}</b><small>${has ? (QB.nixe() ? 'Unlocked ✨' : 'Owned') : it.cost + ' 🪙'}</small></div><button class="btn ${on ? 'ghost' : ''}" data-b="${kind}:${it.id}">${on ? 'Equipped' : has ? 'Equip' : 'Buy'}</button></div>`; };
    const v = inv(), boostLeft = Math.max(0, Math.ceil((store.get('qb_xpb', 0) - Date.now()) / 60000));
    const brow = b => `<div class="qrow"><div class="grow"><b>${b.name}</b><small>${b.info}${b.id === 'freeze' ? ' You have ' + v.freeze + '.' : ''}${b.id === 'xp2' && boostLeft ? ' <i class="live">Active: ' + boostLeft + ' min left</i>' : ''}</small></div><button class="btn" data-x="${b.id}">${QB.nixe() ? 'Free' : b.cost + ' 🪙'}</button></div>`;
    const host = page ? app : modal; if (!page) modal.hidden = false;
    host.innerHTML = `${page ? '<section class="hero"><h1>Shop</h1><p>Spend your coins on ship skins, avatar frames, titles, cursor trails and boosters.</p></section><div class="shoppg">' : ''}<div class="sheet" role="dialog" aria-modal="true"><h2>🛍️ Shop</h2><p class="sub">You have 🪙 <b>${QB.nixe() ? '∞ (MyBadNixe mode)' : coins()}</b>. Earn coins by answering, finishing quizzes, claiming quests and beating bosses.</p>
    <div class="hangar">${QB.shipSvg(QB.skin(), 84)}<div><b>${esc(QB.skin().name)}</b><small>Your equipped ship in the Boss Arena. Pick a skin or an engine flame below.</small></div></div>
    <h3 style="margin:10px 0 4px">Ship skins (Boss Arena)</h3>${SHIPS.map(s => row('ship', s)).join('')}
    <h3 style="margin:14px 0 4px">🔥 Engine flames</h3>${FLAMES.map(f => row('flame', f)).join('')}
    <h3 style="margin:14px 0 4px">⚡ Boosters</h3>${BOOSTS.map(brow).join('')}
    <h3 style="margin:14px 0 4px">✨ Cursor trails</h3>${TRAILS.map(t => row('trail', t)).join('')}
    <h3 style="margin:14px 0 4px">Profile titles</h3>${TITLES.filter(t => !t.ev || o.title.includes(t.id) || (QB.event && QB.event() && QB.event().id === t.ev)).map(t => row('title', t)).join('')}
    <h3 style="margin:14px 0 4px">Avatar frames</h3>${FRAMES.filter(f => !Frames.event[f.id] || o.frame.includes(f.id) || (QB.event && QB.event() && QB.event().id === Frames.event[f.id])).map(f => row('frame', f)).join('')}${QB.nixe() ? row('frame', Frames.list.find(f => f.id === 'nixe')) : ''}
    ${QB.earnHtml()}<div class="acts"><button class="btn" id="ok">Done</button></div></div>${page ? '</div>' : ''}`;
    host.querySelectorAll('[data-b]').forEach(b => b.onclick = () => {
      const [kind, id] = b.dataset.b.split(':'), list = kind === 'ship' ? SHIPS : kind === 'title' ? TITLES : kind === 'trail' ? TRAILS : kind === 'flame' ? FLAMES : Frames.list, it = list.find(x => x.id === id), o2 = own();
      if (!o2[kind].includes(id)) { if (coins() < it.cost) { toast('Not enough coins yet.'); FX.sfx('bad'); return; } store.set('qb_coins', coins() - it.cost); const raw = store.get('qb_own', {}); raw[kind] = [...(raw[kind] || []), id]; store.set('qb_own', raw); FX.sfx('coin'); QB.award('shopper'); if ((raw.ship || []).length + (raw.frame || []).length + (raw.title || []).length + (raw.trail || []).length >= 6) QB.award('hoarder'); if ((raw.frame || []).length >= 5) QB.award('fashion'); if ((raw.ship || []).length >= 5) QB.award('fleet'); }
      store.set('qb_eq', { ...eq(), [kind]: id }); applyTrail(); FX.sfx('equip'); paintPf(); paint();
    });
    host.querySelectorAll('[data-x]').forEach(b => b.onclick = () => {
      const bo = BOOSTS.find(x => x.id === b.dataset.x), free = QB.nixe();
      if (!free && coins() < bo.cost) { toast('Not enough coins yet.'); FX.sfx('bad'); return; }
      if (!free) store.set('qb_coins', coins() - bo.cost); FX.sfx('coin');
      if (bo.id === 'xp2') { store.set('qb_xpb', Math.max(Date.now(), store.get('qb_xpb', 0)) + 30 * 60000); toast('⚡ Double XP active for 30 more minutes!'); QB.award('boosted'); }
      else if (bo.id === 'freeze') { const w = inv(); w.freeze++; store.set('qb_inv', w); toast('🧊 Streak Freeze ready. It triggers by itself.'); }
      else { const r = Math.random(), n = r < .6 ? 30 + (Math.random() * 51 | 0) : r < .9 ? 81 + (Math.random() * 70 | 0) : r < .99 ? 151 + (Math.random() * 100 | 0) : 400; store.set('qb_coins', coins() + n); toast('🎁 Lucky Chest: +' + n + ' coins' + (n === 400 ? ' JACKPOT!' : '')); FX.confetti(); QB.award('chest'); }
      paintPf(); paint();
    });
    $('#ok').onclick = () => { close(); if (page) QB.go('subjects'); if ($('#coinv')) $('#coinv').textContent = coins(); };
  };
  paint();
}
QB.openShop = openShop;

/* ---------- boss trophies ---------- */
QB.bossRecord = (boss, won, score) => {
  if (!boss || QB.nixe()) return; const r = store.get('qb_boss', {}), k = boss.name, c = r[k] || { w: 0, b: 0, p: 0 };
  c.p++; if (won) { c.w++; if (c.w === 1) { QB.addCoins(60); toast('👑 First victory over ' + boss.name + '! +60 coins'); } } c.b = Math.max(c.b, score || 0); r[k] = c; store.set('qb_boss', r);
};
paintPf();
})();
