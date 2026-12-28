/* made by build.js; change the original file instead */
PACK("showpiece-flowers", () => {
const FLOWERS = [];
/* 500 showpiece flowers: 50 kinds, each in 10 arrangements and colourings.
   Veined petals, seeded centres, stamens, sepals, hairy stems and toothed leaves.
   Uses sketch.js. Shapes drawn first sit in front. Produced by Jack Orville Rose Jr */
{
/* ---------- colour ---------- */
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), t)).toString(16).padStart(2, '0')).join('');
const light = (c, t = .55) => mix(c, '#ffffff', t), dark = (c, t = .25) => mix(c, '#3a1030', t);
const HUES = { crimson: '#d52b45', scarlet: '#ee4b2b', coral: '#ff7a66', tangerine: '#f7901e', gold: '#f5b81c', lemon: '#f7dc3c', ivory: '#f4ead2', blush: '#f5a9bd', rose: '#e8578a', magenta: '#c73294', plum: '#8e3a80', violet: '#7c52c4', lavender: '#b49be0', indigo: '#4c55bd', sky: '#6fa8e8', cobalt: '#2f6fd0', apricot: '#f8ad6c', burgundy: '#8c2338', peach: '#fbc0a0', white: '#eef0fb' };
const LEAF = ['#79ab5e', '#8dbb74', '#5f9455', '#9cbf6e', '#6fa57a'];

/* ---------- pieces ---------- */
/* a petal with its veins: a middle crease, side veins and short shading strokes at the base */
function vpetal(S, x, y, ang, L, W, o = {}) {
  const po = { a: .6, b: .55, ...o, ph: S.r() * 6 }, bend = po.bend || 0;
  const it = S.add(petal(x, y, ang, L, W, po), { say: o.say, hint: o.hint || 'Out along one edge to the tip and back along the other.', fill: o.fill });
  const v = o.veins ?? 3, at = (t, off) => axisAt(x, y, ang, L, bend, t, off);
  if (v) for (let i = 0; i < v; i++) {
    const s = v === 1 ? 0 : i / (v - 1) * 2 - 1, to = (o.reach ?? .66) - Math.abs(s) * .12;
    S.ln(range(12).map(j => { const q = j / 11, t = .1 + (to - .1) * q; return at(t, s * W * .27 * Math.sin(Math.min(1, t * 1.15) * Math.PI / 2)); }), { on: it, w: s ? .45 : .6 });
  }
  if (o.shade) for (let i = -2; i <= 2; i++) S.ln(range(6).map(j => at(.06 + j / 5 * (.2 - Math.abs(i) * .025), i * W * .085)), { on: it, w: .35 });
  if (o.curl) { S.ln(range(11).map(j => { const q = j / 10 * 2 - 1; return at(.84 - .09 * q * q, q * W * .26); }), { on: it, w: .5 }); for (const q of [-.7, -.35, 0, .35, .7]) S.ln([at(.85 - .09 * q * q, q * W * .26), at(.74 - .09 * q * q, q * W * .22)], { on: it, w: .3 }); }
  if (o.spots) for (let i = 0; i < o.spots; i++) { const p = at(.2 + .4 * S.r(), (S.r() - .5) * W * .5); S.add(ell(p[0], p[1], 1.6 + S.r(), 1.2 + S.r()), { on: it, solid: true, fill: o.spot || '#6e1a2e', w: .6 }); }
  return it;
}
/* a ring of petals, all one step */
function wreath(S, R, o) {
  const { n, L, W, r0 = 0, off = 0, jit = .06 } = o, list = range(n).map(i => off + i * 360 / n);
  [...list.filter((_, i) => i % 2 === 0), ...list.filter((_, i) => i % 2)].forEach((a, i) => {
    const [x, y] = polar(0, 0, a, r0 * R);
    vpetal(S, x, y, a + (S.r() - .5) * jit * 60, L * R * (1 + (S.r() - .5) * jit * 2), W * R, { ...o, say: i ? undefined : o.say, bend: (o.bend || 0) + (S.r() - .5) * jit * 80 });
  });
}
/* stamens: a curved filament with an anther on the end */
function stamens(S, n, r1, r2, o = {}) {
  const { from = 0, sweep = 360, ar = 3.2, col = '#f2c230', curve = 14 } = o;
  range(n).forEach(i => {
    const a = from + sweep * (i + .5) / n + (S.r() - .5) * 8, L = lerp(r1, r2, S.r()), tip = axisAt(0, 0, a, L, curve * (i % 2 ? 1 : -1), 1);
    S.add(ell(tip[0], tip[1], ar * .75, ar * 1.25, a), { z: 960 - i * .01, say: i ? undefined : 'Stamens', hint: 'A small oval on the end of each fine thread.', fill: col, w: .7 });
    S.ln(range(12).map(j => axisAt(0, 0, a, L - ar, curve * (i % 2 ? 1 : -1), .1 + .9 * j / 11)), { z: 950, w: .5 });
  });
}
/* seeds set out in the spiral that real flower heads use */
function seeds(S, r, n, fill, rim) {
  range(n).forEach(i => { const q = Math.sqrt((i + .6) / n) * r * .9, a = i * 137.508; const [x, y] = polar(0, 0, a, q); S.add(ell(x, y, r * .052 + r * .035 * q / r), { z: 940 - i * .001, say: i ? undefined : 'Seeds in a spiral', hint: 'Start in the middle and wind outwards.', fill: i % 3 ? fill : light(fill, .25), w: .55 }); });
  if (rim) S.add(scallop(0, 0, r * .95, 22, r * .11), { z: 500, say: 'Ring of tiny florets', hint: 'One bumpy line all the way round.', fill: rim, w: .7 });
  S.add(ell(0, 0, r), { z: 499, say: 'The centre', hint: 'A round cushion under the seeds.', fill: dark(fill, .2) });
}

/* a long toothed leaf with its midrib and veins */
function leaf(S, x, y, ang, L, W, o = {}) {
  const col = o.fill || LEAF[0], po = { a: .7, b: .9, bend: o.bend ?? 14, ser: o.ser ?? 9, sd: o.sd ?? .1 };
  const it = S.add(petal(x, y, ang, L, W, po), { say: o.say || 'A leaf', hint: 'Small saw teeth down both edges.', fill: col });
  const at = (t, off = 0) => axisAt(x, y, ang, L, po.bend, t, off);
  S.ln(range(16).map(i => at(.02 + .9 * i / 15)), { on: it, w: .8, say: 'Leaf veins', hint: 'The middle vein first, then pairs angled to the tip.' });
  const n = o.sv ?? 5;
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const t = .14 + .66 * i / n; S.ln(range(8).map(j => { const q = j / 7; return at(t + .19 * q, s * W * .4 * Math.sin(q * 1.35) * (1 - t * .5)); }), { on: it, w: .5 }); if (W > 34) S.ln(range(5).map(j => { const q = j / 4; return at(t + .08 + .1 * q, s * W * (.16 + .2 * q) * (1 - t * .5)); }), { on: it, w: .3 }); }
  return it;
}
/* a two-sided stem with little hairs */
function stalk(S, P, w, hairs = true, col = '#7dac68') {
  const c = spline(P, 14), side = s => c.map((p, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, h = w / 2 * lerp(.9, 1.25, i / c.length); return [p[0] - dy / l * h * s, p[1] + dx / l * h * s]; });
  const A = side(1), B = side(-1), it = S.add(A, { mask: [...A, ...B.slice().reverse()], fill: col, say: 'One side of the stem', hint: 'One long, relaxed stroke.' });
  S.ln(B, { z: it.z, say: 'Other side of the stem', hint: 'Keep the gap even.' });
  S.ln(c.slice(3, -3), { on: it, w: .4, say: 'A line down the stem', hint: 'It makes the stem look round.' });
  if (hairs) for (let i = 4; i < c.length - 3; i += 4) { const E = i % 8 ? A : B, s = i % 8 ? 1 : -1, a = c[i - 1], b = c[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, p = E[i]; S.ln([p, [p[0] - dy / l * 5.5 * s - dx / l * 2, p[1] + dx / l * 5.5 * s - dy / l * 2]], { z: it.z, w: .4, say: i === 4 ? 'Fine hairs' : undefined, hint: 'Tiny flicks along the edges.' }); }
  return c;
}
function sepals(S, x, y, ang, n, L, W, spread = 120) {
  range(n).forEach(i => { const a = ang - spread / 2 + spread * i / Math.max(1, n - 1); const it = S.add(petal(x, y, a, L * (1 - (i % 2) * .18), W, { a: .6, b: 1.2, bend: (a - ang) * .25 }), { say: i ? undefined : 'Sepals', hint: 'Narrow pointed leaves cupping the flower.', fill: '#7faf62' }); S.ln(range(8).map(j => axisAt(x, y, a, L * (1 - (i % 2) * .18), (a - ang) * .25, .15 + .6 * j / 7)), { on: it, w: .45 }); });
}
function bud(S, x, y, ang, R, col) {
  const L = R * .62, W = R * .36;
  for (const [d, k] of [[-20, .8], [20, .8], [0, .6]]) { const it = S.add(petal(x, y, ang + d, L * k, W * .55, { a: .55, b: 1.2, bend: -d * .9 }), { say: d === -20 ? 'A bud: its sepals' : undefined, hint: 'Three pointed leaves hugging the bud.', fill: '#7faf62' }); S.ln(range(7).map(j => axisAt(x, y, ang + d, L * k, -d * .9, .15 + .55 * j / 6)), { on: it, w: .45 }); }
  const b = S.add(petal(x, y, ang, L, W, { a: .65, b: .8 }), { say: 'The bud', hint: 'A tight pointed oval.', fill: col });
  for (const s of [-.55, 0, .55]) S.ln(range(10).map(j => axisAt(x, y, ang, L, 0, .25 + .65 * j / 9, s * W * .42 * Math.sin((1 - j / 11) * 2))), { on: b, w: .5 });
}

/* ---------- flower heads, drawn round 0,0 with radius R ---------- */
const HEAD = {
  daisy(S, R, c, o) {
    if (o.cone) seeds(S, R * o.disc, o.seeds || 90, o.centre, o.rim); else { stamens(S, 9, R * .08, R * o.disc * .9, { ar: 2.4, col: light(o.centre, .35) }); seeds(S, R * o.disc, o.seeds || 70, o.centre, o.rim); }
    const f = S.gr(0, 0, R, dark(c, .12), c, light(c, .35));
    wreath(S, R, { n: o.n, L: 1 - o.disc * .7, W: o.w, r0: o.disc * .75, a: o.a, b: o.b, notch: o.notch, teeth: o.teeth, td: .05, veins: o.veins ?? 3, shade: true, fill: f, say: 'Front petals' });
    wreath(S, R, { n: o.n, L: 1.02 - o.disc * .7, W: o.w * .95, r0: o.disc * .75, off: 180 / o.n, a: o.a, b: o.b, teeth: o.teeth, td: .05, veins: 2, fill: dark(c, .14), say: 'Back petals' });
  },
  rosette(S, R, c, o) {
    if (o.eye) seeds(S, R * .13, 26, o.eye);
    else { S.ln(range(60).map(i => polar(0, 0, i * 17, R * .015 + R * .13 * i / 59)), { z: 940, w: .8, say: 'The curled heart', hint: 'A small spiral that loosens as it grows.' }); for (let i = 0; i < 3; i++) vpetal(S, ...polar(0, 0, i * 120 + 60, R * .02), i * 120 + 25, R * .22, R * .2, { z: 0, veins: 1, a: .5, b: .3, fill: dark(c, .28), say: i ? undefined : 'Tight inner petals', bend: 70 }); }
    const rings = o.rings, N = rings.length;
    rings.forEach(([n, len, wd], i) => wreath(S, R, { n, L: len - .06 * (N - i) / N, W: wd, r0: .03 + i * .045, off: i * 47 + 13, a: o.a, b: o.b, teeth: o.teeth, ruf: o.ruf, rf: o.rf, notch: o.notch, td: .07, bend: o.bend, veins: i < 2 ? 1 : o.veins ?? 3, shade: i > 1, curl: wd * R > 20, jit: .09, fill: mix(dark(c, .2), light(c, .4), i / Math.max(1, N - 1)), say: `Ring ${i + 1} of petals` }));
  },
  cup(S, R, c, o) {
    if (o.column) { const tip = [R * .3, -R * .55]; S.dots(range(26).map(i => { const q = .45 + .5 * i / 26; return [tip[0] * q + Math.sin(i * 2.4) * R * .06, tip[1] * q + Math.cos(i * 2.4) * R * .06]; }), { z: 970, say: 'Pollen along the column', hint: 'A dusting of dots.' }); S.add([[-R * .03, 0], [tip[0] - R * .02, tip[1]], [tip[0] + R * .03, tip[1] + R * .02], [R * .05, R * .02]], { z: 960, say: 'The long column', hint: 'It sticks out of the middle.', fill: '#f7d98a' }); }
    else { if (o.pod) { S.add(scallop(0, 0, R * .09, 8, R * .03), { z: 985, say: 'The seed pod', hint: 'A little crown.', fill: '#a8b86a' }); for (let i = 0; i < 4; i++) S.ln([polar(0, 0, i * 45, R * .085), polar(0, 0, i * 45 + 180, R * .085)], { z: 986, w: .6, say: i ? undefined : 'A star on top', hint: 'Straight lines crossing.' }); } else seeds(S, R * .15, 34, o.centre); stamens(S, o.stamens || 24, R * .2, R * (o.reach || .4), { col: o.anther || '#f2c230' }); }
    const f = o.eyecol ? S.gr(0, 0, R, o.eyecol, o.eyecol, c, light(c, .3)) : S.gr(0, 0, R, light(c, .45), c, c);
    wreath(S, R, { n: o.n, L: .98, W: o.w, r0: .06, a: o.a, b: o.b, notch: o.notch, ruf: o.ruf, rf: o.rf, teeth: o.teeth, td: .06, veins: o.veins ?? 5, reach: .78, shade: true, fill: f, say: 'The petals', off: o.off || 0, spots: o.spots, spot: o.spot });
    if (o.back) wreath(S, R, { n: o.n, L: 1.04, W: o.w * .85, r0: .06, off: 180 / o.n + (o.off || 0), a: o.a, b: o.b, veins: 3, fill: dark(c, .14), say: 'Petals behind' });
  },
  star(S, R, c, o) {
    S.add(ell(0, -R * .5, R * .045), { z: 990, say: 'The stigma', hint: 'A tiny knob.', fill: '#8aa04e' }); S.ln(spline([[0, 0], [R * .06, -R * .28], [0, -R * .46]]), { z: 980, w: .9 });
    S.add(ell(0, 0, R * .085), { z: 930, say: 'The heart', hint: 'A small circle where the petals meet.', fill: '#b7c86a' });
    stamens(S, 6, R * .42, R * .66, { col: o.anther || '#a8481c', ar: R * .035, curve: 26, from: 25 });
    for (let k = 0; k < 2; k++) wreath(S, R, { n: 3, L: k ? 1.02 : 1, W: k ? o.w * .72 : o.w, r0: .04, off: k * 60 + (o.off || 0), a: o.a, b: o.b, ruf: o.ruf, rf: o.rf, bend: o.bend, veins: 5, reach: .82, shade: true, spots: o.spots, spot: o.spot, fill: S.gr(0, 0, R, o.throat || light(c, .5), c, k ? dark(c, .18) : c), say: k ? 'Narrow petals behind' : 'Three front petals', jit: .03 });
  },
  trumpet(S, R, c, o) {
    stamens(S, 5, R * .16, R * .3, { col: '#f4e27a', ar: 3 });
    const throat = S.add(scallop(0, 0, R * .2, 5, R * .06), { z: 400, say: 'The throat', hint: 'A small five-pointed hollow.', fill: light(c, .8) });
    for (let i = 0; i < 5; i++) { const a = i * 72 + 36; S.ln(range(14).map(j => axisAt(0, 0, a, R * (.2 + .68 * j / 13), 0, 1)), { z: 380, w: .7, say: i ? undefined : 'Star creases', hint: 'Five ribs running out to the edge.' }); for (const s of [-1, 1]) S.ln(range(10).map(j => axisAt(0, 0, a + s * (3 + j * 2.2), R * (.24 + .48 * j / 9), 0, 1)), { z: 380, w: .4 }); for (const d of [-22, -11, 11, 22]) S.ln([polar(0, 0, a + 36 + d * .5, R * .24), polar(0, 0, a + 36 + d, R * (.6 + .2 * S.r()))], { z: 380, w: .35 }); }
    S.add(scallop(0, 0, R * .9, o.n, R * .1, { rot: 36 }), { z: 50, say: 'The wide rim', hint: 'Five soft scallops.', fill: S.gr(0, 0, R, '#ffffff', light(c, .3), c, dark(c, .1)) });
  },
  orchid(S, R, c, o) {
    S.add(petal(0, -R * .08, 0, R * .2, R * .14, { a: .6, b: .4 }), { say: 'The column', hint: 'A small hood.', fill: '#f8f1d8', z: 990 });
    for (const s of [-1, 1]) S.ln(spline([[s * R * .06, R * .42], [s * R * .2, R * .56], [s * R * .12, R * .68]]), { z: 985, w: .7, say: s < 0 ? 'Curled whiskers' : undefined, hint: 'Two little tendrils.' });
    const lip = S.add(petal(0, R * .02, 180, R * .55, R * o.lip, { a: .5, b: .4, notch: .16, ruf: .03, rf: 7 }), { say: 'The lip', hint: 'A frilled tongue hanging down.', fill: o.lipcol, z: 970 });
    for (let i = -3; i <= 3; i++) S.ln(range(9).map(j => axisAt(0, R * .02, 180 + i * 9, R * .38, i * 3, .15 + .85 * j / 8)), { on: lip, w: .45, say: i === -3 ? 'Veins on the lip' : undefined, hint: 'Fanning out from the middle.' });
    for (const a of [-92, 92]) vpetal(S, 0, 0, a, R * .92, R * o.wing, { a: .55, b: .45, veins: 6, reach: .85, fill: S.gr(0, 0, R, light(c, .5), c), say: a < 0 ? 'The two wide wings' : undefined, spots: o.spots, spot: o.spot });
    for (const a of [0, 145, -145]) vpetal(S, 0, 0, a, R * (a ? .8 : .88), R * .42, { a: .65, b: .7, veins: 5, reach: .82, fill: S.gr(0, 0, R, light(c, .4), dark(c, .08)), say: a ? undefined : 'Three pointed sepals', spots: o.spots, spot: o.spot });
  },
  iris(S, R, c, o) {
    for (const a of [180, 118, -118]) { const beard = a === 180 ? 0 : a * .93, len = R * (a === 180 ? .9 : .82), bend = a === 180 ? 0 : a > 0 ? 34 : -34;
      S.dots(range(22).map(i => axisAt(0, 0, a, len, bend, .14 + .28 * i / 22, Math.sin(i * 2.4) * R * .025)), { z: 960, say: 'The fuzzy beard', hint: 'A stripe of dots.', w: 2 });
      vpetal(S, 0, 0, a, len, R * .5, { a: 1, b: .38, ruf: .035, rf: 6, bend, veins: 7, reach: .86, fill: S.gr(0, 0, R, '#fbf3c8', light(c, .25), c, dark(c, .15)), say: 'A hanging petal' }); }
    for (const a of [0, -38, 38]) vpetal(S, 0, -R * .03, a, R * (a ? .74 : .95), R * .44, { a: .9, b: .42, ruf: .03, rf: 7, bend: -a * .55, veins: 5, reach: .84, fill: light(c, a ? .12 : .28), say: a ? undefined : 'Three standing petals' });
  },
  tulip(S, R, c, o) {
    const by = R * .55, p = (a, L, W, say, fill, bend) => vpetal(S, 0, by, a, L, W, { a: .5, b: o.b, veins: o.veins || 7, reach: .86, shade: true, bend, say, fill, teeth: o.teeth, td: .05, ruf: o.ruf, rf: 6 });
    const g = S.gr(0, by, R * 1.6, light(c, .5), c, c, dark(c, .1));
    p(0, R * 1.34, R * .76, 'The front petal', g, 0); p(-25 - o.open, R * 1.36, R * .66, 'Side petals', g, 16 + o.open * .6); p(25 + o.open, R * 1.36, R * .66, undefined, g, -16 - o.open * .6);
    for (const a of [-13, 13]) p(a * 1.2, R * 1.46, R * .56, a < 0 ? 'Petals at the back' : undefined, dark(c, .18), -a * .5);
  },
  lotus(S, R, c, o) {
    const pod = S.add(ell(0, -R * .08, R * .2, R * .1), { z: 500, say: 'The seed cup', hint: 'A flat oval.', fill: '#e8c84a' });
    for (let i = 0; i < 9; i++) { const q = Math.sqrt((i + .5) / 9); S.add(ell(Math.sin(i * 2.4) * q * R * .15, -R * .08 - Math.cos(i * 2.4) * q * R * .065, R * .018, R * .013), { z: 960, say: i ? undefined : 'Seeds', hint: 'Little rings.', fill: '#b89a2a', w: .6 }); }
    for (let i = 0; i < 22; i++) { const x = (i / 21 - .5) * R * .42; S.add(ell(x, -R * .25 - 8 * (i % 3), 1.8, 3.4, x), { z: 600, say: i ? undefined : 'Golden stamens', hint: 'A fringe round the cup.', fill: '#f4c22f', w: .6 }); S.ln([[x * .7, -R * .1], [x, -R * .25 - 8 * (i % 3) + 3]], { z: 590, w: .4 }); }
    [[[-38, 38, -13, 13], .72, .34], [[-66, 66, 0], .9, .4], [[-92, 92, -45, 45], 1.02, .36], [[-20, 20], 1.12, .4]].forEach(([angs, L, W], k) => angs.forEach((a, i) => vpetal(S, a * R * .0022, R * (k === 0 ? .2 : .14), a * o.spread, R * L, R * W, { z: k === 0 ? 700 - i : undefined, a: .8, b: .9, bend: -a * .2, veins: 5, reach: .85, fill: S.gr(0, R * .15, R * 1.2, '#fff3d0', light(c, .35), c, dark(c, .06 + k * .04)), say: i ? undefined : ['Front petals', 'The next petals', 'Wide outer petals', 'Tall petals at the back'][k] })));
  },
  passion(S, R, c, o) {
    for (let i = 0; i < 3; i++) { const t = polar(0, 0, i * 120, R * .3); S.add(ell(t[0], t[1], R * .05, R * .035, i * 120), { z: 995, say: i ? undefined : 'Three stigmas', hint: 'Like little clubs.', fill: '#7a3a6a' }); S.ln([polar(0, 0, i * 120, R * .06), t], { z: 990 }); }
    for (let i = 0; i < 5; i++) { const t = polar(0, 0, i * 72 + 36, R * .24); S.add(ell(t[0], t[1], R * .07, R * .03, i * 72 + 36 + 90), { z: 980, say: i ? undefined : 'Five stamens', hint: 'Flat hammers.', fill: '#d8cf4a' }); S.ln([polar(0, 0, i * 72 + 36, R * .06), t], { z: 975, w: .8 }); }
    S.add(ell(0, 0, R * .11), { z: 940, say: 'The centre', hint: 'A circle.', fill: '#c9d98a' }); S.add(ell(0, 0, R * .2), { z: 400, say: 'A dark ring', hint: 'A second circle.', fill: dark(c, .45) });
    for (let i = 0; i < o.n; i++) { const a = i * 360 / o.n, L = R * (.66 + (i % 2) * .09); S.ln(range(10).map(j => { const q = j / 9, p = polar(0, 0, a + Math.sin(q * 9 + i) * 2.2, lerp(R * .2, L, q)); return p; }), { z: 390, w: .55, say: i ? undefined : 'The crown of threads', hint: 'Many wavy lines all round.' }); }
    S.add(ell(0, 0, R * .42), { z: 100, ghost: false, say: 'The band on the crown', hint: 'A circle under the threads.', fill: light(c, .7), w: .5 });
    for (let k = 0; k < 2; k++) wreath(S, R, { n: 5, L: .98, W: k ? .38 : .44, r0: .08, off: k * 36, a: .55, b: .5, veins: 4, fill: k ? light(c, .72) : light(c, .5), say: k ? 'Five sepals behind' : 'Five petals' });
  },
  calla(S, R, c) {
    const sp = S.add(petal(0, R * .2, 6, R * .82, R * .13, { a: .3, b: .25 }), { say: 'The yellow spike', hint: 'A long rounded finger.', fill: '#f3c12c', z: 900 });
    for (let i = 0; i < 70; i++) { const p = axisAt(0, R * .2, 6, R * .76, 0, .18 + .78 * i / 70, Math.sin(i * 2.4) * R * .045); S.ln(ell(p[0], p[1], 2.4, 2.4, 0, 0, 300), { on: sp, w: .4, say: i ? undefined : 'Bumps on the spike', hint: 'Tiny open rings.' }); }
    const front = S.add(spline([[-R * .55, -R * .42], [-R * .3, R * .02], [-R * .02, R * .2], [R * .3, R * .02], [R * .5, -R * .5], [R * .34, R * .34], [R * .08, R * .78], [-R * .12, R * .76], [-R * .34, R * .3], [-R * .55, -R * .42]]), { say: 'The front of the cup', hint: 'One smooth funnel.', fill: c, z: 950 });
    for (let i = -4; i <= 4; i++) S.ln(spline([[i * R * .018, R * .74], [i * R * .07, R * .45], [i * R * .095, R * .18 - Math.abs(i) * R * .05]]), { on: front, w: .4, say: i === -4 ? 'Fine ribs' : undefined, hint: 'Curving up from the base.' });
    S.add(spline([[-R * .55, -R * .42], [-R * .62, -R * .62], [-R * .3, -R * .66], [-R * .02, -R * .98], [R * .08, -R * 1.18], [R * .2, -R * .86], [R * .56, -R * .72], [R * .5, -R * .5], [R * .1, R * .1], [-R * .55, -R * .42]]), { say: 'The back of the cup, with its point', hint: 'It rises to a curled tip.', fill: mix(c, '#d8d0b0', .2), z: 50 });
  },
  paradise(S, R, c, o) {
    const pts = [[-R * .2, R * .1], [R * .3, -R * .02], [R * 1.15, -R * .12], [R * .35, R * .24], [-R * .25, R * .28], [-R * .2, R * .1]];
    const boat = S.add(spline(pts), { say: 'The long beak', hint: 'A boat shape with a sharp end.', fill: S.gr(0, R * .1, R, '#b9466e', '#7fa35a'), z: 990 });
    for (let i = 0; i < 4; i++) S.ln(spline([[-R * .18, R * (.14 + i * .03)], [R * .3, R * (.05 + i * .04)], [R * (1 - i * .14), -R * (.08 - i * .02)]]), { on: boat, w: .45, say: i ? undefined : 'Ribs along the beak', hint: 'Following the curve.' });
    for (let i = 0; i < 3; i++) vpetal(S, R * (-.05 + i * .16), R * .12, -18 - i * 17 + o.fan, R * (.95 - i * .08), R * .17, { a: .55, b: 1.3, veins: 2, bend: 16 + i * 5, fill: S.gr(0, 0, R, light(c, .3), c), say: i ? undefined : 'Orange crests' });
    for (let i = 0; i < 2; i++) vpetal(S, R * (.12 + i * .2), R * .06, 24 + i * 22, R * (.72 - i * .08), R * .13, { a: .5, b: 1.3, veins: 2, bend: -14, fill: light(c, .12), say: i ? undefined : 'More crests' });
    vpetal(S, R * .08, R * .08, -2, R * .82, R * .1, { a: .9, b: 1.2, veins: 1, fill: '#3552c8', say: 'The blue tongue' });
    for (let i = 0; i < 2; i++) vpetal(S, -R * .05, R * .1, -52 - i * 20 + o.fan, R * .62, R * .13, { a: .6, b: 1.2, veins: 2, bend: 24, fill: dark(c, .1), say: i ? undefined : 'Back crests' });
  },
};

/* ---------- many-flower heads on one stem ---------- */
function floret(S, x, y, r, rot, c, o, z, say) {
  const k = o.k ?? .9, m = S.items.length;
  S.add(ell(0, 0, r * .17), { z: z + .9, say, hint: 'A dot of an eye first, then the petals round it.', fill: o.eye || '#f7d348', w: .6 });
  for (let i = 0; i < o.p; i++) { const a = rot + i * 360 / o.p; const it = S.add(petal(0, 0, a, r, r * o.pw, { a: o.pa ?? .7, b: o.pb ?? .45, notch: o.notch }), { z: z + .5 - i * .01, fill: c, w: r < 17 ? .45 : .8 }); S.ln([polar(0, 0, a, r * .22), polar(0, 0, a, r * .68)], { on: it, w: r < 17 ? .25 : .4 }); }
  S.turn(m, ([px, py]) => [x + px, y + py * k]);
}
/* a ball or cone of small flowers: front ones are drawn first */
function cluster(S, cx, cy, rx, ry, n, r, c, o, stalks) {
  const pts = range(n).map(i => { const q = Math.sqrt((i + .5) / n), a = i * 137.508 * DEG + 1; return [cx + Math.sin(a) * q * rx, cy - Math.cos(a) * q * ry, q]; });
  pts.forEach(([x, y, q], i) => floret(S, x, y, r * (1 - q * .18) * (1 + (S.r() - .5) * .18), S.r() * 90, mix(light(c, .3), dark(c, .14), q * .8 + S.r() * .2), o, 800 - i * 2, i % Math.ceil(n / 6) ? undefined : `Flowers ${i + 1} to ${Math.min(n, i + Math.ceil(n / 6))}`));
  if (stalks) pts.filter((_, i) => i % 2 === 0).forEach(([x, y], i) => S.ln(spline([[cx, cy + ry * 1.25], [(cx + x) / 2, (cy + ry * 1.25 + y) / 2 - 6], [x, y]]), { z: -5000, w: .6, say: i ? undefined : 'Little stalks', hint: 'Every one leads back to the same spot.' }));
}
/* a tall spike: florets or bells getting smaller towards the tip */
function spire(S, x, top, bottom, o, c) {
  const n = o.n, sway = y => x + Math.sin((y - top) / (bottom - top) * 2.4) * 9;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), y = lerp(top + 26, bottom, t), s = i % 2 ? 1 : -1, w = o.spread * (.25 + .75 * Math.pow(t, .7)), px = sway(y) + s * w * (.35 + .65 * S.r()), r = o.r * (.45 + .55 * Math.pow(t, .6)), col = mix(light(c, .2), dark(c, .12), S.r()), say = i % Math.ceil(n / 5) ? undefined : 'Flowers up the stem', z = 700 - (i % 3) * 3 + i * .1;
    if (o.bell) { const ang = 180 - s * (38 + S.r() * 22); const it = S.add(bell(px - s * r * .2, y - r * .7, ang, r * 1.9, r * 1.35, { lobes: o.lobes, ld: o.ld, sharp: o.sharp, neck: o.neck, flare: o.flare }), { z, say, hint: 'A little bell hanging from its stalk.', fill: col }); for (const q of [-.22, .22]) S.ln(range(9).map(j => axisAt(px - s * r * .2, y - r * .7, ang, r * 1.9, 0, .2 + .7 * j / 8, q * r * j / 8 * 1.3)), { on: it, w: .45 }); if (o.spots) for (let k = 0; k < 4; k++) { const p = axisAt(px - s * r * .2, y - r * .7, ang, r * 1.9, 0, .55 + .1 * k, (k % 2 ? .18 : -.12) * r); S.add(ell(p[0], p[1], 1.5, 1.5), { on: it, solid: true, fill: '#6a1f4a', w: .5 }); }
      S.ln(spline([[sway(y - r * 1.2), y - r * 1.3], [(sway(y) + px) / 2, y - r * 1.4], [px - s * r * .2, y - r * .7]]), { z: z - 40, w: .7 }); }
    else if (o.bud) { const it = S.add(petal(sway(y), y + r * .4, s * (28 + S.r() * 34), r * 1.7, r * .85, { a: .6, b: .5 }), { z, say, hint: 'Small plump ovals, all pointing up and out.', fill: col, w: .8 }); S.ln([axisAt(sway(y), y + r * .4, s * 45, r * 1.7, 0, .55), axisAt(sway(y), y + r * .4, s * 45, r * 1.7, 0, .9)], { on: it, w: .4 }); }
    else floret(S, px, y, r, S.r() * 72, col, o, z, say);
  }
  for (let i = 0; i < 7; i++) S.add(petal(sway(top + 26) + (i % 2 ? 1 : -1) * (i % 3) * 3, top + 30 - i * 5, (i % 2 ? 1 : -1) * 14, 11 - i * .6, 7 - i * .4, {}), { z: 100 + i, say: i ? undefined : 'Tight buds at the tip', hint: 'Smaller and smaller.', fill: mix(c, '#8dbb74', .45), w: .7 });
  return sway;
}

/* ---------- the 50 kinds ---------- */
const KINDS = [];
const kind = (name, latin, group, tip, colours, spec) => KINDS.push({ name, latin, group, tip, colours: colours.split(' '), ...spec });
const DS = 'Showy daisies', RS = 'Roses and many petals', CU = 'Cups and open faces', LB = 'Lilies, orchids and rarities', SC = 'Spikes and clusters in detail';
const day = (n, w, a, b, disc, centre, x = {}) => ({ head: 'daisy', o: { n, w, a, b, disc, centre, ...x } });
kind('Oxeye daisy', 'Leucanthemum vulgare', DS, 'Seeds wind out from the middle in two spirals.', 'white ivory blush lemon lavender peach sky rose coral white', day(17, .2, .5, .35, .27, '#f0b91e'));
kind('Giant sunflower', 'Helianthus annuus', DS, 'The centre is huge and the petals are pointed.', 'gold lemon tangerine gold apricot scarlet burgundy lemon coral gold', day(18, .24, .7, .95, .42, '#7a4a28', { seeds: 190, cone: true, rim: '#d99a2b', veins: 5 }));
kind('Barberton gerbera', 'Gerbera jamesonii', DS, 'Three layers: centre, frill, then long petals.', 'scarlet coral tangerine rose magenta gold blush crimson apricot lemon', day(21, .17, .45, .32, .24, '#4a2a1e', { rim: '#ffb27d', seeds: 80 }));
kind('Purple coneflower', 'Echinacea purpurea', DS, 'A spiky dome sits above long petals.', 'magenta rose plum blush violet white coral lavender tangerine magenta', day(12, .25, .45, .4, .34, '#c8612a', { seeds: 110, cone: true, teeth: 2 }));
kind('Black-eyed Susan', 'Rudbeckia hirta', DS, 'A very dark raised centre.', 'gold tangerine lemon apricot scarlet gold burgundy lemon coral gold', day(13, .3, .55, .65, .3, '#4a2c20', { seeds: 100, cone: true }));
kind('Cosmos', 'Cosmos bipinnatus', DS, 'Eight broad petals with toothed ends.', 'rose blush magenta white crimson lavender coral plum apricot peach', day(8, .5, .9, .28, .2, '#e8b020', { teeth: 3, veins: 5, seeds: 44 }));
kind('China aster', 'Callistephus chinensis', DS, 'Masses of very thin petals.', 'violet lavender indigo magenta blush white sky plum rose cobalt', day(34, .09, .5, .4, .22, '#eab52a', { veins: 1, seeds: 60 }));
kind('Blanket flower', 'Gaillardia aristata', DS, 'Notched petals round a domed centre.', 'scarlet tangerine crimson gold coral burgundy apricot lemon rose scarlet', day(13, .3, 1.2, .25, .26, '#7a2a24', { teeth: 3, rim: '#f4c02c' }));
kind('Treasure flower', 'Gazania rigens', DS, 'Striped petals that glow from the middle.', 'tangerine gold scarlet rose lemon apricot magenta coral white crimson', day(16, .24, .8, .7, .28, '#5a3418', { veins: 5, rim: '#f0a81c' }));

const many = (rings, a, b, x = {}) => ({ head: 'rosette', o: { rings, a, b, ...x } });
kind('Garden rose', 'Rosa centifolia', RS, 'Start with the tight curl, then open the petals out.', 'crimson blush scarlet ivory rose peach lemon burgundy coral lavender', many([[3, .36, .36], [5, .52, .48], [5, .68, .62], [6, .84, .72], [7, 1, .76]], .75, .25, { bend: 14, veins: 3 }));
kind('Peony', 'Paeonia lactiflora', RS, 'Ruffled edges on every petal.', 'blush rose ivory magenta peach crimson white coral lavender burgundy', many([[5, .38, .28], [7, .54, .36], [7, .72, .46], [8, .88, .54], [8, 1, .6]], .9, .25, { ruf: .06, rf: 3.5, eye: '#f2c230' }));
kind('Camellia', 'Camellia japonica', RS, 'Neat rounded petals in tidy layers.', 'rose crimson white blush scarlet coral magenta peach ivory burgundy', many([[5, .42, .36], [6, .62, .46], [7, .82, .52], [8, 1, .56]], .65, .28, { eye: '#f0b820', notch: .08 }));
kind('Ranunculus', 'Ranunculus asiaticus', RS, 'Dozens of thin cupped petals.', 'tangerine blush gold white rose scarlet plum apricot lemon coral', many([[6, .28, .24], [8, .42, .28], [9, .56, .32], [11, .7, .34], [12, .85, .36], [13, 1, .36]], .75, .25, { eye: '#8aa04e', veins: 1 }));
kind('Carnation', 'Dianthus caryophyllus', RS, 'Zigzag edges, like cut with pinking shears.', 'rose crimson white blush coral magenta peach scarlet lavender ivory', many([[5, .4, .34], [7, .6, .38], [8, .8, .42], [9, 1, .46]], 1.4, .24, { teeth: 6, ruf: .03 }));
kind('Decorative dahlia', 'Dahlia pinnata', RS, 'Ring after ring of pointed petals.', 'magenta scarlet tangerine plum blush gold burgundy coral white violet', many([[8, .3, .2], [10, .46, .22], [13, .62, .22], [15, .8, .23], [17, 1, .23]], .6, .9, { eye: '#e8b020', veins: 2 }));
kind('Pompon chrysanthemum', 'Chrysanthemum indicum', RS, 'Narrow petals that curl in towards the middle.', 'gold lemon tangerine plum white rose burgundy apricot lavender coral', many([[9, .3, .14], [12, .48, .15], [15, .66, .15], [18, .84, .15], [20, 1, .15]], .55, .4, { eye: '#d8a020', bend: 34, veins: 1 }));
kind('Zinnia', 'Zinnia elegans', RS, 'Flat layered petals with round ends.', 'scarlet tangerine magenta coral gold rose violet crimson white apricot', many([[10, .46, .24], [11, .64, .27], [12, .82, .28], [13, 1, .28]], 1, .3, { eye: '#e8a81c', notch: .05 }));
kind('African marigold', 'Tagetes erecta', RS, 'A dense ball of frilled petals.', 'tangerine gold lemon apricot scarlet tangerine gold coral lemon ivory', many([[7, .32, .28], [9, .5, .32], [11, .68, .34], [12, .84, .36], [13, 1, .36]], 1.1, .22, { ruf: .08, rf: 4, veins: 1, eye: '#d8901c' }));
kind('Lisianthus', 'Eustoma grandiflorum', RS, 'Soft twisting petals.', 'violet white lavender blush plum rose ivory indigo magenta peach', many([[3, .52, .48], [5, .74, .58], [5, 1, .68]], .95, .35, { bend: 28, eye: '#c8c04a', veins: 5 }));

const cup = (n, w, a, b, x = {}) => ({ head: 'cup', o: { n, w, a, b, centre: '#8a9a44', ...x } });
kind('Field poppy', 'Papaver rhoeas', CU, 'Four crinkled petals and a crown in the middle.', 'scarlet crimson coral tangerine rose white blush plum apricot gold', cup(4, 1.2, .8, .25, { ruf: .035, rf: 4, pod: true, anther: '#2c2234', stamens: 34, back: true }));
kind('Poppy anemone', 'Anemone coronaria', CU, 'A dark button with a halo of dark stamens.', 'violet crimson white magenta cobalt rose scarlet lavender blush plum', cup(6, .76, .7, .3, { centre: '#2a2440', anther: '#3a2c58', stamens: 40, back: true }));
kind('Hibiscus', 'Hibiscus rosa-sinensis', CU, 'A long column reaches out from the middle.', 'scarlet rose gold coral magenta white tangerine blush crimson apricot', cup(5, .98, 1, .26, { column: true, ruf: .045, rf: 5, eyecol: '#a8182e', veins: 7 }));
kind('Cherry blossom', 'Prunus serrulata', CU, 'Each petal has a notch at the tip.', 'blush white rose peach ivory blush lavender coral white rose', cup(5, .82, .9, .25, { notch: .16, stamens: 26, reach: .55 }));
kind('Magnolia', 'Magnolia grandiflora', CU, 'Big waxy petals.', 'white ivory blush peach rose white lavender plum ivory lemon', cup(6, .72, .7, .55, { centre: '#c8985a', anther: '#d8506a', back: true }));
kind('Wild rose', 'Rosa canina', CU, 'Five heart-shaped petals.', 'blush rose white peach coral magenta ivory crimson blush apricot', cup(5, 1, 1.1, .24, { notch: .12, stamens: 40, reach: .46 }));
kind('Clematis', 'Clematis patens', CU, 'Pointed petals with a bar down each.', 'violet lavender indigo magenta white plum sky rose cobalt blush', cup(7, .52, .7, .8, { anther: '#8a3a68', stamens: 30, reach: .44 }));
kind('Petunia', 'Petunia hybrida', CU, 'Round soft petals with dark veins.', 'magenta violet rose indigo white crimson plum blush lavender coral', cup(5, 1.15, 1.1, .2, { ruf: .02, rf: 3, veins: 7, stamens: 7, reach: .26 }));
kind('California poppy', 'Eschscholzia californica', CU, 'Silky fan-shaped petals.', 'tangerine gold apricot scarlet lemon tangerine rose ivory coral gold', cup(4, 1.25, 1.5, .2, { veins: 9, anther: '#e8701c', stamens: 22 }));

kind('Tiger lily', 'Lilium lancifolium', LB, 'Freckles near the middle and very long stamens.', 'tangerine scarlet coral gold rose white apricot crimson magenta lemon', { head: 'star', o: { w: .5, a: .75, b: .85, spots: 9, bend: 10 } });
kind('Stargazer lily', 'Lilium orientalis', LB, 'Crinkled edges and a pale throat.', 'rose magenta white blush crimson peach ivory coral plum lemon', { head: 'star', o: { w: .56, a: .8, b: .8, spots: 7, ruf: .035, rf: 6, anther: '#8a3418' } });
kind('Daylily', 'Hemerocallis fulva', LB, 'Six long petals that curve.', 'gold tangerine apricot scarlet lemon plum coral burgundy peach rose', { head: 'star', o: { w: .42, a: .9, b: .65, bend: 22, throat: '#f8e06a' } });
kind('Moth orchid', 'Phalaenopsis amabilis', LB, 'Two wide wings and three sepals.', 'white magenta blush violet lemon rose ivory plum lavender coral', { head: 'orchid', o: { wing: .7, lip: .4, lipcol: '#e8a0c4', spots: 3 } });
kind('Bearded iris', 'Iris germanica', LB, 'Three petals stand up and three hang down.', 'violet indigo lavender gold white plum sky burgundy peach cobalt', { head: 'iris', o: {} });
kind('Parrot tulip', 'Tulipa gesneriana', LB, 'Ragged, feathery edges.', 'scarlet tangerine magenta gold rose crimson plum coral lemon blush', { head: 'tulip', o: { b: .5, teeth: 6, ruf: .04, open: 9 } });
kind('Lady tulip', 'Tulipa clusiana', LB, 'A slim cup with pointed petals.', 'crimson blush violet ivory gold rose scarlet white apricot magenta', { head: 'tulip', o: { b: .9, open: 2 } });
kind('Sacred lotus', 'Nelumbo nucifera', LB, 'Petals in a bowl round a flat seed cup.', 'blush rose white magenta peach lavender ivory coral lemon violet', { head: 'lotus', o: { spread: 1 }, aquatic: true });
kind('Passion flower', 'Passiflora caerulea', LB, 'A crown of threads over ten petals.', 'violet indigo sky magenta plum lavender cobalt rose crimson violet', { head: 'passion', o: { n: 64 } });
kind('Calla lily', 'Zantedeschia aethiopica', LB, 'One petal wrapped into a funnel.', 'white ivory lemon blush plum apricot coral lavender rose peach', { head: 'calla', o: {} });
kind('Bird of paradise', 'Strelitzia reginae', LB, 'Looks like a crane with an orange crest.', 'tangerine gold apricot scarlet tangerine lemon coral gold tangerine scarlet', { head: 'paradise', o: { fan: 0 } });
kind('Morning glory', 'Ipomoea purpurea', LB, 'A wide trumpet with a five-pointed star.', 'cobalt violet magenta sky rose indigo plum crimson lavender blush', { head: 'trumpet', o: { n: 5 } });

const sp = x => ({ spike: x }), cl = x => ({ ball: x });
kind('Foxglove', 'Digitalis purpurea', SC, 'Speckled bells down one tall stem.', 'magenta rose white plum lavender peach violet blush coral ivory', sp({ bell: true, n: 17, r: 19, spread: 40, lobes: 3, ld: .1, neck: .42, flare: .1, spots: true }));
kind('Bluebell', 'Hyacinthoides non-scripta', SC, 'Narrow bells with curled tips.', 'cobalt indigo violet sky lavender white rose cobalt plum blush', sp({ bell: true, n: 13, r: 18, spread: 46, lobes: 4, ld: .2, sharp: true, neck: .45, flare: .2 }));
kind('English lavender', 'Lavandula angustifolia', SC, 'Tiny buds packed in whorls.', 'violet lavender indigo plum rose white magenta sky blush cobalt', sp({ bud: true, n: 60, r: 11, spread: 22 }));
kind('Delphinium', 'Delphinium elatum', SC, 'Five petals round a pale eye.', 'cobalt sky indigo violet white lavender blush plum cobalt rose', sp({ n: 26, r: 19, spread: 44, p: 5, pw: .85, eye: '#f4f0e0' }));
kind('Hollyhock', 'Alcea rosea', SC, 'Big round flowers climbing a tall stem.', 'rose crimson blush lemon white plum coral magenta peach burgundy', sp({ n: 11, r: 31, spread: 36, p: 5, pw: 1.1, pa: 1.1, pb: .25 }));
kind('Hydrangea', 'Hydrangea macrophylla', SC, 'A big ball of four-petal flowers.', 'sky lavender rose cobalt white blush violet magenta indigo ivory', cl({ n: 46, r: 25, rx: 112, ry: 92, p: 4, pw: .95, pa: .9, pb: .4 }));
kind('Common lilac', 'Syringa vulgaris', SC, 'A cone of little four-pointed stars.', 'lavender violet plum white magenta lavender blush sky rose indigo', cl({ n: 74, r: 16, rx: 80, ry: 128, p: 4, pw: .55, pa: .7, pb: .7 }));
kind('Ornamental allium', 'Allium giganteum', SC, 'A globe of stars on stalks.', 'violet plum lavender magenta white indigo rose sky lavender violet', cl({ n: 58, r: 13, rx: 108, ry: 108, p: 6, pw: .36, pa: .6, pb: 1, eye: '#8aa04e', stalks: true }));
kind('Garden geranium', 'Pelargonium hortorum', SC, 'A head of five-petal flowers.', 'scarlet rose coral crimson white blush magenta apricot tangerine plum', cl({ n: 27, r: 27, rx: 100, ry: 74, p: 5, pw: .9, pa: 1, pb: .28, stalks: true }));
kind('Forget-me-not spray', 'Myosotis sylvatica', SC, 'Tiny round petals with a yellow eye.', 'sky cobalt sky blush lavender white indigo sky rose violet', cl({ n: 44, r: 16, rx: 118, ry: 82, p: 5, pw: .95, pa: 1, pb: .25, stalks: true }));

if (KINDS.length !== 50) throw Error('showpiece flowers: ' + KINDS.length);

/* ---------- ten ways to set each one out ---------- */
/* hx, hy: where the bloom sits; R: its size; rot and k: how it is turned and tipped; bud / twin: a companion; leaves: how many and how broad */
const SET = [
  { name: 'portrait', hx: 200, hy: 162, R: 122, rot: 0, k: 1, leaves: 2, lw: 1 },
  { name: 'with a bud', hx: 178, hy: 158, R: 112, rot: -8, k: .94, bud: 1, leaves: 2, lw: .9 },
  { name: 'leaning left', hx: 190, hy: 160, R: 118, rot: -24, k: .82, leaves: 3, lw: .85 },
  { name: 'leaning right', hx: 212, hy: 160, R: 118, rot: 24, k: .82, leaves: 3, lw: 1.1 },
  { name: 'pair of blooms', hx: 172, hy: 148, R: 102, rot: -10, k: .92, twin: 1, leaves: 1, lw: 1 },
  { name: 'tipped back', hx: 200, hy: 162, R: 126, rot: 7, k: .68, leaves: 3, lw: 1 },
  { name: 'bud on the left', hx: 222, hy: 158, R: 112, rot: 12, k: .9, bud: -1, leaves: 2, lw: 1.15 },
  { name: 'in full leaf', hx: 200, hy: 140, R: 104, rot: -4, k: .9, leaves: 5, lw: .92 },
  { name: 'close up', hx: 200, hy: 186, R: 156, rot: 15, k: .96, leaves: 1, lw: 1.2 },
  { name: 'posy', hx: 200, hy: 140, R: 98, rot: 4, k: .88, twin: -1, bud: 1, leaves: 2, lw: .85 },
];

function scene(S, K, i) {
  const V = SET[i], c = HUES[K.colours[i]], green = LEAF[(i + K.name.length) % 5]; S.wob = .3;
  const place = (x, y, R, rot, k, col, extra) => { const n = S.items.length, co = Math.cos(rot * DEG), si = Math.sin(rot * DEG); HEAD[K.head](S, R, col, { ...K.o, ...extra }); S.turn(n, ([px, py]) => { const v = py * k; return [x + px * co - v * si, y + px * si + v * co]; }); };
  const foliage = (stemPts, count) => { const at = t => stemPts[Math.round(t * (stemPts.length - 1))]; range(count).forEach(j => { const t = .5 + .34 * j / Math.max(1, count - 1) + (count === 1 ? .14 : 0), [x, y] = at(Math.min(.86, t)), s = (j + i) % 2 ? 1 : -1; leaf(S, x, y, s * (48 + (j * 17 + i * 7) % 26), 112 - j * 6 + (i % 3) * 8, (50 + (K.name.length % 4) * 6) * V.lw, { bend: s * (10 + (i % 4) * 6), fill: j % 2 ? dark(green, .1) : green, ser: K.group === LB ? 0 : 7 + K.name.length % 5, sd: .09, sv: 4 + (i % 3) }); }); };
  if (K.spike || K.ball) {
    const cx = 200 + (i % 5 - 2) * 9;
    if (K.spike) {
      const o = K.spike, o2 = { ...o, n: Math.round(o.n * (.82 + (i % 4) * .1)), spread: o.spread * (.85 + (i % 3) * .15) };
      spire(S, cx, 24, 330 - (i % 3) * 16, o2, c);
      if (V.twin || V.bud) spire(S, cx + (V.twin || V.bud) * 108, 120, 340, { ...o2, n: Math.round(o2.n * .6), r: o2.r * .82, spread: o2.spread * .7 }, c);
      const pts = stalk(S, [[cx, 40], [cx + 10, 180], [cx - 4, 330], [cx + (i % 3 - 1) * 14, 480]], 8);
      if (V.twin || V.bud) stalk(S, [[cx + (V.twin || V.bud) * 108, 140], [cx + (V.twin || V.bud) * 70, 340], [cx, 450]], 6, false);
      foliage(pts.slice(Math.floor(pts.length * .35)), V.leaves + 1);
    } else {
      const o = K.ball, s = V.R / 122, n = Math.round(o.n * (.85 + (i % 4) * .09)), rx = o.rx * s, ry = o.ry * s * (.86 + V.k * .14);
      cluster(S, cx, V.hy + 10, rx, ry, n, o.r * s, c, o, o.stalks);
      if (V.twin || V.bud) cluster(S, cx + (V.twin || V.bud) * rx * 1.15, V.hy + ry * .95, rx * .5, ry * .5, Math.round(n * .3), o.r * s * .8, c, o, o.stalks);
      const pts = stalk(S, [[cx, V.hy + ry * (o.stalks ? 1.3 : .5)], [cx + (i % 2 ? 14 : -14), 370], [cx + (i % 3 - 1) * 10, 485]], 9);
      foliage(pts, V.leaves + 1);
    }
    return;
  }
  const x = V.hx, y = V.hy, R = V.R, droop = K.head === 'calla' ? R * .7 : K.head === 'tulip' ? R * .5 : K.head === 'paradise' ? R * .2 : K.head === 'lotus' ? R * .16 : R * .1;
  const dx = K.head === 'paradise' ? -R * .25 : 0, rot = ['tulip', 'calla', 'paradise', 'lotus', 'iris'].includes(K.head) ? V.rot * .45 : V.rot, k = ['tulip', 'calla', 'paradise', 'lotus', 'iris'].includes(K.head) ? 1 - (1 - V.k) * .25 : V.k;
  const extra = K.head === 'daisy' ? { n: K.o.n + (i % 4) - 1 } : K.head === 'paradise' ? { fan: (i - 4) * 3 } : K.head === 'passion' ? { n: K.o.n - (i % 4) * 4 } : K.head === 'tulip' ? { open: K.o.open + (i % 5) * 3 } : K.head === 'lotus' ? { spread: .86 + (i % 5) * .07 } : K.head === 'orchid' ? { spots: (K.o.spots + i) % 6, wing: K.o.wing - (i % 3) * .05 } : {};
  place(x + dx, y, R, rot, k, c, extra);
  if (V.twin) place(x + V.twin * R * 1.3, y + R * 1.2, R * .62, V.twin * 30, .8, mix(c, '#ffffff', .12), extra);
  const under = ['tulip', 'calla', 'iris'].includes(K.head);
  if (under && K.head !== 'iris') sepals(S, x, y + droop, 180, 3, R * .24, R * .12, 90);
  else if (!['lotus', 'paradise', 'star', 'orchid', 'iris'].includes(K.head)) sepals(S, x, y + droop * 2, 180, 5, R * (K.head === 'cup' ? .7 : .95), R * .2, 170);
  const foot = [x + (i % 3 - 1) * 16, 486], P = [[x, y + droop], [x + (i % 2 ? 16 : -16), (y + droop + 486) / 2], foot];
  const pts = stalk(S, P, K.aquatic ? 9 : 10, !K.aquatic && K.head !== 'calla' && K.head !== 'tulip');
  if (V.twin) stalk(S, [[x + V.twin * R * 1.3, y + R * 1.25], [x + V.twin * R * .8, y + R * 2], foot], 7, false);
  if (V.bud) { const bx = x + V.bud * Math.max(96, R * .95), by = Math.max(y + R * 1.05, 268); bud(S, bx, by, V.bud * 22, R * .95, c); stalk(S, [[bx, by], [bx - V.bud * 26, by + 66], [foot[0], 455]], 5, false); }
  if (K.aquatic) {
    for (let j = 0; j < 1 + (V.leaves > 2 ? 1 : 0); j++) { const px = j ? 108 : 250 - (i % 4) * 30, py = 420 + j * 36, rx = 122 - j * 38, rim = S.add(scallop(0, 0, rx, 11 + i % 5, 4).map(([u, v]) => [px + u, py + v * .34]), { say: j ? 'A second pad' : 'A round lily pad', hint: 'A wide flat oval with a wavy edge.', fill: j ? dark(green, .1) : green }); for (let q = 0; q < 14; q++) S.ln([[px, py], [px + Math.sin((q * 25.7 + i * 9) * DEG) * rx * .86, py - Math.cos((q * 25.7 + i * 9) * DEG) * rx * .29]], { on: rim, w: .45, say: q ? undefined : 'Veins of the pad', hint: 'All from the middle.' }); }
    for (let j = 0; j < 4; j++) S.ln(spline([[46 + j * 82, 474 + (j % 2) * 9], [72 + j * 82, 466 + (j % 2) * 9], [100 + j * 82, 474 + (j % 2) * 9]]), { z: -9000, w: .6, say: j ? undefined : 'Ripples on the water', hint: 'Short gentle curves.' });
  } else if (K.head === 'iris' || K.head === 'tulip' || K.head === 'calla' || K.head === 'paradise') {
    range(1 + Math.min(3, V.leaves)).forEach(j => { const s = j % 2 ? 1 : -1; leaf(S, foot[0] + s * 6 * j, 486, s * (14 + j * 9 + i % 4 * 3), 250 - j * 34 + (i % 3) * 12, (44 - j * 4) * V.lw * (K.head === 'calla' ? 1.5 : 1), { ser: 0, sv: 3, bend: s * (8 + i % 5 * 3), fill: j % 2 ? dark(green, .1) : green, say: 'A tall blade leaf' }); });
  } else foliage(pts, V.leaves);
}

KINDS.forEach(K => {
  const slug = K.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  SET.forEach((V, i) => FLOWERS.push({ id: `show-${slug}-${i + 1}`, name: `${K.name}, ${K.colours[i]}, ${V.name}`, latin: K.latin, group: K.group, size: 30, tip: K.tip, draw: S => scene(S, K, i) }));
});
}

;return FLOWERS; });
