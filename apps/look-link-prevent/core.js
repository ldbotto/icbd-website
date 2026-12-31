/* Shared engine for the ICBD skills labs: saved progress, spaced review, questions, study cards, sorts, group quiz.
   It holds no subject content. Each app supplies UNITS, CARDS, QUESTIONS, SORTS (content-*.js) and an APP object (app.js). */
const K = (() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), dlg = $('#dlg');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const by = (a, id) => a.find(x => x.id === id);
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const low = s => s.charAt(0).toLowerCase() + s.slice(1);
let APP = null, S = null;

/* ---------- saved state ---------- */
const fresh = () => ({ v: 1, pts: 0, seen: {}, days: {}, cal: { sr: 0, sw: 0, ur: 0, uw: 0 }, best: {}, miles: {}, day: null, round: null, group: null, sim: null, find: '' });
const clean = d => d && d.v === 1 && d.seen && typeof d.seen === 'object' ? Object.assign(fresh(), d, { best: d.best || {}, miles: d.miles || {} }) : null;
const save = () => { try { localStorage.setItem(APP.key, JSON.stringify(S)); } catch (e) { /* storage unavailable: progress lasts for this visit */ } };
const dayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayNo = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const active = () => { S.days[dayStr()] = (S.days[dayStr()] || 0) + 1; };
const weekDays = () => { const n = new Date(), m = (n.getDay() + 6) % 7; return [0, 1, 2, 3, 4, 5, 6].map(i => { const d = new Date(n.getFullYear(), n.getMonth(), n.getDate() - m + i); return { k: dayStr(d), l: 'MTWTFSS'[i], now: i === m }; }); };
const weekCount = () => weekDays().filter(d => S.days[d.k]).length;

/* seeded shuffle keeps option order stable when a round is resumed */
const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = seed => { let x = hash(seed) || 1; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };
const shuffle = (a, seed) => { a = [...a]; const r = rng(seed); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = () => Math.random().toString(36).slice(2);

/* ---------- spaced review: a question climbs one box per day it is due and answered right ---------- */
const GAP = [0, 1, 3, 7, 21, 60], KEEP = 3;
const box = id => S.seen[id]?.b || 0;
const due = id => S.seen[id] && S.seen[id].d <= dayNo();
function record(Q, right, sure) {
  const r = S.seen[Q.id] || { b: 0, d: 0, w: 0 }, t = dayNo(), first = !S.seen[Q.id];
  if (!right) { r.b = 0; r.d = t; r.w++; }
  else if (first || r.d <= t) { r.b = sure ? Math.min(r.b + 1, 5) : Math.max(1, Math.min(r.b, 2)); r.d = t + GAP[r.b]; }
  S.seen[Q.id] = r;
  S.cal[(sure ? 's' : 'u') + (right ? 'r' : 'w')]++;
  const p = right ? (sure ? 10 : 6) : (sure ? -6 : 0), was = S.pts;
  S.pts = Math.max(0, S.pts + p);
  return S.pts - was;
}
const unitQs = u => QUESTIONS.filter(x => x.u === u);
const unitStat = u => { const a = unitQs(u); return { n: a.length, got: a.filter(x => box(x.id) >= 1).length, kept: a.filter(x => box(x.id) >= KEEP).length }; };
function pick(pool, n) {
  const k = x => due(x.id) ? 0 : !S.seen[x.id] ? 1 : 2;
  return shuffle(pool, rnd()).sort((a, b) => k(a) - k(b) || box(a.id) - box(b.id)).slice(0, n).map(x => x.id);
}
function dailyPick() {
  const d = shuffle(QUESTIONS.filter(x => due(x.id)), rnd()).slice(0, 6);
  const rest = shuffle(QUESTIONS.filter(x => !d.includes(x)), rnd()).sort((a, b) => !!S.seen[a.id] - !!S.seen[b.id]);
  const out = [...d], used = {};
  for (const cap of [1, 9]) for (const x of rest) { if (out.length >= 10) break; if (!out.includes(x) && (used[x.u] || 0) < cap) { used[x.u] = (used[x.u] || 0) + 1; out.push(x); } }
  return shuffle(out, rnd()).map(x => x.id);
}

const rank = () => { let i = 0; APP.ranks.forEach((r, j) => { if (S.pts >= r[0]) i = j; }); return { n: APP.ranks[i][1], next: APP.ranks[i + 1] }; };
const milestones = () => { const got = []; APP.miles.forEach(m => { if (!S.miles['_' + m[0]] && m[3]()) { S.miles['_' + m[0]] = 1; got.push(m[1]); } }); save(); return got; };
const newMiles = g => g.length ? `<p class="won"><strong>New milestone${g.length > 1 ? 's' : ''}:</strong> ${g.join(', ')}</p>` : '';
const best = (k, v) => { S.best[k] = Math.max(S.best[k] || 0, v); };

/* ---------- small pieces ---------- */
const show = (h, cls = 'wrap') => { app.innerHTML = cls ? `<div class="${cls}">${h}</div>` : h; };
const dots = (n, i, res) => `<ol class="steps" aria-label="${Math.min(i + 1, n)} of ${n}">${Array.from({ length: n }, (_, j) => `<li class="${j === i ? 'c' : res[j] === 1 ? 'y' : res[j] === 0 ? 'n' : ''}"></li>`).join('')}</ol>`;
const ref = p => `${APP.src} ${/[–,]/.test(p) ? 'pp.' : 'p.'} ${p}`;
const pages = c => c.p[0] === c.p[1] ? `p. ${c.p[0]}` : `pp. ${c.p[0]}–${c.p[1]}`;
const focusOn = (b, area) => { b?.focus({ preventScroll: true }); (area || b)?.scrollIntoView({ block: 'nearest' }); };
const tile = (href, pic, n, d) => `<a class="tile" href="#${href}"><span class="th">${pic}</span><span><strong>${n}</strong><small>${d}</small></span></a>`;

/* ---------- study cards ---------- */
const cardPic = c => APP.icon(c.ico || by(UNITS, c.u).ico);
const cardTile = c => tile('card-' + c.id, cardPic(c), c.n, `${by(UNITS, c.u).n}, ${pages(c)}`);
function cardBody(c, test) {
  const li = (a, cls = '') => `<ul class="${cls}">${a.map(x => test ? `<li><button class="hid" data-x="${esc(x)}">Recall it, then tap to check</button></li>` : `<li>${x}</li>`).join('')}</ul>`;
  return `<p class="code">${APP.source}, ${pages(c)}</p><p class="def">${c.def}</p>${c.fig ? `<figure class="fig">${c.fig()}</figure>` : ''}
  <div class="sc"><div><h3>Key points</h3>${li(c.key)}</div><div>${c.watch.length ? `<div class="warn"><h3>Watch out</h3><ul>${c.watch.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}<h3>${APP.doTitle}</h3>${li(c.rep, 'chk')}</div></div>`;
}
const wireHid = r => $$('.hid', r).forEach(b => b.onclick = () => { const l = b.parentNode, n = $$('.hid', r); l.innerHTML = b.dataset.x; n[n.indexOf(b) + 1]?.focus(); });
function openCard(id) {
  const c = by(CARDS, id); if (!c) return;
  dlg.setAttribute('aria-label', c.n);
  dlg.innerHTML = `<div class="row dlgtop"><h2>${c.n}</h2><button id="dlg-x">Close</button></div>${cardBody(c)}`;
  $('#dlg-x').onclick = () => dlg.close(); dlg.showModal(); dlg.scrollTop = 0;
}
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
document.addEventListener('click', e => { const b = e.target.closest('[data-card]'); if (b) openCard(b.dataset.card); });
const cardLink = (id, p) => `<button class="link" data-card="${id}">${ref(p)}</button>`;

/* ---------- reset all ---------- */
const used = () => JSON.stringify({ ...S, find: '' }) !== JSON.stringify(fresh());
function askReset(after) {
  dlg.setAttribute('aria-label', 'Reset all');
  dlg.innerHTML = `<h2>Reset all?</h2><p>This erases your points, learned questions, results, milestones, and anything in progress on this device. It cannot be undone.</p><p>To keep a copy, first copy your code on the <a href="#progress">Progress page</a>.</p><div class="row"><button id="keep" autofocus>Keep my progress</button><button class="danger" id="reset-yes">Reset all</button></div>`;
  $('#keep').onclick = $('a', dlg).onclick = () => dlg.close();
  $('#reset-yes').onclick = () => { S = fresh(); save(); dlg.close(); after(); };
  dlg.showModal();
}

/* ---------- question component ---------- */
const context = Q => { const c = by(CARDS, Q.card), x = Q.cx || [c.n, c.cx]; return `<p class="ctx"><b>${x[0]}</b> ${x[1]}</p>`; };
function ask(host, Q, o) { // o: {seed, plain (no confidence), done(right, sure, feedbackElement)}
  const N = Q.num, multi = Q.k > 1, opts = N ? [] : shuffle(Q.opts, Q.id + o.seed), sel = new Set(), uid = 'q' + rnd().slice(0, 5);
  const start = N ? N.min + Math.round((N.max - N.min) * (hash(Q.id + o.seed) % 2 ? .3 : .7) / (N.step || 1)) * (N.step || 1) : 0; let touched = false;
  host.innerHTML = `<div class="q ${Q.fig ? 'pic' : ''}">${Q.fig ? `<figure class="fig">${Q.fig()}</figure>` : ''}<div>${context(Q)}
    <p class="stem" id="${uid}">${Q.stem}</p>${multi ? `<p class="dim">Select all that apply.</p>` : ''}
    ${N ? `<label for="${uid}e"><span class="dim">Move the slider to your best estimate.</span></label><p class="est"><output id="${uid}o">${start}${N.unit}</output></p><input type="range" id="${uid}e" min="${N.min}" max="${N.max}" step="${N.step || 1}" value="${start}">`
      : `<div class="opts" role="group" aria-labelledby="${uid}">${opts.map((x, i) => `<button class="opt" aria-pressed="false" data-i="${i}"><span>${x}</span><span class="tag"></span></button>`).join('')}</div>`}
    <div class="row send">${o.plain ? '' : `<button class="go sure" disabled>I’m sure</button><button class="think" disabled>I think so</button>`}</div>
    <div class="fbk" aria-live="polite"></div></div></div>`;
  const est = $('input[type=range]', host), out = $('output', host), fb = $('.fbk', host);
  const ready = () => { const ok = N ? touched : multi ? sel.size > 1 : sel.size; $$('.sure,.think', host).forEach(b => { b.disabled = !ok; }); };
  if (N) est.oninput = () => { touched = true; out.textContent = est.value + N.unit; ready(); };
  $$('.opt', host).forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (multi) sel.has(i) ? sel.delete(i) : sel.add(i); else { sel.clear(); sel.add(i); }
    $$('.opt', host).forEach(x => x.setAttribute('aria-pressed', sel.has(+x.dataset.i))); ready();
  });
  const good = x => Q.opts.indexOf(x) < Q.k;
  const reveal = () => {
    let right;
    if (N) { const v = +est.value; right = Math.abs(v - N.a) <= N.tol; est.disabled = true; out.textContent = o.plain ? N.a + N.unit : `${v}${N.unit}, answer ${N.a}${N.unit}`; }
    else {
      right = opts.every((x, i) => good(x) === sel.has(i));
      $$('.opt', host).forEach((b, i) => { const g = good(opts[i]), s = sel.has(i), t = $('.tag', b); b.disabled = true; if (g) b.classList.add('yes'); else if (s) b.classList.add('no'); t.textContent = g ? (s || o.plain ? 'Correct' : multi ? 'Missed' : 'Answer') : s ? 'Not this' : ''; });
    }
    $('.send', host).remove(); return right;
  };
  const submit = sure => { const right = reveal(); o.done(right, sure, fb); };
  if (!o.plain) { $('.sure', host).onclick = () => submit(true); $('.think', host).onclick = () => submit(false); }
  return { reveal, fb };
}
/* number keys choose an option */
document.addEventListener('keydown', e => { if (dlg.open || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; const o = $$('.opt:not(:disabled)')[+e.key - 1]; if (o && e.key >= '1' && e.key <= '9') { o.click(); if (o.isConnected && !o.disabled) o.focus(); } });
const verdict = (right, sure) => right ? (sure ? 'Right, and you knew it' : 'Right. Trust it next time') : (sure ? 'Not this time, and you were sure' : 'Not this time');
const feedback = (Q, right, sure, p, next) => `<div class="fb"><h3 class="${right ? 'yes' : 'no'}">${verdict(right, sure)}${p ? ` <span class="small">${p > 0 ? '+' : '−'}${Math.abs(p)} points</span>` : ''}</h3><p>${Q.why}</p><div class="row">${next}${cardLink(Q.card, Q.p)}</div></div>`;
const fbox = (ok, head, text, next, extra = '') => `<div class="fb"><h3 class="${ok ? 'yes' : 'no'}">${head}</h3><p>${text}</p><div class="row"><button class="go" id="next">${next}</button>${extra}</div></div>`;

/* ---------- rounds ---------- */
function startRound(qs, title, back) { S.round = { qs, i: 0, res: [], seed: rnd(), title, back, base: qs.length }; save(); if (location.hash === '#round') round(); else location.hash = 'round'; }
function round() {
  const R = S.round; if (!R) { location.hash = 'home'; return; }
  if (R.i >= R.qs.length) return roundEnd(R);
  const Q = by(QUESTIONS, R.qs[R.i]); if (!Q) { R.qs.splice(R.i, 1); if (R.i < R.base) R.base--; return round(); }
  const redo = R.i >= R.base;
  show(`<div class="row between"><h2>${R.title}</h2><button class="link" id="quit">Leave round</button></div>${dots(R.qs.length, R.i, R.res)}${redo ? '<p class="dim">Second look: you missed this one earlier. No points this time.</p>' : ''}<div id="host"></div>`);
  $('#quit').onclick = () => { S.round = null; save(); location.hash = R.back; };
  ask($('#host'), Q, { seed: R.seed + R.i, done: (right, sure, fb) => {
    const p = redo ? 0 : record(Q, right, sure); R.res[R.i] = +right; if (!right && !redo) R.qs.push(Q.id); R.i++; save();
    fb.innerHTML = feedback(Q, right, sure, p, `<button class="go" id="next">${R.i < R.qs.length ? 'Next question' : 'See the result'}</button>`);
    $('#next').onclick = () => { round(); scrollTo(0, 0); }; focusOn($('#next'), fb);
  } });
}
function roundEnd(R) {
  const ok = R.res.slice(0, R.base).filter(Boolean).length, miss = [...new Set(R.qs.slice(0, R.base).filter((_, i) => !R.res[i]))].map(id => by(QUESTIONS, id)).filter(Boolean);
  active(); S.miles.round = 1; S.round = null; const m = milestones(), cards = [...new Set(miss.map(x => x.card))];
  show(`<h1>Round complete</h1><p class="big">${ok} of ${R.base}</p>${newMiles(m)}
  ${cards.length ? `<h2>Read these before the next round</h2><div class="grid gap">${cards.map(id => cardTile(by(CARDS, id))).join('')}</div>` : '<p>Nothing missed. These questions come back in a few days, when recalling them does the most good.</p>'}
  <div class="row"><a class="btn go" href="#${R.back}">Done</a>${APP.afterRound}</div>`);
}

/* ---------- units and lookup ---------- */
const band = u => { const s = unitStat(u.id); return `<li><a class="wb ${u.hue}" href="#unit-${u.id}"><span class="ic">${APP.icon(u.ico)}</span><span><strong>${u.n}</strong><span class="fill"><b style="width:${pct(s.got, s.n)}%"></b><b style="width:${pct(s.kept, s.n)}%"></b></span><small>${s.got ? `${s.got} of ${s.n} learned${s.kept ? `, ${s.kept} retained` : ''}` : `${s.n} questions, ${u.p}`}</small></span><i></i></a></li>`; };
function unit(id) {
  const u = by(UNITS, id); if (!u) return APP.home(); const s = unitStat(id), dr = APP.drillsFor(id);
  show(`<h1>${u.n}</h1><p>${u.d}</p><ul class="bands gap">${band(u)}</ul><div class="row gap"><button class="go" id="go">Practise ${Math.min(8, s.n)} questions</button><span class="dim">Try first, then read. Guessing before studying helps the answer stick.</span></div>
  <h2>Study cards</h2><div class="grid gap">${CARDS.filter(c => c.u === id).map(cardTile).join('')}</div>${dr.length ? `<h2>Drills for this unit</h2><div class="grid">${dr.join('')}</div>` : ''}`);
  $('#go').onclick = () => startRound(pick(unitQs(id), 8), u.n, 'unit-' + id);
}
function card(id, test) {
  const c = by(CARDS, id); if (!c) return lookup(); const L = CARDS.filter(x => x.u === c.u), nx = L[L.indexOf(c) + 1];
  show(`<p><a href="#unit-${c.u}">${by(UNITS, c.u).n}</a></p><div class="row between"><h1>${c.n}</h1><button id="t" aria-pressed="${!!test}">${test ? 'Show everything' : 'Test my recall'}</button></div>${cardBody(c, test)}<div class="row">${nx ? `<a class="btn go" href="#card-${nx.id}">Next: ${nx.n}</a>` : `<a class="btn go" href="#unit-${c.u}">Back to practise</a>`}</div>`);
  wireHid(app); $('#t').onclick = () => { card(id, !test); $('#t').focus(); };
}
const plain = s => String(s).replace(/<[^>]+>/g, ' ');
function lookup() {
  show(`<h1>${APP.src}</h1><p>${APP.lookupLead}</p><input id="find" type="search" aria-label="Search the cards and terms" placeholder="${APP.lookupHint}" value="${esc(S.find)}" autocomplete="off"><div id="hits" aria-live="polite"></div>`);
  const draw = () => {
    const w = S.find.toLowerCase().trim().split(/\s+/).filter(Boolean), hit = t => w.every(x => t.toLowerCase().includes(x));
    const L = CARDS.filter(c => hit(plain([c.n, c.cx, c.def, ...c.key, ...c.watch, ...c.rep].join(' ')))), T = w.length ? TERMS.filter(t => hit(t[0] + ' ' + t[1])) : [];
    $('#hits').innerHTML = (T.length ? `<h2>Terms</h2><dl class="terms">${T.slice(0, 12).map(t => `<dt>${t[0]}</dt><dd>${t[1]} <span class="dim">p. ${t[2]}</span></dd>`).join('')}</dl>` : '') + (L.length ? UNITS.map(u => { const a = L.filter(c => c.u === u.id); return a.length ? `<h2>${u.n}</h2><div class="grid gap">${a.map(cardTile).join('')}</div>` : ''; }).join('') : T.length ? '' : '<p>Nothing matches. Check the spelling, or try a shorter word.</p>');
  };
  $('#find').oninput = e => { S.find = e.target.value; save(); draw(); }; draw();
}

/* ---------- sorting drills: any number of groups ----------
   {id, u, n: title, d: short description, ask, bins: [[key, label, note?]], items: [[text, key, why]], p, card, take: how many per go} */
const sortTile = s => tile('sort-' + s.id, APP.icon(s.ico || by(UNITS, s.u).ico), s.n, S.best['s-' + s.id] != null ? `Best ${S.best['s-' + s.id]}%` : s.d);
function sort(id) {
  const P = by(SORTS, id); if (!P) return location.hash = 'drills';
  const its = shuffle(P.items, rnd()).slice(0, P.take || 10), res = [], lab = k => P.bins.find(b => b[0] === k)[1]; let i = 0;
  const turn = () => {
    const f = its[i];
    show(`<h1>${P.n}</h1><p class="dim">${P.ask}</p>${dots(its.length, i, res)}<p class="finding">${f[0]}</p><div class="opts bins n${P.bins.length}" id="tri">${P.bins.map(b => `<button class="opt" data-v="${b[0]}"><span><strong>${b[1]}</strong>${b[2] ? `<br><span class="small">${b[2]}</span>` : ''}</span></button>`).join('')}</div><div id="fb" aria-live="polite"></div>`);
    $$('#tri .opt').forEach(b => b.onclick = () => {
      const ok = b.dataset.v === f[1]; res[i] = +ok; if (ok) S.pts += 2; i++; save();
      $$('#tri .opt').forEach(x => { x.disabled = true; if (x.dataset.v === f[1]) x.classList.add('yes'); else if (x === b) x.classList.add('no'); });
      $('#fb').innerHTML = fbox(ok, `${ok ? 'Right' : 'Not this time'}: ${low(lab(f[1]))}`, f[2], i < its.length ? 'Next' : 'See the result');
      $('#next').onclick = () => { i < its.length ? turn() : end(); scrollTo(0, 0); }; focusOn($('#next'), $('#fb'));
    });
  };
  const end = () => {
    const ok = res.filter(Boolean).length, sc = pct(ok, its.length); best('s-' + id, sc); active(); const m = milestones();
    show(`<h1>${ok} of ${its.length} sorted correctly</h1>${newMiles(m)}<div class="two gap">${P.bins.map(b => { const a = its.filter(f => f[1] === b[0]); return a.length ? `<div><h2>${b[1]}</h2><ul>${a.map(f => `<li class="${res[its.indexOf(f)] ? '' : 'missed'}">${f[0]}</li>`).join('')}</ul></div>` : ''; }).join('')}</div><p class="dim">${sc < 100 ? 'The ones you missed are marked. ' : ''}${ref(P.p)}</p><div class="row"><button class="go" id="again">Sort again</button><button data-card="${P.card}">Read the study card</button><a class="btn" href="#drills">All drills</a></div>`);
    $('#again').onclick = () => { sort(id); scrollTo(0, 0); };
  };
  turn();
}

/* result page for the other drills */
function result(o) { // {key, n, of, head, text, miss: [html], missHead, again, card}
  best(o.key, o.n); active(); const m = milestones();
  show(`<h1>${o.head}</h1>${newMiles(m)}<p>${o.text}</p>${o.miss?.length ? `<h2>${o.missHead || 'To remember'}</h2><ul>${o.miss.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}<div class="row"><button class="go" id="again">Play again</button>${o.card ? `<button data-card="${o.card}">Read the study card</button>` : ''}<a class="btn" href="#drills">All drills</a></div>`);
  $('#again').onclick = () => { o.again(); scrollTo(0, 0); }; scrollTo(0, 0);
}

/* ---------- progress ---------- */
function progress() {
  const r = rank(), c = S.cal, sn = c.sr + c.sw, un = c.ur + c.uw, sp = pct(c.sr, sn), up = pct(c.ur, un);
  const weak = CARDS.map(k => ({ k, w: QUESTIONS.filter(x => x.card === k.id && S.seen[x.id] && box(x.id) === 0).length })).filter(x => x.w).sort((a, b) => b.w - a.w).slice(0, 6);
  const say = sn < 10 ? 'Answer at least ten questions with “I’m sure” to see whether your confidence can be trusted.' : sp >= 90 ? 'When you say you are sure, you are nearly always right.' : sp >= 75 ? 'You are sometimes sure and wrong. Pause before you commit.' : 'You are often sure and wrong. Those are the errors that end up in a registry, so look the point up first.';
  const bar = (l, p, n) => `<div class="bar"><span>${l}</span><strong>${n ? p + '% right' : 'No answers yet'}</strong><div class="fill"><b style="width:0"></b><b style="width:${p}%"></b></div></div>`;
  show(`<h1>${r.n}</h1><p>${S.pts} points${r.next ? `. ${r.next[0] - S.pts} more to reach ${r.next[1]}` : ''}. Ranks mark your progress. They are not a qualification.</p>
  <div class="two gap"><section><h2>This week</h2><ul class="week">${weekDays().map(d => `<li class="${S.days[d.k] ? 'on' : ''} ${d.now ? 'now' : ''}"><b></b>${d.l}</li>`).join('')}</ul><p class="dim">${weekCount()} of 3 practice days. Three spread-out days beat one long session.</p></section>
  <section><h2>Can you trust your confidence?</h2>${bar('“I’m sure”', sp, sn)}${bar('“I think so”', up, un)}<p class="dim">${say}</p></section></div>
  ${weak.length ? `<h2>Worth another look</h2><div class="grid gap">${weak.map(x => cardTile(x.k)).join('')}</div>` : ''}
  <h2>Milestones</h2><ul class="mile gap">${APP.miles.map(m => `<li class="${S.miles['_' + m[0]] ? 'got' : ''}"><strong>${m[1]}</strong><span class="small">${S.miles['_' + m[0]] ? 'Reached. ' : ''}${m[2]}</span></li>`).join('')}</ul>
  <h2>Move or back up progress</h2><p>Progress is kept in this browser only. Copy the code to carry it to another device.</p><textarea id="bk" rows="3" aria-label="Progress code" placeholder="Paste a progress code here to restore it"></textarea><div class="row"><button id="cp">Copy my code</button><button id="rs">Restore from code</button><button id="wipe" class="link">Reset all</button></div><p id="msg" aria-live="polite"></p>`);
  const msg = t => { $('#msg').textContent = t; };
  $('#cp').onclick = async () => { const t = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); $('#bk').value = t; try { await navigator.clipboard.writeText(t); msg('Code copied.'); } catch (e) { $('#bk').select(); msg('Copying was blocked. Select the code above and copy it.'); } };
  $('#rs').onclick = () => { let d = null; try { d = clean(JSON.parse(decodeURIComponent(escape(atob($('#bk').value.trim()))))); } catch (e) { d = null; } if (!d) return msg('That code is not complete. Copy it again from the other device.'); S = sane(d); save(); progress(); $('#msg').textContent = 'Progress restored.'; };
  $('#wipe').onclick = () => askReset(() => { progress(); msg('Everything has been reset.'); $('#wipe').focus(); });
}
/* a pasted code is outside data: keep only known keys and plain numbers */
function sane(d) {
  const f = fresh(), num = x => Number.isFinite(+x) ? Math.max(0, Math.round(+x)) : 0;
  f.pts = num(d.pts);
  for (const k in APP.bests) if (d.best?.[k] != null) f.best[k] = Math.min(APP.bests[k], num(d.best[k]));
  SORTS.forEach(s => { const k = 's-' + s.id; if (d.best?.[k] != null) f.best[k] = Math.min(100, num(d.best[k])); });
  QUESTIONS.forEach(x => { const r = d.seen[x.id]; if (r) f.seen[x.id] = { b: Math.min(5, num(r.b)), d: num(r.d), w: num(r.w) }; });
  for (const k in f.cal) f.cal[k] = num(d.cal?.[k]);
  for (const k in d.days || {}) if (/^\d{4}-\d\d-\d\d$/.test(k)) f.days[k] = num(d.days[k]);
  ['round', ...(APP.flags || []), ...APP.miles.map(m => '_' + m[0])].forEach(k => { if (d.miles?.[k]) f.miles[k] = 1; });
  return f;
}

/* ---------- group mode for workshops ---------- */
function group() {
  const G = S.group; if (G) return G.i < G.qs.length ? groupQ(G) : groupEnd(G);
  show(`<h1>Group quiz</h1><p>For a workshop or a team meeting. Project the question, let teams discuss it, reveal the answer, then give points for the answer and the reasoning. Individual progress is not affected.</p>${APP.groupExtra || ''}
  <div class="two"><section><h2>Units</h2><div class="opts">${UNITS.map((u, i) => `<label class="tick"><input type="checkbox" id="g-${u.id}" ${i < 4 ? 'checked' : ''}><span>${u.n}</span></label>`).join('')}</div></section>
  <section class="form"><h2>Teams</h2>${[1, 2, 3, 4].map(i => `<label for="team${i}">Team ${i}${i > 2 ? ' (optional)' : ''}</label><input id="team${i}" maxlength="24" value="${i < 3 ? 'Team ' + i : ''}" autocomplete="off">`).join('')}<label for="gn">Questions</label><input id="gn" type="number" min="3" max="30" value="10"><button class="go" id="gs">Start the quiz</button><p id="msg" aria-live="polite"></p></section></div>`);
  $('#gs').onclick = () => {
    const us = UNITS.filter(u => $('#g-' + u.id).checked).map(u => u.id), ts = [1, 2, 3, 4].map(i => $('#team' + i).value.trim()).filter(Boolean), n = Math.max(3, Math.min(30, +$('#gn').value || 10));
    if (!us.length || !ts.length) { $('#msg').textContent = !us.length ? 'Tick at least one unit.' : 'Name at least one team.'; return; }
    S.group = { qs: shuffle(QUESTIONS.filter(x => us.includes(x.u)), rnd()).slice(0, n).map(x => x.id), i: 0, seed: rnd(), teams: ts.map(t => ({ n: t, p: 0 })) }; save(); group(); scrollTo(0, 0);
  };
}
const teamRows = G => G.teams.map((t, j) => `<div class="team"><span>${esc(t.n)}</span><b>${+t.p}</b><span class="row tight"><button data-t="${j}" data-d="-1" aria-label="Take a point from ${esc(t.n)}">−1</button><button data-t="${j}" data-d="1" aria-label="Give a point to ${esc(t.n)}">+1</button></span></div>`).join('');
function groupQ(G) {
  const Q = by(QUESTIONS, G.qs[G.i]); if (!Q) { G.qs.splice(G.i, 1); save(); return group(); }
  show(`<div class="stage"><div class="row between"><h2>Question ${G.i + 1} of ${G.qs.length}</h2><button class="link" id="stop">End quiz</button></div><div id="host"></div><div id="ctl"><button class="go" id="rev">Reveal the answer</button></div><div id="teams">${teamRows(G)}</div></div>`);
  const a = ask($('#host'), Q, { seed: G.seed + G.i, plain: true });
  $('#rev').onclick = () => { a.reveal(); a.fb.innerHTML = `<div class="fb"><p class="def">${Q.why}</p>${cardLink(Q.card, Q.p)}</div>`; $('#ctl').innerHTML = `<button class="go" id="nx">${G.i + 1 < G.qs.length ? 'Next question' : 'Final scores'}</button>`; $('#nx').onclick = () => { G.i++; save(); group(); scrollTo(0, 0); }; $('#nx').focus({ preventScroll: true }); };
  $('#stop').onclick = () => { G.i = G.qs.length; save(); group(); };
  $('#teams').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; const t = G.teams[+b.dataset.t]; t.p = Math.max(0, t.p + +b.dataset.d); save(); const s = `[data-t="${b.dataset.t}"][data-d="${b.dataset.d}"]`; $('#teams').innerHTML = teamRows(G); $(s).focus(); };
}
function groupEnd(G) {
  const m = Math.max(1, ...G.teams.map(t => t.p));
  show(`<h1>Final scores</h1><div class="scores">${[...G.teams].sort((a, b) => b.p - a.p).map(t => `<div class="bar"><span>${esc(t.n)}</span><strong>${+t.p}</strong><div class="fill"><b style="width:0"></b><b style="width:${pct(t.p, m)}%"></b></div></div>`).join('')}</div><button class="go" id="new">New quiz</button>`);
  $('#new').onclick = () => { S.group = null; save(); group(); };
}

/* ---------- routing ---------- */
let leave = null; // a view can leave a clean-up function, for example to stop a timer
const onLeave = f => { leave = f; };
function route() {
  if (leave) { leave(); leave = null; } if (dlg.open) dlg.close();
  const V = { round, progress, group, lookup, ...APP.views }, D = { unit, card, sort, ...APP.dyn };
  const h = location.hash.slice(1) || 'welcome', m = h.match(/^([a-z]+)-(.+)$/);
  if (m && D[m[1]]) D[m[1]](m[2]); else (V[h] || V.welcome)();
  const top = m ? { unit: 'home', card: 'lookup', sort: 'drills', ...APP.tops }[m[1]] : { round: 'home', ...APP.tops }[h] || h;
  $$('nav a').forEach(a => a.getAttribute('href') === '#' + top ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  scrollTo(0, 0);
}
function run(A) {
  APP = A; S = fresh();
  try { S = clean(JSON.parse(localStorage.getItem(APP.key))) || S; } catch (e) { /* same */ }
  addEventListener('hashchange', () => { route(); app.focus({ preventScroll: true }); });
  route();
}
return { $, $$, app, dlg, esc, by, pct, low, get S() { return S; }, save, dayStr, dayNo, active, weekCount, hash, rng, shuffle, rnd, box, due, record, unitQs, unitStat, pick, dailyPick, milestones, newMiles, best, show, dots, ref, focusOn, tile, cardTile, cardLink, used, askReset, ask, feedback, fbox, startRound, band, sortTile, sort, result, route, onLeave, run };
})();
