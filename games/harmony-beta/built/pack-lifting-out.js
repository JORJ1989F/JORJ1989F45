/* made by build.js; change the original file instead */
PACK("lifting-out", () => {
const FLOWERS = [];
/* Lifting out: 500 pencil studies that shade everything, then lift the highlights back out.
   Uses the tools in sketch.js; same format as flowers.js. */
(() => {
const close = p => [...p, p[0]];
const M = (pts, x, y, s = 1, a = 0) => { const c = Math.cos(a * DEG), n = Math.sin(a * DEG); return pts.map(([u, v]) => [x + (u * c - v * n) * s, y + (u * n + v * c) * s]); };
const blob = pts => close(spline([...pts, pts[0]], 8)), poly = pts => close(pts);
const el = (x, y, rx, ry = rx, a = 0) => M(ell(0, 0, rx, ry), x, y, 1, a);
/* how dark a spot is, 0 (paper) to 1 (black). L points towards the light. */
const unit = v => { const l = Math.hypot(...v); return v.map(a => a / l); };
const tone = (n, L) => { const d = n[0] * L[0] + n[1] * L[1] + n[2] * L[2]; return Math.max(0, Math.min(1, .92 - .98 * Math.max(0, d))); };
/* parts: [points, shade(x, y, L)] */
const kind = (k, f) => Object.assign(f, { kind: k });
const ball = (x, y, rx, ry = rx, a = 0) => [el(x, y, rx, ry, a), kind('ball', (px, py, L) => { const c = Math.cos(a * DEG), s = Math.sin(a * DEG), dx = px - x, dy = py - y, u = (dx * c + dy * s) / rx, v = (dy * c - dx * s) / ry, z = Math.sqrt(Math.max(0, 1 - u * u - v * v)); return tone([u * c - v * s, u * s + v * c, z], L); })];
const round = (pts, x, y, rx, ry = rx) => [pts, kind('ball', (px, py, L) => { let u = (px - x) / rx, v = (py - y) / ry, r = Math.hypot(u, v); if (r > .98) { u *= .98 / r; v *= .98 / r; r = .98; } return tone([u, v, Math.sqrt(1 - r * r)], L); })];
/* an upright rounded thing: cylinder, cone, bottle */
const tubey = (pts, x, w, tip = 0) => [pts, (px, py, L) => { const u = Math.max(-.98, Math.min(.98, (px - x) / (typeof w === 'function' ? w(py) : w))); return tone(unit([u, -tip, Math.sqrt(1 - u * u)]), L); }];
const flat = (pts, n) => [pts, kind('flat', (px, py, L) => tone(unit(n), L))];
const even = (pts, t) => [pts, kind('flat', () => t)];
const rc = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const cyl = (x, y0, y1, r, k = .26) => [tubey(poly([...ell(x, y0, r, r * k).filter(p => p[1] <= y0), ...ell(x, y1, r, r * k).filter(p => p[1] >= y1).sort((a, b) => b[0] - a[0])].sort((a, b) => Math.atan2(a[1] - (y0 + y1) / 2, a[0] - x) - Math.atan2(b[1] - (y0 + y1) / 2, b[0] - x))), x, r), flat(el(x, y0, r, r * k), [0, -.8, .6])];
const P = (...p) => poly(p), B = (...p) => blob(p);
const handle = (x, y, rx, ry, t = .5) => even(poly([...range(13).map(i => polar(x, y, i * 15, 1).map((v, j) => j ? y + (v - y) * ry : x + (v - x) * rx)), ...range(13).map(i => polar(x, y, 180 - i * 15, 1).map((v, j) => j ? y + (v - y) * ry * .62 : x + (v - x) * rx * .62))]), t);

/* name, parts(), ground line: [centre x, ground y, half width of the shadow] */
const SUBJECTS = {
  'Basic solids': [
    ['sphere', () => [ball(200, 260, 110)], [200, 370, 100]],
    ['egg', () => [ball(200, 255, 88, 118)], [200, 372, 80]],
    ['cube', () => [flat(P([100, 200], [230, 215], [230, 370], [100, 350]), [-.45, 0, .9]), flat(P([230, 215], [310, 165], [310, 310], [230, 370]), [.9, 0, .45]), flat(P([100, 200], [185, 155], [310, 165], [230, 215]), [0, -.9, .45])], [215, 368, 110]],
    ['tall box', () => [flat(P([130, 130], [225, 142], [225, 385], [130, 368]), [-.45, 0, .9]), flat(P([225, 142], [290, 108], [290, 345], [225, 385]), [.9, 0, .45]), flat(P([130, 130], [198, 98], [290, 108], [225, 142]), [0, -.9, .45])], [215, 383, 90]],
    ['cylinder', () => cyl(200, 160, 365, 85), [200, 385, 95]],
    ['cone', () => [tubey(P([200, 90], [300, 355], [276, 372], [240, 382], [200, 385], [160, 382], [124, 372], [100, 355]), 200, y => Math.max(6, (y - 90) * .38), .35)], [200, 384, 110]],
    ['pyramid', () => [flat(P([190, 100], [90, 340], [225, 385]), [-.7, -.3, .65]), flat(P([190, 100], [225, 385], [325, 320]), [.8, -.3, .5])], [215, 376, 115]],
    ['prism', () => [flat(P([90, 360], [155, 215], [215, 375]), [-.3, 0, .95]), flat(P([155, 215], [260, 180], [325, 335], [215, 375]), [.75, -.55, .35])], [210, 372, 125]],
    ['ring', () => [round(el(200, 270, 135, 85), 200, 270, 135, 85), even(el(200, 258, 55, 28), .72)], [200, 356, 125]],
    ['capsule', () => [tubey(B([135, 170], [155, 125], [200, 112], [245, 125], [265, 170], [265, 320], [245, 365], [200, 380], [155, 365], [135, 320]), 200, 68)], [200, 382, 80]]],
  'Fruit and vegetables': [
    ['apple', () => [round(B([200, 175], [255, 160], [305, 205], [305, 285], [260, 360], [200, 345], [140, 360], [95, 285], [95, 205], [145, 160]), 200, 260, 112, 108), even(B([195, 175], [200, 120], [225, 100], [215, 130], [208, 175]), .7)], [200, 362, 90]],
    ['pear', () => [round(B([200, 115], [232, 145], [240, 215], [295, 285], [285, 350], [200, 382], [115, 350], [105, 285], [160, 215], [168, 145]), 200, 280, 98, 175), even(P([195, 116], [205, 70], [215, 72], [208, 116]), .75)], [200, 383, 90]],
    ['lemon', () => [ball(200, 290, 130, 80, -10), ball(326, 268, 16, 12, -10)], [200, 372, 115]],
    ['pumpkin', () => [ball(115, 285, 65, 85), ball(285, 285, 65, 85), ball(158, 288, 65, 98), ball(242, 288, 65, 98), ball(200, 290, 60, 102), even(P([188, 195], [184, 140], [214, 130], [212, 195]), .6)], [200, 388, 140]],
    ['carrot', () => [tubey(B([135, 165], [200, 148], [265, 165], [225, 300], [200, 395], [175, 300]), 200, y => Math.max(8, (400 - y) * .28)), even(B([188, 152], [130, 80], [150, 70], [195, 130], [190, 55], [215, 55], [208, 130], [255, 68], [275, 85], [215, 152]), .55)], [215, 397, 60]],
    ['mushroom', () => [tubey(B([165, 250], [235, 250], [250, 375], [200, 390], [150, 375]), 200, 48), round(B([75, 250], [105, 165], [200, 125], [295, 165], [325, 250], [200, 272]), 200, 245, 130, 120)], [200, 390, 85]],
    ['onion', () => [round(B([200, 140], [225, 200], [305, 260], [290, 350], [200, 380], [110, 350], [95, 260], [175, 200]), 200, 290, 108, 150), even(P([190, 165], [180, 95], [200, 125], [215, 90], [212, 165]), .6)], [200, 381, 100]],
    ['bell pepper', () => [ball(145, 280, 68, 100), ball(255, 280, 68, 100), ball(200, 285, 62, 102), even(B([185, 188], [178, 130], [205, 118], [218, 135], [204, 145], [215, 188]), .65)], [200, 384, 110]],
    ['banana', () => [round(B([80, 185], [112, 190], [140, 265], [220, 300], [310, 265], [342, 275], [295, 350], [195, 372], [105, 320]), 200, 285, 160, 95), even(P([80, 185], [72, 160], [98, 155], [112, 190]), .7)], [200, 374, 110]],
    ['cherries', () => [ball(135, 320, 58), ball(265, 330, 58), even(P([130, 264], [210, 110], [220, 115], [140, 266]), .65), even(P([258, 273], [212, 112], [222, 108], [268, 273]), .65), round(B([216, 112], [255, 80], [315, 85], [280, 125]), 265, 100, 55, 28)], [200, 390, 130]]],
  'Kitchen things': [
    ['mug', () => [handle(285, 265, 62, 70), ...cyl(185, 175, 370, 95)], [200, 388, 110]],
    ['bottle', () => [tubey(B([172, 100], [228, 100], [228, 160], [268, 215], [268, 380], [200, 392], [132, 380], [132, 215], [172, 160]), 200, y => y < 165 ? 30 : y < 215 ? 30 + (y - 165) * .76 : 70), ...cyl(200, 78, 102, 32)], [200, 392, 80]],
    ['vase', () => [tubey(B([160, 110], [240, 110], [222, 170], [290, 265], [265, 370], [200, 388], [135, 370], [110, 265], [178, 170]), 200, y => y < 175 ? 34 : 94), flat(el(200, 112, 41, 12), [0, -.5, .85])], [200, 388, 85]],
    ['bowl', () => [round(B([75, 250], [200, 275], [325, 250], [300, 335], [235, 375], [165, 375], [100, 335]), 200, 255, 132, 135), flat(el(200, 250, 126, 34), [.45, .5, .75])], [200, 380, 110]],
    ['teapot', () => [tubey(B([105, 250], [60, 185], [40, 170], [72, 160], [105, 200], [140, 235]), 90, 55), handle(300, 280, 55, 62), ball(200, 290, 108, 88), ...cyl(200, 192, 210, 48), ball(200, 176, 17)], [205, 380, 125]],
    ['jar', () => [tubey(B([135, 165], [265, 165], [282, 200], [282, 365], [200, 385], [118, 365], [118, 200]), 200, 84), ...cyl(200, 125, 168, 70)], [200, 386, 95]],
    ['drinking glass', () => [tubey(P([125, 130], [275, 130], [252, 372], [200, 385], [148, 372]), 200, y => 76 - (y - 130) * .09), flat(el(200, 130, 75, 18), [.4, .4, .8])], [200, 385, 70]],
    ['cooking pot', () => [even(rc(62, 220, 105, 244), .6), even(rc(295, 220, 338, 244), .6), ...cyl(200, 205, 355, 102), ball(200, 196, 26, 18)], [200, 378, 125]],
    ['goblet', () => [tubey(B([118, 110], [282, 110], [262, 215], [212, 250], [188, 250], [138, 215]), 200, 84), tubey(rc(189, 248, 211, 350), 200, 12), ball(200, 362, 68, 22)], [200, 386, 75]],
    ['rolling pin', () => [ball(64, 300, 30, 18), ball(336, 300, 30, 18), [rc(92, 260, 308, 342), (x, y, L) => tone(unit([0, (y - 301) / 42, Math.sqrt(Math.max(.02, 1 - ((y - 301) / 42) ** 2))]), L)]], [200, 362, 140]]],
  'Nature': [
    ['rock', () => [flat(P([80, 340], [120, 230], [185, 280], [170, 385]), [-.8, -.1, .55]), flat(P([120, 230], [225, 185], [265, 250], [185, 280]), [-.1, -.85, .5]), flat(P([185, 280], [265, 250], [285, 380], [170, 385]), [.15, .1, .98]), flat(P([225, 185], [330, 285], [265, 250]), [.7, -.6, .35]), flat(P([265, 250], [330, 285], [345, 360], [285, 380]), [.9, 0, .4])], [210, 384, 140]],
    ['round tree', () => [tubey(P([180, 270], [220, 270], [232, 388], [168, 388]), 200, 30), ball(135, 235, 68), ball(268, 232, 66), ball(200, 160, 88), ball(205, 245, 70)], [200, 390, 100]],
    ['pine tree', () => [tubey(rc(184, 340, 216, 388), 200, 18), tubey(P([200, 190], [315, 345], [85, 345]), 200, y => Math.max(8, (y - 190) * .75), .35), tubey(P([200, 130], [290, 270], [110, 270]), 200, y => Math.max(8, (y - 130) * .66), .35), tubey(P([200, 70], [265, 195], [135, 195]), 200, y => Math.max(8, (y - 70) * .52), .35)], [200, 390, 110]],
    ['mountain', () => [flat(P([40, 380], [175, 110], [205, 215], [190, 380]), [-.65, -.3, .7]), flat(P([175, 110], [300, 290], [360, 380], [190, 380], [205, 215]), [.8, -.25, .5]), flat(P([240, 380], [305, 230], [325, 380]), [-.65, -.3, .7]), flat(P([305, 230], [385, 380], [325, 380]), [.8, -.25, .5])], [210, 382, 180]],
    ['shell', () => range(7).map(i => flat(P([200, 370], polar(200, 370, -78 + i * 22.3, 205 - Math.abs(3 - i) * 12), polar(200, 370, -67 + i * 22.3, 225 - Math.abs(3 - i) * 12), polar(200, 370, -56 + i * 22.3, 205 - Math.abs(3 - i) * 12)), [(i - 3) * .28 + (i % 2 ? .2 : -.2), -.2, .8])), [200, 378, 130]],
    ['cactus', () => [tubey(B([120, 190], [145, 180], [152, 250], [185, 258], [185, 288], [122, 278]), 138, 30), tubey(B([280, 150], [255, 140], [248, 215], [215, 222], [215, 252], [278, 242]), 265, 30), tubey(B([165, 130], [200, 95], [235, 130], [235, 320], [165, 320]), 200, 37), tubey(P([140, 315], [260, 315], [240, 390], [160, 390]), 200, 62)], [200, 390, 80]],
    ['cloud', () => [ball(115, 245, 62), ball(285, 248, 60), ball(170, 200, 72), ball(248, 205, 68), ball(202, 258, 74)], [200, 385, 120]],
    ['acorn', () => [round(B([130, 225], [270, 225], [260, 310], [200, 385], [140, 310]), 200, 260, 80, 135), round(B([108, 228], [130, 165], [200, 140], [270, 165], [292, 228], [200, 245]), 200, 228, 100, 92), even(P([190, 143], [188, 100], [208, 96], [208, 143]), .65)], [200, 388, 60]],
    ['potted plant', () => [...[-58, -28, 0, 30, 60].map((a, i) => round(M(blob([[0, 0], [-30, -65], [0, -150], [30, -65]]), 200, 285, 1, a), ...polar(200, 285, a, 75), 70, 75)), tubey(P([135, 280], [265, 280], [242, 388], [158, 388]), 200, 66), tubey(rc(125, 265, 275, 295), 200, 76)], [200, 390, 90]],
    ['moon', () => [ball(200, 230, 130), ...[[150, 185, 26], [245, 260, 34], [170, 290, 16], [250, 165, 14]].map(([x, y, r]) => even(el(x, y, r), .6))], [200, 390, 110]]],
  'Household things': [
    ['book', () => [flat(P([75, 285], [200, 240], [335, 280], [210, 335]), [-.1, -.9, .45]), flat(P([75, 285], [210, 335], [210, 385], [75, 330]), [-.4, 0, .9]), flat(P([210, 335], [335, 280], [335, 325], [210, 385]), [.85, 0, .5])], [215, 372, 130]],
    ['ball of yarn', () => [ball(195, 270, 108), even(B([285, 320], [330, 360], [372, 350], [368, 364], [328, 374], [276, 336]), .5)], [200, 379, 100]],
    ['candle', () => [round(B([200, 80], [222, 130], [200, 162], [178, 130]), 200, 130, 40, 60), even(rc(197, 160, 203, 190), .8), ...cyl(200, 188, 345, 45), ...cyl(200, 345, 368, 92)], [200, 388, 105]],
    ['lamp', () => [tubey(rc(188, 225, 212, 350), 200, 13), tubey(P([145, 100], [255, 100], [305, 235], [95, 235]), 200, y => 55 + (y - 100) * .37), ball(200, 362, 72, 24)], [200, 386, 90]],
    ['gift box', () => [flat(P([95, 215], [235, 230], [235, 385], [95, 362]), [-.45, 0, .9]), flat(P([235, 230], [320, 190], [320, 335], [235, 385]), [.9, 0, .45]), flat(P([95, 215], [185, 178], [320, 190], [235, 230]), [0, -.9, .45]), even(P([150, 221], [176, 224], [176, 375], [150, 371]), .7), ball(172, 180, 34, 22, 25), ball(232, 182, 34, 22, -25)], [220, 382, 125]],
    ['bucket', () => [handle(200, 190, 108, 95), ...[tubey(P([95, 190], [305, 190], [272, 372], [200, 386], [128, 372]), 200, y => 108 - (y - 190) * .18)], flat(el(200, 190, 105, 28), [.45, .45, .77])], [200, 386, 95]],
    ['hat', () => [ball(200, 300, 160, 48), tubey(B([130, 190], [145, 140], [200, 128], [255, 140], [270, 190], [275, 295], [200, 312], [125, 295]), 200, 76), even(B([127, 260], [200, 275], [273, 260], [274, 288], [200, 306], [126, 288]), .72)], [200, 362, 150]],
    ['boot', () => [round(B([135, 95], [230, 95], [228, 250], [320, 300], [338, 355], [135, 355], [125, 240]), 215, 250, 125, 170), flat(rc(130, 355, 340, 385), [.3, .5, .8])], [235, 387, 120]],
    ['envelope', () => [flat(rc(70, 210, 330, 370), [-.2, -.1, .95]), flat(P([70, 210], [330, 210], [200, 300]), [.2, .55, .8])], [200, 374, 140]],
    ['umbrella', () => [tubey(rc(194, 215, 206, 355), 200, 7), handle(177, 355, 29, 30), round(B([55, 230], [95, 145], [200, 95], [305, 145], [345, 230], [295, 215], [248, 232], [200, 215], [152, 232], [105, 215]), 200, 235, 148, 145)], [200, 392, 90]]]
};
/* where the light comes from, and the angle of the first strokes */
const LIGHT = [['upper left', [-.6, -.55, .58]], ['upper right', [.6, -.55, .58]], ['left', [-.85, -.1, .52]], ['right', [.85, -.1, .52]], ['top', [0, -.8, .6]]];
const HANDS = [['small lifts', .8], ['broad lifts', 1.3]];

/* draw the outlines, then the layers of strokes */
function draw(S, subject, ground, light, hand) {
  const rnd = k => (S.r() * 2 - 1) * k, [lname, L] = light, [, a0] = hand, angle = 45, [gx, gy, gw] = ground;
  const parts = subject(), lines = [], steps = [];
  const hidden = (p, i) => parts.some((q, j) => j > i && inside(q[0], p[0], p[1]));
  const line = (pts, w) => ({ d: 'M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join(' L'), l: r1(len(pts)), w, dot: false });
  const visible = (pts, i) => { const out = []; let run = []; for (const p of pts) { if (hidden(p, i)) { if (run.length > 1) out.push(run); run = []; } else run.push(p); } if (run.length > 1) out.push(run); return out; };
  const dense = pts => pts.flatMap((p, k) => { const q = pts[(k + 1) % pts.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 3)); return range(n).map(j => [lerp(p[0], q[0], j / n), lerp(p[1], q[1], j / n)]); });
  const outline = parts.flatMap(([pts], i) => visible(dense(close(pts)).concat([pts[0]]), i).map(r => line(r, 1)));
  steps.push({ say: 'The outline', hint: 'Press lightly, so the shading can sit inside it.', lines: outline });
  steps.push({ say: 'The ground', hint: 'One line for the thing to stand on.', lines: [line([[Math.max(15, gx - gw - 30), gy], [Math.min(385, gx + gw + 30), gy]].flatMap(([x, y], k, a) => k ? [[(x + a[0][0]) / 2, y + rnd(2)], [x, y]] : [[x, y]]), .6)] });
  /* parallel strokes at angle a, kept where want(x, y) is true */
  const hatch = (poly, a, gap, want, start = gap * .6) => {
    const c = Math.cos(a * DEG), s = Math.sin(a * DEG), turn = poly.map(([x, y]) => [x * c + y * s, y * c - x * s]), ys = turn.map(p => p[1]), out = [];
    for (let v = Math.min(...ys) + start; v < Math.max(...ys); v += gap) {
      const xs = []; turn.forEach((p, k) => { const q = turn[(k + 1) % turn.length]; if ((p[1] > v) !== (q[1] > v)) xs.push(p[0] + (v - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); });
      xs.sort((m, n) => m - n);
      for (let k = 0; k + 1 < xs.length; k += 2) { let run = []; const flush = () => { if (run.length > 2) { const A = run[0], Z = run[run.length - 1]; out.push([[A[0] + rnd(.8), A[1] + rnd(.8)], [(A[0] + Z[0]) / 2 + rnd(1.2), (A[1] + Z[1]) / 2 + rnd(1.2)], [Z[0] + rnd(.8), Z[1] + rnd(.8)]]); } run = []; };
        for (let u = xs[k] + 1.5; u <= xs[k + 1] - 1.5; u += 2.5) { const p = [u * c - v * s, u * s + v * c]; if (want(p)) run.push(p); else flush(); } flush(); }
    }
    return out;
  };
  /* where the eraser lifts: one shine on every part big enough to hold it */
  const shines = parts.map(([pts, shade], i) => {
    const b = bbox(pts), cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, hw = (b[2] - b[0]) / 2, hh = (b[3] - b[1]) / 2;
    if (hw < 16 || hh < 12) return null;
    let best = null; for (let gx2 = -2; gx2 <= 2; gx2++) for (let gy2 = -2; gy2 <= 2; gy2++) { const p = [cx + gx2 * hw * .24, cy + gy2 * hh * .24]; if (inside(pts, p[0], p[1]) && !hidden(p, i)) { const v = shade(p[0], p[1], L) - (gx2 * L[0] + gy2 * L[1]) * .04; if (!best || v < best.v) best = { p, v }; } }
    if (!best) return null;
    const rx = hw * .3 * a0, ry = hh * .24 * a0, ring = el(best.p[0], best.p[1], rx, ry);
    return { i, p: best.p, rx, ry, ring: ring.map(p => inside(pts, p[0], p[1]) && !hidden(p, i) ? p : [lerp(p[0], best.p[0], .6), lerp(p[1], best.p[1], .6)]) };
  }).filter(Boolean);
  const cover = (say, hint, turn, gap, limit) => { const got = parts.flatMap(([pts, shade], i) => hatch(pts, -angle + turn, gap, p => shade(p[0], p[1], L) >= limit && !hidden(p, i)).map(r => line(r, .45))); if (got.length) steps.push({ say, hint, guide: true, lines: got }); };
  cover('Shade it all', 'Cover the whole shape with an even coat, highlights too.', 0, 6, -1);
  cover('Deepen the shadow', 'Add more graphite on the side away from the light.', 10, 5, .45);
  /* the kneaded eraser, squeezed to a point */
  const gum = blob([[48, 462], [70, 440], [96, 436], [116, 448], [124, 468], [100, 478], [66, 476]]);
  steps.push({ say: 'Your kneaded eraser', hint: 'Knead it soft and pinch it to the shape you need.', lines: [line(gum, .7), line([[72, 462], [86, 456], [102, 460]], .5)] });
  if (shines.length) steps.push({ say: 'Press and lift', hint: 'Press the eraser onto the shaded paper and lift straight up. Do not rub. Finish to see the highlights.', guide: true, lines: shines.map(h => line(h.ring, .8)) });
  /* the smudged tone itself: paper under each part, then graphite that fades towards the light */
  const grads = [], fills = [], soft = v => `rgba(52,52,60,${(Math.max(0, Math.min(1, v * .55 + .34))).toFixed(2)})`;
  const grad = (x, y, r, c) => { grads.push({ x: r1(x), y: r1(y), r: r1(r), c }); return '@' + (grads.length - 1); };
  const path = pts => 'M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join(' L') + ' Z';
  const sx = gx - Math.sign(L[0]) * gw * .55;
  fills.push({ d: path(el(sx, gy + 9, gw * .95, 14)), c: grad(sx, gy + 9, gw * .95, ['rgba(52,52,60,0.6)', 'rgba(52,52,60,0.45)', 'rgba(52,52,60,0.2)', 'rgba(52,52,60,0)']) });
  for (const [pts, shade] of parts) {
    const b = bbox(pts), cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, hw = (b[2] - b[0]) / 2, hh = (b[3] - b[1]) / 2, d = path(pts);
    fills.push({ d, c: '#ffffff' });
    if (shade.kind === 'flat') { fills.push({ d, c: soft(shade(cx, cy, L) * .8 - L[1] * .04) }); continue; }
    let x, y, r, dx, dy;
    if (shade.kind === 'ball') { x = cx + L[0] * hw * .5; y = cy + L[1] * hh * .5; r = Math.max(hw, hh) * 1.75; const n = Math.hypot(L[0], L[1]) || 1; dx = -L[0] / n; dy = -L[1] / n; }
    else if (Math.abs(L[0]) > .1) { x = cx + Math.sign(L[0]) * hw * 3; y = cy; r = hw * 4; dx = -Math.sign(L[0]); dy = 0; }
    else { x = cx; y = cy; r = hw * 1.05; dx = 1; dy = 0; }
    fills.push({ d, c: grad(x, y, r, range(17).map(k => soft(shade(x + dx * r * k / 16, y + dy * r * k / 16, L) * .85))) });
  }
  /* lifted highlights: paper showing through again, soft at the edge */
  const white = v => `rgba(255,255,255,${v})`;
  for (const h of shines) fills.push({ d: path(h.ring), c: grad(h.p[0], h.p[1], Math.max(h.rx, h.ry), [white(.96), white(.85), white(.5), white(0)]) });
  return { steps, fills, grads };
}

const OUT = [];
for (const [kind, list] of Object.entries(SUBJECTS)) for (const [name, subject, ground] of list) for (const light of LIGHT) for (const hand of HANDS) {
  const f = { id: ('lift-' + name + '-' + light[0] + '-' + hand[0]).replace(/ /g, '-'), name: `${name[0].toUpperCase() + name.slice(1)}, light from the ${light[0]}, ${hand[0]}`, latin: '', group: 'Lifting out: ' + kind.toLowerCase(), tip: 'Press a kneaded eraser onto shaded paper and lift.' };
  f.draw = S => { S.finish = () => draw(S, subject, ground, light, hand); };
  OUT.push(f);
}
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...OUT);
globalThis.LIFT = OUT;
})();

;return FLOWERS; });
