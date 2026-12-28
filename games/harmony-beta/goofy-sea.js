/* 500 original goofy sea characters. Uses the tools in sketch.js; same format as flowers.js.
   Load after sketch.js and before app.js. Entries are added to the end of FLOWERS if it exists,
   and are always available on their own as GOOFY_SEA. */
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



/* name, skin, second skin, belly, clothes, trim, water, sand */
const PAL = [['Minty', '#7fd3a8', '#3f9d78', '#e4f8ea', '#ff8a5a', '#ffd34d', '#d6f1fa', '#f1d8a4'], ['Plum', '#b58ad6', '#7d55a6', '#f0e3fa', '#4fb6c9', '#ffc34d', '#e2eefc', '#ecd0a8'], ['Peachy', '#ffac82', '#e0704f', '#ffe8da', '#5b8fd9', '#7fd067', '#d8f3f4', '#f3dcae'], ['Sky', '#80bdf0', '#4a82c2', '#e6f3ff', '#f26d85', '#ffd34d', '#fdf0d8', '#e6cf9e'], ['Lime', '#b7d957', '#7fa32f', '#f3f9d6', '#c86fc0', '#ff9d42', '#d9eefb', '#efd6a0'], ['Rosy', '#f593b4', '#c45c85', '#ffe4ee', '#48a999', '#ffd86b', '#dcf4ee', '#f0d7ac'], ['Sunny', '#ffd456', '#d99a22', '#fff5cf', '#6a7fd0', '#e8615a', '#cfeefa', '#e9cc98'], ['Dusty', '#b9a693', '#86715d', '#efe6da', '#d9534f', '#58b4ae', '#d7edf7', '#f2dbab']];
const INK = '#2b2b3a', WHITE = '#ffffff';
const pick = (a, i) => a[((i % a.length) + a.length) % a.length];
const mir = (pts, e) => pts.map(([a, b]) => [200 + e * a, b]);
const blob = (pts, n = 7) => close(spline(pts, n));
/* a mirrored shape from its right half, top to bottom */
const sym = half => blob([...half, ...half.slice(1, -1).reverse().map(([a, b]) => [-a, b])].concat([half[0]]).map(([a, b]) => [200 + a, b]));

/* ---------- arms and legs ---------- */
const POSES = ['waving', 'cheering', 'with arms out', 'standing tall', 'pointing', 'shrugging', 'dancing'];
const ARM = { down: [[0, 0], [30, 24], [42, 60]], out: [[0, 0], [34, -2], [68, -6]], up: [[0, 0], [38, -26], [50, -72]], bent: [[0, 0], [40, 22], [56, -14]], hip: [[0, 0], [40, 26], [8, 52]] };
const armSet = p => ({ waving: ['down', 'up'], cheering: ['up', 'up'], 'with arms out': ['out', 'out'], 'standing tall': ['down', 'down'], pointing: ['hip', 'out'], shrugging: ['bent', 'bent'], dancing: ['up', 'hip'] })[p];
function limbs(P, body, pose, x, y, col) {
  P.step('The arms', 'Two lines side by side, with a round hand.');
  armSet(pose).forEach((k, i) => { const e = i ? 1 : -1, path = spline(ARM[k].map(([a, b]) => [200 + e * (x + a), y + b]), 10), side = w => path.map((q, j) => { const a = path[Math.max(0, j - 1)], b = path[Math.min(path.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [q[0] - (b[1] - a[1]) / l * w, q[1] + (b[0] - a[0]) / l * w]; }), hand = path[path.length - 1];
    P.under(body, close([...side(8), ...side(-8).reverse()]), col); P.under(body, circ(hand[0], hand[1], 13), col); });
}
function legs(P, body, pose, col, shoe) {
  P.step('Two short legs and big feet', 'Feet like flat ovals.');
  [-1, 1].forEach(e => { const lift = pose === 'dancing' && e > 0 ? 24 : 0; P.under(body, mir([[18, 330], [38, 330], [40 + lift, 408 - lift], [20 + lift, 408 - lift], [18, 330]], e), col); P.under(body, circ(200 + e * (42 + lift), 413 - lift, 26, 12), shoe); });
}

/* ---------- faces ---------- */
const MOODS = [['Cheerful', 'dot', 'smile'], ['Giggly', 'happy', 'open'], ['Sleepy', 'lid', 'little'], ['Surprised', 'ring', 'oh'], ['Cheeky', 'wink', 'tongue'], ['Grumpy', 'brow', 'frown'], ['Bashful', 'dot', 'wobble'], ['Proud', 'happy', 'side'], ['Dizzy', 'swirl', 'wobble'], ['Excited', 'star', 'open']];
function face(P, m, y, gap) {
  const [, eyes, mouth] = m, curve = (x, yy, w, h, lw = 1.1) => P.line(spline([[x - w, yy], [x, yy + h], [x + w, yy]], 9), lw);
  P.step('The eyes', 'Keep them level and the same size.');
  [-1, 1].forEach(e => { const x = 200 + e * gap, k = eyes === 'wink' ? (e > 0 ? 'happy' : 'dot') : eyes;
    if (k === 'happy') curve(x, y + 3, 11, -13, 1.3);
    else if (k === 'dot') { P.shape(circ(x, y, 7, 10), INK, .7); P.wash(circ(x + 2, y - 4, 2.4), WHITE); }
    else { P.shape(circ(x, y, 15, 17), WHITE, .9);
      if (k === 'swirl') P.line(range(36).map(j => polar(x, y, j * 30, j / 35 * 10)), .8);
      else if (k === 'star') P.shape(star(x, y, 10, 5, .48), INK, .5);
      else P.shape(circ(x, y + (k === 'lid' ? 6 : 1), 5), INK, .6);
      if (k === 'lid') P.line([[x - 15, y - 1], [x + 15, y - 1]], 1.1);
      if (k === 'brow') P.line([[x - e * 18, y - 30], [x + e * 14, y - 20]], 1.6); } });
  P.step('The mouth', 'It sets the mood.');
  const Y = y + 34;
  if (mouth === 'smile') curve(200, Y, 26, 18);
  if (mouth === 'side') P.line(spline([[182, Y + 6], [206, Y + 12], [228, Y - 4]], 9), 1.1);
  if (mouth === 'little') curve(200, Y + 4, 10, 7);
  if (mouth === 'frown') curve(200, Y + 14, 20, -14);
  if (mouth === 'wobble') P.line(range(25).map(j => [176 + j * 2, Y + 6 + Math.sin(j * .8) * 4]), 1.1);
  if (mouth === 'oh') P.shape(circ(200, Y + 8, 9, 13), '#8c2f3c');
  if (mouth === 'open' || mouth === 'tongue') { P.shape(close([...spline([[172, Y - 2], [200, Y + 3], [228, Y - 2]], 9), ...spline([[228, Y - 2], [216, Y + 24], [184, Y + 24], [172, Y - 2]], 9)]), '#8c2f3c'); P.shape(mouth === 'tongue' ? blob([[190, Y + 14], [210, Y + 14], [212, Y + 34], [200, Y + 40], [188, Y + 34], [190, Y + 14]]) : blob([[188, Y + 20], [200, Y + 12], [212, Y + 20], [200, Y + 22], [188, Y + 20]]), '#f4808c', .8); }
}

/* ---------- hats and things to wear; `t` is the top of the head ---------- */
const HATS = [['', null], ['in a party hat', (P, t, c) => { P.shape(close([[166, t + 14], [200, t - 56], [234, t + 14]]), c[4]); P.line([[180, t - 14], [222, t - 8]], .8); P.shape(circ(200, t - 58, 9), c[5]); }],
  ['in a sailor cap', (P, t, c) => { P.shape(blob([[160, t + 6], [168, t - 30], [200, t - 40], [232, t - 30], [240, t + 6], [200, t - 2], [160, t + 6]]), WHITE); P.shape(blob([[152, t + 2], [200, t - 8], [248, t + 2], [244, t + 16], [200, t + 6], [156, t + 16], [152, t + 2]]), c[4]); }],
  ['in a crown', (P, t, c) => P.shape(close([[164, t + 12], [160, t - 34], [182, t - 14], [200, t - 46], [218, t - 14], [240, t - 34], [236, t + 12]]), '#ffd34d')],
  ['in a chef hat', (P, t) => { P.shape(blob([[176, t - 8], [152, t - 30], [170, t - 56], [186, t - 50], [200, t - 68], [216, t - 50], [232, t - 56], [248, t - 30], [224, t - 8], [176, t - 8]]), WHITE); P.shape(rect(174, t - 12, 226, t + 10), WHITE); }],
  ['with a big bow', (P, t, c) => { [-1, 1].forEach(e => P.shape(blob([[200, t], [200 + e * 40, t - 26], [200 + e * 46, t + 6], [200, t]].map(q => q)), c[4])); P.shape(circ(200, t - 2, 10), c[5]); }],
  ['in a beanie', (P, t, c) => { P.shape(blob([[154, t + 14], [162, t - 22], [200, t - 40], [238, t - 22], [246, t + 14], [200, t + 6], [154, t + 14]]), c[4]); P.shape(blob([[152, t + 4], [200, t - 6], [248, t + 4], [248, t + 20], [200, t + 10], [152, t + 20], [152, t + 4]]), c[5]); P.shape(circ(200, t - 46, 12), c[5]); }],
  ['in a top hat', (P, t, c) => { P.shape(rect(170, t - 58, 230, t + 2), INK); P.shape(rect(170, t - 16, 230, t - 2), c[4]); P.shape(circ(200, t + 4, 50, 8), INK); }],
  ['with a flower', (P, t, c) => { range(6).forEach(k => P.shape(circ(...polar(232, t + 2, k * 60, 15), 10), c[5], .7)); P.shape(circ(232, t + 2, 10), c[4]); }],
  ['in a straw hat', (P, t, c) => { P.shape(circ(200, t + 8, 72, 14), '#f0d27a'); P.shape(blob([[164, t + 6], [172, t - 30], [200, t - 38], [228, t - 30], [236, t + 6], [200, t + 12], [164, t + 6]]), '#f0d27a'); P.line([[167, t - 6], [200, t], [233, t - 6]], 1.6); }]];
const EXTRA = [['', null], ['with glasses', (P, fy, gap) => { [-1, 1].forEach(e => P.line(circ(200 + e * gap, fy, 22), 1.3)); P.line([[200 - gap + 22, fy], [200 + gap - 22, fy]], 1.3); }], ['with rosy cheeks', (P, fy, gap) => [-1, 1].forEach(e => P.shape(circ(200 + e * (gap + 24), fy + 28, 11, 7), '#f4808c', .5))], ['with freckles', (P, fy, gap) => [-1, 1].forEach(e => [[18, 24], [28, 30], [30, 20]].forEach(([a, b]) => P.dot(200 + e * (gap + a), fy + b, 2.6)))], ['with a bow tie', (P, fy, gap, c) => { [-1, 1].forEach(e => P.shape(close(mir([[0, fy + 92], [30, fy + 78], [30, fy + 106], [0, fy + 92]], e)), c[4])); P.shape(circ(200, fy + 92, 7), c[5]); }]];

/* ---------- ten creatures: each draws its body and returns where the face, arms and hat go ---------- */
const main = (P, say, hint, pts, col) => { P.step(say, hint).shape(pts, col); return P.last(); };
const CREATURES = {
  turtle(P, c, pose) { const b = main(P, 'A tall egg for the body', 'Narrow at the top, round at the bottom.', sym([[0, 130], [58, 150], [70, 220], [82, 290], [60, 345], [0, 358]]), c[1]); P.step('A shell behind', 'A big oval peeking out on both sides.').under(b, circ(200, 275, 112, 96), c[2]); [-1, 1].forEach(e => P.line([[200 + e * 80, 232], [200 + e * 108, 250]], .9)); legs(P, b, pose, c[1], c[2]); P.step('The tummy plate', 'An oval with three lines.').shape(circ(200, 302, 52, 44), c[3]); [286, 304, 322].forEach(y => P.line([[154, y], [200, y + 4], [246, y]], .7)); return { b, fy: 185, gap: 26, t: 133, ax: 66, ay: 250, arm: c[1] }; },
  axolotl(P, c, pose) { const b = main(P, 'A wide head and a small body', 'Like a mushroom shape.', sym([[0, 135], [78, 148], [104, 205], [82, 258], [46, 268], [56, 330], [32, 355], [0, 358]]), c[1]); P.step('Three feathery frills on each side', 'They point up, out and down.'); [-1, 1].forEach(e => [[-42, 165], [0, 200], [36, 232]].forEach(([dy, y]) => P.under(b, blob(mir([[80, y - 8], [128, y + dy * .9 - 6], [146, y + dy], [130, y + dy + 14], [86, y + 14], [80, y - 8]], e)), c[2]))); legs(P, b, pose, c[1], c[2]); return { b, fy: 192, gap: 46, t: 138, ax: 46, ay: 288, arm: c[1] }; },
  jellyfish(P, c, pose) { const b = main(P, 'A big dome', 'A half circle with a wavy hem.', close([...spline([[92, 268], [98, 180], [140, 128], [200, 114], [260, 128], [302, 180], [308, 268]], 9), ...range(37).map(k => [308 - k * 6, 268 + Math.abs(Math.sin(k / 36 * Math.PI * 6)) * 14])]), c[1]); P.step('Long wiggly tentacles', 'Let them swing the same way.'); [-66, -28, 12, 50].forEach((a, i) => { const x = 200 + a, sway = pose === 'dancing' ? 16 : 8; const L = range(21).map(j => [x + Math.sin(j / 3 + i * (pose === 'cheering' ? .2 : .8)) * sway, 262 + j * 8]); P.under(b, close([...L, ...L.map(([u, v]) => [u + 16, v]).reverse()]), i % 2 ? c[2] : c[3]); }); P.step('Spots on the dome', 'Three little circles near the top.'); [[150, 148, 10], [250, 156, 13], [228, 130, 6]].forEach(([x, y, q]) => P.shape(circ(x, y, q), c[3], .6)); return { b, fy: 195, gap: 34, t: 116, ax: 104, ay: 240, arm: c[2] }; },
  urchin(P, c, pose) { const b = main(P, 'A spiky ball', 'Zigzag all the way round.', range(57).map(k => polar(200, 240, k * 360 / 56, k % 2 ? 120 : 92)), c[2]); legs(P, b, pose, c[2], c[4]); P.step('A round face inside', 'A circle in the middle.').shape(circ(200, 245, 74), c[1]); return { b, fy: 222, gap: 28, t: 138, ax: 88, ay: 268, arm: c[1] }; },
  walrus(P, c, pose) { const b = main(P, 'A big pear shape', 'Small round head, wide bottom.', sym([[0, 122], [52, 138], [70, 205], [96, 290], [82, 350], [0, 366]]), c[1]); legs(P, b, pose, c[1], c[2]); P.step('A soft tummy', 'An oval low down.').shape(circ(200, 322, 52, 32), c[3]); return { b, fy: 168, gap: 26, t: 126, ax: 80, ay: 262, arm: c[1], after: () => { P.step('Puffy whisker pads', 'Two ovals that touch.'); [-1, 1].forEach(e => P.shape(circ(200 + e * 27, 236, 30, 22), c[3])); [-1, 1].forEach(e => [[16, 232], [30, 240], [40, 228]].forEach(([a, y]) => P.dot(200 + e * a, y, 2.4))); P.step('Two tusks', 'Long points hanging down.'); [-1, 1].forEach(e => P.shape(close(mir([[14, 255], [32, 256], [24, 300]], e)), WHITE)); P.shape(circ(200, 216, 13, 9), INK, .6); } }; },
  otter(P, c, pose) { const b = main(P, 'A long bean for the body', 'Round at both ends.', sym([[0, 118], [66, 136], [72, 195], [52, 232], [66, 300], [52, 352], [0, 362]]), c[1]); P.step('Small round ears', 'On top of the head.'); [-1, 1].forEach(e => { P.under(b, circ(200 + e * 56, 138, 19), c[1]); P.shape(circ(200 + e * 58, 136, 8), c[3], .5); }); P.step('A thick tail', 'It curls out to one side.').under(b, blob([[240, 320], [300, 350], [332, 300], [346, 308], [330, 376], [260, 382], [230, 350], [240, 320]]), c[2]); legs(P, b, pose, c[1], c[2]); P.step('A pale tummy', 'A long oval.').shape(circ(200, 310, 34, 40), c[3]); return { b, fy: 165, gap: 26, t: 122, ax: 56, ay: 272, arm: c[1], nose: true }; },
  penguin(P, c, pose) { const b = main(P, 'A tall rounded body', 'Like a bullet standing up.', sym([[0, 118], [58, 138], [78, 210], [86, 300], [62, 352], [0, 362]]), c[2]); legs(P, b, pose, '#f2a13a', '#f2a13a'); P.step('The white front', 'A heart shape for the face and tummy.').shape(sym([[0, 160], [30, 140], [56, 170], [52, 225], [66, 300], [44, 346], [0, 352]]), WHITE); return { b, fy: 180, gap: 24, t: 122, ax: 74, ay: 242, arm: c[2], beak: true }; },
  whale(P, c, pose) { const b = main(P, 'A huge round body', 'Almost a circle, flat underneath.', sym([[0, 140], [90, 160], [120, 250], [104, 325], [50, 352], [0, 355]]), c[1]); P.step('A tail peeking up', 'Two flukes at the side.').under(b, blob([[280, 290], [330, 250], [318, 200], [292, 178], [340, 196], [356, 172], [378, 214], [350, 232], [356, 290], [300, 340], [280, 290]]), c[2]); legs(P, b, pose, c[1], c[2]); P.step('A striped tummy', 'A half oval with lines.').shape(close(spline([[112, 300], [200, 282], [288, 300], [262, 340], [200, 352], [138, 340], [112, 300]], 9)), c[3]); [165, 200, 235].forEach(x => P.line([[x, 292], [x, 348]], .7)); P.step('A water spout', 'Three drops from the top of the head.'); [[-1, 172, 108], [0, 200, 84], [1, 228, 108]].forEach(([e, x, y]) => P.under(b, blob([[200, 142], [x + e * 8 - 6, y], [x + e * 8, y - 14], [x + e * 8 + 6, y], [200, 142]]), '#9fdcf5')); return { b, fy: 205, gap: 42, t: 144, ax: 108, ay: 252, arm: c[1] }; },
  clam(P, c, pose) { const b = main(P, 'The top shell', 'A wide fan with a bumpy edge.', close([...range(61).map(k => { const a = (-90 + k * 3) * DEG, q = 1 + .06 * Math.abs(Math.sin(k / 60 * Math.PI * 7)); return [200 + Math.sin(a) * 118 * q, 232 - Math.cos(a) * 108 * q]; }), [200, 252]]), c[1]); [-60, -30, 0, 30, 60].forEach(a => P.line([polar(200, 232, a, 78), polar(200, 232, a, 106)], .8)); P.step('The bottom shell', 'A shallow bowl under it.').shape(blob([[86, 290], [200, 310], [314, 290], [280, 350], [200, 368], [120, 350], [86, 290]]), c[2]); legs(P, b, pose, c[1], c[4]); P.step('The soft body inside', 'A round shape between the shells.').shape(circ(200, 262, 86, 62), c[3]); return { b, fy: 244, gap: 30, t: 124, ax: 100, ay: 276, arm: c[3] }; },
  narwhal(P, c, pose) { const b = main(P, 'A plump drop shape', 'Round head, narrowing at the bottom.', sym([[0, 140], [78, 162], [94, 230], [76, 310], [36, 345], [0, 350]]), c[1]); P.step('One long twisty horn', 'A tall thin triangle with stripes.').under(b, close([[188, 152], [200, 62], [212, 152]]), '#fff0c8'); [88, 108, 128].forEach((y, i) => P.line([[196 - i * 3, y + 6], [204 + i * 3, y - 2]], .7)); P.step('A forked tail underneath', 'Two round flukes.').under(b, blob([[186, 340], [150, 372], [118, 362], [138, 398], [200, 384], [262, 398], [282, 362], [250, 372], [214, 340], [186, 340]]), c[2]); P.step('A pale tummy', 'A half oval.').shape(circ(200, 312, 46, 28), c[3]); return { b, fy: 204, gap: 34, t: 146, ax: 86, ay: 256, arm: c[1], horn: true }; }
};
const NAMES = { turtle: 'turtle', axolotl: 'axolotl', jellyfish: 'jellyfish', urchin: 'sea urchin', walrus: 'walrus', otter: 'sea otter', penguin: 'penguin', whale: 'whale', clam: 'clam', narwhal: 'narwhal' };
function character(kind) {
  return (P, r, c, i) => {
    const mood = MOODS[(i * 7 + Math.floor(i / 10)) % 10], pose = POSES[i % 7], wantHat = HATS[(i * 3 + Math.floor(i / 10)) % 10], ex = EXTRA[(i + Math.floor(i / 5)) % 5], scene = i % 4;
    if (scene === 1) { P.step('A frame for the picture', 'Everything else goes inside it.').shape(rect(20, 48, 380, 452), c[6]); P.step('Sandy ground', 'One gentle wavy line.').shape(close([...range(61).map(k => [20 + k * 6, 400 + Math.sin(k / 7 + i) * 7]), [380, 452], [20, 452]]), c[7]); }
    const A = CREATURES[kind](P, c, pose), hat = A.horn && wantHat[1] && !/flower/.test(wantHat[0]) ? HATS[0] : wantHat;
    const extra = (kind === 'walrus' && /tie/.test(ex[0])) ? EXTRA[0] : ex;
    limbs(P, A.b, pose, A.ax, A.ay, A.arm);
    let m = mood; if (kind === 'walrus') m = [mood[0], mood[1], 'none']; if (A.beak) m = [mood[0], mood[1], 'none'];
    face(P, m, A.fy, A.gap);
    if (A.beak) { P.step('The beak', 'A diamond under the eyes.'); const open = /open|oh|tongue/.test(mood[2]); P.shape(close([[178, A.fy + 30], [200, A.fy + 18], [222, A.fy + 30], [200, A.fy + 36]]), '#f7a83a'); P.shape(close([[184, A.fy + 33], [200, A.fy + 36], [216, A.fy + 33], [200, A.fy + (open ? 58 : 46)]]), '#e8862a'); }
    if (A.nose) { P.step('A button nose and whiskers', 'Small oval, three lines each side.'); P.shape(circ(200, A.fy + 20, 10, 7), INK, .6); [-1, 1].forEach(e => [-6, 4, 14].forEach(d => P.line(mir([[36, A.fy + 30 + d / 2], [68, A.fy + 28 + d]], e), .6))); }
    if (A.after) A.after();
    if (extra[1]) { P.step('Something special', 'Add it ' + extra[0] + '.'); extra[1](P, A.fy, A.gap, c); }
    if (hat[1]) { P.step('Something on top', 'Dress them up, ' + hat[0] + '.'); hat[1](P, A.t, c); }
    if (scene === 2) { P.step('Bubbles', 'Little circles of different sizes.'); [[52, 110, 12], [72, 78, 7], [344, 90, 10], [328, 130, 6]].forEach(([x, y, q]) => P.shape(circ(x, y + (i % 5) * 6, q), '#eafaff', .7)); }
    if (scene === 3) { P.step('Seaweed beside them', 'Two wiggly lines meeting at the tip.'); const x = i % 8 > 3 ? 44 : 356, L = range(17).map(j => [x + Math.sin(j / 2.3 + i) * 8 - 8 * (1 - j / 16), 430 - j * 10]), R = range(17).map(j => [x + Math.sin((16 - j) / 2.3 + i) * 8 + 8 * (j / 16), 270 + j * 10]); P.shape(close([...L, ...R]), '#5aa86a'); }
    return `${mood[0].toLowerCase()} ${NAMES[kind]} ${pose}${hat[0] ? ' ' + hat[0] : extra[0] ? ' ' + extra[0] : ''}`;
  };
}
const both = (a, b) => { const A = character(a), B = character(b); return (P, r, c, i) => (i % 2 ? B : A)(P, r, c, i >> 1); };
const FAM = [['Goofy turtles and axolotls', 100, both('turtle', 'axolotl')], ['Goofy jellyfish and urchins', 100, both('jellyfish', 'urchin')], ['Goofy walruses and otters', 100, both('walrus', 'otter')], ['Goofy penguins and whales', 100, both('penguin', 'whale')], ['Goofy clams and narwhals', 100, both('clam', 'narwhal')]].map(f => [...f, 'Draw the big body shape first, then give them a face with plenty of feeling.']);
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
    const f = { id: 'goofy-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, latin: '', group, tip }, sd = seed, jj = j;
    f.draw = S => { S.finish = () => make(fn, sd, c, jj).P.finish(); }; OUT.push(f);
  }
});
globalThis.GOOFY_SEA = OUT.slice();
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...OUT);
})();
