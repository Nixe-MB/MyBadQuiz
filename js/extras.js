/* MyBadQuiz v2.0 extras – Focus timer (25 min study sprint, rewards XP + coins). */
(() => {
const { store, toast, FX } = QB, KEY = 'qb_focus', LEN = 25 * 60000;
const el = document.createElement('button'); el.id = 'focus'; el.type = 'button'; el.setAttribute('aria-label', 'Focus timer'); document.body.append(el);
const left = () => { const e = store.get(KEY, 0); return e ? e - Date.now() : 0; };
const fmt = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const base = document.title;
function paint() {
  const e = store.get(KEY, 0);
  if (e && left() <= 0) { store.set(KEY, 0); QB.addXP(40); QB.addCoins(20); QB.award('focus'); toast('🍅 Focus session complete! +40 XP, +20 coins'); FX.confetti(); FX.sfx('level'); }
  const l = left(); el.classList.toggle('run', l > 0);
  el.innerHTML = l > 0 ? '🍅 <b>' + fmt(l) + '</b>' : '🍅 Focus 25';
  el.title = l > 0 ? 'Click to cancel this focus session' : 'Start a 25-minute focus session: +40 XP and +20 coins when you finish';
  document.title = l > 0 ? '🍅 ' + fmt(l) + ' · ' + base : base;
}
el.onclick = () => { if (left() > 0) { if (confirm('Cancel this focus session? You will not get the reward.')) { store.set(KEY, 0); paint(); } } else { store.set(KEY, Date.now() + LEN); toast('🍅 Focus started. Study for 25 minutes!'); paint(); } };
setInterval(paint, 1000); paint();
})();
