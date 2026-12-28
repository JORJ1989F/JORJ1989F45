/* made by build.js; change the original file instead */
PACK("cat-mandalas", () => {
const FLOWERS = [];
/* 500 cat mandalas to draw, ring by ring from the centre out. Uses the tools in sketch.js, same format as flowers.js.
   Load after sketch.js and before app.js. Entries are added to the end of FLOWERS if it exists,
   and are always available on their own as CAT_MANDALAS. */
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


/* ---------- cat motifs ---------- */
const HEAD = [...spline([[0, .08], [.3, .12], [.47, .34], [.46, .58], [.42, .68]], 6), [.44, 1], [.17, .8], ...spline([[.17, .8], [0, .84], [-.17, .8]], 6).slice(1), [-.44, 1], [-.42, .68], ...spline([[-.42, .68], [-.46, .58], [-.47, .34], [-.3, .12], [0, .08]], 6).slice(1)];
M.cathead = { n: 'cat faces', out: HEAD, pk: .45, asp: [.95, 1.15], hint: 'A round chin, then two pointed ears.' };
M.paw = { n: 'paw prints', out: soft([[0, .04], [.33, .09], [.46, .32], [.36, .52], [.5, .7], [.38, .86], [.24, .8], [.18, .98], [.05, .97], [0, .86]]), pk: .55, asp: [.8, 1.05], hint: 'A soft shape with four bumps for toes.' };
M.fish = { n: 'fish', out: sharp([[0, .14], [.3, 0], [.1, .28], [.36, .5], [.34, .76], [.16, .94], [0, 1]]), pk: .65, asp: [.6, .85], hint: 'A fan tail, then a plump body.' };
M.sitcat = { n: 'sitting cats', out: [...spline([[0, .02], [.3, .03], [.4, .2], [.3, .42], [.17, .54]], 6), ...spline([[.17, .54], [.3, .64], [.31, .78], [.27, .84]], 5).slice(1), [.29, 1], [.11, .9], [0, .92], [-.11, .9], [-.29, 1], [-.27, .84], ...spline([[-.27, .84], [-.31, .78], [-.3, .64], [-.17, .54]], 5).slice(1), ...spline([[-.17, .54], [-.3, .42], [-.4, .2], [-.3, .03], [0, .02]], 6).slice(1)], pk: .25, asp: [.7, .95], hint: 'A wide bottom, a narrow neck, then the head and ears.' };
M.yarn = { n: 'balls of wool', out: range(33).map(i => { const a = i / 32 * 2 * Math.PI; return [Math.sin(a) * .48, .5 - Math.cos(a) * .48]; }), pk: .5, asp: [.95, 1.1], hint: 'A round ball. It does not need to be perfect.' };
const face = (y, s) => ({ eyes: [[-.17 * s, y], [.17 * s, y]], nose: [[-.05 * s, y - .1], [.05 * s, y - .1], [0, y - .15], [-.05 * s, y - .1]], mouth: both(seg([0, y - .15], [.04 * s, y - .21], [.11 * s, y - .19])), whisk: [...both([[.18 * s, y - .12], [.4 * s, y - .09]]), ...both([[.18 * s, y - .17], [.39 * s, y - .2]])] });
const catface = y => () => { const f = face(y, 1); return { say: 'a face on each cat', hint: 'Two dots for eyes, a little nose, a mouth and whiskers.', dots: f.eyes, lines: [f.nose, ...f.mouth, ...f.whisk] }; };
DECO.face = catface(.52);
DECO.sitface = () => ({ say: 'faces and paws', hint: 'Small face at the top, two lines for the front legs.', dots: [[-.09, .77], [.09, .77]], lines: [[[-.03, .7], [.03, .7], [0, .67], [-.03, .7]], ...both([[.08, .08], [.07, .34]]), ...both([[.1, .69], [.24, .71]])] });
DECO.ears = () => ({ say: 'the insides of the ears', hint: 'A small triangle inside each ear.', shapes: [[[[.38, .9], [.25, .79], [.37, .74], [.38, .9]], 5], [[[-.38, .9], [-.25, .79], [-.37, .74], [-.38, .9]], 5]] });
DECO.stripes = () => ({ say: 'stripes on each forehead', hint: 'Three short lines between the ears.', lines: [[[0, .82], [0, .66]], ...both([[.11, .8], [.09, .67]])] });
DECO.pads = () => ({ say: 'the pads and toes', hint: 'One big pad, then four little ones.', shapes: [[soft([[0, .16], [.2, .18], [.24, .34], [.1, .46], [0, .43]]), 5], [ell(-.33, .71, .08, .09), 4], [ell(-.12, .82, .08, .09), 4], [ell(.12, .82, .08, .09), 4], [ell(.33, .71, .08, .09), 4]] });
DECO.fishbits = () => ({ say: 'eyes and scales', hint: 'A dot for the eye and small curves for scales.', dots: [[.13, .8]], lines: [seg([-.3, .68], [0, .62], [.3, .68]), seg([-.2, .5], [-.1, .44], [0, .5]), seg([0, .5], [.1, .44], [.2, .5]), seg([-.1, .38], [0, .32], [.1, .38])] });
DECO.wool = () => ({ say: 'the wool wound round each ball', hint: 'Curved lines, two one way and two the other.', lines: [seg([-.42, .3], [-.02, .5], [.2, .93]), seg([-.3, .16], [.12, .38], [.36, .8]), seg([-.45, .58], [0, .42], [.4, .24]), seg([-.38, .76], [.06, .62], [.46, .46])] });

/* ---------- the big cat in the middle: x across, y down, head about 80 wide ---------- */
const FUR = [['ginger', '#e8953f', '#b9631c'], ['grey', '#9aa3ad', '#5f6975'], ['black', '#454652', '#22232b'], ['white', '#f4f1ea', '#cfc8ba'], ['cream', '#f1d9ad', '#cc9f63'], ['brown', '#a9754d', '#6f4729'], ['tuxedo', '#3b3d49', '#f7f5ef'], ['siamese', '#eadbc0', '#6e5140'], ['calico', '#f6efe2', '#e08a3a']];
const COAT = { ginger: 'stripes', grey: 'stripes', black: 'plain', white: 'plain', cream: 'stripes', brown: 'stripes', tuxedo: 'muzzle', siamese: 'mask', calico: 'patches' };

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
  /* ---- the cat in the middle ---- */
  const bigCat = () => {
    const [fur, f1, f2] = FUR[p.fur], coat = COAT[fur], dk = fur === 'black' || fur === 'tuxedo', ink = '#2b2b33', iris = pick(r, ['#8fbf5a', '#f2b93b', '#5aa9d6', '#d99a3c']);
    disc(49, p.bg === 'dark' ? dark : p.bg === 'light' ? light : mix(c1, light, .45), 'A circle in the middle', 'This is the window your cat looks out of. Keep it big.');
    const one = (q, P, fill, zz, extra) => put(q, { n: 1, off: 0, P, fill, z: zz, w: .7, ...extra }), ln = (q, P) => put(q, { n: 1, off: 0, P, line: 1, z: 60, w: .65 }), mir = P => P.map(([x, y]) => [-x, y]);
    const headP = [...spline([[0, -23], [12, -22]], 4), [33, -40], ...spline([[33, -40], [34, -18], [39, 2], [34, 20], [18, 31], [0, 34], [-18, 31], [-34, 20], [-39, 2], [-34, -18], [-33, -40]], 7), [-12, -22], [0, -23]];
    one(step('The cat’s head and ears', 'Wide cheeks, two pointed ears. Draw one side, then match it.'), headP, f1, -.5);
    const ears = step('The insides of the ears', 'A smaller triangle inside each.'), ear = [[29, -32], [17, -21], [30, -14], [29, -32]]; one(ears, ear, '#f2a7ae', 1); one(ears, mir(ear), '#f2a7ae', 1);
    if (coat === 'stripes') { const q = step('Tabby stripes', 'Three on the forehead and two on each cheek.'); [[[-3, -22], [3, -22], [0, -11], [-3, -22]], [[7, -21], [13, -19], [8, -11], [7, -21]], [[-7, -21], [-13, -19], [-8, -11], [-7, -21]], [[37.5, -1], [25, 4], [38, 7], [37.5, -1]], [[36, 13], [25, 12], [33, 20], [36, 13]], [[-37.5, -1], [-25, 4], [-38, 7], [-37.5, -1]], [[-36, 13], [-25, 12], [-33, 20], [-36, 13]]].forEach(P => one(q, P, f2, .5)); }
    if (coat === 'muzzle') one(step('A white patch', 'It starts between the eyes and covers the chin.'), spline([[0, -12], [6, 2], [19, 14], [18, 26], [0, 33], [-18, 26], [-19, 14], [-6, 2], [0, -12]], 7), f2, .5);
    if (coat === 'mask') one(step('The dark mask', 'A soft shape around the nose and eyes.'), spline([[0, -9], [13, -12], [26, -6], [22, 9], [11, 23], [0, 26], [-11, 23], [-22, 9], [-26, -6], [-13, -12], [0, -9]], 7), f2, .5);
    if (coat === 'patches') { const q = step('Two patches of colour', 'One orange, one black, on different sides.'); one(q, spline([[-12, -22], [-20, -6], [-37, -4], [-34, -18], [-33, -39], [-12, -22]], 6), f2, .5); one(q, spline([[13, -22], [33, -40], [34, -18], [38, -6], [22, -4], [13, -22]], 6), '#4a4750', .5); }
    const ex = 15, ey = -1, eyes = p.eyes;
    if (eyes === 'happy' || eyes === 'sleepy') { const q = step(eyes === 'happy' ? 'Happy closed eyes' : 'Sleepy eyes', eyes === 'happy' ? 'Two little arches.' : 'Two curves like little bowls.'), d = eyes === 'happy' ? -4 : 4; [-ex, ex].forEach(x => put(q, { n: 1, off: 0, P: spline([[x - 7, ey], [x, ey + d], [x + 7, ey]], 8), line: 1, z: 60, w: 1.1 })); }
    else { const q = step(eyes === 'wink' ? 'One open eye and one wink' : 'Two big eyes', 'Keep them level with each other.'), open = eyes === 'wink' ? [-ex] : [-ex, ex]; open.forEach(x => one(q, ell(x, ey, 7, 8), iris, 2)); if (eyes === 'wink') put(q, { n: 1, off: 0, P: spline([[ex - 7, ey], [ex, ey - 4], [ex + 7, ey]], 8), line: 1, z: 60, w: 1.1 }); const pu = step('The pupils', 'Tall ovals. Leave a tiny white spot for shine.'), round = eyes === 'round'; open.forEach(x => { one(pu, ell(x, ey, round ? 4.6 : 2.4, 6), ink, 3); one(pu, ell(x + 1.8, ey - 3, 1.5, 1.7), '#ffffff', 4, { w: .4 }); }); }
    const nose = step('The nose', 'A small rounded triangle, point down.'); one(nose, spline([[-4.5, 9], [0, 8], [4.5, 9], [1.5, 13], [0, 14], [-1.5, 13], [-4.5, 9]], 5), '#ef8b96', 3);
    const mouth = step('The mouth', 'Down from the nose, then two curves.'); ln(mouth, [[0, 14], [0, 17]]); ln(mouth, spline([[0, 17], [4, 21], [10, 19]], 8)); ln(mouth, spline([[0, 17], [-4, 21], [-10, 19]], 8));
    const wh = step('Whiskers', 'Quick, light flicks from the cheeks outwards.'); [[[17, 11], [34, 7], [46, 5]], [[17, 15], [34, 15], [46, 17]], [[16, 19], [31, 22], [42, 28]]].forEach(P => { ln(wh, spline(P, 6)); ln(wh, spline(mir(P), 6)); });
    R = 49;
  };
  /* ---- centre ---- */
  bigCat();
  /* ---- rings ---- */
  p.rings.forEach(q => {
    if (q.t === 'fit') { const m = M[q.k], t = Math.tan(Math.PI / q.n), goal = (m.asp[0] + m.asp[1]) / 2, want = () => 2 * R * t / Math.max(.2, goal - 2 * m.pk * t); while (want() < q.min) disc(R + 6, mix(cols[(ci + 1) % 3], light, .68), 'A circle a little further out', 'Leave an even gap.'); return motif(q.k, Math.min(q.max, want()), q); }
    if (q.t === 'band') return band(q.k); if (q.t === 'disc') return disc(R + (q.g ?? 2.5), q.c === 'dark' ? dark : q.c === 'light' ? light : mix(cols[(ci + 1) % 3], light, .68));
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
const gap = (r, g) => ({ t: 'disc', g: g ?? (r() < .5 ? 1 : 3), c: pick(r, ['tint', 'light', 'dark', 'tint']) });
const band = r => ({ t: 'band', k: pick(r, BANDS) });
const small = (r, k, h, deco) => ({ t: 'm', k, h: h * (.9 + r() * .2), sink: ['tri', 'arch', 'scallop'].includes(k) ? .5 : -1, fw: .9, deco: deco || [], back: 0 });
const main = (k, N, deco, extra) => ({ t: 'fit', k, n: N, min: 27, max: 52, sink: -1, fw: .93, deco, back: 0, ...extra });
const outer = (r, L) => { L.push(gap(r)); const x = r(); if (x < .3) L.push(band(r)); else if (x < .65) L.push({ t: 'm', k: pick(r, ['petal', 'drop', 'point', 'heart', 'scallop']), h: 18 + r() * 8, sink: .5, deco: r() < .5 ? ['inner'] : [], back: 0 }); else if (x < .85) L.push({ t: 'm', k: 'paw', h: 17, deco: [], sink: -2, fw: .75, back: 0 }); };
const HEADS = [['#e8953f'], ['#9aa3ad'], ['#f1d9ad'], ['#a9754d'], ['#c9ced6']];
const FAM = [
  { g: 'Cat face mandalas', n: 120, what: 'cat faces', make: (r, N) => { const L = []; if (r() < .5) L.push(gap(r, 1), band(r)); L.push(gap(r), main('cathead', N, ['face', pick(r, ['ears', 'ears', 'stripes'])], { a: pick(r, HEADS)[0] })); if (r() < .7) outer(r, L); return L; }, tip: 'Draw the middle cat first, then copy its face in small all the way round.' },
  { g: 'Paw print mandalas', n: 100, what: 'paw prints', make: (r, N) => { const L = [gap(r, 2)]; if (r() < .6) L.push(band(r)); L.push(gap(r), main('paw', N, ['pads'])); outer(r, L); return L; }, tip: 'Turn the page so that every paw is drawn the same way up.' },
  { g: 'Cat and fish mandalas', n: 90, what: 'fish', make: (r, N) => { const L = []; if (r() < .5) L.push(gap(r, 1), small(r, 'heart', 15)); L.push(gap(r), main('fish', N, ['fishbits'])); outer(r, L); return L; }, tip: 'All the fish swim outwards, away from the cat.' },
  { g: 'Cat and wool mandalas', n: 90, what: 'balls of wool', make: (r, N) => { const L = [gap(r, 2)]; if (r() < .5) L.push(band(r)); L.push(gap(r), main('yarn', N, ['wool'])); L.push(gap(r, 1), band(r)); if (r() < .5) outer(r, L); return L; }, tip: 'Draw the round ball first and wind the wool on afterwards.' },
  { g: 'Sitting cat mandalas', n: 100, what: 'sitting cats', make: (r, N) => { const L = [gap(r, 2)]; if (r() < .45) L.push(band(r)); L.push(gap(r), main('sitcat', N, ['sitface'], { a: pick(r, HEADS)[0], min: 32, max: 58 })); if (r() < .65) outer(r, L); return L; }, tip: 'Every cat sits with its feet towards the middle.' }
];
const EYES = ['big', 'round', 'happy', 'wink', 'sleepy', 'big', 'round'];
FAM.forEach(F => {
  const r = mkr(F.g), all = []; PAL.forEach((P, i) => [6, 8, 10, 12, 16].forEach(N => all.push([i, N]))); for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  all.slice(0, F.n).forEach(([pal, N], i) => {
    const q = mkr(F.g + i), fur = (i * 4 + Math.floor(i / 9)) % FUR.length, p = { seed: F.g + i + 'x', pal, N, fur, eyes: EYES[(i * 3 + Math.floor(i / 7)) % EYES.length], bg: ['dark', 'light'].includes(FUR[fur][0]) ? '' : (FUR[fur][0] === 'black' || FUR[fur][0] === 'tuxedo' ? 'light' : FUR[fur][0] === 'white' ? 'dark' : pick(q, ['', 'dark', 'light'])), maxN: 48, f: 1, rings: F.make(q, N) };
    const name = `${PAL[pal][0]} ${FUR[fur][0]} cat mandala with ${N} ${F.what}`, f = { id: 'cat-mandala-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, latin: 'A cat in the middle, a pattern all round', group: F.g, tip: F.tip };
    if (name === 'Coral reef grey cat mandala with 6 sitting cats') p.rings.push({ t: 'disc', g: 3, c: 'tint' }, { t: 'band', k: 'beads' });
    f.draw = S => { S.finish = () => build(p); }; OUT.push(f);
  });
});
globalThis.CAT_MANDALAS = OUT.slice();
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...OUT);
}

;return FLOWERS; });
