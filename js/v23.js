/* MyBadQuiz v2.3 – Finals tools: Bode plot drawer, control-system calculator, B/C ratio, replacement analysis, formula sheet. */
(() => {
const { $, esc, store, toast } = QB;
const F = (id, label, val = '', extra = '') => `<label class="tf"><span>${label}</span><input class="search" id="${id}" value="${esc(val)}" ${extra}></label>`;
const nf = v => { const n = parseFloat(String(v).replace(/,/g, '')); return isNaN(n) ? null : n; };
const fm = n => n === null || n === undefined || !isFinite(n) ? '–' : Math.abs(n) >= 1000 ? n.toLocaleString(undefined, { maximumFractionDigits: 2 }) : String(+n.toFixed(4));
const T = (head, rows) => `<div class="tt"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const use = k => { const u = store.get('qb_toolsused', {}); if (!u[k]) { u[k] = 1; store.set('qb_toolsused', u); QB.ev('tool'); QB.addXP(5); } };
const list = s => String(s).split(/[,\s;]+/).map(parseFloat).filter(x => x > 0 && isFinite(x));

/* ---------- Bode plot drawer ---------- */
function bode(box) {
  box.innerHTML = `<p class="sub">Normalized form: G(s) = K · Π(s/z + 1) / ( sⁿ · Π(s/p + 1) ). Corner frequencies are in rad/sec. The blue line is the asymptotic plot you draw on Bode paper.</p>
  <div class="two">${F('bk', 'DC gain K', '0.6')}${F('bn', 'Integrators (n)', '0')}${F('bz', 'Zeros (corner frequencies)', '3')}${F('bp', 'Poles (corner frequencies)', '1, 5')}</div>
  <div class="chips" style="margin:8px 0"><button class="chip" data-ps="1">Handout example (s+3)/((s+1)(s+5))</button><button class="chip" data-ps="2">Integrator + RC low-pass</button><button class="chip" data-ps="3">Double pole at 10</button><label class="chip"><input type="checkbox" id="bx" checked> exact curve</label></div>
  <div id="bsv" class="bodew"></div><div class="tres" id="bres"></div>`;
  const PS = { 1: ['0.6', '0', '3', '1, 5'], 2: ['1', '1', '', '10'], 3: ['1', '0', '', '10, 10'] };
  box.querySelectorAll('[data-ps]').forEach(b => b.onclick = () => { const p = PS[b.dataset.ps]; ['bk', 'bn', 'bz', 'bp'].forEach((id, i) => $('#' + id).value = p[i]); run(); });
  const ph = (w, c) => w <= .1 * c ? 0 : w >= 10 * c ? 90 : 45 * (Math.log10(w / c) + 1);
  const run = () => {
    const K = nf($('#bk').value), n = Math.max(0, parseInt($('#bn').value) || 0), Z = list($('#bz').value), P = list($('#bp').value), res = $('#bres');
    if (!(K > 0)) { res.innerHTML = '<div class="bad">K must be a positive number.</div>'; return; }
    const cs = [...Z, ...P]; let lo = cs.length ? Math.floor(Math.log10(Math.min(...cs))) - 1 : -1, hi = cs.length ? Math.ceil(Math.log10(Math.max(...cs))) + 2 : 3; if (hi - lo < 4) hi = lo + 4;
    const mag = w => 20 * Math.log10(K) - 20 * n * Math.log10(w) + Z.reduce((a, z) => a + Math.max(0, 20 * Math.log10(w / z)), 0) - P.reduce((a, p) => a + Math.max(0, 20 * Math.log10(w / p)), 0);
    const pha = w => -90 * n + Z.reduce((a, z) => a + ph(w, z), 0) - P.reduce((a, p) => a + ph(w, p), 0);
    const emag = w => 20 * Math.log10(K) - 20 * n * Math.log10(w) + Z.reduce((a, z) => a + 10 * Math.log10(1 + (w / z) ** 2), 0) - P.reduce((a, p) => a + 10 * Math.log10(1 + (w / p) ** 2), 0);
    const epha = w => -90 * n + Z.reduce((a, z) => a + Math.atan(w / z) * 180 / Math.PI, 0) - P.reduce((a, p) => a + Math.atan(w / p) * 180 / Math.PI, 0);
    const inR = w => w >= 10 ** lo && w <= 10 ** hi;
    const bpM = [...new Set([10 ** lo, 10 ** hi, ...cs])].filter(inR).sort((a, b) => a - b), bpP = [...new Set([10 ** lo, 10 ** hi, ...cs.flatMap(c => [.1 * c, 10 * c])])].filter(inR).sort((a, b) => a - b);
    const ex = [...Array(161)].map((_, i) => 10 ** (lo + (hi - lo) * i / 160)), showE = $('#bx').checked;
    const mv = [...bpM.map(mag), ...(showE ? ex.map(emag) : [])], pv = [...bpP.map(pha), ...(showE ? ex.map(epha) : [])];
    const my0 = Math.floor(Math.min(...mv) / 20) * 20 - 20, my1 = Math.ceil(Math.max(...mv) / 20) * 20 + 20, py0 = Math.floor(Math.min(...pv, 0) / 45) * 45 - 45, py1 = Math.ceil(Math.max(...pv, 0) / 45) * 45 + 45;
    const W = 700, X0 = 62, PW = 610, mY = 24, mH = 210, pY = 290, pH = 190, X = w => X0 + (Math.log10(w) - lo) / (hi - lo) * PW, YM = v => mY + mH - (v - my0) / (my1 - my0) * mH, YP = v => pY + pH - (v - py0) / (py1 - py0) * pH;
    let o = `<svg viewBox="0 0 ${W} 520" class="bodesvg" role="img" aria-label="Bode plot"><rect x="${X0}" y="${mY}" width="${PW}" height="${mH}" fill="#fbfdff" stroke="#9aa7b3"/><rect x="${X0}" y="${pY}" width="${PW}" height="${pH}" fill="#fbfdff" stroke="#9aa7b3"/>`;
    for (let k = lo; k <= hi; k++) { const x = X(10 ** k); o += `<line x1="${x}" y1="${mY}" x2="${x}" y2="${mY + mH}" stroke="#e3e9ef"/><line x1="${x}" y1="${pY}" x2="${x}" y2="${pY + pH}" stroke="#e3e9ef"/><text x="${x}" y="${pY + pH + 18}" font-size="12" text-anchor="middle" fill="#344" font-family="Arial">10<tspan baseline-shift="super" font-size="9">${k}</tspan></text>`; }
    const stepM = (my1 - my0) > 140 ? 40 : 20; for (let v = Math.ceil(my0 / stepM) * stepM; v <= my1; v += stepM) o += `<line x1="${X0}" y1="${YM(v)}" x2="${X0 + PW}" y2="${YM(v)}" stroke="${v === 0 ? '#9aa7b3' : '#e3e9ef'}" ${v === 0 ? 'stroke-dasharray="5 4"' : ''}/><text x="${X0 - 6}" y="${YM(v) + 4}" font-size="11" text-anchor="end" fill="#566" font-family="Arial">${v}</text>`;
    for (let v = Math.ceil(py0 / 45) * 45; v <= py1; v += 45) o += `<line x1="${X0}" y1="${YP(v)}" x2="${X0 + PW}" y2="${YP(v)}" stroke="${v === 0 ? '#9aa7b3' : '#e3e9ef'}"/><text x="${X0 - 6}" y="${YP(v) + 4}" font-size="11" text-anchor="end" fill="#566" font-family="Arial">${v}°</text>`;
    cs.forEach(c => { if (inR(c)) o += `<line x1="${X(c)}" y1="${mY}" x2="${X(c)}" y2="${mY + mH}" stroke="#c9d3dc" stroke-dasharray="3 4"/><text x="${X(c)}" y="${mY + 12}" font-size="11" text-anchor="middle" fill="#8a5a00" font-family="Arial">${Z.includes(c) ? 'z' : 'p'}=${c}</text>`; });
    const pl = (pts, col, w, d) => `<polyline points="${pts.map(([x, y]) => x.toFixed(1) + ',' + y.toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" ${d ? 'stroke-dasharray="' + d + '"' : ''}/>`;
    if (showE) o += pl(ex.map(w => [X(w), YM(emag(w))]), '#e0636a', 1.6, '5 3') + pl(ex.map(w => [X(w), YP(epha(w))]), '#e0636a', 1.6, '5 3');
    o += pl(bpM.map(w => [X(w), YM(mag(w))]), '#1f6fd1', 3) + pl(bpP.map(w => [X(w), YP(pha(w))]), '#1d9e5a', 3);
    o += `<text x="${X0}" y="${mY - 8}" font-size="12" fill="#566" font-family="Arial">Magnitude (dB)</text><text x="${X0}" y="${pY - 8}" font-size="12" fill="#566" font-family="Arial">Phase (degrees)</text><text x="${X0 + PW / 2}" y="${pY + pH + 40}" font-size="12" text-anchor="middle" fill="#566" font-family="Arial">Frequency (rad/sec, log scale)</text></svg>`;
    $('#bsv').innerHTML = o;
    const slope = 20 * (Z.length - P.length - n), fin = 90 * (Z.length - P.length - n);
    res.innerHTML = `<div>Corner frequencies: <b>${cs.length ? [...new Set(cs)].sort((a, b) => a - b).join(', ') + ' rad/sec' : 'none'}</b></div><div>Low-frequency magnitude: <b>${n ? 'starts at ' + fm(20 * Math.log10(K) - 20 * n * Math.log10(10 ** lo)) + ' dB at 10^' + lo + ' and falls ' + 20 * n + ' dB/dec' : fm(20 * Math.log10(K)) + ' dB (20 log K)'}</b></div><div>High-frequency slope: <b>${slope > 0 ? '+' : ''}${slope} dB/decade</b> · final phase: <b>${fin}°</b></div>`;
    QB.award('bode'); use('bode');
  };
  ['bk', 'bn', 'bz', 'bp', 'bx'].forEach(id => $('#' + id).oninput = run); run();
}

/* ---------- control-system calculator ---------- */
function ctrl(box) {
  box.innerHTML = `<h3>First-order system</h3><div class="two">${F('c1', 'Time constant τ (sec)', '0.5')}</div><div class="tres" id="r1"></div>
  <h3>Second-order system</h3><div class="two">${F('c2k', 'DC gain K', '1')}${F('c2w', 'Natural frequency ωn (rad/sec)', '1')}${F('c2z', 'Damping ratio ζ', '0.5')}</div><div class="tres" id="r2"></div>
  <h3>From the Bode plot margins</h3><div class="two">${F('c3p', 'Phase margin PM (degrees)', '60')}${F('c3g', 'Gain crossover frequency (rad/sec)', '20')}</div><div class="tres" id="r3"></div>`;
  const pos = z => 100 * Math.exp(-z * Math.PI / Math.sqrt(1 - z * z));
  const run = () => {
    const t = nf($('#c1').value); $('#r1').innerHTML = t > 0 ? `<div>Bandwidth BW = 1/τ = <b>${fm(1 / t)} rad/sec</b></div><div>Rise time t<sub>r</sub> = 2.2τ = <b>${fm(2.2 * t)} s</b></div><div>Settling time (2%) = 4τ = <b>${fm(4 * t)} s</b> · (1%) = 5τ = <b>${fm(5 * t)} s</b></div><div>Overshoot: <b>none</b></div>` : '<div class="bad">Enter τ &gt; 0.</div>';
    const K = nf($('#c2k').value), w = nf($('#c2w').value), z = nf($('#c2z').value);
    $('#r2').innerHTML = w > 0 && z > 0 && K !== null ? (z < 1 ? `<div>Damped frequency ωd = ωn√(1−ζ²) = <b>${fm(w * Math.sqrt(1 - z * z))} rad/sec</b></div><div>Percent overshoot = <b>${fm(pos(z))} %</b></div><div>Settling time (2%) = 4/(ζωn) = <b>${fm(4 / (z * w))} s</b></div><div>Resonant peak Mr = <b>${z < .7071 ? fm(1 / (2 * z * Math.sqrt(1 - z * z))) : 'none (ζ ≥ 0.707)'}</b></div><div>Bandwidth BW ≈ ωn = <b>${fm(w)} rad/sec</b> · DC gain = <b>${fm(K)}</b></div>` : `<div>ζ ≥ 1: critically damped or overdamped, so <b>no overshoot</b>. Settling time (2%) ≈ 4/(ζωn) = <b>${fm(4 / (z * w))} s</b> (rough).</div>`) : '<div class="bad">Enter ωn &gt; 0 and ζ &gt; 0.</div>';
    const pm = nf($('#c3p').value), g = nf($('#c3g').value); let h = '';
    if (pm !== null) { const zz = pm / 100; h += `<div>ζ ≈ PM/100 = <b>${fm(zz)}</b> · POS = <b>${zz > 0 && zz < 1 ? fm(pos(zz)) + ' %' : '–'}</b></div>`; }
    if (g > 0) h += `<div>Settling time (2%) ≈ 4/GCF = <b>${fm(4 / g)} s</b></div>`; $('#r3').innerHTML = h;
  };
  ['c1', 'c2k', 'c2w', 'c2z', 'c3p', 'c3g'].forEach(id => $('#' + id).oninput = run); run();
}

/* ---------- engineering-economy factors ---------- */
const ap = (i, n) => i === 0 ? 1 / n : i * (1 + i) ** n / ((1 + i) ** n - 1), af = (i, n) => i === 0 ? 1 / n : i / ((1 + i) ** n - 1), pa = (i, n) => i === 0 ? n : ((1 + i) ** n - 1) / (i * (1 + i) ** n), pf = (i, n) => (1 + i) ** -n;
function bcr(box) {
  box.innerHTML = `<p class="sub">Public project benefit/cost ratio. Money amounts are converted to equivalent annual amounts with the interest rate.</p><div class="chips" style="margin-bottom:8px"><button class="chip" data-bp="1">Handout example 1 (research grants)</button><button class="chip" data-bp="2">Handout example 2 (dam)</button></div>
  <div class="two">${F('ba', 'Annual benefits', '500000')}${F('bd', 'Annual disbenefits', '100000')}${F('bi', 'Initial investment', '1500000')}${F('br', 'Interest rate % per year', '15')}${F('bl', 'Life (years)', '10')}${F('bm', 'Annual M&O costs', '0')}${F('bs', 'Salvage value', '0')}</div><div class="tres" id="bco"></div>`;
  const PS = { 1: ['500000', '100000', '1500000', '15', '10', '0', '0'], 2: ['56500000', '0', '455500000', '5', '50', '15100000', '0'] }, ids = ['ba', 'bd', 'bi', 'br', 'bl', 'bm', 'bs'];
  box.querySelectorAll('[data-bp]').forEach(b => b.onclick = () => { PS[b.dataset.bp].forEach((v, i) => $('#' + ids[i]).value = v); run(); });
  const run = () => {
    const [B, D, P, r, n, M, S] = ids.map(id => nf($('#' + id).value) || 0), i = r / 100; if (!(n > 0)) { $('#bco').innerHTML = '<div class="bad">Life must be more than 0.</div>'; return; }
    const cap = P * ap(i, n) - S * af(i, n), conv = (B - D) / (cap + M), mod = (B - D - M) / cap;
    $('#bco').innerHTML = `<div>Annual capital recovery = P(A/P) − S(A/F) = <b>${fm(cap)}</b></div><div>Conventional B/C = (B − D) / (capital + M&amp;O) = <b>${fm(conv)}</b> → <b>${conv >= 1 ? '✅ accept (B/C ≥ 1)' : '❌ not acceptable (B/C < 1)'}</b></div><div>Modified B/C = (B − D − M&amp;O) / capital = <b>${cap > 0 ? fm(mod) : '–'}</b> → <b>${mod >= 1 ? '✅ accept' : '❌ not acceptable'}</b></div>`;
    QB.award('econcalc'); use('bcr');
  };
  ids.forEach(id => $('#' + id).oninput = run); run();
}
function repl(box) {
  const side = (k, t, v) => `<div class="panel" style="margin:0"><h3 style="margin-top:0">${t}</h3>${F(k + 'p', 'Investment / current market value', v[0])}${F(k + 'a', 'Annual operating & maintenance cost', v[1])}${F(k + 's', 'Salvage value at the end', v[2])}</div>`;
  box.innerHTML = `<p class="sub">Compare a defender and a challenger over the same study period. The better choice has the lower EUAC (or the higher present worth).</p><div class="chips" style="margin-bottom:8px"><button class="chip" data-rp="1">Handout: pressure tank</button><button class="chip" data-rp="2">Handout: conveyor</button></div>
  <div class="two">${F('ri', 'MARR / interest rate % per year', '20')}${F('rn', 'Study period (years)', '5')}</div><div class="two">${side('d', '🏚 Defender (keep)', ['30000', '60000', '0'])}${side('c', '🆕 Challenger (replace)', ['120000', '30000', '50000'])}</div><div class="tres" id="rro"></div>`;
  const PS = { 1: ['20', '5', '30000', '60000', '0', '120000', '30000', '50000'], 2: ['10', '9', '75000', '534000', '20000', '1600000', '332000', '320000'] }, ids = ['ri', 'rn', 'dp', 'da', 'ds', 'cp', 'ca', 'cs'];
  box.querySelectorAll('[data-rp]').forEach(b => b.onclick = () => { PS[b.dataset.rp].forEach((v, k) => $('#' + ids[k]).value = v); run(); });
  const run = () => {
    const i = (nf($('#ri').value) || 0) / 100, n = nf($('#rn').value) || 0; if (!(n > 0)) { $('#rro').innerHTML = '<div class="bad">Study period must be more than 0.</div>'; return; }
    const ev = k => { const P = nf($('#' + k + 'p').value) || 0, A = nf($('#' + k + 'a').value) || 0, S = nf($('#' + k + 's').value) || 0; return { eu: P * ap(i, n) - S * af(i, n) + A, pw: -P - A * pa(i, n) + S * pf(i, n) }; };
    const d = ev('d'), c = ev('c'), keep = d.eu <= c.eu;
    $('#rro').innerHTML = `<div>Defender: EUAC = <b>${fm(d.eu)}</b> · PW = <b>${fm(d.pw)}</b></div><div>Challenger: EUAC = <b>${fm(c.eu)}</b> · PW = <b>${fm(c.pw)}</b></div><div>Decision: <b>${keep ? '🏚 keep the defender (lower EUAC)' : '🆕 replace it with the challenger (lower EUAC)'}</b></div>`;
    QB.award('econcalc'); use('repl');
  };
  ids.forEach(id => $('#' + id).oninput = run); run();
}

/* ---------- Finals formula sheet ---------- */
const FS = [
  ['Feedback & control: time/frequency relations', T(['System', 'Relation'], [['1st order', 'BW = 1/τ · t<sub>r</sub> = 2.2τ · t<sub>s</sub>(2%) = 4τ · t<sub>s</sub>(1%) = 5τ'], ['1st order (pole Fp)', 'BW = 2πFp · T<sub>s</sub> = 4/(2πFp)'], ['2nd order', 'BW ≈ ωn · Mr = 1/(2ζ√(1−ζ²)) · ωd = ωn√(1−ζ²)'], ['2nd order', 't<sub>s</sub>(2%) = 4/(ζωn) · POS = 100·exp(−ζπ/√(1−ζ²))'], ['Margins', 'ζ ≈ PM/100 · T<sub>s</sub>(2%) ≈ 4/GCF'], ['Barkhausen', '|GH(jω)| &lt; 1 where ∠GH(jω) = −180°']])],
  ['Asymptotic Bode rules', T(['Element', 'Magnitude slope', 'Phase'], [['Gain K', 'shift by 20 log K', '0°'], ['1st-order pole', '−20 dB/dec after ωp', '0° → −90° (−45° at ωp)'], ['1st-order zero', '+20 dB/dec after ωz', '0° → +90° (+45° at ωz)'], ['2nd-order pole', '−40 dB/dec after ωp', '0° → −180° (−90° at ωp)'], ['2nd-order zero', '+40 dB/dec after ωz', '0° → +180° (+90° at ωz)'], ['Integrator 1/s', '−20 dB/dec, 0 dB at ω = 1', '−90° constant'], ['Differentiator s', '+20 dB/dec, 0 dB at ω = 1', '+90° constant']]) + '<p>Phase changes between 0.1ω and 10ω of each corner. Add the individual plots point by point (slope by slope).</p>'],
  ['Engineering economy factors', T(['Factor', 'Formula'], [['(A/P,i,n)', 'i(1+i)<sup>n</sup> / ((1+i)<sup>n</sup> − 1)'], ['(A/F,i,n)', 'i / ((1+i)<sup>n</sup> − 1)'], ['(P/A,i,n)', '((1+i)<sup>n</sup> − 1) / (i(1+i)<sup>n</sup>)'], ['(P/F,i,n)', '1 / (1+i)<sup>n</sup>']]) + '<p>EUAC = P(A/P) − S(A/F) + annual cost · PW = −P − A(P/A) + S(P/F)</p>'],
  ['Benefit/cost ratio', '<p>B/C = PW benefits / PW costs = AW benefits / AW costs = FW benefits / FW costs</p><p>Conventional: B/C = (benefits − disbenefits) / costs</p><p>Modified: (benefits − disbenefits − M&amp;O costs) / initial investment. Salvage value is a negative cost in the denominator.</p><p>Accept the project when B/C ≥ 1.0. Disbenefits subtracted in the numerator or added to costs give the same decision.</p>'],
  ['Replacement analysis vocabulary', T(['Term', 'Meaning'], [['Defender', 'existing asset in use'], ['Challenger', 'new asset offered as replacement'], ['Sunk cost', 'book value − market value (irrelevant except for income tax)'], ['Outsider viewpoint', 'unbiased third party values the defender at market value (opportunity cost approach)'], ['Economic life', 'number of years that minimizes EUAC (often shorter than physical life)'], ['Reasons to replace', 'physical impairment, altered requirements, technology, financing']])],
  ['Inflation', '<p><b>Demand-pull:</b> demand exceeds supply so sellers raise prices. <b>Cost-push:</b> supply shocks (like OPEC cutting oil) raise prices along the supply chain. <b>Money supply:</b> money growing faster than real GDP. <b>Wage-price spiral:</b> wage demands and producer costs chase each other.</p><p>Effects: redistribution of income and wealth, price distortions, falling purchasing power, lower output and higher unemployment when out of control.</p>']
];
/* ---------- Study hub: Finals readiness ---------- */
const ost = QB.views.study;
QB.views.study = function () {
  ost(); const on = document.querySelector('[data-ss].on'), sb = document.getElementById('sb'); if (!on || on.dataset.ss !== 'overview' || !sb) return;
  const m = QB.mas(), fin = QB.SUBJ.filter(s => s.stage === 'fin'); if (!fin.length) return;
  const rows = fin.map(s => { const qs = QB.bank(s), lv = qs.map(q => QB.mlevel(m[q.q])), p = Math.round(lv.filter(x => x === 3).length / qs.length * 100), seen = lv.filter(x => x > 0).length; return { s, p, seen, n: qs.length }; }).sort((a, b) => a.p - b.p);
  const avg = Math.round(rows.reduce((a, r) => a + r.p, 0) / rows.length);
  sb.insertAdjacentHTML('beforeend', `<div class="panel" style="margin-top:16px"><h2>🎯 Finals readiness · ${avg}%</h2><p class="sub">Your Finals subjects, weakest first. Practice the top one next.</p>${rows.map(r => `<div class="frd"><b>${r.s.icon} ${esc(r.s.code)} · ${esc(r.s.title)}</b><div class="mini"><i style="width:${r.p}%"></i></div><small>${r.p}% mastered · ${r.seen}/${r.n} seen</small><button class="btn ghost" data-fp="${r.s.id}">Practice</button></div>`).join('')}</div>`);
  sb.querySelectorAll('[data-fp]').forEach(b => b.onclick = () => QB.start([b.dataset.fp], { ...QB.O }, 'practice'));
};
/* ---------- keyboard shortcuts overlay ---------- */
const SC = [['Ctrl / ⌘ + K', 'Command palette'], ['Alt + 1 … 9', 'Jump to a tab'], ['?', 'Show this list'], ['1–4 or A–D', 'Answer in quizzes, shoot in boss fights'], ['Space', 'Boss ultimate'], ['X · F · S · H · Z · L · M', 'Boss power-ups: 50/50, Freeze, Shield, Heal, Slow-mo, Lucky shot, Double score'], ['P', 'Pause a boss fight'], ['T / F or ← / →', 'True / False Blitz']];
QB.showShortcuts = () => { const { modal, close } = QB; modal.hidden = false; modal.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><h2>⌨️ Keyboard shortcuts</h2>${T(['Keys', 'Action'], SC.map(([k, a]) => [`<b>${esc(k)}</b>`, esc(a)]))}<div class="acts"><button class="btn" id="scx">Close</button></div></div>`; document.getElementById('scx').onclick = close; };
document.addEventListener('keydown', e => { if (e.key === '?' && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName || '')) QB.showShortcuts(); });
QB.extraTools = Object.assign(QB.extraTools || {}, {
  bode: ['📉 Bode plot drawer', bode], ctrl: ['🎛️ Control calculator', ctrl], bcr: ['💹 Benefit/Cost ratio', bcr], repl: ['♻️ Replacement analysis', repl],
  fsheet: ['📋 Finals formulas', box => { box.innerHTML = FS.map(([t, h], i) => `<details class="sheetd" ${i === 0 ? 'open' : ''}><summary>${t}</summary>${h}</details>`).join(''); use('fsheet'); }]
});
})();
