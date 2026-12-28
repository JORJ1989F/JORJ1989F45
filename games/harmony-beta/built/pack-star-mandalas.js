/* made by build.js; change the original file instead */
PACK("star-mandalas", () => {
const FLOWERS = [];
/* 500 star mandalas to draw, ring by ring from the centre out. Uses the tools in sketch.js, same format as flowers.js.
   Load after sketch.js and before app.js. Entries are added to the end of FLOWERS if it exists,
   and are always available on their own as STAR_MANDALAS. */
{
const OUT = [], CX = 200, CY = 250, SIZE = 184;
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

/* ---------- the plan of one mandala ---------- */
function plan(p) {
  const r = mkr(p.seed), [, dark, c1, c2, c3, light, acc] = PAL[p.pal], cols = [c1, c2, c3], N = p.N, it = [], steps = [], grads = [];
  let z = 0, R = 0, ring = 0, ci = Math.floor(r() * 3);
  const step = (say, hint) => { const s = { say, hint, it: [] }; steps.push(s); return s; }, next = () => cols[ci++ % 3], put = (s, o) => { o.w ??= .72; s.it.push(o); it.push(o); return o; };
  /* colour that changes from the base of a ring to its tips */
  const shade = (a, b, r0, r1) => { const k = 9; grads.push({ r: r1, c: range(k).map(i => mix(a, b, Math.max(0, Math.min(1, (i / (k - 1) * r1 - r0) / (r1 - r0))))) }); return '@' + (grads.length - 1); };
  const disc = (rad, fill, say, hint) => { put(step(say || 'A circle around it', hint || 'Turn the page as you go. It keeps the curve smooth.'), { disc: rad, fill, z: --z }); R = rad; };
  const count = (m, h, r0) => { let best = N, bs = 1e9; const goal = (m.asp[0] + m.asp[1]) / 2; for (const k of [1, 2, 3, 4, 5, 6]) { const n = N * k; if (n > p.maxN) break; const a = 2 * (r0 + h * m.pk) * Math.tan(Math.PI / n) / h, s = a < m.asp[0] ? (m.asp[0] - a) * 4 : a > m.asp[1] ? (a - m.asp[1]) * 1.3 : Math.abs(a - goal) * .1; if (s < bs) { bs = s; best = n; } } return best; };
  const place = (P, w, h, r0) => P.map(([x, y]) => [x * w, -(r0 + y * h)]);
  /* a ring of shapes */
  const motif = (key, h, o = {}) => {
    const m = M[key], r0 = Math.max(0, R - (o.sink ?? 1.5)), n = o.n || count(m, h, r0), w = Math.min(2 * (r0 + h * m.pk) * Math.tan(Math.PI / n) * (o.fw || .97), h * m.asp[1] * 1.12), off = o.off || 0, a = o.a || next(), b = o.b || mix(a, light, .62), zz = --z, first = !ring++;
    const s = step(o.say || `Ring ${ring}: ${n} ${m.n}`, m.hint + (first ? ' Do top, bottom, left and right first, then fill the gaps.' : ''));
    const line = P => (m.st ? P : P); put(s, { n, off, P: line(place(m.out, w, h, r0)), fill: shade(a, b, r0, r0 + h), z: zz, r0, r1: r0 + h });
    (o.deco || []).forEach((d, k) => { const D = DECO[d](m), q = step(`Ring ${ring}: ${D.say}`, D.hint); (D.shapes || []).forEach(([Q, c], j) => put(q, { n, off, P: place(Q, w, h, r0), fill: c === 5 ? acc : c === 4 ? (j % 2 ? acc : light) : mix(a, light, .35), z: zz + .1 + k * .1 + j * .01, deco: 1, w: .55 })); (D.lines || []).forEach(Q => put(q, { n, off, P: place(Q, w, h, r0), line: 1, z: zz + .3, w: .5 })); if (D.dots) put(q, { n, off, D: place(D.dots, w, h, r0), z: zz + .35, w: o.dw || 1.7 }); });
    if (o.back) { const zb = --z, h2 = h * (o.back === 2 ? .98 : .86), q = step(`Ring ${ring}: more ${m.n} behind`, 'Only the tips show in the gaps. Stop your line where it meets the front ones.'), a2 = mix(a, dark, .45); put(q, { n, off: off + 180 / n, P: place(m.out, w, h2, r0), fill: shade(a2, mix(a2, light, .3), r0, r0 + h2), z: zb }); }
    if (o.tips) { const q = step(o.tips === 2 ? 'A bead on every tip' : 'A dot past every tip', 'Same distance every time.'); if (o.tips === 2) put(q, { n, off, P: ell(0, -(r0 + h + 5), 4, 4), fill: acc, z: zz - .2, w: .6 }); else put(q, { n, off, D: [[0, -(r0 + h + 5.5)]], z: 90, w: 2.2 }); }
    if (o.gaps) { const q = step('Dots between the tips', 'One in every gap.'); put(q, { n, off: off + 180 / n, D: o.gaps === 2 ? [[0, -(r0 + h * .93)], [0, -(r0 + h * .93 + 7)]] : [[0, -(r0 + h * .96)]], z: 90, w: 2 }); }
    R = r0 + h; return { n, off, w };
  };
  /* a narrow band between two circles */
  const band = kind => {
    const h = { beads: 10, zig: 11, wave: 10, dots: 8, bars: 9, tri: 11, scal: 10, eyes: 11, plain: 6 }[kind], r0 = R, mid = r0 + h / 2, bg = kind === 'plain' ? dark : kind === 'beads' ? dark : pick(r, [light, mix(next(), light, .55), mix(acc, light, .4)]);
    const per = d => { let n = N; while (2 * Math.PI * mid / (n + N) >= d && n + N <= 144) n += N; return n; }; ring++;
    disc(r0 + h, bg, 'A circle a little further out', 'Leave an even gap. This makes a band to decorate.'); const zz = z + .5;
    if (kind === 'beads') { const n = per(10.6), q = Math.min(h * .4, Math.PI * mid / n * .92); put(step(`Beads in the band`, 'Small circles, side by side, all the way round.'), { n, off: 0, P: ell(0, -mid, q, q), fill: pick(r, [acc, light]), z: zz, w: .6 }); }
    if (kind === 'dots') put(step('Dots in the band', 'Tap, tap, tap. Keep the spacing even.'), { n: per(9), off: 0, D: [[0, -mid]], z: zz, w: 1.9 });
    if (kind === 'bars') put(step('Short lines across the band', 'Like the marks on a clock.'), { n: per(7), off: 0, P: [[0, -r0 - .5], [0, -r0 - h + .5]], line: 1, z: zz, w: .7 });
    if (kind === 'zig' || kind === 'wave') { const n = per(kind === 'zig' ? 11 : 15), T = 360 / n, P = range(kind === 'zig' ? 3 : 13).map((i, _, A) => { const u = i / (A.length - 1), y = kind === 'zig' ? (i === 1 ? .88 : .12) : .5 + .34 * Math.sin(u * 2 * Math.PI), q = r0 + h * y; return [Math.sin((u - .5) * T * DEG) * q, -Math.cos((u - .5) * T * DEG) * q]; }); put(step(kind === 'zig' ? 'A zigzag in the band' : 'A wave in the band', kind === 'zig' ? 'Up and down without lifting the pencil.' : 'One flowing line that joins up with itself.'), { n, off: 0, P, line: 1, z: zz, w: .8 }); }
    if (kind === 'tri') { const n = per(12), w = 2 * r0 * Math.tan(Math.PI / n) * .98; put(step('Little triangles in the band', 'They stand on the inner circle.'), { n, off: 0, P: [[-w / 2, -r0], [0, -r0 - h * .92], [w / 2, -r0], [-w / 2, -r0]], fill: pick(r, [acc, dark, c1]), z: zz, w: .6 }); }
    if (kind === 'scal') { const n = per(14), w = 2 * r0 * Math.tan(Math.PI / n) * .99; put(step('Small arches in the band', 'A row of tiny hills.'), { n, off: 0, P: M.scallop.out.map(([x, y]) => [x * w, -(r0 + y * h * .82)]), fill: pick(r, [acc, c2, c3]), z: zz, w: .6 }); }
    if (kind === 'eyes') { const n = per(17), w = 2 * mid * Math.tan(Math.PI / n) * .92; put(step('Slim ovals in the band', 'Pointed at both ends, nose to tail.'), { n, off: 0, P: [...spline([[-w / 2, -mid], [0, -mid - h * .38], [w / 2, -mid]], 6), ...spline([[w / 2, -mid], [0, -mid + h * .38], [-w / 2, -mid]], 6).slice(1)], fill: pick(r, [acc, c1, c3]), z: zz, w: .6 }); }
  };
  /* ---- big stars ---- */
  const starPts = (n, hi, lo, c) => { const V = range(2 * n + 1).map(i => polar(0, 0, i * 180 / n, i % 2 ? lo : hi)); if (!c) return V; const out = [V[0]]; for (let i = 1; i < V.length; i++) { const a = V[i - 1], b = V[i], m = [(a[0] + b[0]) / 2 * (1 + c), (a[1] + b[1]) / 2 * (1 + c)]; for (let j = 1; j <= 12; j++) { const t = j / 12, u = 1 - t; out.push([u * u * a[0] + 2 * u * t * m[0] + t * t * b[0], u * u * a[1] + 2 * u * t * m[1] + t * t * b[1]]); } } return out; };
  const words = { 5: 'five', 6: 'six', 8: 'eight', 10: 'ten', 12: 'twelve' };
  const bigStar = o => {
    disc(R + 2, o.base === 'dark' ? dark : o.base === 'light' ? light : mix(next(), light, .65), 'A circle a little further out', 'The inner corners of the star will sit on it.');
    const n = N, r0 = R - .5, r1 = r0 + Math.max(30, r0 * o.reach), h = r1 - r0, c = o.curve || 0, a = next(), b = mix(a, light, .55), zz = --z, half = 180 / n; ring++;
    const tipsStep = step(`Mark ${words[n]} points for the star`, 'A dot on every slice line, all the same distance out.'); put(tipsStep, { n, off: 0, D: [[0, -r1]], z: 90, w: 2 });
    put(step(`The big ${words[n]}-point star`, c < 0 ? 'Let each side curve gently inwards.' : c > 0 ? 'Let each side bulge gently outwards.' : 'Straight lines from each dot down to the circle, halfway between.'), { n: 1, off: 0, P: starPts(n, r1, r0, c), fill: shade(a, b, r0, r1), z: zz, w: .85 });
    /* half width of a point at distance y out from the centre */
    const V = polar(0, 0, half, r0), wide = y => V[0] * Math.max(0, (r1 - y) / (r1 + V[1])) * (1 + c * .8);
    if (o.facet) { const q = step('A line down the middle of every point', 'Then colour one half darker, so the star looks folded.'); put(q, { n, off: 0, P: [[0, -r0], [0, -r1]], line: 1, z: zz + .4, w: .6 }); put(q, { n, off: 0, P: [[0, -r1], [V[0], V[1]], [0, -r0], [0, -r1]], fill: mix(a, dark, .45), z: zz + .05, hide: 1 }); }
    if (o.kite) { const q = step(o.kite === 2 ? 'Two shapes inside every point' : 'A slim diamond inside every point', 'Keep the gap to the edge even.'); const kite = (lo, hi, f) => [[0, -hi], [wide(lo + (hi - lo) * .35) * f, -(lo + (hi - lo) * .35)], [0, -lo], [-wide(lo + (hi - lo) * .35) * f, -(lo + (hi - lo) * .35)], [0, -hi]]; put(q, { n, off: 0, P: kite(r0 + h * .08, r1 - h * .2, .62), fill: o.facet ? acc : mix(a, light, .7), z: zz + .1, w: .55 }); if (o.kite === 2) put(q, { n, off: 0, P: kite(r0 + h * .18, r1 - h * .45, .3), fill: acc, z: zz + .2, w: .55 }); }
    if (o.dotted) put(step('Dots inside every point', 'Big near the middle, small near the tip.'), { n, off: 0, D: [[0, -(r0 + h * .2)], [0, -(r0 + h * .4)], [0, -(r0 + h * .58)]], z: 91, w: 2 });
    if (o.rim) { const q = step('A second line around the star', 'Stay the same distance from the first.'); put(q, { n: 1, off: 0, P: starPts(n, r1 + 7, r0 + 4.5, c), fill: mix(acc, light, .25), z: zz - .1, w: .7 }); }
    let top = o.rim ? r1 + 7 : r1;
    if (o.back) { const hb = r0 + h * o.back, col = mix(next(), dark, .2); put(step(`A second star behind, turned halfway`, 'Its points show in the gaps. Stop where it meets the front star.'), { n: 1, off: 0, P: spin(starPts(n, hb, r0 - 1, c), half), fill: shade(col, mix(col, light, .5), r0, hb), z: --z, w: .8 }); top = Math.max(top, hb); if (o.third) { const h3 = r0 + h * o.third; put(step('Thin spikes behind both stars', 'Two straight lines to each spike.'), { n: 2 * n, off: half / 2, P: [[-3.2, -r0], [0, -h3], [3.2, -r0], [-3.2, -r0]], fill: acc, z: --z, w: .6 }); top = Math.max(top, h3); } }
    if (o.ball) { put(step('A bead on every point', 'Small circles sitting on the tips.'), { n, off: 0, P: ell(0, -((o.rim ? r1 + 7 : r1) + 4), 4.2, 4.2), fill: acc, z: zz - .3, w: .6 }); top = Math.max(top, r1 + (o.rim ? 15 : 8)); }
    if (o.between) { put(step('A little star between the points', 'Four tiny points make a sparkle.'), { n, off: half, P: starPts(4, 8.5, 2.6, 0).map(([x, y]) => [x, y - (r0 + h * .82)]), fill: acc, z: 80, w: .6 }); top = Math.max(top, r0 + h * .82 + 9); }
    R = top;
  };
  /* ---- woven stars: join every point to one further round ---- */
  const weave = o => {
    const m = N * o.mul, k = o.skip, ca = Math.cos(Math.PI * k / m), r0 = R, r1 = r0 / ca * 1.04, zd = --z; ring++;
    put(step('A big circle for the next star', 'Press lightly. The points go on this circle.'), { disc: r1 + 2, fill: mix(next(), light, o.pale), z: zd }); R = r1 + 2;
    put(step(`Mark ${m} dots just inside it`, 'Space them evenly, using your slice lines.'), { n: m, off: 0, D: [[0, -r1]], z: 92, w: 2 });
    const V = i => polar(0, 0, i * 360 / m, r1), inR = r1 * ca / Math.cos(Math.PI * (k - 1) / m), a = next();
    put(step(`Join every dot to the one ${k} places along`, 'Use a ruler. Go all the way round until the star closes.'), { n: m, off: 0, P: [V(0), V(k)], line: 1, z: zd + .6, w: .8 });
    put(steps[steps.length - 1], { n: 1, off: 0, P: starPts(m, r1, inR, 0), fill: shade(a, mix(a, light, .5), r0, r1), z: zd + .2, hide: 1 });
    if (o.core) put(step('A dot inside every point', 'Press once and lift.'), { n: m, off: 0, D: [[0, -(inR + (r1 - inR) * .42)]], z: 93, w: 2.1 });
  };
  /* ---- centre ---- */
  const ctr = p.ctr;
  if (ctr === 'dot') disc(9, acc, 'A small circle in the middle', 'Start on the cross of the guide lines. Everything grows from here.');
  if (ctr === 'eye') { disc(6, dark, 'A tiny circle in the middle', 'Start on the cross of the guide lines.'); disc(13, acc, 'A second circle around it', 'Keep the gap even all the way round.'); }
  if (ctr === 'moon') { put(step('A crescent moon in the middle', 'A big curve, then a smaller one inside it.'), { n: 1, off: 90, P: M.moon.out.map(([x, y]) => [x * 30, -(y * 30 - 15)]), fill: acc, z: --z }); disc(20, dark, 'A circle around the moon', 'This is the night sky.'); }
  if (ctr === 'sun') { disc(12, acc, 'The sun', 'A circle on the cross of the guide lines.'); const w = 2 * 12 * Math.tan(Math.PI / N); put(step(`${N} short sun rays`, 'Small triangles all round.'), { n: N, off: 0, P: [[-w / 2, -11.5], [0, -22], [w / 2, -11.5], [-w / 2, -11.5]], fill: c2, z: --z }); disc(25, light, 'A circle that touches the rays', 'Just past the tips.'); }
  if (ctr === 'heart') { const n = 4; put(step('Four hearts, points together', 'Their points meet in the middle.'), { n, off: 45, P: M.heart.out.map(([x, y]) => [x * 21, -(1.5 + y * 20)]), fill: c1, z: --z }); disc(25, light, 'A circle around the hearts', 'Just touching them.'); }
  if (ctr === 'star') { const q = N > 8 ? N / 2 : N, P = range(2 * q + 1).map(i => polar(0, 0, i * 180 / q, i % 2 ? 9.5 : 22)); disc(4.5, dark, 'A tiny circle in the middle', 'Start on the cross of the guide lines.'); put(step(`A star with ${q} points`, 'Straight lines, out and in.'), { n: 1, off: 0, P, fill: acc, z: --z }); disc(24.5, mix(c1, light, .3), 'A circle that touches the points', 'It holds the star in place.'); }
  if (ctr === 'swirl') put(step('A swirl in the middle', 'Start in the centre and wind outwards.'), { n: 1, off: 0, P: range(70).map(i => polar(0, 0, i * 360 * 2.6 / 69, 1 + 12.5 * i / 69)), line: 1, z: 1 }), disc(15.5, mix(acc, light, .35), 'A circle around the swirl');
  /* ---- rings ---- */
  p.rings.forEach(q => {
    if (q.t === 'star') return bigStar(q); if (q.t === 'weave') return weave(q); if (q.t === 'band') return band(q.k); if (q.t === 'disc') return disc(R + (q.g ?? 2.5), q.c === 'dark' ? dark : q.c === 'light' ? light : mix(cols[(ci + 1) % 3], light, .68));
    motif(q.k, q.h * p.f, q);
  });
  return { it, steps, grads, R, N };
}

/* ---------- turn the plan into lines and colours ---------- */
const thinP = (P, tol) => { if (P.length < 4) return P; const keep = new Uint8Array(P.length); keep[0] = keep[P.length - 1] = 1; const st = [[0, P.length - 1]]; while (st.length) { const [a, b] = st.pop(); if (b - a < 2) continue; const A = P[a], B = P[b], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy); let m = 0, k = -1; for (let i = a + 1; i < b; i++) { const d = l < 1e-6 ? Math.hypot(P[i][0] - A[0], P[i][1] - A[1]) : Math.abs((P[i][0] - A[0]) * dy - (P[i][1] - A[1]) * dx) / l; if (d > m) { m = d; k = i; } } if (m > tol) { keep[k] = 1; st.push([a, k], [k, b]); } } return P.filter((_, i) => keep[i]); };
const dstr = P => 'M' + P.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L');
function build(p) {
  const { it, steps, grads, N } = plan(p); let ext = 0;
  it.forEach(o => { if (o.disc) ext = Math.max(ext, o.disc); (o.P || o.D || []).forEach(q => { ext = Math.max(ext, Math.hypot(q[0], q[1])); }); });
  const k = SIZE / ext, at = P => P.map(q => [CX + q[0] * k, CY + q[1] * k]), solids = it.filter(o => o.disc || (o.P && !o.line));
  solids.forEach(o => { if (!o.disc) { o.bb = bbox(o.P); o.lo = Math.min(...o.P.map(q => Math.hypot(q[0], q[1]))); o.hi = Math.max(...o.P.map(q => Math.hypot(q[0], q[1]))); } });
  /* is a point covered by something nearer the front? shapes repeat around the circle, so one test per ring is enough */
  const seen = (z, x, y, me) => { const d = Math.hypot(x, y), a = Math.atan2(x, -y) / DEG; for (const o of solids) { if (o.z <= z || o === me) continue; if (o.disc) { if (d < o.disc - .05) return false; continue; } if (d > o.hi || d < o.lo - 1 && o.n > 1) continue; const T = 360 / o.n, j = Math.round((a - o.off) / T), q = spin([[x, y]], -(o.off + j * T))[0]; if (q[0] > o.bb[0] && q[0] < o.bb[2] && inside(o.P, q[0], q[1])) return false; } return true; };
  const trace = (P, z, me) => { const D = [P[0]]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], m = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)); for (let j = 1; j <= m; j++) D.push([lerp(a[0], b[0], j / m), lerp(a[1], b[1], j / m)]); } const segs = []; let cur = null, pr = null, pv = false; const cut = (a, b) => { for (let i = 0; i < 5; i++) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (seen(z, m[0], m[1], me)) a = m; else b = m; } return a; }; for (const q of D) { const v = seen(z, q[0], q[1], me); if (v) { if (!cur) segs.push(cur = pr ? [cut(q, pr)] : []); cur.push(q); } else if (pv) { cur.push(cut(pr, q)); cur = null; } pr = q; pv = v; } if (segs.length > 1) { const f = segs[0], l = segs[segs.length - 1], a = f[0], b = l[l.length - 1]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < .5) { segs.pop(); segs[0] = [...l, ...f.slice(1)]; } } return segs.filter(s => len(s) > 1.6); };
  const lines = o => {
    if (o.hide) return [];
    if (o.disc) return trace(ell(0, 0, o.disc), o.z, o).map(s => ({ d: dstr(thinP(at(s), .08)), l: len(s) * k, w: o.w }));
    const T = 360 / o.n, m = Math.max(1, o.n / N), reps = o.n >= N && Number.isInteger(m) ? m : o.n, out = [];
    if (o.D) return range(o.n).flatMap(i => spin(o.D, o.off + i * T).filter(q => seen(o.z, q[0], q[1], null)).map(q => { const c = at([q])[0]; return { d: `M${r1(c[0])} ${r1(c[1])}l.1 .1`, l: 3, w: o.w, dot: true }; }));
    const base = range(reps).map(i => trace(spin(o.P, o.off + i * T), o.z, o).map(s => thinP(s, .07)));
    for (let i = 0; i < o.n; i++) base[i % reps].forEach(s => { const Q = i < reps ? s : spin(s, Math.floor(i / reps) * T * reps); out.push({ d: dstr(at(Q)), l: Math.max(3, len(s) * k), w: o.w }); });
    return out;
  };
  const guides = [{ say: 'Light guide: circles', hint: 'Use a compass, or draw round cups and plates. Press softly.', lines: () => [1, .74, .48, .24].map(f => ({ d: dstr(thinP(at(ell(0, 0, ext * f)), .08)), l: 2 * Math.PI * ext * f * k * .5, w: 1 })) }, { say: `Light guide: ${N} slices`, hint: 'Cut the circle like a pizza. Every ring repeats once in each slice.', lines: () => range(N).map(i => ({ d: dstr(at([[0, 0], polar(0, 0, i * 360 / N, ext)])), l: ext * k, w: 1 })) }];
  const lazy = (s, guide, f) => { let v; return { say: s.say, hint: s.hint, guide, get lines() { return v ||= f(); } }; };
  let F;
  return {
    steps: [...guides.map(s => lazy(s, true, s.lines)), ...steps.map(s => lazy(s, false, () => s.it.flatMap(lines)))],
    get fills() { return F ||= solids.slice().sort((a, b) => a.z - b.z).flatMap(o => o.disc ? [{ d: dstr(thinP(at(ell(0, 0, o.disc)), .08)) + 'Z', c: o.fill }] : range(o.n).map(i => ({ d: dstr(thinP(at(spin(o.P, o.off + i * 360 / o.n)), .12)) + 'Z', c: o.fill }))); },
    grads: grads.map(g => ({ x: CX, y: CY, r: r1(g.r * k), c: g.c }))
  };
}

/* ---------- the collection ---------- */
const BANDS = ['beads', 'zig', 'wave', 'dots', 'bars', 'tri', 'scal', 'eyes'];
const ringOf = (r, k, h, extra) => ({ t: 'm', k, h: h * (.88 + r() * .24), sink: ['tri', 'arch', 'scallop'].includes(k) ? .5 : k === 'star5' ? -2.5 : 1.5, fw: k === 'star5' ? .86 : .97, deco: ['tri', 'arch', 'scallop'].includes(k) ? (r() < .5 ? ['inner'] : []) : k === 'star5' ? [] : r() < .55 ? [pick(r, ['inner', 'dot', 'inner', 'vein'])] : [], back: 0, ...extra });
const gap = (r, c) => ({ t: 'disc', g: r() < .5 ? .5 : 3, c: c || pick(r, ['tint', 'tint', 'light', 'dark']) });
const curveOf = r => pick(r, [0, 0, 0, -.07, -.12, .07]);
const inside1 = (r, pool) => { const k = pick(r, pool); return [ringOf(r, k, k === 'star5' ? 19 : k === 'scallop' ? 13 : 23)]; };
const addBand = (r, L) => { L.push(gap(r, 'tint'), { t: 'band', k: pick(r, BANDS) }); };
const REACH = { 5: [.75, 1.05], 6: [.65, .95], 8: [.5, .8], 10: [.4, .65], 12: [.35, .58] };
const reach = (r, N) => lerp(REACH[N][0], REACH[N][1], r());
const FAM = [
  { g: 'Classic star mandalas', n: 100, kind: 'classic', ctr: ['dot', 'eye', 'star'], tip: 'Mark all the points of a star before you draw its sides.',
    make: (r, N) => { const L = inside1(r, ['gem', 'tri', 'point', 'petal', 'scallop', 'drop']); L.push({ t: 'star', reach: reach(r, N), curve: curveOf(r), kite: r() < .7 ? (r() < .3 ? 2 : 1) : 0, rim: r() < .5, ball: r() < .5, dotted: false }); if (!L[L.length - 1].kite) L[L.length - 1].dotted = true; if (r() < .4) addBand(r, L); return L; } },
  { g: 'Layered star mandalas', n: 90, kind: 'layered', ctr: ['star', 'eye', 'dot'], tip: 'Draw the front star first, then only the parts of the back star that show.',
    make: (r, N) => { const L = inside1(r, ['gem', 'tri', 'point', 'star5', 'arch']); const s = { t: 'star', reach: reach(r, N), curve: curveOf(r), kite: r() < .65 ? 1 : 0, rim: r() < .45, back: lerp(.82, 1.12, r()), ball: r() < .25 }; if (r() < .55) { s.third = Math.max(s.back, 1) + .15; s.ball = false; } L.push(s); if (r() < .35) addBand(r, L); return L; } },
  { g: 'Compass star mandalas', n: 80, kind: 'compass', ctr: ['eye', 'dot', 'star'], tip: 'Colour the same side of every point dark. The star will look raised.',
    make: (r, N) => { const L = r() < .5 ? [{ t: 'disc', g: 8, c: 'light' }] : inside1(r, ['tri', 'scallop', 'gem']); if (r() < .7) addBand(r, L); L.push({ t: 'star', facet: true, reach: reach(r, N) * 1.25, curve: pick(r, [0, 0, 0, -.06]), back: r() < .7 ? lerp(.55, .78, r()) : 0, rim: r() < .25, ball: r() < .3, base: pick(r, ['light', 'light', 'dark', '']) }); if (r() < .4) addBand(r, L); return L; } },
  { g: 'Woven star mandalas', n: 80, kind: 'woven', ctr: ['dot', 'eye'], tip: 'A ruler and careful dots make these look very neat.',
    make: (r, N) => { const mul = 1, m = N, skip = m <= 8 ? (m === 8 && r() < .5 ? 3 : 2) : m === 10 ? pick(r, [2, 3]) : pick(r, [3, 4]); const L = inside1(r, ['gem', 'point', 'petal', 'tri', 'drop']); L.push({ t: 'weave', mul, skip, pale: pick(r, [.65, .8, .45]), core: r() < .6 }); const x = r(); if (x < .35) addBand(r, L); else if (x < .75) { L.push(gap(r, 'tint'), ringOf(r, pick(r, ['tri', 'gem', 'point', 'scallop', 'arch']), 20, { tips: r() < .5 ? 2 : 0 })); } return L; } },
  { g: 'Blossom star mandalas', n: 80, kind: 'blossom', ctr: ['swirl', 'eye', 'dot'], tip: 'Draw the soft petals freehand and the star with a ruler.',
    make: (r, N) => { const L = inside1(r, ['petal', 'drop', 'tulip', 'lotus', 'heart']); L.push({ t: 'star', reach: reach(r, N), curve: pick(r, [0, -.08, .08]), kite: r() < .6 ? 1 : 0, rim: r() < .35, dotted: r() < .3 }); L.push(gap(r, 'tint'), ringOf(r, pick(r, ['petal', 'drop', 'lotus', 'tulip', 'point']), 27, { back: r() < .55 ? 1 : 0, tips: r() < .35 ? 1 : 0 })); return L; } },
  { g: 'Sparkle star mandalas', n: 70, kind: 'sparkle', ctr: ['star', 'eye', 'dot'], tip: 'Curve every side the same amount. Turning the page helps.',
    make: (r, N) => { const L = inside1(r, ['star5', 'star5', 'point', 'drop']); L.push({ t: 'star', reach: reach(r, N) * 1.2, curve: pick(r, [-.14, -.18, -.22]), between: true, ball: r() < .5, rim: r() < .35, kite: r() < .5 ? 1 : 0, dotted: r() < .35, base: pick(r, ['dark', 'dark', '']) }); if (r() < .5) { L.push(gap(r, 'dark'), ringOf(r, 'star5', 17, { tips: r() < .5 ? 1 : 0 })); } return L; } }
];
FAM.forEach(F => {
  const r = mkr(F.g), all = []; PAL.forEach((P, i) => [5, 6, 8, 10, 12].forEach(N => all.push([i, N]))); for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  all.slice(0, F.n).forEach(([pal, N], i) => {
    const q = mkr(F.g + i), p = { seed: F.g + i + 'x', pal, N, maxN: 40, f: 1, ctr: pick(q, F.ctr), rings: F.make(q, N) };
    const name = `${PAL[pal][0]} ${F.kind} star mandala with ${N} points`, f = { id: 'star-mandala-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, latin: `${N === 8 ? 'An' : 'A'} ${N}-point star at its heart`, group: F.g, tip: F.tip };
    f.draw = S => { S.finish = () => build(p); }; OUT.push(f);
  });
});
globalThis.STAR_MANDALAS = OUT.slice();
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...OUT);
}

;return FLOWERS; });
