/* made by build.js; change the original file instead */
PACK("stained-glass", () => {
const FLOWERS = [];
/* 500 stained glass windows: 25 subjects x 5 window shapes x 4 glass backgrounds. Uses sketch.js; load after flowers.js, before app.js.
   The picture is drawn first so it sits in front, then the window frame, then the panes behind, which stop where they meet it. */
{
const shut = P => [...P, P[0]];
const P = (...a) => shut(a.reduce((o, v, i) => (i % 2 ? o[o.length - 1].push(v) : o.push([v]), o), []));
const S = (...a) => loop(a.reduce((o, v, i) => (i % 2 ? o[o.length - 1].push(v) : o.push([v]), o), []));
const E = (x, y, rx, ry = rx, rot = 0) => ell(x, y, rx, ry, rot);
const RED = '#d6343c', ORG = '#f08a24', GOLD = '#f7c531', LEAF = '#3f9b52', LIME = '#8cc152', SEA = '#1f9a9a', SKY = '#58b4e5', BLUE = '#2f62c9', PURP = '#7d4bb8', PINK = '#e86aa6', BRN = '#96603a', WHITE = '#f4f1e8', SLATE = '#5d6b85';

/* ---------- subjects, centred on 200,250 and about 220 across; front pieces first ---------- */
const petals = (g, x, y, n, L, W, c, name, off = 0, o = {}) => range(n).forEach(i => { const a = off + i * 360 / n, [bx, by] = polar(x, y, a, o.r0 ?? 14); g(petal(bx, by, a, L, W, o), Array.isArray(c) ? c[i % c.length] : c, i ? undefined : name); });
const stalk = g => { g(S(194, 280, 206, 280, 208, 330, 204, 372, 196, 372, 198, 330), LEAF, 'Stem'); g(petal(198, 345, -62, 78, 42, { b: .8 }), LIME, 'Leaves'); g(petal(204, 345, 62, 78, 42, { b: .8 }), LIME); };
const SUBJECT = {
  Rose: ['Flowers', g => { g(E(200, 215, 17, 14), '#a8202c', 'Heart of the rose'); petals(g, 200, 215, 3, 30, 46, RED, 'Inner petals', 60, { r0: 6, b: .4 }); petals(g, 200, 215, 5, 62, 80, PINK, 'Outer petals', 0, { r0: 16, b: .35 }); stalk(g); }],
  Tulip: ['Flowers', g => { g(petal(200, 285, 0, 135, 70), RED, 'Middle petal'); g(petal(194, 285, -30, 118, 66), ORG, 'Side petals'); g(petal(206, 285, 30, 118, 66), ORG); stalk(g); }],
  Daisy: ['Flowers', g => { g(E(200, 220, 28), GOLD, 'Centre'); petals(g, 200, 220, 10, 62, 34, WHITE, 'Petals', 0, { r0: 27, b: .4 }); stalk(g); }],
  Sunflower: ['Flowers', g => { g(E(200, 225, 42), BRN, 'Seed head'); petals(g, 200, 225, 12, 62, 34, [GOLD, ORG], 'Petals', 0, { r0: 40 }); stalk(g); }],
  Lotus: ['Flowers', g => { [[0, GOLD, 130], [-34, PINK, 122], [34, PINK, 122], [-66, PURP, 112], [66, PURP, 112]].forEach(([a, c, L], i) => g(petal(200, 310, a, L, 60), c, i ? undefined : 'Petals')); g(S(80, 318, 140, 305, 200, 318, 260, 305, 320, 318, 260, 342, 200, 348, 140, 342), LEAF, 'Lily pad'); }],
  Butterfly: ['Creatures', g => { g(E(200, 255, 10, 68), SLATE, 'Body'); g(E(200, 178, 15), SLATE, 'Head'); for (const k of [-1, 1]) { const X = x => 200 + k * x; g(E(X(62), 205, 15, 19), GOLD, 'Wing spot'); g(S(X(9), 215, X(55), 148, X(122), 150, X(112), 225, X(58), 252, X(9), 252), ORG, 'Top wing'); g(S(X(9), 258, X(64), 262, X(96), 305, X(70), 350, X(28), 335, X(9), 290), PURP, 'Lower wing'); } }],
  Dragonfly: ['Creatures', g => { g(E(200, 178, 22, 20), SEA, 'Head'); g(E(200, 225, 16, 30), LEAF, 'Chest'); range(5).forEach(i => g(E(200, 268 + i * 24, 11 - i, 14), i % 2 ? SEA : BLUE, i ? undefined : 'Tail')); for (const k of [-1, 1]) { g(petal(200 + k * 12, 215, k * 72, 122, 42), SKY, 'Wings'); g(petal(200 + k * 12, 238, k * 112, 110, 38), SKY); } }],
  Fish: ['Creatures', g => { g(E(150, 236, 11), WHITE, 'Eye'); g(S(108, 250, 140, 205, 200, 194, 260, 222, 278, 250, 260, 278, 200, 306, 140, 295), ORG, 'Body'); g(P(272, 250, 325, 198, 310, 250, 325, 302), RED, 'Tail'); g(P(170, 200, 214, 158, 238, 204), GOLD, 'Top fin'); g(P(180, 300, 214, 338, 232, 298), GOLD, 'Lower fin'); [[90, 180, 11], [78, 148, 7]].forEach(([x, y, r]) => g(E(x, y, r), WHITE, 'Bubbles')); }],
  Swan: ['Creatures', g => { g(S(150, 290, 190, 245, 260, 240, 325, 225, 300, 285, 240, 312, 175, 310), WHITE, 'Body'); g(S(185, 252, 150, 215, 172, 165, 160, 145, 128, 152, 140, 130, 178, 130, 196, 165, 182, 215, 215, 250), WHITE, 'Neck and head'); g(P(132, 144, 92, 168, 136, 160), ORG, 'Beak'); g(S(200, 265, 250, 252, 305, 242, 275, 285, 225, 292), SKY, 'Wing'); g(S(80, 318, 140, 302, 200, 318, 260, 302, 320, 318, 260, 345, 200, 335, 140, 345), BLUE, 'Water'); }],
  Owl: ['Creatures', g => { for (const x of [170, 230]) { g(E(x, 200, 11), SLATE, 'Eyes'); g(E(x, 200, 29), GOLD); } g(P(188, 222, 212, 222, 200, 250), ORG, 'Beak'); g(E(200, 290, 43, 58), WHITE, 'Tummy'); for (const k of [-1, 1]) g(petal(200 + k * 58, 235, 180 - k * 8, 110, 56), BRN, 'Wings'); g(P(125, 135, 168, 168, 232, 168, 275, 135, 280, 260, 250, 345, 200, 362, 150, 345, 120, 260), '#c48a4a', 'Head and body'); }],
  Turtle: ['Creatures', g => { g(P(175, 225, 225, 225, 243, 262, 225, 300, 175, 300, 157, 262), GOLD, 'Middle of the shell'); g(E(200, 262, 72, 82), LEAF, 'Shell'); g(E(200, 155, 27, 32), LIME, 'Head'); for (const [x, y, a] of [[142, 215, -58], [258, 215, 58], [146, 312, -125], [254, 312, 125]]) g(petal(x, y, a, 70, 42, { b: .4 }), LIME, 'Flippers'); g(P(188, 340, 212, 340, 200, 372), LIME, 'Tail'); }],
  Cat: ['Creatures', g => { for (const x of [177, 223]) g(E(x, 190, 8, 13), LEAF, 'Eyes'); g(P(192, 213, 208, 213, 200, 223), PINK, 'Nose'); g(E(200, 200, 62, 54), ORG, 'Head'); g(P(142, 180, 140, 118, 190, 150), ORG, 'Ears'); g(P(258, 180, 260, 118, 210, 150), ORG); g(S(170, 245, 230, 245, 262, 310, 252, 362, 200, 370, 148, 362, 138, 310), ORG, 'Body'); g(S(250, 345, 300, 335, 310, 285, 292, 250, 318, 262, 335, 310, 305, 366, 255, 368), BRN, 'Tail'); }],
  Dove: ['Creatures', g => { g(E(130, 215, 6), SLATE, 'Eye'); g(S(150, 250, 190, 215, 185, 150, 235, 110, 232, 160, 275, 130, 255, 205, 235, 245), WHITE, 'Raised wing'); g(P(108, 222, 82, 232, 112, 236), GOLD, 'Beak'); g(S(108, 222, 135, 196, 165, 220, 210, 240, 255, 250, 250, 285, 185, 295, 130, 260), WHITE, 'Head and body'); g(P(245, 250, 330, 232, 312, 262, 336, 290, 245, 285), SKY, 'Tail'); g(petal(96, 232, 215, 68, 28), LEAF, 'Olive leaf'); }],
  Snail: ['Creatures', g => { [[20, GOLD], [42, ORG], [66, RED], [88, PURP]].forEach(([r, c], i) => g(E(222 - i * 0, 245 + i * 2, r), c, i ? undefined : 'Spiral shell')); g(S(88, 250, 118, 232, 134, 290, 190, 328, 310, 325, 340, 342, 180, 352, 108, 340), LIME, 'Body'); for (const [x, t] of [[92, 72], [122, 118]]) { g(E(t, 180, 9), WHITE, 'Eye stalks'); g(P(x, 238, t - 3, 188, t + 5, 188, x + 9, 236), LIME); } }],
  Mushroom: ['Nature', g => { for (const [x, y, r] of [[160, 188, 15], [212, 165, 19], [252, 205, 13]]) g(E(x, y, r), WHITE, 'Spots'); g(S(95, 240, 125, 165, 200, 132, 275, 165, 305, 240, 200, 252), RED, 'Cap'); g(S(168, 245, 232, 245, 248, 340, 200, 355, 152, 340), '#f1dfbc', 'Stalk'); g(P(95, 360, 118, 300, 135, 345, 155, 318, 170, 360), LEAF, 'Grass'); g(P(230, 360, 248, 318, 265, 345, 285, 300, 305, 360), LEAF); }],
  Tree: ['Nature', g => { for (const [x, y] of [[165, 190], [235, 172], [218, 232]]) g(E(x, y, 12), RED, 'Apples'); g(E(200, 165, 62), LEAF, 'Leaves'); g(E(143, 215, 52), LIME); g(E(257, 215, 52), LIME); g(P(182, 225, 218, 225, 222, 320, 248, 362, 152, 362, 178, 320), BRN, 'Trunk'); }],
  Sun: ['Sky and sea', g => { g(E(200, 250, 56), GOLD, 'Sun'); range(12).forEach(i => { const a = i * 30, L = i % 2 ? 98 : 122; g(shut([polar(200, 250, a - 11, 60), polar(200, 250, a, L), polar(200, 250, a + 11, 60)]), i % 2 ? RED : ORG, i ? undefined : 'Rays'); }); }],
  Moon: ['Sky and sea', g => { g(shut([...ell(200, 250, 105, 105, 0, 180, 180), ...ell(240, 250, 90, 105, 0, 0, -180)]), GOLD, 'Crescent moon'); for (const [x, y, r] of [[238, 200, 30], [262, 300, 22], [212, 265, 13]]) g(shut(range(10).map(i => polar(x, y, i * 36, i % 2 ? r * .45 : r))), WHITE, 'Stars'); }],
  Sailboat: ['Sky and sea', g => { g(P(204, 120, 204, 285, 300, 285), WHITE, 'Big sail'); g(P(193, 150, 193, 285, 112, 285), RED, 'Small sail'); g(P(204, 120, 240, 132, 204, 146), GOLD, 'Flag'); g(P(95, 295, 312, 295, 275, 342, 130, 342), BRN, 'Boat'); g(S(75, 345, 135, 328, 200, 345, 265, 328, 325, 345, 260, 375, 200, 362, 140, 375), BLUE, 'Waves'); }],
  Lighthouse: ['Sky and sea', g => { g(P(186, 150, 214, 150, 214, 178, 186, 178), GOLD, 'Lamp'); g(P(175, 148, 200, 112, 225, 148), RED, 'Roof'); g(P(174, 178, 226, 178, 226, 192, 174, 192), SLATE, 'Balcony'); [RED, WHITE, RED].forEach((c, i) => g(P(180 - i * 8, 192 + i * 48, 220 + i * 8, 192 + i * 48, 228 + i * 8, 240 + i * 48, 172 - i * 8, 240 + i * 48), c, i ? undefined : 'Tower')); g(S(105, 372, 135, 335, 175, 345, 230, 332, 285, 345, 300, 372), BRN, 'Rocks'); g(P(214, 155, 325, 115, 325, 200, 214, 172), '#ffe98a', 'Beam of light'); }],
  Mountains: ['Sky and sea', g => { g(E(262, 155, 34), GOLD, 'Sun'); g(P(128, 222, 160, 175, 192, 222, 176, 212, 160, 228, 146, 212), WHITE, 'Snow cap'); g(P(70, 340, 160, 175, 255, 340), SLATE, 'Near peak'); g(P(180, 340, 260, 215, 332, 340), PURP, 'Far peak'); g(S(68, 340, 200, 325, 332, 340, 300, 372, 200, 380, 100, 372), LEAF, 'Meadow'); }],
  Heart: ['Treasures', g => { const H = k => shut(range(48).map(i => { const t = i / 48 * Math.PI * 2; return [200 + k * 16 * Math.sin(t) ** 3, 240 - k * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]; })); g(H(2.6), PINK, 'Small heart'); g(H(5), RED, 'Middle heart'); g(H(7.4), PURP, 'Outer heart'); }],
  Star: ['Treasures', g => { const St = (r, q, rot) => shut(range(16).map(i => polar(200, 250, rot + i * 22.5, i % 2 ? q : r))); g(E(200, 250, 25), WHITE, 'Centre'); g(St(78, 40, 22.5), GOLD, 'Small star'); g(St(125, 62, 0), BLUE, 'Big star'); }],
  Crown: ['Treasures', g => { for (const x of [130, 200, 270]) g(E(x, 295, 13), x === 200 ? RED : BLUE, 'Jewels'); g(P(105, 275, 295, 275, 295, 318, 105, 318), ORG, 'Band'); for (const [x, y] of [[100, 165], [200, 130], [300, 165]]) g(E(x, y, 13), WHITE, 'Pearls'); g(P(105, 275, 100, 178, 155, 228, 200, 143, 245, 228, 300, 178, 295, 275), GOLD, 'Points'); g(S(100, 320, 200, 315, 300, 320, 290, 345, 200, 352, 110, 345), PURP, 'Cushion'); }],
  Candle: ['Treasures', g => { g(petal(200, 210, 0, 48, 24), WHITE, 'Inner flame'); g(petal(200, 214, 0, 92, 54), ORG, 'Flame'); g(P(172, 215, 228, 215, 228, 330, 172, 330), RED, 'Candle'); g(S(130, 332, 200, 322, 270, 332, 255, 358, 200, 366, 145, 358), GOLD, 'Holder'); g(petal(168, 318, -70, 80, 36, { b: .9 }), LEAF, 'Holly leaves'); g(petal(232, 318, 70, 80, 36, { b: .9 }), LEAF); }],
};

/* ---------- windows ---------- */
const FRAME = {
  'arched': [P(50, 470, 50, 190), shut([[50, 470], ...ell(200, 190, 150, 150, 0, -90, 180), [350, 470]])],
  'round': [null, E(200, 250, 178)],
  'square-cornered': [null, P(45, 55, 355, 55, 355, 445, 45, 445)],
  'oval': [null, E(200, 250, 165, 215)],
  'eight-sided': [null, P(115, 40, 285, 40, 365, 130, 365, 370, 285, 460, 115, 460, 35, 370, 35, 130)],
};
/* cut a pane to the inside of the window (every window shape is convex) */
const cut = (poly, F) => {
  let out = poly;
  for (let i = 1; i < F.length && out.length; i++) {
    const a = F[i - 1], b = F[i], dx = b[0] - a[0], dy = b[1] - a[1]; if (!dx && !dy) continue;
    const side = p => dx * (p[1] - a[1]) - dy * (p[0] - a[0]), inp = out; out = [];
    inp.forEach((p, j) => { const q = inp[(j + inp.length - 1) % inp.length], u = side(p), v = side(q); if ((u >= 0) !== (v >= 0)) { const t = v / (v - u); out.push([lerp(q[0], p[0], t), lerp(q[1], p[1], t)]); } if (u >= 0) out.push(p); });
  }
  return out;
};
const BACK = {
  'sunburst': ['Long straight lines fanning out from the middle.', range(12).map(i => [[200, 250], polar(200, 250, i * 30 - 15, 500), polar(200, 250, i * 30 + 15, 500)])],
  'diamond panes': ['Two sets of slanting lines that cross.', range(9).flatMap(i => range(11).map(j => { const x = i * 100 - 200 + (j % 2) * 50, y = j * 62 - 60; return [[x, y - 62], [x + 50, y], [x, y + 62], [x - 50, y]]; })).filter((_, i) => true)],
  'wavy bands': ['Long lazy waves, one under the other.', range(8).map(i => { const y = i * 68 - 30, w = x => 18 * Math.sin(x / 45 + i * .7); return [...range(25).map(k => [k * 17, y + w(k * 17)]), ...range(25).map(k => [408 - k * 17, y + 68 + 18 * Math.sin((408 - k * 17) / 45 + (i + 1) * .7)])]; })],
  'square panes': ['Upright and level lines, like tiles.', range(5).flatMap(i => range(6).map(j => [[i * 88 - 20, j * 92 - 26], [i * 88 + 68, j * 92 - 26], [i * 88 + 68, j * 92 + 66], [i * 88 - 20, j * 92 + 66]]))],
};
const TINTS = { blue: ['#2f62c9', '#58b4e5', '#8fd0ee'], green: ['#2f8f5b', '#7cc47a', '#c5e29a'], violet: ['#5a3f9e', '#8d6cc9', '#c3a8e6'], sunset: ['#e2572b', '#f6a23a', '#fbd86a'], teal: ['#14707a', '#2fa8a0', '#9adbcb'] };
const tints = Object.keys(TINTS), frames = Object.keys(FRAME), backs = Object.keys(BACK);

Object.entries(SUBJECT).forEach(([subject, [group, paint]], n) => frames.forEach((frame, i) => backs.forEach((back, j) => {
  const tint = tints[(n + i + j * 2) % tints.length], name = `${subject} in ${/^[aeio]/.test(frame) ? 'an' : 'a'} ${frame} window, ${back}`;
  FLOWERS.push({ id: `glass-${subject}-${frame}-${back}`.toLowerCase().replace(/ /g, '-'), name, latin: `${tint} glass`, group: `Stained glass: ${group.toLowerCase()}`, tip: 'Draw the picture first, then the frame, then the glass behind. Go over every line thickly, like lead.', draw(s) {
    paint((pts, fill, say) => s.add(pts, { fill, say, w: 1.9, hint: say ? 'Press firmly: these lines are the lead that holds the glass.' : undefined }));
    const F = FRAME[frame][1], c = TINTS[tint];
    s.ln(F, { w: 2.6, say: 'The window frame', hint: 'One big, steady shape round the picture.' });
    const panes = BACK[back][1].map(q => cut(q, F)).filter(q => q.length > 2 && Math.abs(q.reduce((a, p, k) => { const o = q[(k + 1) % q.length]; return a + p[0] * o[1] - o[0] * p[1]; }, 0)) > 30);
    panes.forEach((q, k) => s.add(shut(q), { fill: c[k % c.length], w: 1.7, say: k % Math.ceil(panes.length / 8) ? undefined : k ? 'More glass behind' : 'Glass behind the picture', hint: BACK[back][0] }));
    const out = F.map(([x, y]) => [200 + (x - 200) * 1.075, 250 + (y - 250) * 1.06]);
    s.ln(out, { w: 2.6, say: 'Outer edge of the frame', hint: 'Follow the first frame line, leaving an even gap.' });
    s._mask([out, F], { fill: '#6b5340', bg: true, z: -1e8 });
  } });
})));
}

;return FLOWERS; });
