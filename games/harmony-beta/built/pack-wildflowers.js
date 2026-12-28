/* made by build.js; change the original file instead */
PACK("wildflowers", () => {
const FLOWERS = [];
/* 500 wildflowers, all real species. Uses sketch.js; load after flowers.js and before app.js.
   One row is:  Name | botanical name | shape and its settings | colours | leaves | tip
   Settings are a letter and a value (n13 = 13 petals, h3 = three flowers). Colours are letters from PAL: petals / centre / extra. */
{
const PAL = { W: ['#cdd6ec', '#ffffff'], C: ['#eadfae', '#fffbe4'], Y: ['#f2a91a', '#ffe04a'], L: ['#e6cc38', '#fff48f'], G: ['#ea8410', '#ffc832'], O: ['#e8601a', '#ffa347'], R: ['#a8142a', '#f4483f'], Q: ['#e2583f', '#ffb59a'], P: ['#dc5a96', '#ffbcd6'], I: ['#f0a2c0', '#ffe8f0'], M: ['#a01c74', '#ea62b0'], U: ['#6a2a9a', '#c07ce0'], V: ['#5433a4', '#a48af0'], A: ['#9078d2', '#dccdf8'], B: ['#2a50be', '#84b0f8'], S: ['#62a0e4', '#cfe8ff'], T: ['#5a3a20', '#a8763f'], N: ['#4c1c22', '#96423e'], X: ['#251a22', '#5a4048'], E: ['#6d9848', '#c8de94'], D: ['#e8e2d0', '#fdfaf0'] };
const hex = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), t)).toString(16).padStart(2, '0')).join('');
const flat = (k, i = 0) => hex(PAL[k][0], PAL[k][1], [.62, .9, .38][i % 3]);
const grad = (S, k, x, y, r) => S.gr(x, y, r, ...PAL[k]);
const TIP = { r: { a: .5, b: .33 }, p: { a: .55, b: .75 }, t: { a: .7, b: .27, teeth: 3, td: .11 }, s: { a: .3, b: .26, teeth: 3, td: .05 }, h: { a: .9, b: .3, notch: .17 }, c: { a: .9, b: .3, notch: .42 }, f: { a: .9, b: .27, teeth: 6, td: .17 }, n: { a: .45, b: .5 }, w: { a: .8, b: .3, ruf: .02, rf: 5 } };
const PH = { r: 'A soft loop with a round end.', p: 'Curve out to a gentle point and back.', t: 'It ends in three little teeth.', s: 'A flat strap with a nibbled end.', h: 'A heart shape: put a small dip in the end.', c: 'Split the end deeply, so one petal looks like two.', f: 'Fringe the end with a quick zigzag.', n: 'Long and slim.', w: 'Let the edge ripple.' };
const up = (pre, t) => pre ? pre + t[0].toLowerCase() + t.slice(1) : t;
const put = (P, x, y, k, a = 0, side = 1) => { const c = Math.cos(a * DEG), s = Math.sin(a * DEG); return P.map(([u, v]) => [x + side * (u * c - v * s) * k, y + (u * s + v * c) * k]); };
const dotsIn = (x, y, r, n, k = 1) => range(n).map(i => { const q = Math.sqrt((i + .5) / n) * r; return [x + Math.sin(i * 2.4) * q, y - Math.cos(i * 2.4) * q * k]; });

/* ---------- where the flowers go on the plant ---------- */
const PLAN = { 1: [[200, 140, 1]], 2: [[168, 130, .8], [292, 218, .56]], 3: [[200, 108, .6], [98, 188, .5], [306, 174, .53]], 4: [[160, 104, .53], [276, 118, .47], [80, 208, .43], [324, 222, .43]], 5: [[200, 92, .48], [106, 138, .41], [298, 134, .43], [70, 236, .36], [332, 236, .37]], 7: [[200, 86, .4], [116, 106, .35], [286, 104, .36], [58, 178, .32], [344, 176, .33], [142, 190, .33], [262, 192, .33]] };
const plant = (S, o, draw, low = 34, w = 4.8) => {
  const L = PLAN[o.h || 1] || PLAN[1]; if (L.length === 1 && low < 60) S.guide(200, 140, 102, 102 * (o.k || 1));
  L.forEach(([x, y, s], i) => draw(x, y, s, L.length > 1 ? `Flower ${i + 1} of ${L.length}: ` : ''));
  const [x, y, s] = L[0]; S.stem([[x, y + low * s], [x * .35 + 208 * .65, 310], [198, 472]], w); const st = S.st;
  L.slice(1).forEach(([x, y, s]) => { S.st = st; const q = Math.min(.8, Math.max(.3, (y + 130 - L[0][1]) / 380)), [jx, jy] = S.at(q); S.stem([[x, y + low * s], [x * .62 + jx * .38, lerp(y, jy, .72) + 8], [jx, jy]], 3.6, { name: 'side stalk', grow: 1, hint: 'It joins the main stem lower down.' }); });
  S.st = st;
};
/* nodding flowers hang from stalks that arch over */
const NOD = { 1: [[168, 185, 1]], 2: [[112, 178, .66], [296, 206, .62]], 3: [[88, 176, .52], [206, 236, .54], [318, 184, .5]], 4: [[78, 172, .46], [160, 236, .47], [252, 240, .46], [330, 178, .44]], 5: [[66, 170, .4], [132, 234, .42], [206, 262, .42], [280, 232, .41], [340, 172, .38]] };
const nodding = (S, o, draw) => {
  const L = NOD[o.h || 1] || NOD[1]; L.forEach(([x, y, s], i) => draw(x, y, s, L.length > 1 ? `Flower ${i + 1} of ${L.length}: ` : ''));
  if (L.length === 1) { S.stem([[168, 178], [180, 92], [214, 62], [244, 100], [230, 300], [212, 474]], 4.8, { hint: 'Up from the flower, over the top like a walking stick, and down to the ground.' }); S.st = spline([[244, 100], [230, 300], [212, 474]]); return; }
  L.forEach(([x, y], i) => S.ln(spline([[x, y], [lerp(x, 206, .22), lerp(y, 70, .72)], [206, 92]]), { z: -4000, say: i ? undefined : 'Arching stalks', hint: 'Each one leaps up from the stem, then lets its flower hang.' }));
  S.stem([[206, 90], [210, 300], [200, 474]], 4.8);
};

/* ---------- leaves ---------- */
const LEAF = {
  none() { },
  lance(S, k) { [[.42, -1], [.58, 1], [.74, -1]].forEach(([t, d]) => S.leaf(t, d, 98 * k, 20 * k, { d: 40, say: 'Slim leaf' })); },
  oval(S, k) { [[.48, 1], [.66, -1]].forEach(([t, d]) => S.leaf(t, d, 92 * k, 44 * k, { sv: 2 })); },
  tooth(S, k) { [[.46, -1], [.64, 1]].forEach(([t, d]) => S.leaf(t, d, 98 * k, 42 * k, { ser: 7, sd: .16, sv: 2, say: 'Toothed leaf' })); },
  lobe(S, k) { [[.5, 1], [.68, -1]].forEach(([t, d]) => S.leaf(t, d, 108 * k, 56 * k, { ser: 4, sd: .45, a: .5, b: .5, say: 'Lobed leaf', hint: 'Go in and out in big steps, like a jigsaw piece.' })); },
  spine(S, k) { [[.42, -1], [.58, 1], [.76, -1]].forEach(([t, d]) => S.leaf(t, d, 104 * k, 46 * k, { ser: 5, sd: .5, a: .5, b: .8, say: 'Prickly leaf', hint: 'Sharp steps all the way to a sharp tip.' })); },
  opp(S, k) { [.46, .7].forEach(t => [-1, 1].forEach(d => S.leaf(t, d, 82 * k, 38 * k, { say: d < 0 ? 'Leaf on the left' : 'Its twin on the right' }))); },
  opl(S, k) { [.44, .68].forEach(t => [-1, 1].forEach(d => S.leaf(t, d, 88 * k, 19 * k, { d: 44, say: d < 0 ? 'Slim leaf on the left' : 'Its twin on the right' }))); },
  fat(S, k) { [.46, .6, .74].forEach(t => [-1, 1].forEach(d => S.leaf(t, d, 58 * k, 25 * k, { a: .5, b: .38, vein: false, say: d < 0 ? 'Plump leaf on the left' : 'Its twin on the right', hint: 'Short and fat, like a bean.' }))); },
  grass(S, k) { [[-13, 250, 13], [12, 280, -14], [-27, 200, -22], [25, 190, 24]].forEach(([a, L, b], i) => S.blade(S.st[S.st.length - 1][0] + a * .5, 474, a, L * k, 14, b, { say: `Grassy leaf ${i + 1} of 4`, vein: false })); },
  strap(S, k) { [[-20, 200, -20], [21, 210, 20], [-44, 160, -20], [45, 150, 20]].forEach(([a, L, b], i) => S.blade(S.st[S.st.length - 1][0] + a * .4, 474, a, L * k, 30, b, { say: `Strap leaf ${i + 1} of 4` })); },
  base(S, k) { const x = S.st[S.st.length - 1][0]; [[-30, 108], [32, 104], [-62, 112], [63, 112], [-88, 92], [88, 92]].forEach(([a, L], i) => S.leafAt(x, 470, a, L * k, 40 * k, { a: .95, b: .45, say: `Ground leaf ${i + 1} of 6`, hint: 'They all spread from one point at the bottom.' })); },
  saw(S, k) { const x = S.st[S.st.length - 1][0]; [[-32, 124], [34, 118], [-64, 126], [65, 124]].forEach(([a, L], i) => S.leafAt(x, 470, a, L * k, 44 * k, { a: 1.1, b: .5, ser: 5, sd: .5, say: `Jagged ground leaf ${i + 1} of 4`, hint: 'Teeth like a saw, all from one point.' })); },
  heart(S, k) { stalked(S, k, (x, y, a) => S.leafAt(x, y, a, 82 * k, 76 * k, { a: .24, b: .85, sv: 2, say: 'Heart-shaped leaf', hint: 'Wide at the stalk, pointed at the tip.' })); },
  round(S, k) { stalked(S, k, (x, y, a) => S.leafAt(x, y, a, 72 * k, 82 * k, { a: .3, b: .32, sv: 2, say: 'Round leaf' })); },
  tri(S, k) { stalked(S, k, (x, y, a) => [0, -68, 68].forEach((d, i) => S.leafAt(x, y, a + d, 58 * k, 36 * k, { a: .6, b: .55, say: i ? 'Next leaflet' : 'Three-part leaf: first leaflet', hint: 'Three leaflets meet at one point.' }))); },
  palm(S, k) { stalked(S, k, (x, y, a) => [0, -42, 42, -86, 86].forEach((d, i) => S.leafAt(x, y, a + d, (74 - Math.abs(d) * .2) * k, 27 * k, { a: .8, b: .6, ser: 3, sd: .3, say: i ? undefined : 'Leaf like a hand', hint: 'Five notched fingers from one point.' }))); },
  finger(S, k) { stalked(S, k, (x, y, a) => [0, -38, 38, -76, 76, -112, 112].forEach((d, i) => S.leafAt(x, y, a + d, 60 * k, 17 * k, { a: .8, b: .55, vein: false, say: i ? undefined : 'Leaf like a fan of fingers', hint: 'Seven slim leaflets from one point.' }))); },
  arrow(S, k) { stalked(S, k, (x, y, a) => { const P = put([[0, 0], [-10, 12], [-26, 26], [-30, 24], [-28, 4], [-16, -36], [0, -74], [16, -36], [28, 4], [30, 24], [26, 26], [10, 12], [0, 0]], x, y, k * 1.2, a); const it = S.add(P, { say: 'Arrowhead leaf', hint: 'A long point in front and two barbs behind.', fill: GREEN }); S.ln([P[0], [lerp(P[0][0], P[6][0], .85), lerp(P[0][1], P[6][1], .85)]], { on: it, w: .8 }); }); },
  fern(S, k) { S.fern(.5, -1, 90 * k); S.fern(.64, 1, 96 * k); },
  pin(S, k) { S.pinnate(.48, 1, 92 * k, { n: 4, l: 32 * k, w: 15 * k }); S.pinnate(.64, -1, 96 * k, { n: 4, l: 34 * k, w: 16 * k }); },
  tend(S, k) { S.pinnate(.46, 1, 88 * k, { n: 4, l: 30 * k, w: 12 * k }); S.pinnate(.62, -1, 92 * k, { n: 4, l: 30 * k, w: 12 * k }); const [x, y] = S.at(.36); S.ln([[x, y], [x - 26, y - 14], ...range(30).map(i => { const a = 160 - i * 22, q = 15 - i * .42; return [x - 42 + Math.sin(a * DEG) * q, y - 22 - Math.cos(a * DEG) * q]; })], { say: 'Curly tendril', hint: 'It winds round anything it can reach.' }); },
  whorl(S, k) { [.42, .6, .78].forEach((t, j) => { const [x, y] = S.at(t); [62, -62, 92, -92, 124, -124].forEach((a, i) => S.leafAt(x, y, a, 60 * k, 13 * k, { vein: false, say: i ? undefined : `Ring of leaves ${j + 1} of 3`, hint: 'Six slim leaves, like the spokes of a wheel.' })); }); },
  needle(S, k) { [-1, 1].forEach(d => range(13).forEach(i => { const [x, y, a] = S.at(.36 + i * .045); S.ln(axisLn(x, y, a + d * 48, 26 * k, d * -14), { say: i ? undefined : d < 0 ? 'Needles on the left' : 'Needles on the right', hint: 'Short quick flicks, all pointing up.' }); })); },
  scale(S, k) { [.34, .48, .62, .76, .9].forEach((t, i) => S.leaf(t, i % 2 ? 1 : -1, 40 * k, 16 * k, { d: 24, vein: false, say: i ? undefined : 'Small scales up the stem', hint: 'Little pointed flaps held close.' })); },
  pad(S, k) {
    const f = (x, y, r) => { const it = S.add([[x, y], ...ell(x, y, r, r * .34, 0, 24, 330), [x, y]], { say: 'Floating leaf', hint: 'A flat oval with one slice cut out.', fill: '#6fae6c' }); [60, 130, 190, 250, 310].forEach((a, i) => S.ln([[x, y], [x + Math.sin(a * DEG) * r * .7, y - Math.cos(a * DEG) * r * .24]], { on: it, w: .7, say: i ? undefined : 'Veins', hint: 'They spread from the cut.' })); };
    f(122, 446, 88 * k); f(292, 456, 80 * k); [[40, 492, 150], [230, 500, 130]].forEach(([x, y, w], i) => S.ln(range(25).map(j => [x + w * j / 24, y + Math.sin(j * .8) * 4]), { say: i ? undefined : 'Ripples', hint: 'Two wavy lines for the water.' }));
  },
  cactus() { },
};
const axisLn = (x, y, a, L, b) => range(7).map(i => axisAt(x, y, a, L, b, i / 6));
const stalked = (S, k, f) => { const x0 = S.st[S.st.length - 1][0]; [[-1, 96, 372], [1, 306, 356]].forEach(([d, x, y]) => { f(x, y, d * 24); S.ln(spline([[x, y], [lerp(x, x0, .55), y + 50], [x0, 468]]), { say: 'Leaf stalk', hint: 'A thin curve down to the ground.', z: -5000 }); }); };

/* ---------- little flowers used in spikes, clusters and sprays ---------- */
const LIP = [[0, -.12], [.45, -.28], [.85, -.78], [1.3, -.85], [1.45, -.55], [1.02, -.2], [1.5, .05], [1.55, .48], [1.18, .6], [.92, .26], [.45, .2], [0, .12]];
const PEA = [[0, -.1], [.25, -.55], [.72, -1.02], [1.2, -.92], [1.12, -.36], [1.5, -.1], [1.42, .28], [.9, .42], [.3, .26], [0, .1]];
const little = (S, t, x, y, r, d, k, i, o = {}) => {
  const say = o.say, hint = o.hint, k2 = o.k2, ang = o.ang ?? 0;
  if (t === 'l') { const it = S.add(loop(put(LIP, x, y, r, ang, d || 1), 6), { say, hint: hint || 'A tube that opens into a hood on top and a lip below.', fill: flat(k, i) }); if (k2) S.dots([put([[1.18, .1]], x, y, r, ang, d || 1)[0]], { w: 2.4, z: it.z + .01 }); }
  else if (t === 'p') { const it = S.add(loop(put(PEA, x, y, r, ang, d || 1), 6), { say, hint: hint || 'A little sail on top and a pocket below.', fill: flat(k, i) }); S.ln(spline(put([[.3, .0], [.72, -.34], [1.12, -.36]], x, y, r, ang, d || 1), 5), { on: it, w: .8 }); }
  else if (t === 'b') S.add(bell(x, y, 180 - (d || 0) * (o.tilt ?? 32), r * 1.5, r * 1.25, { lobes: 3, ld: .2, neck: .35 }), { say, hint: hint || 'A small hanging bell.', fill: flat(k, i) });
  else if (t === 'j') S.add(bell(x, y, 180 - (d || 0) * (o.tilt ?? 40), r * 2.1, r * .95, { lobes: 3, ld: .16, neck: .5, flare: .3 }), { say, hint: hint || 'A long narrow bell.', fill: flat(k, i) });
  else if (t === 't') S.add(petal(x, y, (d || 0) * 42, r * 1.9, r * .8, { a: .5, b: .35 }), { say, hint: hint || 'A slim finger pointing up and out.', fill: flat(k, i) });
  else if (t === 'd') S.add(ell(x, y, r * .62, r * .78, (d || 0) * 25), { say, hint: hint || 'A small bead.', fill: flat(k, i) });
  else if (t === 'o') {
    S.add(loop(put([[0, -.05], [-.3, .3], [-.75, .35], [-.8, .8], [-.35, .95], [0, 1.25], [.35, .95], [.8, .8], [.75, .35], [.3, .3]], x, y, r, 0, 1), 5), { say, hint: hint || 'A three-lobed lip below, a small hood above.', fill: flat(k2 || k, 1) });
    if (o.spots !== false) S.dots([[x - r * .22, y + r * .62], [x + r * .22, y + r * .62]], { w: 1.5 }); S.add(loop(put([[0, .1], [-.4, .05], [-.95, -.5], [-.5, -.45], [0, -1.05], [.5, -.45], [.95, -.5], [.4, .05]], x, y, r, 0, 1), 5), { fill: flat(k, i) });
  }
  else { const n = +t || 5; S.add(flo(x, y, r, n, { d: n > 6 ? .45 : .4, p: n === 4 ? .8 : .6, rot: (d || 0) * 14 + i * 9 }), { say, hint: hint || `One line all the way round: ${n} small petals.`, fill: flat(k, i) }); if (r > 9) S.add(ell(x, y, r * .2), { fill: k2 ? flat(k2) : '#f5bf34', z: S.items[S.items.length - 1].z + .5 }); }
};

/* ---------- flower shapes ---------- */
const petals = (S, x, y, s, o, k, pre, m = {}) => {
  const n = o.n, R = 100 * s, r0 = m.r0 ?? 12 * s, L = m.L ?? R - r0, one = s < .75 || n > 14, t = o.t || 'r', name = m.name || 'Petal';
  return S.ring(x, y, { n, r0, L, W: m.W ?? 2 * Math.PI * R * .62 / n * (o.w || 1), off: m.off || 0, k: o.k || 1, alt: !m.off && n < 9 && (o.w || 1) > .95, ...TIP[t], fill: k, name, hint: PH[t], one: one ? up(pre, `${n} ${name.toLowerCase()}s`) : undefined, crease: o.v && s > .7 ? { from: .2, to: .75, sp: [-.16, .16], say: 'Veins in the petals', hint: 'Two light lines from the middle of each petal.' } : undefined, jit: o.j ?? .05 });
};
const middle = (S, x, y, s, o, c, pre) => {
  const R = 100 * s, m = o.c || 'd', k = c[1] || 'Y';
  if (m === 's') { S.add(ell(x, y, 7 * s + 2), { say: up(pre, 'Small centre'), hint: 'A tiny circle.', fill: flat(c[2] || 'E') }); const n = s > .7 ? 14 : 8; range(n).forEach(i => { const p = polar(x, y, i * 360 / n + 8, R * (i % 2 ? .3 : .24)); S.ln([polar(x, y, i * 360 / n + 8, 7 * s + 2), p], { z: 899, w: .8, say: i ? undefined : up(pre, 'Stamens'), hint: 'Short thin lines, pointing out from the middle.' }); S.add(ell(...p, 3.2 * s + 1.1), { z: 900, fill: flat(k) }); }); }
  else if (m === 'e') { S.add(ell(x, y, 9 * s), { say: up(pre, 'Centre'), hint: 'A tiny circle.', fill: flat(k) }); S.add(flo(x, y, R * .3, o.n < 9 ? o.n : 8, { d: .3 }), { say: up(pre, 'The eye'), hint: 'A little star of colour round the centre.', fill: flat(c[2] || k, 1) }); }
  else if (m === 'b') { S.disc(x, y, 24 * s, { say: up(pre, 'Big soft centre'), hint: 'A round button.', fill: flat(k), tex: s > .7 ? 'dots' : 0, n: 20 }); S.add(fringe(x, y, 26 * s, 38 * s, 18, { rnd: S.r, flat: .12 }), { say: up(pre, 'Frill of stamens'), hint: 'A quick zigzag all the way round.', fill: flat(c[2] || k, 1) }); }
  else S.disc(x, y, (o.r || 15) * s, { say: up(pre, 'Centre'), fill: flat(k), tex: s > .7 && (o.r || 15) > 9 ? 'dots' : 0, n: Math.min(26, 6 + (o.r || 15)) });
};
const F = {
  ray(S, o, c) {
    o = { n: 13, r: 22, ...o }; plant(S, o, (x, y, s, pre) => {
      const R = 100 * s, r = o.r * s;
      if (o.d) {
        S.add([...ell(x, y - r * .1, r, r * 1.15, 0, -95, 190), ...ell(x, y, r, r * .5, 0, 95, 170)], { say: up(pre, 'Tall centre'), hint: 'A dome, like a thimble.', fill: flat(c[1] || 'T') }); S.dots(dotsIn(x, y - r * .3, r * .75, s > .7 ? 14 : 6), { say: up(pre, 'Dots on the dome') });
        const n = o.n | 1, A = range(n).map(i => (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 230 / n).map(a => [180 + a, 1 - Math.abs(a) / 500, a * .22]);
        S.ring(x, y + r * .2, { angs: A, r0: r * .5, L: R * .95, W: 300 / n * s * (o.w || 1), ...TIP[o.t || 'r'], fill: grad(S, c[0], x, y, R), hint: 'Let each one hang down like a skirt.', one: s < .75 ? up(pre, `${n} drooping petals`) : undefined }); return;
      }
      if (r > 1) S.disc(x, y, r, { k: o.k || 1, say: up(pre, 'Centre'), fill: flat(c[1] || 'Y'), tex: s > .7 && o.r > 8 ? 'dots' : 0, n: Math.min(30, 6 + o.r) });
      const g = grad(S, c[0], x, y, R), l = o.l || 1;
      for (let i = 0; i < l; i++) { const q = lerp(l > 1 ? .55 : 1, 1, l > 1 ? i / (l - 1) : 1); petals(S, x, y, s, o, i && c[2] && i === l - 1 ? flat(c[2]) : g, pre, { r0: r * .8, L: R * q - r * .8, off: i * 180 / o.n * (i % 2 ? 1 : .5), name: l > 1 ? ['Inner petal', 'Outer petal', 'Back petal'][l === 3 ? i : i ? 1 : 0] : 'Petal' }); }
    });
  },
  open(S, o, c) {
    o = { n: 5, ...o }; plant(S, o, (x, y, s, pre) => { middle(S, x, y, s, o, c, pre); const g = grad(S, c[0], x, y, 100 * s), P = petals(S, x, y, s, o, g, pre, { r0: 7 * s }); if (o.z) { S.dots(range(o.n * 3).map(i => polar(x, y, (Math.floor(i / 3) + (i % 3 - 1) * .16) * 360 / o.n, (38 + (i % 3 === 1 ? 14 : 0)) * s)), { say: up(pre, 'Freckles'), hint: 'Three dots on each petal.' }); } if (o.l) petals(S, x, y, s, { ...o, w: .5, t: 'p', v: 0 }, flat('E'), pre, { off: 180 / o.n, L: 90 * s, name: 'Green sepal' }); });
  },
  fun(S, o, c) { /* bindweed trumpets seen from the front */
    plant(S, o, (x, y, s, pre) => { const R = 96 * s; S.add(ell(x, y, 9 * s), { say: up(pre, 'Deep throat'), hint: 'A small circle in the middle.', fill: flat(c[1] || 'Y') }); const star = S.add(flo(x, y, R * .55, 5, { d: .55, p: .9 }), { say: up(pre, 'Star inside'), hint: 'Five soft points reaching out.', fill: flat(c[2] || 'W', 1) }); const it = S.add(flo(x, y, R, 5, { d: o.p ? .2 : .07, p: o.p ? 1.4 : .8 }), { say: up(pre, 'Wide round trumpet'), hint: 'Almost a circle, with five gentle corners.', fill: grad(S, c[0], x, y, R) }); range(5).forEach(i => S.ln([polar(x, y, i * 72, R * .5), polar(x, y, i * 72, R * .94)], { on: it, w: .8, z: it.z + .4, say: i ? undefined : up(pre, 'Folds'), hint: 'One line from the star to each corner.' })); });
  },
  trum(S, o, c) { /* trumpets from the side, facing up */
    o = { n: 5, w: 1, l: 1, ...o }; plant(S, o, (x, y, s, pre) => { const L = 165 * s * o.l, W = 108 * s * o.w, y0 = y + 86 * s, yt = y0 - L; S.add(bell(x, y0, 0, L, W, { neck: .24, p: 1.6, flare: .38, lobes: 3, ld: .15, sharp: !!o.s, dome: .05 }), { say: up(pre, 'Trumpet'), hint: 'Narrow at the bottom, then flare out into three lobes.', fill: grad(S, c[0], x, y0, L) }); [-.42, 0, .42].forEach((a, i) => S.add(petal(x + a * W * .72, yt + 5 * s, a * 34, 34 * s, W * .5, TIP[o.s ? 'p' : 'r']), { say: i ? undefined : up(pre, 'Lobes at the back'), hint: 'Just the tops show over the rim.', fill: flat(c[1] || c[0], 1) })); S.add(bell(x, y0 + 8 * s, 0, 46 * s, 32 * s, { neck: .5, lobes: 3, sharp: true, ld: .5, flare: 0 }), { z: 50, say: up(pre, 'Green cup'), hint: 'A little crown holding the bottom.', fill: GREEN }); }, 94);
  },
  bell(S, o, c) {
    o = { n: 5, l: 1, w: 1, f: .2, ...o }; const one = (x, y, a, L, W, say, i) => { S.add(petal(x, y + 1, a + 180, 5, 5, {}), { fill: GREEN }); const it = S.add(bell(x, y, a, L * o.l, W * o.w, { neck: o.f > .3 ? .3 : .42, flare: o.f, lobes: 3, sharp: !!o.s, ld: .17 }), { say, hint: 'Round at the top, open at the bottom, with a wavy hem.', fill: grad(S, c[0], x, y, L * 1.15) }); if (L > 60) S.ln(range(8).map(j => axisAt(x, y, a, L * o.l, 0, .15 + j * .085)), { on: it, w: .8, say: 'Fold down the middle', hint: 'One light line.' }); if (o.c) S.add(petal(...polar(x, y, a, L * o.l * .9), a, L * .34, L * .16, { a: .4, b: .3 }), { z: it.z - 1, fill: flat(c[1] || 'Y') }); S.add(fringe(x, y - 2, 4, 11, 4, { from: 90, sweep: 180, flat: .05 }), { z: it.z + 1, fill: GREEN }); };
    S.steps.length || S.guideLine(o.j === 's' ? [[200, 50], [206, 260], [198, 474]] : [[70, 120], [140, 60], [220, 80], [236, 280], [214, 474]]);
    if (o.j === 'c') { /* a drooping bunch at the top of one stalk */
      const A = range(o.n).map(i => (i - (o.n - 1) / 2) / Math.max(1, (o.n - 1) / 2)).sort((a, b) => Math.abs(a) - Math.abs(b)); A.forEach((q, i) => one(200 + q * 96, 118 + (1 - q * q) * 26 + (i % 2) * 12, 180 - q * 52, 74, 50, `Bell ${i + 1} of ${o.n}`, i)); A.forEach((q, i) => S.ln(spline([[200 + q * 96, 118 + (1 - q * q) * 26 + (i % 2) * 12], [200 + q * 54, 78], [200, 92]]), { z: -4000, say: i ? undefined : 'Little stalks', hint: 'They all spring from one point.' })); S.stem([[200, 90], [207, 290], [198, 474]], 5.4);
    } else if (o.j === 's') { /* up a straight stem */
      const st = [[200, 40], [206, 260], [198, 474]]; S.st = spline(st); range(o.n).forEach(i => { const q = i / o.n, [x, y] = S.at(.06 + q * .58), d = i % 2 ? 1 : -1, z = lerp(.55, 1, q); one(x + d * 34 * z, y + 10, 180 - d * 38, 62 * z, 46 * z, `Bell ${i + 1} of ${o.n}`, i); S.ln([[x, y - 4], [x + d * 20 * z, y - 4], [x + d * 34 * z, y + 10]], { z: -4000 }); }); S.stem(st, 4.8);
    } else { /* hanging from an arching stem */
      const st = [[64, 128], [130, 62], [214, 76], [238, 260], [212, 474]], cv = spline(st, 24); range(o.n).forEach(i => { const p = cv[Math.round((.02 + i * (o.n > 1 ? .5 / (o.n - 1) : 0) + (o.n === 1 ? .0 : 0)) * (cv.length - 1))], z = o.n === 1 ? 1.5 : lerp(1, .74, o.n > 4 ? i / o.n : 0) * (o.n < 4 ? 1.15 : 1), dy = 22; one(p[0], p[1] + dy, 180 + (i % 2 ? 6 : -4), 76 * z, 56 * z, o.n > 1 ? `Bell ${i + 1} of ${o.n}` : 'The bell', i); S.ln([p, [p[0], p[1] + dy]], { z: -4000 }); }); S.stem(st, 4.8, { name: 'arching stem' }); S.st = spline([[232, 160], [238, 280], [212, 474]]);
    }
  },
  spike(S, o, c) {
    o = { f: 'l', n: 8, m: 3, w: 1, r: 1, z: 1, ...o }; const top = 40, H = 250 * o.z, side = 'lptbj'.includes(o.f), y = i => top + 26 + (H - 26) * (i / (o.n - 1)) ** .92; S.guide(200, top + H / 2, 48 * o.w + 14, H / 2 + 8, 'the spike');
    const st = [[200, top + 4], [204, 270], [198, 474]]; S.st = spline(st);
    range(o.n).forEach(i => {
      const q = i / (o.n - 1), k = lerp(.5, 1, q ** .7), r = 21 * o.r * k, w = 30 * o.w * k, Y = y(i), x = 200 + 4 * Math.sin(q * 2), say = i % (o.n > 9 ? 2 : 1) ? undefined : `Flowers, row ${i / (o.n > 9 ? 2 : 1) + 1} of ${Math.ceil(o.n / (o.n > 9 ? 2 : 1))}`;
      const xs = o.m === 1 ? [i % 2 ? 1 : -1] : o.m === 2 ? [-1, 1] : i % 2 ? [-.5, .5, -1.15, 1.15] : [0, -1, 1];
      xs.forEach((d, j) => { const mid = side && !d, s = Math.sign(d); little(S, mid && 'lp'.includes(o.f) ? 5 : o.f, side && o.m < 3 ? x + s * 4 : x + d * w * (side ? .55 : 1), Y + (o.m === 3 ? Math.abs(d) * -5 : 0) + (side ? 3 : 0), mid && 'lp'.includes(o.f) ? r * .72 : r, side ? s : d, c[0], i + j, { say: j ? undefined : say, k2: c[1], ang: o.a ?? -12 }); });
      if (o.b) xs.filter(d => Math.abs(d) >= 1).forEach(d => S.add(petal(x, Y + r * .5, Math.sign(d) * 70, r * 1.5 + w * .7, r * .55, TIP.p), { fill: GREEN }));
    });
    [[0, 0], [-5, 9], [6, 10]].forEach(([dx, dy], i) => S.add(ell(200 + dx, top + 4 + dy, 5, 7), { say: i ? undefined : 'Buds at the tip', hint: 'Three small beads.', fill: i ? flat(c[0], 2) : GREEN })); S.stem(st, 5.4);
  },
  tiers(S, o, c) {
    o = { f: 'l', n: 4, m: 6, ...o }; const st = [[200, 60], [204, 270], [198, 474]]; S.st = spline(st);
    range(o.n).forEach(i => { const [x, y] = S.at(.05 + i * .56 / o.n + i * .02), k = lerp(.62, 1, i / (o.n - 1)); const pre = `Tier ${i + 1} of ${o.n}`; [0, -.55, .55].forEach((d, j) => little(S, 5, x + d * 30 * k, y + 2 - Math.abs(d) * 6, 11 * k, d, c[0], j, { say: j ? undefined : `${pre}: front flowers`, k2: c[1] })); [-1, 1].forEach(s => range(o.m / 2).forEach(j => little(S, o.f, x + s * 12 * k, y + (j - 1) * 13 * k, 23 * k, s, c[0], j, { ang: -26 + j * 26, say: j || s > 0 ? undefined : `${pre}: side flowers` }))); if (o.b !== 0) [-1, 1].forEach(s => S.leafAt(x, y + 14 * k, s * 82, 84 * k, (o.b || 26) * k, { bend: s * 24, ser: o.t ? 6 : 0, sd: .16, say: s < 0 ? 'Leaves under the tier' : undefined })); }); S.stem(st, 6.5);
  },
  ball(S, o, c) {
    o = { n: 22, f: 5, k: 1, r: 1, ...o }; plant(S, { ...o, k: Math.max(.6, o.k) }, (x, y, s, pre) => {
      const R = 92 * s * o.r, n = s > .7 ? o.n : Math.round(o.n * .6), P = range(n).map(i => { const q = Math.sqrt((i + .3) / n), a = i * 137.5; return [x + Math.sin(a * DEG) * q * R * .84, y - Math.cos(a * DEG) * q * R * .84 * o.k, a, q]; }), fr = R * Math.sqrt(Math.PI / n) * .74;
      S._mask([ell(x, y, R * .82, R * .82 * o.k)], { fill: hex(PAL[c[0]][0], '#40304a', .15), bg: true, z: -30000 });
      if (o.p) P.filter((_, i) => i % 2 === 0).forEach((p, i) => { const e = polar(x, y, p[2], R * (p[3] * .84 + .3)); S.ln([[p[0], p[1]], [e[0], y + (e[1] - y) * o.k]], { z: 800, w: .8, say: i ? undefined : up(pre, 'Pins sticking out'), hint: 'Thin straight lines from all over the head.' }); S.add(ell(e[0], y + (e[1] - y) * o.k, 3 * s + 1), { z: 801, fill: flat(c[1] || 'W', 1) }); });
      P.forEach((p, i) => { const g = Math.floor(i / n * 4), say = i && Math.floor((i - 1) / n * 4) === g ? undefined : up(pre, ['Flowers in the middle', 'The next ones round', 'And the next ring', 'Flowers round the edge'][g]); if (o.f === 0) { const a = p[2] % 360, A = Math.atan2(p[0] - x, y - p[1] + R * .95) / DEG; S.add(petal(p[0], p[1] + fr * .9, A, fr * 2.5, fr * 1.15, TIP.r), { say, hint: 'Small fingers, fanning up and out.', fill: flat(c[0], i), z: -10 * i - 5 + (p[1] - y) }); } else little(S, o.f, p[0], p[1], fr, 0, c[0], i, { say, k2: c[1] }); });
      if (o.b) S.ring(x, y, { angs: [[125, 1], [235, 1], [160, .9], [200, .9], [95, 1], [265, 1]], r0: R * .5, L: R * .95, W: R * .36, ...TIP.p, fill: c[2] ? flat(c[2]) : GREEN, one: up(pre, 'Leafy collar'), hint: 'Pointed leaves showing underneath.' });
    }, 60);
  },
  umbel(S, o, c) {
    o = { n: 11, f: 'c', d: .5, ...o }; const hx = 200, hy = 236, A = []; const m = Math.ceil(o.n * .42); range(o.n).forEach(i => { const fr = i < m, q = fr ? (m > 1 ? i / (m - 1) * 2 - 1 : 0) * .68 : ((i - m) / (o.n - m - 1) * 2 - 1); A.push([hx + q * 138, 112 + (fr ? 34 : 0) + q * q * 95 * o.d - (fr ? 0 : 18 * o.d), 27 + (fr ? 2 : 0) - o.n * .55]); });
    A.forEach(([x, y, r], i) => { const say = `Cluster ${i + 1} of ${o.n}`; if (o.f === 'c') { S.add(scallop(x, y, r * .78, 7, r * .3, { k: .72 }), { say, hint: 'A small cloud, a bit flat on top.', fill: flat(c[0], i % 2) }); S.dots([[x - r * .4, y - 2], [x + 1, y + r * .16], [x + r * .4, y - 3], [x, y - r * .3]], { w: 1.7 }); } else if (o.f === 'b') [[0, 0], [-.7, -.15], [.7, -.15], [-.35, -.75], [.35, -.75]].forEach(([u, v], j) => S.add(ell(x + u * r, y + v * r, r * .42), { say: j ? undefined : say, hint: 'A handful of little beads.', fill: flat(c[0], j) })); else [[0, .1], [-.75, -.1], [.75, -.1], [0, -.75]].forEach(([u, v], j) => little(S, o.f, x + u * r, y + v * r, r * .56, 0, c[0], i + j, { say: j ? undefined : say, hint: 'Four tiny flowers close together.', k2: c[1] })); });
    A.forEach(([x, y], i) => S.ln(spline([[x, y], [lerp(x, hx, .55), lerp(y, hy, .5) + 6], [hx, hy]]), { z: -4000, say: i ? undefined : 'Spokes like an umbrella', hint: 'Every cluster has a thin line down to one point.' })); if (o.b) [-1, 1, -1, 1].forEach((d, i) => S.leafAt(hx, hy, d * (i < 2 ? 78 : 112), 48, 9, { vein: false, say: i ? undefined : 'Little leaves under the spokes' })); S.stem([[hx, hy], [206, 340], [198, 474]], 6);
  },
  button(S, o, c) { /* rayless buttons */
    o = { h: 7, ...o }; plant(S, o, (x, y, s, pre) => { const R = 74 * s; S.add(ell(x, y, R, R * .62), { say: up(pre, 'Button top'), hint: 'A flat oval cushion.', fill: flat(c[0]) }); S.dots(dotsIn(x, y, R * .76, 12, .6), { say: up(pre, 'Dots all over') }); S.add([...ell(x, y + 2, R * .97, R * .95, 0, 90, 180), [x + R * .97, y + 2]], { say: up(pre, 'Cup underneath'), hint: 'A curve like a little bowl.', fill: GREEN }); }, 60);
  },
  thist(S, o, c) {
    plant(S, o, (x, y, s, pre) => {
      const R = 60 * s * (o.w || 1), Y = y + 40 * s, b = S.add(loop([[x - R * .55, Y - R * .55], [x + R * .55, Y - R * .55], [x + R, Y + R * .2], [x + R * .55, Y + R * .85], [x - R * .55, Y + R * .85], [x - R, Y + R * .2]]), { say: up(pre, 'Round base'), hint: 'Like a little barrel.', fill: flat(c[1] || 'E') });
      if (o.s) S.add(fringe(x, Y + R * .1, R * .95, R * 1.4, 13, { from: 62, sweep: 236, flat: .03, rnd: S.r }), { say: up(pre, 'Spines round the base'), hint: 'A sharp zigzag.', fill: flat('E', 1) });
      [-.25, .15, .5].forEach((v, i) => S.ln(range(25).map(j => [x + (j / 12 - 1) * R * .95, Y + v * R + Math.abs(Math.sin(j / 24 * Math.PI * 5)) * R * .2]), { on: b, w: .8, say: i ? undefined : up(pre, 'Scales'), hint: 'Rows of little scallops.' }));
      const w = R * (o.l ? 1.75 : 1.15); S.add(petal(x, Y - R * .1, 0, 118 * s, w * 1.5, { a: .35, b: .24, teeth: 9, td: .2 }), { say: up(pre, 'Shaggy tuft'), hint: 'Fan out from the base and zigzag along the top.', fill: grad(S, c[0], x, Y - 20 * s, 100 * s) }); [-26, -13, 0, 13, 26].forEach((a, i) => S.ln([polar(x, Y - R * .5, a, 12 * s), polar(x, Y - R * .5, a, 66 * s)], { z: S.items[S.items.length - 1 - i].z + .01 + i * 0, w: .8, say: i ? undefined : up(pre, 'Lines in the tuft'), hint: 'Quick strokes, fanning out.' }));
      if (o.l) S.ring(x, Y - R * .35, { angs: [[-78, 1, 20], [78, 1, -20], [-55, 1.05, 12], [55, 1.05, -12], [-32, .95], [32, .95]], r0: 8 * s, L: 104 * s, W: 32 * s, a: .9, b: .28, teeth: 3, td: .3, fill: flat(c[0], 1), one: up(pre, 'Ragged outer florets'), hint: 'Each one splits into fingers at the end.' });
    }, 84);
  },
  viol(S, o, c) {
    plant(S, o, (x, y, s, pre) => { const R = 100 * s, g = grad(S, c[0], x, y, R), lo = c[2] ? grad(S, c[2], x, y, R) : g; S.add(ell(x, y + 4 * s, 9 * s, 7 * s), { say: up(pre, 'Tiny throat'), hint: 'A small oval.', fill: flat(c[1] || 'Y') }); const low = S.add(petal(x, y, 180, R * .9, R * .82, { ...TIP.r, notch: .06 }), { say: up(pre, 'Bottom petal'), hint: 'The widest one, hanging down.', fill: lo }); [-20, -8, 6, 19].forEach((a, i) => S.ln(axisLn(x, y + 10 * s, 180 + a, R * .46, 0), { on: low, w: .8, say: i ? undefined : up(pre, 'Whisker lines'), hint: 'They guide bees to the middle.' })); [-1, 1].forEach(d => S.add(petal(x, y, d * 104, R * .84, R * .56, TIP.r), { say: up(pre, d < 0 ? 'Left side petal' : 'Right side petal'), hint: PH.r, fill: lo })); [-1, 1].forEach(d => S.add(petal(x, y, d * 32, R * .95, R * .64, TIP.r), { say: up(pre, d < 0 ? 'Top left petal' : 'Top right petal'), hint: PH.r, fill: g })); });
  },
  face(S, o, c) { /* open mouth with two lips */
    plant(S, o, (x, y, s, pre) => { const R = 100 * s, g = grad(S, c[0], x, y, R); const t = S.add(ell(x, y - 2 * s, 20 * s, 15 * s), { say: up(pre, 'Open throat'), hint: 'An oval, like a mouth.', fill: flat(c[1] || 'Y') }); S.dots([[-9, 2], [0, 6], [9, 2], [-4, -4], [5, -4]].map(([u, v]) => [x + u * s, y + v * s]), { say: up(pre, 'Freckles in the throat') }); [[180, .92, .8, 'Middle of the lower lip'], [-122, .84, .7, 'Lower lip, left'], [122, .84, .7, 'Lower lip, right'], [-34, .86, .8, 'Upper lip, left'], [34, .86, .8, 'Upper lip, right']].forEach(([a, L, W, n]) => S.add(petal(x, y, a, R * L, R * W, { ...TIP[o.t || 'h'], ruf: .012, rf: 5 }), { say: up(pre, n), hint: 'Broad and rounded, with a soft edge.', fill: g })); });
  },
  pea(S, o, c) {
    plant(S, { h: 1, ...o }, (x, y, s, pre) => { const r = 78 * s, g = grad(S, c[0], x, y, r * 1.4); S.add(petal(x, y + r * .1, 180, r * .72, r * .5, { a: .5, b: .45 }), { say: up(pre, 'Pocket at the front'), hint: 'A small pouch, pointing down.', fill: flat(c[1] || c[0], 1) }); [-1, 1].forEach(d => S.add(petal(x, y, d * 140, r * .92, r * .6, { a: .6, b: .38, bend: -d * 28 }), { say: up(pre, d < 0 ? 'Left wing' : 'Right wing'), hint: 'Folded round the pocket.', fill: flat(c[1] || c[0]) })); S.add(petal(x, y + r * .25, 0, r * 1.25, r * 1.95, { a: .5, b: .34, notch: .12 }), { say: up(pre, 'Big sail at the back'), hint: 'Wide and round, with a dip at the top.', fill: g }); }, 40);
  },
  fan(S, o, c) { /* petals on one side only */
    o = { n: 5, ...o }; plant(S, o, (x, y, s, pre) => { S.add(ell(x, y - 6 * s, 11 * s), { say: up(pre, 'Centre'), hint: 'A small circle at the top.', fill: flat(c[1] || 'Y') }); S.ring(x, y - 6 * s, { angs: range(o.n).map(i => [(i % 2 ? 1 : -1) * Math.ceil(i / 2) * (164 / (o.n - 1)) + 180, 1]), r0: 6 * s, L: 98 * s, W: 210 / o.n * s * (o.w || 1), ...TIP[o.t || 'w'], fill: grad(S, c[0], x, y, 100 * s), one: s < .75 ? up(pre, `Fan of ${o.n} petals`) : undefined, hint: 'All the petals spread downwards, like an open hand.' }); }, 10);
  },
  cup(S, o, c) { /* bowls and goblets from the side */
    o = { w: 1, l: 1, t: 'r', ...o }; plant(S, o, (x, y, s, pre) => { const y0 = y + 78 * s, L = 150 * s * o.l, W = 74 * s * o.w, g = grad(S, c[0], x, y0, L), T = { r: { a: .45, b: .4 }, p: { a: .5, b: .75 }, w: { a: .45, b: .33, ruf: .02 } }[o.t] || { a: .45, b: .4 }; if (o.o) [-9, 0, 9].forEach((a, i) => { const p = polar(x, y0 - L * .6, a * 2, L * .34); S.ln([[x, y0 - L * .5], p], { z: -45, w: .8, say: i ? undefined : up(pre, 'Stamens inside') }); S.add(ell(...p, 5 * s), { z: -44, fill: flat(c[1] || 'Y') }); }); const Q = o.o ? [[-30, 1, 'Left front petal'], [30, 1, 'Right front petal'], [-62, .92, 'Left side petal'], [62, .92, 'Right side petal'], [0, 1.02, 'Back petal']] : [[0, .94, 'Front petal'], [-17, 1, 'Left petal'], [17, 1, 'Right petal'], [-8, 1.08, 'Back petal, left'], [9, 1.08, 'Back petal, right']]; Q.forEach(([a, l, n]) => S.add(petal(x, y0, a * (o.w > 1.1 ? 1.35 : 1), L * l, W * (o.o ? .95 : 1.1), { ...T, bend: -a * .5 }), { say: up(pre, n), hint: 'Start at the bottom, curve up, and come back down.', fill: g })); }, 84);
  },
  globe(S, o, c) { /* petals wrapped into a ball */
    plant(S, o, (x, y, s, pre) => { const g = grad(S, c[0], x, y - 20 * s, 120 * s); [[0, 92, 66], [-26, 96, 64], [26, 96, 64], [-52, 98, 66], [52, 98, 66], [-14, 118, 70], [15, 118, 70]].forEach(([a, L, W], i) => S.add(petal(x, y + 62 * s, a, L * s * 1.12, W * s, { a: .4, b: .36, bend: -a * 1.1 }), { say: s > .7 ? `Wrapped petal ${i + 1} of 7` : i ? undefined : up(pre, 'Seven wrapped petals'), hint: 'Every petal curls in towards the top, making a ball.', fill: g })); }, 66);
  },
  lily(S, o, c) {
    plant(S, o, (x, y, s, pre) => { const R = 104 * s; S.add(ell(x, y, 6 * s), { say: up(pre, 'Centre'), hint: 'A tiny circle.', fill: flat('E') }); range(6).forEach(i => { const P = axisLn(x, y, i * 60 + 26, R * .52, 16); S.ln(P, { z: 899, w: .8, say: i ? undefined : up(pre, 'Six stamens'), hint: 'Curved lines with a bead on the end of each.' }); S.add(ell(...P[6], 7 * s, 3.4 * s, i * 60 + 40), { z: 900, fill: flat(c[1] || 'T') }); }); const P = S.ring(x, y, { n: 6, alt: true, r0: 5 * s, L: R * .96, W: 46 * s * (o.w || 1), ...TIP.p, bend: 10, fill: grad(S, c[0], x, y, R), hint: PH.p, one: s < .75 ? up(pre, 'Six pointed petals') : undefined }); if (o.v) P.forEach((it, i) => S.ln(it.vein(.1, .85), { on: it, w: .8, say: i ? undefined : up(pre, 'Line down each petal') })); if (o.z) S.dots(range(18).map(i => polar(x, y, i * 20 + (i % 3) * 3, (30 + (i % 3) * 11) * s)), { say: up(pre, 'Spots'), hint: 'Sprinkle them near the middle.' }); });
  },
  turk(S, o, c) { /* nodding, petals curled right back */
    nodding(S, o, (x, y, s, pre) => { const R = 92 * s; [0, -16, 16, -30, 30].forEach((a, i) => { const P = axisLn(x, y + 6 * s, 180 + a, R * (1.02 - Math.abs(a) * .006), a * .8); S.ln(P, { z: 700, w: .9, say: i ? undefined : up(pre, 'Long stamens'), hint: 'They hang straight down.' }); S.add(ell(...P[6], 3.4 * s + 1, 8 * s, 90), { z: 701, fill: flat(c[1] || 'O') }); }); const P = S.ring(x, y, { angs: [[118, 1, -86], [-118, 1, 86], [90, 1.05, -72], [-90, 1.05, 72], [52, .95, -40], [-52, .95, 40]], r0: 3, L: R * 1.02, W: 42 * s, ...TIP.p, fill: grad(S, c[0], x, y, R * 1.1), one: s < .75 ? up(pre, 'Six petals curling up') : undefined, name: 'Curled petal', hint: 'It sweeps out, then curls back up over the flower.' }); P.slice(0, 4).forEach((it, i) => o.z !== 0 && S.dots([.24, .38, .52].map((t, j) => axisAt(x, y, [118, -118, 90, -90][i], R, [-86, 86, -72, 72][i], t, (j % 2 ? 5 : -5) * s)), { say: i ? undefined : up(pre, 'Spots on the petals'), z: it.z + .5 })); });
  },
  shoot(S, o, c) { /* swept-back petals and a beak */
    nodding(S, o, (x, y, s, pre) => { const R = 92 * s; S.add(petal(x, y - 2, 180, R * .72, R * .3, { a: .35, b: .85 }), { say: up(pre, 'Dark beak'), hint: 'A sharp point aiming at the ground.', fill: flat(c[1] || 'X') }); S.add(ell(x, y, R * .22, R * .1), { say: up(pre, 'Collar'), hint: 'A thin ring at the top of the beak.', fill: flat(c[2] || 'Y') }); S.ring(x, y, { angs: [[0, .96], [-26, 1, -8], [26, 1, 8], [-56, 1, 16], [56, 1, -16]], r0: 3, L: R, W: 36 * s, a: .6, b: .5, fill: grad(S, c[0], x, y, R), one: s < .75 ? up(pre, 'Petals swept back') : undefined, name: 'Swept-back petal', hint: 'It points up and back, as if the flower were falling fast.' }); });
  },
  colum(S, o, c) {
    nodding(S, o, (x, y, s, pre) => { const R = 90 * s, a2 = grad(S, c[1] || c[0], x, y, R); [0, -10, 10, -19, 19].forEach((a, i) => { const P = axisLn(x, y + R * .2, 180 + a, R * .62, 0); S.ln(P, { z: -36, w: .8, say: i ? undefined : up(pre, 'Stamens'), hint: 'A small brush hanging down.' }); S.add(ell(...P[6], 3 * s + 1), { z: -35, fill: flat('Y') }); }); [[180, 0], [150, 1], [210, 1]].forEach(([a], i) => S.add(petal(x + (i ? (i === 1 ? 10 : -10) : 0) * s, y - 8 * s, a, R * .62, R * .44, TIP.r), { say: i ? undefined : up(pre, 'Three cups'), hint: 'Short rounded petals, side by side.', fill: a2, z: -i })); S.ring(x, y - 6 * s, { angs: [[112, 1, -14], [-112, 1, 14], [72, .95, -8], [-72, .95, 8]], r0: 4, L: R * .98, W: R * .36, ...TIP.p, fill: grad(S, c[0], x, y, R), name: 'Wing', one: s < .75 ? up(pre, 'Four pointed wings') : undefined, hint: 'Pointed, spreading out sideways.' }); [[0, 0], [-20, -34], [20, 34], [-40, -40], [40, 40]].forEach(([a, b], i) => { const it = S.add(petal(x + a * .3 * s, y - 6 * s, a, R * (o.l || 1) * .92, R * .19, { a: .22, b: .3, bend: -b }), { say: i ? undefined : up(pre, 'Five spurs'), hint: 'Long thin horns behind the flower.', fill: flat(c[0], 2) }); }); });
  },
  breech(S, o, c) { /* a washing line of upside-down trousers or hearts */
    o = { n: 6, ...o }; const st = [[58, 170], [120, 78], [216, 74], [240, 250], [212, 474]], cv = spline(st, 24); range(o.n).forEach(i => { const p = cv[Math.round((.02 + i * .5 / (o.n - 1)) * (cv.length - 1))], x = p[0], y = p[1] + 26, r = 30 - i * .8; S.add(petal(x, y + r * 1.5, 180, r * .6, r * .5, { a: .5, b: .5 }), { say: `Flower ${i + 1} of ${o.n}: the tip`, hint: 'A small drop at the bottom.', fill: flat(c[1] || 'Y') }); S.add(loop(put(o.s ? [[0, .1], [-.35, -.15], [-.75, .1], [-.7, .7], [-.3, 1.4], [0, 1.75], [.3, 1.4], [.7, .7], [.75, .1], [.35, -.15]] : [[0, .3], [-.5, -.35], [-1.05, -.55], [-1.1, -.05], [-.75, .75], [-.35, 1.45], [0, 1.72], [.35, 1.45], [.75, .75], [1.1, -.05], [1.05, -.55], [.5, -.35]], x, y, r)), { say: o.s ? 'The heart' : 'The trousers', hint: o.s ? 'Two soft shoulders and a narrow bottom.' : 'Two legs in the air and a narrow waist.', fill: grad(S, c[0], x, y, r * 2) }); S.ln([p, [x, y + r * .2]], { z: -4000 }); }); S.stem(st, 4.8, { name: 'arching stem' }); S.st = spline([[236, 170], [240, 290], [212, 474]]);
  },
  orch(S, o, c) { o = { n: 7, r: 1, ...o }; F.spike(S, { f: 'o', m: o.n > 8 ? 3 : 2, w: .95, r: 1.05 * o.r, ...o }, c); },
  bigorch(S, o, c) { /* one or two large orchid flowers */
    plant(S, o, (x, y, s, pre) => { const R = 100 * s, g = grad(S, c[0], x, y, R); S.add(ell(x, y - 4 * s, 9 * s, 12 * s), { say: up(pre, 'Nose'), hint: 'A small oval in the middle.', fill: flat('Y') }); const lip = o.b ? S.add(loop(put([[0, 0], [-.34, .12], [-.46, .5], [-.3, .86], [0, .96], [.3, .86], [.46, .5], [.34, .12]], x, y, R)), { say: up(pre, 'Furry lip'), hint: 'A plump body like a bee.', fill: grad(S, c[1] || 'T', x, y + 40 * s, 70 * s) }) : S.add(petal(x, y, 180, R * .92, R * .72, TIP[o.t || 'w']), { say: up(pre, 'Big lip'), hint: 'Wide and hanging down.', fill: grad(S, c[1] || c[0], x, y, R) }); if (o.b) { S.add(loop(put([[-.2, .26], [0, .2], [.2, .26], [.16, .52], [0, .44], [-.16, .52]], x, y, R)), { on: lip, solid: true, say: up(pre, 'Shiny patch'), hint: 'A small shield on the back.', fill: flat(c[2] || 'Y') }); } else S.dots(range(9).map(i => [x + ((i % 3) - 1) * 13 * s, y + (28 + Math.floor(i / 3) * 14) * s]), { say: up(pre, 'Spots on the lip') }); S.ring(x, y - 2, { angs: [[0, 1], [-62, .95, 10], [62, .95, -10], [-118, .95, -10], [118, .95, 10]], r0: 5 * s, L: R * .92, W: R * (o.w || .4), ...TIP[o.p ? 'n' : 'p'], fill: g, hint: PH.p, one: s < .75 ? up(pre, 'Five petals behind') : undefined, name: 'Petal' }); });
  },
  slip(S, o, c) { /* lady's slipper */
    plant(S, o, (x, y, s, pre) => { const R = 100 * s, it = S.add(loop(put([[-.16, .0], [-.34, .2], [-.4, .52], [-.24, .86], [0, .95], [.24, .86], [.4, .52], [.34, .2], [.16, 0]], x, y, R)), { say: up(pre, 'The slipper'), hint: 'A round pouch, like a tiny shoe.', fill: grad(S, c[0], x, y + 40 * s, 80 * s) }); S.add(ell(x, y + 8 * s, 19 * s, 10 * s), { on: it, solid: true, say: up(pre, 'Opening of the slipper'), hint: 'An oval at the top.', fill: flat(c[2] || 'C') }); [-.2, 0, .2].forEach((u, i) => S.ln(spline([[x + u * R * .7, y + R * .28], [x + u * R * 1.1, y + R * .55], [x + u * R * .6, y + R * .84]]), { on: it, w: .8, say: i ? undefined : up(pre, 'Veins on the slipper') })); [-1, 1].forEach(d => S.add(petal(x, y, d * 104, R * 1.02, R * .2, { ...TIP.n, ruf: o.t ? .02 : 0, rf: 6, bend: d * 34 }), { say: up(pre, d < 0 ? 'Left ribbon' : 'Right ribbon'), hint: 'A long thin petal with a twist.', fill: flat(c[1] || 'N') })); S.add(petal(x, y + 4, 0, R * .92, R * .52, TIP.p), { say: up(pre, 'Hood at the top'), hint: PH.p, fill: grad(S, c[1] || 'N', x, y, R) }); });
  },
  iris(S, o, c) {
    plant(S, o, (x, y, s, pre) => { const R = 100 * s, g = grad(S, c[0], x, y, R * 1.1), lab = S.ring(x, y, { angs: [[180, 1], [106, 1.05, 34], [-106, 1.05, -34]], r0: 4, L: R, W: R * .62, a: .8, b: .36, fill: g, name: 'Falling petal', one: s < .75 ? up(pre, 'Three falling petals') : undefined, hint: 'Narrow at the middle, broad at the end, hanging down.' }); [180, 106, -106].forEach((a, i) => S.add(petal(x, y, a, R * .6, R * .2, { a: .5, b: .6, bend: [0, 20, -20][i] }), { on: lab[i], solid: true, say: i ? undefined : up(pre, 'A flash on each one'), hint: 'A slim tongue of colour.', fill: flat(c[1] || 'Y') })); [[-24, .92], [24, .92], [0, 1]].forEach(([a, l], i) => S.add(petal(x, y + 4, a, R * l, R * (o.w || .44), { a: .7, b: .42, bend: -a * .5 }), { say: s > .7 ? `Standing petal ${i + 1} of 3` : i ? undefined : up(pre, 'Three standing petals'), hint: 'These ones reach up.', fill: c[2] ? grad(S, c[2], x, y, R) : g })); }, 40);
  },
  trill(S, o, c) {
    const x = 200, y = 180; S.guide(x, y, 92); if (o.u) { [[0, 124, 40], [-13, 118, 36], [13, 118, 36]].forEach(([a, L, W], i) => S.add(petal(x, y + 40, a, L, W, TIP.p), { say: `Upright petal ${i + 1} of 3`, hint: 'It stands straight up from the leaves.', fill: grad(S, c[0], x, y + 30, 120) })); } else { S.add(ell(x, y, 8), { say: 'Centre', hint: 'A tiny circle.', fill: flat(c[1] || 'Y') }); range(6).forEach(i => S.add(petal(...polar(x, y, i * 60 + 30, 7), i * 60 + 30, 24, 8, {}), { say: i ? undefined : 'Six stamens', hint: 'Short stubby fingers.', fill: flat(c[1] || 'Y', 1) })); S.ring(x, y, { n: 3, r0: 6, L: 92, W: 66 * (o.w || 1), ...TIP[o.t || 'p'], fill: grad(S, c[0], x, y, 96), hint: PH[o.t || 'p'] }); S.ring(x, y, { n: 3, off: 60, r0: 6, L: 74, W: 24, ...TIP.p, fill: flat('E'), name: 'Green sepal', hint: 'Slim, in the gaps between the petals.' }); }
    const Y = o.u ? y + 46 : y + 30; [[-74, 150], [74, 150], [180, 128]].forEach(([a, L], i) => { const it = S.leafAt(x, Y, a, L, 100, { a: .5, b: .75, sv: 2, say: `Big leaf ${i + 1} of 3`, hint: 'Three broad leaves in a ring under the flower.' }); if (o.m) S.dots(range(6).map(j => axisAt(x, Y, a, L, 0, .25 + j * .1, (j % 2 ? 18 : -18))), { w: 5, z: it.z + .5 }); }); S.stem([[x, Y + 60], [204, 390], [199, 480]], 6);
  },
  arum(S, o, c) {
    const b = o.a || 0; S.add(petal(200, 262, 0, 104, 26, { a: .3, b: .25 }), { say: 'Club in the middle', hint: 'A smooth finger standing up.', fill: flat(c[1] || 'Y'), z: -5 }); const f = S.add(loop([[146, 196], [172, 222], [200, 230], [228, 222], [254, 196], [242, 262], [222, 312], [200, 326], [178, 312], [158, 262]]), { say: 'Front of the cup', hint: 'A deep curved cup, narrow at the bottom.', fill: grad(S, c[0], 200, 320, 160), z: 5 }); if (o.v) [-34, -17, 0, 17, 34].forEach((u, i) => S.ln(spline([[200 + u * 1.1, 226], [200 + u * .9, 270], [200 + u * .35, 316]]), { on: f, w: .9, say: i ? undefined : 'Stripes', hint: 'They all run down to the stalk.' }));
    if (b) S.add(loop([[146, 198], [140, 128], [176, 74], [236, 66], [292, 92], [326, 140], [292, 132], [262, 140], [252, 200], [226, 222], [174, 222]]), { say: 'Hood over the top', hint: 'It bends forward to keep the rain out.', fill: grad(S, c[2] || c[0], 210, 170, 150), z: b > 1 ? -4 : -20 }); else S.add(petal(200, 300, 0, 262, 128, { a: .55, b: .85, bend: 10 }), { say: 'Tall sheet behind', hint: 'Up to a point and back, like a hood that has fallen open.', fill: grad(S, c[2] || c[0], 200, 280, 240), z: -20 }); S.stem([[200, 318], [205, 400], [199, 478]], 8);
  },
  pitch(S, o, c) {
    [[200, 0, 1], [112, -10, .82], [292, 11, .86]].forEach(([x, a, k], i) => { const y0 = 470, L = 300 * k, T = (t, v) => axisAt(x * .5 + 100, y0, a, L, a * .6, t, v * k), w = t => 9 + 27 * t ** (o.f ? .6 : 1.6); const rim = T(1, 0); S.add(ell(rim[0], rim[1], 37 * k, 12 * k, a * 1.4), { say: `Pitcher ${i + 1} of 3: the open mouth`, hint: 'A flat oval.', fill: flat(c[1] || 'N') }); const it = S.add([...range(13).map(j => T(j / 12, -w(j / 12))), ...range(13).map(j => T(1 - j / 12, w(1 - j / 12)))], { say: 'The long tube', hint: 'Wide at the top, thin at the ground.', fill: grad(S, c[0], x, y0 - L * .3, L * .8) }); it.pts = shutP(it.pts); [-.5, 0, .5].forEach((v, j) => S.ln(range(9).map(q => T(.35 + q * .07, v * w(.35 + q * .07))), { on: it, w: .8, say: j ? undefined : 'Veins on the tube' })); S.add(petal(...T(.99, 0), a * 1.6, 92 * k, 84 * k, { ...TIP.w }), { say: 'The lid', hint: 'A wavy flap behind the mouth.', fill: flat(c[2] || c[0], 1) }); });
  },
  sundew(S, o, c) {
    const st = [[214, 60], [196, 100], [204, 260], [200, 440]]; [[214, 60], [198, 84], [212, 108], [192, 128]].forEach(([x, y], i) => little(S, 5, x + (i % 2 ? -12 : 12), y, 15, 0, c[0], i, { say: `Small flower ${i + 1} of 4` })); S.stem(st, 4); [[0, 78], [-42, 112], [42, 112], [-78, 118], [78, 118], [-112, 92], [112, 92]].forEach(([a, L], i) => { const e = polar(200, 430, a, L), r = 21; S.add(ell(e[0], e[1], r, r * (o.l || 1), a), { say: `Sticky leaf ${i + 1} of 7`, hint: 'A round paddle on a thin handle.', fill: flat(c[1] || 'R', i) }); range(9).forEach(j => { const p = polar(e[0], e[1], a + j * 40, r + 1), q = polar(e[0], e[1], a + j * 40, r + 12); S.ln([p, q], { w: .8, z: -4000 }); S.add(ell(...q, 2.6), { fill: flat('Q', 1), z: -3999 }); }); S.ln([e, [200, 432]], { z: -5000, w: 1.6 }); });
  },
  cotton(S, o, c) { nodding(S, { h: 3, ...o }, (x, y, s, pre) => { S.add(fringe(x, y + 34 * s, 40 * s, 66 * s, 17, { rnd: S.r, k: 1.15, flat: .04 }), { say: up(pre, 'Fluffy tuft'), hint: 'A soft zigzag, like a dandelion that has slipped.', fill: grad(S, c[0], x, y, 110 * s) }); [-30, -10, 10, 30].forEach((a, i) => S.ln(axisLn(x, y + 4 * s, 180 + a, 60 * s, 0), { w: .8, z: 5, say: i ? undefined : up(pre, 'Hairs') })); S.add(petal(x, y - 16 * s, 180, 34 * s, 22 * s, TIP.p), { z: 6, say: up(pre, 'Brown cap'), hint: 'A small scale at the top.', fill: flat(c[1] || 'T') }); }); },
  plume(S, o, c) { /* feathery sprays */
    o = { n: 9, f: 'd', d: 1, ...o }; const st = [[200, 46], [204, 260], [198, 474]]; S.st = spline(st); const B = [[0, 0, 0]]; range(o.n).forEach(i => B.push([.05 + i * .42 / o.n, i % 2 ? 1 : -1, 1])); B.forEach(([t, d, side], i) => { const [x, y] = S.at(t || .01), L = side ? 52 + 74 * (i / o.n) * (o.w || 1) : 0, P = side ? axisLn(x, y, d * 48, L, d * 62 * o.d) : range(7).map(j => [200, 44 + j * 12]), n = side ? 6 : 4; range(n).forEach(j => { const p = P[Math.min(6, j + (side ? 1 : 0))]; if (!p) return; little(S, o.f, p[0], p[1] - (side ? 4 : 0), (o.r || 1) * (o.f === 'd' ? 12.5 : 11.5), 0, c[0], i + j, { say: j ? undefined : side ? `Spray ${i} of ${o.n}` : 'Tip of the plume', hint: 'A row of tiny flowers sitting along the top of a branch.', k2: c[1] }); }); if (side) S.ln(P, { z: -4000 }); }); S.stem(st, 5.4);
  },
  paint(S, o, c) { /* brushes of coloured bracts */
    o = { n: 6, t: 't', ...o }; range(o.n).forEach(i => { const q = i / (o.n - 1), y = 262 - q * 150, w = lerp(1, .55, q), A = i % 2 ? [-16, 16, -46, 46] : [0, -32, 32, -60, 60]; A.forEach((a, j) => S.add(petal(200 + a * .3 * w, y + Math.abs(a) * .1, a * .82, 92 * w, 36 * w, { ...TIP[o.t], teeth: o.t === 't' ? 3 : 0, td: .2, bend: -a * .3 }), { say: j ? undefined : `Coloured bracts, row ${i + 1} of ${o.n}`, hint: i ? 'Tuck this row behind the one below.' : 'Start at the bottom. They are leaves, dressed up as petals.', fill: j % 2 ? flat(c[0], 1) : grad(S, c[0], 200, 150, 190) })); }); if (c[1]) [-26, 24, -10, 12].forEach((a, i) => S.add(petal(200 + a * .4, 150 - i * 6, a, 100, 11, TIP.n), { z: -500, say: i ? undefined : 'Thin tubes peeking out', hint: 'Slim beaks between the bracts.', fill: flat(c[1]) })); S.stem([[200, 268], [205, 370], [198, 476]], 6);
  },
  mat(S, o, c) { /* a low cushion covered in flowers */
    o = { n: 13, f: 5, r: 1, ...o }; const P = dotsIn(0, 0, 1, o.n).map(([u, v]) => [200 + u * 142, 262 - Math.sqrt(Math.max(0, 1 - u * u * .8)) * 62 + v * 72]); P.sort((a, b) => b[1] - a[1]).forEach(([x, y], i) => { const r = 25 * o.r; const it = S.add(flo(x, y, r, o.f, { d: o.f > 8 ? .5 : .42, p: o.t ? 1 : .55, notch: o.h ? .16 : 0, rot: i * 23 }), { say: `Flower ${i + 1} of ${o.n}`, hint: 'One line round all the petals.', fill: grad(S, c[0], x, y, r) }); S.add(ell(x, y, r * .24), { z: it.z + .5, fill: flat(c[1] || 'Y') }); }); const m = S.add([...scallop(200, 330, 168, 24, 9, { k: .82 }).filter(p => p[1] < 334), [370, 334], [30, 334]], { say: 'Cushion of tiny leaves', hint: 'A low bumpy mound behind the flowers.', fill: GREEN }); range(15).forEach(i => { const x = 62 + i * 20, y = 322 - (i % 3) * 14; S.ln([[x - 6, y - 7], [x, y], [x + 6, y - 7]], { on: m, w: .8, say: i ? undefined : 'Little leaves', hint: 'Small V shapes all over the mound.' }); }); S.ln(spline([[14, 340], [90, 334], [200, 340], [310, 334], [388, 340]]), { say: 'The ground', hint: 'One long, bumpy line.' }); if (o.k) [[86, 372, 46], [196, 384, 58], [306, 370, 44]].forEach(([x, y, r], i) => S.add(loop([[x - r, y + 8], [x - r * .7, y - 20], [x, y - 30], [x + r * .75, y - 20], [x + r, y + 10], [x, y + 22]]), { say: i ? undefined : 'Rocks underneath', hint: 'Lumpy ovals.', fill: '#b9bcc4' }));
  },
  twig(S, o, c) { /* flowers along a woody branch */
    o = { n: 5, h: 6, t: 'r', ...o }; const st = [[330, 52], [262, 150], [170, 250], [92, 440]]; S.st = spline(st); const T = range(o.h).map(i => .08 + i * .62 / o.h); T.forEach((t, i) => { const [x, y] = S.at(t), d = i % 2 ? 1 : -1, s = .34 * (o.r || 1), X = x + d * 26, Y = y + d * 12; if (o.f) { const a = o.f === 'b' || o.f === 'j'; if (a) little(S, o.f, X, Y, 24 * (o.r || 1), 0, c[0], i, { say: `Flower ${i + 1} of ${o.h}`, k2: c[1] }); else little(S, o.f, X, Y, 26 * (o.r || 1), d, c[0], i, { say: `Flower ${i + 1} of ${o.h}`, k2: c[1] }); } else { const pre = `Flower ${i + 1} of ${o.h}: `; middle(S, X, Y, s, { ...o, c: o.c || 's' }, c, pre); petals(S, X, Y, s, o, grad(S, c[0], X, Y, 34), pre, { r0: 3 }); } }); S.stem(st, 6, { name: 'branch', fill: '#a5846a' }); T.forEach((t, i) => i < 5 && S.leaf(t + .07, i % 2 ? -1 : 1, 62, o.y === 'n' ? 10 : 30, { ser: o.y === 't' ? 5 : 0, d: 62 })); if (o.y === 's') [.2, .5, .78].forEach((t, i) => { const [x, y, a] = S.at(t); S.ln([[x, y], polar(x, y, a + (i % 2 ? 80 : -80), 34)], { say: i ? undefined : 'Thorns', hint: 'Short straight spikes.' }); });
  },
  pom(S, o, c) { /* fluffy balls on a sprig */
    o = { n: 11, ...o }; const st = [[318, 60], [250, 160], [180, 270], [120, 458]]; S.st = spline(st); range(o.n).forEach(i => { const [x, y] = S.at(.03 + i * .6 / o.n), d = i % 2 ? 1 : -1, r = 22 * (o.r || 1), X = x + d * 32, Y = y + d * 14; S.add(fringe(X, Y, r * .82, r * 1.12, 15, { flat: .06, rnd: S.r }), { say: `Fluffy ball ${i + 1} of ${o.n}`, hint: 'A small circle with a fuzzy edge.', fill: grad(S, c[0], X, Y, r * 1.1) }); S.dots([[X - 5, Y - 3], [X + 5, Y], [X - 1, Y + 6]], { w: 1.4 }); S.ln([[x, y], [X, Y]], { z: -4000 }); }); S.stem(st, 5.5, { name: 'twig', fill: '#a5846a' }); [.12, .3, .48, .66].forEach((t, i) => S.leaf(t, i % 2 ? 1 : -1, 100, o.y || 18, { d: 56 }));
  },
  brush(S, o, c) { /* a cylinder of bristles */
    o = { l: 1, ...o }; const y1 = 60, y2 = y1 + 210 * o.l, w = 46 * (o.w || 1); const it = S.add([...ell(200, y1 + w * .8, w * .8, w * .8, 0, -90, 180), ...ell(200, y2 - w * .5, w * .8, w * .5, 0, 90, 180), [200 - w * .8, y1 + w * .8]], { say: 'Tall candle', hint: 'A rounded column.', fill: grad(S, c[0], 200, (y1 + y2) / 2, 130 * o.l) }); range(8).forEach(i => S.ln(range(13).map(j => [200 + (j / 6 - 1) * w * .8, y1 + 32 + i * (y2 - y1 - 50) / 7 + Math.abs(Math.sin(j * Math.PI / 3)) * -9]), { on: it, w: .8, say: i ? undefined : 'Rows of loops', hint: 'Rows of little arches, one above another.' })); [-1, 1].forEach(d => range(15).forEach(i => { const y = y1 + 26 + i * (y2 - y1 - 34) / 14; S.ln(spline([[200 + d * w * .8, y], [200 + d * (w + 11), y - 4], [200 + d * (w + 22), y - (o.d ? -8 : 13)]]), { say: i ? undefined : d < 0 ? 'Bristles on the left' : 'Bristles on the right', hint: 'Short curved hairs, all the same length.', w: 1.1 }); })); S.stem([[200, y2 - 6], [205, 380], [198, 476]], 8, { fill: '#a5846a' }); if (o.b !== 0) [[-66, 128], [66, 128], [-96, 116], [96, 116], [-34, 90], [34, 90]].forEach(([a, L], i) => S.leafAt(201, y2 + 14, a, L, 24, { ser: 8, sd: .2, a: .6, b: .4, say: `Saw leaf ${i + 1} of 6` }));
  },
  paw(S, o, c) {
    [[-74, 30], [-38, 4], [0, -8], [38, 4], [74, 30]].forEach(([u, v], i) => { const x = 200 + u, y = 170 + v, a = u * .55; S.ring(...axisAt(x, y, a, 92, 0, 1), { angs: [[a - 60, 1], [a - 28, 1], [a, 1], [a + 28, 1], [a + 60, 1]], r0: 0, L: 26, W: 13, ...TIP.p, fill: flat(c[1] || 'E'), one: `Paw ${i + 1} of 5: claws`, hint: 'Small points spread like toes.' }); S.add(petal(x, y, a, 100, 32, { a: .3, b: .22 }), { say: 'The furry finger', hint: 'A long tube with a flat end.', fill: grad(S, c[0], x, y, 110) }); }); [-74, -38, 38, 74].forEach((u, i) => S.ln(spline([[200 + u, 170 + (Math.abs(u) > 50 ? 30 : 4)], [200 + u * .5, 214], [200, 236]]), { z: -4000, w: 1.6, say: i ? undefined : 'Short stalks', hint: 'They all meet at the top of the stem.' })); S.stem([[200, 164], [206, 320], [198, 476]], 6, { fill: c[2] ? flat(c[2]) : STEM });
  },
  spid(S, o, c) { /* curling threads */
    o = { n: 11, ...o }; range(o.n).forEach(i => { const q = i / (o.n - 1) * 2 - 1, x = 200 + q * 62, y = 160 + q * q * 20, P = [[x, y], [x + q * 40, y - 66], [x + q * 86, y - 60 + q * q * 20], [x + q * 92, y - 28]]; const e = P[3]; S.add(ell(x, y, 13, 10, q * 40), { say: `Thread ${i + 1} of ${o.n}: the bulb`, hint: 'A small bead.', fill: flat(c[0], i) }); S.ln(spline(q ? P : [[x, y], [x - 8, y - 60], [x + 8, y - 84]]), { z: -100 - i, w: 1.3, say: 'The curling thread', hint: 'Up, over and round, like a hook.' }); S.add(ell(...(q ? e : [x + 8, y - 84]), 5), { fill: flat(c[1] || 'Y') }); }); S.stem([[200, 172], [205, 330], [198, 476]], 6, { fill: '#a5846a' });
  },
  dpea(S, o, c) { /* Sturt's desert pea */
    [[126, 190, -14], [206, 208, 0], [284, 188, 14]].forEach(([x, y, a], i) => { S.add(ell(x, y, 21, 17), { say: `Flower ${i + 1} of 3: shiny eye`, hint: 'A big glossy button.', fill: flat(c[1] || 'X', 2) }); S.add(petal(x, y - 6, 180 + a, 112, 48, TIP.p), { say: 'Long beak below', hint: PH.p, fill: grad(S, c[0], x, y, 120) }); S.add(petal(x, y + 8, a, 100, 54, TIP.p), { say: 'Flag above', hint: PH.p, fill: grad(S, c[0], x, y, 120) }); S.ln(spline([[x, y - 20], [lerp(x, 204, .5), 66], [204, 60]]), { z: -4000 }); }); S.stem([[204, 60], [226, 260], [204, 476]], 7);
  },
  cact(S, o, c) {
    const f = (x, y, s, pre) => { [[0, 1], [-20, 1], [20, 1], [-42, .95], [42, .95], [-10, 1.08], [11, 1.08], [-62, .85], [62, .85]].forEach(([a, l], i) => S.add(petal(x, y, a, 88 * s * l, 34 * s, TIP[o.t || 'p']), { say: i ? undefined : up(pre, 'Silky petals'), hint: 'A fan of pointed petals, front ones first.', fill: i % 2 ? flat(c[0], 1) : grad(S, c[0], x, y, 95 * s) })); };
    const sp = (P, on) => P.forEach(([x, y], i) => [-40, 0, 40].forEach((a, j) => S.ln([[x, y], polar(x, y, a, 13)], { z: 600, w: .8, say: i || j ? undefined : 'Spines', hint: 'Three short pricks from every spot.' })));
    if (o.b === 'p') { f(168, 172, 1, 'Flower 1 of 2: '); f(282, 236, .72, 'Flower 2 of 2: '); S.add(ell(178, 288, 82, 116, -8), { say: 'Big flat pad', hint: 'An oval like a table tennis bat.', fill: '#7fb07a' }); S.add(ell(278, 318, 58, 84, 22), { say: 'Second pad', hint: 'Tucked behind the first.', fill: '#93c08a' }); S.add(ell(196, 432, 74, 56, 8), { say: 'Pad at the bottom', hint: 'It holds the others up.', fill: '#74a470' }); sp([[150, 230], [196, 222], [134, 282], [180, 280], [220, 272], [152, 336], [200, 334], [290, 290], [300, 330], [190, 436], [232, 424]]); }
    else if (o.b === 'c') { f(200, 142, .86, 'Flower 1 of 3: '); f(134, 172, .6, 'Flower 2 of 3: '); f(268, 172, .6, 'Flower 3 of 3: '); const B = S.add([...ell(200, 210, 84, 84, 0, -90, 180), [280, 440], [120, 440], [116, 210]], { say: 'Stout column', hint: 'A rounded top and straight sides.', fill: '#7fb07a' }); [-52, -26, 0, 26, 52].forEach((u, i) => S.ln(spline([[200 + u * .3, 128], [200 + u, 220], [200 + u, 438]]), { on: B, w: .9, say: i ? undefined : 'Ribs', hint: 'Long lines from top to bottom.' })); sp([[148, 230], [174, 270], [200, 220], [226, 270], [252, 230], [148, 320], [200, 330], [252, 320], [174, 380], [226, 380]]); }
    else { f(200, 160, .8, 'Flower 1 of 3: '); f(142, 180, .6, 'Flower 2 of 3: '); f(260, 180, .6, 'Flower 3 of 3: '); const B = S.add(ell(200, 306, 140, 132), { say: 'Round barrel', hint: 'A big ball, a bit flat on top.', fill: '#7fb07a' }); [-100, -64, -30, 0, 30, 64, 100].forEach((u, i) => S.ln(spline([[200 + u * .2, 178], [200 + u, 300], [200 + u * .5, 436]]), { on: B, w: .9, say: i ? undefined : 'Ribs', hint: 'Curves from the top to the bottom, like a pumpkin.' })); sp([[100, 280], [136, 240], [136, 330], [170, 280], [170, 370], [200, 230], [200, 330], [230, 280], [230, 370], [264, 240], [264, 330], [300, 280]]); }
    S.ln(spline([[40, o.b ? 446 : 440], [130, 442], [270, 448], [360, 442]]), { z: -9000, say: 'The ground', hint: 'One long line of sand.' });
  },
};
const shutP = P => [...P, P[0]];
const num = v => v === '' ? 1 : isNaN(v) ? v : +v;
const WILD = (group, rows) => rows.trim().split('\n').forEach(row => {
  const [name, latin, shape, col, leaf, tip] = row.split('|'), [form, ...a] = shape.split(' '), o = Object.fromEntries(a.map(t => [t[0], num(t.slice(1))])), c = col.split('/'), [, lf, k] = /^([a-z]+)([\d.]*)$/.exec(leaf);
  FLOWERS.push({ id: 'wf-' + name.toLowerCase().normalize('NFD').replace(/[^a-z0-9 -]/g, '').replace(/ +/g, '-'), name, latin, group: 'Wildflowers: ' + group, tip, draw(S) { F[form](S, o, c); if (S.st) LEAF[lf](S, +k || 1); } });
});
WILD('meadows', `
Oxeye daisy|Leucanthemum vulgare|ray n20 r24|W/Y|lobe|A big flat yellow eye with a neat ring of white.
Bloody cranesbill|Geranium sanguineum|open n5 th w1.1 v h2|M/I|palm|Each petal has a tiny dip in the end.
Field scabious|Knautia arvensis|ball n26 f4 p|A/I|lobe|The outside flowers are bigger and looser.
Devil's-bit scabious|Succisa pratensis|ball n24 f4 p h3|V/U|lance|Neat round buttons, almost perfect balls.
Common knapweed|Centaurea nigra|thist h2|M/T|lance|A dark scaly base with a tufty top.
Greater knapweed|Centaurea scabiosa|thist l|M/E|lobe|Ragged arms spread out around the tuft.
Bird's-foot trefoil|Lotus corniculatus|pea h5|Y/O|tri|Small slippers, yellow with a hint of orange.
Meadow vetchling|Lathyrus pratensis|spike fp n6 m2 u z.7 r1.2|Y|tend|It climbs up the grass by its tendrils.
Tufted vetch|Vicia cracca|spike fp n10 m2 r.95|V|tend|A one-sided comb of little purple peas.
Common vetch|Vicia sativa|pea h2|M/P|tend|Only one or two flowers sit together.
Kidney vetch|Anthyllis vulneraria|ball n20 f0 h2 b|Y/O|pin|Fuzzy heads, like small yellow paws.
Cowslip|Primula veris|bell n7 jc l.95 w.8 f.35|Y/O|base|All the bells nod to one side.
Yellow rattle|Rhinanthus minor|spike fl n5 m2 w.8 b|Y/V|opl|Beaky little flowers with leafy frills.
Selfheal|Prunella vulgaris|spike fl n5 m3 z.55 w1.1 b|U/A|opp|A short, chunky spike like a pine cone.
Lady's bedstraw|Galium verum|plume n10 f4 d.6|Y|whorl|Froth of tiny crosses with needle-thin leaves.
Meadow saxifrage|Saxifraga granulata|open n5 h4 v|W/Y|round|Five clean white petals on a wiry stem.
Harebell|Campanula rotundifolia|bell n3 w1.1 f.3|S|grass|Thin as a thread, with paper-light bells.
Clustered bellflower|Campanula glomerata|trum h5 s w1.2 l.8|V|tooth|The bells all look up in one tight bunch.
Goat's-beard|Tragopogon pratensis|ray n16 r8 ts l|Y/O|grass|Long green points stick out past the petals.
Cat's-ear|Hypochaeris radicata|ray n20 r0 l2 ts h2|Y|saw|Like a dandelion on a branching stem.
Rough hawkbit|Leontodon hispidus|ray n24 r0 l2 ts|G|saw|Squared petal ends, one flower to a stem.
Fox-and-cubs|Pilosella aurantiaca|ray n12 r12 l2 ts h5|O/G|base|Flowers huddle together, with buds as the cubs.
Mouse-ear hawkweed|Pilosella officinarum|ray n18 r0 l2 ts|L|base|A pale lemon flower on a bare stalk.
Common ragwort|Jacobaea vulgaris|ray n13 r26 h7|Y/G|lobe|A flat top made of many small daisies.
Tansy|Tanacetum vulgare|button h7|Y|fern|No petals at all, just flat gold buttons.
Salad burnet|Poterium sanguisorba|ball n22 f1 r.7 p h3|E/R|pin|A green ball with red tassels.
Dropwort|Filipendula vulgaris|umbel n11 f6 d.9|W/Y|fern|Creamy stars that open from pink buds.
Common mallow|Malva sylvestris|open n5 th w.85 v h3|M/I|palm|Dark stripes run down each narrow petal.
Musk mallow|Malva moschata|open n5 th w1.2 h2|I/W|palm|Wide pale petals and feathery upper leaves.
Common toadflax|Linaria vulgaris|spike fl n7 m3 r1.1|L/O|needle|Lemon with an orange pout on the lip.
Viper's bugloss|Echium vulgare|tiers n5 fl b0|B/P|lance|Long stamens poke out like tiny tongues.
Common St John's wort|Hypericum perforatum|open n5 cs h5|Y/O|opp|A burst of stamens fills the middle.
Agrimony|Agrimonia eupatoria|spike f5 n11 m2 w.7 r.8|Y|pin|A tall, thin church steeple of small stars.
Dark mullein|Verbascum nigrum|spike f5 n11 m3 r.9|Y/U|oval|Each yellow flower has a purple furry heart.
Great mullein|Verbascum thapsus|spike f5 n12 m3 w1.2 r1|Y/O|oval1.3|A giant candle with leaves like flannel.
Wild parsnip|Pastinaca sativa|umbel n12 fb d.2|Y|pin|A flat yellow plate on spokes.
Hogweed|Heracleum sphondylium|umbel n13 fc d.4|W|lobe1.3|Big, sturdy and flat on top.
Field bindweed|Convolvulus arvensis|fun h3|I/Y/W|arrow|Pink and white, like a stick of rock.
Scarlet pimpernel|Lysimachia arvensis|open n5 r7 h3|Q/U|opp|It closes when rain is on the way.
Common fumitory|Fumaria officinalis|spike ft n6 m3 z.7|P/N|fern|Pink fingers dipped in dark wine.
Corncockle|Agrostemma githago|open n5 th l w1.1|M/W|opl|Long green points stick out between the petals.
Corn marigold|Glebionis segetum|ray n14 r26 tt|Y/G|lobe|All gold, with broad notched petals.
Long-headed poppy|Papaver dubium|open n4 w1.25 tw cs|Q/X|pin|Four crumpled petals, paler than a field poppy.
Germander speedwell|Veronica chamaedrys|open n4 v h3 r7|B/W|tooth|Bright blue with a tiny white eye.
Meadow clary|Salvia pratensis|tiers n5 fl m4 b0|V|base|Curved hoods in neat rings up the stem.
Wild marjoram|Origanum vulgare|ball n26 f4 k.75 h3|P/N|opp.8|Soft domes with dark purple collars.
Bee orchid|Ophrys apifera|bigorch b h2|P/T/Y|strap|The lip looks just like a resting bee.
Pyramidal orchid|Anacamptis pyramidalis|orch n6 z.5 m3 w1.2|M/P|strap|A tidy pink pyramid.
Sainfoin|Onobrychis viciifolia|spike fp n8 m3|P/M|pin|Candy pink with fine red stripes.
Bladder campion|Silene vulgaris|open n5 tc w.8 cs h3|W/P|opp|Each flower sits on a puffed-up balloon.
`);
WILD('woodland', `
Wood anemone|Anemone nemorosa|open n6 cs|W/Y|palm|Six petals over a ruff of cut leaves.
Lesser celandine|Ficaria verna|open n9 tn cs|Y/G|heart|Glossy, narrow petals like a gold star.
Wood sorrel|Oxalis acetosella|open n5 v h2|W/Y|tri|Fine lilac veins, and leaves like a clover.
Ramsons|Allium ursinum|ball n16 f6 r1.05 k.85|W/E|strap|White stars, and a strong smell of garlic.
Red campion|Silene dioica|open n5 tc h3|P/W|opp|Five petals, each split down the middle.
Greater stitchwort|Rabelera holostea|open n5 tc w.95 cs h3|W/Y|opl|Petals split halfway, on a brittle stem.
Yellow archangel|Lamium galeobdolon|tiers n4 fl m4 t|Y/O|none|Hooded flowers in rings above paired leaves.
Bugle|Ajuga reptans|tiers n5 fl m4|V/W|base|A leafy little tower.
Sweet woodruff|Galium odoratum|umbel n7 f4 d.7|W|whorl|Leaves in rings like the spokes of a wheel.
Herb Paris|Paris quadrifolia|open n4 tn cs w.5 l|E/Y/X|whorl1.3|A dark berry sits in the centre of the cross.
Solomon's seal|Polygonatum multiflorum|bell n6 l.8 w.6 f.1 c|C/E|oval|Bells dangle in a row under an arching stem.
Lords-and-ladies|Arum maculatum|arum|E/U/L|arrow|A purple finger inside a pale green hood.
Early purple orchid|Orchis mascula|orch n8 m3|M/P|strap|Rich purple, with spotted leaves.
Common twayblade|Neottia ovata|orch n10 m2 r.9|E/L|opp1.4|Little green men with two big leaves below.
Bird's-nest orchid|Neottia nidus-avis|orch n9 m3|T/G|scale|The whole plant is honey brown, with no green.
White helleborine|Cephalanthera damasonium|bell n4 js l1.1 w.9 f.05|W/Y|lance|Egg-shaped flowers that hardly open.
Broad-leaved helleborine|Epipactis helleborine|orch n8 m2 r1.05|E/N|oval|Greenish flowers with a wine-coloured cup.
Lady's slipper|Cypripedium calceolus|slip|Y/N|oval|A yellow shoe with chocolate ribbons.
Herb Robert|Geranium robertianum|open n5 h4 v|P/W|palm|Small pink flowers and red stalks.
Wood cranesbill|Geranium sylvaticum|open n5 h3 v cs|U/W|palm|Purple bowls with a pale heart.
Wood avens|Geum urbanum|open n5 l cs h3|Y/O|tri|Green points show between the yellow petals.
Barren strawberry|Potentilla sterilis|open n5 th w.8 h3|W/Y|tri|Gaps between the petals let the green show.
Dog violet|Viola riviniana|viol h2|A/Y|heart|Five petals, with a stubby spur behind.
Early dog violet|Viola reichenbachiana|viol h3|V/W|heart|Narrow petals and a dark spur.
Nettle-leaved bellflower|Campanula trachelium|bell n8 js l1.1 w1.1 s|V|tooth|Big hairy bells up a stiff stem.
Giant bellflower|Campanula latifolia|bell n7 js l1.4 w1.05 s|A|tooth1.2|Long bells that point slightly upwards.
Cow parsley|Anthriscus sylvestris|umbel n11 f5 d.4|W|fern|White lace on thin spokes.
Sanicle|Sanicula europaea|umbel n6 fb d.8|I|palm|A few tiny pom-poms on forking stems.
Moschatel|Adoxa moschatellina|ball n8 f5 r.6|E/Y|tri|Four faces like a town hall clock, one on top.
Green hellebore|Helleborus viridis|open n5 w1.25 cs h2|E/L|finger|Green petals that are easy to miss.
Stinking hellebore|Helleborus foetidus|bell n7 jc l.7 w1.3 f.05|E/N|finger|Green cups with a thin purple rim.
Toothwort|Lathraea squamaria|spike fl n8 m2 r1.3 z.9|I/M|scale|Ghostly pale, with no green anywhere.
Winter aconite|Eranthis hyemalis|open n6 w1.2 cs|Y/G|palm|A gold bowl on a green ruff.
Hepatica|Hepatica nobilis|open n7 cs h2|B/W|tri|Blue stars with white dots in the middle.
Spring vetchling|Lathyrus vernus|spike fp n5 m2 z.6 r1.4|M/B|pin|The flowers turn from pink to blue.
Common cow-wheat|Melampyrum pratense|spike fl n5 m2 r1.2 b|L/O|opl|Flowers in pairs, all facing one way.
Betony|Betonica officinalis|spike fl n7 m3 z.75|M|opp|Dense at the top, with one ring lower down.
Hedge woundwort|Stachys sylvatica|tiers n5 fl m4 t|N/W|heart|Dark red with white squiggles on the lip.
Honeysuckle|Lonicera periclymenum|trum h3 l.9 s|C/Q|opp|Long trumpets that fan out like a hand.
Sweet briar|Rosa rubiginosa|twig n5 th w1.15 h4 r1.3 yt|I/Y|none|Pink hearts, and leaves that smell of apples.
Field rose|Rosa arvensis|twig n5 th w1.15 h4 r1.25 yt|W/Y|none|Always white, with stamens in a column.
Bramble|Rubus fruticosus|twig n5 cs h5 ys|I/E|none|Crinkled petals and hooked thorns.
Blackthorn|Prunus spinosa|twig n5 h9 r.8 ys|W/O|none|The flowers come before the leaves.
Hawthorn|Crataegus monogyna|twig n5 w1.2 h10 r.75 yt|W/P|none|Clouds of round petals with pink dots inside.
Guelder rose|Viburnum opulus|umbel n9 f5 d.2|W|lobe|Big flowers outside, tiny ones inside.
Traveller's joy|Clematis vitalba|open n4 tn w.6 cs h4|C/L|opp|Greenish stars that turn to fluff.
Martagon lily|Lilium martagon|turk h4|M/O|whorl|Petals curl right back like a turban.
Dusky cranesbill|Geranium phaeum|open n5 w1.15 cs h2|N/C|palm|Deep maroon, almost black.
Oxlip|Primula elatior|bell n6 jc l.9 w1.1 f.45|L/O|base|Paler and wider open than a cowslip.
Tutsan|Hypericum androsaemum|open n5 cb h2|Y/G|opp|A brush of stamens as long as the petals.
`);
WILD('mountains', `
Spring gentian|Gentiana verna|open n5 re ce w1.1|B/W/S|base|The bluest blue, with a white eye.
Trumpet gentian|Gentiana acaulis|trum l1.05 w1.2 s|B/V|base|A huge trumpet sitting almost on the ground.
Great yellow gentian|Gentiana lutea|tiers n5 f5 m6 b40|Y|base|Rings of yellow stars on a tall stem.
Willow gentian|Gentiana asclepiadea|trum h5 s l.9 w.75|B/V|opl|Slim trumpets in pairs along an arching stem.
Alpine aster|Aster alpinus|ray n22 r26 tn|A/Y|base|One big daisy on a short stalk.
Alpine snowbell|Soldanella alpina|bell n2 sf w1.35 l.8|A/M|round|Fringed bells that push up through snow.
Moss campion|Silene acaulis|mat n16 r.8 k|P/W|none|A tight cushion dotted with pink.
Purple saxifrage|Saxifraga oppositifolia|mat n12 r1.05 k|M/O|none|One of the first flowers after the snow.
Mountain avens|Dryas octopetala|open n8 cs w1.05|W/Y|lobe.8|Eight petals, which is what its name means.
Glacier crowfoot|Ranunculus glacialis|open n5 w1.2 cs h2|W/Y|palm|White bowls that blush pink with age.
Alpine poppy|Papaver alpinum|open n4 w1.2 tw cs|L/G|pin|Papery petals on one thin hairy stem.
Alpine toadflax|Linaria alpina|spike fl n4 m3 z.45 r1.3|V/O|fat|Violet with a bright orange lip.
Arnica|Arnica montana|ray n14 r26 tt j.12|G/O|opp|Slightly untidy petals, never quite even.
Alpenrose|Rhododendron ferrugineum|ball n12 f5 k.8 r1.05|Q/C|oval|Rosy bells in a cluster on a small shrub.
Alpine pasqueflower|Pulsatilla alpina|open n6 cb w1.15|W/Y|fern|Feathery leaves in a ruff below the flower.
Spring pasqueflower|Pulsatilla vernalis|cup o w1.05|W/Y|pin|Furry on the outside, like a kitten.
Globeflower|Trollius europaeus|globe|L|palm|A ball of petals that never opens wide.
Alpine columbine|Aquilegia alpina|colum h1|B|tri|Big blue wings with curled spurs.
Alpine sea holly|Eryngium alpinum|thist s w1.2|S/A|spine|A lacy blue ruff round a cone.
Monk's-hood|Aconitum napellus|spike fl n7 m2 r1.4 w1.1|V|palm|Each flower wears a tall hood.
Wolf's-bane|Aconitum lycoctonum|spike ft n8 m2 r1.2|L|palm|Pale yellow hoods, tall and thin.
Silver thistle|Carlina acaulis|ray n26 r40 tp|D/T|spine|A silver sun that sits on the ground.
Mountain houseleek|Sempervivum montanum|ray n14 r14 tp h3|M/Y|fat|Starry pink flowers above fat leaves.
Cobweb houseleek|Sempervivum arachnoideum|ray n10 r12 tp h2|P/N|fat|White threads join the leaf tips.
Fairy foxglove|Erinus alpinus|ball n14 f5 k.7|M/W|tooth|Notched petals in a loose cluster.
Alpine clover|Trifolium alpinum|ball n10 f0 r1.1|P|tri|Fewer, larger flowers than other clovers.
Alpine bartsia|Bartsia alpina|spike fl n5 m2 z.7 b|U/N|opp|Dusky purple from top to bottom.
Vanilla orchid|Gymnadenia nigra|orch n6 m3 z.45|N/M|grass|A dark little cone that smells of chocolate.
Bearded bellflower|Campanula barbata|bell n4 l1.2 w1.15 c|S/W|base|Long white hairs fringe each bell.
Fairies' thimbles|Campanula cochleariifolia|bell n2 l.75 w1.1|A|round|Tiny round bells, like thimbles.
Alpine forget-me-not|Myosotis alpestris|ball n12 f5 k.75 r.85|S/Y|oval|Sky blue with a yellow ring in the middle.
King-of-the-Alps|Eritrichium nanum|mat n14 r.8 k|S/Y|none|A cushion of pure blue, high on bare rock.
Alpine rock-jasmine|Androsace alpina|mat n15 r.8|I/Y|none|Pale stars pressed close to the ground.
Auricula|Primula auricula|ball n8 f5 r1 k.8|Y/W|base|Flat yellow faces on one thick stalk.
Bird's-eye primrose|Primula farinosa|ball n9 f5 r.85 k.85|P/Y|base|Notched pink petals and a yellow eye.
Creeping avens|Geum reptans|open n6 w1.2 cs|Y/G|pin|Big gold bowls over red runners.
Glacier lily|Erythronium grandiflorum|turk h1 z0|Y/O|strap|It nods, with petals swept up.
Alpine shooting star|Dodecatheon alpinum|shoot h3|M/X/Y|base|It looks as if it is diving to earth.
Sky pilot|Polemonium viscosum|ball n12 f5 r.95|V/O|fern|A purple cluster near the mountain top.
Old-man-of-the-mountain|Hymenoxys grandiflora|ray n18 r36 tt|Y/G|fern|A big sunny face that looks east.
Elephant's head|Pedicularis groenlandica|spike fl n9 m3 r1.1|P/M|fern|Each flower has a trunk and two ears.
Parry's primrose|Primula parryi|ball n9 f5 r1|M/Y|strap|Bright magenta beside icy streams.
Colorado blue columbine|Aquilegia coerulea|colum h1 l1.3|S/W|tri|Long, elegant spurs and a white cup.
Beargrass|Xerophyllum tenax|ball n30 f6 k1.15 r1.1|C/Y|grass|A big creamy club on a tall stem.
Blue poppy|Meconopsis betonicifolia|open n4 w1.25 tw cb|S/Y|oval|Silky sky-blue petals and gold stamens.
Prickly blue poppy|Meconopsis horridula|open n6 w1.1 cb h3|B/Y|spine|Bristles cover everything but the petals.
Himalayan balsam|Impatiens glandulifera|face h3|P/Y|tooth|Shaped like a policeman's helmet.
Drumstick primrose|Primula denticulata|ball n24 f5 r.85|A/Y|base|A perfect ball on a stout stalk.
Ornate gentian|Gentiana ornata|trum h2 w1.3|S/W|needle|Striped outside, like a deckchair.
Noble rhubarb|Rheum nobile|paint n8 tr|L|oval1.4|A tower of pale, papery leaves like a lamp.
`);
WILD('water and marsh', `
Marsh marigold|Caltha palustris|open n5 w1.2 cs h2|Y/G|round|Shiny gold cups and kidney-shaped leaves.
Ragged robin|Silene flos-cuculi|open n5 tf w.7 h3|P/M|opl|Every petal is torn into ribbons.
Cuckooflower|Cardamine pratensis|open n4 h5 v|I/Y|pin|Four pale petals, like a pink mist.
Meadowsweet|Filipendula ulmaria|plume n10 f5 d.5 r1.1|C/L|pin|Frothy cream, like the top of a milkshake.
Yellow flag|Iris pseudacorus|iris|Y/T|grass|Bold yellow falls with brown stitching.
Siberian iris|Iris sibirica|iris w.36|V/W|grass|Slim and elegant, with veined falls.
Blue flag|Iris versicolor|iris w.32|B/Y|grass|Yellow and white flashes on blue.
Purple loosestrife|Lythrum salicaria|spike f6 n11 m3|M/N|opl|A tall magenta spear.
Yellow loosestrife|Lysimachia vulgaris|open n5 h7|Y/O|opl|Cups of yellow in a loose pyramid.
Great willowherb|Epilobium hirsutum|open n4 th w1.1 h4 cs|M/C|tooth|The middle has a creamy white cross.
Water mint|Mentha aquatica|ball n28 f4 h2|A/P|opp|Round fluffy heads that smell of mint.
Water avens|Geum rivale|bell n3 l.8 w1.2 f.05|Q/N|tri|Dusky nodding bells in dark cups.
Water forget-me-not|Myosotis scorpioides|open n5 h5 re ce|S/Y/W|lance|Clear blue with a yellow eye.
Bogbean|Menyanthes trifoliata|spike f5 n6 m3 z.65 r1.25|W/P|tri|Petals edged with a thick white fringe.
Bog asphodel|Narthecium ossifragum|spike f6 n8 m3 z.75|Y/O|grass|Yellow stars with orange-tipped stamens.
Marsh cinquefoil|Comarum palustre|open n5 tp cs h2 l|N/X|pin|Pointed wine-red stars.
Grass-of-Parnassus|Parnassia palustris|open n5 v cs w1.15|W/Y|heart.8|Green veins drawn as if with a fine pen.
Common butterwort|Pinguicula vulgaris|viol|V/W|base|One violet face above sticky yellow-green leaves.
Round-leaved sundew|Drosera rotundifolia|sundew|W/R|none|Red hairs hold drops as sticky as glue.
Common cottongrass|Eriophorum angustifolium|cotton h3|W/T|grass|White tufts that blow about in the wind.
Marsh helleborine|Epipactis palustris|orch n5 m2 r1.4|C/N/W|lance|A frilly white lip below brownish petals.
Early marsh orchid|Dactylorhiza incarnata|orch n9 m3 z.8|I/P|strap|Pale pink with the lip folded back.
Southern marsh orchid|Dactylorhiza praetermissa|orch n9 m3|M/P|strap|A thick rosy-purple spike.
Marsh gentian|Gentiana pneumonanthe|trum h2 s w.95|B/E|opl|Blue trumpets with green stripes outside.
Marsh lousewort|Pedicularis palustris|spike fl n6 m2 r1.2 b|P/M|fern|Little pink beaks among frilly leaves.
Hemp-agrimony|Eupatorium cannabinum|umbel n12 fb d.9|I|finger|Fluffy pink clouds loved by butterflies.
Marsh valerian|Valeriana dioica|ball n20 f5 k.6 r.85|I/W|pin|A flat-topped cluster of pale pink.
Water crowfoot|Ranunculus aquatilis|open n5 cs h3|W/Y|pad.8|White cups that float in sheets.
Yellow water lily|Nuphar lutea|globe|Y|pad|A fat yellow ball held above the water.
Fringed water lily|Nymphoides peltata|open n5 tf w1.2|Y/G|pad|Five petals with fringed edges.
Fragrant water lily|Nymphaea odorata|ray n12 r14 l3 tp|W/Y|pad|Layers of pointed white petals.
Frogbit|Hydrocharis morsus-ranae|open n3 w1.1 tw|W/Y|pad.8|Three crinkly petals and tiny round pads.
Arrowhead|Sagittaria sagittifolia|open n3 w1.1 h3 r18|W/U|arrow1.2|Leaves shaped exactly like arrows.
Water plantain|Alisma plantago-aquatica|plume n10 f3 d.3 r1.2|I/Y|base|Three-petalled flowers in airy tiers.
Flowering rush|Butomus umbellatus|umbel n9 f6 d.9|P/M|grass|Pink cups on spokes, high above the water.
Water violet|Hottonia palustris|tiers n5 f5 m4 b0|I/Y|fern|Pale rings rise from feathery leaves underwater.
Pickerelweed|Pontederia cordata|spike f6 n9 m3 z.8|V/Y|heart1.2|A violet spike with one heart-shaped leaf.
Cardinal flower|Lobelia cardinalis|spike fl n9 m2 r1.4|R|tooth|The brightest red you have.
Great blue lobelia|Lobelia siphilitica|spike fl n9 m3 r1.2|B/W|tooth|Striped blue lips up a leafy stem.
Swamp milkweed|Asclepias incarnata|umbel n9 f5 d.6|P/I|opl|Clusters of tiny crowns.
Swamp rose mallow|Hibiscus moscheutos|open n5 w1.25 v cb|I/L/R|heart|As big as a plate, with a crimson eye.
Turtlehead|Chelone glabra|spike fl n5 m2 z.55 r1.7|W/I|opl|Each flower looks like a turtle's open mouth.
Skunk cabbage|Lysichiton americanus|arum|Y/E|oval1.5|A bright yellow sheet round a green club.
Purple pitcher plant|Sarracenia purpurea|pitch f|N/M/R|none|Fat jugs full of rainwater.
Yellow pitcher plant|Sarracenia flava|pitch|E/Y/L|none|Tall trumpets with a fluted lid.
Joe-Pye weed|Eutrochium maculatum|umbel n14 fb d.9|P/M|whorl1.3|Big dusty-pink domes taller than you.
Buttonbush|Cephalanthus occidentalis|ball n26 f4 p r.8|W/C|oval|A pincushion ball.
Marsh pea|Lathyrus palustris|pea h3|A/V|tend|Bluish-purple peas among the reeds.
Skullcap|Scutellaria galericulata|spike fl n6 m2 r1.3 b|B/W|tooth|Blue tubes in pairs, all facing one way.
Monkeyflower|Erythranthe guttata|face h3|Y/O|tooth|A grinning yellow face with red freckles.
`);
WILD('seaside', `
Thrift|Armeria maritima|ball n22 f5 r.85 h3|P/W|grass|Pink pom-poms on bare stalks.
Sea campion|Silene uniflora|open n5 tc w.95 h3 cs|W/P|fat|White petals on a puffy bladder.
Sea bindweed|Calystegia soldanella|fun h2|P/Y/W|round|Pink with five clear white stripes.
Yellow horned poppy|Glaucium flavum|open n4 w1.25 tw cb|Y/G|lobe|It grows seed pods like long curved horns.
Wild sea holly|Eryngium maritimum|ball n20 f1 r.7 b|S/W/S|spine|Blue-grey leaves as sharp as holly.
Sea lavender|Limonium vulgare|plume n9 f5 d.7|A/W|base|Flat sprays that stay papery when dry.
Sea aster|Tripolium pannonicum|ray n18 r26 h4|A/Y|fat|Like a Michaelmas daisy with fleshy leaves.
Rock samphire|Crithmum maritimum|umbel n11 fb d.4|L|fat|Yellow-green domes on cliffs.
Sea kale|Crambe maritima|ball n26 f4 k.75 r1.1|W/Y|lobe1.3|A dome of white crosses on cabbage leaves.
Sea rocket|Cakile maritima|open n4 h5|A/Y|lobe|Four lilac petals on a zigzag stem.
Sea pea|Lathyrus japonicus|pea h3|M/A|tend|Purple fading to blue, trailing over pebbles.
Sea spurge|Euphorbia paralias|umbel n8 f4 d.6|E/Y|fat|Little green cups with fleshy leaves.
Sea milkwort|Lysimachia maritima|spike f5 n6 m2 z.6|I/P|fat|Tiny pink stars tucked among the leaves.
Sea sandwort|Honckenya peploides|open n5 h3 w.7 cs|W/Y|fat1.1|Leaves stacked in four neat rows.
Sea stock|Matthiola sinuata|open n4 h5 w1.1|A/E|lance|Felty grey leaves and a sweet evening smell.
Hoary stock|Matthiola incana|ball n14 f4 r1.05|M/E|lance|Four-petalled flowers packed together.
Tree mallow|Malva arborea|open n5 th v h4|M/N|palm|Dark purple veins that meet in the middle.
Marsh mallow|Althaea officinalis|open n5 th w1.1 h3 cs|I/M|palm|Its roots once made the real sweet.
Wild cabbage|Brassica oleracea|open n4 h7|L/E|lobe1.2|Pale yellow crosses on a cliff-top stem.
Golden samphire|Limbarda crithmoides|ray n20 r26 h4|Y/G|fat|Gold daisies with narrow fleshy leaves.
Sea mayweed|Tripleurospermum maritimum|ray n16 r28 h2|W/Y|fern|White daisies on feathery, plump leaves.
Danish scurvygrass|Cochlearia danica|ball n16 f4 k.8 r.8|I/Y|round|Sailors once ate its leaves.
English stonecrop|Sedum anglicum|mat n12 k f5 r.85|W/P|none|White stars over bead-like leaves.
Biting stonecrop|Sedum acre|mat n14 k r.9|Y/G|none|A bright yellow mat on dry walls.
Spring squill|Scilla verna|ball n9 f6 k.75 r.9|S/B|grass|Little blue stars in a flat bunch.
Autumn squill|Prospero autumnale|spike f6 n6 m3 z.55|A/U|none|It flowers before its leaves appear.
Sea daffodil|Pancratium maritimum|lily h2 w.8|W/O|strap|A white cup inside six long petals.
Hottentot fig|Carpobrotus edulis|ray n26 r26 l2 tn|L/Y|fat|Hundreds of narrow shining petals.
Beach morning glory|Ipomoea pes-caprae|fun h2 p|M/N/P|round|It crawls for metres across hot sand.
Seaside daisy|Erigeron glaucus|ray n24 r34 tn|A/Y|base|A big yellow middle and a short lilac fringe.
Beach bean|Vigna marina|pea h2|Y|tri|Yellow peas on tropical beaches.
Beach evening primrose|Camissoniopsis cheiranthifolia|open n4 th w1.2 cs|Y/O|lance|Silver leaves lie flat on the dunes.
Yellow sand verbena|Abronia latifolia|ball n18 f5 r.9|Y/G|round|Round heads of yellow trumpets.
Pink sand verbena|Abronia umbellata|ball n16 f5 r.9 h2|M/W|oval|Magenta with a white eye.
Seaside goldenrod|Solidago sempervirens|plume n12 d1.1 r1.1|Y|lance|Thick, bright plumes above fleshy leaves.
Beach sunflower|Helianthus debilis|ray n14 r30 tp|Y/N|heart|A sunflower that sprawls over sand.
Beach spider lily|Hymenocallis littoralis|lily w.45|W/Y|strap|Spidery white ribbons round a thin cup.
Salt marsh mallow|Kosteletzkya pentacarpos|open n5 w1.1 v h3|P/Y|arrow|Pink cups that last just one day.
Sea ox-eye|Borrichia frutescens|ray n14 r32 h3|Y/G|fat|A knobbly gold centre and short petals.
Coastal gumweed|Grindelia stricta|ray n22 r32 tn h2|Y/G|oval|Buds covered in white, sticky gum.
Pacific silverweed|Potentilla pacifica|open n5 w1.1 cs|Y/G|pin|Silvery feathered leaves on red runners.
Oysterplant|Mertensia maritima|bell n5 jc l.7 w.9 f.3|S/P|oval|Pink buds, blue bells, blue-grey leaves.
Common centaury|Centaurium erythraea|ball n10 f5 k.8|P/Y|opp|Pink stars that close in the afternoon.
Portland spurge|Euphorbia portlandica|umbel n7 f4 d.7|L/E|lance|Yellow-green saucers on reddish stems.
Burnet rose|Rosa spinosissima|twig n5 th w1.2 h4 r1.3 ys|C/Y|none|Creamy petals and very spiny stems.
Sea wormwood|Artemisia maritima|plume n10 d.8 r.8|L|fern|Silvery all over, with nodding yellow beads.
Restharrow|Ononis repens|pea h3|P/W|tri|Pink and white peas on tough stems.
Dune pansy|Viola tricolor subsp. curtisii|viol h2|Y/O/L|oval|Whiskers all point to the middle.
Carline thistle|Carlina vulgaris|ray n22 r40 tp h2|D/G|spine|Straw-coloured, and looks dry even when alive.
Beach strawberry|Fragaria chiloensis|open n5 w1.15 cs h2|W/Y|tri|Glossy leaves and a small red fruit to come.
`);
WILD('prairie', `
Pale purple coneflower|Echinacea pallida|ray n13 d r24 w.55|P/N|lance|Thin ribbons hang from a dark cone.
Yellow coneflower|Ratibida pinnata|ray n11 d r20|Y/T|pin|A grey thimble with a yellow skirt.
Mexican hat|Ratibida columnifera|ray n7 d r26 w1.1|R/T|pin|A tall sombrero with a floppy brim.
Compass plant|Silphium laciniatum|ray n18 r28 tp h3|Y/G|lobe1.3|Its leaves line up north and south.
Cup plant|Silphium perfoliatum|ray n20 r26 tp h4|Y/G|opp1.4|Paired leaves join to make a cup for rain.
Rosinweed|Silphium integrifolium|ray n16 r30 tp h2|Y/O|opp|Stiff, sandpapery leaves in pairs.
Prairie blazing star|Liatris pycnostachya|spike f7 n12 m3 w.85|M/P|needle|It flowers from the top down.
Rough blazing star|Liatris aspera|spike f8 n7 m1 r1.5 w.8|M/P|needle|Separate buttons up a straight wand.
Butterfly weed|Asclepias tuberosa|umbel n9 f5 d.4 b|O/Y|lance|Blazing orange, crowded with butterflies.
Common milkweed|Asclepias syriaca|ball n24 f5 k.9|P/I|opp1.3|A drooping ball of small pink crowns.
Showy milkweed|Asclepias speciosa|ball n13 f5 r1.05|I/P|opp1.3|Bigger, starrier crowns than its cousin.
Wild bergamot|Monarda fistulosa|ray n16 r14 l2 tn j.14|A/T|opp|A shaggy lavender mop.
Spotted bee balm|Monarda punctata|tiers n4 fl m4 b44|Y/N|opl|Pink leaves show off the spotted yellow flowers.
Leadplant|Amorpha canescens|spike f4 n11 m3 w.7 r.75|U/O|pin|Purple spikes dusted with orange pollen.
Purple prairie clover|Dalea purpurea|ball n26 f1 k1.3 r.75 h3|M/Y|pin.8|A ring of flowers climbs up a green cone.
White prairie clover|Dalea candida|ball n26 f1 k1.3 r.75 h3|W/Y|pin.8|A white skirt on a green thimble.
Prairie smoke|Geum triflorum|bell n3 l.8 w1.15 f.02|Q/P|fern|Three nodding bells that turn to pink smoke.
Prairie pasqueflower|Pulsatilla nuttalliana|cup o w1|A/Y|fern|A furry cup that opens in the snow.
Eastern shooting star|Dodecatheon meadia|shoot h5|I/N/Y|base|Petals swept back like a comet's tail.
Prairie phlox|Phlox pilosa|ball n10 f5 k.8|P/W|opl|Pink pinwheels in a loose cluster.
Wild blue phlox|Phlox divaricata|open n5 th w1 h4 r7|A/U|opl|Notched blue petals on sticky stems.
Culver's root|Veronicastrum virginicum|spike f4 n13 m3 w.6 r.7|W/C|whorl1.2|White candles above rings of leaves.
Rattlesnake master|Eryngium yuccifolium|ball n20 f1 r.75 h4|D/W|strap|Prickly golf balls on a stiff stem.
False indigo|Baptisia australis|spike fp n7 m2 r1.5|V/B|tri|Big blue peas on a grey-green stem.
Cream wild indigo|Baptisia bracteata|spike fp n7 m2 r1.4|C/L|tri|Heavy cream spikes that droop to one side.
Wild lupine|Lupinus perennis|spike fp n9 m3 r1.1|B/W|finger|Blue peas and leaves like open hands.
Texas bluebonnet|Lupinus texensis|spike fp n7 m3 r1.25 z.8|B/W|finger|A white tip, like a rabbit's tail.
Indian paintbrush|Castilleja coccinea|paint|R/E|lance|The red parts are leaves, not petals.
Winecup|Callirhoe involucrata|open n5 w1.2 tt cb|M/W|palm|A deep magenta goblet, open to the sun.
Prairie rose|Rosa arkansana|open n5 th w1.2 cs h2|P/Y|pin|Pink hearts on a knee-high bush.
Prairie coreopsis|Coreopsis palmata|ray n8 r18 tt w1.1|Y/G|tri|Leaves shaped like a bird's foot.
Plains coreopsis|Coreopsis tinctoria|open n8 tt w1.05 r18 ce|Y/N/N|fern|A red-brown ring round the middle.
Lanceleaf coreopsis|Coreopsis lanceolata|ray n8 r17 tf w1.15|G/O|lance|Gold wedges cut as if with pinking shears.
Maximilian sunflower|Helianthus maximiliani|ray n18 r22 tp h5|Y/T|lance|Flowers all the way up a tall stem.
Sawtooth sunflower|Helianthus grosseserratus|ray n14 r22 tp h3|Y/G|tooth1.2|Long leaves with edges like a saw.
Downy sunflower|Helianthus mollis|ray n20 r30 tp|Y/G|opp1.2|Soft grey leaves in close pairs.
Ox-eye sunflower|Heliopsis helianthoides|ray n14 r27 h3|G/O|tooth|A cone-shaped middle and paired leaves.
Stiff goldenrod|Solidago rigida|umbel n14 fb d.6|Y|oval|Goldenrod with a flat top.
Canada goldenrod|Solidago canadensis|plume n12 d1.2|Y|lance|Sprays that arch over like fountains.
New England aster|Symphyotrichum novae-angliae|ray n26 r22 tn h3|U/G|lance|Lots of thin purple petals round a gold eye.
Smooth blue aster|Symphyotrichum laeve|ray n18 r20 tn h5|A/Y|lance|A cloud of small blue daisies.
Heath aster|Symphyotrichum ericoides|ray n12 r26 h7|W/Y|needle|Dozens of tiny white daisies.
Ironweed|Vernonia fasciculata|umbel n13 fb d.5|M|lance|Deep purple tufts on iron-hard stems.
Prairie larkspur|Delphinium carolinianum|spike fl n8 m2 r1.4|S/W|palm|Each flower has a spur pointing back.
Foxglove beardtongue|Penstemon digitalis|spike fj n7 m2 r1.3|W/P|opp|White tubes with a furry tongue inside.
Large beardtongue|Penstemon grandiflorus|spike fj n6 m2 r1.7|A/M|opp1.1|Lavender bells as big as thimbles.
Downy gentian|Gentiana puberulenta|trum h3 s l.95 w1.1|B/V|opl|Deep blue stars late in autumn.
Bottle gentian|Gentiana andrewsii|globe h3|B|opl|The petals stay shut and only bees push in.
Ohio spiderwort|Tradescantia ohiensis|open n3 w1.1 cb h3|V/Y/B|grass|Three petals and a fluffy blue middle.
Prairie lily|Lilium philadelphicum|lily z w1.05 h2|O/N|whorl|Looks straight up, with gaps between the petals.
`);
WILD('desert', `
Desert marigold|Baileya multiradiata|ray n24 r26 l2 tt|Y/G|base|Papery gold petals on a bare stalk.
Desert sand verbena|Abronia villosa|ball n17 f5 r.95 h2|M/W|oval|Carpets of pink after winter rain.
Desert bluebell|Phacelia campanularia|cup o w1.1|B/W|round|A deep blue bowl with white-tipped stamens.
Desert five-spot|Eremalche rotundifolia|cup w1.25|P/R|round|A pink globe hiding five red spots.
Desert lily|Hesperocallis undulata|lily w.85 v|W/Y|grass|Wavy leaves and a big white star.
Desert globemallow|Sphaeralcea ambigua|open n5 w1.15 h5|O/Y|palm|Apricot cups all along the stem.
Scarlet globemallow|Sphaeralcea coccinea|open n5 th w1.05 h3|Q/Y|palm|Small orange-red cups on silver leaves.
Desert mariposa|Calochortus kennedyi|open n3 w1.3 cb|O/X|grass|Three flame-coloured petals and a dark heart.
Desert paintbrush|Castilleja chromosa|paint n5|O/Y|lance|Flame-orange bracts among the sagebrush.
Desert chicory|Rafinesquia neomexicana|ray n18 r0 l2 ts|W|lobe|White straps with neatly nibbled ends.
Desert dandelion|Malacothrix glabrata|ray n20 r9 l2 ts h2|L/O|fern|A red button sits in the middle at first.
Desert star|Monoptilon bellioides|mat n11 f11 r1.05|W/Y|none|Tiny daisies as wide as the plant.
Mojave aster|Xylorhiza tortifolia|ray n26 r26 tn|A/Y|spine|Pale lavender with a big gold eye.
Brittlebush|Encelia farinosa|ray n12 r24 tt h5|Y/O|oval|Yellow daisies held high over silver leaves.
Paperflower|Psilostrophe cooperi|ray n5 r14 tt w1.3 h4|L/G|lance|Wide, papery petals that never drop.
Chia|Salvia columbariae|tiers n3 f5 m6 b0|B/U|fern|Blue flowers in round balls up the stem.
Desert sage|Salvia dorrii|tiers n5 fl m4 b0|V/B|fat|Purple collars with blue tongues.
Beavertail cactus|Opuntia basilaris|cact bp|M|cactus|Hot pink flowers on smooth, flat pads.
Engelmann's prickly pear|Opuntia engelmannii|cact bp tr|Y|cactus|Silky yellow bowls on spiny pads.
Claret cup cactus|Echinocereus triglochidiatus|cact bc tr|R|cactus|Waxy scarlet cups that last for days.
Hedgehog cactus|Echinocereus engelmannii|cact bc|M|cactus|Magenta petals and bright green middles.
Barrel cactus|Ferocactus wislizeni|cact|O|cactus|A crown of flowers on a ribbed ball.
Saguaro|Carnegiea gigantea|cact bc tr|W|cactus|White blooms open at night for the bats.
Fishhook cactus|Mammillaria grahamii|cact|P|cactus|A ring of pink stars round the top.
Cholla|Cylindropuntia imbricata|cact bc tw|U|cactus|Knobbly stems and deep pink flowers.
Rainbow cactus|Echinocereus rigidissimus|cact bc|P|cactus|Its spines grow in bands of pink and white.
Ocotillo|Fouquieria splendens|spike fj n9 m3 r1.1|R/O|scale|A flame at the tip of a long thorny wand.
Desert willow|Chilopsis linearis|face h3|P/Y|lance|Ruffled orchid-like trumpets on a small tree.
Fairy duster|Calliandra eriophylla|ball n12 f1 r.6 p h3|R/P|pin|A puff of long pink threads.
Creosote bush|Larrea tridentata|twig n5 tn h7 r.95|Y/O|none|Petals twist like propeller blades.
Palo verde|Parkinsonia florida|twig n5 h9 r.8 ys|Y/O|none|A green-barked tree smothered in gold.
Ghost flower|Mohavea confertiflora|cup w1.15 l.95|C/N|lance|See-through petals speckled inside.
Desert trumpet|Eriogonum inflatum|umbel n9 fb d.7|Y|base|The stem swells up like a balloon.
Sulphur buckwheat|Eriogonum umbellatum|umbel n10 fb d.8 b|L|base|Lemon pom-poms that dry to rust.
Rock nettle|Eucnide urens|open n5 w1.1 cb h3|C/L|tooth|Lovely cream cups on stinging leaves.
Giant blazing star|Mentzelia laevicaulis|open n5 tp cb|L/Y|lobe|A five-pointed star bursting with stamens.
Bigelow's monkeyflower|Diplacus bigelovii|face h2|M/Y|oval|A tiny plant with one big pink face.
Woolly daisy|Eriophyllum wallacei|ray n8 r26 w1.1|Y/G|fat|A dwarf in a white woolly coat.
Golden evening primrose|Chylismia brevipes|open n4 w1.2 h4 cs|Y/G|base|Bright yellow bowls on a red stem.
Dune evening primrose|Oenothera deltoides|open n4 th w1.25 cs|W/L|lobe|Big white hearts that open at dusk.
Sacred datura|Datura wrightii|trum l1.1 w1.45 s|W/A|heart|A huge white trumpet that opens at night. Very poisonous.
Bladderpod|Peritoma arborea|spike f4 n6 m3 z.6 r1.3|Y/O|tri|Yellow crosses above fat green pods.
Desert plume|Stanleya pinnata|spike f4 n12 m3 w1.1 p|L/Y|pin|A tall feather of lemon threads.
Scorpionweed|Phacelia distans|ball n14 f5 k.8|V/W|fern|Flower heads curl like a scorpion's tail.
Purple mat|Nama demissa|mat n14 f5 r.95|M/L|none|A flat pink rug on bare sand.
Desert rose|Adenium obesum|open n5 re ce w1.1 h2|P/L/W|oval|Pink edges fading to white at the throat.
Desert hyacinth|Cistanche tubulosa|spike fj n9 m3 r1.2|L/V|scale|A fat yellow spear with no leaves.
Rose of Jericho|Anastatica hierochuntica|open n4 h5 r9|W/Y|oval.8|It curls into a ball and comes back to life.
Threadleaf groundsel|Senecio flaccidus|ray n9 r20 h5|Y/G|needle|Loose yellow daisies on silvery threads.
Welwitschia|Welwitschia mirabilis|umbel n7 fb d.8|Q/G|strap1.2|Coral cones above two endless leaves.
`);
WILD('American West and woods', `
Bloodroot|Sanguinaria canadensis|open n8 tn w1.05 cs|W/Y|palm|One leaf wraps the stem like a cloak.
Dutchman's breeches|Dicentra cucullaria|breech n6|W/Y|fern|Tiny trousers hung out to dry.
Squirrel corn|Dicentra canadensis|breech s n6|W/P|fern|White hearts in a row.
Western bleeding heart|Dicentra formosa|breech s n7|P/I|fern|Dusky pink hearts above ferny leaves.
Virginia bluebells|Mertensia virginica|bell n7 jc l1.1 w.95 f.35|S/P|oval1.2|Pink buds open into sky-blue trumpets.
Spring beauty|Claytonia virginica|open n5 v h4|I/M|grass|Pink pinstripes on every petal.
Red trillium|Trillium erectum|trill w.75|N/C|none|Three wine-red petals over three leaves.
Yellow trillium|Trillium luteum|trill u m|L|none|Upright petals and mottled leaves.
Toadshade|Trillium sessile|trill u m|N|none|A dark flower sitting straight on its leaves.
Painted trillium|Trillium undulatum|trill tw w.85|W/M|none|Wavy white petals with a pink splash.
Trout lily|Erythronium americanum|turk h1|Y/N|strap|Leaves speckled like a trout.
White fawn lily|Erythronium oregonum|turk h2 z0|C/Y|strap|Creamy petals curl back like a ballet skirt.
Jack-in-the-pulpit|Arisaema triphyllum|arum v a1|E/T/N|tri|Jack stands under a striped canopy.
Pink lady's slipper|Cypripedium acaule|slip|P/T|strap|A pink pouch with a slit down the front.
Showy lady's slipper|Cypripedium reginae|slip|P/W|oval|White wings and a rosy slipper.
Mayapple|Podophyllum peltatum|open n7 w1.2 cs|W/Y|palm1.3|One flower hides under two umbrella leaves.
Wild ginger|Asarum canadense|open n3 tp w.9 cs|N/C|heart1.2|A brown three-pointed cup at ground level.
Wild columbine|Aquilegia canadensis|colum h3|R/Y|tri|Red lanterns made for hummingbirds.
Fire pink|Silene virginica|open n5 tc w.75 h3|R/Y|lance|Bright red ribbons with a notch in each.
Black cohosh|Actaea racemosa|brush w.55 b0 d|W|pin|A tall white candle like a bottle brush.
Foamflower|Tiarella cordifolia|spike f5 n9 m3 w.85 r.85|W/O|heart|As frothy as bath foam.
Bunchberry|Cornus canadensis|open n4 tp w1.15 cb|W/E|whorl|Four white leaves pretend to be petals.
Partridgeberry|Mitchella repens|open n4 tp h2 r8|W/P|opp|Furry white twins that share one berry.
Indian cucumber root|Medeola virginiana|turk h2|E/N|whorl1.2|Green flowers dangle under a ring of leaves.
Ghost pipe|Monotropa uniflora|bell n1 l.95 w1.1 f.05|D/Y|scale|White all over, with no green at all.
Bluets|Houstonia caerulea|open n4 tp h4 r9|S/Y|base.8|Four-pointed stars with a yellow eye.
Hooker's evening primrose|Oenothera elata|open n4 th w1.25 cs h2|Y/G|lance|It opens as the sun goes down.
Fireweed|Chamaenerion angustifolium|spike f4 n9 m3 r1.15|M/P|lance|The first to grow back after a fire.
Baby blue eyes|Nemophila menziesii|open n5 w1.2 ce h2|S/X/W|pin|Sky-blue bowls with a white middle.
Five-spot|Nemophila maculata|open n5 w1.2 z cs|W/U|pin|A purple thumbprint on each white petal.
Tidy tips|Layia platyglossa|ray n12 r26 tt w1.1 l1|L/G|lance|Yellow petals dipped neatly in white.
Goldfields|Lasthenia californica|ray n11 r30 h3|Y/G|grass|Small gold daisies by the million.
Owl's clover|Castilleja exserta|paint n7|M/Y|fern|Look for tiny yellow owls among the pink.
Chinese houses|Collinsia heterophylla|tiers n5 fl m4 b22|A/M|opp|Tiers like the roofs of a pagoda.
Farewell-to-spring|Clarkia amoena|cup o w1.1|P/M|lance|A satin cup with a painted splash.
Elegant clarkia|Clarkia unguiculata|open n4 tn w.55 h3 cs|M/P|lance|Petals like four little table tennis bats.
Red ribbons|Clarkia concinna|open n4 tf w.75 h3 cs|P/W|oval|Each petal is cut into three pink ribbons.
Blue dicks|Dipterostemon capitatus|ball n9 f6 r.75|V/B|grass|A tight purple bunch on a wiry stem.
Ithuriel's spear|Triteleia laxa|trum h5 s w.95|V/B|grass|Slim blue trumpets on long spokes.
White globe lily|Calochortus albus|bell n3 l.85 w1.45 f.02|W/P|grass|Fairy lanterns, round and pearly.
Yellow mariposa lily|Calochortus luteus|open n3 w1.3 cs|Y/T|grass|Three wide petals with a brown thumbprint.
Sego lily|Calochortus nuttallii|open n3 w1.3 ce|W/Y/M|grass|The state flower of Utah.
Leopard lily|Lilium pardalinum|turk h3|O/N|whorl|Orange tips, yellow hearts and brown spots.
Washington lily|Lilium washingtonianum|lily h3 w.9 z|W/O|whorl|White trumpets that turn pink with age.
Snow plant|Sarcodes sanguinea|spike fb n9 m3 r1.35 w1.15|R/Q|none|Bright red all over, pushing up through snow.
Common camas|Camassia quamash|spike f6 n7 m3 r1.25|B/Y|grass|Blue six-pointed stars that fill wet meadows.
Bitterroot|Lewisia rediviva|ray n15 r14 tp w1.1|P/W|needle|A big pink water lily on bare gravel.
Scarlet gilia|Ipomopsis aggregata|spike ft n8 m3 r1.35|R/Q|fern|Thin red trumpets with starry ends.
Rocky Mountain penstemon|Penstemon strictus|spike fl n8 m2 r1.45|B/V|lance|Royal blue tubes all on one side.
Oregon grape|Berberis aquifolium|ball n24 f6 r.95|Y/O|spine|Bright yellow bunches above holly leaves.
`);
WILD('Australia and New Zealand', `
Red kangaroo paw|Anigozanthos rufus|paw|R/E|grass|Furry red fingers with tiny green claws.
Mangles' kangaroo paw|Anigozanthos manglesii|paw|E/W/R|grass|Bright green fingers on a scarlet stem.
Yellow kangaroo paw|Anigozanthos pulcherrimus|paw|Y/L/O|grass|Soft gold fingers on a branching stem.
Cat's paw|Anigozanthos humilis|paw|O/R/T|grass|Shorter and stubbier than a kangaroo's.
Sturt's desert pea|Swainsona formosa|dpea|R/X|pin|Blood-red petals with a glossy black eye.
Sturt's desert rose|Gossypium sturtianum|open n5 w1.25 ce|A/Y/M|round|Mauve petals with a deep red heart.
Waratah|Telopea speciosissima|ball n30 f1 r1.05 k.95 b p|R/Q/R|tooth1.2|A crimson dome in a ring of red leaves.
Golden wattle|Acacia pycnantha|pom n12|Y|none|Fluffy gold balls, Australia's national flower.
Cootamundra wattle|Acacia baileyana|pom n15 r.8 y12|L|none|Clouds of lemon balls on silver leaves.
Prickly Moses|Acacia ulicifolia|pom n9 r.85 y7|C|none|Pale pom-poms among needle leaves.
Coast banksia|Banksia integrifolia|brush|L|none|A pale yellow candle over silver-backed leaves.
Scarlet banksia|Banksia coccinea|brush l.75 w1.2|R|none|Neat red loops over grey velvet.
Hairpin banksia|Banksia spinulosa|brush w.9|O|none|Hooked styles like a box of hairpins.
Saw banksia|Banksia serrata|brush w1.15 d|D|none|Leaves with edges like a bread knife.
Flannel flower|Actinotus helianthi|open n10 tp r26 w1.05|D/E|lobe|Petals as soft as flannel, with green tips.
Pink flannel flower|Actinotus forsythii|open n10 tp r26 h2|I/M|lobe|It may only flower the year after a fire.
Red spider flower|Grevillea speciosa|spid|R/Y|needle|Red threads curl out like spider legs.
Silky oak|Grevillea robusta|spid n13|O/Y|fern|Orange combs that drip with nectar.
Mountain devil|Lambertia formosa|spike ft n4 m3 z.45 r1.9|R/Y|needle|Seven red tubes standing in a cup.
Pincushion hakea|Hakea laurina|ball n24 f1 r.7 p|M/C|lance1.2|A pink ball stuck with cream pins.
Royal bluebell|Wahlenbergia gloriosa|open n5 tp w1.15 ce|V/W/A|lance|Wide open bells, the emblem of Canberra.
Native bluebell|Wahlenbergia stricta|open n5 tp h3|S/W|lance|Pale blue stars on thin stems.
Fringe lily|Thysanotus tuberosus|open n3 tf w1.1 cs h2|U/Y|grass|Three purple petals with a feathery edge.
Trigger plant|Stylidium graminifolium|spike f4 n9 m3 w.85|M/W|grass|A hidden hammer dabs pollen on bees.
Fairy fan-flower|Scaevola aemula|fan h3|V/Y|tooth|Like a flower cut in half.
Common fringe myrtle|Calytrix tetragona|twig n5 tp h7 cs|I/P|none|Pink stars with long, hair-like points.
Geraldton wax|Chamelaucium uncinatum|twig n5 w1.2 h6 r1.1 yn|P/M|none|Waxy pink cups that look varnished.
Swan River daisy|Brachyscome iberidifolia|ray n20 r24 h3|V/Y|fern|Small violet daisies on feathery leaves.
Pink everlasting|Rhodanthe chlorocephala|ray n16 r20 l3 tp|P/Y|grass|Papery petals that rustle when you touch them.
Golden everlasting|Xerochrysum bracteatum|ray n16 r22 l3 tp|G/O|lance|Stiff, shiny petals like straw.
Billy buttons|Pycnosorus globosus|ball n32 f1 r.75|Y/G|grass|A perfect yellow drumstick.
Yam daisy|Microseris walteri|ray n20 r0 l2 ts|Y|grass|The bud nods before it opens.
Chocolate lily|Arthropodium strictum|open n6 h4 cs|A/U|grass|It really does smell of chocolate.
Vanilla lily|Arthropodium milleflorum|spike f6 n7 m2 r1.2|I/U|grass|Pale stars with fuzzy purple stamens.
Blue pincushion|Brunonia australis|ball n28 f5 r.75 p|B/Y|base|A bright blue ball on a bare stalk.
Blue tinsel lily|Calectasia narragara|open n6 tp ce|V/Y/Y|needle|Shiny metallic petals like foil.
Native fuchsia|Epacris longiflora|spike fj n7 m1 r1.7|R/W|scale|Red tubes with white tips, all in a row.
Common heath|Epacris impressa|spike fj n9 m3 r1.05|P/I|scale|Narrow pink bells, the emblem of Victoria.
Christmas bells|Blandfordia nobilis|bell n6 jc l1.15 w1 f.2|R/Y|grass|Red bells with yellow rims at Christmas time.
Donkey orchid|Diuris corymbosa|bigorch h2 p w.34|Y/N|grass|Two tall ears stand up on top.
Blue sun orchid|Thelymitra nuda|open n6 tp w1.1 ce h3|S/Y/U|grass|It opens only on warm, sunny days.
Spider orchid|Caladenia longicauda|bigorch p w.13|W/N|lance|Long trailing legs round a fringed lip.
Pink fairies|Caladenia latifolia|bigorch h2 w.42|P/I|strap|A sugar-pink fairy with open arms.
Greenhood|Pterostylis nutans|arum v a1|E/T|base|It hides its face under a green hood.
Flying duck orchid|Caleana major|bigorch b p w.16|N/N/T|none|Yes, it looks like a duck in flight.
Mount Cook lily|Ranunculus lyallii|open n14 w1.3 cs|W/Y|round1.3|The world's biggest buttercup, and it is white.
Kakabeak|Clianthus puniceus|dpea|R/Q|pin1.1|Red petals curved like a parrot's beak.
Tree fuchsia|Fuchsia excorticata|colum h2 l.6|M/U|oval|Its pollen is a bright, inky blue.
New Zealand flax|Phormium tenax|spike ft n7 m2 r1.7|N/O|strap1.3|Dark red tubes that tui birds love.
Chatham Island forget-me-not|Myosotidium hortensium|ball n22 f5 k.85|B/W|round1.3|A dome of blue over glossy, giant leaves.
`);
WILD('Africa, Asia and South America', `
King's mantle|Thunbergia erecta|face h2|V/Y|oval|Velvet purple with a golden throat.
Black-eyed Susan vine|Thunbergia alata|open n5 w1.15 ce h2|O/X/N|arrow|Orange petals round a dark, deep hole.
Flame lily|Gloriosa superba|turk h1 z0|R/Y|lance|Wavy flames that sweep up to the sky.
Pincushion protea|Leucospermum cordifolium|ball n24 f1 r.75 p|O/Y|oval|Hundreds of curved pins in one cushion.
Sugarbush|Protea repens|cup tp w.85 l1.1|I/P|oval|A tall goblet brimming with nectar.
Blushing bride|Serruria florida|cup o tp|I/P|fern|Papery cream bracts that blush pink.
Red disa|Disa uniflora|bigorch h2 w.56|R/Q|lance|The pride of Table Mountain.
Spotted arum lily|Zantedeschia albomaculata|arum|C/Y|arrow|A narrow cream trumpet and spotted leaves.
Namaqualand daisy|Dimorphotheca sinuata|ray n16 r20 w1.05|O/T|lobe|Whole deserts turn orange in spring.
Rain daisy|Dimorphotheca pluvialis|ray n16 r20 w1.05|W/U|lobe|It shuts tight before the rain comes.
Beetle daisy|Gorteria diffusa|ray n13 r18|O/X|lance|Dark spots that fool flies into landing.
Livingstone daisy|Cleretum bellidiforme|ray n26 r20 l2 tn|P/X|fat|Glittering petals round a dark centre.
Pink ice plant|Lampranthus blandus|mat n10 f12 r1.1|P/Y|none|Satin daisies that hide the leaves.
Vygie|Drosanthemum speciosum|ray n28 r18 l2 tn|O/L|fat|Its leaves sparkle as if dusted with sugar.
Painted lady|Gladiolus carneus|spike fl n5 m1 r2 z.9|I/M|grass|Pale pink with a dark diamond on the lip.
Harlequin flower|Sparaxis tricolor|open n6 tp ce h3|Q/Y/X|grass|A yellow middle ringed in black.
Wand flower|Ixia viridiflora|spike f6 n7 m2 r1.4|S/X|grass|An unreal blue-green with a black eye.
Cape cowslip|Lachenalia aloides|spike fj n7 m3 r1.3|Y/R|strap|Yellow tubes edged in red and green.
Paintbrush lily|Haemanthus coccineus|cup tp l.7 w1.05|R/Y|strap|Flowers first, then two huge flat leaves.
Fire lily|Cyrtanthus ventricosus|bell n6 jc l1.2 w.75 f.2|R/Q|none|It blooms within days of a bush fire.
Candelabra lily|Brunsvigia orientalis|umbel n11 f6 d1|R/P|strap|A giant wheel that rolls away in the wind.
Fire heath|Erica cerinthoides|bell n7 jc l.95 w.7 f.02|O/R|needle|Hairy red tubes in a drooping bunch.
Blood lily|Scadoxus multiflorus|ball n30 f6 p r.8|R/Y|oval1.2|A scarlet firework as big as a football.
Impala lily|Adenium multiflorum|open n5 tp ce w1.1|W/Y/W|fat|White stars with a crinkled red edge.
Lion's ear|Leonotis leonurus|tiers n4 ft m6 b0|O|lance|Furry orange tubes in shaggy rings.
Busy Lizzie|Impatiens walleriana|open n5 th w1.15 h3|Q/W|tooth|Flat faces that flower without a rest.
Usambara violet|Streptocarpus ionanthus|open n5 w1.15 h3 r11|V/Y|base|The wild parent of the African violet.
Torch ginger|Etlingera elatior|paint n8 tr|Q/Y|oval1.4|Waxy bracts stacked like a flaming torch.
Whipcord cobra lily|Arisaema tortuosum|arum v a1|E/U|finger|A long whip curls out from under the hood.
Chinese ground orchid|Bletilla striata|bigorch h3 w.36|M/P|strap|A frilly lip with five neat ridges.
Asiatic dayflower|Commelina communis|fan n3 tr w.85 h2|B/Y|oval|Two round blue ears, open for one morning.
Japanese toad lily|Tricyrtis hirta|open n6 tp z cs h2|I/M|oval|White petals covered in purple freckles.
Fringed iris|Iris japonica|iris w.3|A/O|grass|Frilly pale falls with an orange crest.
Wild chrysanthemum|Chrysanthemum indicum|ray n16 r26 h5|Y/G|lobe|The small yellow ancestor of the big garden ones.
Leopard flower|Iris domestica|open n6 tn z cs h3|O/R|grass|Orange with red spots, then shiny black berries.
Chinese lantern lily|Sandersonia aurantiaca|bell n5 l.8 w1.35 f.02|O/G|lance|Puffed orange lanterns under an arching stem.
Tree rhododendron|Rhododendron arboreum|ball n16 f5 r1.05|R/N|lance1.2|Nepal's national flower, in scarlet bunches.
Japanese edelweiss|Leontopodium japonicum|ray n9 r24 tp w1.1|D/Y|lance|A woolly white star round tiny gold buttons.
Neelakurinji|Strobilanthes kunthiana|spike fb n7 m3 r1.3|V/A|tooth|It turns the hills blue once in twelve years.
Tiger flower|Tigridia pavonia|open n3 w1.25 z ce|R/Y/Y|grass|Three broad petals round a spotted cup.
Peruvian lily|Alstroemeria aurea|lily h4 z w1.1|G/N|lance|Orange-gold petals streaked with dark lines.
Chilean bellflower|Lapageria rosea|bell n3 l1.35 w1 f.15|M/P|heart|Long waxy pink bells, the national flower of Chile.
Glory of the sun|Leucocoryne ixioides|open n6 tp h4 ce|A/Y/W|grass|Pale blue stars with a white heart.
Darwin's slipper|Calceolaria uniflora|slip|O/Y/W|base|A funny little face carrying a white tray.
Lily of the Incas|Alstroemeria pelegrina|lily h3 z w1.15|P/N|lance|Wide pink petals freckled in the middle.
Slipperwort|Calceolaria corymbosa|slip h3|Y/E|base|A crowd of puffy yellow purses.
Marvel of Peru|Mirabilis jalapa|fun h3|M/Y/P|heart|It opens at about four in the afternoon.
Scarlet sage|Salvia splendens|spike fj n9 m3 r1.35|R/Q|tooth|Red tubes and red cups together.
Amazon water lily|Victoria amazonica|ray n16 r14 l3 tp|I/M|pad1.3|White on the first night, pink on the second.
Cantuta|Cantua buxifolia|bell n5 jc l1.35 w.75 f.4|P/Y|lance|The sacred flower of the Incas.
`);
}

;return FLOWERS; });
