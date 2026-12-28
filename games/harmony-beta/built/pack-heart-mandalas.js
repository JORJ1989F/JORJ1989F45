/* made by build.js; change the original file instead */
PACK("heart-mandalas", () => {
const FLOWERS = [];
/* 500 heart-shaped mandalas to draw, from the middle out. Uses the tools in sketch.js, same format as flowers.js.
   Load after sketch.js and before app.js. Entries are added to the end of FLOWERS if it exists,
   and are always available on their own as HEART_MANDALAS. */
{
const OUT = [];
const mkr = seed => { let s = 5; for (const c of String(seed)) s = (Math.imul(s, 33) + c.charCodeAt(0)) >>> 0; const f = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f(); return f; };
const pick = (r, a) => a[Math.floor(r() * a.length)];
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const spin = (P, a) => { const c = Math.cos(a * DEG), s = Math.sin(a * DEG); return P.map(([x, y]) => [x * c - y * s, x * s + y * c]); };

/* name, dark, three colours, light, accent */
const PAL = [['Peacock', '#12455c', '#1d8a99', '#4fb3a5', '#7a4fa3', '#d8f0e6', '#f0b63f'], ['Coral reef', '#8c2f45', '#ef6f5e', '#f7a278', '#2a9d9a', '#ffe9da', '#ffd166'], ['Midnight', '#1c2250', '#3c4a9c', '#6c7fd8', '#8f5fc0', '#dfe4fb', '#f4cf6a'], ['Autumn', '#6b2a16', '#c8502a', '#e58a2e', '#8a7a2f', '#fbe6c2', '#f3c14b'], ['Spring', '#3c6b3d', '#7fbf6a', '#f28fb1', '#f7c94e', '#f3f9df', '#ff7f7a'], ['Ocean', '#0f3f66', '#1f78b4', '#5ab6d8', '#36a18b', '#def3fa', '#ffe08a'], ['Sunset', '#6a2352', '#d9416b', '#f5814f', '#f8b84e', '#ffe8d2', '#8e4bb0'], ['Lavender', '#4b3a78', '#8a72c4', '#b9a3e3', '#e59ac4', '#f2ecfc', '#f5d67b'], ['Forest', '#1f4a35', '#3f8059', '#84b06a', '#a9763f', '#ebf3d8', '#e9b44c'], ['Rose', '#7c2347', '#d5527f', '#f29ab4', '#a35fa0', '#fdeaf0', '#f3c969'], ['Desert', '#7a4128', '#c97b4a', '#e3ae6b', '#5e9c94', '#fbeed8', '#cf4f3c'], ['Berry', '#4d1742', '#9b2d73', '#d0559b', '#5a57b5', '#f8e3f1', '#ffb54f'], ['Citrus', '#5b6b14', '#a6c038', '#f6c531', '#f28a2b', '#fdf8d6', '#e4572e'], ['Turquoise', '#0e5257', '#1fa3a1', '#6fd0c5', '#e8785a', '#e2f7f3', '#f7d070'], ['Royal', '#2b1a63', '#5b36b0', '#8c62dc', '#c93f7d', '#ebe3fb', '#f2bb3d'], ['Terracotta', '#6e2f23', '#b9553c', '#dd8b66', '#56796a', '#f9e8dc', '#eeb95e'], ['Ice', '#2f5573', '#7db3d3', '#a9d5e6', '#9aa5dc', '#eff9fd', '#e58fb0'], ['Candy', '#9a2c6b', '#ff7ab2', '#8fd3f4', '#ffd36a', '#fff0f7', '#7fd6a8'], ['Olive', '#474d1c', '#8a8f3a', '#bdb863', '#b5683b', '#f6f3dc', '#d9973a'], ['Ruby', '#5e0f22', '#b31b3a', '#e25563', '#d98f39', '#fde3e2', '#f6cd6c'], ['Meadow', '#2e5f55', '#58a57f', '#a9cf6b', '#e4719a', '#f1f8e2', '#f9d44c'], ['Twilight', '#30264f', '#6a4c93', '#c06c9b', '#f0987d', '#f8e7ee', '#ffd57e'], ['Honey', '#6b3f0d', '#cf8a1b', '#f2b93b', '#a8542a', '#fff3cf', '#5d8f6b'], ['Rainbow', '#5a3a8a', '#e4474f', '#f7b23b', '#4aae7a', '#fdf6e8', '#3f8fd6'], ['Silver', '#3a4250', '#7c8798', '#aeb8c6', '#8197b8', '#f0f3f7', '#d28fa5']];

/* ---------- motifs: x runs across from -.5 to .5, y runs outwards from 0 to 1 ---------- */
const flip = P => P.map(([x, y]) => [-x, y]).reverse();
const sharp = P => { const a = spline(P, 7); return [...a, ...flip(a).slice(1)]; };
const soft = P => spline([...P, ...flip(P).slice(1)], 7);
const flat = P => [...P, ...flip(P).slice(1), P[0]];
const inner = (P, s = .58, y0 = .13, sy = .6) => P.map(([x, y]) => [x * s, y0 + y * sy]);
const seg = (...P) => spline(P, 6);
const both = L => [L, L.map(([x, y]) => [-x, y])];
const curl = (x, y, q, a0, turns, d) => range(26).map(i => { const t = i / 25, a = (a0 + d * 360 * turns * t) * DEG, k = q * (1 - .85 * t); return [x + Math.sin(a) * k, y - Math.cos(a) * k]; });
const M = {
  petal: { n: 'rounded petals', out: soft([[0, 0], [.27, .18], [.48, .55], [.34, .9], [0, 1]]), pk: .6, asp: [.5, .95], hint: 'Out along one side, round the top and back.' },
  point: { n: 'pointed petals', out: sharp([[0, 0], [.3, .15], [.48, .47], [.27, .79], [0, 1]]), pk: .5, asp: [.45, .85], hint: 'Two matching curves that meet at a point.' },
  lotus: { n: 'lotus petals', out: sharp([[0, 0], [.35, .1], [.5, .39], [.33, .68], [.09, .86], [0, 1]]), pk: .42, asp: [.55, 1], hint: 'Swell out, then sweep in to a fine tip.' },
  drop: { n: 'teardrops', out: soft([[0, 0], [.13, .3], [.43, .68], [.27, .95], [0, 1]]), pk: .72, asp: [.4, .7], hint: 'Pointed at the bottom, round at the top.' },
  leaf: { n: 'leaves', out: sharp([[0, 0], [.32, .2], [.4, .48], [.22, .8], [0, 1]]), pk: .5, asp: [.35, .62], hint: 'A slim shape, pointed at both ends.', vein: 1 },
  heart: { n: 'hearts', out: sharp([[0, 0], [.27, .27], [.48, .58], [.46, .86], [.26, 1], [.08, .92], [0, .76]]), pk: .7, asp: [.85, 1.15], hint: 'The point faces the middle.' },
  scallop: { n: 'half circles', out: [...range(25).map(i => { const a = Math.PI * i / 24; return [Math.cos(a) * .5, Math.sin(a)]; }), [.5, 0]], pk: .15, asp: [1.3, 2.1], hint: 'Little hills, all the same height.' },
  arch: { n: 'pointed arches', out: sharp([[.5, 0], [.49, .4], [.3, .76], [0, 1]]), pk: .3, asp: [.7, 1.2], hint: 'Like the top of a tall window.' },
  tri: { n: 'triangles', out: flat([[.5, 0], [0, 1]]), pk: .05, asp: [.7, 1.2], hint: 'Straight lines. Line the tips up on the same circle.', st: 1 },
  gem: { n: 'diamonds', out: flat([[0, 0], [.46, .5], [0, 1]]), pk: .5, asp: [.5, .9], hint: 'Four straight sides.', st: 1 },
  tulip: { n: 'tulips', out: [...spline([[0, 0], [.34, .1], [.46, .42], [.42, .96]], 7), ...spline([[.42, .96], [.24, .76], [0, 1]], 5).slice(1), ...flip([...spline([[0, 0], [.34, .1], [.46, .42], [.42, .96]], 7), ...spline([[.42, .96], [.24, .76], [0, 1]], 5).slice(1)]).slice(1)], pk: .7, asp: [.65, 1], hint: 'A cup with three points along the top.' },
  moon: { n: 'crescent moons', out: [...range(23).map(i => { const a = (-52 - 256 * i / 22) * DEG; return [Math.sin(a) * .46, .5 - Math.cos(a) * -.46]; }), ...range(17).map(i => { const a = (58 + 244 * i / 16) * DEG; return [Math.sin(a) * .345 + .0, .625 - Math.cos(a) * -.345]; })], pk: .5, asp: [.95, 1.1], hint: 'A big curve, then a smaller one inside it.', bare: 1 },
  ray: { n: 'wavy sun rays', out: (() => { const L = spline([[.42, 0], [.33, .28], [.12, .5], [.16, .74], [.02, 1]], 7), Q = spline([[.02, 1], [-.1, .72], [-.2, .5], [-.12, .28], [-.42, 0]], 7); return [...L, ...Q.slice(1), L[0]]; })(), pk: .05, asp: [.5, .8], hint: 'Let each ray wiggle the same way, like a flame.', bare: 1 },
  feather: { n: 'feathers', out: sharp([[0, 0], [.08, .12], [.34, .3], [.42, .62], [.24, .9], [0, 1]]), pk: .6, asp: [.38, .6], hint: 'A slim oval on a short stem.', barb: 1 },
  fly: { n: 'butterflies', out: (() => { const a = [...spline([[0, .1], [.16, .02], [.33, .06], [.35, .26], [.17, .4]], 6), ...spline([[.17, .4], [.4, .5], [.5, .78], [.42, .95], [.24, .92], [.05, .6]], 6).slice(1), [0, .62]]; return [...a, ...flip(a).slice(1)]; })(), pk: .8, asp: [.95, 1.25], hint: 'Small wings near the middle, large wings outside.', fly: 1 },
  star5: { n: 'little stars', out: range(11).map(i => { const a = i * 36 * DEG, q = i % 2 ? .21 : .5; return [Math.sin(a) * q, .5 + Math.cos(a) * q]; }), pk: .5, asp: [.95, 1.1], hint: 'Five points, one of them facing out.', st: 1, bare: 1 }
};
/* decorations inside a motif: each gives extra steps */
const DECO = {
  inner: m => ({ say: 'a smaller shape inside each', hint: 'Follow the outline, keeping the gap even.', shapes: [[inner(m.out), 4]] }),
  double: m => ({ say: 'two smaller shapes inside each', hint: 'Like ripples: one inside another.', shapes: [[inner(m.out, .7, .09, .74), 3], [inner(m.out, .38, .18, .42), 4]] }),
  vein: () => ({ say: 'a line down the middle of each', hint: 'Stop before you reach the tip.', lines: [[[0, .1], [0, .8]]] }),
  veins: () => ({ say: 'veins in each leaf', hint: 'One line down the middle, then small pairs.', lines: [[[0, .05], [0, .88]], ...[.22, .4, .57].flatMap(v => both([[0, v], [.13, v + .1], [.22 - (v - .3) * .15, v + .16]]))] }),
  barbs: () => ({ say: 'the lines on each feather', hint: 'A centre line, then soft slanting strokes.', lines: [[[0, 0], [0, .9]], ...[.2, .32, .44, .56, .68].flatMap(v => both([[0, v], [.15, v + .06], [.29 - Math.abs(v - .5) * .2, v + .16]]))] }),
  fly: () => ({ say: 'bodies and wing spots', hint: 'A line for the body, then a spot on every wing.', lines: [[[0, .12], [0, .7]], ...both(seg([0, .7], [.05, .84], [.13, .9]))], shapes: [[ell(.3, .74, .09, .1), 4], [ell(-.3, .74, .09, .1), 4], [ell(.22, .2, .06, .07), 4], [ell(-.22, .2, .06, .07), 4]] }),
  dot: () => ({ say: 'a dot in each', hint: 'Press once and lift.', dots: [[0, .52]] }),
  dots: () => ({ say: 'three dots in each', hint: 'Small, medium, large.', dots: [[0, .3], [0, .48], [0, .67]] }),
  fan: () => ({ say: 'short lines fanning from the base', hint: 'Quick flicks outwards.', lines: [[[0, .06], [0, .45]], ...both([[.05, .08], [.14, .38]]), ...both([[.1, .1], [.25, .29]])] }),
  bead: () => ({ say: 'a small circle in each', hint: 'Keep them all the same size.', shapes: [[ell(0, .56, .15, .13), 5]] })
};

const thinP = (P, tol) => { if (P.length < 4) return P; const keep = new Uint8Array(P.length); keep[0] = keep[P.length - 1] = 1; const st = [[0, P.length - 1]]; while (st.length) { const [a, b] = st.pop(); if (b - a < 2) continue; const A = P[a], B = P[b], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy); let m = 0, k = -1; for (let i = a + 1; i < b; i++) { const d = l < 1e-6 ? Math.hypot(P[i][0] - A[0], P[i][1] - A[1]) : Math.abs((P[i][0] - A[0]) * dy - (P[i][1] - A[1]) * dx) / l; if (d > m) { m = d; k = i; } } if (m > tol) { keep[k] = 1; st.push([a, k], [k, b]); } } return P.filter((_, i) => keep[i]); };
const dstr = P => 'M' + P.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L');

/* ---------- heart outlines: u goes once round, starting at the top dip, by distance ---------- */
const SHAPES = [[1, 1, 0], [1.08, .95, 4], [.95, 1.05, -3]].map(([sx, sy, puff]) => {
  const bez = (a, b, c, d) => range(91).map(i => { const t = i / 90, u = 1 - t; return [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); });
  const half = [...bez([0, -72], [42, -130 - puff], [128 + puff, -112], [126, -26]), ...bez([126, -26], [124 - puff, 38], [52 + puff, 72], [0, 128]).slice(1)].map(([x, y]) => [x * sx, y * sy]);
  const whole = [...half, ...half.slice(0, -1).reverse().map(([x, y]) => [-x, y])], raw = [whole[0]];
  for (let i = 1; i < whole.length; i++) raw.push(whole[i]);
  while (raw.length < 721) raw.push(whole[whole.length - 1]);
  const acc = [0]; for (let i = 1; i < raw.length; i++) acc.push(acc[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  const L = acc[acc.length - 1], M0 = 600, tab = []; let j = 0; for (let i = 0; i <= M0; i++) { const d = i / M0 * L; while (j < raw.length - 2 && acc[j + 1] < d) j++; const f = (d - acc[j]) / (acc[j + 1] - acc[j] || 1); tab.push([lerp(raw[j][0], raw[j + 1][0], f), lerp(raw[j][1], raw[j + 1][1], f)]); }
  /* average distance from the middle to the edge, square on to the edge */
  let sup = 0; for (let i = 0; i < M0; i++) { const a = tab[i], b = tab[i + 1]; sup += Math.abs(a[0] * b[1] - a[1] * b[0]); } sup /= L;
  const at = (u, q) => { u = ((u % 1) + 1) % 1; const x = u * M0, i = Math.floor(x), f = x - i; return [lerp(tab[i][0], tab[i + 1][0], f) * q, lerp(tab[i][1], tab[i + 1][1], f) * q]; };
  return { L, sup, at, outline: q => range(241).map(i => at(i / 240, q)) };
});

/* ---------- one heart mandala ---------- */
function plan(p) {
  const r = mkr(p.seed), [, dark, c1, c2, c3, light, acc] = PAL[p.pal], cols = [c1, c2, c3], H = SHAPES[p.shape], steps = [], fills = [];
  let s = 0, ci = Math.floor(r() * 3), ring = 0, z = 0;
  const step = (say, hint) => { const q = { say, hint, it: [] }; steps.push(q); return q; }, next = () => cols[ci++ % 3];
  const fill = (P, c, layer) => fills.push({ P, c, layer });
  const line = (q, P, w = .75) => q.it.push({ P, w }), dot = (q, c, w) => q.it.push({ D: c, w });
  /* bend a shape drawn in (across, outwards) into the band between two hearts */
  const warp = (P, u, du, s0, s1) => { const D = [P[0]]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], m = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .06)); for (let j = 1; j <= m; j++) D.push([lerp(a[0], b[0], j / m), lerp(a[1], b[1], j / m)]); } return D.map(([x, y]) => H.at(u + x * du, lerp(s0, s1, y))); };
  const heartRing = (to, col, say, hint) => { const q = step(say, hint), P = H.outline(to); line(q, P, .8); fill(P, col, 0); s = to; };
  const motif = (key, h, o) => {
    const m = M[key], s0 = s, s1 = s + h / H.sup, bg = o.bg || (r() < .25 ? dark : mix(cols[(ci + 1) % 3], light, pick(r, [.6, .75, .9]))), mid = (s0 + s1) / 2;
    heartRing(s1, bg, 'A bigger heart around it', 'Keep the two hearts the same shape. Draw one side, then match the other.');
    const n = o.n || Math.max(5, Math.round(H.L * mid / (h * (m.asp[0] + m.asp[1]) / 2))), du = .94 / n, off = o.off ?? (r() < .5 ? 0 : .5), a = o.a || next(), b = mix(a, light, .55), lo = s0 + (s1 - s0) * .02, hi = s1 - (s1 - s0) * .07; ring++;
    const all = (f) => range(n).forEach(i => f((i + off) / n));
    const q = step(`Ring ${ring}: ${n} ${m.n}`, ring === 1 ? 'Do the top and the bottom first, then work down both sides.' : m.hint);
    all(u => { const P = warp(m.out, u, du, lo, hi); line(q, P, .7); fill(P, a, 1); });
    (o.deco || []).forEach(d => { const D = DECO[d](m), t = step(`Ring ${ring}: ${D.say}`, D.hint); (D.shapes || []).forEach(([Q, c], j) => all(u => { const P = warp(Q, u, du, lo, hi); line(t, P, .55); fill(P, c === 5 ? acc : c === 4 ? (j % 2 ? acc : light) : b, 2 + j); })); (D.lines || []).forEach(Q => all(u => line(t, warp(Q, u, du, lo, hi), .5))); if (D.dots) all(u => D.dots.forEach(c => dot(t, H.at(u + c[0] * du, lerp(lo, hi, c[1])), 1.7))); });
    if (o.gaps) { const t = step('Dots between them', 'One in every gap.'); all(u => dot(t, H.at(u + .5 / n, lerp(lo, hi, .82)), 2)); }
  };
  const band = kind => {
    const h = 11, s0 = s, s1 = s + h / H.sup, mid = (s0 + s1) / 2, bg = kind === 'beads' ? dark : pick(r, [light, mix(next(), light, .5), mix(acc, light, .4)]);
    heartRing(s1, bg, 'Another heart, very close', 'Leave a thin even band to decorate.');
    const per = d => Math.max(12, Math.round(H.L * mid / d)), at = (u, y) => H.at(u, lerp(s0, s1, y)), col = pick(r, [acc, c1, c2, c3]);
    if (kind === 'beads') { const n = per(11), t = step('Beads in the band', 'Small circles all the way round.'); range(n).forEach(i => { const c = at(i / n, .5), P = ell(c[0], c[1], 4, 4); line(t, P, .55); fill(P, pick(mkr(p.seed + 'b'), [acc, light]), 2); }); }
    if (kind === 'dots') { const n = per(9), t = step('Dots in the band', 'Tap, tap, tap. Keep the spacing even.'); range(n).forEach(i => dot(t, at((i + .5) / n, .5), 2)); }
    if (kind === 'bars') { const n = per(7.5), t = step('Short lines across the band', 'Point them towards the middle.'); range(n).forEach(i => line(t, [at((i + .5) / n, 0), at((i + .5) / n, 1)], .65)); }
    if (kind === 'zig') { const n = per(12), t = step('A zigzag in the band', 'Up and down without lifting the pencil.'); line(t, range(2 * n + 1).map(i => at(i / (2 * n), i % 2 ? .9 : .1)), .75); }
    if (kind === 'wave') { const n = per(19), t = step('A wave in the band', 'One flowing line that joins up with itself.'); line(t, range(n * 10 + 1).map(i => at(i / (n * 10), .5 + .34 * Math.sin(i / 10 * 2 * Math.PI))), .75); }
    if (kind === 'tri' || kind === 'scal' || kind === 'eyes' || kind === 'hearts') { const n = per(kind === 'hearts' ? 12 : 14), t = step({ tri: 'Little triangles in the band', scal: 'Small arches in the band', eyes: 'Slim ovals in the band', hearts: 'Tiny hearts in the band' }[kind], 'Keep them all the same size.');
      const sh = kind === 'tri' ? [[-.5, 0], [0, .92], [.5, 0], [-.5, 0]] : kind === 'scal' ? M.scallop.out.map(([x, y]) => [x, y * .85]) : kind === 'hearts' ? M.heart.out.map(([x, y]) => [x * .85, .08 + y * .84]) : [...spline([[-.5, .5], [0, .12], [.5, .5]], 6), ...spline([[.5, .5], [0, .88], [-.5, .5]], 6).slice(1)];
      range(n).forEach(i => { const P = warp(sh, (i + .5) / n, 1 / n * (kind === 'hearts' ? .9 : .99), s0, s1); line(t, P, .55); fill(P, col, 2); }); }
  };
  /* ---- centre ---- */
  const c0 = p.ctr === 'flower' ? 48 : 36; s = c0 / H.sup;
  heartRing(s, p.ctr === 'flower' ? mix(c1, light, .7) : p.ctr === 'double' ? c2 : acc, 'A small heart in the middle', 'Put the dip and the point on the middle guide line.');
  if (p.ctr === 'double' || p.ctr === 'triple') (p.ctr === 'double' ? [.56] : [.68, .36]).forEach((f, i) => { const q = step('A tiny heart inside it', 'Same shape, only smaller.'), P = H.outline(s * f); line(q, P, .7); fill(P, i ? dark : light, 1 + i); });
  if (p.ctr === 'flower') { const n = pick(r, [5, 6, 8]), m = M[pick(r, ['petal', 'drop', 'point'])], R = c0 * .72, w = 2 * R * .62 * Math.tan(Math.PI / n), q = step(`A flower with ${n} petals inside`, 'Draw the petals out from the centre point.'); range(n).forEach(i => { const P = spin(m.out.map(([x, y]) => [x * w, -y * R]), i * 360 / n); line(q, P, .65); fill(P, c3, 1); }); const t = step('A round middle for the flower', 'A small circle on top of the petals.'), P = ell(0, 0, R * .24, R * .24); line(t, P, .65); fill(P, acc, 2); }
  if (p.ctr === 'swirl') { const q = step('Two curls that mirror each other', 'Start in the middle of each curl and wind outwards.'); [-1, 1].forEach(d => line(q, range(50).map(i => { const t = i / 49, a = t * 2.2 * 2 * Math.PI, k = 1 + 8.5 * t; return [d * (11 + Math.sin(a) * k), -Math.cos(a) * k]; }), .7)); }
  p.rings.forEach(q => q.t === 'band' ? band(q.k) : motif(q.k, q.h, q));
  /* outer edge */
  const edge = p.edge, n = Math.round(H.L * s / 17), e = 9 / H.sup;
  if (edge === 'scallop') { const t = step('A frilly edge all round', 'Little half circles round the outside.'), col = mix(next(), light, .35); range(n).forEach(i => { const P = warp(M.scallop.out, (i + .5) / n, 1 / n, s, s + e); line(t, P, .7); fill(P, col, 0); }); }
  if (edge === 'points') { const t = step('A pointed edge all round', 'Small arches that end in a tip.'), col = next(); range(n).forEach(i => { const P = warp(M.arch.out, (i + .5) / n, 1 / n, s, s + e * 1.5); line(t, P, .7); fill(P, col, 0); }); }
  if (edge === 'pearls') { const k = Math.round(H.L * s / 13), t = step('Pearls round the outside', 'Small circles just outside the last heart.'); range(k).forEach(i => { const c = H.at((i + .5) / k, s + 6 / H.sup), P = ell(c[0], c[1], 4.6, 4.6); line(t, P, .6); fill(P, acc, 0); }); }
  return { steps, fills, H, s };
}
function build(p) {
  const { steps, fills, H, s } = plan(p); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  steps.forEach(q => q.it.forEach(o => (o.P || [o.D]).forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); })));
  const k = Math.min(372 / (x1 - x0), 440 / (y1 - y0)), ox = 200 - (x0 + x1) / 2 * k, oy = 250 - (y0 + y1) / 2 * k, at = P => P.map(q => [ox + q[0] * k, oy + q[1] * k]);
  const draw = o => { if (o.D) { const c = at([o.D])[0]; return { d: `M${r1(c[0])} ${r1(c[1])}l.1 .1`, l: 3, w: o.w, dot: true }; } const P = thinP(at(o.P), .1); return { d: dstr(P), l: Math.max(3, len(P)), w: o.w }; };
  const guides = [
    { say: 'Light guide: hearts', hint: 'Fold the paper in half so both sides of each heart match. Press softly.', lines: () => [1, .74, .48, .24].map(f => { const P = thinP(at(H.outline(s * f)), .1); return { d: dstr(P), l: len(P) * .5, w: 1 }; }) },
    { say: 'Light guide: spokes', hint: 'Lines from the middle help you space the shapes evenly.', lines: () => range(12).map(i => { const P = at([[0, 0], H.at(i / 12, s)]); return { d: dstr(P), l: len(P), w: 1 }; }) }];
  const lazy = (q, guide, f) => { let v; return { say: q.say, hint: q.hint, guide, get lines() { return v ||= f(); } }; };
  let F;
  return { steps: [...guides.map(q => lazy(q, true, q.lines)), ...steps.map(q => lazy(q, false, () => q.it.map(draw)))],
    /* outer edge first, then the hearts from big to small, then the shapes on top */
    get fills() { if (F) return F; const base = fills.filter(f => f.layer === 0), size = f => Math.max(...f.P.map(q => Math.abs(q[0]))); return F ||= [...base.sort((a, b) => size(b) - size(a)), ...fills.filter(f => f.layer).sort((a, b) => a.layer - b.layer)].map(f => ({ d: dstr(thinP(at(f.P), .15)) + 'Z', c: f.c })); },
    grads: [] };
}
/* the outer edge shapes are not hearts, so they are filled before any heart */

/* ---------- the collection ---------- */
const BANDS = ['beads', 'zig', 'wave', 'dots', 'bars', 'tri', 'scal', 'eyes', 'hearts'];
const HT = { petal: 39, point: 39, lotus: 42, drop: 40, heart: 33, leaf: 41, tulip: 39, scallop: 20, arch: 29, tri: 26, gem: 36, feather: 42, fly: 39, star5: 26 };
const decoFor = (r, k, busy) => { if (k === 'leaf') return ['veins']; if (k === 'feather') return ['barbs']; if (k === 'fly') return ['fly']; if (k === 'star5') return []; return r() < busy ? [pick(r, ['scallop', 'tri', 'arch'].includes(k) ? ['inner', 'dot'] : k === 'heart' ? ['inner', 'bead', 'inner', 'double'] : k === 'gem' ? ['inner', 'dot'] : ['inner', 'double', 'dots', 'fan', 'bead', 'vein'])] : []; };
const FAM = [
  { g: 'Simple heart mandalas', n: 100, kind: 'simple', count: 2, main: ['heart', 'petal', 'drop', 'point', 'leaf'], other: ['scallop', 'tri', 'drop', 'petal', 'arch'], busy: .2, band: .15, edge: ['', '', 'scallop', 'pearls'], ctr: ['plain', 'double', 'double'], size: 1.12, tip: 'Finish one ring before you start the next one.' },
  { g: 'Flower heart mandalas', n: 90, kind: 'flower', count: 3, main: ['petal', 'tulip', 'drop'], other: ['petal', 'scallop', 'leaf', 'drop'], busy: .7, band: .35, edge: ['', 'scallop', 'pearls'], ctr: ['flower'], size: 1, tip: 'Turn the page so that you always draw a petal in the same direction.' },
  { g: 'Hearts within hearts mandalas', n: 80, kind: 'sweetheart', count: 3, main: ['heart'], other: ['heart', 'heart', 'scallop', 'drop'], busy: .75, band: .4, edge: ['', 'scallop', 'pearls'], ctr: ['double', 'triple'], size: 1, tip: 'Every little point aims at the middle.' },
  { g: 'Lace heart mandalas', n: 80, kind: 'lace', count: 2, main: ['arch', 'scallop', 'petal'], other: ['arch', 'scallop', 'drop', 'gem', 'point'], busy: .9, band: .6, edge: ['scallop', 'points', 'pearls'], ctr: ['double', 'triple'], size: 1.04, tip: 'Small and even beats fast. Take a break between rings.' },
  { g: 'Lotus heart mandalas', n: 80, kind: 'lotus', count: 3, main: ['lotus'], other: ['lotus', 'point', 'arch', 'drop'], busy: .75, band: .45, edge: ['', 'points', 'pearls'], ctr: ['flower', 'double'], size: 1.03, tip: 'Swell each petal out, then sweep in to a fine tip.' },
  { g: 'Garden heart mandalas', n: 70, kind: 'garden', count: 3, main: ['leaf', 'feather', 'fly'], other: ['leaf', 'drop', 'petal', 'star5', 'tulip'], busy: .65, band: .35, edge: ['', 'scallop', 'pearls'], ctr: ['flower', 'double'], size: 1.03, tip: 'Draw the middle line of each leaf or wing first.' }
];
const NS = [10, 12, 14, 16, 18];
FAM.forEach((F, fi) => {
  const r = mkr(F.g), all = []; PAL.forEach((P, i) => NS.forEach(N => all.push([i, N]))); for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  all.slice(0, F.n).forEach(([pal, N], i) => {
    const q = mkr(F.g + i), main = F.main[i % F.main.length], count = F.count + (q() < (F.kind === 'lace' ? .5 : .15) && F.count > 1 && F.kind !== 'simple' ? 1 : 0), at = Math.floor(q() * count) || (count > 1 ? 1 : 0), rings = [];
    /* the main ring sits further out the more shapes it holds, so that they keep a good shape */
    const where = Math.min(count - 1, N >= 14 ? count - 1 : at); let last = '';
    for (let j = 0; j < count; j++) {
      const isMain = j === where, pool = F.other.filter(x => x !== last && x !== main), k = isMain ? main : pick(q, pool); last = k;
      rings.push({ t: 'm', k, h: HT[k] * F.size * (.9 + q() * .2), n: isMain ? N : 0, deco: decoFor(q, k, F.busy), gaps: q() < .2 });
      if (q() < F.band) rings.push({ t: 'band', k: pick(q, BANDS) });
    }
    const p = { seed: F.g + i + 'x', pal, shape: Math.floor(q() * 3), ctr: pick(q, F.ctr), edge: pick(q, F.edge), rings };
    const what = M[main].n, name = `${PAL[pal][0]} ${F.kind === 'sweetheart' ? 'sweetheart' : F.kind + ' heart'} mandala with ${N} ${what}`, f = { id: 'heart-mandala-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, latin: 'Hearts inside hearts, from the middle out', group: F.g, tip: F.tip };
    f.draw = S => { S.finish = () => build(p); }; OUT.push(f);
  });
});
globalThis.HEART_MANDALAS = OUT.slice();
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...OUT);
}

;return FLOWERS; });
