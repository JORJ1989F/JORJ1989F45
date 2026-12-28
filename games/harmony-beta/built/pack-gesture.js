/* made by build.js; change the original file instead */
PACK("gesture", () => {
const FLOWERS = [];
/* Gesture drawing: 500 quick studies of movement and pose. The action line comes first.
   Uses the tools in sketch.js; same format as flowers.js. */
(() => {
/* limb angles in degrees: 0 points down, 90 to the right of the page, 180 up.
   name | lean, head tilt | left arm | right arm | left leg | right leg | off the ground */
const POSES = {
  'Standing and walking': `standing tall|0 0|-12 -6|12 6|-6 -3|6 3
hip to one side|-8 8|-35 45|14 4|-14 -10|3 1
arms crossed|2 -4|-25 80|25 -80|-8 -5|8 5
hands on hips|0 4|-50 45|50 -45|-14 -8|14 8
walking|6 0|25 45|-25 -5|28 8|-22 -48
striding|12 4|50 80|-45 -20|42 20|-32 -55
looking back|-4 -22|-15 -10|30 50|-6 -4|12 4
leaning on a wall|-18 12|-55 -20|20 40|22 18|-4 10
waving hello|3 8|-12 -6|115 170|-7 -4|7 4
tiptoe reach|-3 -10|-170 -178|20 30|-4 -2|5 2`,
  'Running and jumping': `running|18 6|70 140|-60 20|60 -5|-40 -95
sprinting|32 14|95 165|-90 -10|78 5|-45 -75
leaping forward|24 8|120 135|-110 -100|80 60|-75 -100|air
jumping for joy|0 -6|-140 -160|140 160|-35 -80|35 80|air
star jump|0 0|-125 -130|125 130|-42 -40|42 40|air
tuck jump|12 10|40 90|60 100|75 -40|90 -30|air
skipping|8 -4|-60 -10|80 140|75 -10|-10 -25|air
hurdling|34 14|100 95|-70 -30|100 92|-60 -130|air
landing|28 10|65 95|85 110|55 -20|40 -35
taking off|22 -6|-75 -50|-55 -35|45 -45|-25 -40`,
  'Sitting and bending': `sitting on a stool|2 4|15 30|35 60|80 0|95 8
sitting on the floor|-20 10|-45 -35|40 80|100 98|120 20
kneeling|4 0|15 40|30 60|45 -90|60 -85
crouching|30 8|40 85|55 100|100 -40|75 -50
bending to pick up|78 30|10 0|25 10|20 -10|35 -12
thinking pose|22 18|30 80|40 175|88 -5|75 -15
hugging knees|34 20|55 95|70 110|140 -25|125 -35
praying|8 22|50 130|60 140|75 -92|85 -90
lounging|-48 26|-70 -40|55 90|105 75|95 30
tying a shoe|52 24|30 20|50 40|110 -25|20 -100`,
  'Sport': `kicking a ball|-16 -6|-95 -70|70 95|-8 -12|92 70
throwing|-22 -8|-150 -200|95 80|-38 -25|35 -5
catching|8 -12|130 160|150 170|-18 -10|30 8
batting|10 12|-70 80|-30 110|-32 -10|30 5
golf swing|20 24|20 55|45 40|-18 -8|20 5
tennis serve|-14 -18|-95 -130|165 185|-10 -18|18 -30
boxing|12 6|60 165|100 95|-28 -5|35 0
dribbling|32 -10|-35 25|45 30|55 -15|-30 -60
diving|96 40|110 100|95 92|-80 -85|-90 -95|air
lifting weights|0 0|-120 -175|120 175|-32 -5|32 5`,
  'Dancing': `ballet arabesque|42 -14|115 110|-100 -105|0 0|-105 -108
pirouette|0 8|-100 -165|100 165|0 0|80 -40
graceful curtsy|16 20|-55 -35|55 35|15 -15|-25 -70
disco point|-10 -8|-35 40|145 150|-22 -12|18 6
flamenco|-12 16|-130 -215|60 -40|-6 -4|14 -8
bowing|62 36|-20 -10|40 -60|-5 -2|12 3
spinning with arms out|10 -10|-95 -100|100 92|-20 -15|55 -15
grand jete|6 -10|-105 -125|120 150|-92 -95|92 88|air
hip hop freeze|-55 -20|-60 -10|130 165|30 -40|110 130
cartwheel|165 0|20 -5|-15 10|150 160|-145 -155|air`
};
const rad = d => d * DEG, go = (p, a, d) => [p[0] + Math.sin(rad(a)) * d, p[1] + Math.cos(rad(a)) * d];

/* work out where every joint is, then make the figure fill the page */
function figure(P, mirror, push, jit) {
  const [lean0, tilt0, al, ar, ll, lr] = P, m = mirror ? -1 : 1, A = a => a * m + jit();
  const lean = lean0 * push * m + jit() * .5, hip = [0, 0], up = 180 - lean, chest = go(hip, up, 68), neck = go(hip, up, 100), head = go(neck, up - tilt0 * m, 30);
  const sh = s => go(neck, up + s * 122, 27), hp = s => go(hip, up + s * 95, 17);
  const limb = (from, [a, b], l1, l2) => { const mid = go(from, A(a), l1); return [from, mid, go(mid, A(b), l2)]; };
  const sL = sh(m), sR = sh(-m), hL = hp(m), hR = hp(-m);
  const J = { hip, chest, neck, head, sL, sR, hL, hR, aL: limb(sL, al, 56, 52), aR: limb(sR, ar, 56, 52), lL: limb(hL, ll, 76, 72), lR: limb(hR, lr, 76, 72) };
  const all = [[head[0] - 24, head[1] - 26], [head[0] + 24, head[1] + 26], neck, hip, ...J.aL, ...J.aR, ...J.lL, ...J.lR], bb = bbox(all);
  const k = Math.min(300 / (bb[2] - bb[0]), 370 / (bb[3] - bb[1]), 1.35), ox = 200 - (bb[0] + bb[2]) / 2 * k, oy = (P[6] ? 215 : 430 - bb[3] * k) - (P[6] ? (bb[1] + bb[3]) / 2 * k : 0);
  const T = p => [p[0] * k + ox, p[1] * k + oy];
  for (const key of Object.keys(J)) J[key] = Array.isArray(J[key][0]) ? J[key].map(T) : T(J[key]);
  J.k = k; J.floor = P[6] ? 440 : 430;
  return J;
}

/* quick, loose marks */
function draw(S, P, mirror, push, long) {
  const rnd = k => (S.r() * 2 - 1) * k, J = figure(P, mirror, push, () => rnd(6)), k = J.k, steps = [];
  const curve = (pts, bend = 0) => { const out = [];
    for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d], h = bend + rnd(3.5);
      for (let t = 0; t <= 10; t++) { const q = t / 10, s = Math.sin(q * Math.PI) * h * (i % 2 ? -1 : 1); out.push([lerp(a[0], b[0], q) + n[0] * s, lerp(a[1], b[1], q) + n[1] * s]); } }
    return out; };
  /* overshoot both ends a little, like a fast hand */
  const flick = (pts, o = 7) => { const ext = (a, b) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; return [a[0] + (a[0] - b[0]) / d * o * S.r(), a[1] + (a[1] - b[1]) / d * o * S.r()]; }; return [ext(pts[0], pts[1]), ...pts, ext(pts[pts.length - 1], pts[pts.length - 2])]; };
  const line = (pts, w) => ({ d: 'M' + pts.map(p => r1(p[0] + rnd(.6)) + ' ' + r1(p[1] + rnd(.6))).join(' L'), l: r1(len(pts)), w, dot: false });
  const loop = (c, rx, ry, a) => { const from = S.r() * 6.3, ca = Math.cos(a), sa = Math.sin(a); return range(31).map(i => { const t = from + i / 26 * 6.283, f = 1 + rnd(.04) + i * .002, u = Math.cos(t) * rx * f, v = Math.sin(t) * ry * f; return [c[0] + u * ca - v * sa, c[1] + u * sa + v * ca]; }); };
  const step = (say, hint, lines) => steps.push({ say, hint, lines });
  const low = Math.abs(J.lL[2][1] - J.lR[2][1]) < 8 ? J.lL : J.lL[2][1] > J.lR[2][1] ? J.lL : J.lR;
  const spine = [J.head, J.neck, J.chest, J.hip, low[1], low[2]];
  step('The action line', 'One sweeping line from the head to the foot that shows the whole movement.', [line(flick(spline([spine[0], spine[2], spine[3], spine[4], spine[5]], 14), 14), .8)]);
  const lean = Math.atan2(J.neck[0] - J.hip[0], J.hip[1] - J.neck[1]);
  step('The head', 'A quick egg shape, tipped the way the head tips.', [line(loop(J.head, 19 * k, 24 * k, Math.atan2(J.head[0] - J.neck[0], J.neck[1] - J.head[1])), .7)]);
  step('Shoulders and hips', 'Two short strokes. Their slant shows the twist and balance.', [line(flick(curve([J.sL, J.sR], 4), 9), .75), line(flick(curve([J.hL, J.hR], 3), 9), .75)]);
  if (long) step('Ribcage and pelvis', 'Two loose ovals. Do not tidy them up.', [line(loop([lerp(J.chest[0], J.neck[0], .25), lerp(J.chest[1], J.neck[1], .25)], 25 * k, 34 * k, lean), .45), line(loop(J.hip, 21 * k, 17 * k, lean), .45)]);
  step('The legs', 'Long quick strokes through the knees to the feet.', [J.lL, J.lR].map(l => line(flick(curve(l, 5 * k)), .85)));
  step('The arms', 'Flow from the shoulder through the elbow to the hand.', [J.aL, J.aR].map(l => line(flick(curve(l, 4 * k)), .75)));
  const ends = [];
  for (const l of [J.aL, J.aR]) { const [, b, c] = l, a = Math.atan2(c[0] - b[0], c[1] - b[1]) / DEG; ends.push(line([go(c, a - 35, 11 * k), c, go(c, a, 13 * k), c, go(c, a + 35, 10 * k)], .5)); }
  for (const l of [J.lL, J.lR]) { const c = l[2], dir = mirror ? -1 : 1; ends.push(line([c, [c[0] + dir * 22 * k, c[1] + rnd(5)]], .65)); }
  step('Hands and feet', 'Just a tick for each. No fingers yet.', ends);
  if (long) {
    const side = ([a, b, c], w) => { const off = p => [p[0] + w * k, p[1] + w * k * .25]; return [line(curve([off(a), off(b)], 6 * k), .4), line(curve([off(b), off(c)], 3 * k), .4)]; };
    step('A second pass', 'With the time left, add weight to the limbs with one more line each.', [J.lL, J.lR].flatMap(l => side(l, 9)).concat([J.aL, J.aR].flatMap(l => side(l, 6)), [line(curve([J.sL, J.hL], 8 * k), .4), line(curve([J.sR, J.hR], -8 * k), .4)]));
  }
  const g = Math.min(462, Math.max(J.lL[2][1], J.lR[2][1], P[6] ? 440 : 0) + 6);
  if (P[0] !== null) step(P[6] ? 'The ground below' : 'The ground', P[6] ? 'A shadow line underneath shows the figure is in the air.' : 'One stroke to stand on.', [line(flick([[P[6] ? 140 : 70, g], [200, g + rnd(2)], [P[6] ? 260 : 330, g]]), .45)]);
  return { steps, fills: [], grads: [] };
}

const VIEWS = [['facing one way', false, 1], ['the other way', true, 1], ['pushed further', false, 1.35], ['pushed, mirrored', true, 1.35], ['held back', false, .65]];
const OUT = [];
for (const [kind, text] of Object.entries(POSES)) for (const row of text.split('\n')) {
  const [name, a, b, c, d, e, air] = row.split('|'), n = s => s.split(' ').map(Number), [lean, tilt] = n(a);
  const pose = [lean, tilt, n(b), n(c), n(d), n(e), air === 'air'];
  for (const [view, mirror, push] of VIEWS) for (const long of [false, true]) {
    const f = { id: ('gesture-' + name + '-' + view + (long ? '-60' : '-30')).replace(/[ ,]+/g, '-'), name: `${name[0].toUpperCase() + name.slice(1)}, ${view}, ${long ? 60 : 30} seconds`, latin: '', group: 'Gesture: ' + kind.toLowerCase(), tip: 'Give yourself 30-60 seconds and draw the action line first.' };
    f.draw = S => { S.finish = () => draw(S, pose, mirror, push, long); };
    OUT.push(f);
  }
}
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...OUT);
globalThis.GESTURE = OUT;
})();

;return FLOWERS; });
