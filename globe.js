/* The globe with the 43 programs listed so far (Home and Members pages).
   PLACES: name, region, latitude, longitude, programs [id on the Members page, short name].
   Positions are approximate: some are moved a little so that neighbors do not overlap.
   LAND: 1-degree grid of the Natural Earth map (public domain), row by row from the north,
   as lengths of sea and land in turn, in base 36. */
{
const LAND = '1rz 8 8j k f 2 1 m 84 n 1 1 4 14 1 1 2 5 1x 1 5q 7 9 b 2 1e 1r 1 1 2 9 2 v 5 4n n 8 1a u 2 1 1 1 3 1 6 1v 7 43 4 4 5 2 3 2 4 2 b 4 1f w 3 1 4 1 2 26 5 3u 1 3 3 4 1 9 3 2 1 2 2 2 2 1 3 8 1 3 19 z 4 3 1 1 1 27 3 3p 2 1 1 7 1 4 2 2 3 2 5 1 1 1 1 1 7 a 1b 2f 4 x b 3n a 6 6 2 5 1 6 m 13 25 5 r o n 5 1 2 1 1 2j 1 7 2 e 1 9 1 v 11 23 3 s o 1 1 3f 9 8 2 3 4 2 5 3 2 2 7 l v 1 3 23 3 i 2 4 q 3 3 1 5 4 3 1 1 c 3 2k 6 1 9 1 3 3 6 1 1 4 4 1 4 3 3 k u 1 2 23 2 e 4 2 1 1 1 3 1c c 5 y 2 1i 3 3 2 1 b 5 1 3 2 3 g 1 1 h 1 1 q 1 3 24 3 c 4 1 2 2 6 1 19 3 1 2 4 1 b 1d 8 2 1 11 9 7 4 3 l e 2 1 m 1 1 3 1 1a 2 1 5 10 6 1 9 1 24 11 o 6 1 1 5 1 1 1 2 4 e 5 1 1 1 1 3 6 2 4 1 1 9 e 2 1 r 15 1 1 d s 4 4 5 1 2m 3 7 2 2 c 1g 1 1 4 4 7 1 2 3 1 2 2 4 8 7 e p 17 1 1 l 6 2 7 1 1 4 1 8 1 8 1 2z b 1j 1 c 1 7 1 6 4 2 3 8 a l 1d p 3 1 3 o 2 37 6 1 4 21 2 2 9 c 8 j 1c k 2 6 3 q 2 31 3 4 4 27 1 1 1 1 b 7 2 2 a d g 1 1 8 q a 3 a 5 3w 6 2 b 21 2 4 4 2 3 8 e b i 8 p a 3 b 2 3w b 2 9 1y 5 2 d 2 1 3 e a l 2 q 2 1 9 2 4d g 20 9 2 4 1 8 2 2 1 e 8 1c c 3 3y 2 c 1 1 f 20 g 6 n 7 1b c 5 3r 3 2 2 9 m d 1 3 2 1f h 8 o 2 16 1 6 d 4 4 1 1 1 3i 7 6 1 2 r 8 e 19 h 8 5 1 1x 5 1 7 7 2 1 3d 1 1 1 3 5 3 14 3 1 1 f 18 f a 1 4 1m 2 9 3 2 6 5 1 1 39 i 3 15 1 1 3 g 17 g f 1j 5 e 5 1 1 3 1 1 38 h 6 11 2 o 1 1 18 b f 1l 2 b 3 2 4 4 39 i 7 1r 1 1 1a 9 h 1j 3 a 4 1 1 7 37 k 6 x 1 y 1c 2 m 1e 3 1 3 a 1 3 1 2 3 1 39 j 5 1u 1 2 1c 3 n 1a 4 3 3 7 1 1 3o f 4 1w 1 3 1a 3 n 1a 4 2 6 3 3s 1 1 d 2 22 1z 1 1 1f 5 3 3t 1 1 d 2 22 1 2 1t 3 1 1f 1 6 3u 2 2 2h 2 1 1l 3 2 4 2 1 1 1g 1 1 3w 2 2 2k 1j 1 4 6 5 1c 41 2 1 2l 1 1 1l 9 1 1 1 1f 3x 3 1 2l 1n 1 1 2 1 1m x 1 4 2 b 4 2d 5 1 2k 1r 1o e 1 g 3 2 3 a 5 2c 2r 1k 2 2 1r d 3 e 9 9 3 2e 6 1 2l 1i 1q 3 3 9 3 4 3 c b 8 3 2c 6 4 2j 1h 1q c 6 1 1 3 4 a e 6 5 26 b 1 2l 1h 1q b b 3 3 9 4 4 5 8 5 24 2y 1e 1t a 7 2 5 3 1 5 5 l 3 1w 1 7 b 2 2m 1e 1t 9 2 1 5 2 6 1 3 3 4 m 4 1u 2 2 2 3 c 2 2n 1c 1a 1 j 9 g 1 4 3 2 n 5 1s 7 3 c 2 2o 1a 1v 8 e 2 7 1 4 m 5 1t 1 2 5 2 a 2 2p 1a 1y 1 6 a i 2 1 2 2 2d 6 2 7 5 2q 19 1y 1 4 c p 2c 6 3 5 6 2r 18 1y h q 2c 6 1 4 3 1 2 2x 13 1z j o 2e 5 1 3 4 31 10 20 o 5 3 c 2e a 1 33 2 1 x 1z q 4 7 7 2f 9 1 35 1 2 w 1z t 1 2t 3g 2 1 h 4 1 7 2 1z 16 1 f 3 1z 3g 1 1 f e 2 1y 1n 3 1z 3f 3 1 e e 3 1v 1b 2 d 4 1w 3i 2 2 c f 2 1u 1c 2 e 7 1r 3k 1 2 c g 1 1t 1e 2 d 9 7 1 1h 3k 1 3 a 2b 1e 2 e 4 2 a 1f 3 1 3k 1 2 9 2a 1g 3 k 9 1d 3 1 3p 8 e 1 1 4 1q 1g 3 l a 18 6 1 3q 7 9 1 9 2 1o 1i 2 k b 2 1 e 5 g 2 1 3z 9 7 3 a 2 1n 1h 3 j e e 6 e 3 1 2l 1 1e 9 5 4 e 3 1i 1h 4 h f c 9 c 3 2 41 9 2 1 1 3 e 6 1g 1i 3 g g b a c 3 1 45 d 20 1j 3 d i a c c d 2 3v b 20 1j 4 a k 9 c 2 2 a c 2 41 9 1v 1l 3 9 m 6 i b b 1 43 9 1u 1m 2 6 p 6 i b b 2 45 5 1v 1n 1 4 s 5 i 2 1 8 b 1 1 2 45 3 1v 1o a 1 l 5 j 1 2 7 f 1 45 2 b 1 2 1 1i 1m 7 1 p 4 j 1 3 6 d 1 1 2 44 3 7 4 1 5 2 1 1c 1n 1 6 p 4 i 1 5 3 c 1 4c 2 2 1 3 4 1 a 1b 1t p 3 1 1 h 1 6 1 c 1 6 1 46 4 2 i 1b 1r r 1 2 1 h 2 n 3 49 1 2 j 1b 1q u 2 h 1 o 3 4c j 1b e 1 19 v 2 i 2 e 2 6 2 4d o 17 a 5 18 1a 1 4 3 c 4 4k p 18 1 d 1 2 13 1c 2 3 2 b 5 4k q 1p 11 1e 2 2 2 a 4 4l r 1p 10 1g 2 2 2 7 7 a 1 48 t 1o y 1j 3 1 1 5 9 a 1 47 t 1o y 1k 4 6 9 3 3 4 1 47 w 1l x 1m 3 1 1 4 9 9 1 2 1 1 1 42 s 1 3 1 3 1i x 1n 3 6 7 2 3 5 1 4 2 41 v 1 4 1j v 1o 6 3 7 2 3 e 5 3u 16 1e t 1q 4 9 1 3 1 1 1 4 1 3 1 2 b 3r 17 1e r 1s 3 u 9 3q 1a 1b r 1t 2 d 1 e 1 3 8 2 1 1 2 3k 19 1b r 1v 3 p 1 4 9 7 1 3g 19 1c q 1w 6 i 1 6 9 3q 18 1c q 24 6 1 2 2 1 d 3 3 2 3q 16 1d r 27 1 4 1 m 2 1 1 3n 16 1e q 32 1 3o 14 1f q 2i 1 1 1 9 1 a 1 3l 13 1f s 8 1 29 6 5 1 18 1 2o 11 1g s 7 2 28 6 6 2 3w 11 1f t 7 2 24 2 2 6 6 3 3w 10 1f t 5 4 22 c 5 4 3y y 1f s 4 6 21 f 1 1 1 4 m 1 b 1 u 1 26 w 1f q 6 5 21 i 1 5 40 u 1g p 7 5 21 o 40 u 1h m 9 5 20 r 3y u 1h m 9 5 8 1 1o v f 1 3h t 1j l 8 5 1v y g 1 3g s 1k m 7 5 1u 10 3w p 1n l 9 4 1u 11 3u o 1q k 9 3 1u 13 3t m 1s i c 1 1w 13 3s m 1s i 28 14 3s n 1r i 29 14 3r m 1t g 2b 13 3r l 1v e 2c 12 3r m 1v e 2c 12 3r k 1y c 2e 11 3s j 1y b 2f a 8 i 3s d 1 5 1z 9 2h 8 b 2 1 d 3t e 1 3 21 1 2o 3 g 1 1 e 3s g 5f c n 1 35 g 5h a o 1 33 h 5h a p 1 32 g 5l 1 1 2 s 3 31 b 6k 3 31 c 6l 2 31 9 5u 3 o 2 1 1 33 9 5t 3 n 3 35 8 5v 1 n 3 36 8 6h 3 36 8 6i 4 36 8 6j 2 38 8 9q 1 1 7 9s 7 3t 1 5z 6 9v 5 9 2 9k 5 9v 1 1 1 2 1 9w 1 1 4 t 1 2he 1 9t 1 2 1 9w 2 4i 1 5d 2 36 7 17 7 4 4 a 2 3 8 o 1 3k 3 34 1 2 c m 1p 45 2 1 1 2w t 9 20 3s 3 1 6 2o 2 5 t 7 2c 3l 2 1 6 1x 3 2 7 2 1 7 14 4 2g 1 1 3g 5 1 5 1e 3 1 7 1 1w 3 2s 2i 3 n 4 2 6 1d 27 2 2s 1s 1 q f 4 2 1 1 2 1 1 c 19 53 1p 1 3 1 8 6 1 2 a 13 17 51 1 1 1i 25 17 1 1 51 1f 25 15 5c 13 7 3 22 14 5i 2 3 z 20 2 5 9 1 h 6 8 5n u 4 8 23 4 2 k 7 d 5a 1e 22 a 6 6 7 e 5e 10 2 6 2i n 5n 1a 2i 7 65 q 7 1 1 1 96 9 7 9 1nk';
const REGIONS = { na: ['North America', 44, -98, 1.55], la: ['Latin America', -10, -72, 1.25], eu: ['Europe', 49.3, 11.5, 3.3], as: ['Asia', 29, 85, 1.12], oc: ['Oceania', -31, 146, 1.55] };
const PLACES = [
  ['Canada', 'na', 56, -100, [['canada', 'National network'], ['canada-alberta', 'Alberta']]],
  ['United States', 'na', 38, -92, [['usa-atlanta', 'Atlanta'], ['usa-iowa', 'Iowa'], ['usa-texas', 'Texas']]],
  ['Mexico', 'na', 20.5, -101, [['mexico', 'RYVEMCE']]],
  ['Cuba', 'la', 22, -79, [['cuba', 'RECUMAC']]],
  ['Costa Rica', 'la', 10, -84.2, [['costa-rica', 'CREC']]],
  ['Colombia', 'la', 4.3, -75, [['colombia-bogota', 'Bogotá'], ['colombia-cali', 'Cali']]],
  ['South America, several countries', 'la', -13, -57, [['south-america-eclamc', 'ECLAMC']]],
  ['Chile', 'la', -35.4, -71.6, [['chile-renach', 'RENACH'], ['chile-maule', 'Maule']]],
  ['Argentina', 'la', -34.8, -61, [['argentina-renac', 'RENAC']]],
  ['Norway', 'eu', 60.6, 8.2, [['norway', 'MBRN']]],
  ['Sweden', 'eu', 59.8, 15.6, [['sweden', 'National register']]],
  ['Finland', 'eu', 62, 25.5, [['finland', 'National register']]],
  ['United Kingdom', 'eu', 52.5, -1.8, [['uk-england', 'England'], ['uk-wales', 'Wales']]],
  ['Netherlands', 'eu', 53, 6.4, [['netherlands-northern', 'Northern provinces']]],
  ['Germany', 'eu', 52, 11.8, [['germany-saxony-anhalt', 'Saxony-Anhalt']]],
  ['Czech Republic', 'eu', 50, 15.2, [['czech-republic', 'National registry']]],
  ['Slovak Republic', 'eu', 49.2, 19.7, [['slovak-republic', 'Teratologic Information Centre']]],
  ['Hungary', 'eu', 46.9, 19.2, [['hungary', 'National registry']]],
  ['Ukraine', 'eu', 49.6, 29.5, [['ukraine', 'OMNI-Net']]],
  ['France', 'eu', 47, 2.4, [['france-brittany', 'Brittany'], ['france-paris', 'Paris'], ['france-remacor', 'REMACOR'], ['france-remera', 'Rhône-Alpes']]],
  ['Spain', 'eu', 40.4, -3.7, [['spain', 'ECEMC']]],
  ['Italy', 'eu', 43.5, 11.8, [['italy-campania', 'Campania'], ['italy-emilia-romagna', 'Emilia-Romagna'], ['italy-lombardy', 'Lombardy'], ['italy-tuscany', 'Tuscany'], ['italy-veneto', 'Veneto']]],
  ['Malta', 'eu', 36.2, 14.4, [['malta', 'MCAR']]],
  ['Israel', 'as', 31.5, 35, [['israel', 'IBDSP']]],
  ['Iran', 'as', 37.8, 46.3, [['iran-tabriz', 'Tabriz']]],
  ['Saudi Arabia', 'as', 24.2, 45.5, [['saudi-arabia', 'MSD-BDR']]],
  ['India', 'as', 13.1, 79.8, [['india-chennai', 'Chennai']]],
  ['Japan', 'as', 36, 138.8, [['japan', 'JAOG']]],
  ['Australia', 'oc', -30.5, 117, [['australia-western', 'Western Australia']]],
  ['New Zealand', 'oc', -41, 174, [['new-zealand', 'National program']]],
];
const land = new Uint8Array(64800); { let i = 0, v = 0; for (const n of LAND.split(' ')) { const k = parseInt(n, 36); if (v) land.fill(1, i, i + k); i += k; v ^= 1; } }
const rad = Math.PI / 180, R = 348, STEP = 23, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const count = n => n === 1 ? '1 program' : n + ' programs';

document.querySelectorAll('.globe-map').forEach(box => {
  const base = box.dataset.members || '';
  const pills = '<button type="button" data-g="all" aria-pressed="true">World</button>' + Object.entries(REGIONS).map(([k, r]) => `<button type="button" data-g="${k}" aria-pressed="false">${r[0]}</button>`).join('');
  box.innerHTML = `<div class="ball"><canvas aria-hidden="true"></canvas><div class="pins" role="group" aria-label="Countries with a program. Use the arrow keys to move between them.">${PLACES.map((p, i) => `<button type="button" data-i="${i}" tabindex="${i ? -1 : 0}" aria-label="${p[0]}, ${count(p[4].length)}" title="${p[0]}"></button>`).join('')}</div></div><div class="turn" role="group" aria-label="Turn the globe to a region">${pills}</div><div class="told" role="status"></div>`;
  const cv = box.querySelector('canvas'), cx = cv.getContext('2d'), ball = box.querySelector('.ball'), pins = [...box.querySelectorAll('.pins button')], told = box.querySelector('.told');
  const HOME = [24, -46, 1]; // the view of the whole globe
  let [lat, lon, z] = HOME, size = 0, run = 0, region = 'all', chosen = -1;

  function draw() {
    const W = ball.clientWidth, d = devicePixelRatio || 1; if (!W) return;
    if (size !== W * d) { size = W * d; cv.width = cv.height = size; }
    cx.setTransform(size / 720, 0, 0, size / 720, 0, 0); cx.clearRect(0, 0, 720, 720);
    const s0 = Math.sin(lat * rad), c0 = Math.cos(lat * rad), Z = R * z;
    for (let gy = -15; gy <= 15; gy++) for (let gx = -15; gx <= 15; gx++) {
      const x = gx * STEP, y = gy * STEP; if (x * x + y * y > R * R) continue;
      const u = x / Z, v = -y / Z, w = Math.sqrt(1 - u * u - v * v);
      const la = Math.asin(w * s0 + v * c0) / rad, lo = lon + Math.atan2(u, w * c0 - v * s0) / rad;
      const on = land[Math.min(179, Math.floor(90 - la)) * 360 + ((Math.floor(lo + 180) % 360) + 360) % 360];
      cx.beginPath(); cx.arc(360 + x, 360 + y, on ? 8.6 + x / 270 : 2.4, 0, 7); cx.fillStyle = on ? '#fff' : 'rgba(143,208,224,.55)'; cx.fill();
    }
    PLACES.forEach((p, i) => {
      const a = p[2] * rad, l = (p[3] - lon) * rad, X = Math.cos(a) * Math.sin(l) * Z, Y = (c0 * Math.sin(a) - s0 * Math.cos(a) * Math.cos(l)) * Z, front = s0 * Math.sin(a) + c0 * Math.cos(a) * Math.cos(l);
      const show = front > .12 && X * X + Y * Y < (R - 6) ** 2, b = pins[i];
      b.classList.toggle('off', !show); b.style.left = (360 + X) / 7.2 + '%'; b.style.top = (360 - Y) / 7.2 + '%';
      b._x = X; b._y = Y; b._on = show;
    });
    ball.classList.toggle('near', z > 1.05);
    if (!pins.some(b => b.tabIndex === 0 && b._on)) { const f = pins.findIndex(b => b._on); pins.forEach((b, i) => { b.tabIndex = i === f ? 0 : -1; }); } // Tab always reaches a visible country
  }
  function go(a, o, k, now) {
    cancelAnimationFrame(run); const A = lat, O = lon, K = z, D = ((o - lon + 540) % 360 + 360) % 360 - 180, t0 = performance.now();
    if (now || calm || document.hidden) { lat = a; lon = o; z = k; return draw(); }
    const f = t => { const q = Math.min(1, (t - t0) / 750), e = q < .5 ? 2 * q * q : 1 - (2 - 2 * q) ** 2 / 2; lat = A + (a - A) * e; lon = O + D * e; z = K * (k / K) ** e; draw(); if (q < 1) run = requestAnimationFrame(f); };
    run = requestAnimationFrame(f);
  }
  const mark = () => { box.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === region)); pins.forEach((b, i) => b.classList.toggle('on', i === chosen)); };
  const start = () => { told.innerHTML = '<p><strong>45 programs help make birth defects visible.</strong> Turn the globe, or choose a region and then a country.</p>'; };
  function toRegion(k) {
    if (k === 'all') { region = k; chosen = -1; mark(); go(...HOME); return start(); }
    const r = REGIONS[k], P = PLACES.filter(p => p[1] === k); region = k; chosen = -1; mark(); go(r[1], r[2], r[3]);
    told.innerHTML = `<p><strong>${r[0]}: ${count(P.reduce((n, p) => n + p[4].length, 0))}</strong></p><p class="names">${P.map(p => `<button type="button" data-p="${PLACES.indexOf(p)}">${p[0]}</button>`).join('')}</p>`;
  }
  function toPlace(i, now) {
    const p = PLACES[i]; chosen = i; pins.forEach((b, j) => { b.tabIndex = j === i ? 0 : -1; });
    if (region !== p[1] || z < 1.05 || !pins[i]._on) { region = p[1]; const r = REGIONS[region]; go(r[1], r[2], r[3], now); } mark();
    told.innerHTML = `<p><strong>${p[0]}: ${count(p[4].length)}</strong></p><p class="names">${p[4].map(([id, n]) => `<a href="${base}#${id}">${n}</a>`).join('')}</p>`;
  }
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.g) return toRegion(b.dataset.g);
    if (b.dataset.p) { toPlace(+b.dataset.p); told.querySelector('a').focus({ preventScroll: true }); return; }
    const i = +b.dataset.i, crowd = z < 1.05 && pins.some((o, j) => j !== i && o._on && Math.hypot(o._x - b._x, o._y - b._y) < 44);
    crowd ? toRegion(PLACES[i][1]) : toPlace(i); // where the dots are close together, come nearer first
  });
  box.querySelector('.pins').addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault();
    const i = (pins.indexOf(document.activeElement) + d + PLACES.length) % PLACES.length; toPlace(i, true); pins[i].focus({ preventScroll: true });
  });
  let from = null;
  cv.addEventListener('pointerdown', e => { cancelAnimationFrame(run); from = [e.clientX, e.clientY, lon, lat, e.pointerType]; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!from) return; const k = 720 / ball.clientWidth / (R * z) / rad; lon = from[2] - (e.clientX - from[0]) * k; if (from[4] === 'mouse') lat = Math.max(-70, Math.min(80, from[3] + (e.clientY - from[1]) * k)); draw(); });
  for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, () => { from = null; lon = ((lon + 540) % 360 + 360) % 360 - 180; });
  start(); new ResizeObserver(draw).observe(ball); draw();
});
}
