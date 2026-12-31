/* Draws a skills-lab logo in the family of "Spot, Describe, Code".
   deno run --allow-read --allow-write make-logo.js brand.json outfolder */
const O = 'M5.25 46a18.75 18.75 0 1 0 37.5 0a18.75 18.75 0 1 0 -37.5 0Z';
const L = { // letter: [path, left ink edge to next letter]
  A: ['M5.5 69.5L28.5 6L51.5 69.5M13.5 48.5H43.5', 60], C: ['M54 16A29.75 29.75 0 1 0 54 54', 64], D: ['M5.25 5.25V64.75H22A29.75 29.75 0 0 0 22 5.25Z', 65], E: ['M42 5.25H5.25V64.75H42M5.25 34H37', 51],
  L: ['M5.25 0V64.75H40', 47], M: ['M5.25 70V8L33 48L60.75 8V70', 77], P: ['M5.25 70V5.25H24A17.5 17.5 0 0 1 24 40.25H5.25', 54], R: ['M5.25 70V5.25H24A17 17 0 0 1 24 39.25H5.25M24 39.25L42 70', 51], S: ['M35.5 15.5C32.5 8.8 27 5.25 20.5 5.25 12 5.25 6.25 10.5 6.25 18.5 6.25 36 36.5 31 36.5 50.5 36.5 59 30 64.75 20.5 64.75 12.5 64.75 6.5 60.5 4 53.5', 47.5], T: ['M0 5.25H50M25 5.25V70', 54],
  a: ['M42.75 22V70' + O, 57.5], b: ['M5.25 0V70' + O, 56], c: ['M37.5 33A18.75 18.75 0 1 0 37.5 59', 49], d: ['M42.75 0V70' + O, 57.5], e: ['M5.25 46.5H42.5A18.75 18.75 0 1 0 38 58.5', 55.5], h: ['M5.25 0V70M5.25 46C5.25 34 11 27.25 21 27.25 31 27.25 37.25 33.5 37.25 45V70', 51.5],
  i: ['M5.25 22V70', 18.5, 1], k: ['M5.25 0V70M36 22L8 49M18 41L38 70', 46], l: ['M5.25 0V70', 18.5], m: ['M5.25 22V70M5.25 45C5.25 34 10.5 27.25 19 27.25 27.5 27.25 32.5 33 32.5 43V70M32.5 45C32.5 34 38 27.25 46.500 27.250 55 27.25 60 33 60 43V70', 74], n: ['M5.25 22V70M5.25 46C5.25 34 11 27.25 21 27.25 31 27.25 37.25 33.5 37.25 45V70', 51.5],
  o: [O, 56], p: ['M5.25 22V90' + O, 56], r: ['M5.25 22V70M5.25 46C5.25 34 12 27.25 23.5 27.25', 29], s: ['M29.5 33C27.5 29 23 27.25 17.5 27.25 10.5 27.25 6 30.3 6 35.5 6 48 29.5 42.5 29.5 55 29.5 61 24.5 64.75 17.5 64.75 11 64.75 6 62 3.7 57', 41.5], t: ['M11 7V70M0 27.25H24', 28], u: ['M5.25 22V46C5.25 58 11 64.75 21 64.75 31 64.75 37.25 58 37.25 46M37.25 22V70', 51.5], v: ['M3 22L20 66L37 22', 44], x: ['M4 22L36 70M36 22L4 70', 44], y: ['M3 22L20.5 64M38 22L16 82C14 87 11 88 5 87', 45],
};
const B = JSON.parse(Deno.readTextFileSync(Deno.args[0])), out = Deno.args[1];
function word(ink, dot) {
  let x = 0, s = '';
  for (const c of B.name) {
    if (c === ' ') { x += 24; continue; }
    if (c === ',') { s += `<path d="M${x + 6} 62L${x + 1} 82" stroke-width="9"/>`; x += 7; continue; }
    const g = L[c]; if (!g) throw c; s += `<path transform="translate(${x} 0)" d="${g[0]}"/>`; if (g[2]) s += `<circle cx="${x + 5.3}" cy="7" r="7.5" fill="${dot}" stroke="none"/>`; x += g[1];
  }
  return [`<g transform="translate(122 15)"><g fill="none" stroke="${ink}" stroke-width="10.5" stroke-linejoin="round">${s}</g></g>`, Math.ceil(122 + x)];
}
const mark = (tile, br, pink, sky) => `<rect width="100" height="100" rx="20" fill="${tile}"/><path d="M28 18H16V82H28M72 18H84V82H72" fill="none" stroke="${br}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>${B.mark.replaceAll('PINK', pink).replaceAll('SKY', sky)}`;
const svg = (w, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 100" role="img"><title>${B.name}</title>${b}</svg>\n`;
const T = '#0c5a66', P = '#f27a8a', K = '#10282e', put = (n, s) => Deno.writeTextFileSync(`${out}/${B.file}-${n}.svg`, s);
const [w1, W] = word(T, P);
put('mark', svg(100, mark(T, '#fff', P, '#8fd0e0'))); put('logo', svg(W, mark(T, '#fff', P, '#8fd0e0') + w1));
put('logo-on-dark', svg(W, mark('#fff', T, P, '#4fa3b5') + word('#fff', P)[0])); put('logo-one-color', svg(W, mark(K, '#fff', '#fff', '#fff') + word(K, K)[0]));
put('favicon', svg(100, `<rect width="100" height="100" rx="20" fill="${T}"/><path d="M33 20H18V80H33M67 20H82V80H67" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>${B.small.replaceAll('PINK', P).replaceAll('SKY', '#8fd0e0')}`));
console.log(B.name, W);
