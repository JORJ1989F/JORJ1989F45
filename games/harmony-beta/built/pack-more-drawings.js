/* made by build.js; change the original file instead */
PACK("more-drawings", () => {
const FLOWERS = [];
/* 36 extra drawings: 12 more flowers, 12 garden friends, 12 garden things.
   Uses the tools in sketch.js. Load it after flowers.js and simple.js, and before app.js. */
{
const NEW = [], add = (id, name, latin, group, tip, draw) => NEW.push({ id, name, latin, group, tip, draw });
const MORE = 'More flowers', PALS = 'Garden friends', THINGS = 'Garden things';
const put = (S, P, say, fill, hint = '', o = {}) => S.add(P, { say, fill, hint, ...o });
const pen = (S, P, say, hint = '', o = {}) => S.ln(P, { say, hint, ...o });
const flip = P => P.map(([x, y]) => [400 - x, y]);
const about = (P, cx, cy, k) => P.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k]);
const turn = (P, x, y, ang, s = 1) => { const c = Math.cos(ang * DEG) * s, q = Math.sin(ang * DEG) * s; return P.map(([u, v]) => [x + u * c - v * q, y + u * q + v * c]); };
const heartAt = (x, y, r, ang = 0) => turn(range(61).map(i => { const t = i * 6 * DEG; return [Math.sin(t) ** 3 * .98, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17]; }), x, y, ang, r);
const swirl = (x, y, r, turns, a0 = 0, dir = 1) => range(80).map(i => { const q = i / 79; return polar(x, y, a0 + dir * q * 360 * turns, r * (.04 + .96 * q)); });
const eyes = (S, P, w = 4.5, say = P.length > 1 ? 'Two eyes' : 'Eye') => S.dots(P, { say, hint: 'A firm round dot.', w });
const bloom = (S, x, y, r, fill, who, n = 5, eye = '#ffd23f') => { put(S, ell(x, y, r * .28), `${who}: middle`, eye, 'A small circle.'); put(S, flo(x, y, r, n, { d: .42 }), `${who}: petals`, fill, 'In and out, all the way round.'); };

/* ---------- More flowers ---------- */
add('trillium', 'Trillium', 'Trillium grandiflorum', MORE, 'Everything comes in threes: three petals, three sepals, three leaves.', S => {
  S.guide(200, 150, 100); S.disc(200, 150, 8, { fill: '#e8d36a', say: 'Tiny centre' }); S.stamens(200, 150, 6, 9, 30, { w: 3 });
  S.ring(200, 150, { n: 3, r0: 5, L: 104, W: 92, a: .75, b: .66, ruf: .012, rf: 5, fill: S.gr(200, 150, 108, '#e3ecd2', '#ffffff'), crease: { sp: [-.2, 0, .2], from: .2, to: .82, say: 'Veins in each petal' }, hint: 'Broad and wavy, ending in a soft point.' });
  S.ring(200, 150, { n: 3, off: 60, r0: 8, L: 84, W: 32, a: .6, b: .8, fill: GREEN, name: 'Green sepal', hint: 'A slim leaf shape in each gap.' });
  S.stem([[200, 170], [206, 320], [198, 470]], 7);
  const [x, y] = S.at(.5); [[104, 142, 84], [-104, 142, 84]].forEach(([a, L, W], i) => S.leafAt(x, y, a, L, W, { a: .8, b: .75, sv: 3, bend: i ? -22 : 22, say: i ? 'Second wide leaf' : 'Wide leaf', hint: 'Much wider than you expect.' }));
  S.leafAt(x, y, 168, 104, 70, { a: .8, b: .75, sv: 3, say: 'Third leaf, facing you', z: 40 });
});
add('balloon-flower', 'Balloon flower', 'Platycodon grandiflorus', MORE, 'The buds puff up like little balloons before they pop open into stars.', S => {
  S.guide(180, 150, 100); S.disc(180, 150, 9, { fill: '#f4f0ff', say: 'Small centre' });
  S.add(flo(180, 150, 24, 5, { d: .45 }), { say: 'Little star round it', hint: 'Five small bumps.', fill: '#ffffff' });
  S.ring(180, 150, { n: 5, r0: 6, L: 98, W: 96, a: .62, b: .8, jit: .02, fill: S.gr(180, 150, 104, '#a9a4f5', '#6257cf'), crease: { sp: [-.2, 0, .2], from: .2, to: .85, say: 'Fine veins' }, hint: 'Wide in the middle, with a sharp tip. Neighbours overlap.' });
  S.stem([[180, 235], [198, 340], [192, 472]], 6); const st = S.st, [x, y] = S.at(.45);
  const b = S.add(loop([[318, 176], [350, 196], [354, 236], [330, 262], [300, 262], [276, 236], [282, 196]]), { say: 'Balloon bud', hint: 'A puffy shape with a little peak on top.', fill: '#8f86ea' });
  [[-22, -8], [0, 0], [22, 8]].forEach(([m], i) => pen(S, spline([[317, 178], [316 + m * 1.2, 220], [315, 262]]), i ? undefined : 'Seams on the balloon', 'Curved lines from top to bottom.', { on: b }));
  put(S, [[294, 250], [300, 276], [315, 284], [331, 276], [337, 250], [324, 262], [315, 250], [305, 262], [294, 250]], 'Green collar', GREEN, 'A small zigzag cup.', { z: 60 });
  S.stem([[315, 282], [286, 326], [x, y]], 4, { name: 'bud stalk', grow: 1 }); S.st = st;
  S.leaf(.62, -1, 92, 40, { ser: 6, sd: .12, sv: 3 }); S.leaf(.74, 1, 92, 40, { ser: 6, sd: .12, sv: 3 });
});
add('nasturtium', 'Nasturtium', 'Tropaeolum majus', MORE, 'The leaves are the easy part: round plates with spokes like a wheel.', S => {
  S.guide(200, 130, 90); S.disc(200, 134, 9, { fill: '#ffe07a', say: 'Small centre' });
  const g = S.gr(200, 130, 96, '#c92f12', '#ff8a1f', '#ffa63a');
  const F = S.ring(200, 134, { angs: [[180], [117], [243]], r0: 5, L: 86, W: 84, a: 1.05, b: .32, ruf: .015, rf: 5, fill: g, name: 'Lower petal', hint: 'Thin at the start, then a wide wavy fan.' });
  const U = S.ring(200, 134, { angs: [[35], [-35]], r0: 5, L: 92, W: 88, a: .85, b: .32, ruf: .015, rf: 5, fill: g, name: 'Upper petal', hint: 'Bigger and rounder than the lower three.' });
  U.forEach((it, i) => [-.18, 0, .18].forEach((sp, j) => pen(S, it.vein(.15, j === 1 ? .62 : .5, sp), i || j ? undefined : 'Dark streaks on the top petals', 'Three quick flicks on each one.', { on: it, w: 1.3 })));
  S.stem([[200, 215], [212, 330], [196, 470]], 5); const st = S.st;
  [[92, 300, 60, .55, -1], [312, 340, 66, .7, 1], [118, 430, 48, .92, -1]].forEach(([x, y, r, t], i) => {
    const l = put(S, scallop(x, y, r - 3, 8, 5, { rot: i * 20, k: .9 }), `Round leaf ${i + 1} of 3`, GREEN, 'Nearly a circle, with a slightly wobbly edge.');
    range(8).forEach(j => pen(S, [[x, y - 4], polar(x, y - 4, j * 45 + i * 12, r * .8)], j ? undefined : 'Spokes on the leaf', 'All from one point near the middle.', { on: l, w: .8 }));
    const [a, b] = [st[Math.round(t * (st.length - 1))][0], st[Math.round(t * (st.length - 1))][1]];
    pen(S, spline([[x, y], [(x + a) / 2, (y + b) / 2 + 12], [a, b]]), undefined, '', { z: -8000 });
  });
});
add('sea-holly', 'Sea holly', 'Eryngium planum', MORE, 'A thimble of dots sitting on a spiky blue ruff.', S => {
  S.guide(200, 150, 108); const c = put(S, loop([[200, 78], [230, 98], [238, 142], [224, 176], [200, 184], [176, 176], [162, 142], [170, 98]]), 'Thimble-shaped cone', '#7f93d6', 'Taller than it is wide.');
  for (const s of [1, -1]) range(7).forEach(i => pen(S, range(12).map(j => [200 + s * (-74 + i * 20 + j * 6), 74 + j * 10]), i ? undefined : s > 0 ? 'Slanting lines on the cone' : 'Slant them the other way', 'Together they make tiny diamonds.', { on: c, w: .7 }));
  const g = S.gr(200, 165, 125, '#5a78cf', '#9fb6ee');
  S.ring(200, 166, { angs: [[180], [148], [212], [116], [244], [84], [276]], r0: 10, L: 108, W: 46, k: .92, a: .5, b: .95, ser: 3, sd: .5, fill: g, name: 'Spiky bract', crease: { from: .1, to: .85, say: 'A line down each spike' }, hint: 'Like a holly leaf: jump out to a point, then dip back in.' });
  S.ring(200, 160, { angs: [[52], [308], [22], [338]], r0: 10, L: 114, W: 42, a: .5, b: .95, ser: 3, sd: .5, fill: '#7f98e0', name: 'Back bract', hint: 'Only the tips show behind the cone.' });
  S.stem([[200, 250], [194, 350], [202, 475]], 7, { fill: '#7f98c8' }); S.leaf(.5, -1, 88, 46, { ser: 4, sd: .55, a: .5 }); S.leaf(.62, 1, 88, 46, { ser: 4, sd: .55, a: .5 });
});
add('globe-thistle', 'Globe thistle', 'Echinops ritro', MORE, 'A perfect ball of spikes. Work from the middle outwards.', S => {
  S.guide(200, 140, 98); const c = ['#a9bdf7', '#8ba3ef', '#7089e2', '#5972d2', '#4860c0'];
  [[5, 20, 7], [17, 38, 12], [33, 57, 17], [51, 76, 23], [69, 96, 30]].forEach(([a, b, n], i) => put(S, fringe(200, 140, a, b, n, { j: .05, flat: .04, rot: i * 9, rnd: S.r }), `Ring of spikes ${i + 1} of 5`, c[i], i ? 'Another zigzag ring peeking out behind.' : 'A tiny star to start.'));
  S.stem([[200, 232], [206, 340], [196, 474]], 7, { fill: '#a9b7a0' });
  [[.38, -1, 108], [.5, 1, 114], [.74, -1, 112]].forEach(([t, s, L]) => S.leaf(t, s, L, 56, { a: .5, ser: 5, sd: .6, d: 55 }));
});
add('spider-lily', 'Red spider lily', 'Lycoris radiata', MORE, 'Ribbon petals curl right back while long whiskers shoot upwards.', S => {
  S.guide(200, 170, 118); S.disc(200, 180, 9, { fill: '#9dbb5e', say: 'Small green centre', hint: 'A dot to aim every line at.' });
  const g = S.gr(200, 175, 120, '#a5121f', '#ef3340');
  S.ring(200, 180, { angs: [[14, .95, 120], [-14, .95, -120], [46, 1, 120], [-46, 1, -120], [80, 1, 105], [-80, 1, -105], [112, .85, 85], [-112, .85, -85]], r0: 5, L: 132, W: 19, a: .5, b: .55, ruf: .012, rf: 8, fill: g, name: 'Curled petal', hint: 'A wavy ribbon that bends over and curls back.' });
  const tips = []; [-84, -66, -50, -34, -18, -4, 10, 24, 40, 56, 72, 88].forEach((a, i) => { const P = range(18).map(j => axisAt(200, 178, a * .72, 158 + (i % 3) * 10, a * .5, j / 17)); tips.push(P[17]); pen(S, P, i ? undefined : 'Long whiskers', 'Sweep them up and outwards, like a fountain.', { w: .85 }); });
  S.dots(tips, { say: 'A dot on every whisker', w: 3 });
  S.stem([[200, 188], [205, 330], [198, 475]], 9, { hint: 'One bare stem. This flower blooms before its leaves arrive.' });
});
add('crown-imperial', 'Crown imperial', 'Fritillaria imperialis', MORE, 'A ring of hanging bells with a tuft of leaves on top, like a pineapple.', S => {
  S.guide(200, 200, 96, 62, 'the ring of bells');
  const g = S.gr(200, 170, 130, '#ff9a2e', '#e2521b');
  [[200, 0, 1], [150, 14, .96], [250, -14, .96], [108, 30, .86], [292, -30, .86]].forEach(([x, a, k], i) => {
    const b = put(S, bell(x, 158 + Math.abs(x - 200) * .06, 180 + a, 92 * k, 66 * k, { lobes: 3, ld: .2, sharp: true, neck: .5 }), `Bell ${i + 1} of 5`, g, i ? 'The same bell, tilted outwards.' : 'Round shoulders, three points at the bottom.');
    [-1, 1].forEach(s => pen(S, range(10).map(j => axisAt(x, 162, 180 + a, 78 * k, 0, .08 + j * .09, s * (6 + j * .7))), s < 0 ? 'Two lines on the bell' : undefined, 'Top to bottom.', { on: b, w: .75 }));
  });
  [0, -20, 20, -42, 42, -66, 66].forEach((a, i) => S.leafAt(200, 158, a, 112 - Math.abs(a) * .3, 23, { bend: a * .5, vein: i < 3, a: .4, say: `Tuft leaf ${i + 1} of 7`, hint: 'Long and pointed, bursting upwards.' }));
  S.stem([[200, 170], [205, 340], [198, 480]], 10); [[.55, -1], [.62, 1], [.76, -1], [.84, 1]].forEach(([t, s]) => S.leaf(t, s, 98, 22, { a: .4, d: 44 }));
});
add('heliconia', 'Heliconia', 'Heliconia rostrata', MORE, 'Red boats with yellow tips, stacked left, right, left, right.', S => {
  put(S, petal(200, 84, 8, 66, 24, { a: .5, b: .9 }), 'Top point', '#e8402c', 'A slim pointed bud.');
  range(7).forEach(i => {
    const s = i % 2 ? 1 : -1, y = 104 + i * 34, L = 78 + i * 9, W = 34 + i * 2.5, P = petal(200, y, s * (52 + i * 3), L, W, { a: .42, b: .75, bend: -s * 14 });
    const it = put(S, P, `Boat ${i + 1} of 7`, S.gr(200, y, L * 1.02, '#d92f25', '#e33b2a', '#ffd23f'), 'Fat where it joins, curling up to a point.');
    pen(S, range(14).map(j => axisAt(200, y, s * (52 + i * 3), L, -s * 14, .12 + j * .062, s * W * .2)), 'Edge of the boat', 'One line following the bottom curve.', { on: it, w: .8 });
  });
  S.stem([[200, 96], [203, 300], [198, 478]], 10); S.leafAt(202, 440, -26, 210, 74, { a: .5, b: .6, bend: -16, sv: 6, z: -9000, say: 'Big paddle leaf', hint: 'Like a banana leaf, taller than you think.' });
  S.leafAt(202, 450, 30, 170, 62, { a: .5, b: .6, bend: 18, sv: 5, z: -9100, say: 'Second paddle leaf' });
});
add('bottlebrush', 'Bottlebrush', 'Callistemon citrinus', MORE, 'It really does look like a brush for washing bottles.', S => {
  const b = put(S, fringe(200, 180, 50, 72, 34, { k: 1.75, j: .1, flat: .05, rnd: S.r }), 'Fuzzy sausage shape', S.gr(200, 180, 130, '#a8101f', '#ee3a3a'), 'A tall zigzag oval. Keep the spikes short.');
  const tips = []; range(11).forEach(i => [-1, 1].forEach(s => { const y = 82 + i * 20, e = [200 + s * (30 + 30 * Math.sin((i + .8) / 11.6 * Math.PI) ** .7), y - 14]; tips.push(e); pen(S, spline([[200, y + 6], [200 + s * 18, y - 3], e]), i || s > 0 ? undefined : 'Bristles', 'Flick them out from the middle, a pair at a time.', { on: b, w: .8 }); }));
  S.dots(tips, { say: 'A dot on every bristle', w: 2.6 });
  S.stem([[200, 80], [202, 300], [196, 474]], 6, { fill: '#9c7a55' });
  [[0, 84], [-24, 76], [24, 76]].forEach(([a, L], i) => S.leafAt(200, 78, a, L, 17, { bend: a * .4, vein: !i, say: `Top leaf ${i + 1} of 3`, hint: 'Narrow leaves sprout past the end of the brush.' }));
  [[.6, -1], [.66, 1], [.76, -1], [.82, 1]].forEach(([t, s]) => S.leaf(t, s, 88, 18, { d: 42 }));
});
add('chinese-lantern', 'Chinese lantern', 'Physalis alkekengi', MORE, 'Papery orange lanterns hanging from a bowed branch.', S => {
  const L = [[104, 214, 1], [196, 236, 1.08], [286, 268, .92]];
  L.forEach(([x, y, k], i) => {
    const T = P => turn(P, x, y, 0, k), it = put(S, T(loop([[0, -44], [30, -36], [44, 2], [30, 36], [6, 52], [0, 64], [-6, 52], [-30, 36], [-44, 2], [-30, -36]])), `Lantern ${i + 1} of 3`, S.gr(x, y - 10, 70 * k, '#ffa53a', '#e8501c'), 'A plump heart that ends in one point.');
    [-24, 0, 24].forEach((m, j) => pen(S, T(spline([[0, -44], [m, -4], [m * .6, 30], [0, 62]])), j ? undefined : 'Ribs on the lantern', 'Curved lines from top to tip.', { on: it, w: .8 }));
  });
  S.stem([[60, 150], [120, 104], [210, 104], [290, 150], [330, 250], [326, 440]], 6, { hint: 'A big arch, like a fishing rod.' });
  [[104, 170, 112, 108], [196, 190, 200, 102], [286, 228, 286, 146]].forEach(([a, b, c, d], i) => pen(S, spline([[a, b], [(a + c) / 2 + 5, (b + d) / 2], [c, d]]), i ? undefined : 'Threads to hang them', 'One short line each.', { z: -8000 }));
  [[.16, 1, 74], [.32, -1, 78], [.5, -1, 84], [.64, -1, 84], [.86, -1, 84]].forEach(([t, s, l]) => S.leaf(t, s === 1 ? 1 : -1, l, 42, { sv: 2, d: 62 }));
});
add('pussy-willow', 'Pussy willow', 'Salix caprea', MORE, 'Soft grey buds like tiny cat paws. Use lots of short, light strokes.', S => {
  const twig = (P, B, w) => {
    const c = spline(P), at = t => { const i = Math.round(t * (c.length - 1)), a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)]; return [c[i][0], c[i][1], Math.atan2(a[0] - b[0], b[1] - a[1]) / DEG]; };
    B.forEach(([t, s], i) => {
      const [x, y, a] = at(t), g = a + s * 28, it = put(S, petal(x, y, g, 54, 28, { a: .42, b: .4 }), `${w}: fluffy bud ${i + 1} of ${B.length}`, S.gr(...polar(x, y, g, 30), 34, '#ffffff', '#c9cdd6'), 'A soft oval, no sharp corners.');
      range(5).forEach(j => pen(S, [axisAt(x, y, g, 54, 0, .3 + j * .12, j % 2 ? 6 : -6), axisAt(x, y, g, 54, 0, .42 + j * .12, j % 2 ? 4 : -4)], j ? undefined : 'Fur', 'A few tiny flicks.', { on: it, w: .65 }));
      put(S, petal(x, y, g, 19, 21, { a: .5, b: .3 }), 'Little brown cap', '#8a5a3c', 'A small cup at the bottom of the bud.', { z: it.z + 2 });
    });
    S.stem(P, 5, { name: 'twig', fill: '#8a5f43', grow: 1.5 });
  };
  twig([[206, 60], [212, 220], [196, 470]], [[0, 0], [.17, 1], [.3, -1], [.45, 1], [.6, -1]], 'Tall twig');
  twig([[96, 140], [130, 280], [190, 470]], [[0, 0], [.22, -1], [.42, -1]], 'Left twig');
  twig([[312, 160], [272, 300], [203, 470]], [[0, 0], [.22, 1], [.42, 1]], 'Right twig');
});
add('venus-flytrap', 'Venus flytrap', 'Dionaea muscipula', MORE, 'Each trap is an open mouth with long, thin teeth.', S => {
  const trap = (x, y, ang, k, who) => [-1, 1].forEach(s => {
    const a = ang + s * 20, L = 104 * k, W = 58 * k, b = s * 48, on = (t, o = 0) => axisAt(x, y, a, L, b, t, s * o);
    const it = put(S, petal(x, y, a, L, W, { a: .5, b: .45, bend: b }), `${who}: ${s < 0 ? 'left' : 'right'} jaw`, '#a4cd6c', 'A fat bean that curves outwards.');
    const m = put(S, petal(...on(.1, -5 * k), a, L * .82, W * .62, { a: .55, b: .45, bend: b }), 'Pink inside', S.gr(...on(.5), 56 * k, '#e2405a', '#f58a8a'), 'The same bean, smaller, close to the inner edge.', { on: it, solid: true });
    range(7).forEach(i => { const t = .36 + i * .098, h = W / 2 * Math.pow(t, .5) * Math.pow(1 - t, .45) / (Math.pow(.526, .5) * Math.pow(.474, .45)); pen(S, spline([on(t, -h), on(t + .05, -h - 11 * k), on(t + .13, -h - 19 * k)]), i ? undefined : 'Teeth along the edge', 'Short spikes leaning into the mouth.', { z: 880 }); });
    S.dots([.36, .52, .68].map((t, i) => on(t, (i % 2 ? 4 : -7) * k)), { say: 'Tiny dots inside', w: 2, hint: 'Three is plenty.' });
  });
  trap(200, 170, 0, 1.12, 'Big trap'); trap(88, 262, -24, .82, 'Left trap'); trap(314, 262, 24, .82, 'Right trap');
  [[[200, 170], [204, 300], [200, 430]], [[88, 262], [120, 350], [196, 432]], [[314, 262], [282, 350], [204, 432]]].forEach((P, i) => S.stem(P, 7, { name: ['middle stalk', 'left stalk', 'right stalk'][i], grow: 1.8 }));
  [[-72, 120], [72, 120], [-100, 96], [100, 96]].forEach(([a, l], i) => S.leafAt(200, 434, a, l, 40, { a: 1.1, b: .5, say: `Ground leaf ${i + 1} of 4`, hint: 'A paddle lying near the soil.' }));
});

/* ---------- Garden friends ---------- */
add('butterfly', 'Butterfly', '', PALS, 'Draw one side, then copy it in the mirror.', S => {
  S.guideLine([[200, 90], [200, 210], [200, 345]], 'Press softly. This is the fold in the mirror.');
  put(S, ell(200, 168, 12, 13), 'Head', '#5b4636', 'A small circle.'); const b = put(S, petal(200, 292, 0, 120, 21, { a: .45, b: .35 }), 'Long body', '#6e5542', 'A slim sausage.');
  range(4).forEach(i => pen(S, [[185, 222 + i * 15], [200, 226 + i * 15], [215, 222 + i * 15]], i ? undefined : 'Stripes on the body', 'Four little curves.', { on: b, w: .8 }));
  [-1, 1].forEach(s => pen(S, spline([[200 + s * 5, 158], [200 + s * 18, 118], [200 + s * 46, 96]]), s < 0 ? 'Two feelers' : undefined, 'Curving up and away.')); S.dots([[154, 96], [246, 96]], { say: 'Dot on each feeler', w: 4 });
  const U = loop([[206, 204], [232, 150], [290, 104], [346, 98], [362, 138], [338, 196], [280, 224], [224, 226]]), D = loop([[206, 224], [262, 230], [312, 252], [322, 300], [290, 340], [252, 322], [222, 276]]);
  const g = S.gr(200, 215, 180, '#ffb347', '#f5702a'), h = S.gr(200, 230, 150, '#ffd06b', '#f58a3a');
  const top = [['Right', p => p], ['Left', flip]].map(([n, f]) => put(S, f(U), `${n} top wing`, g, n === 'Left' ? 'The same shape, flipped.' : 'Up, out to a round corner, and back.'));
  const low = [['Right', p => p], ['Left', flip]].map(([n, f]) => put(S, f(D), `${n} bottom wing`, h, 'Smaller and rounder, tucked under the first.'));
  [p => p, flip].forEach((f, i) => put(S, f(about(U, 276, 168, .62)), i ? undefined : 'A smaller wing inside each top wing', '#ffd98a', 'Follow the outside line.', { on: top[i], solid: true }));
  [p => p, flip].forEach((f, i) => put(S, f(about(D, 270, 278, .52)), i ? undefined : 'And inside each bottom wing', '#fff0c2', 'A small teardrop.', { on: low[i], solid: true }));
  [[343, 116, 5], [345, 140, 5], [334, 166, 5], [314, 268, 4], [312, 294, 4], [294, 322, 4]].forEach(([x, y, r], i) => [p => p, flip].forEach((f, j) => put(S, f(ell(x, y, r)), i || j ? undefined : 'Spots round the edges', '#ffffff', 'Match them on both sides.', { z: 900 })));
});
add('bumblebee', 'Bumblebee', '', PALS, 'Make it rounder than a real bee. Chubby is charming.', S => {
  S.guide(215, 220, 100, 72, 'the body');
  put(S, petal(196, 160, -22, 104, 58, { a: .6, b: .4 }), 'Front wing', '#e4efff', 'A big loop on the back.'); put(S, petal(226, 158, 18, 96, 54, { a: .6, b: .4 }), 'Second wing', '#d3e4fd', 'Another loop, tucked behind.');
  const hd = put(S, ell(116, 208, 40, 38), 'Round head', '#4a3b34', 'It overlaps the body.');
  put(S, ell(102, 202, 11, 13), 'Shiny eye', '#ffffff', 'An oval on the head.', { on: hd, solid: true }); S.dots([[100, 204]], { say: 'Dot in the eye', w: 4 }); pen(S, spline([[86, 222], [96, 232], [110, 230]]), 'Smile', 'One small curve.', { z: 900 });
  const E = (x, sx) => ell(x, 220, sx, 70 * Math.sqrt(Math.max(.02, 1 - ((x - 215) / 98) ** 2)), 0, 0, 180);
  const body = put(S, ell(215, 220, 98, 70), 'Fat oval body', '#ffc928', 'A big egg on its side.');
  [[172, 204], [240, 270]].forEach(([a, c], i) => put(S, [...E(a, 12), ...E(c, 12).slice().reverse()], i ? 'Second stripe' : 'First stripe', '#4a3b34', 'Two curves that follow the roundness.', { on: body, solid: true }));
  put(S, [[308, 206], [336, 222], [306, 234]], 'Tiny sting', '#4a3b34', 'A small triangle at the back.');
  [[104, 172, 84, 136], [124, 170, 118, 130]].forEach(([a, b, c, d], i) => pen(S, spline([[a, b], [(a + c) / 2 - 6, (b + d) / 2], [c, d]]), i ? undefined : 'Two feelers', 'Thin lines from the head.')); S.dots([[84, 135], [118, 129]], { say: 'Dot on each feeler', w: 4 });
  [[170, 282], [208, 292], [246, 286]].forEach(([x, y], i) => pen(S, [[x, y - 4], [x - 7, y + 14], [x + 2, y + 24]], i ? undefined : 'Three little legs', 'Bent like elbows.'));
  pen(S, range(60).map(i => [350 + i * 1.1 + 13 * Math.sin(i * .24), 214 + 15 * Math.cos(i * .24) + i * .35]), 'A buzzy trail', 'A loopy line showing where it flew.');
});
add('ladybird', 'Ladybird', '', PALS, 'A round red coat that splits down the back.', S => {
  S.guide(200, 210, 92, 98, 'the shell');
  const b = put(S, ell(200, 214, 88, 94), 'Round shell', S.gr(180, 180, 130, '#ff6a55', '#d6261c'), 'Almost a circle.'); pen(S, spline([[200, 118], [203, 210], [200, 310]]), 'Line down the middle', 'Top to bottom. These are the two wing cases.', { on: b });
  [[160, 168, 14], [240, 168, 14], [146, 224, 16], [254, 224, 16], [172, 272, 13], [228, 272, 13]].forEach(([x, y, r], i) => put(S, ell(x, y, r, r * 1.08), i % 2 ? undefined : `Pair of spots ${i / 2 + 1} of 3`, '#33262a', 'One on each side, matching.', { on: b, solid: true }));
  put(S, loop([[148, 136], [200, 104], [252, 136], [226, 146], [200, 149], [174, 146]]), 'Dark collar', '#33262a', 'A curved band across the top.', { z: 40 });
  [[172, 128], [228, 128]].forEach(([x, y], i) => put(S, ell(x, y, 8, 6), i ? undefined : 'Two pale patches', '#ffffff', 'Small ovals on the collar.', { z: 45 }));
  put(S, ell(200, 100, 27, 20), 'Head', '#33262a', 'A small dome peeking out.', { z: 30 });
  [-1, 1].forEach(s => pen(S, spline([[200 + s * 10, 84], [200 + s * 20, 58], [200 + s * 42, 50]]), s < 0 ? 'Two feelers' : undefined, 'Short and curved.')); S.dots([[158, 50], [242, 50]], { say: 'Dot on each feeler', w: 3.6 });
  [[150, 126, 98], [214, 90, 214], [272, 104, 306]].forEach(([y, x, y2], i) => [p => p, flip].forEach((f, j) => pen(S, f([[122, y], [x - 14, (y + y2) / 2], [x - 32, y2 + 6]]), i || j ? undefined : 'Six legs', 'Three on each side, bent once.', { w: 1.5 })));
  S.leafAt(200, 440, 4, 440, 330, { a: .62, b: .72, sv: 6, z: -9000, say: 'A big leaf to walk on', hint: 'Much bigger than the ladybird. Go all the way round.' });
});
add('snail', 'Snail', '', PALS, 'The shell is one long swirl. Start in the middle.', S => {
  S.guide(238, 214, 90, 86, 'the shell');
  const sh = put(S, ell(238, 214, 88, 84), 'Round shell', S.gr(238, 214, 92, '#ffd9a0', '#d98a4a'), 'A big circle.'); pen(S, swirl(238, 214, 84, 2.75, 130), 'Swirl', 'From the centre, round and round to the edge.', { on: sh });
  range(9).forEach(i => pen(S, [polar(238, 214, i * 40 + 10, 68), polar(238, 214, i * 40 + 16, 80)], i ? undefined : 'Short marks round the shell', 'Like the ticks on a clock.', { on: sh, w: .8 }));
  const bd = put(S, spline([[352, 312], [270, 306], [186, 300], [152, 262], [146, 200], [122, 170], [88, 174], [72, 204], [80, 246], [98, 290], [130, 322], [220, 330], [352, 312]]), 'Head, neck and long foot', '#e9c79a', 'Up over the head, down the front, then flat along the ground.');
  [[96, 176, 74, 122], [120, 172, 126, 116]].forEach(([a, b, c, d], i) => pen(S, spline([[a, b], [(a + c) / 2 - 3, (b + d) / 2], [c, d]]), i ? undefined : 'Two stalks', 'They stick straight up.', { w: 1.6 }));
  [[74, 114], [126, 108]].forEach(([x, y], i) => put(S, ell(x, y, 11), i ? undefined : 'Eyes on top', '#ffffff', 'A ball on each stalk.', { z: 60 })); S.dots([[72, 114], [124, 108]], { say: 'Dot in each eye', w: 3.6 });
  pen(S, spline([[82, 218], [94, 230], [110, 226]]), 'Smile', 'A small curve.', { z: 900 }); put(S, ell(118, 212, 8, 6), 'Rosy cheek', '#f5a48f', 'A little oval.', { on: bd, solid: true });
  pen(S, range(40).map(i => [60 + i * 7.6, 340 + 2.5 * Math.sin(i * .9)]), 'The ground', 'A slightly wobbly line.');
  [[330, 340, 28], [346, 340, 40], [360, 340, 24]].forEach(([x, y, h], i) => pen(S, spline([[x, y], [x + 2, y - h * .6], [x + 8 * (i - 1), y - h]]), i ? undefined : 'Tuft of grass', 'Three quick flicks up.'));
});
add('caterpillar', 'Caterpillar', '', PALS, 'Just circles in a row. Each one hides behind the last.', S => {
  const C = [[96, 176, 46], [152, 212, 36], [204, 196, 35], [254, 174, 34], [302, 188, 32], [342, 214, 28]], F = ['#a7d36f', '#8cc152', '#b5dd80', '#8cc152', '#b5dd80', '#8cc152'];
  put(S, ell(...C[0]), 'Big round head', F[0], 'The largest circle.'); eyes(S, [[80, 168], [110, 168]]); pen(S, spline([[78, 190], [95, 202], [112, 190]]), 'Smile', 'One happy curve.', { z: 900 });
  [[66, 184], [126, 184]].forEach(([x, y], i) => put(S, ell(x, y, 7, 5), i ? undefined : 'Rosy cheeks', '#f7a1a1', 'Two tiny ovals.', { z: 850 }));
  C.slice(1).forEach(([x, y, r], i) => { const it = put(S, ell(x, y, r), `Body circle ${i + 1} of 5`, F[i + 1], 'Start and stop where it meets the one in front.'); put(S, ell(x + 4, y - 8, 6), undefined, '#ffe07a', '', { on: it, solid: true }); });
  [[80, 134, 62, 96], [110, 133, 124, 94]].forEach(([a, b, c, d], i) => pen(S, spline([[a, b], [(a + c) / 2 - 4 + i * 8, (b + d) / 2], [c, d]]), i ? undefined : 'Two feelers', 'Bent lines on top.')); [[62, 90], [124, 88]].forEach(([x, y], i) => put(S, ell(x, y, 8), i ? undefined : 'A ball on each feeler', '#f5705c', 'Small circles.', { z: 40 }));
  C.slice(1).forEach(([x, y, r], i) => [-10, 10].forEach((d, j) => put(S, ell(x + d, y + r + 3, 7, 9), i || j ? undefined : 'Little feet', '#f58a4a', 'Two stubby ovals under each circle.')));
  S.leafAt(392, 266, 262, 360, 120, { a: .55, b: .8, bend: 10, sv: 6, z: -9000, say: 'Leaf underneath', hint: 'One long leaf for it to walk along.' });
  [[104, 300, 11], [126, 308, 7]].forEach(([x, y, r], i) => put(S, ell(x, y, r), i ? undefined : 'Two nibbled holes', '#fffefb', 'Someone has been hungry.', { z: 20 }));
});
add('dragonfly', 'Dragonfly', '', PALS, 'Four long wings and a body like a string of beads.', S => {
  S.guideLine([[200, 70], [204, 220], [196, 430]], 'Press softly. The body follows this line.');
  [[182, 98], [218, 98]].forEach(([x, y], i) => put(S, ell(x, y, 17, 19), i ? 'Other eye' : 'Big eye', '#2f8f8a', 'Two balls that nearly touch.')); put(S, ell(200, 106, 24, 17), 'Face between the eyes', '#6cc7b8', 'Just a small bump shows.');
  const t = put(S, petal(200, 194, 0, 78, 48, { a: .4, b: .38 }), 'Chunky middle', '#3fa99c', 'An egg below the head.'); pen(S, [[200, 118], [200, 194]], 'Line down it', '', { on: t, w: .8 });
  range(8).forEach(i => put(S, ell(200 + Math.sin(i * .35) * 4, 204 + i * 27, 10 - i * .55, 15), `Tail bead ${i + 1} of 8`, i % 2 ? '#3fa99c' : '#6cc7b8', 'Long beads, each a bit thinner.'));
  const g = S.gr(200, 160, 200, '#d8f3f7', '#a9dbec');
  [[1, 74, 158, 168, 44, 'Right top wing'], [-1, 74, 158, 168, 44, 'Left top wing'], [1, 106, 176, 152, 50, 'Right bottom wing'], [-1, 106, 176, 152, 50, 'Left bottom wing']].forEach(([s, a, y, L, W, n], i) => {
    const w = put(S, petal(200 + s * 12, y, s * a, L, W, { a: .7, b: .38 }), n, g, 'Thin at the body, rounded at the tip.'), ax = (u, o) => axisAt(200 + s * 12, y, s * a, L, 0, u, o);
    pen(S, range(12).map(j => ax(.05 + j * .078, 0)), 'Veins in the wing', 'One long line and a few short branches.', { on: w, w: .75 }); range(5).forEach(j => [-1, 1].forEach(q => pen(S, [ax(.25 + j * .13, 0), ax(.36 + j * .13, q * 24)], undefined, '', { on: w, w: .65 })));
  });
});
add('hummingbird', 'Hummingbird', '', PALS, 'Tiny body, needle beak, and wings that fan out like a hand.', S => {
  const b = put(S, loop([[150, 146], [168, 124], [196, 126], [218, 156], [252, 196], [286, 250], [262, 260], [214, 242], [178, 210], [156, 176]]), 'Head and body', S.gr(200, 170, 110, '#3fae7c', '#8fd3a0'), 'A teardrop lying on a slant, fat at the head.');
  eyes(S, [[172, 146]], 4.6); put(S, spline([[153, 164], [174, 166], [190, 186], [194, 216], [178, 208], [160, 182], [153, 164]]), 'Bright throat', '#e0405e', 'A patch under the chin.', { on: b, solid: true });
  range(3).forEach(i => pen(S, spline([[164 + i * 8, 176 + i * 9], [172 + i * 7, 182 + i * 9], [180 + i * 5, 178 + i * 10]]), i ? undefined : 'Tiny feathers', 'Little U shapes.', { on: b, w: .8 }));
  S.ring(214, 178, { angs: [[96, .62], [80, .74], [64, .86], [48, .97], [33, 1.04]], r0: 0, L: 152, W: 40, a: .55, b: .42, jit: 0, fill: S.gr(214, 178, 158, '#4fb58a', '#a5dcc4'), name: 'Wing feather', hint: 'Long fingers spreading from one point. Each is longer than the last.' }).forEach(it => it.z += 200);
  S.ring(196, 150, { angs: [[14, 1], [2, .96], [-10, .86]], r0: 0, L: 132, W: 36, a: .55, b: .42, jit: 0, fill: '#7cc7a6', name: 'Far wing feather', hint: 'The other wing, half hidden behind.' });
  S.ring(268, 244, { angs: [[142, 1], [128, .95], [156, .95]], r0: 0, L: 92, W: 26, a: .5, b: .35, jit: 0, fill: '#2f8f68', name: 'Tail feather', hint: 'Three straps in a fan.' });
  put(S, [[154, 146], [66, 172], [156, 156]], 'Needle beak', '#4a4a4a', 'Long, thin and very slightly tilted.');
  put(S, bell(18, 196, 68, 58, 56, { lobes: 3, ld: .18, neck: .3 }), 'A flower to drink from', '#ff8a5c', 'A small trumpet facing the beak.', { z: -20 });
  S.stem([[20, 197], [-4, 240], [10, 330], [40, 420]], 5, { name: 'flower stem' }); S.leaf(.5, -1, 74, 28, { d: 60 }); S.leaf(.74, 1, 60, 24, { d: 60 });
});
add('robin', 'Robin', '', PALS, 'A ball with a beak. The red bib covers the face as well.', S => {
  S.guide(200, 200, 78, 88, 'the bird');
  const b = put(S, loop([[134, 160], [160, 118], [208, 110], [248, 140], [274, 200], [258, 262], [206, 288], [152, 268], [126, 214]]), 'Round body', '#a98a6b', 'Like an egg with a flat side.');
  put(S, loop([[136, 166], [154, 134], [184, 138], [192, 176], [200, 214], [184, 250], [154, 254], [133, 214]]), 'Red bib', S.gr(160, 180, 90, '#ff8a3c', '#e2502a'), 'From the face right down the chest.', { on: b, solid: true });
  put(S, loop([[186, 258], [204, 232], [228, 246], [236, 268], [206, 282], [172, 270]]), 'White tummy', '#fbf3e6', 'A small patch at the bottom.', { on: b, solid: true });
  eyes(S, [[172, 154]], 5); put(S, [[137, 158], [108, 168], [134, 178]], 'Beak', '#5a4a3c', 'A small sharp triangle.');
  const w = put(S, petal(222, 162, 152, 112, 60, { a: .5, b: .75, bend: -14 }), 'Folded wing', '#8a6d50', 'A leaf shape along its side.', { on: b, solid: true, clip: false });
  [.45, .62, .78].forEach((t, i) => pen(S, spline([axisAt(222, 162, 152, 112, -14, t, -28), axisAt(222, 162, 152, 112, -14, t + .1, 0), axisAt(222, 162, 152, 112, -14, t, 28)]), i ? undefined : 'Feathers on the wing', 'Three curves across.', { on: w, w: .8 }));
  put(S, petal(252, 236, 128, 104, 36, { a: .5, b: .2 }), 'Tail', '#7a5f45', 'A strap sticking out behind.');
  [182, 214].forEach((x, i) => { pen(S, [[x, 280], [x - 2, 318]], i ? undefined : 'Two thin legs', 'Straight down to the branch.', { w: 1.5 }); });
  [180, 212].forEach((x, i) => [-12, 0, 12].forEach((d, j) => pen(S, [[x, 317], [x + d, 330]], i || j ? undefined : 'Toes', 'Three short lines on each foot.', { z: 800, w: 1.3 })));
  S.stem([[60, 344], [190, 326], [360, 340]], 16, { name: 'branch', fill: '#8f6a4a', grow: 1, hint: 'A bumpy line running across the page.' });
  [[90, 340, 200, 58], [318, 336, 30, 60], [340, 340, 140, 54]].forEach(([x, y, a, l]) => S.leafAt(x, y, a, l, 28, {})); [[116, 362], [134, 368], [122, 382]].forEach(([x, y], i) => put(S, ell(x, y, 10), i ? undefined : 'Three berries', '#d6302c', 'Little balls under the branch.', { z: 20 }));
});
add('hedgehog', 'Hedgehog', '', PALS, 'Smooth face, spiky everything else.', S => {
  S.guide(224, 220, 120, 104, 'the spiky back');
  const f = put(S, loop([[78, 262], [96, 240], [130, 216], [166, 196], [192, 214], [196, 262], [166, 292], [118, 288], [88, 276]]), 'Pointed face', '#f3d9b5', 'A cone lying on its side.');
  put(S, ell(80, 260, 11, 10), 'Button nose', '#3a2c2a', 'Right on the tip.', { z: 100 }); eyes(S, [[128, 238]], 5); pen(S, spline([[96, 274], [112, 280], [126, 272]]), 'Smile', 'A small curve.', { on: f }); put(S, ell(148, 262, 9, 7), 'Rosy cheek', '#f5a99a', 'A little oval.', { on: f, solid: true });
  put(S, ell(174, 206, 17, 19, 10), 'Round ear', '#e3bd90', 'Half of it sits on the spikes.', { z: 90 });
  put(S, ell(236, 118, 17, 16), 'An apple on its back', '#e2453c', 'A small ball stuck on the spikes.', { z: 80 }); S.leafAt(238, 104, 38, 32, 16, { vein: false, say: 'Apple leaf', z: 81 });
  const s = put(S, [...fringe(226, 226, 104, 130, 19, { from: -72, sweep: 192, flat: .02, j: .07, rnd: S.r, k: .94 }), [300, 296], [190, 296]], 'Spiky back', S.gr(226, 226, 135, '#a07850', '#6e4c34'), 'One long zigzag from the forehead to the tail.');
  [[84, 11, -58, 172], [60, 8, -50, 160], [36, 5, -40, 150]].forEach(([r, n, a, w], k) => range(n).forEach(i => { const q = a + w * i / (n - 1); pen(S, [polar(228, 232, q, r - 8), polar(228, 232, q + 3, r + 9)], i ? undefined : `Row of spikes ${k + 1} of 3`, 'Short flicks, all pointing outwards.', { on: s, w: 1 }); }));
  put(S, spline([[142, 288], [200, 306], [280, 304], [326, 278]]), 'Tummy', '#f3d9b5', 'A curve along the bottom.', { mask: [...spline([[142, 288], [200, 306], [280, 304], [326, 278]]), [300, 230], [170, 230]] });
  [[160, 304], [196, 312], [270, 311], [300, 302]].forEach(([x, y], i) => put(S, ell(x, y, 15, 9), i ? undefined : 'Four little feet', '#d9ab7c', 'Flat ovals.', { z: 30 - i }));
  pen(S, range(40).map(i => [66 + i * 7.8, 322 + 2 * Math.sin(i * .8)]), 'The ground', 'A wobbly line.');
});
add('frog', 'Frog', '', PALS, 'Eyes on top of the head, and a very wide smile.', S => {
  S.guide(200, 180, 88, 48, 'the head');
  [154, 246].forEach((x, i) => put(S, ell(x, 134, 26), i ? 'Other eye' : 'Bulgy eye', '#ffffff', 'A circle that sits on top of the head.')); S.dots([[156, 136], [244, 136]], { say: 'Dot in each eye', w: 7 });
  const h = put(S, loop([[108, 186], [132, 154], [200, 146], [268, 154], [292, 186], [266, 220], [200, 232], [134, 220]]), 'Wide head', '#8bc75c', 'A squashed oval.'); pen(S, spline([[126, 186], [160, 206], [200, 211], [240, 206], [274, 186]]), 'Huge smile', 'Nearly from side to side.', { on: h }); S.dots([[191, 172], [209, 172]], { say: 'Two nostrils', w: 1.8 });
  [p => p, flip].forEach((f, i) => put(S, f(spline([[158, 226], [140, 262], [142, 302], [120, 318], [134, 322], [144, 330], [154, 322], [170, 326], [164, 302], [172, 262], [180, 230]])), i ? 'Other front leg' : 'Front leg', '#7cb84e', 'Straight down, with three toes.'));
  const b = put(S, loop([[146, 214], [200, 206], [254, 214], [274, 270], [250, 314], [200, 322], [150, 314], [126, 270]]), 'Tummy', '#8bc75c', 'A round body behind the legs.'); put(S, ell(200, 272, 26, 44), 'Pale patch', '#e3f2c0', 'An oval between the legs.', { on: b, solid: true });
  [p => p, flip].forEach((f, i) => { put(S, f(ell(112, 284, 38, 34, -20)), i ? 'Other knee' : 'Big folded knee', '#7cb84e', 'A round lump at the side.'); put(S, f(spline([[118, 312], [84, 312], [58, 322], [72, 327], [64, 336], [84, 334], [92, 342], [104, 332], [128, 330]])), i ? undefined : 'Back feet', '#8bc75c', 'Long toes pointing outwards.', { z: -45 }); });
  const p = put(S, ell(200, 334, 178, 40), 'Lily pad', '#4f9d69', 'A wide flat oval for it to sit on.'); [-150, -90, 90, 150].forEach((d, i) => pen(S, [[200, 336], [200 + d, 336 + (Math.abs(d) > 100 ? 14 : 32)]], i ? undefined : 'Lines on the pad', 'Fanning out from the middle.', { on: p, w: .8 }));
  [[40, 388, 110], [190, 400, 150]].forEach(([x, y, w], i) => pen(S, range(24).map(j => [x + w * j / 23, y + 4 * Math.sin(j * .9)]), i ? undefined : 'Ripples', 'Two wavy lines in the water.'));
});
add('rabbit', 'Rabbit', '', PALS, 'Two eggs and two long ears. Tuck a daisy behind one of them.', S => {
  S.guide(200, 200, 66, 58, 'the head');
  bloom(S, 246, 146, 27, '#ffffff', 'Daisy', 7);
  const h = put(S, loop([[200, 148], [244, 164], [264, 206], [240, 246], [200, 256], [160, 246], [136, 206], [156, 164]]), 'Head', '#d9c0a5', 'A wide egg with full cheeks.');
  eyes(S, [[172, 200], [228, 200]], 5.5); put(S, loop([[191, 216], [209, 216], [200, 226]]), 'Nose', '#ef8f97', 'A tiny upside-down triangle.', { z: 850 });
  pen(S, spline([[184, 232], [192, 238], [200, 228], [208, 238], [216, 232]]), 'Mouth', 'Like a small letter w.', { z: 860 }); [[-1, 0], [-1, 9], [1, 0], [1, 9]].forEach(([s, d], i) => pen(S, [[200 + s * 34, 221 + d], [200 + s * 78, 214 + d * 2.2]], i ? undefined : 'Whiskers', 'Two on each side, quick and light.', { z: 870, w: .7 }));
  [[176, -12, 'Left'], [222, 12, 'Right']].forEach(([x, a, n]) => { const e = put(S, petal(x, 172, a, 142, 46, { a: .5, b: .5 }), `${n} ear`, '#d9c0a5', 'Tall and narrow, rounded at the top.'); put(S, petal(x, 158, a, 104, 22, { a: .5, b: .5 }), 'Inside of the ear', '#f6c3c3', 'The same shape, smaller.', { on: e, solid: true }); });
  [p => p, flip].forEach((f, i) => put(S, f(loop([[170, 300], [188, 304], [192, 372], [184, 392], [160, 392], [156, 370]])), i ? 'Other front paw' : 'Front paw', '#e8d5bf', 'A long thumb shape.'));
  const b = put(S, loop([[156, 238], [200, 232], [244, 238], [276, 310], [274, 372], [240, 396], [200, 398], [160, 396], [126, 372], [124, 310]]), 'Body', '#d9c0a5', 'A bigger egg underneath.'); put(S, loop([[180, 262], [220, 262], [228, 290], [200, 304], [172, 290]]), 'Fluffy chest', '#fff6ea', 'A soft patch below the chin.', { on: b, solid: true });
  [p => p, flip].forEach((f, i) => put(S, f(ell(138, 394, 38, 17, -4)), i ? 'Other back foot' : 'Big back foot', '#e8d5bf', 'A long flat oval.', { z: i ? 41 : 42 }));
  put(S, scallop(284, 356, 15, 7, 7), 'Cotton tail', '#fff6ea', 'A small cloud at the side.');
});
add('tortoise', 'Tortoise', '', PALS, 'The shell is a hill covered in patches.', S => {
  S.guide(216, 220, 122, 100, 'the shell');
  const rim = put(S, loop([[88, 246], [150, 258], [216, 262], [282, 258], [344, 246], [350, 262], [284, 280], [216, 285], [148, 280], [82, 262]]), 'Rim of the shell', '#b88a4c', 'A long curved band.');
  const sh = put(S, [...ell(216, 250, 124, 118, 0, -90, 180), ...spline([[340, 250], [216, 270], [92, 250]])], 'Domed shell', S.gr(216, 180, 140, '#e0bd72', '#a8763a'), 'A big hill from one end of the rim to the other.');
  const H = [[190, 172], [242, 172], [264, 210], [240, 246], [192, 246], [168, 210], [190, 172]]; pen(S, H, 'Patch in the middle', 'A six-sided shape. It need not be neat.', { on: sh });
  [[190, 172, 168, 120], [242, 172, 266, 120], [264, 210, 338, 206], [168, 210, 94, 206], [192, 246, 184, 280], [240, 246, 248, 280]].forEach(([a, b, c, d], i) => pen(S, [[a, b], [c, d]], i ? undefined : 'Lines from each corner', 'Six lines, out to the edge of the shell.', { on: sh }));
  pen(S, about(H, 216, 209, .55), 'A smaller patch inside', 'Copy the shape, half the size.', { on: sh, w: .8 }); range(9).forEach(i => pen(S, [[112 + i * 26, 244], [110 + i * 26.5, 290]], i ? undefined : 'Lines on the rim', 'Short lines, evenly spaced.', { on: rim, w: .8 }));
  const h = put(S, spline([[112, 262], [80, 244], [70, 214], [48, 196], [22, 206], [14, 230], [28, 250], [48, 258], [66, 276], [112, 286]]), 'Head and neck', '#a9b66a', 'A rounded head on a wrinkly neck.');
  eyes(S, [[36, 218]], 4.5); pen(S, spline([[20, 238], [34, 242], [46, 236]]), 'Smile', 'One slow, happy curve.', { on: h }); [0, 1].forEach(i => pen(S, spline([[72 + i * 12, 238 + i * 8], [68 + i * 12, 254 + i * 6], [72 + i * 12, 272 + i * 4]]), i ? undefined : 'Neck wrinkles', 'Two short curves.', { on: h, w: .8 }));
  [[126, 1], [276, 1], [166, 0], [242, 0]].forEach(([x, k], i) => { const l = put(S, [[x, 268], [x - 6, 322], [x + 2, 330], [x + 38, 330], [x + 44, 320], [x + 40, 268]], i < 2 ? `Front leg ${i + 1} of 2` : i === 2 ? 'Two far legs' : undefined, k ? '#a9b66a' : '#8d9a52', 'A chunky post.', {}); if (k) S.dots([[x + 8, 322], [x + 18, 323], [x + 28, 322]], { w: 2 }); });
  put(S, [[336, 262], [374, 286], [330, 280]], 'Small tail', '#a9b66a', 'A little triangle.'); pen(S, range(44).map(i => [30 + i * 8, 334 + 2 * Math.sin(i * .8)]), 'The ground', 'A wobbly line.');
});

/* ---------- Garden things ---------- */
add('watering-can', 'Watering can', '', THINGS, 'A bucket with a long arm and two handles.', S => {
  put(S, flo(218, 316, 30, 5, { d: .42 }), 'Painted flower', '#ffffff', 'Five bumps on the front of the can.', { z: 60 }); put(S, ell(218, 316, 9), 'Its middle', '#ffd23f', 'A small circle.', { z: 62 });
  put(S, ell(218, 226, 66, 15), 'Oval opening', '#4d8f86', 'Wide and flat.', { z: 40 });
  const B = [[152, 226], [142, 392], [294, 392], [284, 226]]; put(S, [...spline([[152, 226], [146, 310], [142, 386]]), ...spline([[142, 386], [218, 402], [294, 386]]), ...spline([[294, 386], [290, 310], [284, 226]])], 'Body of the can', S.gr(200, 290, 140, '#8fd6c8', '#58ab9d'), 'Down one side, along the bottom, up the other.', { mask: [...spline([[152, 226], [146, 310], [142, 386]]), ...spline([[142, 386], [218, 402], [294, 386]]), ...spline([[294, 386], [290, 310], [284, 226]])] });
  pen(S, spline([[148, 262], [218, 278], [288, 262]]), 'Band round the top', 'A curve that follows the rim.', { on: S.items[3], w: .9 });
  put(S, ell(58, 196, 30, 13, -52), 'Sprinkler head', '#8fd6c8', 'An oval, tipped over.'); S.dots([[50, 206], [58, 196], [66, 186], [52, 194], [64, 198]], { say: 'Holes in it', w: 2 });
  put(S, [[54, 212], [148, 374], [150, 306], [74, 184]], 'Long spout', '#6fbfb1', 'Two lines, wide at the can and thin at the top.');
  S.stem([[288, 250], [346, 262], [350, 330], [290, 366]], 13, { name: 'back handle', fill: '#58ab9d', grow: 1, hint: 'Shaped like an ear.' });
  S.stem([[156, 226], [170, 160], [264, 160], [280, 226]], 13, { name: 'top handle', fill: '#58ab9d', grow: 1, hint: 'An arch over the opening.' });
  [[18, 236], [36, 262], [8, 284], [44, 302], [24, 326]].forEach(([x, y], i) => put(S, petal(x, y - 12, 180, 24, 14, { a: 1, b: .5 }), i ? undefined : 'Water drops', '#8cc4f5', 'Pointed at the top, round below.'));
});
add('toadstools', 'Toadstools', '', THINGS, 'A dome, a frill and a fat stalk. Leave the spots white.', S => {
  const cap = (x, y, w, h, who, c) => { const P = [...ell(x, y, w, h, 0, -90, 180), ...ell(x, y, w, w * .2, 0, 90, 180)]; return put(S, P, `${who} cap`, c, 'A dome with a curved bottom edge.'); };
  const spots = (it, L) => L.forEach(([x, y, a, b, r], i) => put(S, ell(x, y, a, b, r || 0), i ? undefined : 'White spots', '#ffffff', 'Round in the middle, squashed near the edges.', { on: it, solid: true }));
  spots(cap(180, 200, 122, 110, 'Big', S.gr(150, 140, 170, '#ff6a55', '#cf2119')), [[180, 140, 22, 19], [120, 176, 16, 20, 18], [238, 172, 18, 21, -20], [176, 196, 15, 12], [90, 200, 8, 12, 14], [276, 200, 7, 11, -12], [146, 114, 11, 8, -20], [222, 118, 12, 9, 25]]);
  put(S, [[140, 238], [220, 238], ...range(33).map(i => [234 - i * 3.375, 262 + 9 * Math.abs(Math.sin(i / 32 * Math.PI * 5))]), [140, 238]], 'Frilly skirt', '#fff3dc', 'A bumpy collar round the stalk.', { z: -200 });
  put(S, spline([[146, 208], [150, 300], [136, 376], [150, 396], [212, 396], [226, 376], [212, 300], [216, 208]]), 'Fat stalk', S.gr(180, 300, 120, '#ffffff', '#f0dfc2'), 'Straight, then wider at the bottom.', { z: -210 });
  spots(cap(306, 292, 60, 54, 'Small', '#e5382b'), [[306, 262, 12, 10], [276, 282, 8, 10, 15], [336, 280, 9, 11, -18], [308, 288, 7, 6]]);
  put(S, spline([[290, 300], [292, 350], [286, 386], [294, 396], [318, 396], [326, 386], [320, 350], [322, 300]]), 'Small stalk', '#f6e8cf', 'The same shape, smaller.');
  put(S, [[60, 404], ...range(31).map(i => [60 + i * 10.6, i % 2 ? 404 : 372 - ((i * 7) % 5) * 5]), [378, 404]], 'Grass', GREEN, 'Zigzag up and down along the bottom.', { z: 80 });
});
add('potted-cactus', 'Potted cactus', '', THINGS, 'A rounded pillar with two arms and one proud flower.', S => {
  S.ring(200, 104, { angs: [[0], [36], [-36], [72], [-72]], r0: 0, L: 52, W: 30, a: .6, b: .6, fill: '#ff7fa8', name: 'Flower petal', hint: 'A small fan on the very top.' });
  const b = put(S, spline([[158, 340], [152, 230], [156, 150], [200, 104], [244, 150], [248, 230], [242, 340]]), 'Tall body', S.gr(185, 220, 140, '#8fcf84', '#4f9d62'), 'Up, over the top, and down again.');
  [-26, 0, 26].forEach((d, i) => pen(S, spline([[200 + d * .3, 112], [200 + d, 170], [200 + d, 340]]), i ? undefined : 'Ribs', 'Three long curves from the top.', { on: b, w: .8 }));
  range(5).forEach(r => [-39, -13, 13, 39].forEach((d, i) => { const x = 200 + d * (r ? 1 : .85), y = 166 + r * 34 + (i % 2) * 14; pen(S, [[x - 5, y - 6], [x, y], [x + 5, y - 6]], r || i ? undefined : 'Prickles', 'Tiny V shapes between the ribs.', { on: b, w: .8 }); }));
  [[spline([[156, 274], [104, 270], [84, 236], [84, 194], [102, 178], [120, 194], [122, 226], [156, 234]]), 'Left arm'], [spline([[244, 244], [296, 240], [316, 206], [316, 164], [298, 148], [280, 164], [278, 196], [244, 204]]), 'Right arm']].forEach(([P, n]) => put(S, P, n, '#6fb874', 'Out to the side, then up, like a letter L.'));
  [[94, 210], [104, 244], [130, 254], [290, 178], [304, 200], [272, 224]].forEach(([x, y], i) => pen(S, [[x - 5, y - 6], [x, y], [x + 5, y - 6]], i ? undefined : 'Prickles on the arms', 'A few more little Vs.', { z: 900, w: .8 }));
  put(S, [[122, 326], [278, 326], [274, 358], [126, 358], [122, 326]], 'Rim of the pot', '#e08a5a', 'A long thin box in front.', { z: 80 }); const p = put(S, [[136, 358], [152, 456], [248, 456], [264, 358]], 'Pot', '#cf7445', 'Sides lean in, flat bottom.', { z: 70 });
  pen(S, range(13).map(i => [138 + i * 10.4, i % 2 ? 414 : 394]), 'Zigzag on the pot', 'Any pattern you like.', { on: p });
});
add('succulent', 'Succulent', 'Echeveria elegans', THINGS, 'Seen from above. Fat leaves spiral outwards from a tiny centre.', S => {
  S.guide(200, 220, 122, 122, 'the plant'); const g = S.gr(200, 220, 130, '#d9efd2', '#8fc7a4', '#e59ab0');
  [[4, 2, 25, 20, 0], [6, 9, 42, 34, 25], [8, 18, 62, 46, 5], [10, 32, 80, 54, 20], [12, 50, 82, 58, 8]].forEach(([n, r0, L, W, off], i) => S.ring(200, 220, { n, r0, L, W, off, a: .6, b: .5, jit: .03, fill: g, name: `Ring ${i + 1}, leaf`, hint: i ? 'Plump, with a tiny point. Aim it at the gap in the ring before.' : 'A small fat scoop.' }));
  put(S, ell(200, 220, 146), 'Rim of the pot', '#8a6a55', 'One big circle all the way round.'); put(S, ell(200, 220, 160), 'Outside of the pot', '#e08a5a', 'And another just outside it.');
});
add('birdhouse', 'Birdhouse', '', THINGS, 'A simple house shape with one round front door.', S => {
  put(S, [[200, 74], [312, 186], [296, 204], [200, 110], [104, 204], [88, 186], [200, 74]], 'Pointed roof', '#e2604a', 'An upside-down V, drawn double.');
  const f = put(S, [[124, 184], [124, 336], [276, 336], [276, 184], [200, 108]], 'Front of the house', S.gr(200, 200, 170, '#bfe3f2', '#7dbad6'), 'Two walls and a floor.', { mask: [[124, 184], [124, 336], [276, 336], [276, 184], [200, 110]] });
  put(S, ell(200, 214, 30), 'Round door', '#4a3a34', 'A circle in the middle.', { on: f, solid: true }); [284, 310].forEach((y, i) => pen(S, [[124, y], [276, y - 2]], i ? undefined : 'Planks', 'Two lines across the bottom.', { on: f, w: .8 }));
  put(S, heartAt(200, 146, 13), 'Tiny heart', '#ffffff', 'Up in the point of the roof.', { on: f, solid: true });
  put(S, ell(200, 264, 7), 'Perch', '#c98f5a', 'A small circle under the door.', { on: f, solid: true });
  put(S, [[110, 336], [290, 336], [290, 352], [110, 352], [110, 336]], 'Floor board', '#c98f5a', 'A long thin box.', { z: 20 });
  bloom(S, 150, 392, 24, '#ff9ec0', 'Left flower'); bloom(S, 246, 420, 24, '#ffb52e', 'Right flower', 5, '#fff3b0');
  put(S, [[186, 352], [186, 486], [214, 486], [214, 352]], 'Wooden post', '#b07a4c', 'Two long lines.'); S.stem([[150, 408], [160, 450], [168, 486]], 4, { name: 'left stem', grow: 1 }); S.leaf(.55, -1, 38, 18, { vein: false }); S.stem([[246, 436], [240, 460], [232, 486]], 4, { name: 'right stem', grow: 1 }); S.leaf(.5, 1, 36, 18, { vein: false });
  put(S, [[92, 488], ...range(23).map(i => [92 + i * 9.9, i % 2 ? 488 : 464 - (i % 3) * 5]), [310, 488]], 'Grass', GREEN, 'Zigzag along the ground.', { z: 80 });
});
add('welly-flowers', 'Welly boot flowers', '', THINGS, 'An old boot makes a very good vase.', S => {
  bloom(S, 196, 92, 50, '#ffd06b', 'Top flower', 6, '#e8772e'); bloom(S, 116, 142, 42, '#ff8fb3', 'Left flower'); bloom(S, 278, 144, 42, '#9fb2f2', 'Right flower', 5);
  put(S, ell(196, 246, 62, 14), 'Opening of the boot', '#b8322b', 'A flat oval.', { z: 60 });
  const b = put(S, spline([[134, 246], [140, 330], [132, 410], [140, 430]]).concat([[322, 430]], spline([[322, 430], [324, 396], [296, 372], [262, 360], [252, 326], [258, 246]])), 'Tall boot', S.gr(190, 320, 150, '#ff7a63', '#d9412f'), 'Down the back, along the sole, over the toes and up the front.', { z: 50 });
  put(S, [[130, 428], [328, 428], [328, 446], [206, 446], [202, 440], [182, 440], [178, 448], [130, 448], [130, 428]], 'Chunky sole', '#7a2a26', 'A thin strip with a small heel.', { z: 55 });
  pen(S, spline([[138, 276], [196, 292], [256, 276]]), 'Band at the top', 'Curve it like the opening.', { on: b }); pen(S, spline([[262, 430], [258, 400], [276, 370]]), 'Toe cap', 'One curve across the foot.', { on: b }); put(S, [[142, 306], [164, 306], [164, 336], [142, 334]], 'Little strap', '#ffd06b', 'A small box at the back.', { on: b, solid: true });
  [[[196, 140], [200, 200], [196, 262]], [[122, 180], [150, 220], [172, 262]], [[272, 182], [246, 220], [222, 262]]].forEach((P, i) => { S.stem(P, 5, { name: ['middle stem', 'left stem', 'right stem'][i], grow: 1 }); S.leaf(.5, i === 1 ? -1 : 1, 44, 21, { vein: false }); });
});
add('acorns', 'Acorns and oak leaf', '', THINGS, 'Each acorn is an egg wearing a woolly hat.', S => {
  const acorn = (x, y, a, k, who) => { const T = P => turn(P, x, y, a, k);
    const c = put(S, T([...ell(0, 0, 48, 40, 0, -90, 180), ...ell(0, 0, 48, 13, 0, 90, 180)]), `${who}: hat`, '#9c7146', 'A dome with a curved rim.'); for (const s of [1, -1]) range(8).forEach(i => pen(S, T([[s * (-72 + i * 18), -46], [s * (-30 + i * 18), 16]]), i || s < 0 ? undefined : 'Criss-cross on the hat', 'Slant one way, then the other.', { on: c, w: .7 }));
    const n = put(S, T(spline([[-41, 6], [-38, 44], [-14, 78], [0, 92], [14, 78], [38, 44], [41, 6]])), `${who}: nut`, S.gr(...T([[-12, 40]])[0], 70 * k, '#f0c27a', '#c98a3f'), 'A smooth egg with a tiny point.', { mask: T([...spline([[-41, 6], [-38, 44], [-14, 78], [0, 92], [14, 78], [38, 44], [41, 6]]), [41, 0], [-41, 0]]) }); pen(S, T(spline([[-22, 26], [-20, 44], [-10, 60]])), 'Shine', 'One curve near the edge.', { on: n, w: .8 }); };
  acorn(142, 214, 16, 1.05, 'Big acorn'); acorn(258, 240, -18, .95, 'Small acorn');
  S.stem([[154, 172], [176, 130], [206, 96]], 6, { name: 'twig', fill: '#8a5f43', grow: 1 }); S.stem([[246, 204], [226, 150], [206, 96]], 6, { name: 'second twig', fill: '#8a5f43', grow: 1 });
  const oak = (x, y, a, L, W, who, f) => { const side = s => range(61).map(i => { const t = i / 60; return axisAt(x, y, a, L, 0, t, s * (3 + W / 2 * Math.pow(Math.sin(Math.PI * Math.pow(t, 1.25)), .7) * (.66 + .34 * Math.cos((t * 4.2 - .62) * 2 * Math.PI)))); });
    const l = put(S, [...side(-1), ...side(1).reverse()], who, f, 'In and out in soft waves. No sharp points.'); pen(S, range(12).map(i => axisAt(x, y, a, L, 0, .02 + i * .077)), 'Vein down the middle', '', { on: l, w: .8 }); range(4).forEach(i => [-1, 1].forEach(s => pen(S, [axisAt(x, y, a, L, 0, .14 + i * .19), axisAt(x, y, a, L, 0, .27 + i * .19, s * W * .33)], i || s > 0 ? undefined : 'Side veins', 'One line into each bump.', { on: l, w: .65 }))); };
  oak(206, 100, 62, 184, 104, 'Oak leaf', '#e0a043'); oak(206, 100, -58, 184, 104, 'Second oak leaf', '#c97a3a');
});
add('strawberry', 'Strawberries', 'Fragaria × ananassa', THINGS, 'A rounded heart, covered in tiny seeds.', S => {
  const berry = (x, y, k, a, who) => { const T = P => turn(P, x, y, a, k);
    range(5).forEach(i => put(S, T(petal(0, -56, 180 + (i - 2) * 38, 48 - Math.abs(i - 2) * 2, 21, { a: .5, b: .85, bend: (i - 2) * 14 })), i ? undefined : `${who}: leafy collar`, GREEN, 'Five small leaves, like a star.', {}));
    const b = put(S, T(loop([[0, -58], [44, -56], [66, -20], [46, 36], [0, 78], [-46, 36], [-66, -20], [-44, -56]])), `${who}: berry`, S.gr(...T([[-14, -10]])[0], 90 * k, '#ff6b5e', '#d61f2c'), 'Wide at the top, narrow at the bottom.');
    [[-36, -14], [-12, -8], [14, -8], [38, -14], [-26, 14], [0, 18], [26, 14], [-14, 42], [14, 42], [0, 60]].forEach(([u, v], i) => put(S, T(petal(u, v - 5, 180, 10, 6, { a: .9, b: .5 })), i ? undefined : 'Seeds', '#ffe07a', 'Tiny teardrops in rows.', { on: b, solid: true })); };
  berry(150, 284, 1.12, 6, 'Big strawberry'); berry(284, 312, .8, -10, 'Small strawberry');
  put(S, ell(268, 150, 11), 'Blossom: middle', '#ffd23f', 'A small circle.'); S.ring(268, 150, { n: 5, r0: 7, L: 40, W: 40, a: .7, b: .4, fill: '#ffffff', name: 'Blossom petal', hint: 'Small, round and white.' });
  S.stem([[156, 222], [164, 150], [206, 110]], 5, { name: 'stalk', grow: 1 }); S.stem([[276, 264], [246, 200], [206, 110]], 5, { name: 'second stalk', grow: 1 }); pen(S, spline([[262, 134], [236, 114], [206, 110]]), 'Blossom stalk', 'A short curve.');
  [[-88, 104], [-34, 112], [22, 104]].forEach(([a, L], i) => S.leafAt(206, 112, a, L, 66, { ser: 7, sd: .12, sv: 3, a: .6, b: .5, say: `Leaf ${i + 1} of 3`, hint: 'Rounded, with a toothy edge.' }));
});
add('pumpkin', 'Pumpkin', 'Cucurbita pepo', THINGS, 'One oval in the middle, then more squeezing in behind it.', S => {
  S.guide(200, 270, 138, 84, 'the pumpkin');
  put(S, spline([[182, 200], [190, 168], [176, 134], [206, 126], [212, 164], [222, 200], [202, 206], [182, 200]]), 'Bent stalk', '#7f9a4a', 'Wider at the bottom, with a flat top.', { z: 40 });
  const g = S.gr(180, 230, 180, '#ffb04a', '#e8701a');
  put(S, ell(200, 272, 46, 80), 'Middle section', g, 'A tall oval.'); [[52, 46, 77], [96, 42, 68]].forEach(([d, rx, ry], i) => [-1, 1].forEach(s => put(S, ell(200 + s * d, 272, rx, ry), `${s < 0 ? 'Left' : 'Right'} section ${i + 1} of 2`, g, 'Another oval, tucked behind the last.')));
  [[180, 220, 176, 270], [122, 236, 116, 280], [276, 236, 284, 280]].forEach(([a, b, c, d], i) => pen(S, spline([[a, b], [c - 4, (b + d) / 2], [c, d]]), i ? undefined : 'Shine lines', 'A few light curves.', { z: 900, w: .75 }));
  pen(S, spline([[214, 178], [250, 150], [284, 160]]).concat(range(60).map(i => { const q = i / 59; return [284 + q * 52 + 13 * Math.sin(q * 6 * Math.PI), 173 - 13 * Math.cos(q * 6 * Math.PI) + q * 14]; })), 'Curly tendril', 'Loop the loop like a spring.');
  pen(S, spline([[188, 180], [160, 160], [134, 158]]), 'Leaf stalk', 'A short line.'); const V = [[138, 158], [150, 118], [122, 126], [104, 92], [88, 122], [52, 112], [60, 148], [30, 168], [64, 184], [70, 214], [104, 194], [132, 204], [138, 158]], l = put(S, spline(V, 6), 'Big lobed leaf', GREEN, 'Five soft points, like a hand.'); [[104, 104], [62, 122], [46, 168], [78, 202]].forEach((p, i) => pen(S, [[136, 158], p], i ? undefined : 'Veins', 'One line to each point.', { on: l, w: .8 }));
});
add('monstera-leaf', 'Monstera leaf', 'Monstera deliciosa', THINGS, 'A big heart with slices cut out, like Swiss cheese.', S => {
  S.guide(200, 230, 140, 150, 'the leaf');
  const R = spline([[200, 142], [222, 96], [278, 84], [326, 122], [344, 188], [334, 258], [300, 322], [252, 372], [200, 404]], 40), cuts = [.36, .5, .63, .76];
  const half = R.map(([x, y], i) => { const t = i / (R.length - 1); let q = 0; cuts.forEach(c => { q = Math.max(q, 1 - (Math.abs(t - c) / .026) ** 2.4); }); q = Math.max(0, q) ** .7 * .62; return [lerp(x, 206, q), lerp(y, y - 46, q)]; });
  const lf = put(S, [...half, ...flip(half).reverse()], 'Heart with slices', S.gr(200, 200, 190, '#63b071', '#2f7d4f'), 'Follow a heart, but dive in towards the middle four times on each side.');
  pen(S, [[200, 144], [200, 392]], 'Line down the middle', 'From the dip at the top to the tip.', { on: lf });
  [[152, 262, 104], [190, 322, 160], [232, 318, 222], [274, 298, 282], [310, 262, 336]].forEach(([y, x, y2], i) => [p => p, flip].forEach((f, j) => pen(S, f(spline([[200, y], [(200 + x) / 2, (y + y2) / 2 + 3], [x, y2]])), i || j ? undefined : 'Side veins', 'One into each finger of the leaf.', { on: lf, w: .8 })));
  [[226, 178, 8, 13, 50], [226, 222, 7, 13, 55], [224, 262, 6, 11, 60]].forEach(([x, y, a, b, r], i) => [0, 1].forEach(j => put(S, ell(j ? 400 - x : x, y, a, b, j ? -r : r), i || j ? undefined : 'Holes near the middle', '#fffefb', 'Small ovals between the veins.', { z: 900 })));
  S.stem([[200, 150], [196, 90], [226, 40]], 8, { name: 'stalk', hint: 'It joins at the dip in the heart.', grow: 1 });
});
add('lucky-clover', 'Lucky clover', 'Trifolium repens', THINGS, 'Four hearts with their points touching. Make a wish.', S => {
  S.guide(200, 160, 116); const g = S.gr(200, 160, 120, '#4f9d5c', '#8fd07f');
  range(4).forEach(i => { const a = 45 + i * 90, [x, y] = polar(200, 160, a, 57), h = put(S, heartAt(x, y, 56, a), `Heart ${i + 1} of 4`, g, 'Point in the middle, bumps on the outside.'), A = (r, o) => { const p = polar(200, 160, a, r); return [p[0] + Math.cos(a * DEG) * o, p[1] + Math.sin(a * DEG) * o]; };
    pen(S, [A(6, 0), A(74, 0)], 'Line down the heart', 'From the point to the dip.', { on: h, w: .8 }); pen(S, spline([A(40, -34), A(56, -19), A(50, 0), A(56, 19), A(40, 34)]), 'Pale band across it', 'A soft curve from side to side.', { on: h, w: .8 }); });
  S.stem([[200, 166], [214, 300], [176, 460]], 7); const [x, y] = S.at(.86), st = S.st;
  range(3).forEach(i => put(S, heartAt(...polar(300, 330, i * 120, 26), 23, i * 120), i ? undefined : 'A small three-leaf clover', '#7cc06c', 'Three little hearts this time.')); S.stem([[300, 332], [270, 400], [x, y]], 4, { name: 'small stem', grow: 1 });
});
add('terrarium', 'Glass jar garden', '', THINGS, 'Draw the plants first. The glass goes round them at the end.', S => {
  const cc = put(S, spline([[146, 330], [140, 272], [166, 236], [192, 272], [186, 330]]), 'Round cactus', '#79bd7c', 'A fat thumb shape.', {}); [-10, 10].forEach((d, i) => pen(S, spline([[166 + d * .3, 240], [166 + d, 280], [166 + d, 330]]), i ? undefined : 'Lines on it', 'Two curves from the top.', { on: cc, w: .8 })); put(S, flo(166, 232, 13, 5, { d: .4 }), 'Its tiny flower', '#ff8fb3', 'Five little bumps.', { z: 30 });
  put(S, [...ell(250, 300, 27, 22, 0, -90, 180), ...ell(250, 300, 27, 6, 0, 90, 180)], 'Mushroom cap', '#e5483b', 'A small dome.'); S.dots([[240, 290], [252, 284], [262, 294]], { say: 'Dots on the cap', w: 2.6 }); put(S, [[243, 304], [241, 334], [259, 334], [257, 304]], 'Mushroom stalk', '#fff3dc', 'Two short lines.');
  [[-30, 104], [4, 128], [36, 108]].forEach(([a, L], i) => S.leafAt(212, 334, a, L, 26, { bend: a * .5, a: .5, say: `Tall leaf ${i + 1} of 3`, hint: 'Reaching up between the others.' }));
  [[116, 344, 13, 9], [288, 344, 15, 10], [268, 350, 9, 7]].forEach(([x, y, a, b], i) => put(S, ell(x, y, a, b), i ? undefined : 'Three pebbles', '#c9ccd3', 'Little flat ovals.', { z: 60 }));
  const G = loop([[150, 164], [200, 160], [250, 164], [300, 208], [320, 290], [306, 380], [262, 418], [200, 424], [138, 418], [94, 380], [80, 290], [100, 208]]);
  const lay = (y1, y2) => { const at = y => { const X = G.filter(p => Math.abs(p[1] - y) < 7).map(p => p[0]); return [Math.min(...X) + 1, Math.max(...X) - 1]; }, [a, b] = at(y1), [c, d] = at(y2); return [range(25).map(i => [lerp(a, b, i / 24), y1 + 4 * Math.sin(i * .8)]), [d, y2], [c, y2]]; };
  const edge = (y1, y2) => { const s = G.filter(p => p[1] > y1 && p[1] < y2), r = s.filter(p => p[0] > 200).sort((a, b) => a[1] - b[1]), l = s.filter(p => p[0] <= 200).sort((a, b) => b[1] - a[1]); return [...lay(y1, Math.min(y2, 416))[0], ...r, ...l]; };
  [[338, 372, '#7a5a42', 'Top of the soil', 'A lumpy line across the jar.'], [372, 398, '#e3c08a', 'Layer of sand', 'Another line below.'], [398, 440, '#a7aab3', 'Layer of stones', 'One more near the bottom.']].forEach(([a, b, c, n, h], i) => pen(S, lay(a, Math.min(b, 416))[0], n, h, { z: -300 + i, mask: null }) && S.items.push({ ...S.items[S.items.length - 1], pts: [[200, a + 4], [200.1, a + 4]], mask: edge(a, b + 12), z: -400 + i, fill: c, w: .01, bg: true }));
  put(S, G, 'The glass jar', '#e6f4f8', 'A big round shape that goes behind everything.', { z: -9000, bg: true }); S.items[S.items.length - 1].bg = true;
  put(S, [[146, 146], [254, 146], [254, 166], [146, 166], [146, 146]], 'Neck of the jar', '#d3eaf1', 'A thin box on top.', { z: 70 }); put(S, [[156, 146], [162, 104], [238, 104], [244, 146]], 'Cork', '#d9a66b', 'A stopper, wider at the bottom.', { z: 65 }); S.dots([[178, 118], [198, 130], [220, 116], [230, 134], [174, 136]], { say: 'Specks in the cork', w: 1.8 });
  pen(S, spline([[106, 236], [96, 272], [96, 304]]), 'Shine on the glass', 'One long curve and one short one.', { z: 900, w: .9 }); pen(S, spline([[98, 318], [100, 328], [102, 336]]), undefined, '', { z: 900, w: .9 });
});

FLOWERS.push(...NEW);
}

;return FLOWERS; });
