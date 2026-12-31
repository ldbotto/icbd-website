/* Plan, Count, Act: app logic for the programme managers' lab. Shared parts are in core.js, content in content-*.js. */
{
const { $, $$, app, esc, by, pct, low, save, dayStr, active, hash, rng, shuffle, rnd, due, record, pick, dailyPick, milestones, newMiles, best, show, dots, ref, focusOn, tile, cardLink, used, askReset, feedback, fbox, startRound, band, sortTile, result } = K;
const S = () => K.S;

/* ---------- icons, drawn in the style of the logo ---------- */
const W = 'fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"', B = W.replace('#fff', '#8fd0e0'), P = W.replace('#fff', '#f27a8a');
const ICON = {
  flag: `<path d="M34 19V82" ${W}/><path d="M34 22H74L64 36L74 50H34Z" fill="#f27a8a"/>`,
  plan: `<rect x="17" y="20" width="26" height="20" rx="5" ${W}/><rect x="57" y="20" width="26" height="20" rx="5" ${B}/><rect x="37" y="60" width="26" height="20" rx="5" fill="#f27a8a"/><path d="M30 40V50H70V40M50 50V60" ${W}/>`,
  lock: `<path d="M35 46V34a15 15 0 0 1 30 0V46" ${B}/><rect x="25" y="46" width="50" height="35" rx="8" fill="#fff"/><circle cx="50" cy="63" r="7" fill="#f27a8a"/>`,
  map: `<path d="M22 30C40 16 66 22 78 34C86 50 80 72 66 80C46 86 28 78 20 64C14 52 16 38 22 30Z" ${B} stroke-dasharray="7 9"/><path d="M50 68C38 54 36 50 36 44a14 14 0 0 1 28 0C64 50 62 54 50 68Z" fill="#f27a8a"/><circle cx="50" cy="44" r="5" fill="#fff"/>`,
  find: `<circle cx="44" cy="44" r="23" ${W}/><path d="M61 61L80 80" ${W}/><circle cx="44" cy="44" r="9" fill="#f27a8a"/>`,
  calc: `<circle cx="50" cy="29" r="9" fill="#f27a8a"/><path d="M20 50H80" ${W}/><g fill="#8fd0e0"><circle cx="28" cy="71" r="7"/><circle cx="50" cy="71" r="7"/><circle cx="72" cy="71" r="7"/></g>`,
  code: `<path d="M30 20H18V80H30M70 20H82V80H70" ${W}/><circle cx="49" cy="48" r="14" ${B}/><path d="M55 56L65 67" ${P}/>`,
  check: `<path d="M22 28l6 6 11-13M22 52l6 6 11-13" ${P}/><path d="M50 29H80M50 53H80M50 76H80" ${W}/><rect x="22" y="69" width="14" height="14" rx="3" ${B}/>`,
  gauge: `<path d="M20 68a32 32 0 1 1 60 0" ${W}/><path d="M50 66L66 42" ${P}/><circle cx="50" cy="66" r="7" fill="#f27a8a"/><path d="M24 82H76" ${B}/>`,
  virus: `<path d="M50 14V28M50 72V86M14 50H28M72 50H86M25 25L34 34M66 66L75 75M75 25L66 34M34 66L25 75" ${B}/><circle cx="50" cy="50" r="19" fill="#fff"/><circle cx="50" cy="50" r="8" fill="#f27a8a"/>`,
  signal: `<path d="M18 18V82H84" ${W}/><path d="M30 66L44 60L56 64L74 34" ${B}/><circle cx="74" cy="34" r="9" fill="#f27a8a"/>`,
  table: `<rect x="17" y="22" width="66" height="56" rx="6" ${W}/><path d="M17 41H83M39 22V78M61 22V78M17 60H83" stroke="#8fd0e0" stroke-width="4"/><rect x="41" y="43" width="18" height="15" fill="#f27a8a"/>`,
  order: `<g fill="#fff"><rect x="20" y="20" width="26" height="12" rx="6"/></g><rect x="34" y="44" width="30" height="12" rx="6" fill="#8fd0e0"/><rect x="48" y="68" width="34" height="12" rx="6" fill="#f27a8a"/><path d="M25 40V50H27M39 64V74H41" ${W} stroke-width="4"/>`,
  sort: `<circle cx="50" cy="26" r="10" fill="#f27a8a"/><path d="M42 42L30 52M58 42L70 52" ${W}/><path d="M18 58V80H42V58" ${W}/><path d="M58 58V80H82V58" ${B}/>`,
  gate: `<path d="M56 20H80V80H56" ${W}/><path d="M16 50H54M42 37L56 50L42 63" ${P}/>`,
  prog: `<path d="M28 18H16V82H28M72 18H84V82H72" ${W}/><path d="M33 68V60M50 68V50M67 68V44" ${B} stroke-width="9"/><circle cx="67" cy="27" r="8" fill="#f27a8a"/>`,
};
const icon = n => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="20" fill="#0c5a66"/>${ICON[n] || ICON.sort}</svg>`;

/* ---------- line chart ----------
   sets: [{v: numbers, c: 'seen'|'true', n: label}] */
function chart(o) {
  const w = 520, h = 270, l = 44, r = o.sets.length > 1 ? 112 : 28, t = 20, b = 36, n = o.x.length, top = Math.ceil(Math.max(...o.sets.flatMap(s => s.v)) * 1.18 / 5) * 5, X = i => l + (w - l - r) * i / (n - 1), Y = v => h - b - (h - t - b) * v / top, st = top > 40 ? 20 : top > 15 ? 5 : top > 8 ? 5 : 2;
  let g = ''; for (let v = 0; v <= top; v += st) g += `<path d="M${l} ${Y(v)}H${w - r + 8}" class="gl"/><text x="${l - 8}" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
  const ends = o.sets.map(s => Y(s.v[n - 1])); if (ends.length > 1 && Math.abs(ends[0] - ends[1]) < 18) { const up = ends[0] <= ends[1] ? 0 : 1; ends[up] -= 10; ends[1 - up] += 10; }
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.alt)}">${g}${o.x.map((x, i) => `<text x="${X(i)}" y="${h - 12}" text-anchor="middle">${x}</text>`).join('')}
  ${o.sets.map((s, k) => `<path d="M${s.v.map((v, i) => `${X(i)} ${Y(v)}`).join('L')}" class="ln ${s.c}"/>${s.v.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="5" class="pt ${s.c}"><title>${o.x[i]}: ${v} per 10 000</title></circle>`).join('')}${o.sets.length > 1 ? `<text x="${X(n - 1) + 12}" y="${ends[k] + 5}" class="lb">${s.n}</text>` : ''}`).join('')}</svg>`;
}

/* ---------- catchment maps ---------- */
/* places: kind (h hospital, o home), inside the area, x, y, positions of up to two babies */
const PLACES = [['h', 1, 118, 112, [154, 112], [154, 148]], ['h', 1, 256, 128, [292, 128], [292, 164]], ['h', 1, 172, 322, [208, 322], [208, 286]], ['o', 1, 112, 218, [148, 218], [148, 254]], ['o', 1, 256, 232, [292, 232], [292, 268]], ['o', 1, 262, 322, [298, 322]],
  ['h', 0, 352, 44, [316, 44], [370, 82]], ['h', 0, 44, 402, [80, 402]], ['o', 0, 40, 44, [76, 44]], ['o', 0, 356, 402, [320, 402]], ['o', 0, 188, 412, [224, 412]]];
const EDGE = 'M66 96C104 66 290 66 330 100C354 144 348 300 330 350C284 380 132 378 84 348C54 290 46 156 66 96Z';
function makeMap(type, n, seed) {
  for (let k = 0; ; k++) {
    const r = rng(seed + '/' + k), hosp = shuffle([0, 1, 2], seed + k + 'h'), part = new Set(hosp.slice(0, 2));
    const slots = shuffle(PLACES.flatMap((p, i) => p.slice(4).map((at, j) => ({ i, j, at }))), seed + k).filter((s, _, a) => !s.j || a.some(z => z.i === s.i && !z.j)).slice(0, n);
    if (slots.some(s => s.j && !slots.some(z => z.i === s.i && !z.j))) continue;
    const b = slots.map(s => ({ ...s, res: r() < .62 })).sort((a, c) => a.at[1] - c.at[1] || a.at[0] - c.at[0]);
    const M = { type, part: [...part], b }, yes = b.filter(x => counts(M, x)).length, out = b.filter(x => type === 'P' ? x.res && !PLACES[x.i][1] : !x.res && part.has(x.i)).length;
    if (yes >= 2 && b.length - yes >= 2 && out >= 1 && b.some(x => !x.res)) return M;
    if (k > 400) return M;
  }
}
const counts = (M, b) => M.type === 'P' ? b.res : M.part.includes(b.i);
const where = (M, b) => { const p = PLACES[b.i]; return p[0] === 'o' ? `at home, ${p[1] ? 'inside' : 'outside'} the area` : M.type === 'H' ? `in a hospital that ${M.part.includes(b.i) ? 'takes part' : 'does not take part'}` : `in a hospital ${p[1] ? 'inside' : 'outside'} the area`; };
const because = (M, b) => M.type === 'P'
  ? b.res ? `The mother is a resident, so the baby counts, born ${where(M, b)}.` : `The mother is not a resident, so the baby does not count, born ${where(M, b)}.`
  : M.part.includes(b.i) ? `Born in a hospital that takes part, so the baby counts. The mother is ${b.res ? 'a resident' : 'not a resident'}, but that does not matter here.` : `Born ${where(M, b)}, so the baby does not count.`;
function mapArt(M) {
  return `<svg viewBox="0 0 400 440" aria-hidden="true"><rect width="400" height="440" rx="16" class="land-out"/><path d="${EDGE}" class="land-in"/>${PLACES.map((p, i) => p[0] === 'h'
    ? `<g transform="translate(${p[2]} ${p[3]})"><rect x="-16" y="-16" width="32" height="32" rx="7" class="${M.type === 'P' || M.part.includes(i) ? 'hos' : 'hos no'}"/><path d="M0 -9V9M-9 0H9" class="${M.type === 'P' || M.part.includes(i) ? 'cr' : 'cr no'}"/></g>`
    : `<path transform="translate(${p[2]} ${p[3]})" d="M-16 1L0 -14L16 1H11V14H-11V1Z" class="home"/>`).join('')}</svg>`;
}
const KEY = { yes: '<rect x="2" y="2" width="28" height="28" rx="6" class="hos"/><path d="M16 8V24M8 16H24" class="cr"/>', no: '<rect x="2" y="2" width="28" height="28" rx="6" class="hos no"/><path d="M16 8V24M8 16H24" class="cr no"/>', home: '<path d="M1 17L16 2L31 17H26V30H6V17Z" class="home"/>' };
const key = k => `<svg class="k" viewBox="0 0 32 32" aria-hidden="true">${KEY[k]}</svg>`;
const legend = M => `<ul class="legend"><li>${key('yes')}${M.type === 'P' ? 'Hospital or clinic' : 'Hospital that takes part'}</li>${M.type === 'H' ? `<li>${key('no')}Hospital that does not take part</li>` : ''}<li>${key('home')}Home birth</li><li><b class="k baby">R</b>Affected baby, mother is a resident</li><li><b class="k baby">NR</b>Affected baby, mother is not a resident</li><li><i class="k edge"></i>Edge of the area</li></ul>`;
const RULE = { P: ['Population-based programme', 'Register the babies of mothers who live in the area.'], H: ['Hospital-based programme', 'Register the babies born in hospitals that take part.'] };
function playMap(host, M, o) { // o: {lead, ask, done(ok, wrong, feedbackElement)}
  const on = new Set(), R = RULE[M.type];
  host.innerHTML = `<div class="q mapq"><div class="t"><p class="ctx"><b>${o.lead || R[0]}</b> ${o.ctx || R[1]}</p><p class="stem">${o.ask || 'Tap every baby that belongs in your register.'}</p></div><div class="mapbox">${mapArt(M)}${M.b.map((b, i) => `<button class="baby" style="left:${b.at[0] / 4}%;top:${b.at[1] / 4.4}%" data-i="${i}" aria-pressed="false" aria-label="Baby ${i + 1}: mother ${b.res ? 'is a resident' : 'is not a resident'}, born ${where(M, b)}">${b.res ? 'R' : 'NR'}</button>`).join('')}</div>
    <div class="r">${legend(M)}<div class="row send"><button class="go chkmap">Check my register</button><span class="note" aria-live="polite">0 registered</span></div><div class="fbk" aria-live="polite"></div></div></div>`;
  $$('.baby', host).filter(b => b.dataset.i).forEach(b => b.onclick = () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); b.setAttribute('aria-pressed', on.has(i)); $('.note', host).textContent = `${on.size} registered`; });
  $('.chkmap', host).onclick = () => {
    const wrong = M.b.filter((b, i) => on.has(i) !== counts(M, b));
    $$('.baby', host).filter(b => b.dataset.i).forEach(b => { const i = +b.dataset.i, c = counts(M, M.b[i]); b.disabled = true; b.classList.add(on.has(i) === c ? (c ? 'yes' : 'left') : 'no'); if (on.has(i) !== c) b.insertAdjacentHTML('beforeend', `<em>${c ? '+' : '×'}</em>`); });
    $('.send', host).remove(); o.done(!wrong.length, wrong, $('.fbk', host));
  };
}
const mapSay = (M, wrong) => {
  const den = M.type === 'P' ? 'all births to resident mothers' : 'all births in the hospitals that take part', n = M.b.filter(b => counts(M, b)).length;
  return `${wrong.length ? `<ul>${[...new Set(wrong.map(b => because(M, b)))].map(x => `<li>${x}</li>`).join('')}</ul>` : ''}<p>${n} babies belong in this register. The denominator that goes with them is ${den}.</p>`;
};
function maps() {
  const s = rnd(), a = makeMap('P', 8, s + 5), set = [makeMap('P', 5, s + 1), makeMap('H', 5, s + 2), makeMap('P', 7, s + 3), makeMap('H', 7, s + 4), a, { ...a, type: 'H' }], res = []; let i = 0;
  const turn = () => {
    show(`<h1>Catchment maps</h1>${dots(6, i, res)}<div id="host"></div>`);
    playMap($('#host'), set[i], { ctx: i === 5 ? 'The same map as before, but now it is a hospital-based programme.' : '', done: (ok, wrong, fb) => {
      const M = set[i]; res[i] = +ok; S().pts += ok ? 5 : 0; i++; save();
      fb.innerHTML = `<div class="fb"><h3 class="${ok ? 'yes' : 'no'}">${ok ? 'A perfect register' : `${wrong.length} ${wrong.length === 1 ? 'baby' : 'babies'} to look at again`}</h3>${mapSay(M, wrong)}<div class="row"><button class="go" id="next">${i < 6 ? 'Next map' : 'See the result'}</button>${cardLink(M.type === 'P' ? 'popbased' : 'hospbased', M.type === 'P' ? 13 : 14)}</div></div>`;
      $('#next').onclick = i < 6 ? () => { turn(); scrollTo(0, 0); } : end; focusOn($('#next'), fb);
    } });
  };
  const end = () => { const n = res.filter(Boolean).length; result({ key: 'map', n, head: `${n} of 6 registers were perfect`, text: n === 6 ? 'You can switch between the two sets of rules without a slip.' : 'Before you look at the map, say the rule to yourself. Population-based: where does she live? Hospital-based: where was the birth?', again: maps, card: 'popbased' }); };
  turn();
}

/* ---------- figures used on study cards ---------- */
globalThis.FIG = {
  map: t => { const M = t === 'P' ? { type: 'P', part: [0, 1], b: [[0, 0, 1], [1, 0, 0], [3, 0, 1], [4, 0, 1], [6, 0, 1], [7, 0, 0], [8, 0, 1], [2, 0, 1]] } : { type: 'H', part: [0, 2], b: [[0, 0, 1], [0, 1, 0], [1, 0, 1], [3, 0, 1], [2, 0, 1], [5, 0, 0], [6, 0, 1]] };
    M.b = M.b.map(b => ({ i: b[0], j: b[1], at: PLACES[b[0]][4 + b[1]], res: !!b[2] }));
    return `<div class="mapbox still" role="img" aria-label="${t === 'P' ? 'Example map: babies of resident mothers are registered, wherever they were born' : 'Example map: babies born in participating hospitals are registered, wherever their mothers live'}">${mapArt(M)}${M.b.map(b => `<b class="baby ${counts(M, b) ? 'yes' : ''}" style="left:${b.at[0] / 4}%;top:${b.at[1] / 4.4}%">${b.res ? 'R' : 'NR'}</b>`).join('')}</div><figcaption>Green: registered. R: the mother is a resident. NR: she is not. ${t === 'P' ? '' : 'Filled hospitals take part.'}</figcaption>`; },
  formulas: () => `<div class="forms">${[['Live birth prevalence', 'affected live births', 'all live births'], ['Birth prevalence', 'affected live births + stillbirths', 'all live births + stillbirths'], ['Total prevalence', 'affected live births + stillbirths + terminations for fetal anomaly', 'all live births + stillbirths + terminations for fetal anomaly']].map(f => `<div><strong>${f[0]}</strong><span class="frac"><span>${f[1]}</span><span>${f[2]}</span></span><span class="tt">× 10 000</span></div>`).join('')}</div>`,
  twoByTwo: () => `<table class="t22"><caption>What the system says, and what is true</caption><tr><td></td><th scope="col">Something really changed</th><th scope="col">Nothing changed</th></tr><tr><th scope="row">The system raises an alarm</th><td class="g">True signal</td><td class="w">False positive<small>needless alarm and cost</small></td></tr><tr><th scope="row">The system is silent</th><td class="w">False negative<small>a missed epidemic, or a benefit unseen</small></td><td class="g">True calm</td></tr></table>`,
};

/* ---------- today ---------- */
const dailyMap = () => makeMap(hash(dayStr()) % 2 ? 'P' : 'H', 7, 'day' + dayStr());
function home() {
  const st = S(), t = dayStr(), dueN = QUESTIONS.filter(x => due(x.id)).length, M = dailyMap(), done = st.day?.k === t, sim = st.sim;
  show(`<section class="hero"><div class="wrap"><h1>Map of the day</h1><div id="pic"></div></div></section><div class="hem"></div>
  <div class="wrap"><div class="row between gap"><div><h2>${st.round ? 'Pick up where you left off' : 'Today’s round'}</h2><p class="dim">${st.round ? `Question ${Math.min(st.round.i + 1, st.round.qs.length)} of ${st.round.qs.length}` : `Ten questions from across the manual${dueN ? `, with ${dueN} due for review` : ''}. About five minutes.`}</p></div><button class="go" id="daily">${st.round ? 'Continue the round' : 'Start today’s round'}</button></div>
  <a class="feature" href="#programme"><span class="fic">${icon('prog')}</span><span><strong>${sim ? `Your programme: ${sim.y < PROG.stages.length ? 'year ' + sim.y : 'the review'}` : 'Run your own programme'}</strong><span>${sim ? 'Your province is waiting for your next decisions.' : 'Five years, one province, a small budget. Your decisions shape what the data can show.'}</span></span></a>
  <h2>Your units</h2><p class="dim">A band fills as you learn, then darkens as you retain: right answers on three separate days.</p><ul class="bands">${UNITS.map(band).join('')}</ul></div>`, '');
  const say = (ok, wrong) => `<div class="fb"><h3 class="${ok ? 'yes' : 'no'}">${ok ? 'A perfect register' : `${wrong.length} ${wrong.length === 1 ? 'baby' : 'babies'} to look at again`}</h3>${mapSay(M, wrong)}<div class="row"><button class="go" id="on">${S().round ? 'Continue the round' : 'Start today’s round'}</button><a class="btn" href="#map">More maps</a></div></div>`;
  if (done) $('#pic').innerHTML = `<p class="stem">${st.day.ok ? 'You registered every baby correctly today.' : 'You have played today’s map.'}</p><p>A new map comes tomorrow. <a href="#map">Play a set of six maps</a> if you would like more now.</p>`;
  else playMap($('#pic'), M, { done: (ok, wrong, fb) => { active(); S().day = { k: t, ok: +ok }; S().pts += ok ? 10 : 2; milestones(); fb.innerHTML = say(ok, wrong); $('#on').onclick = () => $('#daily').click(); focusOn($('#on'), fb); } });
  $('#daily').onclick = () => { if (!S().round) startRound(dailyPick(), 'Today’s round', 'home'); else location.hash = 'round'; };
}

/* ---------- landing page ---------- */
function welcome(wiped) {
  const began = used(), skill = (h, i, t, d) => `<li>${tile(h, icon(i), t, d)}</li>`;
  show(`<section class="hero land"><div class="wrap"><div class="lead"><h1>Plan, Count, Act <span>A birth defects surveillance lab for programme managers</span></h1>
  <p>Practice for people who set up and run surveillance programmes. Decide who is counted, find the cases, get the denominator right, and tell a real change from a false alarm.</p>
  <div class="row"><a class="btn go" href="#home">${began ? 'Continue training' : 'Start training'}</a><a class="btn ghost" href="#programme">Run a programme</a></div>${began ? '<button class="link" id="reset">Reset all</button>' : wiped ? '<p class="done" id="wiped" tabindex="-1">Everything has been reset.</p>' : ''}<p class="credit">Adapted by the International Center on Birth Defects (ICBD), 2027</p></div><div id="try"></div></div></section><div class="hem"></div>
  <div class="wrap"><h2>What a programme needs from you</h2><ol class="grid skills">
    ${skill('programme', 'prog', 'Plan it', 'Run a province for five years on a small budget')}${skill('map', 'map', 'Count it', 'Decide which babies belong in the register')}
    ${skill('data', 'table', 'Check it', 'Find the errors before they reach a report')}${skill('signal', 'signal', 'Act on it', 'Investigate a line that suddenly moves')}</ol>
  <div class="two about"><section><h2>How to use it</h2><p>Five minutes a day is enough. Answer first, say how sure you are, then read the explanation. Questions come back days later, when recalling them does the most good.</p><p>There are ${QUESTIONS.length} questions, ${CARDS.length} study cards and ${SORTS.length + 7} drills, in ${UNITS.length} units that follow the manual from planning to data quality. For a workshop, use the <a href="#group">group quiz</a>.</p><p>To practise recognising and coding the conditions themselves, use <a href="https://spot.icbdcenter.org/">Spot, Describe, Code</a>.</p></section>
  <section><h2>About this adaptation</h2><p>Adapted in 2027 by the <strong>International Center on Birth Defects (ICBD)</strong> from <em>Birth defects surveillance: a manual for programme managers, second edition</em> (World Health Organization, 2020).</p><p>ICBD is the Study Center of the International Clearinghouse for Birth Defects Surveillance and Research (ICBDSR).</p><p>Every question and card gives its page in the manual. Places, people and records are fictional.</p></section></div></div>`, '');
  if (began) $('#reset').onclick = () => askReset(() => { welcome(true); $('#wiped').focus(); });
  playMap($('#try'), makeMap('P', 5, 'welcome-map'), { lead: 'Try one', ctx: 'You count birth defects among families who live inside the dashed line.', ask: 'Tap every baby whose mother lives in the area (R).', done: (ok, wrong, fb) => { fb.innerHTML = `<div class="fb"><h3 class="${ok ? 'yes' : 'no'}">${ok ? 'That is it' : 'Almost'}</h3><p>${ok ? 'Where the baby was born does not matter. Where the mother lives does.' : 'Every R counts and no NR does, even when the birth was outside the line.'}</p><a class="btn go" href="#map">Try six more maps</a></div>`; focusOn($('.go', fb), fb); } });
}

/* ---------- prevalence desk ---------- */
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const per = x => x >= 100 ? Math.round(x) : x.toFixed(1);
function deskRounds() {
  const r = rng(rnd()), I = (a, b, s = 1) => a + s * Math.floor(r() * ((b - a) / s + 1)), out = [];
  const base = (n) => { const L = I(20000, 60000, 1000), F = Math.round(L * (.008 + r() * .008) / 10) * 10, T = I(30, 90), c = [I(14, 30), I(4, 12), I(5, 16)];
    return { up: [['Affected live births', c[0]], ['Affected stillbirths', c[1]], ['Terminations for this anomaly', c[2]], ['Miscarriages that may have been affected (estimate)', I(20, 60)]], dn: [['All live births', L], ['All stillbirths', F], ['All terminations for fetal anomaly', T], ['All miscarriages (estimate)', Math.round(L * .14 / 100) * 100]], n }; };
  const ty = shuffle([['live birth prevalence', [0], [0], 'Live births only, above and below the line.'], ['birth prevalence', [0, 1], [0, 1], 'Live births and stillbirths, above and below the line.'], ['total prevalence', [0, 1, 2], [0, 1, 2], 'Live births, stillbirths and terminations for fetal anomaly.', [0, 1]]], rnd());
  ty.forEach((t, i) => { const b = base(); out.push({ ...b, q: `Calculate the <strong>${t[0]}</strong> of ${['spina bifida', 'encephalocele', 'omphalocele'][i]}.`, c: 'A population-based programme, one year.', ku: t[1], kd: t[2], alt: t[3 + 1], why: t[3] + (t[4] ? ' The manual’s formula adds terminations below the line too. Its text leaves them out, because the number is small. Both are accepted here. In a report, say which you used.' : ' Miscarriages are never included, because they cannot be counted accurately.'), p: 31, card: 'measures' }); });
  const R = I(40000, 90000, 1000), hs = Math.round(R * .55 / 1000) * 1000, n1 = I(40, 110);
  out.push({ q: 'You registered every baby with a cleft whose mother lives in the province. Choose the right <strong>denominator</strong>.', c: 'A population-based programme, one year.', up: [['Affected births to mothers who live in the province', n1]], fix: 1, ku: [0], dn: [['Births to mothers who live in the province, wherever they gave birth', R], ['Births in the hospitals of the province, visitors included', Math.round(R * 1.08 / 1000) * 1000], ['Births in the largest hospital', Math.round(R * .12 / 100) * 100], ['Women aged 15–49 in the province', R * 14]], kd: [0], why: 'Numerator and denominator must use the same definition of residence.', p: 13, card: 'popbased' });
  const n2 = I(30, 80); out.push({ q: 'You registered every affected baby born in your eight hospitals. Choose the right <strong>denominator</strong>.', c: 'A hospital-based programme, one year.', up: [['Affected births in the eight hospitals', n2]], fix: 1, ku: [0], dn: [['Births in the eight hospitals', hs], ['Births in the whole province', R], ['Births to residents in the eight hospitals', Math.round(hs * .8 / 100) * 100], ['Beds in the eight hospitals', 1240]], kd: [0], why: 'All births in the hospitals that take part, whether or not the mothers are residents, because all affected births there are counted.', p: 14, card: 'hospbased' });
  const n3 = I(60, 140, 10); out.push({ q: `Three programmes each found ${n3} cases. Which births give the best estimate of prevalence <strong>in the population</strong>?`, c: 'You may show the minister only one number.', up: [['Cases found', n3]], fix: 1, ku: [0], dn: [['All births to residents of a region', n3 * 1000], ['Births in eight hospitals', n3 * 100], ['Births in one referral hospital', n3 * 10]], kd: [0], why: `Only the region covers a whole population: 10 per 10 000. The hospitals would give 100 and 1000 per 10 000, because affected pregnancies are referred there.`, p: 32, card: 'denom' });
  return out;
}
function desk() {
  const set = deskRounds(), res = []; let i = 0;
  const turn = () => {
    const D = set[i], up = new Set(D.fix ? [0] : []), dn = new Set(), ou = D.fix ? [0] : shuffle(D.up.map((_, j) => j), rnd()), od = shuffle(D.dn.map((_, j) => j), rnd());
    const col = (k, a, o) => o.map(j => `<button class="opt num" data-k="${k}" data-j="${j}" aria-pressed="${k === 'u' && !!D.fix}" ${k === 'u' && D.fix ? 'disabled' : ''}><span>${a[j][0]}</span><b>${fmt(a[j][1])}</b></button>`).join('');
    show(`<h1>Prevalence desk</h1>${dots(6, i, res)}<p class="ctx"><b>${D.c}</b>${D.fix ? 'The cases are given.' : 'Choose what goes above and below the line.'}</p><p class="stem">${D.q}</p>
    <div class="deskg"><section><h2>Above the line</h2><div class="opts">${col('u', D.up, ou)}</div></section><section><h2>Below the line</h2><div class="opts">${col('d', D.dn, od)}</div></section>
    <aside class="sum" aria-live="polite" id="sum"></aside></div><div class="row"><button class="go" id="ck" disabled>Check</button></div><div id="fb" aria-live="polite"></div>`);
    const tot = (s, a) => [...s].reduce((x, j) => x + a[j][1], 0);
    const draw = () => { const a = tot(up, D.up), b = tot(dn, D.dn); $('#sum').innerHTML = `<span class="frac"><span>${up.size ? fmt(a) : 'cases'}</span><span>${dn.size ? fmt(b) : 'births'}</span></span><span class="tt">× 10 000 =</span><strong>${up.size && dn.size ? per(a / b * 1e4) : '?'}</strong><span class="tt">per 10 000</span>`; $('#ck').disabled = !(up.size && dn.size); };
    draw();
    $$('.num').forEach(b => b.onclick = () => { const s = b.dataset.k === 'u' ? up : dn, j = +b.dataset.j; s.has(j) ? s.delete(j) : s.add(j); b.setAttribute('aria-pressed', s.has(j)); draw(); });
    const same = (s, k) => s.size === k.length && k.every(x => s.has(x));
    $('#ck').onclick = () => {
      const okU = same(up, D.ku), okD = same(dn, D.kd) || !!D.alt && same(dn, D.alt), ok = okU && okD; res[i] = +ok; S().pts += ok ? 5 : 0; i++; save();
      $$('.num').forEach(b => { const u = b.dataset.k === 'u', j = +b.dataset.j, s = u ? up : dn, g = u ? D.ku.includes(j) : okD ? s.has(j) : D.kd.includes(j); b.disabled = true; if (g) b.classList.add('yes'); else if (s.has(j)) b.classList.add('no'); });
      const a = D.ku.reduce((x, j) => x + D.up[j][1], 0), kd = okD ? [...dn] : D.kd, b = kd.reduce((x, j) => x + D.dn[j][1], 0);
      $('#ck').parentNode.remove(); $('#fb').innerHTML = fbox(ok, ok ? 'Right' : okU ? 'The denominator is not right yet' : okD ? 'The numerator is not right yet' : 'Look again at both parts', `${fmt(a)} ÷ ${fmt(b)} × 10 000 = <strong>${per(a / b * 1e4)} per 10 000</strong>. ${D.why}`, i < 6 ? 'Next calculation' : 'See the result', cardLink(D.card, D.p));
      $('#next').onclick = i < 6 ? () => { turn(); scrollTo(0, 0); } : end; focusOn($('#next'), $('#fb'));
    };
  };
  const end = () => { const n = res.filter(Boolean).length; result({ key: 'desk', n, head: `${n} of 6 calculations were right`, text: n === 6 ? 'Numerator and denominator always matched.' : 'Ask two questions each time. Which outcomes are counted? Do the births come from the same place as the cases?', again: desk, card: 'measures' }); };
  turn();
}

/* ---------- in or out ---------- */
function triage() {
  const set = [...shuffle(TRIAGE.filter(x => x[0] === 'P'), rnd()).slice(0, 5), ...shuffle(TRIAGE.filter(x => x[0] === 'H'), rnd()).slice(0, 5)], res = []; let i = 0;
  const L = { in: ['Register', 'It meets the definition.'], out: ['Do not register', 'It does not meet the definition.'], ask: ['Ask for more', 'Something essential is missing.'] };
  const turn = () => {
    const c = set[i], R = PROTO[c[0]];
    show(`<h1>In or out?</h1>${dots(10, i, res)}${i === 5 ? '<p class="note">New rules: you now work for a hospital-based register.</p>' : ''}<div class="case"><aside><div class="soft proto"><h2>${R.n}</h2><p>A case meets all four:</p><ol>${R.r.map(x => `<li>${x}</li>`).join('')}</ol></div></aside><div><p class="finding left">${c[1]}</p><div class="opts three" id="tri">${Object.entries(L).map(([k, v]) => `<button class="opt" data-v="${k}"><span><strong>${v[0]}</strong><br><span class="small">${v[1]}</span></span></button>`).join('')}</div><div id="fb" aria-live="polite"></div></div></div>`);
    $$('#tri .opt').forEach(b => b.onclick = () => {
      const ok = b.dataset.v === c[2]; res[i] = +ok; if (ok) S().pts += 2; i++; save();
      $$('#tri .opt').forEach(x => { x.disabled = true; if (x.dataset.v === c[2]) x.classList.add('yes'); else if (x === b) x.classList.add('no'); });
      $('#fb').innerHTML = fbox(ok, `${ok ? 'Right' : 'Not this time'}: ${low(L[c[2]][0])}`, c[3], i < 10 ? 'Next baby' : 'See the result', cardLink('casedef', c[4]));
      $('#next').onclick = i < 10 ? () => { turn(); scrollTo(0, 0); } : end; focusOn($('#next'), $('#fb'));
    });
  };
  const end = () => { const n = res.filter(Boolean).length; result({ key: 'triage', n, head: `${n} of 10 decisions were right`, text: n >= 9 ? 'Your register would be clean from the first day.' : 'Go through the four lines of the definition in the same order each time.', miss: set.filter((_, j) => !res[j]).map(c => `${c[1]} <strong>${L[c[2]][0]}.</strong> ${c[3]}`), again: triage, card: 'casedef' }); };
  turn();
}

/* ---------- data desk ---------- */
function data() {
  const b = S().best;
  show(`<h1>Data desk</h1><p>Forms have arrived from the hospitals. Find the problems before they reach the database.</p><div class="grid">${DESKS.map(D => tile('desk-' + D.id, icon('table'), D.n, b[D.id] != null ? `Best ${b[D.id]}%` : D.d)).join('')}</div>`);
}
function dataDesk(id) {
  const D = by(DESKS, id); if (!D) return data(); const found = new Set(); let miss = 0, over = false; const MAX = 3;
  show(`<p><a href="#data">Data desk</a></p><h1>${D.n}</h1><p>${D.rule}</p><p class="stem">Tap the entries that are wrong or missing. There are ${D.bad.length} problems.</p>
  <div class="recs" id="recs">${D.rows.map((r, i) => `<div class="rec" role="group" aria-label="Case ${r[0]}">${r.map((v, j) => `<button class="cell f-${DCOLS[j][0]}" data-r="${i}" data-f="${DCOLS[j][0]}"><small>${DCOLS[j][1]}</small><span>${v || '<em>blank</em>'}</span></button>`).join('')}</div>`).join('')}</div>
  <div class="status"><p class="note" id="say" aria-live="polite">${D.bad.length} to find. You can raise ${MAX} false alarms.</p><button id="stop">Show me the rest</button></div><ol class="log" id="log"></ol><div id="fb"></div>`);
  const cell = (r, f) => $(`.cell[data-r="${r}"][data-f="${f}"]`);
  const mark = (k, cls) => { D.bad[k][0].slice(0, 9).forEach(([r, f]) => cell(r, f).classList.add(cls)); $('#log').insertAdjacentHTML('beforeend', `<li class="${cls}"><strong>Case ${D.rows[D.bad[k][0][0][0]][0]}: ${low(D.bad[k][1])}.</strong> ${D.bad[k][2]} <span class="dim">p. ${D.bad[k][3]}</span></li>`); };
  const end = () => {
    over = true; D.bad.forEach((_, k) => { if (!found.has(k)) mark(k, 'gone'); }); $$('.cell').forEach(c => { c.disabled = true; }); $('.status').remove();
    const sc = Math.max(0, pct(found.size, D.bad.length) - miss * 5), was = S().best[id] || 0; S().pts += Math.max(0, Math.round((sc - was) / 5)); best(id, sc); active(); const m = milestones();
    $('#fb').innerHTML = `<div class="fb"><p class="big">${sc}%</p><h3>${found.size} of ${D.bad.length} problems found${miss ? `, ${miss} false ${miss > 1 ? 'alarms' : 'alarm'}` : ''}</h3>${D.fine ? `<p>${D.fine}</p>` : ''}${newMiles(m)}<div class="row"><a class="btn go" href="#data">More forms</a><button id="again">Try again</button>${cardLink('cat', '29–30')}</div></div>`;
    $('#again').onclick = () => { dataDesk(id); scrollTo(0, 0); }; focusOn($('#fb .go'), $('#fb'));
  };
  $('#stop').onclick = end;
  $('#recs').onclick = e => {
    const c = e.target.closest('.cell'); if (!c || over || c.disabled) return; const r = +c.dataset.r, f = c.dataset.f, k = D.bad.findIndex(b => b[0].some(x => x[0] === r && x[1] === f));
    if (k >= 0) { if (found.has(k)) return; found.add(k); mark(k, 'hit'); $('#say').textContent = `${D.bad[k][1]}. ${found.size < D.bad.length ? `${D.bad.length - found.size} to go.` : ''}`; if (found.size === D.bad.length) end(); }
    else { miss++; c.classList.add('fine'); c.disabled = true; $('#say').textContent = miss < MAX ? `That entry is fine. ${MAX - miss} false ${MAX - miss > 1 ? 'alarms' : 'alarm'} left.` : 'That was the last false alarm.'; if (miss >= MAX) end(); }
  };
}

/* ---------- signal room ---------- */
function signal() {
  const N = 5, set = shuffle(SIGNALS, rnd()).slice(0, N), log = []; let i = 0, sum = 0;
  const turn = () => {
    const G = set[i], ck = shuffle(G.c.map((c, j) => j), rnd()), opts = shuffle(G.o, rnd()); let left = 3, key = false; const xs = G.v.map((_, j) => G.y0 + j);
    show(`<div class="row between"><h1>Signal room</h1><p class="tot"><b>${sum}</b> points</p></div>${dots(N, i, log.map(x => +(x[1] > 0)))}<div class="mystery"><div><p class="ctx"><b>${G.n}</b> ${G.s}</p><figure class="fig">${chart({ x: xs, sets: [{ v: G.v, c: 'seen', n: '' }], alt: `${G.what}, cases per 10 000 births: ${G.v.map((v, j) => `${xs[j]} ${v}`).join(', ')}` })}<figcaption>${G.what}, cases per 10 000 births</figcaption></figure></div>
    <div><h2>Investigate</h2><p class="dim" id="left">You have time for three checks.</p><div class="opts" id="cks">${ck.map(j => `<button class="opt ckb" data-j="${j}"><span>${G.c[j][0]}</span></button>`).join('')}</div><h2>Your conclusion</h2><div class="opts" id="op">${opts.map(x => `<button class="opt" data-i="${G.o.indexOf(x)}"><span>${x}</span><span class="tag"></span></button>`).join('')}</div><div id="fb" aria-live="polite"></div></div></div>`);
    $$('.ckb').forEach(b => b.onclick = () => {
      const c = G.c[+b.dataset.j]; left--; if (c[2]) key = true; b.disabled = true; b.classList.add('told'); b.innerHTML = `<span><strong>${c[0]}</strong><br>${c[1]}</span>`;
      $('#left').textContent = left ? `Time for ${left} more ${left > 1 ? 'checks' : 'check'}, or decide now.` : 'No time for more checks. What do you conclude?'; if (!left) $$('.ckb:not(:disabled)').forEach(x => { x.disabled = true; x.classList.add('shut'); });
    });
    $$('#op .opt').forEach(b => b.onclick = () => {
      const ok = b.dataset.i === '0', pts = ok ? key ? 5 : 3 : 0; sum += pts; S().pts += pts * 2; log.push([G, pts]); i++; if (ok && key) S().miles.signal = 1; save();
      $$('.ckb').forEach(x => { x.disabled = true; });
      $$('#op .opt').forEach(x => { x.disabled = true; if (x.dataset.i === '0') { x.classList.add('yes'); $('.tag', x).textContent = ok ? 'Correct' : 'Answer'; } else if (x === b) { x.classList.add('no'); $('.tag', x).textContent = 'Not this'; } });
      $('#fb').innerHTML = fbox(ok, ok ? key ? 'Well investigated: 5 points' : 'Right, but without the evidence: 3 points' : 'Not this time', `${G.why}${key ? '' : ` The check that settles it: ${low(G.c.find(c => c[2])[0])}. ${G.c.find(c => c[2])[1]}`}`, i < N ? 'Next signal' : 'See the result', cardLink(G.card, G.p));
      $('#next').onclick = i < N ? () => { turn(); scrollTo(0, 0); } : end; focusOn($('#next'), $('#fb'));
    });
  };
  const end = () => result({ key: 'signal', n: sum, head: `${sum} of ${N * 5} points`, text: sum >= 20 ? 'You check the system first, then the population, and you do not cry wolf.' : 'Start with what changed in the programme. Then ask about care, and then about the population.', missHead: 'Your signals', miss: log.map(x => `<strong>${x[0].n}</strong> (${x[1]} of 5): ${x[0].o[0]}.`), again: signal, card: 'change' });
  turn();
}

/* ---------- put in order ---------- */
function order() {
  const set = ORDERS, slips = []; let i = 0;
  const turn = () => {
    const O = set[i], mix = shuffle(O.s, rnd()); let n = 0, bad = 0; const hurt = new Set();
    show(`<h1>Put it in order</h1>${dots(set.length, i, slips.map(x => +(x === 0)))}<p class="ctx"><b>${O.n}</b> Tap the steps from first to last.</p><div class="two ord"><ol class="done" id="dn"></ol><div class="opts" id="op">${mix.map(x => `<button class="opt" data-j="${O.s.indexOf(x)}"><span>${x}</span></button>`).join('')}</div></div><p class="note" id="say" aria-live="polite">What comes first?</p><div id="fb" aria-live="polite"></div>`);
    $$('#op .opt').forEach(b => b.onclick = () => {
      $$('#op .no').forEach(x => x.classList.remove('no'));
      if (+b.dataset.j === n) { $('#dn').insertAdjacentHTML('beforeend', `<li>${O.s[n]}</li>`); b.remove(); n++; $('#say').textContent = n < 8 ? 'Yes. And then?' : ''; if (n === 8) fin(); else $('#op .opt')?.focus({ preventScroll: true }); }
      else { b.classList.add('no'); if (!hurt.has(n)) { hurt.add(n); bad++; } $('#say').textContent = 'Not yet. Something else comes before it.'; }
    });
    const fin = () => { slips.push(bad); S().pts += Math.max(0, 8 - bad); i++; save(); $('#op').remove(); $('#say').remove(); $('#fb').innerHTML = fbox(!bad, bad ? `Done, ${8 - bad} of 8 at the first attempt` : 'All eight at the first attempt', 'Real programmes differ in the details. The point is that everyone knows the order, and who does each step.', i < set.length ? 'Next sequence' : 'See the result', cardLink(O.card, O.p)); $('#next').onclick = i < set.length ? () => { turn(); scrollTo(0, 0); } : end; focusOn($('#next'), $('#fb')); };
  };
  const end = () => { const n = 24 - slips.reduce((a, b) => a + b, 0); result({ key: 'order', n, head: `${n} of 24 steps at the first attempt`, text: 'Try drawing the same flow for your own programme. Where do forms wait?', again: order, card: 'process' }); };
  turn();
}

/* ---------- indicator lab ---------- */
function dqiSet() {
  const r = rng(rnd()), I = (a, b) => a + (b - a) * r(), births = Math.round(I(90, 240)) * 1000, n = x => Math.round(x * births / 1e4), k = 3 + Math.floor(r() * 5), f = shuffle([0, 1, 2, 3, 4, 5, 6, 7].map(i => +(i < k)), rnd());
  let tot = f[0] ? I(13, 18) : I(6, 9.8); const w = f[1] ? [.56, .27, .17] : r() < .5 ? [.3, .46, .24] : [.5, .16, .34], [lp, cp, cl] = w.map(x => n(tot * x));
  const an1 = f[2] ? I(2.9, 4.2) : I(1.2, 1.75), ra = f[4] ? I(1.08, 1.25) : I(1.7, 2.6), sbp = f[2] ? an1 * ra : Math.min(an1 * ra, 3.2 - 0), an = n(f[2] ? an1 : sbp / ra), sb = n(sbp), en = f[3] ? Math.round(an * I(.25, .55)) : Math.round(an * I(1.12, 1.35));
  const gs = n(f[5] ? I(2.6, 4) : I(1.1, 1.7)), om = Math.round(gs * (f[5] ? I(.45, .8) : I(1.25, 1.7))), side = Math.round(cl * (f[6] ? I(.86, .97) : I(.45, .72))), iso = Math.round(gs * (f[7] ? I(.85, .93) : I(.5, .7)));
  const rate = x => x / births * 1e4, R = (x) => per(rate(x)), all = lp + cp + cl, ntd = sb + an + en;
  return { births, rows: [['Cleft lip and palate', lp], ['Cleft palate only', cp], ['Cleft lip only', cl, `side given in ${side}`], ['Spina bifida', sb], ['Anencephaly', an], ['Encephalocele', en], ['Gastroschisis', gs, `isolated in ${iso}`], ['Omphalocele', om]],
    q: [['Oral clefts: more than 11.1 per 10 000 births', rate(all) > 11.1, `${all} cases, ${R(all)} per 10 000.`, 'Which hospital units are not reporting? Are cleft palates looked for with a light?', 'Ascertainment'],
      ['Order: cleft lip and palate, then cleft palate, then cleft lip', lp > cp && cp > cl, `${lp}, ${cp}, ${cl}.`, 'Are cleft palates missed at birth, or coded as something else?', 'Ascertainment'],
      ['Neural tube defects: more than 5.7 per 10 000 births', rate(ntd) > 5.7, `${ntd} cases, ${R(ntd)} per 10 000.`, 'Are stillbirths and terminations captured?', 'Ascertainment'],
      ['Order: spina bifida, then anencephaly, then encephalocele', sb > an && an > en, `${sb}, ${an}, ${en}.`, 'Is anencephaly missed, or is another lesion coded as encephalocele?', 'Ascertainment'],
      ['Spina bifida ÷ anencephaly: between 1.00 and 1.33', sb / an > 1 && sb / an < 1.33, `${sb} ÷ ${an} = ${(sb / an).toFixed(2)}.`, 'A high ratio suggests missing anencephaly. Look at stillbirths first.', 'Ascertainment'],
      ['Gastroschisis more common than omphalocele', gs > om, `${gs} and ${om}.`, 'Do descriptions mention the cord and a membrane?', 'Ascertainment'],
      ['Cleft lip: side given in more than 80% of cases', side / cl > .8, `${side} of ${cl} = ${pct(side, cl)}%.`, 'Does the form ask for left, right or both?', 'Description'],
      ['Gastroschisis: more than 80% isolated', iso / gs > .8, `${iso} of ${gs} = ${pct(iso, gs)}%.`, 'Is bowel atresia counted as a separate anomaly? Are some cases really omphalocele?', 'Classification']] };
}
function dqi() {
  const D = dqiSet(), say = {};
  show(`<h1>Indicator lab</h1><p>A programme has sent its yearly figures. Use the data to decide whether each quality indicator is achieved.</p><div class="lab"><section class="labt"><table class="dt"><caption>${fmt(D.births)} births</caption><thead><tr><th scope="col">Condition</th><th scope="col">Cases</th><th scope="col">Per 10 000</th></tr></thead><tbody>${D.rows.map(r => `<tr><th scope="row">${r[0]}${r[2] ? `<small>${r[2]}</small>` : ''}</th><td>${r[1]}</td><td>${per(r[1] / D.births * 1e4)}</td></tr>`).join('')}</tbody></table></section>
  <section><ol class="inds">${D.q.map((q, j) => `<li id="i${j}"><p>${q[0]}</p><div class="yn" role="group" aria-label="${esc(q[0])}"><button data-j="${j}" data-v="1" aria-pressed="false">Achieved</button><button data-j="${j}" data-v="0" aria-pressed="false">Not achieved</button></div></li>`).join('')}</ol><button class="go" id="ck" disabled>Check all eight</button><div id="fb" aria-live="polite"></div></section></div>`);
  $$('.yn button').forEach(b => b.onclick = () => { say[b.dataset.j] = b.dataset.v === '1'; $$('button', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b)); $('#ck').disabled = Object.keys(say).length < 8; });
  $('#ck').onclick = () => {
    let ok = 0; D.q.forEach((q, j) => { const r = say[j] === q[1]; ok += r; const li = $('#i' + j); li.classList.add(r ? 'yes' : 'no'); $('.yn', li).remove(); li.insertAdjacentHTML('beforeend', `<p class="small"><strong>${q[1] ? 'Achieved' : 'Not achieved'}.</strong> ${q[2]} ${r ? '' : 'You said the opposite. '}${q[1] ? '' : `<br>Ask: ${low(q[3])}`}</p>`); });
    $('#ck').remove(); S().pts += ok * 2; best('dqi', ok); active(); const m = milestones(), bad = D.q.filter(q => !q[1]).length;
    $('#fb').innerHTML = `<div class="fb"><h3 class="${ok === 8 ? 'yes' : 'no'}">${ok} of 8 judged correctly</h3><p>This programme misses ${bad} of 8 indicators. That is where to look first, not a reason to blame anyone.</p>${newMiles(m)}<div class="row"><button class="go" id="again">Another programme</button><a class="btn" href="#drills">All drills</a>${cardLink('dqiasc', '226–230')}</div></div>`;
    $('#again').onclick = () => { dqi(); scrollTo(0, 0); }; focusOn($('#again'), $('#fb'));
  };
}

/* ---------- your programme ---------- */
const cl = x => Math.max(0, Math.min(100, x));
const avg = m => Math.round((m.c + m.a + m.t + m.r) / 4);
const meters = (m, was) => `<div class="meters">${PROG.keys.map(([k, n, d]) => { const df = was ? m[k] - was[k] : 0; return `<div><span class="ml"><strong>${n}</strong><span>${m[k]}${df ? ` <em class="${df > 0 ? 'up' : 'dn'}">${df > 0 ? '+' : '−'}${Math.abs(df)}</em>` : ''}</span></span><span class="fill"><b style="width:0"></b><b style="width:${m[k]}%"></b></span><small>${d}</small></div>`; }).join('')}</div>`;
const bonus = (y, m) => !y ? 0 : m.r >= 70 ? 2 : m.r < 30 ? -2 : 0;
function programme() {
  const G = S().sim;
  if (!G) {
    const b = S().best.sim;
    show(`<div class="simtop"><div><h1>Your programme</h1><p class="def">${PROG.intro}</p><p>Each year you have funds and several decisions. You cannot afford the best of everything, so choose what matters most. What you do not spend, you keep.</p>${b != null ? `<p class="note">Your best result so far: ${b} of 100.</p>` : ''}<button class="go" id="go">Accept the job</button></div><div class="soft proto"><h2>Where you start</h2>${meters(PROG.start)}</div></div>`);
    $('#go').onclick = () => { S().sim = { y: 0, m: { ...PROG.start }, cash: PROG.stages[0].funds, log: [], c: [] }; save(); programme(); scrollTo(0, 0); };
    return;
  }
  if (G.y >= PROG.stages.length) return simEnd(G);
  if (G.log[G.y]) return simNews(G);
  const st = PROG.stages[G.y], ch = Array(st.d.length).fill(null);
  show(`<div class="row between"><h1><span class="yr">${G.y ? 'Year ' + G.y : 'Before you start'}</span>${st.n}</h1><button class="link" id="quit">Start over</button></div><p>${st.s}</p>${meters(G.m)}
  <div class="purse" id="purse" aria-live="polite"></div>
  ${st.d.map((d, j) => `<section class="step"><p class="stem" id="d${j}">${j + 1}. ${d.q}</p><div class="opts" role="group" aria-labelledby="d${j}">${d.o.map((o, k) => `<button class="opt pay" data-j="${j}" data-k="${k}" aria-pressed="false"><span>${o[0]}</span><span class="cost">${o[1] ? `${o[1]}<small>funds</small>` : 'Free'}</span></button>`).join('')}</div></section>`).join('')}
  <div class="row"><button class="go" id="do" disabled>Carry out the plan</button><span class="note" id="why"></span></div>`);
  const draw = () => {
    const sp = ch.reduce((s, k, j) => s + (k == null ? 0 : st.d[j].o[k][1]), 0), left = G.cash - sp, open = ch.filter(k => k == null).length;
    $('#purse').innerHTML = `<span><strong>${left}</strong> of ${G.cash} funds left</span><span class="coins" aria-hidden="true">${Array.from({ length: G.cash }, (_, i) => `<i class="${i < left ? 'on' : ''}"></i>`).join('')}</span>`; $('#purse').classList.toggle('over', left < 0);
    $('#do').disabled = !!open || left < 0; $('#why').textContent = left < 0 ? `You are ${-left} over budget. Choose something cheaper.` : open ? `${open} ${open > 1 ? 'decisions' : 'decision'} left.` : '';
  };
  $$('.pay').forEach(b => b.onclick = () => { const j = +b.dataset.j, k = +b.dataset.k; ch[j] = ch[j] === k ? null : k; $$(`.pay[data-j="${j}"]`).forEach(x => x.setAttribute('aria-pressed', ch[j] === +x.dataset.k)); draw(); });
  $('#quit').onclick = () => simQuit();
  $('#do').onclick = () => {
    const was = { ...G.m }; ch.forEach((k, j) => { const o = st.d[j].o[k]; G.cash -= o[1]; for (const e in o[2]) G.m[e] = cl(G.m[e] + o[2][e]); });
    G.log[G.y] = { ch, was, m: { ...G.m } }; G.c[G.y] = G.m.c; active(); save(); programme(); scrollTo(0, 0);
  };
  draw();
}
function simQuit() {
  const d = K.dlg; d.setAttribute('aria-label', 'Start over');
  d.innerHTML = '<h2>Start over?</h2><p>Your decisions in this run will be lost. Your best result stays.</p><div class="row"><button id="keep" autofocus>Keep playing</button><button class="danger" id="yes">Start over</button></div>';
  $('#keep').onclick = () => d.close(); $('#yes').onclick = () => { S().sim = null; save(); d.close(); programme(); scrollTo(0, 0); }; d.showModal();
}
const chips = e => PROG.keys.filter(k => e[k[0]]).map(k => `<span class="chip ${e[k[0]] > 0 ? 'up' : 'dn'}">${k[1]} ${e[k[0]] > 0 ? '+' : '−'}${Math.abs(e[k[0]])}</span>`).join('');
function simNews(G) {
  const st = PROG.stages[G.y], L = G.log[G.y], last = G.y === PROG.stages.length - 1, nx = PROG.stages[G.y + 1], bo = last ? 0 : bonus(G.y + 1, G.m);
  show(`<h1><span class="yr">${G.y ? 'Year ' + G.y : 'Before you start'}</span>What happened</h1>${meters(G.m, L.was)}<ol class="news">${st.d.map((d, j) => { const o = d.o[L.ch[j]]; return `<li><p class="dim">${d.q}</p><h3>${o[0]}</h3><p>${o[3]}</p><p>${chips(o[2])}<span class="dim small"> Manual p. ${o[4]}</span></p></li>`; }).join('')}</ol>
  ${last ? '' : `<p class="note">${G.cash} left over, and ${nx.funds} for the new year.${bo > 0 ? ` The ministry trusts you and adds ${bo}.` : bo < 0 ? ` Trust is low, and the ministry cuts ${-bo}.` : ''}</p>`}<button class="go" id="nx">${last ? 'See the five-year review' : `Go to year ${G.y + 1}`}</button>`);
  $('#nx').onclick = () => { G.y++; if (!last) G.cash = Math.max(0, G.cash + nx.funds + bo); save(); programme(); scrollTo(0, 0); };
}
function simEnd(G) {
  const sc = avg(G.m), pickd = PROG.stages.map((s, i) => s.d.map((d, j) => [d, G.log[i].ch[j]])), flags = pickd.flat().map(([d, k]) => d.o[k][5]).filter(Boolean), prev = flags.includes('prevent'), rh = flags.includes('refhosp');
  const truth = prev ? PROG.truth : PROG.truth.map(() => PROG.flat), seen = truth.map((t, i) => Math.round(t * (i < 4 ? G.c[i + 1] : G.m.c) / 10) / 10);
  if (!G.done) { G.done = 1; S().pts += Math.max(0, sc - (S().best.sim || 0)); best('sim', sc); if (prev) S().miles.prevent = 1; active(); }
  const m = milestones(), H = sc >= 85 ? ['A programme that others come to visit', 'Your data are complete, correct and on time, and people trust you with their stories.'] : sc >= 70 ? ['A sound programme', 'Decision-makers can rely on most of what you report. You know where the weak points are.'] : sc >= 50 ? ['A programme with gaps', 'It runs, but some of your figures would mislead a minister who took them literally.'] : ['A programme in danger', 'The ministry is wondering whether to keep it. The manual has a chapter for each of your problems.'];
  const gap = G.m.c, better = pickd.flat().flatMap(([d, k]) => k ? [[d, k]] : []);
  show(`<h1><span class="yr">Five-year review</span>${H[0]}</h1><p class="big">${sc} of 100</p>${newMiles(m)}<p class="def">${H[1]}</p>${meters(G.m, PROG.start)}
  <div class="two wide gap"><section><h2>What was true, and what you saw</h2><figure class="fig">${rh ? '<p>All your data came from one referral hospital. Its prevalence was about ten times that of the province, so the two lines cannot be drawn on the same chart.</p>' : chart({ x: [1, 2, 3, 4, 5].map(y => 'Year ' + y), sets: [{ v: truth, c: 'true', n: 'True' }, { v: seen, c: 'seen', n: 'What you saw' }], alt: `Neural tube defects per 10 000 births. True: ${truth.join(', ')}. What you saw: ${seen.join(', ')}` }) + '<figcaption>Neural tube defects per 10 000 births, years 1 to 5. A simplified model.</figcaption>'}</figure></section>
  <section><h2>What it meant</h2><p>${prev ? (rh ? 'You pressed for fortification, and fewer babies were affected. But data from one referral hospital could not show it.' : `You pressed for fortification. In year 5 about 50 fewer babies had a neural tube defect.${gap >= 80 ? ' Your data were complete enough to show it.' : ' Your data were too incomplete to prove it.'}`) : flags.includes('refer') ? 'Affected babies reached specialists earlier. The number of affected babies did not change, because nobody used the data for prevention.' : 'The number of affected babies did not change. Surveillance reaches its purpose when somebody acts on it.'}</p><p>${gap >= 80 ? `You found about ${gap} of every 100 cases.` : `You found only about ${gap} of every 100 cases. The rest never reached a report.`}</p></section></div>
  ${better.length ? `<h2>What you might try next time</h2><ul class="next">${better.map(([d, k]) => `<li><strong>${d.q}</strong> You chose: ${low(d.o[k][0])}. Another way: ${low(d.o[0][0])}. <span class="dim">Manual p. ${d.o[0][4]}</span></li>`).join('')}</ul>` : ''}
  <div class="row"><button class="go" id="again">Run another five years</button><a class="btn" href="#drills">Go to the drills</a></div>`);
  $('#again').onclick = () => { S().sim = null; save(); programme(); scrollTo(0, 0); };
}

/* ---------- drills page ---------- */
const DR = {
  map: ['map', 'map', 'Catchment maps', 'Tap the babies that belong in the register', 6], desk: ['prevalence', 'calc', 'Prevalence desk', 'Build the numerator and the denominator', 6], triage: ['triage', 'gate', 'In or out?', 'Apply a case definition to ten babies', 10],
  signal: ['signal', 'signal', 'Signal room', 'Investigate five lines that moved', 25], order: ['order', 'order', 'Put it in order', 'Three sequences of eight steps', 24], dqi: ['dqi', 'gauge', 'Indicator lab', 'Judge eight quality indicators', 8],
};
const drTile = k => { const d = DR[k], b = S().best[k]; return tile(d[0], icon(d[1]), d[2], `${d[3]}${b ? `. Best ${b} of ${d[4]}` : ''}`); };
const dataTile = () => { const n = DESKS.filter(D => S().best[D.id] != null).length; return tile('data', icon('table'), 'Data desk', n ? `${n} of ${DESKS.length} batches checked` : 'Find the errors in three batches of forms'); };
const UD = { cover: ['map', 'triage'], prev: ['desk', 'signal'], find: ['order'], qual: ['data', 'order'], dqi: ['dqi'], code: ['data'] };
const drillsFor = u => [...(UD[u] || []).map(k => k === 'data' ? dataTile() : drTile(k)), ...SORTS.filter(s => s.u === u).map(sortTile)];
function drills() {
  const b = S().best.sim;
  show(`<h1>Drills</h1><p>Short sets for the decisions a programme manager makes every week.</p>
  <a class="feature" href="#programme"><span class="fic">${icon('prog')}</span><span><strong>Your programme</strong><span>Five years, one province, a small budget. ${b != null ? `Your best result is ${b} of 100.` : 'It takes about fifteen minutes, and you can stop at any time.'}</span></span></a>
  <h2>Count</h2><div class="grid gap">${['map', 'triage', 'desk'].map(drTile).join('')}</div>
  <h2>Check</h2><div class="grid gap">${dataTile()}${['signal', 'dqi', 'order'].map(drTile).join('')}</div>
  <h2>Sort</h2><p>One statement at a time. Where does it belong?</p><div class="grid">${SORTS.map(sortTile).join('')}</div>`);
}

const allS = f => SORTS.every(s => f(S().best['s-' + s.id] || 0));
K.run({
  key: 'plancountact.v1', src: 'Manual', source: 'Manual', doTitle: 'In your programme', icon,
  lookupLead: 'Look up a topic or a term. Page numbers refer to the printed manual.', lookupHint: 'Try residence, passive or stillbirth',
  afterRound: '<a class="btn" href="#programme">Run your programme</a>',
  ranks: [[0, 'Newcomer'], [150, 'Data collector'], [500, 'Hospital champion'], [1200, 'Coordinator'], [2500, 'Programme manager']],
  bests: { map: 6, desk: 6, triage: 10, d1: 100, d2: 100, d3: 100, signal: 25, order: 24, dqi: 8, sim: 100 }, flags: ['signal', 'prevent'],
  miles: [
    ['round', 'First round', 'Finish a practice round.', () => S().miles.round],
    ['week', 'Steady week', 'Practise on three days in one week.', () => K.weekCount() >= 3],
    ['map', 'Knows the borders', 'Get six perfect registers in a row on the catchment maps.', () => S().best.map === 6],
    ['desk', 'Above and below', 'Get all six calculations right at the prevalence desk.', () => S().best.desk === 6],
    ['triage', 'Clean register', 'Decide on ten babies without a mistake.', () => S().best.triage === 10],
    ['data', 'Nothing slips through', 'Reach 100% on every batch at the data desk.', () => DESKS.every(D => S().best[D.id] === 100)],
    ['signal', 'No false alarm', 'Explain a signal with the evidence to prove it.', () => S().miles.signal],
    ['dqi', 'Reads the gauges', 'Judge all eight indicators correctly.', () => S().best.dqi === 8],
    ['sorts', 'Everything in its place', 'Score 80% or more in every sorting drill.', () => allS(x => x >= 80)],
    ['prevent', 'From data to action', 'In your programme, use the data to press for prevention.', () => S().miles.prevent],
    ['sim', 'Others come to visit', 'Reach 85 in your programme.', () => S().best.sim >= 85],
    ['cal', 'Knows what they know', 'Be right on 90% of at least 20 “I’m sure” answers.', () => S().cal.sr + S().cal.sw >= 20 && pct(S().cal.sr, S().cal.sr + S().cal.sw) >= 90],
    ['keep', 'It stuck', 'Retain a whole unit.', () => UNITS.some(u => { const s = K.unitStat(u.id); return s.kept === s.n; })],
  ],
  home, drillsFor,
  views: { welcome: () => welcome(), home, drills, programme, map: maps, prevalence: desk, triage, data, signal, order, dqi },
  dyn: { desk: dataDesk }, tops: { desk: 'drills', map: 'drills', prevalence: 'drills', triage: 'drills', data: 'drills', signal: 'drills', order: 'drills', dqi: 'drills' },
});
}
