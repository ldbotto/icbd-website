/* Look, Link, Prevent: app logic for the case studies lab. Shared parts are in core.js, content in content-*.js. */
{
const { $, $$, esc, by, pct, low, save, dayStr, active, hash, shuffle, rnd, due, pick, dailyPick, milestones, newMiles, best, show, dots, ref, focusOn, tile, cardLink, used, askReset, ask, startRound, band, sortTile, result } = K;
const S = () => K.S;

/* ---------- icons, drawn in the style of the logo ---------- */
const W = 'fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"', B = W.replace('#fff', '#8fd0e0'), P = W.replace('#fff', '#f27a8a');
const ICON = {
  look: `<circle cx="44" cy="44" r="24" ${W}/><path d="M62 62L81 81" ${W}/><circle cx="44" cy="38" r="7" fill="#f27a8a"/><path d="M32 57a12 12 0 0 1 24 0" ${B}/>`,
  spine: `<g fill="#fff"><rect x="38" y="16" width="24" height="10" rx="5"/><rect x="38" y="31" width="24" height="10" rx="5"/><rect x="38" y="74" width="24" height="10" rx="5"/></g><circle cx="50" cy="57" r="12" fill="#f27a8a"/><path d="M26 22V78M74 22V78" ${B}/>`,
  mouth: `<path d="M20 64C20 34 32 20 50 20S80 34 80 64" ${W}/><path d="M50 40V78" ${P} stroke-width="11"/><path d="M32 66V72M68 66V72" ${B}/>`,
  hand: `<path d="M40 84V58M40 58V26M53 58V20M66 60V28M40 58H66V84" ${W}/><path d="M26 62L18 48" ${P} stroke-dasharray="1 10"/>`,
  link: `<circle cx="28" cy="32" r="10" fill="#f27a8a"/><circle cx="73" cy="30" r="10" fill="#fff"/><circle cx="50" cy="74" r="10" fill="#8fd0e0"/><path d="M41 31H60M33 43L43 63M67 41L57 63" ${W}/>`,
  code: `<path d="M30 20H18V80H30M70 20H82V80H70" ${W}/><circle cx="50" cy="33" r="7" fill="#f27a8a"/><path d="M36 52H64M36 67H56" ${B}/>`,
  shield: `<path d="M50 15L79 26V48C79 66 67 78 50 85C33 78 21 66 21 48V26Z" ${W}/><path d="M37 50L47 60L64 40" ${P}/>`,
  chart: `<path d="M18 18V82H84" ${W}/><path d="M34 70V58M50 70V48M66 70V54" ${B} stroke-width="10"/><circle cx="66" cy="34" r="8" fill="#f27a8a"/>`,
  sort: `<circle cx="50" cy="26" r="10" fill="#f27a8a"/><path d="M42 42L30 52M58 42L70 52" ${W}/><path d="M18 58V80H42V58" ${W}/><path d="M58 58V80H82V58" ${B}/>`,
  clue: `<path d="M36 38a14 14 0 1 1 21 12c-5 3-7 6-7 11" ${W}/><circle cx="50" cy="78" r="6" fill="#f27a8a"/>`,
  form: `<rect x="24" y="16" width="52" height="68" rx="7" ${W}/><path d="M36 34H64M36 66H54" ${B}/><path d="M36 50H40M50 50H54M64 50H64" ${P}/>`,
  group: `<circle cx="50" cy="30" r="9" fill="#f27a8a"/><circle cx="26" cy="42" r="8" fill="#fff"/><circle cx="74" cy="42" r="8" fill="#fff"/><path d="M34 78V66a16 16 0 0 1 32 0V78" ${W}/><path d="M16 74V68a10 10 0 0 1 8-9M84 74V68a10 10 0 0 0-8-9" ${B}/>`,
};
const icon = n => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="20" fill="#0c5a66"/>${ICON[n] || ICON.sort}</svg>`;

/* ---------- drawings. All are schematic: no photographs of patients are used ---------- */
const fig = (vb, alt, body, cap) => `<figure class="art"><svg viewBox="0 0 ${vb}" role="img" aria-label="${esc(alt)}">${body}</svg>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
const table = (rows, hide) => `<table class="dt"><caption>Country of Loa, 2021 to 2024. ${String(LOA.births).replace(/(\d)(?=(\d{3})+$)/g, '$1 ')} births, live births only, hospital-based</caption><thead><tr><th scope="col">Condition</th><th scope="col">Cases</th><th scope="col">Per 10 000</th></tr></thead><tbody>${rows.map(r => `<tr class="l${r[4]}"><th scope="row">${r[0]}${r[1] ? ` <span class="dim">${r[1]}</span>` : ''}</th><td>${r[2]}</td><td class="${hide === r[0] ? 'q' : ''}">${hide === r[0] ? '?' : r[3].toFixed(1)}</td></tr>`).join('')}</tbody></table>`;
const PIC = {
  spine: () => fig('400 300', 'Schematic back of a baby with an open lesion in the midline above the line of the hip bones', `<path d="M120 20C104 70 108 130 120 176C124 210 112 240 108 290H292C288 240 276 210 280 176C292 130 296 70 280 20" class="sk"/><path d="M200 24V108M200 178V250" class="sl da"/><path d="M130 206C150 186 176 188 190 204M270 206C250 186 224 188 210 204" class="sl"/><path d="M60 196H296" class="sl da"/><text x="302" y="192">iliac</text><text x="302" y="209">crest</text><ellipse cx="200" cy="142" rx="36" ry="30" class="hot"/><path d="M178 136C190 126 210 126 222 136M182 152C194 160 208 160 218 152" class="sl th"/><path d="M164 92H236M164 86V98M236 86V98" class="sl th"/><text x="244" y="97">5 cm</text>`, 'Schematic drawing. The baby’s head is at the top.'),
  palate: () => fig('400 300', 'Schematic view into an open mouth: the gum is intact, and a wide gap runs through the hard and the soft palate', `<path d="M70 280C60 120 110 30 200 30S340 120 330 280Z" class="sk"/><path d="M104 280C98 150 130 74 200 74S302 150 296 280" class="sl"/><path d="M200 108C176 116 164 170 158 280H242C236 170 224 116 200 108Z" class="hole"/><path d="M108 196H160M240 196H292" class="sl da"/><text x="200" y="60" text-anchor="middle">gum</text><text x="132" y="180" text-anchor="middle">hard</text><text x="130" y="222" text-anchor="middle">soft</text>`, 'Schematic view into the mouth. The front is at the top.'),
  hand: () => fig('400 240', 'Schematic clenched hand with the second finger lying over the third and the fifth over the fourth', `<path d="M96 236V150C90 110 110 84 150 84H262C296 84 306 112 300 150L292 236" class="sk"/><path d="M196 88C206 84 220 96 218 118L212 168" class="sl" stroke-width="30"/><rect x="176" y="80" width="40" height="92" rx="20" class="sk"/><rect x="218" y="80" width="40" height="92" rx="20" class="sk"/><rect x="146" y="76" width="42" height="104" rx="21" class="hot" transform="rotate(-20 167 100)"/><rect x="254" y="82" width="36" height="86" rx="18" class="hot" transform="rotate(22 272 100)"/><path d="M104 160C126 146 150 176 178 186" class="sl"/><text x="126" y="64" text-anchor="middle">second</text><text x="306" y="64" text-anchor="middle">fifth</text>`, 'Schematic drawing. The second and the fifth finger lie over their neighbours.'),
  arm: () => fig('400 330', 'Schematic bones of two left arms. In a typical arm there are two forearm bones and a thumb. In the other arm, the bone on the thumb side and the thumb are missing, and the remaining bone is bowed.', (() => {
    const F = (x, y, n, sw = 0) => [0, 1, 2, 3].slice(4 - n).map(i => `<rect x="${x + i * 15}" y="${y + [8, 0, 3, 12][i]}" width="10" height="${[44, 52, 48, 36][i]}" rx="5" class="bon"/>`).join('');
    const f = (x, y) => [0, 1, 2, 3].map(i => `<rect x="${x + i * 15}" y="${y}" width="10" height="${[46, 54, 48, 36][i]}" rx="5" class="bon"/>`).join('');
    return `<rect x="96" y="26" width="24" height="112" rx="12" class="bon"/><rect x="80" y="144" width="16" height="106" rx="8" class="bon"/><rect x="118" y="144" width="16" height="106" rx="8" class="bon"/>${f(84, 260)}<rect x="60" y="250" width="10" height="38" rx="5" class="bon" transform="rotate(28 65 252)"/><rect x="280" y="26" width="24" height="112" rx="12" class="bon"/><path d="M306 146C324 180 316 216 292 246" fill="none" stroke="#0c5a66" stroke-width="20" stroke-linecap="round"/><path d="M306 146C324 180 316 216 292 246" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><g transform="rotate(26 290 256)">${f(264, 258)}</g><rect x="262" y="148" width="16" height="90" rx="8" class="gone"/><rect x="222" y="232" width="10" height="36" rx="5" class="gone" transform="rotate(48 227 250)"/><text x="72" y="196" text-anchor="end">radius</text><text x="142" y="196">ulna</text><text x="46" y="312" text-anchor="middle">thumb</text><text x="108" y="18" text-anchor="middle">typical</text><text x="292" y="18" text-anchor="middle">Matias</text>`;
  })(), 'Schematic drawing. Dashed: missing.'),
  tube: () => fig('400 320', 'Schematic trachea and oesophagus. The upper oesophagus ends in a pouch with a curled tube. The lower oesophagus connects to the trachea and leads to the stomach.', `<path d="M150 20V150C150 176 120 190 96 206M186 20V150C186 176 214 190 240 206" class="sl"/><path d="M150 150V20M186 20V150" class="sl"/><path d="M168 170L118 222M168 170L218 222" class="sl th"/><path d="M226 20V96C226 122 262 122 262 96V20" class="sk"/><path d="M244 12V84C244 104 256 100 252 88C248 78 238 86 244 98" class="hotl" style="stroke-width:5"/><path d="M186 138C216 140 236 156 236 186V244C200 250 196 300 250 300C306 300 304 246 268 246C262 246 262 240 262 232V180C262 140 226 116 186 112" class="sk"/><text x="60" y="80">trachea</text><text x="276" y="70">pouch</text><text x="276" y="178">lower</text><text x="276" y="196">oesophagus</text><text x="312" y="290">stomach</text>`, 'Schematic drawing. Pink: the tube, curled up in the pouch.'),
  fistula: () => fig('400 280', 'Schematic side view. The rectum ends high above the skin and connects to the bladder. There is no opening where the anus should be.', `<path d="M40 60C36 140 60 210 120 236C180 262 270 262 350 240" class="sl"/><path d="M100 90C70 100 70 160 110 170C150 178 180 150 170 116C160 88 130 80 100 90Z" class="sk"/><path d="M118 170C120 190 108 204 92 214" class="sl"/><path d="M330 30C330 70 296 74 280 96C262 120 262 150 236 152C214 154 206 138 212 118C222 84 262 80 268 30Z" class="sk"/><path d="M212 134C196 136 186 134 172 130" class="hotl" style="stroke-width:9"/><circle cx="262" cy="257" r="7" class="gone"/><text x="136" y="132" text-anchor="middle">bladder</text><text x="292" y="126">rectum</text><text x="190" y="176" text-anchor="middle">fistula</text><text x="262" y="212" text-anchor="middle">dimple, no opening</text><path d="M262 220V244" class="sl th"/>`, 'Schematic side view. The front of the body is on the left.'),
  belly: () => fig('400 210', 'Two schematic bellies. On the left, bowel lies in a sac and the cord arises from the sac. On the right, bowel lies free beside a normal cord.', `<path d="M20 40C10 100 20 160 40 196H160C180 160 190 100 180 40" class="sk"/><path d="M220 40C210 100 220 160 240 196H360C380 160 390 100 380 40" class="sk"/><circle cx="100" cy="110" r="42" class="hot" style="fill-opacity:.35"/><path d="M76 104c10-16 20 12 28-2s18 8 20 2M78 122c12-12 18 10 28-2s14 6 18 2" class="sl th"/><path d="M100 70C98 52 112 46 108 26" class="hotl"/><path d="M322 104C324 80 336 70 330 46" class="hotl"/><path d="M240 104c12-18 22 14 30 0s18 12 22-2M238 124c12-16 22 12 32-2s16 10 24-2M246 142c10-12 18 8 26-2s12 6 18 0" class="hotl" style="stroke-width:9"/><text x="100" y="18" text-anchor="middle">omphalocele</text><text x="292" y="18" text-anchor="middle">gastroschisis</text>`, 'Schematic drawing. You look at the baby from the front, so the baby’s right is on your left.'),
  loa1: () => `<div class="art"><table class="dt"><caption>Congenital anomalies in Loa</caption><thead><tr><th scope="col">Group</th><th scope="col">Cases</th></tr></thead><tbody>${LOA.first.map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</tbody></table></div>`,
  loa2x: () => `<div class="art">${table(LOA.rows, 'Spina bifida')}</div>`,
  after: () => `<div class="art"><table class="dt"><caption>Abdominal wall defects in Loa, per 10 000 births</caption><thead><tr><th scope="col">Condition</th><th scope="col">As reported</th><th scope="col">After the review</th></tr></thead><tbody><tr><th scope="row">Gastroschisis</th><td>0.7</td><td>3.4</td></tr><tr><th scope="row">Omphalocele</th><td>6.3</td><td>3.6</td></tr></tbody></table></div>`,
};

/* the baby, front and back, with nine places to examine */
const SHAPES = c => `<g class="${c}"><rect x="84" y="126" width="44" height="30"/><rect x="272" y="126" width="44" height="30"/><circle cx="106" cy="84" r="54"/><rect x="66" y="136" width="80" height="156" rx="38"/><circle cx="294" cy="84" r="54"/><rect x="254" y="136" width="80" height="156" rx="38"/></g>`;
const LIMBS = (c, w) => `<path d="M76 164L36 218M136 164L176 218M88 276L70 372M124 276L142 372M264 164L224 218M324 164L364 218M276 276L258 372M312 276L330 372" class="${c}" style="fill:none;stroke-width:${w};stroke-linecap:round"/>`;
const bodyMap = lab => `<div class="body"><svg viewBox="0 0 400 420" aria-hidden="true"><g style="stroke-width:6">${LIMBS('o', 32)}${SHAPES('o')}</g><g style="stroke-width:0">${LIMBS('f', 26)}${SHAPES('f')}</g><circle cx="88" cy="86" r="5" class="eye"/><circle cx="126" cy="86" r="5" class="eye"/><path d="M294 150V276" class="sl da"/><text x="106" y="414" text-anchor="middle">front</text><text x="294" y="414" text-anchor="middle">back</text></svg>${REGIONS.map(r => `<button class="pt" data-r="${r[0]}" aria-pressed="false" aria-label="${r[1]}" title="${r[1]}" style="left:${r[2]}%;top:${r[3]}%">${lab || ''}</button>`).join('')}</div>`;
const region = k => REGIONS.find(r => r[0] === k)[1];

/* ---------- steps ----------
   Each type: html(st, seed), wire(host, st, ready(bool, note)), check(host, st) -> {f: 0..1, x: extra text}, key(st): the answer for presenters */
const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const viaAsk = {
  html: () => '<div class="qa"></div>',
  wire: (h, st, ready, seed) => {
    const Q = { id: st.h, card: st.card, cx: ['', ''], stem: st.q, opts: st.o, k: st.k || 1, num: st.num, why: st.why };
    h._a = ask($('.qa', h), Q, { seed, plain: true }); const e = $('input[type=range]', h);
    if (e) e.addEventListener('input', () => ready(true));
    $$('.opt', h).forEach(b => b.addEventListener('click', () => { const n = $$('.opt[aria-pressed=true]', h).length; ready(st.k > 1 ? n > 1 : n > 0); }));
  },
  check: (h, st) => {
    const e = $('input[type=range]', h), v = e && +e.value, on = $$('.opt[aria-pressed=true]', h).map(b => $('span', b).innerHTML), key = (st.o || []).slice(0, st.k || 1).map(x => { const d = document.createElement('i'); d.innerHTML = x; return d.innerHTML; });
    const right = h._a.reveal(), hit = on.filter(x => key.includes(x)).length;
    return { f: right ? 1 : st.k > 1 ? Math.max(0, (hit - (on.length - hit)) / st.k) : 0, x: e ? `<p>Your estimate was ${v}${st.num.unit}. The answer is ${st.num.a}${st.num.unit}.</p>` : '' };
  },
};
const TYPE = {
  pick: { ...viaAsk, key: st => st.o.map((x, i) => i < (st.k || 1) ? `<span class="g">✓ ${x}</span>` : x), opts: st => shuffle(st.o, st.h) },
  num: { ...viaAsk, key: st => [`<span class="g">${st.num.a}${st.num.unit}</span>`] },
  point: {
    html: st => `<p class="stem">${st.q}</p>${bodyMap()}<p class="dim picked" aria-live="polite">Nothing selected yet.</p>`,
    wire: (h, st, ready) => $$('.pt', h).forEach(b => b.onclick = () => { $$('.pt', h).forEach(x => x.setAttribute('aria-pressed', x === b)); $('.picked', h).textContent = `Selected: ${low(region(b.dataset.r))}.`; ready(true); }),
    check: (h, st) => { const c = $('.pt[aria-pressed=true]', h).dataset.r, ok = c === st.a; $$('.pt', h).forEach(b => { b.disabled = true; b.setAttribute('aria-pressed', false); if (b.dataset.r === st.a) { b.classList.add('yes'); b.textContent = '✓'; } else if (b.dataset.r === c) { b.classList.add('no'); b.textContent = '×'; } }); $('.picked', h).textContent = `Answer: ${low(region(st.a))}.`; return { f: +ok, x: ok ? '' : `<p>${st.no?.[c] || st.no?.['*'] || ''}</p>` }; },
    key: st => [`<span class="g">${region(st.a)}</span>`],
  },
  exam: {
    html: () => `<p class="stem">Tap a place to examine it. Then decide whether the finding goes into the record.</p><div class="two wide"><div>${bodyMap()}</div><ul class="regs">${REGIONS.map(r => `<li data-r="${r[0]}"><button class="rb">${r[1]}</button></li>`).join('')}</ul></div>`,
    wire: (h, st, ready) => {
      const done = () => { const n = $$('.regs .open', h).length, d = $$('.regs .yn [aria-pressed=true]', h).length; ready(n > 0 && d === n, `${n} of ${REGIONS.length} places examined${d < n ? ', one decision is open' : ''}`); };
      const open = k => { const l = $(`.regs [data-r=${k}]`, h), p = $(`.pt[data-r=${k}]`, h); if (!l.classList.contains('open')) { l.classList.add('open'); p.classList.add('seen'); l.insertAdjacentHTML('beforeend', `<p>${st.regions[k][0]}</p><div class="yn" role="group" aria-label="${region(k)}"><button data-v="1" aria-pressed="false">Put on record</button><button data-v="0" aria-pressed="false">Normal</button></div>`); $$('.yn button', l).forEach(b => b.onclick = () => { $$('.yn button', l).forEach(x => x.setAttribute('aria-pressed', x === b)); p.textContent = b.dataset.v === '1' ? '!' : '✓'; done(); }); done(); } $('.yn button', l)?.focus({ preventScroll: true }); l.scrollIntoView({ block: 'nearest' }); };
      $$('.pt,.rb', h).forEach(b => b.onclick = () => open(b.dataset.r || b.parentNode.dataset.r)); ready(false, 'Nothing examined yet');
    },
    check: (h, st) => {
      let ok = 0; const skip = [];
      REGIONS.forEach(([k, n]) => { const l = $(`.regs [data-r=${k}]`, h), p = $(`.pt[data-r=${k}]`, h), c = $('.yn [aria-pressed=true]', l), [t, v] = st.regions[k], g = c && +c.dataset.v === v; $$('button', l).forEach(b => b.disabled = true); p.disabled = true; ok += +!!g; l.classList.add('open', g ? 'yes' : 'no'); p.classList.add(g ? 'yes' : 'no'); p.textContent = v ? '!' : '✓'; if (!c) { skip.push(low(n)); l.insertAdjacentHTML('beforeend', `<p>${t}</p>`); } $('.yn', l)?.remove(); l.insertAdjacentHTML('beforeend', `<em>${c ? '' : 'Not examined. '}${v ? 'Belongs in the record' : 'Normal'}</em>`); });
      return { f: ok / REGIONS.length, x: skip.length ? `<p>You did not examine: ${skip.join(', ')}. An exam from head to toe covers every place, every time.</p>` : '<p>You examined every place.</p>' };
    },
    key: st => REGIONS.map(([k, n]) => st.regions[k][1] ? `<span class="g">${n}: ${st.regions[k][0]}</span>` : `${n}: ${st.regions[k][0]}`),
  },
  build: {
    html: (st, seed) => `<p class="stem">${st.q}</p><p class="sheet" aria-live="polite"><i>Your description appears here.</i></p><div class="slots">${st.slots.map((s, i) => `<fieldset data-i="${i}"><legend>${s[0]}</legend><div class="yn">${shuffle(s[1], seed + i).map(x => `<button aria-pressed="false" data-v="${s[1].indexOf(x)}">${x}</button>`).join('')}</div></fieldset>`).join('')}</div>`,
    wire: (h, st, ready) => $$('.slots fieldset', h).forEach(f => $$('button', f).forEach(b => b.onclick = () => { $$('button', f).forEach(x => x.setAttribute('aria-pressed', x === b)); const on = $$('.slots [aria-pressed=true]', h).map(x => x.textContent), t = (st.pre || '') + on.join(st.slots[1][1][0][0] === st.slots[1][1][0][0].toUpperCase() ? '. ' : ', '); $('.sheet', h).textContent = t.charAt(0).toUpperCase() + t.slice(1) + '.'; ready(on.length === st.slots.length, `${on.length} of ${st.slots.length} chosen`); })),
    check: (h, st) => { let ok = 0; $$('.slots fieldset', h).forEach((f, i) => { const c = $('[aria-pressed=true]', f), g = c.dataset.v === '0'; ok += +g; $$('button', f).forEach(b => { b.disabled = true; if (b.dataset.v === '0') b.classList.add('ans'); }); f.insertAdjacentHTML('beforeend', `<p class="small"><strong>${g ? 'Right.' : 'Better: ' + low(st.slots[i][1][0]) + '.'}</strong> ${st.slots[i][2]}</p>`); }); return { f: ok / st.slots.length }; },
    key: st => st.slots.map(s => `${s[0]}: <span class="g">${s[1][0]}</span>. ${s[2]}`),
  },
  mark: {
    html: st => `<p class="stem">${st.q}</p><ul class="marks">${st.rows.map((r, i) => `<li data-i="${i}"><p id="m${i}">${r[0]}</p><div class="yn" role="group" aria-labelledby="m${i}">${st.opts.map(o => `<button data-v="${o[0]}" aria-pressed="false">${o[1]}</button>`).join('')}</div></li>`).join('')}</ul>`,
    wire: (h, st, ready) => $$('.marks li', h).forEach(l => $$('button', l).forEach(b => b.onclick = () => { $$('button', l).forEach(x => x.setAttribute('aria-pressed', x === b)); const n = $$('.marks [aria-pressed=true]', h).length; ready(n === st.rows.length, `${n} of ${st.rows.length} answered`); })),
    check: (h, st) => { let ok = 0; $$('.marks li', h).forEach((l, i) => { const r = st.rows[i], g = $('[aria-pressed=true]', l).dataset.v === r[1]; ok += +g; l.classList.add(g ? 'yes' : 'no'); $$('button', l).forEach(b => { b.disabled = true; if (b.dataset.v === r[1]) b.classList.add('ans'); }); l.insertAdjacentHTML('beforeend', `<p class="small">${g ? '' : `<strong>${st.opts.find(o => o[0] === r[1])[1]}.</strong> `}${r[2]}</p>`); }); return { f: ok / st.rows.length, x: `<p>${ok} of ${st.rows.length} right.</p>` }; },
    key: st => st.rows.map(r => `${r[0]}: <span class="g">${st.opts.find(o => o[0] === r[1])[1]}</span>. ${r[2]}`),
  },
  codes: {
    html: (st, seed) => `<p class="stem">${st.q}</p><p class="dim">Select all that apply.</p><div class="tray">${shuffle(st.tray, seed).map(c => `<button class="opt" aria-pressed="false" data-c="${c[0]}"><b>${c[0]}</b><span>${c[1]}</span><span class="tag"></span></button>`).join('')}</div>`,
    wire: (h, st, ready) => $$('.tray .opt', h).forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); ready($$('.tray [aria-pressed=true]', h).length > 0); }),
    check: (h, st) => { let hit = 0, bad = 0; const need = st.tray.filter(c => c[2] === 1).length; $$('.tray .opt', h).forEach(b => { const c = st.tray.find(x => x[0] === b.dataset.c), s = b.getAttribute('aria-pressed') === 'true'; b.disabled = true; if (s && c[2] === 1) hit++; if (s && !c[2]) bad++; b.classList.add(c[2] === 1 ? 'yes' : c[2] ? 'may' : s ? 'no' : 'x'); $('.tag', b).textContent = c[2] === 1 ? (s ? 'Correct' : 'Missed') : c[2] ? 'Optional' : s ? 'Not this' : ''; $('span', b).insertAdjacentHTML('beforeend', `<small>${c[3]}</small>`); }); return { f: Math.max(0, (hit - bad) / need) }; },
    key: st => st.tray.map(c => `${c[2] === 1 ? `<span class="g">✓ ${c[0]} ${c[1]}</span>` : `${c[0]} ${c[1]}${c[2] ? ' (optional)' : ''}`}. ${c[3]}`), opts: st => shuffle(st.tray, st.h).map(c => `${c[0]} ${c[1]}`),
  },
  rows: {
    html: st => `<p class="stem">${st.q}</p><div class="trs"><div class="tr trh"><span>Condition</span><span>Cases</span><span>Per 10&nbsp;000</span></div>${LOA.rows.map((r, i) => `<button class="tr l${r[4]}" data-i="${i}" aria-pressed="false"><span>${r[0]}</span><span>${r[2]}</span><span>${r[3].toFixed(1)}</span></button>`).join('')}</div>`,
    wire: (h, st, ready) => { let on = []; $$('button.tr', h).forEach(b => b.onclick = () => { on = on.includes(b) ? on.filter(x => x !== b) : [...on, b].slice(-st.a.length); $$('button.tr', h).forEach(x => x.setAttribute('aria-pressed', on.includes(x))); ready(on.length === st.a.length, `${on.length} of ${st.a.length} selected`); }); },
    check: (h, st) => { let ok = 0; $$('button.tr', h).forEach(b => { const s = b.getAttribute('aria-pressed') === 'true', g = st.a.includes(+b.dataset.i); b.disabled = true; if (g) b.classList.add('yes'); else if (s) b.classList.add('no'); ok += +(s && g); }); return { f: ok / st.a.length }; },
    key: st => [`<span class="g">${st.a.map(i => LOA.rows[i][0]).join(' and ')}</span>`],
  },
};
const story = st => `${(st.s || []).map(x => `<p>${x}</p>`).join('')}${st.pic ? PIC[st.pic]() : ''}`;
const praise = f => f === 1 ? 'All correct' : f >= .75 ? 'Nearly complete' : f >= .4 ? 'Partly right' : 'Not this time';
/* one step on screen: o = {top: html, seed, next: label, done(f), go()} */
function playStep(st, o) {
  const T = TYPE[st.t], side = st.t !== 'exam';
  show(`${o.top}<div class="step ${side ? 'side' : ''}"><div class="story"><h1>${st.h}</h1>${story(st)}</div><div class="task">${T.html(st, o.seed)}<div class="row send"><button class="go" id="chk" disabled>${st.t === 'exam' ? 'Finish the exam' : 'Check'}</button><span class="dim" id="nt" aria-live="polite"></span></div><div class="fbk" aria-live="polite"></div></div></div>`);
  const h = $('.task'), b = $('#chk'); o.wire?.();
  T.wire(h, st, (ok, note) => { b.disabled = !ok; $('#nt').textContent = note || ''; }, o.seed);
  b.onclick = () => {
    const r = T.check(h, st), p = Math.round(10 * r.f), fb = $$('.fbk', h).pop(); S().pts += p; $('.send', h).remove(); o.done(r.f);
    fb.innerHTML = `<div class="fb"><h3 class="${r.f >= .75 ? 'yes' : 'no'}">${praise(r.f)}${p ? ` <span class="small">+${p} points</span>` : ''}</h3>${r.x || ''}<p>${st.why}</p><div class="row"><button class="go" id="next">${o.next}</button>${cardLink(st.card, st.p)}</div></div>`;
    $('#next').onclick = () => { o.go(); scrollTo(0, 0); }; focusOn($('#next'), fb);
  };
}

/* ---------- cases ---------- */
const runs = () => S().sim || (S().sim = {});
const caseBest = c => S().best['c-' + c.id];
const caseTile = c => { const r = S().sim?.[c.id], b = caseBest(c); return `<li><a class="case" href="#case-${c.id}"><span class="cic">${icon(c.ico)}</span><span><strong>${c.n}</strong>${c.lead}</span><span class="fill"><b style="width:0"></b><b style="width:${r ? pct(r.i, c.steps.length) : b != null ? 100 : 0}%"></b></span><small>${r ? `Continue at step ${r.i + 1} of ${c.steps.length}` : b != null ? `Finished. Best ${b} of 100` : `${c.steps.length} steps, ${low(c.time)}`}</small></a></li>`; };
function cases() {
  show(`<h1>Cases</h1><p>Each case unfolds step by step. Examine, describe, code, connect the findings, and ask what could be prevented. You can stop at any time and continue later.</p><ul class="cases">${CASES.map(caseTile).join('')}</ul>
  <h2 id="present">For facilitators</h2><p>Present a case to a group, one question at a time. Reveal the answer when the discussion is over. Nothing is scored.</p><div class="grid">${CASES.map(c => tile('present-' + c.id, icon('group'), c.n, `Guide pp. ${c.p}`)).join('')}</div>`);
}
function playCase(id) {
  const C = by(CASES, id); if (!C) return cases(); const R = runs()[id];
  if (!R) {
    show(`<p><a href="#cases">All cases</a></p><div class="feature"><span class="fic">${icon(C.ico)}</span><span><strong>${C.n}</strong><span>${C.lead}</span></span></div><p class="def">${C.steps.length} steps. ${C.time}. You can pause after any step.</p>${caseBest(C) != null ? `<p>Your best result is ${caseBest(C)} of 100.</p>` : ''}<div class="row"><button class="go" id="st">Begin the case</button><a class="btn" href="#present-${id}">Present it to a group</a></div>`);
    $('#st').onclick = () => { runs()[id] = { i: 0, res: [], seed: rnd() }; active(); save(); playCase(id); scrollTo(0, 0); }; return;
  }
  if (R.i >= C.steps.length) return caseEnd(C, R);
  const last = R.i === C.steps.length - 1;
  playStep(C.steps[R.i], {
    top: `<div class="row between"><h2>${C.n}</h2><a href="#cases">Pause</a></div>${dots(C.steps.length, R.i, R.res.map(f => +(f >= .75)))}`, seed: R.seed + R.i, next: last ? 'Close the case' : 'Continue',
    done: f => { R.res[R.i] = Math.round(100 * f) / 100; R.i++; save(); }, go: () => playCase(id),
  });
}
function caseEnd(C, R) {
  const n = Math.round(100 * R.res.reduce((a, b) => a + b, 0) / C.steps.length), was = caseBest(C), miss = C.steps.filter((_, i) => R.res[i] < .75), nx = CASES.find(c => c !== C && caseBest(c) == null && !runs()[c.id]);
  best('c-' + C.id, n); delete runs()[C.id]; active(); const m = milestones();
  show(`<h1>${C.n}: case closed</h1><p class="big">${n} of 100</p>${was != null && n > was ? `<p>Your best result so far was ${was}.</p>` : ''}${newMiles(m)}
  <h2>The finished record</h2><dl class="rec">${RECORDS[C.id].map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>
  <div class="two gap"><section><h2>What to take with you</h2><ul class="take">${C.end.map(x => `<li>${x}</li>`).join('')}</ul></section>
  <section><h2>${miss.length ? 'Steps to look at again' : 'Nothing to repeat'}</h2>${miss.length ? `<ul class="take">${miss.map(s => `<li>${s.h}. ${cardLink(s.card, s.p)}</li>`).join('')}</ul>` : '<p>Every step went well. Questions about this case will come up again in your daily rounds.</p>'}</section></div>
  <div class="row">${nx ? `<a class="btn go" href="#case-${nx.id}">Next: ${nx.n}</a>` : `<a class="btn go" href="#cases">All cases</a>`}<a class="btn" href="#unit-${C.id}">Practise questions</a><button id="again">Play it again</button></div>`);
  $('#again').onclick = () => { playCase(C.id); scrollTo(0, 0); };
}

/* presenting a case to a group: nothing is scored or saved */
const PROMPT = { pick: 'Why is each of the other options less suitable?', num: 'Ask each table for an estimate before you reveal the number.', point: 'What did the mother or the staff notice, and what does it tell you?', exam: 'Which of these places is most often skipped in your hospital, and why?', build: 'Which of these details would be missing from the forms that you use?', mark: 'Where did the group disagree?', codes: 'What does your own protocol say about cases like this one?', rows: 'Which other pairs of conditions would you compare in your data?' };
let show_ = { id: '', i: 0 };
function present(id) {
  const C = by(CASES, id); if (!C) return cases(); if (show_.id !== id) show_ = { id, i: 0 };
  const st = C.steps[show_.i], T = TYPE[st.t], n = C.steps.length, opt = T.opts?.(st) || (st.t === 'mark' ? st.rows.map(r => r[0]) : st.t === 'build' ? st.slots.map(s => s[0]) : st.t === 'exam' ? ['Where do you look, and in which order?', 'What would you write into the record?'] : []);
  show(`<div class="stage"><div class="row between"><h2>${C.n}, step ${show_.i + 1} of ${n}</h2><a href="#cases">End</a></div><h1>${st.h}</h1><div class="story">${story(st)}</div><p class="stem">${st.q || 'Examine the baby.'}</p>${st.t === 'mark' ? `<p>${st.opts.map(o => o[1]).join(' &nbsp;|&nbsp; ')}</p>` : ''}${st.t === 'rows' ? `<div class="art">${table(LOA.rows)}</div>` : ''}<div id="an">${opt.length ? li(opt) : ''}</div><p class="prompt"><strong>To discuss:</strong> ${PROMPT[st.t]}</p><div class="row"><button class="go" id="rv">Reveal the answer</button>${show_.i ? '<button id="bk">Back</button>' : ''}</div></div>`);
  if ($('#bk')) $('#bk').onclick = () => { show_.i--; present(id); scrollTo(0, 0); };
  $('#rv').onclick = () => { $('#an').innerHTML = `<div class="ans-list">${li(T.key(st))}</div><p class="def">${st.why}</p>${cardLink(st.card, st.p)}`; const b = $('#rv'), end = show_.i === n - 1; b.textContent = end ? 'Finish' : 'Next step'; b.onclick = () => { if (end) { show_.i = 0; location.hash = 'cases'; } else { show_.i++; present(id); scrollTo(0, 0); } }; b.focus({ preventScroll: true }); $('#an').scrollIntoView({ block: 'nearest' }); };
}

/* ---------- a set of single steps, used by two drills ---------- */
function setOf(title, steps, key, card, again) {
  const res = []; let i = 0; const seed = rnd();
  const turn = () => playStep(steps[i], { top: `<h2>${title}</h2>${dots(steps.length, i, res.map(f => +(f >= .75)))}`, seed: seed + i, next: i < steps.length - 1 ? 'Next' : 'See the result', done: f => { res[i] = f; i++; save(); }, go: () => i < steps.length ? turn() : end() });
  const end = () => { const n = Math.round(100 * res.reduce((a, b) => a + b, 0) / steps.length); result({ key, n, head: `${n}%`, text: n === 100 ? 'Every one of them is right.' : n >= 80 ? 'Good work. Look again at the ones below.' : 'Look at the ones below, then try another set.', miss: steps.filter((_, k) => res[k] < 1).map(s => `<strong>${s.s[0]}</strong> ${s.why}`), missHead: 'Worth another look', again, card }); };
  turn();
}
const coding = () => setOf('Coding desk', shuffle(CODING, rnd()).slice(0, 6).map((c, i) => ({ t: 'codes', h: `Record ${i + 1}`, s: [`${c.d}${/\.$/.test(c.d) ? '' : '.'}`], q: 'Which codes belong in the record?', tray: c.c, why: c.why, p: c.p, card: c.card })), 'coding', 'coderules', coding);
const reports = () => setOf('What is missing?', shuffle(REPORTS, rnd()).slice(0, 6).map((r, i) => ({ t: 'mark', h: `Report ${i + 1}`, s: [`“${r.d}”`], q: 'What does this report tell you?', opts: [['1', 'Stated'], ['0', 'Missing']], rows: r.e.map(e => [e[0], String(e[1]), e[2]]), why: 'Ask for the missing details while the baby is still in the hospital. Later they are hard to find.', p: r.p, card: r.card })), 'reports', 'describe', reports);

/* ---------- clue by clue ---------- */
function playClue(host, M, o) { // o: {seed, lead, done(points, feedbackElement)}
  let n = 1; const opts = shuffle([M.a, ...M.x], o.seed);
  host.innerHTML = `<div class="mystery"><div><p class="ctx"><b>${o.lead}</b> Which condition is this?</p><ol class="clues" aria-live="polite"></ol></div><div><p class="worth"></p><div class="opts">${opts.map(x => `<button class="opt" data-x="${esc(x)}"><span>${x}</span><span class="tag"></span></button>`).join('')}</div><button class="more">Show the next clue</button><div class="fbk" aria-live="polite"></div></div></div>`;
  const draw = () => { $('.clues', host).innerHTML = M.c.map((c, i) => i < n ? `<li class="${i === n - 1 ? 'new' : ''}">${c}</li>` : '<li class="shut" aria-hidden="true"></li>').join(''); $('.worth', host).innerHTML = `Name it now for <b>${6 - n}</b> ${n === 5 ? 'point' : 'points'}`; if (n === 5) $('.more', host)?.remove(); };
  $('.more', host).onclick = () => { n++; draw(); }; draw();
  $$('.opt', host).forEach(b => b.onclick = () => {
    const ok = b.dataset.x === M.a, p = ok ? 6 - n : 0; $$('.opt', host).forEach(x => { x.disabled = true; if (x.dataset.x === M.a) { x.classList.add('yes'); $('.tag', x).textContent = ok ? 'Correct' : 'Answer'; } else if (x === b) { x.classList.add('no'); $('.tag', x).textContent = 'Not this'; } });
    const used = n; n = 5; draw(); $('.clues .new', host)?.classList.remove('new'); $('.worth', host).textContent = ok ? `Named after ${used} ${used === 1 ? 'clue' : 'clues'}.` : 'All five clues are open now.'; $('.more', host)?.remove(); S().pts += 2 * p; if (p >= 4) S().miles.early = 1; o.done(p, $('.fbk', host));
  });
}
const clueSay = (M, p) => `<h3 class="${p ? 'yes' : 'no'}">${p ? `${M.a}: ${p} ${p === 1 ? 'point' : 'points'}` : `Not this time: ${M.a}`}</h3><p>${p >= 4 ? 'You saw it early.' : p ? 'The last clues are the ones to look for first.' : 'Read the last clue again. It is the one that decides.'} A pattern is a suspicion. A test confirms it.</p>`;
function clues() {
  const set = shuffle(CLUES, rnd()).slice(0, 5), res = []; let i = 0, seed = rnd();
  const turn = () => {
    const M = set[i]; show(`<h1>Clue by clue</h1>${dots(5, i, res.map(p => +(p > 0)))}<div id="host"></div>`);
    playClue($('#host'), M, { seed: seed + i, lead: `Baby ${i + 1} of 5.`, done: (p, fb) => { res[i] = p; i++; save(); fb.innerHTML = `<div class="fb">${clueSay(M, p)}<div class="row"><button class="go" id="next">${i < 5 ? 'Next baby' : 'See the result'}</button>${cardLink(M.card, M.p)}</div></div>`; $('#next').onclick = () => { i < 5 ? turn() : end(); scrollTo(0, 0); }; focusOn($('#next'), fb); } });
  };
  const end = () => { const n = res.reduce((a, b) => a + b, 0); result({ key: 'clue', n, head: `${n} of 25 points`, text: 'The early clues fit many conditions. The last one is usually the finding that experienced clinicians look for first.', missHead: 'The telling clues', miss: set.map(M => `<strong>${M.a}</strong> ${M.c[4]}`), again: clues, card: 'patterns' }); };
  turn();
}

/* ---------- today ---------- */
const dailyClue = () => CLUES[Math.floor(hash('order') + K.dayNo()) * 5 % CLUES.length];
const caseFeature = () => { const st = S(), c = CASES.find(x => st.sim?.[x.id]) || CASES.find(x => caseBest(x) == null) || CASES.reduce((a, b) => caseBest(b) < caseBest(a) ? b : a), r = st.sim?.[c.id]; return `<a class="feature" href="#case-${c.id}"><span class="fic">${icon(c.ico)}</span><span><strong>${r ? `Continue: ${low(c.n)}` : caseBest(c) == null ? c.n : `Play again: ${low(c.n)}`}</strong><span>${r ? `You are at step ${r.i + 1} of ${c.steps.length}.` : c.lead}</span></span></a>`; };
function home() {
  const st = S(), t = dayStr(), dueN = QUESTIONS.filter(x => due(x.id)).length, M = dailyClue(), done = st.day?.k === t;
  show(`<section class="hero"><div class="wrap"><h1>Mystery of the day</h1><div id="pic"></div></div></section><div class="hem"></div>
  <div class="wrap"><div class="row between gap"><div><h2>${st.round ? 'Pick up where you left off' : 'Today’s round'}</h2><p class="dim">${st.round ? `Question ${Math.min(st.round.i + 1, st.round.qs.length)} of ${st.round.qs.length}` : `Ten questions from all the cases${dueN ? `, with ${dueN} due for review` : ''}. About five minutes.`}</p></div><button class="go" id="daily">${st.round ? 'Continue the round' : 'Start today’s round'}</button></div>
  ${caseFeature()}
  <h2>Your units</h2><p class="dim">A band fills as you learn, then darkens as you retain: right answers on three separate days.</p><ul class="bands">${UNITS.map(band).join('')}</ul></div>`, '');
  if (done) $('#pic').innerHTML = `<p class="stem">${st.day.ok ? `You solved today’s mystery: ${M.a}.` : `Today’s mystery was ${M.a}.`}</p><p>A new one comes tomorrow. <a href="#clues">Play a set of five</a> if you would like more now.</p>`;
  else playClue($('#pic'), M, { seed: t, lead: 'One baby, five clues.', done: (p, fb) => { active(); S().day = { k: t, ok: +(p > 0) }; milestones(); fb.innerHTML = `<div class="fb">${clueSay(M, p)}<div class="row"><button class="go" id="on">${S().round ? 'Continue the round' : 'Start today’s round'}</button>${cardLink(M.card, M.p)}</div></div>`; $('#on').onclick = () => $('#daily').click(); focusOn($('#on'), fb); } });
  $('#daily').onclick = () => { if (!S().round) startRound(dailyPick(), 'Today’s round', 'home'); else location.hash = 'round'; };
}

/* ---------- landing page ---------- */
function welcome(wiped) {
  const began = used(), skill = (h, i, t, d) => `<li>${tile(h, icon(i), t, d)}</li>`, T = { h: 'Try one', q: 'Milk comes out of a newborn’s nose during a feed. Where do you look first? Touch the place.', a: 'mouth', no: { face: 'The milk comes out there. The way in is further back.', '*': 'This does not explain the milk.' } };
  show(`<section class="hero land"><div class="wrap"><div class="lead"><h1>Look, Link, Prevent <span>Case studies in birth defects, one step at a time</span></h1>
  <p>Practice for people who find, describe and report birth defects. Examine a baby from head to toe, connect the findings, choose the codes, and ask what could have been prevented.</p>
  <div class="row"><a class="btn go" href="#cases">${began ? 'Back to the cases' : 'Open the first case'}</a><a class="btn ghost" href="#home">Today’s practice</a></div>${began ? '<button class="link" id="reset">Reset all</button>' : wiped ? '<p class="done" id="wiped" tabindex="-1">Everything has been reset.</p>' : ''}<p class="credit">Adapted by the International Center on Birth Defects (ICBD), 2027</p></div><div id="try"><p class="stem">${T.q}</p>${bodyMap()}<div class="fbk" aria-live="polite"></div></div></div></section><div class="hem"></div>
  <div class="wrap"><h2>Three babies, and one country</h2><ul class="cases">${CASES.map(caseTile).join('')}</ul>
  <h2>Short exercises in between</h2><ol class="grid skills">${skill('clues', 'clue', 'Clue by clue', 'Name the condition before the last clue')}${skill('coding', 'code', 'Coding desk', 'Choose the codes, and leave out the rest')}${skill('reports', 'form', 'What is missing?', 'Find the gaps in short reports')}${skill('sort-terms', 'link', 'Three exact words', 'Sequence, association or syndrome')}</ol>
  <div class="two about"><section><h2>How to use it</h2><p>Take one case at a time, about fifteen minutes each. On other days, five minutes are enough for a round of questions. They come back days later, when recalling them does the most good.</p><p>There are ${CASES.length} cases with ${CASES.reduce((a, c) => a + c.steps.length, 0)} steps, ${QUESTIONS.length} questions, ${CARDS.length} study cards and ${SORTS.length + 3} drills. If you lead a workshop, <a href="#cases">present a case</a> or use the <a href="#group">group quiz</a>.</p><p>To learn the conditions themselves, use <a href="https://spot.icbdcenter.org/">Spot, Describe, Code</a>.</p></section>
  <section><h2>About this adaptation</h2><p>Adapted in 2027 by the <strong>International Center on Birth Defects (ICBD)</strong> from <em>Birth defects surveillance training: facilitator’s guide, second edition</em> (World Health Organization, 2024).</p><p>ICBD is the Study Center of the International Clearinghouse for Birth Defects Surveillance and Research (ICBDSR).</p><p>Every step, question and card gives its page in the guide. Babies, families and the country of Loa are fictional. The drawings are schematic. This is training material, not advice for the care of a patient.</p></section></div></div>`, '');
  if (began) $('#reset').onclick = () => askReset(() => { welcome(true); $('#wiped').focus(); });
  const h = $('#try'); $$('.pt', h).forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', true); h.insertAdjacentHTML('beforeend', '<p class="picked vh"></p>'); const r = TYPE.point.check(h, T), fb = $('.fbk', h); $('.picked', h).remove(); fb.innerHTML = `<div class="fb"><h3 class="${r.f ? 'yes' : 'no'}">${r.f ? 'That is it: the palate' : 'Look into the mouth'}</h3>${r.x}<p>A gap in the palate lets milk pass into the nose. This is how the case of baby Esther begins.</p><a class="btn go" href="#case-est">Meet Esther</a></div>`; focusOn($('.go', fb), fb); });
}

/* ---------- drills page ---------- */
const DR = { clue: ['clues', 'clue', 'Clue by clue', 'Five babies, five clues each', ' of 25'], coding: ['coding', 'code', 'Coding desk', 'Choose the codes for six records', '%'], reports: ['reports', 'form', 'What is missing?', 'Find the gaps in six reports', '%'] };
const drTile = k => { const d = DR[k], b = S().best[k]; return tile(d[0], icon(d[1]), d[2], `${d[3]}${b != null ? `. Best ${b}${d[4]}` : ''}`); };
const UD = { code: ['coding', 'reports', 'clue'], link: ['clue'], ada: ['reports'], est: ['clue'], mat: ['coding'], loa: ['reports'] };
const caseOf = u => { const c = by(CASES, u); return c ? [tile('case-' + u, icon(c.ico), `Case: ${low(c.n)}`, c.lead)] : []; };
const drillsFor = u => [...caseOf(u), ...(UD[u] || []).map(drTile), ...SORTS.filter(s => s.u === u).map(sortTile)];
function drills() {
  show(`<h1>Drills</h1><p>Short sets for the skills that every case needs.</p><div class="grid gap">${['clue', 'coding', 'reports'].map(drTile).join('')}</div>
  <h2>Sort</h2><p>One statement at a time. Where does it belong?</p><div class="grid">${SORTS.map(sortTile).join('')}</div>`);
}

const all = f => CASES.every(c => f(caseBest(c)));
K.run({
  key: 'looklinkprevent.v1', src: 'Guide', source: 'Facilitator’s guide', doTitle: 'Put it into practice', icon,
  lookupLead: 'Look up a condition, a term or a method. Page numbers refer to the printed facilitator’s guide.', lookupHint: 'Try palate, sequence or folic acid',
  afterRound: '<a class="btn" href="#cases">Open a case</a>', groupExtra: '<p>To discuss a whole case together instead, <a href="#cases">present a case</a>.</p>',
  ranks: [[0, 'Newcomer'], [150, 'Careful observer'], [500, 'Case finder'], [1200, 'Case reviewer'], [2500, 'Facilitator']],
  bests: { clue: 25, coding: 100, reports: 100, ...Object.fromEntries(CASES.map(c => ['c-' + c.id, 100])) }, flags: ['early'],
  miles: [
    ['round', 'First round', 'Finish a practice round.', () => S().miles.round],
    ['week', 'Steady week', 'Practise on three days in one week.', () => K.weekCount() >= 3],
    ['case', 'First case closed', 'Finish one of the cases.', () => CASES.some(c => caseBest(c) != null)],
    ['cases', 'All cases closed', 'Finish all four cases.', () => all(b => b != null)],
    ['best', 'Nothing overlooked', 'Reach 90 or more in every case.', () => all(b => b >= 90)],
    ['early', 'Early call', 'Name a condition from its first two clues.', () => S().miles.early],
    ['clue', 'Sharp eye', 'Score 18 or more in clue by clue.', () => S().best.clue >= 18],
    ['coding', 'Exact codes', 'Reach 100% at the coding desk.', () => S().best.coding === 100],
    ['reports', 'Reads between the lines', 'Reach 100% in “What is missing?”.', () => S().best.reports === 100],
    ['sorts', 'Everything in its place', 'Score 80% or more in every sorting drill.', () => SORTS.every(s => S().best['s-' + s.id] >= 80)],
    ['cal', 'Knows what they know', 'Be right on 90% of at least 20 “I’m sure” answers.', () => S().cal.sr + S().cal.sw >= 20 && pct(S().cal.sr, S().cal.sr + S().cal.sw) >= 90],
    ['keep', 'It stuck', 'Retain a whole unit.', () => UNITS.some(u => { const s = K.unitStat(u.id); return s.kept === s.n; })],
  ],
  home, drillsFor,
  views: { welcome: () => welcome(), home, drills, cases, clues, coding, reports },
  dyn: { case: playCase, present }, tops: { case: 'cases', present: 'cases', clues: 'drills', coding: 'drills', reports: 'drills' },
});
}
