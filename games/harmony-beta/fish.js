/* 500 ways to draw a fish. Uses the tools in sketch.js; same format as flowers.js.
   Load after sketch.js and before app.js. Entries are added to the end of FLOWERS if it exists,
   and are always available on their own as FISH_DRAWINGS. */
(() => {
const OUT = [];
const mkr = seed => { let s = 7; for (const c of String(seed)) s = (Math.imul(s, 31) + c.charCodeAt(0)) >>> 0; const f = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f(); return f; };

/* name, sun, sun shade, moon, moon shade, sky, night, land, land dark, water, accent */
/* ---------- a small painter: later shapes hide the lines behind them ---------- */
const M = (P, x, y, s = 1, a = 0) => { const c = Math.cos(a * DEG), n = Math.sin(a * DEG); return P.map(([u, v]) => [x + (u * c - v * n) * s, y + (u * n + v * c) * s]); };
const close = P => [...P, P[0]];
const circ = (x, y, rx, ry = rx) => ell(x, y, rx, ry);
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];
const smooth = P => spline(P, 8);
const star = (x, y, R, n = 5, q = .45) => range(2 * n + 1).map(i => polar(x, y, i * 180 / n, i % 2 ? R * q : R));
function Page() {
  const items = [], steps = []; let cur;
  const P = {
    step(say, hint) { cur = { say, hint, it: [] }; steps.push(cur); return P; },
    shape(pts, fill, w = .9) { const o = { pts, fill, w, z: items.length }; items.push(o); cur.it.push(o); return P; },
    line(pts, w = .8) { const o = { pts, w, z: items.length }; items.push(o); cur.it.push(o); return P; },
    dot(x, y, w = 2) { const o = { dot: [x, y], w, z: items.length }; items.push(o); cur.it.push(o); return P; },
    /* colour only, no line of its own */
    wash(pts, fill) { items.push({ pts, fill, z: items.length }); return P; },
    /* drawn now, but tucked behind the shape `a` */
    under(a, pts, fill, w = .9) { const o = { pts, fill, w, z: a.z - .5 + items.length * 1e-4 }; items.push(o); cur.it.push(o); return P; },
    last: () => items[items.length - 1],
    finish() {
      const solids = items.filter(o => o.fill).sort((a, b) => a.z - b.z); solids.forEach(o => o.bb ||= bbox(o.pts));
      const seen = (z, x, y) => !solids.some(o => o.z > z && x > o.bb[0] && x < o.bb[2] && y > o.bb[1] && y < o.bb[3] && inside(o.pts, x, y));
      const draw = o => {
        if (o.dot) return seen(o.z, ...o.dot) ? [{ d: `M${r1(o.dot[0])} ${r1(o.dot[1])}l.1 .1`, l: 3, w: o.w, dot: true }] : [];
        const segs = []; let run = null, prev = o.pts[0];
        o.pts.forEach((b, i) => { const a = prev, n = i ? Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.5)) : 1; for (let j = 1; j <= n; j++) { const q = [lerp(a[0], b[0], j / n), lerp(a[1], b[1], j / n)]; if (seen(o.z, ...q)) { if (!run) segs.push(run = []); run.push(q); } else run = null; } prev = b; });
        return segs.filter(s => s.length > 1 && len(s) > 2).map(s => ({ d: 'M' + s.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L'), l: Math.max(3, len(s)), w: o.w }));
      };
      return { steps: steps.map(s => ({ say: s.say, hint: s.hint, guide: false, lines: s.it.flatMap(draw) })).filter(s => s.lines.length), fills: solids.map(o => ({ d: 'M' + o.pts.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L') + 'Z', c: o.fill })), grads: [] };
    }
  };
  return P;
}


/* name, main, second, third, water, deep water, sand, weed */
const PAL = [['Golden', '#ffb52e', '#ff7a1f', '#fff1c2', '#bfe6f6', '#2f7fa8', '#f0d49a', '#4f9d5d'], ['Coral', '#ff7f6a', '#d9486a', '#ffe3da', '#c9eef2', '#2c6f95', '#eec9a0', '#3f8f76'], ['Lemon', '#ffe24a', '#f2a51a', '#fffbe0', '#c4ecfa', '#2a6fb0', '#e8d9a8', '#6ba846'], ['Ocean', '#3f9fdc', '#1f5f9e', '#d6efff', '#d3f1f4', '#1d4f7c', '#e9d3a6', '#2f8a6a'], ['Mint', '#5fd0a8', '#2a9078', '#e2fbf0', '#d2ecfb', '#27607a', '#f2dcb0', '#7aa83c'], ['Berry', '#d95f9b', '#8c3a86', '#ffe0f0', '#cfe8fa', '#3a4f8c', '#ecd0b0', '#4c9468'], ['Lavender', '#a993e8', '#6a55b8', '#efe9ff', '#c8edf4', '#346a93', '#efd8ae', '#58a06c'], ['Ruby', '#e8483f', '#a82438', '#ffd9c9', '#c6e7f7', '#245b86', '#e6c893', '#3d8b52'], ['Silver', '#b9c8d6', '#71879e', '#eef4f8', '#c2e9ee', '#22617d', '#e4d2ac', '#5b9a62'], ['Tangerine', '#ff9326', '#e05a12', '#fff0dc', '#bfeaf2', '#1f6a8f', '#f3d9a2', '#54a05a']];
const INK = '#2b2b3a', WHITE = '#ffffff';

/* ---------- a fish is built from a top line and a bottom line, so patterns fit inside it ---------- */
const SHAPES = {
  oval: [200, 62, 58, .95, .75, .2], round: [160, 82, 82, .95, .55, .16], slim: [240, 40, 36, 1, .8, .2], tall: [150, 105, 100, 1, .9, .13],
  chubby: [185, 78, 72, 1.5, .6, .17], torpedo: [240, 54, 46, 1.2, .95, .1], egg: [180, 70, 70, 1.35, .7, .2], flat: [190, 90, 62, .9, .7, .15], hump: [200, 90, 48, 1.15, .75, .18]
};
function Fish(shape, x, y, s = 1, d = 1) {
  const [L, ht, hb, a, b, ped] = SHAPES[shape];
  const f = u => { u = Math.min(1, Math.max(0, u)); return Math.max(Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(u, a))), b), u < .5 ? ped : 0); };
  const F = { L, ht, hb, s, d, x, y, at: (u, v) => [x + (u - .5) * L * s * d, y + v * s], top: u => -ht * f(u), bot: u => hb * f(u) };
  F.p = (u, k) => F.at(u, k < 0 ? -k * F.top(u) : k * F.bot(u)); /* k: -1 top edge, 0 middle, 1 bottom edge */
  F.outline = () => close([...range(46).map(i => F.p(i / 45, -1)), ...range(46).map(i => F.p(1 - i / 45, 1))]);
  return F;
}
const rel = (F, u, v, pts) => pts.map(([a, b]) => { const q = F.at(u, v); return [q[0] + a * F.s * F.d, q[1] + b * F.s]; });
const TAILS = {
  fan: ['a fan tail', [[4, -9], [-38, -46], [-55, -40], [-48, 0], [-55, 40], [-38, 46], [4, 9]]],
  fork: ['a forked tail', [[4, -9], [-30, -30], [-62, -52], [-48, -18], [-34, 0], [-48, 18], [-62, 52], [-30, 30], [4, 9]]],
  round: ['a round tail', [[4, -10], [-24, -36], [-48, -28], [-56, 0], [-48, 28], [-24, 36], [4, 10]]],
  moon: ['a curved tail', [[4, -8], [-26, -30], [-50, -62], [-36, -20], [-30, 0], [-36, 20], [-50, 62], [-26, 30], [4, 8]]],
  flowing: ['a long flowing tail', [[4, -9], [-28, -50], [-74, -68], [-64, -30], [-86, -4], [-56, 8], [-82, 58], [-40, 56], [-14, 28], [4, 9]]],
  heart: ['a heart tail', [[4, -6], [-16, -36], [-44, -40], [-55, -16], [-36, 0], [-55, 16], [-44, 40], [-16, 36], [4, 6]]],
  lyre: ['a lyre tail', [[4, -9], [-34, -28], [-82, -58], [-46, -22], [-42, 0], [-46, 22], [-82, 58], [-34, 28], [4, 9]]],
  spade: ['a pointed tail', [[4, -9], [-28, -34], [-48, -24], [-72, 0], [-48, 24], [-28, 34], [4, 9]]]
};
const tail = (P, body, F, kind, col) => { const T = TAILS[kind], pts = rel(F, .03, 0, T[1]); P.step(`Add ${T[0]}`, 'It joins the thin end of the body.').under(body, close(spline(pts, 5)), col); P.step('Lines in the tail', 'Light strokes spreading outwards.'); [-.55, 0, .55].forEach(k => P.line(rel(F, .03, 0, [[-8, k * 10], [-36, k * 44]]), .5)); };
const DORSAL = {
  round: (F) => spline([F.p(.3, -.9), F.p(.42, -1.45), F.p(.62, -1.35), F.p(.7, -.9)], 8),
  sharp: (F) => [F.p(.38, -.9), rel(F, .34, F.top(.34) - 52, [[0, 0]])[0], F.p(.66, -.9)],
  spiky: (F) => [F.p(.25, -.9), ...range(5).flatMap(i => [rel(F, .24 + i * .1, F.top(.28 + i * .1) - 34, [[0, 0]])[0], F.p(.33 + i * .1, -1.08)]), F.p(.75, -.9)],
  sail: (F) => spline([F.p(.28, -.9), rel(F, .18, F.top(.4) - 62, [[0, 0]])[0], rel(F, .5, F.top(.5) - 55, [[0, 0]])[0], F.p(.74, -.9)], 8),
  long: (F) => spline([F.p(.14, -.9), F.p(.2, -1.55), F.p(.5, -1.38), F.p(.78, -.9)], 8),
  whip: (F) => spline([F.p(.45, -.9), rel(F, .4, F.top(.45) - 60, [[0, 0]])[0], rel(F, .02, F.top(.45) - 78, [[0, 0]])[0], rel(F, .34, F.top(.4) - 30, [[0, 0]])[0], F.p(.62, -.9)], 8)
};
const fins = (P, body, F, kind, col) => { P.step('The fin on its back', 'Start and finish on the body line.').under(body, close(DORSAL[kind](F)), col); P.step('A fin underneath', 'Smaller than the top one.').under(body, close(spline([F.p(.3, .85), F.p(.3, 1.5), F.p(.45, 1.38), F.p(.56, .85)], 8)), col); };
const sideFin = (P, F, col, big = 1) => { P.step('A little side fin', 'A leaf shape behind the head.'); P.shape(close(spline(rel(F, .62, F.bot(.6) * .25, [[0, -4], [-22 * big, -6 * big], [-36 * big, 16 * big], [-14 * big, 18 * big], [0, 8]]), 6)), col); P.line(rel(F, .62, F.bot(.6) * .25, [[-4, 2], [-26 * big, 9 * big]]), .5); };
const eye = (P, q, r, kind) => { if (kind === 'sleepy') { P.line(spline([[q[0] - r, q[1]], [q[0], q[1] + r * .8], [q[0] + r, q[1]]], 8), 1.1); return; } if (kind === 'happy') { P.line(spline([[q[0] - r, q[1] + 2], [q[0], q[1] - r * .8], [q[0] + r, q[1] + 2]], 8), 1.1); return; } P.shape(circ(q[0], q[1], r), WHITE, .8); P.shape(circ(q[0] + r * .15, q[1], r * .55), INK, .6); P.wash(circ(q[0] + r * .35, q[1] - r * .25, r * .18), WHITE); };
const MOUTH = ['smile', 'oh', 'pout', 'grin'];
const face = (P, F, mouth = 'smile', look = 'open', cheek = false) => {
  P.step('The eye', 'Put it near the front, above the middle.'); eye(P, F.p(.8, -.38), (F.L > 150 ? 13 : 10) * F.s * Math.min(1, F.ht / 55), look);
  P.step('The gill', 'A curve that separates the head from the body.').line(spline([F.p(.68, -.78), F.p(.62, 0), F.p(.68, .78)], 10), .9);
  P.step('The mouth', 'Small, right at the nose.'); const m = F.p(.93, .25), k = F.s, d = F.d;
  if (mouth === 'smile') P.line(spline([F.p(.985, .12), [m[0] - 6 * k * d, m[1] + 6 * k], [m[0] - 17 * k * d, m[1] + 1 * k]], 8), 1.1);
  if (mouth === 'oh') P.shape(circ(m[0] - 2 * k * d, m[1], 5 * k, 7 * k), '#8c2f3c', .7);
  if (mouth === 'pout') P.shape(close(spline(rel(F, .975, 0, [[-4, -8], [11, -6], [5, 2], [11, 9], [-4, 11]]), 6)), '#f58f8f', .8);
  if (mouth === 'grin') P.shape(close([...spline([F.p(.99, .1), [m[0] - 20 * k * d, m[1] - 2 * k]], 6), ...spline([[m[0] - 20 * k * d, m[1] - 2 * k], [m[0] - 8 * k * d, m[1] + 11 * k], F.p(.99, .1)], 8)]), '#8c2f3c', .8);
  if (cheek) { P.step('A rosy cheek', 'A soft oval under the eye.'); P.shape(circ(...F.p(.77, .15), 9 * k, 6 * k), '#f58f8f', .4); }
};
const chord = (F, u, bend = 0) => spline([F.p(u, -.96), F.at(u + bend, (F.top(u) + F.bot(u)) / 2), F.p(u, .96)], 10);
const band = (F, u0, u1, bend) => close([...chord(F, u0, bend), ...chord(F, u1, bend).reverse()]);
const PAT = {
  stripes: ['with stripes', (P, F, c) => { P.step('Stripes', 'Curve them the same way as the gill.'); [.17, .34, .5].forEach(u => P.shape(band(F, u, u + .08, .04), c[2], .7)); }],
  bands: ['with three wide bands', (P, F, c) => { P.step('Wide bands', 'Two curves for each band.'); [.1, .38, .66].forEach(u => P.shape(band(F, u, u + .1, .05), c[3], .9)); }],
  spots: ['with spots', (P, F, c, r) => { P.step('Spots', 'Different sizes, none touching.'); const got = []; for (let k = 0; k < 300 && got.length < 11; k++) { const u = .14 + r() * .44, v = r() * 1.3 - .65, q = F.p(u, v), z = (5 + r() * 8) * F.s; if (got.every(g => Math.hypot(g[0] - q[0], g[1] - q[1]) > g[2] + z + 3) && z < Math.abs(F.top(u)) * F.s * (1 - Math.abs(v)) * 1.1) { got.push([...q, z]); P.shape(circ(...q, z), c[2], .7); } } }],
  scales: ['with scales', (P, F) => { P.step('Scales', 'Rows of small half circles.'); const z = 17 * F.s; for (let i = 0; i < 9; i++) for (let j = -5; j <= 5; j++) { const u = .12 + i * z * .85 / (F.L * F.s), q = F.at(u, (j * 17 + (i % 2) * 8.5)), rv = (q[1] - F.y) / F.s; if (u < .6 && rv > F.top(u) * .8 && rv < F.bot(u) * .8) P.line(range(13).map(k => { const a = (90 + k * 15) * DEG; return [q[0] + Math.sin(a - Math.PI / 2) * z * .5 * F.d * -1, q[1] + Math.cos(a - Math.PI / 2) * z * .5]; }), .6); } }],
  waves: ['with wavy lines', (P, F) => { P.step('Wavy lines', 'Follow the length of the body.'); [-.55, -.18, .18, .55].forEach(k => P.line(range(31).map(i => { const u = .1 + i * .017, q = F.p(u, k); return [q[0], q[1] + Math.sin(i * .8) * 5 * F.s]; }), .9)); }],
  zigzag: ['with zigzags', (P, F) => { P.step('Zigzags', 'Up and down, keeping the points even.'); [.16, .33, .5].forEach(u => P.line(range(9).map(i => F.p(u + (i % 2) * .07, -.9 + i * .225)), 1)); }],
  line: ['with a bright side stripe', (P, F, c) => { P.step('A stripe along its side', 'Two lines from head to tail.').shape(close([...range(21).map(i => F.p(.03 + i * .029, -.2)), ...range(21).map(i => F.p(.61 - i * .029, .2))]), c[3], .8); }],
  rings: ['with ring spots', (P, F, c) => { P.step('Ring spots', 'A circle with a smaller circle inside.'); [[.22, -.1, 11], [.37, .3, 14], [.46, -.35, 16]].forEach(([u, v, z]) => { const q = F.p(u, v); P.shape(circ(...q, z * F.s), c[3], .8); P.shape(circ(...q, z * .45 * F.s), c[2], .7); }); }],
  hearts: ['with hearts', (P, F, c) => { P.step('Little hearts', 'Two bumps and a point.'); [[.2, 0, 1], [.36, -.3, 1.2], [.37, .35, 1], [.52, -.05, 1.3]].forEach(([u, v, z]) => { const q = F.p(u, v); P.shape(M([[0, 9], [-11, -1], [-9, -9], [-3, -9], [0, -4], [3, -9], [9, -9], [11, -1], [0, 9]], q[0], q[1], z * F.s), c[2], .7); }); }],
  stars: ['with stars', (P, F, c) => { P.step('Little stars', 'Five points each.'); [[.2, .05, 10], [.35, -.35, 12], [.38, .35, 11], [.52, -.02, 14]].forEach(([u, v, z]) => P.shape(star(...F.p(u, v), z * F.s), c[3], .7)); }],
  checks: ['with a diamond pattern', (P, F) => { P.step('Crossing lines', 'Slant one way, then the other.'); [1, -1].forEach(e => [.1, .22, .34, .46].forEach(u => P.line(range(17).map(i => { const t = i / 16; return F.p(u + (e > 0 ? t : 1 - t) * .14, -.9 + t * 1.8); }), .7))); }],
  spiral: ['with spirals', (P, F) => { P.step('Spirals', 'Wind outwards from the middle.'); [[.22, .05, 15], [.38, -.3, 17], [.46, .34, 15]].forEach(([u, v, z]) => { const q = F.p(u, v); P.line(range(60).map(k => polar(q[0], q[1], k * 14, k / 59 * z * F.s)), .8); }); }],
  patches: ['with patches', (P, F, c, r) => { P.step('Patches', 'Soft blobby shapes, all different.'); [[.2, -.2, 16], [.42, .15, 24], [.5, -.45, 14]].forEach(([u, v, z]) => { const q = F.p(u, v); P.shape(close(spline(range(8).map(k => polar(q[0], q[1], k * 45, z * F.s * (.65 + r() * .5))), 6).slice(0, -1)), c[2], .6); }); }],
  plain: ['', () => {}]
};
/* a whole fish: body, tail, fins, face, pattern */
function fish(P, F, c, r, o = {}) {
  const main = o.col || c[1], fc = o.fin || c[2];
  P.step(o.say || 'The body', o.hint || 'One curve for the back and one for the tummy.').shape(F.outline(), main); const body = P.last();
  tail(P, body, F, o.tail || 'fan', fc); fins(P, body, F, o.dorsal || 'round', fc);
  if (o.pat) PAT[o.pat][1](P, F, c, r);
  if (o.extra) o.extra(P, F, c, r, body);
  face(P, F, o.mouth, o.look, o.cheek); sideFin(P, F, fc, o.side || 1);
  return body;
}
/* a small quick fish for scenes */
function mini(P, c, x, y, s, d, col, fin, shape = 'oval', pat) {
  const F = Fish(shape, x, y, s, d); P.step('A little fish', 'Body first, then a tail and an eye.').shape(F.outline(), col); const body = P.last();
  P.under(body, close(spline(rel(F, .03, 0, TAILS.fan[1]), 5)), fin); if (pat) { P.line(chord(F, .42, .05), .8); P.line(chord(F, .55, .05), .8); }
  eye(P, F.p(.8, -.3), Math.max(3.5, 14 * s), 'open'); P.line(spline([F.p(.98, .15), F.p(.9, .35), F.p(.84, .2)], 6), .8);
}
const bubbles = (P, r, n, x0 = 45, x1 = 355, y0 = 70, y1 = 160) => { P.step('Bubbles', 'Little circles of different sizes.'); const got = []; for (let k = 0; k < 200 && got.length < n; k++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), z = 4 + r() * 8; if (got.every(g => Math.hypot(g[0] - x, g[1] - y) > g[2] + z + 4)) { got.push([x, y, z]); P.shape(circ(x, y, z), '#eafaff', .6); } } };
const frame = (P, col) => P.step('A frame for the picture', 'Everything else goes inside it.').shape(rect(20, 48, 380, 452), col);
const sand = (P, c, y = 400, ph = 0) => P.step('The sandy floor', 'One gentle wavy line.').shape(close([...range(61).map(i => [20 + i * 6, y + Math.sin((i * 6 + ph) / 45) * 9]), [380, 452], [20, 452]]), c[6]);
const weed = (P, c, x, base, h, ph = 0) => { const L = range(17).map(i => { const t = i / 16; return [x + Math.sin(t * 7 + ph) * 9 - 7 * (1 - t), base - h * t]; }), R = range(17).map(i => { const t = 1 - i / 16; return [x + Math.sin(t * 7 + ph) * 9 + 7 * (1 - t), base - h * t]; }); P.step('Seaweed', 'Two wiggly lines that meet at the tip.').shape(close([...L, ...R]), c[7]); };
const coral = (P, x, y, s, col) => { P.step('Coral', 'Rounded fingers branching upwards.').shape(M(close(spline([[-9, 0], [-12, -30], [-32, -42], [-34, -62], [-24, -66], [-20, -50], [-8, -44], [-9, -70], [0, -84], [9, -70], [8, -40], [20, -50], [22, -68], [32, -68], [34, -48], [12, -24], [9, 0]], 5)), x, y, s), col); };
const rock = (P, x, y, s) => P.step('A rock', 'A lumpy half circle.').shape(M(close(spline([[-30, 4], [-26, -14], [-8, -24], [14, -20], [30, -6], [32, 4]], 6)), x, y, s), '#8d8fa3');
const shell = (P, x, y, s, col) => { P.step('A shell', 'A fan with lines.').shape(M(close([...range(9).map(i => polar(0, 0, -80 + i * 20, 22 + (i % 2) * 3)), [6, 4], [-6, 4]]), x, y, s), col); [-45, 0, 45].forEach(a => P.line(M([[0, 0], polar(0, 0, a, 19)], x, y, s), .5)); };
const starfish = (P, x, y, s, col) => P.step('A starfish', 'Five plump points.').shape(close(star(x, y, 22 * s, 5, .5)), col);

const pick = (a, i) => a[((i % a.length) + a.length) % a.length];
const SH = Object.keys(SHAPES), TL = Object.keys(TAILS), DS = Object.keys(DORSAL), PT = Object.keys(PAT).filter(k => k !== 'plain');
const SN = { oval: 'oval', round: 'round', slim: 'slim', tall: 'tall', chubby: 'chubby', torpedo: 'speedy', egg: 'plump', flat: 'deep bellied', hump: 'high backed' };
const fitS = sh => Math.min(1, 215 / SHAPES[sh][0]);
const water = (P, c, on) => { if (on) frame(P, c[4]); };

/* 1. cute fish */
function cute(P, r, c, i) {
  const sh = pick(SH, i), t = pick(TL, i + Math.floor(i / 9)), d = i % 2 ? -1 : 1, on = i % 3 !== 0;
  water(P, c, on);
  fish(P, Fish(sh, 200 + d * 20, 260, fitS(sh) * 1.02, d), c, r, { tail: t, dorsal: pick(DS, i >> 2), mouth: pick(MOUTH, i >> 1), look: pick(['open', 'open', 'happy', 'sleepy'], i >> 3), cheek: i % 4 < 2 });
  if (i % 5 !== 2) bubbles(P, r, 3 + i % 4);
  return `${SN[sh]} fish with ${TAILS[t][0]}`;
}
/* 2. patterns */
function patterned(P, r, c, i) {
  const pat = pick(PT, i), sh = pick(['oval', 'chubby', 'egg', 'round', 'flat', 'hump'], Math.floor(i / PT.length)), d = i % 4 > 1 ? -1 : 1, on = i % 4 === 1;
  water(P, c, on);
  fish(P, Fish(sh, 200 + d * 20, 260, fitS(sh) * 1.08, d), c, r, { pat, tail: pick(TL, i + 2), dorsal: pick(DS, i >> 3), mouth: pick(MOUTH, i >> 2) });
  if (i % 3 === 0) bubbles(P, r, 4);
  return `${SN[sh]} fish ${PAT[pat][0]}`;
}
/* 3. kinds of fish */
const barbels = (P, F) => { P.step('Whiskers', 'Long curves from beside the mouth.'); [[36, -4], [30, 24], [8, 38]].forEach(([a, b]) => P.line(spline(rel(F, .92, F.bot(.92) * .3, [[0, 0], [a * .7, b * .2], [a, b + 8]]), 8), .9)); };
const teeth = (P, F) => { P.step('Sharp teeth', 'A zigzag along an open mouth.'); const q = F.p(.985, .12), d = F.d, k = F.s; P.shape(close([q, [q[0] - 46 * k * d, q[1] + 2 * k], [q[0] - 30 * k * d, q[1] + 20 * k]]), '#8c2f3c', .9); P.line(range(9).map(j => [q[0] - (4 + j * 4.8) * k * d, q[1] + (j % 2 ? 9 : 1.5) * k]), .7); };
const KINDS = [
  ['goldfish', 'egg', { tail: 'flowing', dorsal: 'sail' }, ['#ff8a1f', '#ffb347']],
  ['clownfish', 'oval', { tail: 'round', pat: 'bands' }, ['#ff7a1a', '#ff8f33']],
  ['angelfish', 'tall', { tail: 'fan', dorsal: 'whip', pat: 'stripes' }, ['#f3e9b5', '#e8c94f']],
  ['betta fish', 'oval', { tail: 'flowing', dorsal: 'long', side: 1.7 }, null],
  ['koi', 'torpedo', { tail: 'fork', pat: 'patches', extra: barbels }, ['#fff6ee', '#ffd9c2']],
  ['catfish', 'torpedo', { tail: 'round', dorsal: 'sharp', extra: barbels }, ['#8a7f6e', '#6e6457']],
  ['shark', 'torpedo', { tail: 'moon', dorsal: 'sharp', extra: teeth, mouth: 'none' }, ['#9fb2c4', '#7d93a8']],
  ['piranha', 'flat', { tail: 'fan', dorsal: 'spiky', extra: teeth, mouth: 'none' }, ['#8fa6b0', '#d9493f']],
  ['tuna', 'torpedo', { tail: 'moon', dorsal: 'sharp' }, ['#4f7fae', '#f4c63d']],
  ['salmon', 'slim', { tail: 'fork', pat: 'spots' }, ['#f49a86', '#8c9fb0']],
  ['rainbow trout', 'slim', { tail: 'fan', pat: 'line' }, ['#9dbb8a', '#c9b97a']],
  ['neon tetra', 'slim', { tail: 'fork', pat: 'line' }, ['#4fd2ee', '#c7e9f2']],
  ['butterflyfish', 'tall', { tail: 'round', dorsal: 'long', pat: 'zigzag' }, ['#ffd93b', '#ffb52e']],
  ['blue tang', 'flat', { tail: 'moon', dorsal: 'long', pat: 'waves' }, ['#2f6fe0', '#ffd93b']],
  ['guppy', 'slim', { tail: 'flowing', dorsal: 'sail' }, null],
  ['mandarin fish', 'chubby', { tail: 'spade', dorsal: 'sail', pat: 'waves' }, ['#2fa3c4', '#ff8a2a']],
  ['lionfish', 'oval', { tail: 'round', dorsal: 'spiky', pat: 'stripes', side: 2.2 }, ['#c4543f', '#e8a58a']],
  ['parrotfish', 'hump', { tail: 'fan', dorsal: 'long', pat: 'scales', mouth: 'grin' }, ['#3fc4a8', '#e879b8']],
  ['grouper', 'chubby', { tail: 'round', dorsal: 'spiky', pat: 'spots', mouth: 'pout' }, ['#b08a5a', '#8d6c45']],
  ['swordfish', 'torpedo', { tail: 'moon', dorsal: 'sharp', extra: (P, F, c, r, body) => { P.step('The long sword', 'Two lines meeting in a sharp point.').under(body, close([F.p(.95, -.45), rel(F, 1, 3, [[78, 0]])[0], F.p(.97, .1)]), '#6f88a8'); } }, ['#5b7fb0', '#46628f']],
  ['sailfish', 'slim', { tail: 'moon', dorsal: 'sail', extra: (P, F, c, r, body) => { P.step('A pointed bill', 'Long and thin.').under(body, close([F.p(.93, -.5), rel(F, 1, 0, [[62, -4]])[0], F.p(.98, .2)]), '#8496b8'); } }, ['#3f68b0', '#7a5fc0']],
  ['flying fish', 'slim', { tail: 'lyre', extra: (P, F, c) => { P.step('A big wing fin', 'Sweep it up and back, then add ribs.').shape(close(spline(rel(F, .62, 0, [[0, -4], [-40, -70], [-92, -96], [-74, -48], [-36, 2]]), 6)), c[3]); [[-70, -74], [-58, -48], [-80, -88]].forEach(([a, b]) => P.line(rel(F, .62, 0, [[-8, -6], [a, b]]), .5)); } }, ['#6fa8d8', '#b9d8ee']],
  ['pufferfish', 'round', { tail: 'round', dorsal: 'round', mouth: 'pout', extra: (P, F, c, r) => { P.step('Spikes', 'Little points all over.'); [[.2, -.6], [.34, -.72], [.5, -.75], [.62, -.55], [.16, 0], [.3, -.2], [.46, -.3], [.24, .5], [.4, .2], [.52, .52], [.36, .72], [.64, .66]].forEach(([u, v]) => { const q = F.p(u, v); P.shape(close([[q[0] - 7, q[1] + 3], [q[0] - 9 * F.d, q[1] - 10], [q[0] + 6, q[1] + 3]]), c[3], .7); }); } }, ['#f2c94c', '#c99a3a']],
  ['anglerfish', 'chubby', { tail: 'spade', dorsal: 'spiky', extra: (P, F, c, r) => { P.step('A lamp on a stalk', 'A curved rod with a glowing ball.'); P.line(spline([F.p(.72, -.95), rel(F, .8, F.top(.7) - 58, [[0, 0]])[0], rel(F, 1.05, F.top(.7) - 30, [[0, 0]])[0]], 10), 1.1); P.shape(circ(...rel(F, 1.05, F.top(.7) - 20, [[0, 0]])[0], 12), '#fff27a'); teeth(P, F); }, mouth: 'none' }, ['#5a4a78', '#3f335a']]
];
function kinds(P, r, c, i) {
  const [name, sh, o, col] = KINDS[i % KINDS.length], v = Math.floor(i / KINDS.length), d = v % 2 ? -1 : 1, on = v > 1;
  water(P, c, on);
  const y = 270, F = Fish(sh, 200 + d * (/sword|sail/.test(name) ? -12 : 14), y, fitS(sh) * (/sword|sail/.test(name) ? .82 : .98), d);
  fish(P, F, c, r, { ...o, col: col ? col[0] : c[1], fin: col ? col[1] : c[2], cheek: v === 3 });
  if (v === 1 || v === 3) { weed(P, c, d > 0 ? 345 : 55, 452, 80 + i % 40, i); bubbles(P, r, 4); }
  if (v === 2) { sand(P, c, 408, i * 30); weed(P, c, d > 0 ? 62 : 338, 420, 90, i); }
  return '!' + name[0].toUpperCase() + name.slice(1) + ['', ' among the weeds', ' over the sand', ' in blue water'][v];
}
/* 4. special shapes */
function special(P, r, c, i) {
  const k = i % 5, v = Math.floor(i / 5), d = v % 2 ? -1 : 1, on = v % 4 > 1; water(P, c, on);
  const X = q => 200 + q * d; let name;
  if (k === 0) { name = 'seahorse'; const s = .92 + (v % 3) * .07, T = p => p.map(([a, b]) => [X(a * s), 250 + b * s]);
    P.step('The head and snout', 'A round head with a long nose.').shape(T(close(spline([[-18, -100], [4, -126], [32, -112], [74, -100], [74, -86], [34, -82], [14, -68], [-12, -74], [-18, -100]], 6))), c[1]);
    P.step('A curvy body and curly tail', 'An S shape for the back, then curl the end.').under(P.last(), T(close(spline([[-14, -84], [-40, -40], [-30, 6], [-12, 44], [-18, 84], [-2, 114], [28, 116], [38, 94], [22, 82], [12, 94], [22, 100], [18, 104], [4, 92], [12, 66], [22, 40], [42, 4], [40, -38], [16, -70]], 7))), c[1]);
    P.step('Tummy rings', 'Short curved lines down the front.'); [[-52, 36], [-34, 40], [-16, 40], [4, 34], [24, 22]].forEach(([y, x]) => P.line(T(spline([[x - 28, y - 3], [x - 14, y + 4], [x, y]], 6)), .8));
    P.step('A fin and a crown', 'A small fan on the back.'); P.shape(T(close(spline([[-37, -30], [-68, -34], [-72, 4], [-32, 6]], 6))), c[2]); P.shape(T(close([[-10, -118], [-12, -142], [2, -128], [10, -146], [18, -123]])), c[2]);
    P.step('The eye', 'A circle with a dot.'); eye(P, T([[6, -102]])[0], 10, v % 3 === 2 ? 'sleepy' : 'open'); }
  if (k === 1) { name = 'stingray'; const s = .9 + (v % 3) * .08, T = p => p.map(([a, b]) => [X(a * s), 240 + b * s]);
    P.step('A wide diamond with soft corners', 'Like a kite that can swim.').shape(T(close(spline([[0, -92], [46, -46], [132, -6], [70, 16], [26, 60], [0, 66], [-26, 60], [-70, 16], [-132, -6], [-46, -46], [0, -92]], 8))), c[1]);
    P.step('A long thin tail', 'Sweep it in one curve.').under(P.last(), T(close(spline([[-9, 56], [-4, 120], [18, 168], [48, 186], [20, 154], [8, 112], [9, 56]], 8))), c[2]);
    P.step('Two eyes', 'Close to the front.'); [-1, 1].forEach(e => eye(P, T([[e * 22, -48]])[0], 9 * s, v % 3 === 1 ? 'happy' : 'open')); P.step('A smile', 'One curve.').line(T(spline([[-20, -22], [0, -8], [20, -22]], 8)), 1.1);
    P.step('Spots on its wings', 'Match the two sides.'); [[62, -12, 9], [92, -6, 6], [42, 14, 7], [30, -20, 5]].forEach(([a, b, z]) => [-1, 1].forEach(e => P.shape(circ(...T([[e * a, b]])[0], z * s), c[3], .7))); }
  if (k === 2) { name = 'eel'; const wl = 46 + (v % 3) * 8, mid = t => 250 + Math.sin(t / wl) * 36, xs = range(61).map(j => -135 + j * 4.3), w = j => 5 + 22 * Math.min(1, j / 45);
    P.step('A long wavy body', 'Two lines side by side, thin at the tail.').shape(close([...xs.map((x, j) => [X(x), mid(x) - w(j)]), ...range(13).map(j => [X(123 + Math.sin(j / 12 * Math.PI) * 30), mid(123) - 27 * Math.cos(j / 12 * Math.PI)]), ...xs.map((x, j) => [X(x), mid(x) + w(j)]).reverse()]), c[1]);
    P.step('A fin along its back', 'Follow the top edge.').under(P.last(), close([...xs.slice(5, 50).map((x, j) => [X(x), mid(x) - w(j + 5) - 13]), ...xs.slice(5, 50).reverse().map((x, j) => [X(x), mid(x) - w(49 - j) + 4])]), c[2]);
    P.step('Face', 'An eye and a grin near the front.'); eye(P, [X(128), mid(123) - 10], 9, 'open'); P.line(spline([[X(150), mid(123) + 3], [X(134), mid(123) + 14], [X(122), mid(123) + 8]], 8), 1.1);
    P.step('Dots down its side', 'Smaller towards the tail.'); range(10).forEach(j => { const x = -110 + j * 21; P.shape(circ(X(x), mid(x), 2.5 + j * .5), c[3], .5); }); }
  if (k === 3) { name = 'flatfish'; const s = .95 + (v % 3) * .06, T = p => p.map(([a, b]) => [X(a * s), 260 + b * s]);
    P.step('A wide oval', 'This fish lies flat on the sea floor.').shape(T(ell(10, 0, 102, 72)), c[1]); const body = P.last();
    P.step('A frilly fin all round', 'Little bumps around the oval.').under(body, T(range(181).map(j => { const a = j * 2 * DEG, q = 14 + 6 * Math.abs(Math.sin(a * 11)); return [10 + Math.cos(a) * (102 + q), Math.sin(a) * (72 + q)]; })), c[2]);
    P.step('The tail', 'A fan at one end.').shape(T(close(spline([[-94, -12], [-148, -40], [-140, 0], [-148, 40], [-94, 12]], 6))), c[2]);
    P.step('Two eyes on the same side', 'That is how flatfish look.'); eye(P, T([[72, -30]])[0], 13 * s, 'open'); eye(P, T([[86, 2]])[0], 11 * s, 'open'); P.step('A little mouth', 'A short curve.').line(T(spline([[108, 18], [94, 30], [80, 24]], 8)), 1.1);
    P.step('Speckles', 'Dots here and there.'); for (let j = 0; j < 14; j++) P.shape(circ(...T([[-70 + r() * 110, -48 + r() * 96]])[0], 3 + r() * 6), c[3], .5); }
  if (k === 4) { name = 'fish seen from above'; const bend = pick([-1, 1], v >> 1) * (18 + (v % 3) * 8), s = 1.05, mid = t => Math.sin(t * Math.PI) * bend, wd = t => Math.max(5, Math.sin(Math.PI * Math.pow(t, 1.5)) * 44), Y = t => 370 - t * 240 * s;
    P.step('A body shaped like a long drop', 'Looking straight down on its back.').shape(close([...range(31).map(j => [X(mid(j / 30) - wd(j / 30)), Y(j / 30)]), ...range(9).map(j => [X(mid(1) - 5 * Math.cos(j / 8 * Math.PI)), Y(1) - 16 * Math.sin(j / 8 * Math.PI)]), ...range(31).map(j => [X(mid(1 - j / 30) + wd(1 - j / 30)), Y(1 - j / 30)])]), c[3]); const body = P.last();
    P.step('A soft tail', 'Two flowing points.').under(body, close(spline([[X(0), 366], [X(-36), 420], [X(-8), 408], [X(0), 432], [X(12), 406], [X(40), 420], [X(4), 366]], 6)), c[2]);
    P.step('Two side fins', 'One each side, like little wings.'); [-1, 1].forEach(e => P.under(body, close(spline([[X(mid(.68) + e * 30), Y(.7)], [X(mid(.6) + e * 80), Y(.58)], [X(mid(.55) + e * 62), Y(.5)], [X(mid(.55) + e * 30), Y(.58)]], 6)), c[2]));
    P.step('Patches on its back', 'Blobby shapes.'); [[.28, 14], [.52, 22], [.74, 18]].forEach(([t, z]) => { const x = X(mid(t) + (r() - .5) * 16); P.shape(close(spline(range(8).map(j => polar(x, Y(t), j * 45, z * (.7 + r() * .5))), 6).slice(0, -1)), c[pick([1, 2], v + z)], .6); });
    P.step('Eyes and a back line', 'An eye on each side.'); [-1, 1].forEach(e => P.shape(circ(X(mid(.89) + e * 17), Y(.89), 6), INK, .7)); P.line(range(17).map(j => { const t = .1 + j / 16 * .28; return [X(mid(t)), Y(t)]; }), .7); }
  if (v % 4 === 1 || v % 4 === 3) bubbles(P, r, 4 + v % 3, 40, 130, 70, 140);
  if (v % 8 >= 4) stars2(P, c, v);
  return name + (v % 4 === 1 ? ' with bubbles' : v % 4 === 3 ? ' in deep water' : '');
}
const stars2 = (P, c, v) => { if (v % 2) starfish(P, 330, 410, 1.1, c[2]); else shell(P, 70, 420, 1.3, c[3]); };
const WORD = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
/* 5. underwater scenes */
function scene(P, r, c, i) {
  const kind = i % 6, v = Math.floor(i / 6); frame(P, c[4]); if (kind !== 1) sand(P, c, 396 + v % 3 * 7, i * 37);
  const col = () => pick([[c[1], c[2]], [c[2], c[1]], ['#ff8a2a', '#ffb347'], ['#ffd93b', '#f2a51a'], ['#e8647f', '#f5a3b5']], Math.floor(r() * 5));
  const d = v % 2 ? -1 : 1, sh = () => pick(['oval', 'egg', 'chubby', 'slim', 'round', 'tall'], Math.floor(r() * 6)); let name;
  const garden = () => { weed(P, c, 45 + r() * 20, 420, 90 + r() * 70, r() * 6); weed(P, c, 335 + r() * 18, 420, 90 + r() * 70, r() * 6); };
  if (kind === 0) { const n = 2 + v % 3; garden(); range(n).forEach(k => mini(P, c, 120 + (k % 2) * 160 + r() * 20, 120 + k * (230 / n), .45 + r() * .14, k % 2 ? -1 : 1, ...col(), sh(), r() < .5)); bubbles(P, r, 5); name = `${WORD[n]} fish swimming by the seaweed`; }
  if (kind === 1) { const [a, b] = [c[1], c[2]], s = sh(), n = 5 + v % 3, P7 = [[105, 130], [235, 105], [180, 200], [300, 190], [95, 280], [230, 300], [150, 375]]; range(n).forEach(k => mini(P, c, P7[k][0] + r() * 16, P7[k][1] + r() * 16, .34, d, a, b, s)); const e = v % 4 > 1; if (e) mini(P, c, 290, 390, .34, -d, c[1], c[3], s, true); bubbles(P, r, 4); name = e ? 'school with one fish going the other way' : `school of ${WORD[n]} fish`; }
  if (kind === 2) { coral(P, 80, 415, 1.2 + r() * .3, '#ff6f7d'); coral(P, 318, 420, 1 + r() * .4, pick(['#ffa23a', '#b778d8', '#ff8fb8'], v)); rock(P, 190, 420, 1.3); starfish(P, 248, 424, .9, '#ffb23a'); mini(P, c, 140 + r() * 40, 150 + r() * 30, .6, 1, ...col(), sh(), true); mini(P, c, 250 + r() * 30, 250 + r() * 30, .48, -1, ...col(), sh()); bubbles(P, r, 4); name = 'fish on the coral reef'; }
  if (kind === 3) { P.step('A treasure chest', 'A box with a curved lid.').shape(rect(180, 366, 290, 420), '#9a6535'); P.shape(close([[180, 366], ...range(21).map(k => [180 + k * 5.5, 366 - Math.sin(k / 20 * Math.PI) * 30])]), '#b9804a'); P.step('Bands and a lock', 'Straight strips and a square.'); [200, 262].forEach(x => P.shape(rect(x, 362, x + 8, 420), '#e8b93a', .6)); P.shape(rect(228, 362, 242, 378), '#e8b93a', .8); weed(P, c, 60, 425, 130, v); shell(P, 112, 428, 1, c[3]); mini(P, c, 135 + r() * 30, 160 + r() * 40, .68, 1, ...col(), sh(), r() < .5); mini(P, c, 290, 270 + r() * 30, .42, -1, ...col(), sh()); bubbles(P, r, 5); name = 'fish finding sunken treasure'; }
  if (kind === 4) { const F = Fish('torpedo', 200 + d * 10, 170, .9, d); garden(); fish(P, F, c, r, { col: '#9fb2c4', fin: '#7d93a8', tail: 'moon', dorsal: 'sharp', extra: teeth, mouth: 'none', say: 'A big shark' }); rock(P, 130 + r() * 130, 420, 1.6); mini(P, c, 120 + r() * 40, 320, .34, d, ...col(), 'oval'); mini(P, c, 240 + r() * 40, 345, .3, d, ...col(), 'egg'); name = 'shark above the little fish'; }
  if (kind === 5) { const F = Fish(sh(), 200 + d * 14, 225, .78, d); rock(P, 80, 418, 1.5); weed(P, c, 325, 425, 120, v); weed(P, c, 352, 430, 80, v + 2); shell(P, 190, 428, 1.1, c[2]); starfish(P, 265, 430, .8, '#ff8a5a'); fish(P, F, c, r, { pat: pick(PT, v), tail: pick(TL, v), dorsal: pick(DS, v), mouth: pick(MOUTH, v), say: 'A big friendly fish' }); bubbles(P, r, 5); name = `fish exploring the sea floor`; }
  return name;
}
/* 6. bowls, tanks, hooks and ponds */
function home(P, r, c, i) {
  const kind = i % 5, v = Math.floor(i / 5), d = v % 2 ? -1 : 1, gold = v % 3 === 0 ? ['#ff8a1f', '#ffb347'] : [c[1], c[2]], sh = pick(['egg', 'oval', 'round', 'chubby'], v >> 1), one = (x, y, s, o = {}) => fish(P, Fish(sh, x + d * 8, y, s, d), c, r, { col: gold[0], fin: gold[1], tail: pick(TL, v + kind), dorsal: pick(DS, v), mouth: pick(MOUTH, v >> 2), ...o });
  const table = () => P.step('The table top', 'A long flat box under the bowl.').shape(rect(30, 410, 370, 428), '#b98a5a');
  let name;
  if (kind === 0) { const bowl = [...range(41).map(k => { const a = (-58 + k * 7.4) * DEG; return [200 + Math.sin(a) * 148, 260 - Math.cos(a) * 148]; })]; P.step('A round glass bowl', 'Almost a whole circle, flat at the top.').shape(close(bowl), c[4]); P.step('The rim', 'A thin oval round the opening.').shape(ell(200, 182, 128, 13), '#e4f6ff'); P.step('Gravel', 'Small pebbles along the bottom.'); range(9).forEach(k => P.shape(circ(128 + k * 18, 390 + (k % 2) * -5 + Math.abs(k - 4) * -2, 10, 8), pick([c[6], c[2], c[3]], k + v), .6)); weed(P, c, v % 4 > 1 ? 110 : 292, 385, 90, v); one(200, 285, .62); bubbles(P, r, 4, 150, 250, 200, 235); if (v % 2) table(); name = 'fish in a round bowl'; }
  if (kind === 1) { P.step('A fish tank', 'A big rectangle.').shape(rect(40, 130, 360, 405), c[4]); P.step('The lid and base', 'Two dark strips.'); P.shape(rect(32, 108, 368, 130), '#4a5568'); P.shape(rect(32, 405, 368, 422), '#4a5568'); P.step('Gravel', 'One bumpy line.').shape(close([...range(65).map(k => [40 + k * 5, 376 - Math.abs(Math.sin(k * .6)) * 8]), [360, 405], [40, 405]]), c[6]); weed(P, c, 72, 380, 150, v); weed(P, c, 326, 380, 110, v + 1); if (v % 2) rock(P, 262, 378, 1.2); else coral(P, 260, 385, .8, '#ff6f7d'); one(185, 225, .55); mini(P, c, 250 - d * 20, 320, .34, -d, c[3], c[1], 'oval', true); bubbles(P, r, 5, 80, 140, 145, 220); name = 'fish in a tank'; }
  if (kind === 2) { P.step('A bag of water', 'A soft sack, pinched at the top.').shape(close(spline([[180, 140], [160, 175], [96, 250], [86, 345], [130, 408], [200, 420], [270, 408], [314, 345], [304, 250], [240, 175], [220, 140]], 8)), c[4]); P.step('The knot and string', 'A frill above and a loop.'); P.shape(close(spline([[180, 140], [155, 96], [184, 110], [200, 88], [216, 110], [245, 96], [220, 140]], 5)), '#dff3fb'); P.shape(rect(174, 132, 226, 148), c[2]); P.line(spline([[200, 132], [262, 76], [292, 92], [258, 110], [214, 138]], 8), 1); P.step('The water line', 'A wavy line near the top of the bag.').line(range(31).map(k => [128 + k * 4.8, 213 + Math.sin(k * .7) * 4]), .7); one(200, 310, .58); bubbles(P, r, 4, 150, 250, 230, 258); name = 'fish in a bag from the fair'; }
  if (kind === 3) { frame(P, c[4]); const hx = 200 + d * 118, hy = 230 + (v % 3) * 20; P.step('A fishing line', 'Straight down from the top.').line([[hx, 48], [hx, hy - 30]], .8); P.step('A float', 'A round bobber on the line.').shape(circ(hx, 100, 14, 18), '#e8483f'); P.step('The hook', 'Shaped like the letter J.').line(spline([[hx, hy - 30], [hx, hy + 8], [hx - d * 8, hy + 20], [hx - d * 20, hy + 12], [hx - d * 18, hy]], 8), 1.4); P.step('A worm on the hook', 'A wiggly tube.').shape(M(close(spline([[-4, -20], [6, -10], [-4, 2], [6, 14], [2, 22], [-9, 14], [1, 2], [-9, -10], [-4, -20]], 6)), hx - d * 4, hy - 4), '#e88a9a'); sand(P, c, 405, v * 30); weed(P, c, 200 - d * 140, 420, 110, v); one(200 - d * 55, 280, .66, { mouth: 'oh' }); bubbles(P, r, 3); name = 'fish eyeing the worm'; }
  if (kind === 4) { frame(P, c[6]); P.step('The edge of the pond', 'A big wobbly oval.').shape(range(91).map(k => { const a = k * 4 * DEG, q = .96 + .05 * Math.sin(3 * a + v) + .02 * Math.sin(5 * a + i); return [200 + Math.sin(a) * 162 * q, 250 - Math.cos(a) * 185 * q]; }), c[5]); const n = 2 + v % 2; range(n).forEach(k => { const F = Fish('slim', 165 + (k % 2) * 70, 190 + k * (140 / (n - 1)), .46, (k + v) % 2 ? -1 : 1), col = pick([['#ff8a1f', '#ffb347'], ['#fff6ee', '#ff8a6a'], ['#ffd93b', '#f2a51a'], [c[1], c[2]]], k + v); P.step('A koi in the pond', 'Slim body, then tail and fins.').shape(F.outline(), col[0]); const body = P.last(); P.under(body, close(spline(rel(F, .03, 0, TAILS.fork[1]), 5)), col[1]); P.shape(circ(...F.p(.4, -.2), 8, 6), col[1], .6); eye(P, F.p(.84, -.2), 5, 'open'); }); const pad = (x, y, z, a) => { P.step('A lily pad', 'A circle with a slice cut out.').shape(M(close([[0, 0], ...range(31).map(k => polar(0, 0, 20 + k * 10.6, 1)).map(([u, w]) => [u * z, w * z * .8])]), x, y, 1, a), c[7]); }; pad(98 + r() * 12, 118 + r() * 14, 34, v * 40); pad(290 + r() * 20, 385 + r() * 20, 38, v * 70); if (v % 4 > 1) pad(300, 130, 24, v * 25); P.step('A pond flower', 'Pointed petals round a centre.').shape(close(star(92 + v % 5 * 3, 118, 20, 8, .55)), '#ff9ac1'); P.shape(circ(92 + v % 5 * 3, 118, 6), '#ffe04f'); name = `${WORD[n]} koi in a pond`; }
  return name;
}

const FAM = [['Cute cartoon fish', 80, cute, 'Draw the body big first, then add the tail and fins around it.'], ['Fish with patterns', 90, patterned, 'Keep the pattern behind the gill so the face stays clear.'], ['Kinds of fish', 100, kinds, 'Look at the body shape first: it tells you which fish it is.'], ['Unusual fish', 60, special, 'These have their own shapes, so follow each line slowly.'], ['Underwater scenes', 90, scene, 'Draw the sea floor first, then fill the water with life.'], ['Fish bowls and ponds', 80, home, 'Draw the container first, then the fish inside it.']];
const make = (fn, seed, c, j) => { const P = Page(), r = mkr(seed); return { name: fn(P, r, c, j), P }; };
/* every picture and every name is different: a repeat moves on to another arrangement or colour */
const used = new Set(), seenPics = new Set();
FAM.forEach(([group, n, fn, tip]) => {
  for (let i = 0; i < n; i++) {
    let seed, j, k0 = (i + Math.floor(i / 10) * 3) % PAL.length, got, sig;
    for (let t = 0; t < 12; t++) { seed = group + i + (t ? '/' + t : ''); j = i + t * 97; got = make(fn, seed, PAL[k0], j); sig = got.P.finish().steps.map(q => q.lines.map(l => l.d).join()).join(); if (!seenPics.has(sig)) break; }
    seenPics.add(sig);
    let c = PAL[k0]; for (let k = 0; k < PAL.length && used.has(`${c[0]} ${got.name}`); k++) c = PAL[(k0 + k + 1) % PAL.length];
    const bare = got.name[0] === '!'; let name = bare ? got.name.slice(1) : `${c[0]} ${got.name}`;
    for (const w of ['soft', 'bright', 'dreamy', 'quiet', 'little']) { if (!used.has(name)) break; name = `${c[0]} ${w} ${got.name}`; }
    used.add(name);
    const f = { id: 'fish-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, latin: '', group, tip }, sd = seed, jj = j;
    f.draw = S => { S.finish = () => make(fn, sd, c, jj).P.finish(); }; OUT.push(f);
  }
});
globalThis.FISH_DRAWINGS = OUT.slice();
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...OUT);
})();
