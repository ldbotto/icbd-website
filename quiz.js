/* Short questions from the ICBD apps, for the Home page and World Birth Defects Day.
   In "o" the correct answer comes first; the page mixes the order.
   To use it: <div class="quiz" data-set="home"></div> */
{
const APP = 'https://www.icbdcenter.org/apps/', LOOK = APP + 'look-link-prevent/', PLAN = APP + 'plan-count-act/', SPOT = 'https://spot.icbdcenter.org/';
const PLACES = [['Head', 26.5, 7.5], ['Eyes, ears, nose', 17, 19], ['Mouth and jaw', 26.5, 29], ['Chest', 26.5, 43], ['Belly', 26.5, 56], ['Arms and hands', 8, 53], ['Back and spine', 73.5, 50]];
const Q = {
  milk: { body: 2, q: 'Milk comes out of a newborn’s nose during a feed. Where do you look first?', tip: 'Tap a place on the drawing.', yes: 'That is it: the palate', no: 'Look into the mouth', why: 'A gap in the palate lets milk pass from the mouth into the nose. It is easy to miss at birth.', go: [LOOK + '#case-est', 'Follow this case'] },
  hospital: { q: 'A referral hospital has 1,000 births and 100 babies with a birth defect. What is the best conclusion?', o: ['The hospital receives many referred cases', 'One baby in ten in the country has a birth defect', 'The region has an outbreak', 'The hospital makes too many diagnoses'], why: 'Affected pregnancies are sent to this hospital. Its numbers say little about the whole population.', go: [PLAN, 'Run your own program'] },
  photo: { q: 'You are not sure whether a newborn’s cleft of the lip and palate is typical. What helps the clinical reviewer most?', o: ['A photograph or a careful drawing', 'Your best guess at a code', 'A blank field, to avoid an error', 'A note that says “unusual face”'], why: 'With good documentation, the reviewer can reach the right diagnosis.', go: [SPOT, 'Practice with Spot'] },
  clubfoot: { q: 'You find a clubfoot in the first minute of the exam. What does this do to the rest of the exam?', o: ['It makes a complete exam more important', 'It shortens the exam, because you have the diagnosis', 'It changes nothing, if the baby looks well', 'It limits the exam to the legs and the spine'], why: 'One anomaly makes a second one more likely.' },
  folate: { q: 'When does a woman need enough folate to help protect her baby from spina bifida?', o: ['Before conception', 'From the first missed period', 'From the third month', 'In the last weeks of pregnancy'], why: 'The neural tube closes within four weeks of conception, often before a woman knows that she is pregnant.' },
  fortify: { q: 'What is the most effective way to give a whole population enough folic acid?', o: ['Fortify a staple food', 'Advise women to eat vegetables', 'Sell tablets in pharmacies', 'Give tablets at the first pregnancy visit'], why: 'It reaches everyone, including women who do not plan a pregnancy.' },
  mother: { q: 'A baby has trisomy 18. Her mother asks quietly: “Was it something I did?” What is the best answer?', o: ['“No. The extra chromosome was not caused by anything you did. Let us talk about what it means for her.”', '“Sorry, I am only here to complete the form.”', '“Probably, if you did not take enough folic acid before you became pregnant.”', '“At your age this has to be expected. You should have been tested.”'], why: 'Trisomy 18 arises by chance in 98–99% of cases, and 1–2% come from a balanced translocation in a parent. It is nobody’s fault. Kind and accurate answers are part of care.' },
};
const SETS = {
  home: { ask: ['milk', 'hospital', 'photo'], end: n => [`${n} of 3`, 'Each question comes from one of our free tools. There are hundreds more.'], links: [['training.html', 'See all the tools']] },
  wbdd: { ask: ['milk', 'clubfoot', 'folate', 'fortify', 'hospital', 'photo', 'mother'], share: n => `I answered ${n} of 7 questions in the World Birth Defects Day challenge from ICBD. How many can you answer? ${location.origin + location.pathname}#challenge #WorldBDDay #AwarenessWithoutStigma`, end: n => [`${n} of 7`, n === 7 ? 'Every answer was right. Now send the challenge to a colleague.' : n > 4 ? 'Well done. Send the challenge to a colleague and compare.' : 'Thank you for taking part. The tools below help you learn the rest.'], links: [['training.html', 'Practice with the tools']] },
};
const mix = a => { a = [...a]; for (let i = a.length; i-- > 1;) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const arms = (c, w) => `<path d="M76 164L36 218M136 164L176 218M88 276L70 372M124 276L142 372M264 164L224 218M324 164L364 218M276 276L258 372M312 276L330 372" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const torso = c => `<g fill="${c}" stroke="${c}"><rect x="84" y="126" width="44" height="30"/><rect x="272" y="126" width="44" height="30"/><circle cx="106" cy="84" r="54"/><circle cx="294" cy="84" r="54"/><rect x="66" y="146" width="80" height="138" rx="30"/><rect x="254" y="146" width="80" height="138" rx="30"/></g>`;
const figure = () => `<div class="figure"><svg viewBox="0 0 400 420" aria-hidden="true"><g stroke-width="6">${arms('#0c5a66', 32)}${torso('#0c5a66')}</g><g stroke-width="0">${arms('#d6eef4', 26)}${torso('#d6eef4')}</g><circle cx="88" cy="82" r="5" fill="#0c5a66"/><circle cx="124" cy="82" r="5" fill="#0c5a66"/><path d="M294 150V272" stroke="#0c5a66" stroke-width="3" stroke-dasharray="7 7"/><text x="106" y="410">front</text><text x="294" y="410">back</text></svg>${PLACES.map(([n, x, y], i) => `<button type="button" data-a="${i}" aria-label="${n}" title="${n}" style="left:${x}%;top:${y}%"></button>`).join('')}</div>`;

document.querySelectorAll('.quiz').forEach(box => {
  const S = SETS[box.dataset.set]; let i = 0, right = 0;
  const done = () => {
    const [head, text] = S.end(right); box.innerHTML = `<p class="step">Finished</p><h3 class="big" tabindex="-1">${head}</h3><p>${text}</p><p class="acts">${S.share ? '<button type="button" class="button" data-share>Share my result</button>' : ''}${S.links.map(l => `<a class="button${S.share ? ' line' : ''}" href="${l[0]}">${l[1]}</a>`).join('')}<button type="button" class="plain" data-again>Start again</button></p><p class="said" role="status"></p>`;
    box.querySelector('h3').focus({ preventScroll: true });
    box.querySelector('[data-again]').onclick = () => { i = right = 0; ask(true); };
    const b = box.querySelector('[data-share]'); if (b) b.onclick = async () => { const text = S.share(right); try { if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); box.querySelector('.said').textContent = 'Copied. Paste it into a message or a post.'; } } catch (e) { if (e.name !== 'AbortError') box.querySelector('.said').textContent = text; } };
  };
  function ask(focus) {
    const q = Q[S.ask[i]], n = S.ask.length;
    box.innerHTML = `<p class="step">Question ${i + 1} of ${n}</p><h3 tabindex="-1">${q.q}</h3>${q.body != null ? `<p class="tip">${q.tip}</p>` : ''}<div class="field${q.body != null ? ' draw' : ''}">${q.body != null ? figure() : `<div class="answers">${mix(q.o.map((t, k) => [t, k])).map(([t, k]) => `<button type="button" data-a="${k}">${t}</button>`).join('')}</div>`}<div class="reply" role="status"></div></div>`;
    if (focus) box.querySelector('h3').focus({ preventScroll: true });
    const key = q.body ?? 0, all = [...box.querySelectorAll('[data-a]')];
    all.forEach(b => b.onclick = () => {
      const ok = +b.dataset.a === key; right += ok;
      all.forEach(x => { x.disabled = true; const good = +x.dataset.a === key; if (good) x.classList.add('good'); else if (x === b) x.classList.add('bad'); if (good || x === b) x.insertAdjacentHTML('beforeend', q.body != null ? (good ? '✓' : '✕') : `<b>${good ? (ok ? 'Correct' : 'Correct answer') : 'Your answer'}</b>`); });
      const last = i === n - 1; box.querySelector('.reply').innerHTML = `<p><strong>${ok ? q.yes || 'Correct' : q.no || 'Not this time'}</strong></p><p>${q.why}</p><p class="acts"><button type="button" class="button" data-next>${last ? 'See my result' : 'Next question'}</button>${q.go && !S.share ? `<a href="${q.go[0]}">${q.go[1]}</a>` : ''}</p>`;
      const nx = box.querySelector('[data-next]'); nx.onclick = () => { i++; last ? done() : ask(true); box.getBoundingClientRect().top < 90 && box.scrollIntoView({ block: 'start' }); }; nx.focus({ preventScroll: true });
      if (nx.getBoundingClientRect().bottom > innerHeight) box.querySelector('.reply').scrollIntoView({ block: 'nearest' });
    });
  }
  ask();
});

// buttons that copy a ready-made message
document.querySelectorAll('.copy').forEach(b => { b.innerHTML = '<button type="button">Copy</button>'; b.firstChild.onclick = async e => { const t = b.closest('.post').querySelector('blockquote').innerText.trim(); try { await navigator.clipboard.writeText(t); e.target.textContent = 'Copied'; } catch { e.target.textContent = 'Select the text to copy it'; } setTimeout(() => { e.target.textContent = 'Copy'; }, 2500); }; });
// days until World Birth Defects Day; the notice on the Home page goes away a week after it
{
  const now = new Date(), day = new Date(2027, 2, 3), left = Math.ceil((day - now) / 864e5);
  document.querySelectorAll('.days').forEach(d => { d.textContent = left > 1 ? `${left} days to go` : left === 1 ? 'Tomorrow' : left === 0 ? 'Today' : ''; });
  if (left < -7) document.querySelectorAll('.notice').forEach(d => d.remove());
}
}
