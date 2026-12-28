/* made by build.js; change the original file instead */
PACK("two-line-drawings", () => {
const FLOWERS = [];
/* 500 two-line drawings, 100 in each of five groups. Uses the tools in sketch.js.
   Load it after flowers.js and simple.js, and before app.js.
   Every drawing is exactly two pencil strokes. One drawing per row:
     Name | tip | first line | second line      (a 21 at the end means the second one listed is drawn first, but sits behind)
   One line is:  what to draw : colour : pieces joined with > into one unbroken stroke
   Shapes sit on a 100 x 100 grid. The first line listed sits in front. No colour means a plain pen line on top,
   "-" a plain line tucked behind, "+" a coloured shape on top, "!" a see-through one. "~" mirrors the stroke to finish the other half.
   "*" marks the pieces to colour in, when only part of the stroke is coloured. "^" marks a line that doubles back over itself. */
{
const INK = { r: '#ee5a52', o: '#ff9a3c', y: '#ffd23f', g: '#93c47d', d: '#4f9d62', b: '#6fa8ec', l: '#bfe0f7', v: '#b08be6', p: '#ffa6c6', m: '#e0508f', n: '#a8744a', k: '#4b4146', w: '#ffffff', c: '#fff0c9', s: '#efc79a', e: '#c3c9d1', t: '#6cc7b8', a: '#ffc08a' };
const pairs = a => range(a.length >> 1).map(i => [a[2 * i], a[2 * i + 1]]);
const half = (x, y, rx, ry, from) => { const P = ell(x, y, rx, ry, 0, from, 180); return [...P, P[0]]; };
const SHAPE = {
  C: ([x, y, r, ry = r, a = 0]) => ell(x, y, r, ry, a), A: ([x, y, rx, ry, f, w]) => ell(x, y, rx, ry, 0, f, w),
  O: ([x, y, rx, ry]) => half(x, y, rx, ry, -90), I: ([x, y, rx, ry]) => half(x, y, rx, ry, 90),
  Y: ([x, y, w]) => ell(x, y, w, w * .7, 0, 100, 160),
  L: a => pairs(a), P: a => [...pairs(a), [a[0], a[1]]], S: a => spline(pairs(a)), B: a => loop(pairs(a)),
  R: ([x, y, w, h]) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]],
  X: ([x, y, w, h, r]) => { const q = (cx, cy, f) => ell(cx, cy, r, r, 0, f, 90), P = [...q(x + w - r, y + r, 0), ...q(x + w - r, y + h - r, 90), ...q(x + r, y + h - r, 180), ...q(x + r, y + r, 270)]; return [...P, P[0]]; },
  T: ([x, y, a, L, W, b = 0]) => petal(x, y, a, L, W, { a: .55, b: .75, bend: b }), U: ([x, y, a, L, W, b = 0]) => petal(x, y, a, L, W, { a: .5, b: .42, bend: b }), Q: ([x, y, a, L, W]) => petal(x, y, a, L, W, { a: 1, b: .5 }),
  F: ([x, y, r, n, d = .5, rot = 0]) => flo(x, y, r, n, { d, rot }), Z: ([x, y, r1, r2, n, rot = 0]) => fringe(x, y, r1, r2, n, { j: 0, flat: .01, rot }), K: ([x, y, r, n, h, rot = 0]) => scallop(x, y, r, n, h, { rot }),
  H: ([x, y, r, a = 0]) => { const c = Math.cos(a * DEG) * r, s = Math.sin(a * DEG) * r; return range(61).map(i => { const t = i * 6 * DEG, u = Math.sin(t) ** 3, v = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16; return [x + u * c - v * s, y + u * s + v * c]; }); },
  W: ([x, y, r, n, a = 0]) => range(90).map(i => polar(x, y, a + i / 89 * 360 * n, r * (.04 + .96 * i / 89))),
  V: ([x, y, x2, h, n]) => range(n * 12 + 1).map(i => [lerp(x, x2, i / (n * 12)), y - h * Math.sin(i / 12 * Math.PI * 2)]),
  heart: ([x, y, r, a = 0]) => { const c = Math.cos(a * DEG) * r, s = Math.sin(a * DEG) * r; return range(61).map(i => { const t = (180 + i * 6) * DEG, u = Math.sin(t) ** 3, v = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16 - 17 / 16; return [x + u * c - v * s, y + u * s + v * c]; }); },
  bumps: ([x, y, x2, y2, n, h]) => { const l = Math.hypot(x2 - x, y2 - y), p = [(y2 - y) / l, -(x2 - x) / l]; return range(n * 12 + 1).map(i => { const t = i / (n * 12), q = h * Math.abs(Math.sin(i / 12 * Math.PI)) ** .7; return [lerp(x, x2, t) + p[0] * q, lerp(y, y2, t) + p[1] * q]; }); },
  zig: ([x, y, x2, y2, n, h]) => { const l = Math.hypot(x2 - x, y2 - y), p = [(y2 - y) / l, -(x2 - x) / l]; return range(n * 2 + 1).map(i => { const t = i / (n * 2), q = i % 2 ? h : 0; return [lerp(x, x2, t) + p[0] * q, lerp(y, y2, t) + p[1] * q]; }); },
  loops: ([x, y, x2, y2, r, n]) => { const l = Math.hypot(x2 - x, y2 - y), d = [(x2 - x) / l, (y2 - y) / l], p = [d[1], -d[0]]; return range(n * 24 + 1).map(i => { const t = i / (n * 24), a = i / 24 * Math.PI * 2, u = r * Math.sin(a), v = r * (1 - Math.cos(a)); return [lerp(x, x2, t) + d[0] * u + p[0] * v, lerp(y, y2, t) + d[1] * u + p[1] * v]; }); },
  ringloops: ([x, y, r, h, n]) => { const P = range(n * 24 + 1).map(i => { const t = i / (n * 24) * 360, a = i / 24 * Math.PI * 2, [px, py] = polar(x, y, t, r - h * Math.cos(a)), s = h * Math.sin(a) * .9; return [px + Math.cos(t * DEG) * s, py + Math.sin(t * DEG) * s]; }); P.fill1 = [...P, ...ell(x, y, r - h, r - h, 0, 0, -360)]; return P; },
  rosette: ([x, y, r, n, w = 3]) => range(n * 10 + 1).map(i => { const q = i / (n * 10); return polar(x, y, 360 * w * Math.pow(q, .7), r * (.08 + .78 * q) + r * .2 * (.3 + .7 * q) * Math.abs(Math.sin(i / 10 * Math.PI)) ** .7); }),
  sprig: ([x, y, x2, y2, n, L, W, a = 55]) => { const d = Math.atan2(x2 - x, y - y2) / DEG, P = [[x, y]], M = []; range(n).forEach(i => { const t = (i + .5) / (n + .3), b = [lerp(x, x2, t), lerp(y, y2, t)], l = L * (1 - .45 * i / n), w = W * (1 - .3 * i / n), Q = [...petal(b[0], b[1], d - a, l, w, { a: .55, b: .75 }), ...petal(b[0], b[1], d + a, l, w, { a: .55, b: .75 })]; P.push(...Q); M.push(...Q); }); const e = petal(x2, y2, d, L * .55, W * .7, { a: .55, b: .75 }); P.push(...e); M.push(...e); P.fill1 = M; return P; },
  stem: ([x, y, yb, m, L = 20, W = 10]) => { const mid = t => [x + 2 * Math.sin(t * Math.PI), lerp(y, yb, t)], leaf = (t, a) => petal(...mid(t), a, L, W, { a: .55, b: .75 }), seg = (p, q) => range(13).map(i => mid(lerp(p, q, i / 12))), P = [], M = []; const put = (t, a) => { const l = leaf(t, a); P.push(...l); M.push(...l); };
    if (m === 1 || m === 3) { P.push(...seg(0, .62)); put(.62, m === 1 ? -55 : 55); P.push(...seg(.62, 1)); } else if (m === 2) { P.push(...seg(0, .5)); put(.5, 55); P.push(...seg(.5, .68)); put(.68, -55); P.push(...seg(.68, 1)); } else if (m === 4) { P.push(...seg(0, 1)); put(1, -24); put(1, 24); } else if (m === 5) { P.push(...seg(0, .6)); put(.6, -62); put(.6, 62); P.push(...seg(.6, 1)); } else P.push(...seg(0, 1));
    P.fill1 = M; return P; }
};
SHAPE.F = ([x, y, r, n, d = .5, rot = 0, notch = 0]) => flo(x, y, r, n, { d, rot, notch });
const HINT = {
  C: a => a[3] && a[3] < a[2] * .7 ? 'A wide, flat oval.' : a[3] > a[2] * 1.3 ? 'A tall oval.' : 'Round once and back to where you started.', A: () => 'One easy curve.', O: () => 'A dome, then straight across the bottom.', I: () => 'A bowl shape with a flat top.', Y: () => 'One small curve.',
  L: a => a.length <= 4 ? 'One quick, straight stroke.' : 'Straight strokes with sharp corners. Keep the pencil down.', P: () => 'Straight sides, corner to corner, back to the start.', S: () => 'One smooth, relaxed curve.', B: () => 'One smooth line that joins up with itself.', R: () => 'Four straight sides. No ruler needed.', X: () => 'A box with soft corners.',
  T: () => 'Out to a point and back again.', U: () => 'A rounded loop, out and back.', Q: () => 'Pointed at one end, round at the other.', F: a => `${a[3]} bumps, in and out, without lifting the pencil.`, Z: a => `Zigzag round to make ${a[4]} points.`, K: a => `${a[3]} bumps, all the way round.`, H: () => 'Two bumps on top and a point below.', heart: () => 'Start at the point, go round both bumps, and come back.', W: () => 'Start in the middle and spiral outwards.', V: () => 'A gentle, wavy line.',
  bumps: () => 'Little bumps in a row.', zig: () => 'Up and down, like the edge of a saw.', loops: () => 'Loop after loop, like joined-up writing.', ringloops: () => 'Loop after loop, all the way round a circle.', rosette: () => 'Start in the middle and let the bumps get bigger as you go round.', sprig: () => 'Go along the stalk, looping out for each leaf on the way.',
  stem: a => a[3] ? 'Go down the stem and loop out for each leaf. Do not lift the pencil.' : 'One line from top to bottom.'
};
const JOINED = ['Keep the pencil on the paper the whole way.', 'One line from start to finish. Do not lift the pencil.', 'Go slowly round the corners and keep the line going.'];
/* turn the notes for one stroke into points, and work out which part of it to colour */
const stroke = text => {
  const mirror = text[0] === '~', P = [], M = []; let some = false;
  const parts = (mirror ? text.slice(1) : text).split('>').map(p => { p = p.trim(); const star = p[0] === '*', [code, ...n] = (star ? p.slice(1) : p).trim().split(/\s+/); return { star, code, n: n.map(Number) }; });
  for (const { star, code, n } of parts) { const q = SHAPE[code](n); P.push(...q); if (star || q.fill1) { some = true; M.push(...(q.fill1 || q)); } }
  if (parts.filter(p => p.star).length > 1) M.push(M[0]);
  const other = a => a.slice().reverse().map(([x, y]) => [100 - x, y]), up = a => a.map(([x, y]) => [x * 4, y * 4]);
  const pts = mirror ? [...P, ...other(P)] : P, mask = some ? (mirror ? [...M, ...other(M)] : M) : pts;
  return { pts: up(pts), mask: up(mask), hint: k => parts.length > 1 || mirror ? JOINED[k % 3] : HINT[parts[0].code](parts[0].n) };
};
const two = (group, text) => text.trim().split('\n').forEach((row, r) => {
  const [name, tip, a, b, order = '12'] = row.split('|'), lines = [a, b];
  FLOWERS.push({ id: 'two-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, latin: '', group, tip, draw: S => [...order].forEach(k => {
    const i = k - 1, [label, col, notes] = lines[i].split(':'), { pts, mask, hint } = stroke(notes.trim()), back = label[0] === '^', o = { say: back ? label.slice(1) : label, hint: back ? 'Do not lift the pencil. Go back over your own line where you need to.' : hint(r + i) }; S.n = i * 40;
    if (!col) S.ln(pts, { ...o, z: 900 + i }); else if (col === '-') S.ln(pts, o); else S.add(pts, { ...o, mask, fill: INK[col[col.length - 1]], ...(col[0] === '+' ? { z: 500 - i } : {}) }).bg = col[0] === '!';
  }) });
});

two('Two lines: flowers', `
Loop flower|Five loops without stopping.|Petals:!p:F 50 32 24 5 .9|Stem and leaves:g:stem 50 35 94 2 18 9
Swirl-top flower|Spiral out, then turn it into petals.|Swirl and petals:o:W 50 32 9 2 > K 50 32 14 8 9|Stem and leaf:g:stem 50 47 94 1 24 12
Cup tulip|A cup with three points.|Flower:r:S 33 12 32 32 50 46 68 32 67 12 > L 67 12 59 25 50 10 41 25 33 12|Stem and long leaves:g:stem 50 46 94 4 38 9
One-line rose|The swirl runs straight into the stem.|Swirl and stem:r:*W 50 28 17 2.5 > S 50 45 52 66 50 94|Leaf:g:T 51 74 -55 26 14
Daisy head|A ring of loops round a dot.|Middle:y:C 50 50 10|Petals:w:F 50 50 37 11 .62
Sunflower face|Big middle, short points.|Big middle:n:C 50 50 17|Pointed petals:y:Z 50 50 20 37 16
Lavender wand|Wiggle up, then add the stalk.|Wiggly blossom:v:S 47 50 57 45 42 40 59 35 41 30 58 25 43 20 55 15 50 6|Stem and leaf:g:stem 49 50 94 1 28 6
Hooked bellflower|A walking stick with a bell.|Hooked stem::S 70 94 72 50 62 20 46 12 38 26|Bell:b:S 38 26 28 32 26 48 19 56 > bumps 19 56 57 56 3 -6 > S 57 56 50 48 48 32 38 26
Wobbly poppy|Four floppy petals on a thin stalk.|Floppy petals:r:F 50 30 22 4 .4 45|Wobbly stalk:-:S 50 32 58 54 43 72 52 94
Lotus fan|Five petals from one point.|Petals:p:T 50 64 -76 36 13 > T 50 64 -38 38 14 > T 50 64 0 40 15 > T 50 64 38 38 14 > T 50 64 76 36 13|Water::V 14 74 86 3 3
Trumpet lily|Three points spreading out.|Three petals:a:T 50 50 -44 38 15 > T 50 50 0 42 17 > T 50 50 44 38 15|Stem and leaf:g:stem 50 50 94 3 26 9
Spring bud|A teardrop between two blades.|Bud:v:T 50 56 0 46 26|Blades and stem:g:*T 50 94 -24 52 8 > *T 50 94 24 52 8 > L 50 94 50 56
Drooping snowdrop|It always looks at its feet.|Hooked stem::S 64 94 62 50 57 20 45 11 36 24|Three petals:w:T 36 24 -148 30 12 > T 36 24 180 32 12 > T 36 24 148 30 12
Rolled calla|One sheet, rolled up.|Rolled flower:w:S 50 62 34 40 33 18 54 8 72 20 64 42 50 62 > S 50 62 46 46 52 30 60 22|Stem and leaf:g:stem 50 62 94 3 28 13
Dandelion puff|Zigzag in and out from the middle.|Fluffy ball:w:Z 50 32 4 25 18|Stem and ragged leaf::L 50 57 50 94 62 86 62 77 73 80 72 69 86 68
Three-heart clover|Three hearts share one point.|Hearts:g:heart 50 46 14 0 > heart 50 46 14 120 > heart 50 46 14 -120|Stalk::S 50 46 54 68 44 94
Four-heart clover|One more heart means luck.|Hearts:g:heart 50 44 13 45 > heart 50 44 13 135 > heart 50 44 13 225 > heart 50 44 13 315|Stalk::S 50 44 55 70 44 95
Heart on a stem|Love, growing.|Heart:r:heart 50 48 20 0|Stem and leaves:g:stem 50 48 94 2 18 9
Plain leaf|The easiest leaf there is.|Leaf:g:T 50 84 0 74 42|Vein and stalk::S 50 24 49 60 50 84 57 97
Maple outline|Five points, like a hand.|Leaf:r:P 50 8 57 24 66 20 64 36 84 32 80 44 90 52 68 62 72 72 50 68 28 72 32 62 10 52 20 44 16 32 36 36 34 20 43 24|Vein and stalk::S 50 24 50 60 53 96
Wavy oak leaf|In and out in soft bumps.|Bumpy edge:g:B 50 8 60 18 56 28 72 34 64 46 74 56 62 64 64 76 50 84 36 76 38 64 26 56 36 46 28 34 44 28 40 18|Vein and stalk::S 50 20 50 60 50 84 56 97
Potted fern|One long line makes every leaf.|Fern:g:sprig 50 76 50 18 5 25 8 58|Pot:o:P 34 76 39 96 61 96 66 76
Curled fern|Two springs waiting to unroll.|Big curl::W 44 30 17 2.25 > S 61 30 63 58 54 95|Small curl::W 76 60 8 1.75 > S 68 60 67 76 56 88
Ginkgo fan|A paper fan with one snip.|Fan:y:S 50 62 26 46 12 28 30 15 46 17 > L 46 17 50 33 54 17 > S 54 17 70 15 88 28 74 46 50 62|Stalk::S 50 62 48 80 57 95
Willow twigs|Long thin leaves, side by side.|First twig:g:sprig 30 8 24 82 6 20 6 32|Second twig:g:sprig 68 12 74 86 6 20 6 32
Olive twig|One twig, one olive.|Leafy twig:!g:sprig 12 82 80 26 4 26 10 52|Olive:d:S 48 52 56 56 60 64 > *C 60 72 6 8
Holly and berry|Two prickly leaves, one berry.|Berry:r:C 50 62 8|Prickly leaves:g:L 50 52 44 38 36 42 32 30 24 34 14 22 12 36 18 42 16 54 28 52 34 60 42 54 50 52 58 54 66 60 72 52 84 54 82 42 88 36 86 22 76 34 68 30 64 42 56 38 50 52
Mistletoe sprig|Hang it over a door.|Berry:w:C 50 79 6|Leaves and stalk:g:*U 50 46 -112 38 13 > *U 50 46 -152 40 14 > *U 50 46 152 40 14 > *U 50 46 112 38 13 > S 50 46 49 28 52 8
Ivy leaf|A little shield with corners.|Leaf:g:P 50 58 34 68 26 54 10 48 26 36 26 18 42 24 50 6 58 24 74 18 74 36 90 48 74 54 66 68|Curly stalk::S 50 40 50 60 56 76 68 82 72 92 62 96 58 88
Bulrush|A hot dog on a stick.|Fuzzy head:n:X 44 10 12 38 6|Stem and tall leaf:g:L 50 48 50 95 > *T 50 95 -17 66 8
Ear of wheat|Grains in a neat plait.|Grains:y:sprig 50 58 50 14 5 15 7 32|Stalk::S 50 58 53 78 48 97
Woolly acorn|An egg in a hat.|Hat and stalk:n:S 58 12 51 17 50 26 > *A 50 42 25 16 0 90 > *L 75 42 25 42 > *A 50 42 25 16 -90 90|Nut:s:S 30 42 34 64 50 84 66 64 70 42
Pine cone zigzag|A cone with a zip.|Cone:n:Q 50 92 0 74 48|Zigzag scales::L 40 28 60 36 36 44 66 53 34 62 62 70 42 78 52 86
Two-leaf sprout|Two leaves and a lot of hope.|Mound of soil:n:O 50 92 30 11|Leaves and stem:g:*T 50 50 -58 32 17 > *T 50 50 58 32 17 > S 50 50 52 66 50 86|21
Sprouting bean|Roots down, leaf up.|Shoot and leaf:g:S 50 64 48 46 54 32 > *T 54 32 48 28 14|Bean and root:s:*B 50 62 62 66 62 78 50 82 38 78 36 66 > S 50 82 46 90 52 98
Button mushroom|A hat and a stalk.|Cap:c:O 50 48 34 32|Stalk:w:S 40 48 42 66 36 84 50 90 64 84 58 66 60 48
Pointy toadstool|A pixie would live here.|Tall cap:r:S 50 6 60 26 82 54 > S 82 54 50 62 18 54 > S 18 54 40 26 50 6|Bendy stalk:w:S 43 58 46 76 38 94 > L 38 94 58 94 > S 58 94 60 76 57 58
Desert cactus outline|Up one arm, over the top, down the other.|Cactus:g:S 40 90 40 68 24 64 18 44 25 36 31 48 40 52 > S 40 52 40 22 50 10 60 22 60 44 > S 60 44 70 40 71 28 78 22 84 32 80 50 60 58 > L 60 58 60 90|Sandy ground::V 8 91 92 1.5 3
Potted thumb cactus|A thumb in a pot.|Pot:o:P 32 66 37 92 63 92 68 66|Cactus:g:S 38 66 34 40 50 20 66 40 62 66
Cactus with a bloom|The flower is its hat.|Flower:p:F 50 22 13 6 .5|Round cactus:g:C 50 60 30 32
Aloe spikes|Seven spikes from one spot.|Pot:n:P 32 70 37 94 63 94 68 70|Spikes:g:T 50 69 -72 38 9 > T 50 69 -46 48 11 > T 50 69 -20 56 11 > T 50 69 8 60 11 > T 50 69 34 52 11 > T 50 69 62 42 10
Snake plant blades|Tall zigzags in a round pot.|Round pot:w:S 30 66 32 88 50 94 68 88 70 66 > L 70 66 30 66|Tall blades:g:L 36 66 26 30 42 56 40 10 52 52 62 14 60 56 76 32 64 66
Big-leaf houseplant|Fat leaves on one line.|Pot:b:P 34 72 38 95 62 95 66 72|Leaves:g:U 50 67 -62 44 20 > U 50 67 -22 60 21 > U 50 67 22 56 21 > U 50 67 64 42 20
Hanging pot|A bowl on three strings.|Trailing vine:!g:sprig 60 44 66 90 4 14 8 60|Bowl and strings:c:*S 26 42 34 62 50 67 66 62 74 42 > *L 74 42 26 42 > L 26 42 50 6 74 42
Tiny bonsai|A cloud on a twist.|Leafy cloud:d:K 54 30 20 9 6|Twisty trunk and tray:n:S 50 50 40 58 52 68 46 80 > *L 46 80 20 80 26 92 74 92 80 80 46 80
Bud vase|One flower is plenty.|Vase:t:S 44 52 46 66 34 78 38 94 > L 38 94 62 94 > S 62 94 66 78 54 66 56 52 > L 56 52 44 52|Flower and stem:p:*F 50 22 17 5 .6 180 > S 50 39 51 50 50 62
Flower in a flowerpot|Start with the petals, finish in the soil.|Pot:o:P 32 66 38 94 62 94 68 66|Flower and stem:y:*F 50 26 20 7 .5 180 > S 50 46 52 56 50 70
Flower in long grass|The grass hides its feet.|Long grass:g:L 14 92 20 66 28 90 34 60 42 90 48 66 56 90 64 58 70 90 78 64 86 92 14 92|Flower and stem:r:*F 50 26 20 6 .55 180 > S 50 46 52 60 50 76
Hilltop flower|A curve and a bloom.|Hill:g:S 4 90 26 72 52 66 78 72 96 90 > L 96 90 4 90|Flower and stem:m:*F 52 26 19 5 .75 180 > S 52 45 50 58 52 70
Two-line flower in the sun|Sun first, then something to shine on.|Sun:y:Z 76 22 9 16 11|Flower and stem:v:*F 34 48 18 5 .6 180 > S 34 66 37 80 34 96
Flower and butterfly friend|One visitor, one bloom.|Butterfly:b:U 76 26 40 18 12 > U 76 26 130 14 10 > U 76 26 -130 14 10 > U 76 26 -40 18 12|Flower and stem:p:*F 36 46 20 6 .55 180 > S 36 66 40 80 35 96
Droopy flower|It needs a drink.|Bent stem and petals:v:S 34 95 36 60 44 32 60 26 68 40 > *T 68 40 -140 26 10 > *T 68 40 -165 28 10 > *T 68 40 165 28 10 > *T 68 40 140 26 10|Water drop:l:Q 34 14 180 20 13
Two flower friends|Two flowers, one line each.|Tall friend:r:*F 34 26 18 5 .6 180 > S 34 44 40 66 46 95|Short friend:b:*F 70 46 16 5 .6 180 > S 70 62 64 78 52 95
Grinning bloom|Give it a big smile.|Smile:+w:S 38 46 42 58 50 62 58 58 62 46 > L 62 46 38 46|Petals:y:K 50 50 27 10 11|21
Hanging wisteria|Wide at the top, thin at the tip.|Blossom:v:S 34 26 66 28 30 38 64 42 34 52 60 56 40 66 56 70 44 80 50 92|Twig and leaf:g:S 10 22 34 20 50 26 > S 50 26 66 18 78 14 > *T 78 14 60 20 11
Grape hyacinth cone|A bunch of grapes the wrong way up.|Bumpy cone:b:bumps 38 54 48 12 5 5 > bumps 48 12 60 54 5 5 > bumps 60 54 38 54 2 5|Stem and grassy leaves:g:stem 50 58 95 4 34 5
Allium globe|A dense ball on a very straight stick.|Spiky ball:v:Z 50 28 18 24 26|Straight stem::L 50 52 50 96
Thistle head|A prickly ball with a brush on top.|Tuft and ball:v:L 38 38 28 12 40 24 43 8 50 22 57 8 60 24 72 12 62 38 > S 62 38 68 52 50 62 32 52 38 38|Stem and spiky leaf::L 50 62 50 95 58 82 64 86 68 74 76 78 84 64
Ruffled carnation|Frilly fan, tidy cup.|Frilly flower:p:zig 22 28 78 28 8 14 > S 78 28 66 40 56 46 > L 56 46 54 58 46 58 44 46 > S 44 46 34 40 22 28|Stem and thin leaves:g:stem 50 58 95 5 26 5
Three-part iris|Three big floppy petals.|Petals:v:F 50 34 27 3 .72 180|Stem and blades:g:stem 50 44 95 4 42 7
Little orchid|Five petals and a tongue.|Lip:m:U 50 38 180 17 12|Petals:w:F 50 36 28 5 .7
Shy pansy|Three petals like a face.|Whiskery face:+k:Z 50 40 3 11 5 180|Petals:v:F 50 38 30 3 .4 180|21
Hibiscus wand|One long wand sticks out.|Long wand:y:S 50 44 62 36 72 26 > *K 74 21 3 5 3|Big petals:r:F 50 46 32 5 .34 36
Bird of paradise beak|A crest, a beak and a neck.|Beak and neck:g:*T 62 40 -92 54 11 > S 62 40 66 60 60 96|Flame crest:o:P 60 38 40 28 52 26 48 6 62 20 72 4 72 24 88 18 72 40
Glossy anthurium|A heart with a candle.|Candle:+y:S 50 62 46 52 52 38 58 39 56 52 50 62|Heart and stem:r:*heart 50 70 26 0 > S 50 70 52 84 48 97|21
Curly sweet pea|It climbs with its fingers.|Petals:p:F 38 30 22 3 .45|Curly tendril::S 38 34 42 56 56 64 68 56 60 46 52 58 64 78 84 76 84 64 76 68
Lily on a pad|A plate with one slice gone.|Flower:p:T 44 38 -72 26 10 > T 44 38 -26 30 12 > T 44 38 26 30 12 > T 44 38 72 26 10|Lily pad:g:P 50 66 86 58 78 48 60 44 40 44 22 50 12 62 20 76 40 84 62 84 80 78 86 72
Magnolia cup|A teacup on a bare twig.|Open flower:p:S 50 56 30 46 28 16 > S 28 16 42 26 50 40 > S 50 40 48 20 54 6 > S 54 6 66 22 62 36 > S 62 36 70 26 78 22 > S 78 22 74 48 50 56|Bare twig::S 50 56 48 70 32 80 30 96
Two-line cherry blossom|Every petal has a nibble.|Middle:m:C 50 50 6|Nibbled petals:p:F 50 50 38 5 .6 0 .16
Hydrangea head|A cloud with two big leaves.|Cloud of flowers:b:K 50 38 24 12 7|Two leaves:g:T 50 75 -118 40 20 > T 50 75 118 40 20
Swirly peony|The bumps get bigger as you go.|Swirl of petals:p:rosette 50 34 27 22 3.2|Stem and leaves:g:stem 50 60 95 5 28 13
Marigold pompom|A tight curl of frills.|Frilly pompom:o:rosette 50 50 40 38 4.5|Outer ruffle:y:K 50 50 41 18 6
Double daisy|A flower inside a flower.|Small flower:y:F 50 50 18 6 .5|Big flower:m:F 50 50 40 6 .5 30
Star-line flower|The star you draw without lifting.|Star:y:L 50 6 64 50 26 23 74 23 36 50 50 6|Stem and leaves:g:stem 50 42 95 2 20 9
Bamboo shoot|A pole with a fan of leaves.|Bamboo pole:g:S 40 95 42 72 40 70 42 46 40 44 42 20 40 8 > L 40 8 54 8 > S 54 8 52 20 54 44 52 46 54 70 52 72 54 95|Leaves:g:T 57 45 40 36 9 > T 57 45 70 38 10 > T 57 45 102 34 9
Tuft of grass|Quick flicks from one spot.|Grass blades:g:S 46 90 30 70 14 60 > S 14 60 34 66 46 82 > S 46 82 40 50 26 26 > S 26 26 48 48 52 80 > S 52 80 58 44 70 22 > S 70 22 66 52 58 84 > S 58 84 70 68 88 60 > S 88 60 72 72 62 90|Ground::S 8 92 30 89 60 93 92 90
Dewdrop on a leaf|One drop makes it shine.|Dewdrop:+l:Q 54 38 180 24 17|Leaf and stalk:g:*T 26 78 42 84 44 > S 26 78 20 84 10 88|21
Falling leaf|The wind draws the second line.|Leaf and stalk:o:*T 40 44 40 44 24 > S 40 44 34 50 26 52|Path of the wind::S 86 60 62 74 44 66 52 56 60 68 40 86 12 84
Monstera with cuts|Dive in towards the middle.|Leaf:g:S 50 22 34 10 14 22 10 40 > L 10 40 38 42 10 48 > S 10 48 14 62 20 68 > L 20 68 42 58 26 74 > S 26 74 38 86 50 92 62 86 74 74 > L 74 74 58 58 80 68 > S 80 68 86 62 90 48 > L 90 48 62 42 90 40 > S 90 40 86 22 66 10 50 22|Vein and stalk::S 50 84 50 40 50 22 58 4
Banana leaf|Long, wide and a little torn.|Torn leaf:g:S 28 92 14 66 20 40 > L 20 40 34 44 24 32 > S 24 32 40 14 66 6 > S 66 6 72 24 66 44 > L 66 44 54 42 62 54 > S 62 54 50 76 28 92|Vein::S 18 100 34 78 50 46 64 10
Waving seaweed|Two dancers under the sea.|Tall strand:g:S 34 94 26 74 40 56 28 36 42 10 > S 42 10 42 38 52 56 40 74 48 94|Short strand:d:S 60 94 56 78 66 64 58 48 70 30 > S 70 30 72 50 78 64 70 80 74 94
Branching coral|A knobbly hand waving.|Coral:p:S 44 92 42 70 22 64 16 44 24 40 30 54 42 56 > S 42 56 36 34 42 14 50 14 48 34 54 50 > S 54 50 64 42 62 24 70 20 74 38 66 58 58 70 58 92|Sea floor::V 10 93 90 1.5 3
Open pea flower|A shell with a stalk.|Petals:m:S 50 52 24 44 22 18 42 14 50 26 58 14 78 18 76 44 50 52|Stem and leaf:g:stem 50 52 95 3 28 15
Rose hips|A round fruit with a crown.|Fruit and crown:r:S 42 32 24 48 34 72 50 78 66 72 76 48 58 32 > L 58 32 64 18 54 26 50 12 46 26 36 18 42 32|Stalk and leaf:g:S 50 78 52 88 46 97 > S 46 97 60 92 64 86 > *T 64 86 60 28 14
Pitcher plant|A jug that catches flies.|Jug:g:S 36 30 40 60 34 80 50 92 66 80 58 60 64 30 > S 64 30 50 38 36 30|Lid and neck:r:*U 65 27 -62 48 20 > S 65 27 76 46 80 70 74 96
Snapping flytrap|An open mouth with teeth.|Toothy trap:m:S 50 56 22 48 16 22 > L 16 22 26 30 28 18 36 28 40 16 46 30 50 40 54 30 60 16 64 28 72 18 74 30 84 22 > S 84 22 78 48 50 56|Stalk and low leaf:g:S 50 56 52 76 50 94 > *T 50 94 -72 34 14
Bouquet cone|A cloud in a paper cone.|Paper cone:c:P 22 46 50 96 78 46|Bunch of flowers:p:bumps 24 46 22 28 2 6 > bumps 22 28 38 12 2 6 > bumps 38 12 62 12 2 6 > bumps 62 12 78 28 2 6 > bumps 78 28 76 46 2 6
Little flower wreath|Loops all the way round a ring.|Bow:r:L 50 90 34 82 34 98 50 90 66 98 66 82 50 90|Leafy ring:g:ringloops 50 46 27 8 16
Basket of blooms|Fill it to the brim.|Basket:n:P 20 58 30 90 70 90 80 58|Flowers and handle:p:*bumps 20 58 80 58 4 16 > S 80 58 78 24 50 10 22 24 20 58
Climbing vine twist|Zigzag down the pole in one go.|Winding vine:+g:S 30 94 66 84 34 68 66 52 34 36 62 22 > *T 62 22 40 22 13|Garden cane:n:R 47 4 6 92
Watering drops|A leafy twig after rain.|Leafy twig:g:sprig 50 92 50 26 3 34 15 60|Raindrop:l:Q 80 6 180 22 14
Two-line bleeding heart|A heart with a teardrop.|Heart and drop:m:S 50 14 50 24 50 28 > *H 50 46 20 > *Q 50 66 180 20 12|Bowed branch::S 12 30 30 14 56 12 82 22 92 42
Fuchsia dancer|A skirt and a pointed cape.|Top petals and stalk:m:*S 50 26 38 34 16 52 > *S 16 52 34 50 50 44 > *S 50 44 66 50 84 52 > *S 84 52 62 34 50 26 > S 50 26 48 14 56 4|Skirt:v:S 38 48 34 60 28 72 > bumps 28 72 72 72 3 -8 > S 72 72 66 60 62 48
Physalis lantern|A paper lamp with seams.|Lantern and stalk:o:S 56 4 50 12 50 22 > *S 50 22 78 34 78 64 50 92 > *S 50 92 22 64 22 34 50 22|Seam down the front::S 50 22 40 46 42 70 50 92 58 70 60 46 50 22
Cotton boll|A cloud in a claw.|Fluffy cotton:w:K 50 34 16 6 9|Cup and stem:n:*S 24 46 36 58 50 60 > *S 50 60 64 58 76 46 > *S 76 46 66 66 50 68 34 66 24 46 > S 50 68 52 82 48 96
Hop flower|Scales like a tiny artichoke.|Cone:g:S 50 24 72 36 70 62 50 88 30 62 28 36 50 24|Rows of scales::bumps 31 42 69 42 3 -7 > L 69 42 68 58 > bumps 68 58 32 58 3 7 > L 32 58 40 72 > bumps 40 72 60 72 2 -6
Seed pod rattle|Shake it and listen.|Round pod and crown:s:S 40 30 24 46 32 66 50 72 68 66 76 46 60 30 > L 60 30 68 16 57 22 50 12 43 22 32 16 40 30|Stem::S 50 72 53 84 48 98
Rubber plant|Shiny leaves up a pole.|Pot:e:X 32 74 36 22 5|Leaves:g:sprig 50 76 50 24 3 36 20 58
Air plant|A spidery star that needs no soil.|Curly leaves:g:T 50 53 -80 42 7 -40 > T 50 53 -46 48 7 -40 > T 50 53 -14 50 7 -20 > T 50 53 18 50 7 20 > T 50 53 50 46 7 40 > T 50 53 82 40 7 40|Little shell:p:C 50 66 14 9|21
Prickly pear pads|One pad grows out of another.|Big pad:g:C 46 66 22 26|Small pad and flower:g:S 58 44 50 26 62 14 > L 62 14 60 4 66 10 70 2 74 10 80 6 76 16 > S 76 16 82 32 70 46 58 44
`);

two('Two lines: animals', `
Loop fish|One loop, then cross over for the tail.|Eye:+k:C 26 47 2.2|Body and tail:o:S 90 32 66 56 38 68 12 50 38 32 66 44 90 68 > L 90 68 90 32|21
Spouting whale|A teardrop with a fountain.|Spout::S 24 20 30 12 38 30 46 12 52 20|Body and tail:b:S 8 60 16 42 40 34 62 46 78 52 84 40 76 28 88 32 98 26 96 46 88 66 66 82 28 80 8 60|21
Cat from behind|Watching the world go by.|Tail::S 72 88 90 86 92 68 82 60|Ears and body:k:~S 50 24 58 22 > L 58 22 66 8 > S 66 8 68 28 60 42 72 64 74 90 > L 74 90 50 90|21
Cat face outline|Two points and a circle in one line.|Nose and mouth::S 36 54 42 62 50 54 58 62 64 54|Head and ears:o:~S 50 26 60 26 > L 60 26 76 10 > S 76 10 82 46 72 70 50 78|21
Long-tailed mouse|One line for the ear and the back.|Tail::S 84 68 99 64 95 46 83 44|Body and ear:e:S 8 72 24 54 36 48 > S 36 48 28 34 38 26 48 34 44 48 > S 44 48 68 44 84 60 84 72 > L 84 72 8 72|21
Strolling elephant|A big curve with a hose on the front.|Ear::S 40 38 28 42 32 60 46 56|Elephant:e:S 88 88 90 50 74 28 42 24 22 28 13 48 14 72 8 82 16 86 24 76 26 60 34 64 34 88 > L 34 88 48 88 > S 48 88 50 72 68 72 72 88 > L 72 88 88 88|21
Paddling duck|A number two with a beak.|Water::V 4 85 98 2.5 4|Duck:y:L 26 30 10 36 26 41 > S 26 41 38 48 30 62 42 78 68 80 86 70 94 46 70 54 54 46 52 28 40 18 26 30|21
Quiet swan|A question mark with a tail.|Wing::S 46 58 62 48 84 38 74 58 54 68|Swan:w:S 22 22 34 12 44 22 38 42 44 56 62 46 94 28 90 62 68 78 38 76 26 60 28 38 32 26 26 28 > L 26 28 12 32 22 22|21
Garden snail|The shell runs straight into the foot.|Feelers::L 6 28 13 42 22 28|Shell and body:s:*W 58 48 25 2.5 > S 58 73 36 75 25 62 23 46 14 40 7 50 12 64 20 80 42 86 92 84|21
Four-loop butterfly|Four wings without stopping.|Feelers and body:!k:S 34 14 46 20 50 32 > *U 50 32 180 46 7 > S 50 32 54 20 66 14|Wings:o:U 53 48 48 46 28 > U 53 56 128 38 24 > L 53 56 47 56 > U 47 56 -128 38 24 > U 47 48 -48 46 28 > L 47 48 53 48|21
Fuzzy bumblebee|Draw the body, then keep going for the stripes.|Wings:l:U 54 34 -30 28 17 > U 54 34 22 28 17|Body and stripes:y:*C 54 58 32 22 > S 54 36 48 58 54 80 > S 54 80 62 80 68 78 > S 68 78 74 58 68 38|21
Split beetle|A round coat with a zip.|Shell and split:v:*C 50 58 28 30 > L 50 28 50 88|Head:k:C 50 24 14 12
Plodding turtle|A bowl on legs.|Shell:d:O 50 58 34 32|Head, legs and tail:g:S 80 58 90 44 99 50 96 62 82 66 > L 82 66 78 78 68 78 66 64 40 64 38 78 28 78 24 64 10 66 18 57
Wiggly snake|An S with a fork at the end.|Tongue::L 2 16 10 23 2 30|Snake:g:S 10 22 20 14 44 16 62 26 60 42 44 48 40 58 58 66 92 60 > S 92 60 62 78 32 72 24 56 38 40 48 34 40 28 20 30 10 22|21
Bunny face|Up one ear and down the other.|Nose and mouth::S 40 66 45 72 50 60 55 72 60 66|Head and ears:w:~S 50 40 54 40 > S 54 40 54 12 64 4 72 14 66 42 > S 66 42 80 62 70 80 50 84|21
Bunny from behind|The tail is the best bit.|Cotton tail:+w:K 50 80 6 7 4|Ears and body:s:~S 50 32 54 28 > S 54 28 56 8 64 4 68 14 62 36 > S 62 36 60 46 74 62 76 84 64 94 50 94|21
Floppy puppy|The ears are part of the outline.|Nose:+k:C 50 56 7 5|Head and ears:s:~S 50 20 66 20 > S 66 20 86 26 90 50 80 58 70 42 66 24 > S 66 24 70 52 64 72 50 78|21
Very long dog|Stretch it as far as you like.|Ear:n:U 24 32 195 24 12|Long dog:s:S 6 46 16 32 30 30 36 44 82 44 94 28 > S 94 28 92 48 90 78 > L 90 78 80 78 78 62 42 62 40 78 30 78 30 60 > S 30 60 18 56 6 46|21
Curly-tailed pig|A barrel with a spring on the back.|Curly tail::S 84 46 92 40 92 52 86 52 88 42 98 40|Pig:p:S 8 52 16 44 22 34 > L 22 34 24 24 32 32 > S 32 32 62 26 84 42 82 64 > L 82 64 80 82 70 82 68 72 40 72 38 82 28 82 26 68 > S 26 68 20 60 8 62 > L 8 62 8 52|21
Pig snout|A button in a circle.|Snout:+m:C 50 58 14 9|Head and ears:p:~S 50 24 62 26 > L 62 26 80 14 80 38 > S 80 38 84 56 72 76 50 82|21
Plump songbird|One line from beak to tail.|Wing::S 46 48 66 54 78 70 56 70 44 58|Bird:b:L 20 36 8 42 20 46 > S 20 46 24 66 46 80 70 72 > L 70 72 96 78 88 62 > S 88 62 60 40 44 24 28 24 20 36|21
Two seagulls|Two stretched letter Ms.|Near bird::S 8 56 26 40 40 54 > S 40 54 56 38 74 54|Far bird::S 52 24 64 14 72 23 > S 72 23 82 13 94 22
Wide-eyed owl|Two eyes from one line.|Eyes:+w:A 39 38 11 11 90 360 > A 61 38 11 11 -90 -360|Body and ear tufts:n:~S 50 18 62 18 76 8 > S 76 8 82 46 74 80 50 92|21
Smart penguin|A white shirt inside a black coat.|White shirt:+w:S 50 24 38 24 34 36 38 64 50 82 62 64 66 36 62 24 50 24|Black coat:k:~S 50 8 66 14 72 36 > S 72 36 88 58 84 64 74 58 > S 74 58 72 84 62 92 50 92|21
Leggy chick|A ball with a beak.|Legs::L 32 94 42 94 42 80 58 80 58 94 68 94|Body and beak:y:L 24 44 10 50 25 56 > A 50 50 26 30 -102 -336|21
Fluffy hen|The comb is three quick bumps.|Wing::S 46 54 54 70 72 66 78 52|Hen:w:L 20 36 8 42 20 47 > S 20 47 24 72 48 86 76 80 90 58 92 26 > S 92 26 74 46 52 44 42 28 > bumps 42 28 24 24 3 6 > S 24 24 21 30 20 36|21
Proud rooster|A tail like a feather duster.|Wing::S 40 56 52 70 66 54|Rooster:r:L 20 28 8 34 20 39 > S 20 39 24 66 46 82 70 70 78 54 > S 78 54 90 58 96 50 > L 96 50 84 44 > S 84 44 94 40 96 30 > L 96 30 80 32 > S 80 32 84 22 80 14 > S 80 14 62 26 58 46 > S 58 46 44 40 38 22 > L 38 22 34 10 28 18 22 10 20 28|21
One-legged flamingo|Balance is everything.|One leg::L 62 62 60 94 46 94|Neck and body:p:S 20 32 12 26 20 16 34 14 38 26 32 38 40 46 60 36 88 50 72 62 48 62 26 52 24 36 30 24 22 24 20 32|21
Running ostrich|All neck and knees.|Legs::L 24 94 36 78 46 58 60 58 72 76 90 84|Neck and feathers:k:S 22 16 14 20 22 24 30 24 34 44 > bumps 34 44 40 58 1 -5 > bumps 40 58 66 58 2 -6 > bumps 66 58 78 38 2 -7 > S 78 38 58 32 40 38 > S 40 38 38 18 32 12 22 16
Peacock fan|A pear in front of a big fan.|Body and crown:b:L 50 24 44 14 50 18 56 14 50 24 > S 50 24 60 32 56 44 66 66 60 86 50 88 40 86 34 66 44 44 40 32 50 24|Feather fan:t:F 50 54 50 11 .25|21
Hovering hummingbird|A needle for a beak.|Wing:t:S 50 46 48 22 66 4 82 8 80 30 62 50|Beak, body and tail:g:L 6 40 34 40 > S 34 40 42 32 52 38 62 54 78 72 > L 78 72 92 88 72 84 > S 72 84 52 72 40 58 35 46 > L 35 46 6 40|21
Hook-beaked parrot|A hook, a hump and a long tail.|Wing:+b:T 56 36 172 42 20|Parrot:r:S 34 22 48 10 64 18 72 42 66 66 > L 66 66 62 98 52 96 52 68 > S 52 68 38 52 36 36 > S 36 36 24 38 24 28 34 22|21
Big-beaked toucan|The beak wins.|Beak:o:S 44 24 22 16 4 32 8 48 24 38 45 42|Body and tail:k:S 42 22 56 12 70 24 76 54 72 72 > L 72 72 82 96 68 94 62 78 > S 62 78 48 66 44 44 42 22|21
Dove of peace|Wings up, tail out.|Olive twig:g:sprig 20 48 6 70 2 13 6 50|Dove:w:L 24 42 14 46 25 49 > S 25 49 38 66 62 64 > L 62 64 90 74 82 56 > S 82 56 70 52 64 44 > S 64 44 74 26 72 8 > S 72 8 50 18 42 38 > S 42 38 34 32 24 42|21
Marching goose|A long neck and a proud chest.|Legs::L 40 95 50 95 52 80 62 80 64 95 74 95|Goose:w:L 24 14 10 20 24 24 > S 24 24 32 32 28 56 42 78 66 80 88 58 96 50 > S 96 50 66 50 48 50 42 30 42 14 32 8 24 14|21
Dancing crab|Claws up in one long line.|Smile::S 40 64 50 71 60 64|Shell and claws:r:~S 50 44 66 46 76 40 > S 76 40 66 26 72 12 > L 72 12 78 24 86 12 > S 86 12 92 26 84 44 80 58 > S 80 58 72 74 50 78|21
Curly octopus|A bald head and wavy arms.|Smile::S 42 40 50 47 58 40|Head and arms:v:~S 50 10 72 18 74 42 > S 74 42 84 58 96 56 > S 96 56 94 68 74 66 > S 74 66 76 80 86 86 > S 86 86 74 92 62 72 > S 62 72 58 86 50 88|21
Drifting jellyfish|Up and down makes the streamers.|Dome:p:O 50 44 30 32|Streamers::S 26 46 22 72 32 88 > S 32 88 36 62 38 46 > S 38 46 40 74 50 92 > S 50 92 56 68 60 46 > S 60 46 68 72 66 88 > S 66 88 76 70 74 46
Pointy squid|An arrow with ribbons.|Eyes:+w:A 42 48 6 6 90 360 > A 58 48 6 6 -90 -360|Squid:p:~L 50 4 76 30 62 30 > S 62 30 66 48 62 60 > S 62 60 74 76 72 94 > S 72 94 62 80 56 66 > S 56 66 58 80 50 92|21
Smiling starfish|Five fat arms, one grin.|Smile::S 42 52 50 59 58 52|Five arms:o:F 50 50 42 5 .62|21
Upright seahorse|A question mark with a snout.|Back fin:y:bumps 66 40 68 60 3 7|Seahorse:o:S 24 22 38 20 42 10 54 8 64 18 60 30 68 46 66 64 54 76 54 86 62 84 > S 62 84 62 94 50 96 44 84 46 70 52 58 44 46 42 34 36 28 24 28 24 22|21
Shark fin|Time to get out of the water.|Water::V 4 74 96 4 4|Fin:e:S 20 70 40 52 62 14 > S 62 14 62 44 78 70|21
Toothy shark|Fin on top, teeth in front.|Zigzag teeth:+w:L 10 56 16 62 21 57 27 64 33 58 39 64 44 58 10 56|Shark:e:S 4 52 22 38 42 34 > L 42 34 54 16 60 36 > S 60 36 76 44 84 46 > L 84 46 97 28 94 72 84 54 > S 84 54 66 66 38 70 16 64 4 52|21
Leaping dolphin|One curve over another.|Splash::S 56 92 64 80 72 92 80 78 88 92|Dolphin:b:S 4 54 16 44 26 30 42 24 > L 42 24 52 8 58 26 > S 58 26 78 38 82 62 > L 82 62 98 74 80 72 70 88 72 66 > S 72 66 58 48 38 48 18 56 4 54|21
Gliding stingray|A kite with a whip.|Smile::S 42 34 50 40 58 34|Wings and tail:e:~S 50 12 72 24 96 46 > S 96 46 72 54 54 68 > S 54 68 52 82 50 98|21
Seal with a ball|Balance it on the nose.|Ball:r:C 26 18 13|Seal:e:S 30 32 44 28 52 42 62 62 84 78 > L 84 78 98 72 94 92 > S 94 92 64 90 46 86 > L 46 86 30 94 32 78 > S 32 78 36 60 34 46 24 38 30 32|21
Fan-shaped shell|Zigzag the ribs from the hinge.|^Ribs::L 45 78 26 40 48 77 42 28 50 77 58 28 52 77 74 40 55 78|Fan:p:S 40 82 18 60 10 40 > bumps 10 40 28 20 2 5 > bumps 28 20 72 20 3 6 > bumps 72 20 90 40 2 5 > S 90 40 82 60 60 82 > L 60 82 40 82|21
Fancy goldfish|The tail floats like a scarf.|Side fin::S 34 54 44 66 48 50|Body and floaty tail:o:S 8 50 24 32 48 34 62 46 > S 62 46 78 24 98 18 > S 98 18 88 38 92 50 > S 92 50 90 66 98 84 > S 98 84 78 76 62 56 > S 62 56 46 68 24 66 8 50|21
Puffed-up fish|A spiky ball with a tail.|Spiky body:y:Z 44 50 28 35 18|Tail:o:L 73 50 96 34 90 50 96 66 73 50
Worm at the window|Up from the mud to say hello.|Mound:n:O 50 90 38 18|Worm:p:S 42 80 40 46 48 24 66 16 80 26 78 38 66 36 58 38 58 56 60 80|21
Deep-sea angler|It carries its own lamp.|Lamp:y:S 42 26 34 8 16 6 10 14 > *C 10 14 6|Fish and teeth:d:S 6 52 20 32 44 26 68 38 78 48 > L 78 48 96 34 96 72 78 58 > S 78 58 60 78 34 80 10 70 > L 10 70 16 60 22 68 28 58 34 66 40 56 6 52|21
Grinning frog|The eyes are bumps on the outline.|Big smile::S 22 54 34 66 50 70 66 66 78 54|Head and eyes:g:~S 50 32 58 32 > S 58 32 62 16 76 14 84 26 78 38 > S 78 38 90 56 76 80 50 84|21
Snapping crocodile|Zigzag back, zigzag teeth.|Teeth:w:L 6 60 12 68 18 60 24 68 30 60 36 68 42 60|Crocodile:g:S 4 58 10 48 34 46 38 36 48 40 > zig 48 40 78 50 4 7 > S 78 50 90 58 98 74 > S 98 74 84 72 76 70 > L 76 70 76 82 66 82 64 70 54 70 54 82 44 82 42 60 4 58|21
Curled chameleon|Its tail is a spiral.|Eye:+y:C 24 40 6|Body and curled tail:g:S 6 48 18 26 32 18 44 28 66 32 78 46 84 62 > S 84 62 84 78 70 82 60 74 66 66 74 72 > S 74 72 72 60 60 62 36 60 22 58 6 48|21
Long-necked dinosaur|Head up in the trees.|Smile::S 8 28 14 31 20 28|Dinosaur:g:S 6 24 18 12 30 20 32 40 50 42 72 48 98 78 > S 98 78 84 74 74 68 > L 74 68 74 90 62 90 60 74 44 74 42 90 30 90 30 66 > S 30 66 22 48 20 34 8 32 6 24|21
Plate-backed dinosaur|A saw along its back.|Smile::S 8 62 14 65 20 62|Dinosaur:t:S 4 58 14 48 24 48 > zig 24 48 78 50 5 14 > S 78 50 88 60 99 62 > S 99 62 88 72 76 70 > L 76 70 76 88 64 88 62 74 40 74 38 88 26 88 26 70 > S 26 70 12 70 4 58|21
Tiny-armed dinosaur|Huge jaw, silly little arms.|Tiny arm::S 50 48 40 52 42 58|Dinosaur:o:S 12 20 28 8 48 12 56 32 74 54 98 60 > S 98 60 84 72 72 72 > L 72 72 72 94 58 94 60 78 50 78 48 94 36 94 38 70 > S 38 70 36 50 40 38 > L 40 38 18 38 28 30 12 28 12 20|21
Loch monster|Humps in, humps out.|Water::V 2 80 98 2.5 5|Monster::S 12 76 18 46 10 34 6 26 18 18 30 28 28 50 30 76 > S 30 76 42 50 56 76 > S 56 76 66 58 78 76 > S 78 76 86 62 96 60|21
Reaching giraffe|A neck like a crane.|Tail::S 82 56 90 64 88 76|Giraffe:y:S 10 24 18 16 28 14 > L 28 14 30 4 34 14 > S 34 14 40 26 48 48 > S 48 48 66 46 82 54 > L 82 54 80 94 72 94 70 70 52 70 50 94 42 94 40 66 > S 40 66 34 44 26 30 12 32 10 24|21
Horse with a wavy mane|A long nose and wind in the hair.|Mane::S 50 16 66 18 60 28 76 32 68 42 84 48 76 58 90 66|Head and neck:n:S 42 26 26 44 12 62 16 74 28 74 44 60 50 68 40 94 > L 40 94 86 94 > S 86 94 78 54 62 28 50 20 > L 50 20 46 6 42 26|21
Unicorn profile|Just add a horn.|Horn:+y:L 32 26 14 0 40 20 32 26|Head and mane:w:S 34 24 24 42 10 60 14 72 26 72 42 58 48 66 38 94 > L 38 94 84 94 > S 84 94 92 76 84 66 > S 84 66 90 52 80 44 > S 80 44 82 30 68 26 > S 68 26 60 14 48 18 34 24|21
Two-humped camel|Up, down, up, down.|Tail::S 86 50 94 58 92 70|Camel:s:S 6 28 14 20 26 24 30 42 38 46 > S 38 46 44 26 54 42 > S 54 42 64 24 74 42 > S 74 42 82 44 86 56 > L 86 56 84 92 76 92 74 68 48 68 46 92 38 92 36 62 > S 36 62 24 54 20 34 8 36 6 28|21
Curly llama|Loops of wool and a long neck.|Smile::S 16 26 21 30 26 26|Llama:w:S 14 30 14 20 22 18 > L 22 18 26 6 32 18 > S 32 18 38 34 38 48 > bumps 38 48 84 50 5 7 > L 84 50 84 92 76 92 74 72 46 72 44 92 36 92 34 68 > S 34 68 26 50 24 34 14 30|21
Woolly sheep|Bumps for wool, straight lines for legs.|Face:k:U 20 40 190 28 18|Wool and legs:w:bumps 34 68 26 42 2 7 > bumps 26 42 48 26 2 7 > bumps 48 26 74 30 2 7 > bumps 74 30 86 50 2 7 > bumps 86 50 76 70 2 7 > L 76 70 76 90 68 90 68 71 44 71 44 90 36 90 34 68|21
Friendly cow|Ears out, horns up.|Pink nose:+p:C 50 70 17 11|Head, ears and horns:w:~S 50 22 60 24 > S 60 24 72 18 74 6 > S 74 6 80 20 68 32 > S 68 32 86 28 92 38 82 46 68 44 > S 68 44 70 66 66 82 50 84|21
Moose antlers|Like two big open hands.|Long face:n:~S 50 42 60 44 60 60 66 78 60 90 50 92|Antlers:s:S 44 42 28 40 14 32 > L 14 32 2 20 14 22 12 8 24 18 28 6 36 20 > S 36 20 40 32 50 38 60 32 64 20 > L 64 20 72 6 76 18 88 8 86 22 98 20 86 32 > S 86 32 72 40 56 42|21
Cuddly bear face|Ears and head in a single line.|Muzzle and nose:+c:S 50 56 42 52 50 48 58 52 50 56 > *S 50 56 64 60 60 72 50 74 40 72 36 60 50 56|Head and ears:n:~S 50 24 62 26 > S 62 26 68 12 84 16 84 32 76 38 > S 76 38 84 58 72 78 50 84|21
Polar bear on ice|A slope with a nose.|Ice:l:L 2 86 98 86 86 98 14 98 2 86|Bear:w:S 6 48 18 38 > L 18 38 22 30 28 34 > S 28 34 52 28 80 32 92 52 90 84 > L 90 84 76 84 > S 76 84 74 68 48 68 46 84 > L 46 84 32 84 > S 32 84 32 66 22 58 8 56 6 48|21
Koala nose|Huge ears, huger nose.|Nose:+k:S 50 40 42 48 42 64 50 68 58 64 58 48 50 40|Head and ears:e:~S 50 24 64 28 > S 64 28 72 10 92 14 96 34 84 48 74 46 > S 74 46 76 70 64 82 50 84|21
Cheeky monkey|A heart shape makes the face.|Heart-shaped face:+s:S 50 36 40 28 30 38 36 52 30 64 38 76 50 78 62 76 70 64 64 52 70 38 60 28 50 36|Head and ears:n:~S 50 16 70 22 80 40 > S 80 40 92 36 96 48 90 58 80 56 > S 80 56 74 78 62 86 50 86|21
Sunny lion|The nose joins on to the chin.|Face and nose:y:*A 50 50 23 23 180 360 > L 50 73 50 60 42 50 58 50 50 60|Mane:o:K 50 50 28 14 10|21
Sharp-eared fox|All points and angles.|Cheek line::S 20 48 40 56 50 84 60 56 80 48|Head and ears:o:~L 50 32 62 32 82 8 88 46 50 88|21
Fox asleep|The tail is its blanket.|Closed eye::S 28 62 33 66 38 62|Curled-up fox:o:S 46 74 20 70 > L 20 70 10 74 18 58 > S 18 58 18 46 > L 18 46 26 34 32 44 > S 32 44 52 22 80 32 92 58 80 80 50 90 26 84 46 74 > S 46 74 66 74 74 60|21
Howling wolf|Nose up to the moon.|Moon:y:C 78 26 16|Wolf:e:S 18 32 26 8 > L 26 8 32 22 > S 32 22 40 30 46 36 > L 46 36 60 34 54 46 > S 54 46 66 66 72 96 > L 72 96 26 96 > S 26 96 34 70 26 48 18 32|21
Bushy-tailed squirrel|The tail starts with a curl.|Tail:n:S 60 84 78 78 90 52 82 24 62 16 54 30 66 36 72 48 62 62|Squirrel:s:S 14 42 26 28 36 30 > L 36 30 38 16 46 32 > S 46 32 44 46 58 62 62 86 > L 62 86 30 88 > S 30 88 32 72 30 58 > S 30 58 18 56 14 42
Prickly hedgehog|Zigzag, zigzag, then a smooth face.|Eye and smile::S 18 72 24 78 30 73|Spines and face:n:S 32 82 14 82 4 76 18 62 32 54 > zig 32 54 48 32 2 9 > zig 48 32 76 34 3 9 > zig 76 34 92 58 3 9 > zig 92 58 90 82 2 8 > L 90 82 32 82|21
Swooping bat|An umbrella with ears.|Fangs:+w:L 44 48 47 56 50 48 53 56 56 48 44 48|Wings and ears:k:~S 50 32 54 32 > L 54 32 60 18 62 36 > S 62 36 78 22 98 30 > S 98 30 90 44 90 60 > S 90 60 78 52 72 66 > S 72 66 62 60 50 78|21
Dangling spider|Zigzag legs all the way round.|Thread and body:k:L 50 2 50 46 > *C 50 60 13 14|Eight legs::Z 50 60 17 37 8 22|21
Looping caterpillar|Humps along a leaf.|Face:g:C 18 60 13|Body:d:bumps 28 68 96 68 4 11 > L 96 68 28 68
Grasshopper knees|Its knee is higher than its head.|Back leg::L 56 58 76 22 88 78 96 78|Body and feeler:g:S 46 12 28 22 18 40 > *S 18 40 8 54 22 64 60 62 96 46 > *S 96 46 60 42 34 38 18 40|21
Darting dragonfly|Four thin loops and a needle.|Head and body:!t:*C 50 22 8 > *S 50 30 56 44 52 62 50 98 > *S 50 98 48 62 44 44 50 30|Wings:l:U 56 38 72 42 14 > U 56 46 104 38 13 > L 56 46 44 46 > U 44 46 -104 38 13 > U 44 38 -72 42 14|21
Bouncing kangaroo|A big tail for balance.|Pouch::S 40 60 50 72 62 62|Kangaroo:a:S 18 26 28 16 34 16 > L 34 16 38 2 44 18 > S 44 18 46 30 60 44 72 62 98 78 > S 98 78 78 82 70 80 > L 70 80 66 92 34 92 42 82 > S 42 82 36 66 36 48 > S 36 48 26 56 26 46 34 36 > S 34 36 20 34 18 26|21
Grumpy rhino|Two horns lead the way.|Ear::S 62 30 64 14 72 28|Rhino head:e:S 26 46 14 34 10 12 > S 10 12 28 26 36 38 > L 36 38 42 24 48 34 > S 48 34 66 28 90 36 > L 90 36 90 84 > S 90 84 64 82 52 74 24 76 14 62 26 46|21
Hatching chick|Out it pops.|Cracked shell:w:S 20 54 24 84 50 96 76 84 80 54 > L 80 54 70 62 60 52 50 63 40 52 30 62 20 54|Chick and tuft:y:S 28 58 24 34 38 20 48 20 > L 48 20 42 8 50 14 58 8 52 20 > S 52 20 72 26 76 42 72 58
Nest of eggs|Three eggs peeking out.|Nest:n:S 10 52 20 78 50 88 80 78 90 52 > S 90 52 50 62 10 52|Eggs:l:bumps 20 54 80 54 3 14
Bird on a wire|A quick rest.|Wire::S 0 74 50 80 100 72|Bird:k:L 32 40 22 45 33 48 > S 33 48 36 68 50 78 > L 50 78 66 96 72 90 64 72 > S 64 72 68 52 56 34 42 30 32 40|21
Swooping swallow|Scissors for a tail.|Red throat:+r:S 22 38 32 40 34 48 24 46 22 38|Swallow:b:L 8 42 18 36 > S 18 36 28 28 42 34 > S 42 34 56 14 86 6 > S 86 6 72 28 62 46 > L 62 46 96 62 70 62 84 90 52 62 > S 52 62 44 84 26 96 > S 26 96 32 74 34 56 > S 34 56 24 50 8 42|21
Soft feather|A leaf shape with a snip.|Quill::S 14 94 40 60 62 38 76 18|Feather:l:S 26 78 24 48 46 22 84 6 > S 84 6 86 36 70 58 > L 70 58 58 58 64 66 > S 64 66 46 80 26 78|21
Cat in a box|If it fits, it sits.|Box:s:L 8 56 14 94 86 94 92 56 8 56|Cat:e:S 26 55 26 34 > L 26 34 24 14 40 26 > S 40 26 50 24 60 26 > L 60 26 76 14 74 34 > S 74 34 74 55
Fish in a bowl|Give it room to swim.|Fish:+o:S 70 44 52 62 36 66 26 56 36 46 52 50 70 68 > L 70 68 70 44|Glass bowl:l:S 34 14 26 18 30 24 > S 30 24 6 46 12 78 34 92 > L 34 92 66 92 > S 66 92 88 78 94 46 70 24 > S 70 24 74 18 66 14 > L 66 14 34 14|21
Whale tail|All you see before it dives.|Water::V 4 86 96 3 4|Tail:b:~S 50 24 62 12 78 14 94 6 > S 94 6 88 30 66 42 > S 66 42 60 60 62 82|21
Curled shrimp|A comma with whiskers.|Whiskers::S 6 10 14 26 24 36 > S 24 36 20 20 22 4|Shrimp:p:S 22 40 38 22 66 20 86 42 82 70 62 84 > L 62 84 50 98 42 84 48 74 > S 48 74 62 68 66 54 56 44 42 50 28 50 22 40|21
Clam with a pearl|Open wide.|Pearl:+w:C 72 54 8|Clam:p:S 8 52 20 20 56 10 88 24 95 40 > S 95 40 56 42 8 52 > S 8 52 56 66 95 68 > S 95 68 82 88 46 94 18 80 8 52|21
Dipping pelican|A beak like a bucket.|Big beak:y:L 36 26 2 46 > S 2 46 18 64 34 54 40 38|Body:w:S 36 26 46 12 58 20 54 40 62 48 96 50 > S 96 50 80 74 54 80 38 66 46 48 40 38|21
Round kiwi bird|A pear with a drinking straw.|Long beak::S 26 38 14 52 2 74|Body and legs:n:S 26 38 28 24 42 24 50 36 74 34 90 56 78 76 62 80 > L 62 80 62 94 50 94 58 92 58 80 > S 58 80 40 72 42 52 32 46 26 38|21
Strutting turkey|Bumps at the back.|Head and body:n:S 26 30 30 16 42 18 42 36 56 52 62 72 46 84 28 76 24 56 32 42 30 34 > L 30 34 14 34 26 30|Tail feathers:o:S 44 40 48 24 > bumps 48 24 78 22 3 8 > bumps 78 22 92 50 3 8 > bumps 92 50 80 76 3 8 > S 80 76 70 74 62 72
Lazy slug|A snail that forgot its house.|Feelers::L 10 26 18 42 26 26|Slug:g:S 14 44 26 42 34 60 58 48 78 58 97 80 > L 97 80 22 80 > S 22 80 10 66 14 44|21
Swimming narwhal|A whale with a sword.|Long tusk:y:L 22 44 0 6 30 38|Narwhal:l:S 16 58 22 42 40 34 64 44 80 54 > S 80 54 86 40 80 28 > S 80 28 92 34 99 30 > S 99 30 98 52 84 74 58 82 30 78 16 58|21
Striped angelfish|Fins up, fins down.|Stripe::S 42 34 48 50 42 66|Angelfish:y:L 8 50 38 30 > S 38 30 56 20 66 2 > S 66 2 66 26 66 42 > L 66 42 90 32 82 50 90 68 66 58 > S 66 58 66 76 66 98 > S 66 98 56 80 38 70 > L 38 70 8 50|21
Swimming sea turtle|Four paddles round a plate.|Shell:+d:C 50 54 21 25|Head and paddles:g:~S 50 6 60 12 58 26 > S 58 26 70 34 > S 70 34 86 34 98 56 > S 98 56 84 54 74 52 > S 74 52 74 70 68 76 > S 68 76 78 84 76 94 > S 76 94 64 88 58 82 > S 58 82 54 84 50 92|21
`);

two('Two lines: food', `
Apple with a stalk|A round heart with a dip.|Stalk and leaf:g:S 50 30 49 20 54 10 > *T 54 10 80 26 13|Apple:r:S 50 30 32 20 16 36 20 66 38 88 50 83 62 88 80 66 84 36 68 20 50 30|21
Bitten apple|One big bite makes the shape.|Stalk::S 48 30 48 18 56 8|Apple:g:S 48 30 30 20 14 36 18 66 36 88 48 83 60 88 74 76 80 66 > S 80 66 66 64 66 54 > S 66 54 62 44 74 38 > S 74 38 70 24 48 30|21
Pear in one curve|Small on top, round below.|Leaf and stalk:g:S 50 16 50 8 56 2 > *T 56 2 100 26 12|Pear:g:~S 50 14 60 22 64 42 78 60 74 82 50 92|21
Single banana|A smile with a stub at each end.|Long line::S 25 24 34 50 54 66 80 72|Banana:y:L 18 12 28 10 > S 28 10 30 24 40 44 58 58 84 64 > L 84 64 90 72 84 80 > S 84 80 52 82 26 62 16 34 18 12|21
Pair of cherries|Both cherries and both stalks in one go.|Leaf:!g:T 56 12 100 34 17|Cherries and stalks:r:S 56 12 42 28 32 50 > *C 32 66 16 > S 32 50 48 34 56 12 > S 56 12 62 30 68 46 > *C 68 62 16|21
Dotless strawberry|A heart in a leafy hat.|Leafy hat:g:L 50 32 36 40 34 28 20 26 38 20 50 8 62 20 80 26 66 28 64 40 50 32|Berry:r:S 32 26 18 38 26 66 50 92 74 66 82 38 68 26|21
Lemon with a leaf|An oval with a nose.|Leaf:g:T 66 26 40 28 14|Lemon:y:B 8 54 20 44 36 28 60 26 78 40 92 50 80 62 64 76 40 78 20 66|21
Orange with a leaf|The simplest fruit there is.|Leaf:g:T 50 20 66 32 16|Orange:o:C 50 54 34|21
Citrus wheel|Spokes made from one zigzag star.|Segments::L 50 22 50 78 70 72 30 28 24 40 76 60 78 44 22 56 30 72 70 28|Peel:o:C 50 50 36|21
Lime half-moon|A slice for the side of a glass.|Inner edge:+g:I 50 38 32 32|Peel:d:I 50 32 44 46|21
Bunch of grapes|Bumps down the sides, then bumps inside.|Stalk and leaf:g:S 50 22 50 12 56 4 > *T 56 4 80 28 18|Grapes:v:*bumps 24 30 76 30 3 9 > *bumps 76 30 50 92 4 7 > *bumps 50 92 24 30 4 7 > L 24 30 32 46 > bumps 32 46 68 46 3 -8 > L 68 46 60 64 > bumps 60 64 40 64 2 8|21
Leafy pineapple|A spiky crown on an egg.|Spiky leaves:g:L 38 42 14 28 34 28 24 8 42 22 50 0 58 22 76 8 66 28 86 28 62 42|Body and pattern:y:*S 38 45 26 58 30 84 50 96 70 84 74 58 62 45 50 43 38 45 > L 38 45 72 68 50 94 28 68 62 45
Triangle of watermelon|A tent with a curved floor.|Rind:g:S 8 66 28 76 50 79 72 76 92 66 > L 92 66 94 76 > S 94 76 72 88 50 91 28 88 6 76 > L 6 76 8 66|Red part:r:S 14 68 32 36 50 6 > S 50 6 68 36 86 68|21
Peach with a seam|A crease and a leaf.|Leaf:!g:T 50 24 58 34 17|Peach and seam:a:*C 50 56 34 32 > S 50 24 36 44 44 72|21
Cut avocado|A ball in a boat.|Round stone:+n:C 50 64 14|Avocado:g:~S 50 8 64 18 78 56 70 84 50 94|21
Mango cheek|A lopsided egg.|Stalk and leaf:g:S 62 16 66 8 74 6 > *T 74 6 130 34 14|Mango:o:B 62 16 84 30 84 60 62 84 34 86 14 66 20 40 40 20|21
Ripe fig|A drop with a stripe or two.|Two stripes::S 46 26 32 46 32 72 > S 32 72 46 56 50 28|Fig:v:S 48 6 54 6 58 24 80 46 80 74 50 92 20 74 20 46 44 24 48 6|21
Crunchy carrot|A long triangle with wild hair.|Leafy top:g:L 42 34 26 14 40 20 38 2 50 18 62 2 60 20 74 14 58 34 42 34|^Carrot and lines:o:*S 34 37 50 36 66 37 58 64 50 96 > *S 50 96 42 64 34 37 > L 34 37 38 50 50 50
Pink radish|A ball with a rat's tail.|Radish and root:m:*C 50 58 24 22 > S 50 36 30 58 48 80 > S 48 80 50 90 44 99|Leaves:g:U 50 34 -26 34 15 > U 50 34 26 34 15
Red onion|Two strokes and nobody cries.|Curved layers::S 48 24 30 40 32 68 48 84 > S 48 84 64 74 66 44 52 24|Onion and sprout:m:S 46 6 46 20 22 40 16 62 36 84 50 86 64 84 84 62 78 40 54 20 58 4|21
Garlic bulb|A little bag tied at the top.|Cloves::S 49 32 34 52 48 86 > S 48 86 66 52 51 32|Bulb:w:S 44 8 45 28 22 46 16 70 36 86 50 88 64 86 84 70 78 46 55 28 56 8 > L 56 8 44 8|21
Baked potato|Cross on top, steam to follow.|Steam::S 50 34 42 24 56 16 48 4|Potato and cut:s:*B 50 40 78 42 94 60 80 80 50 86 20 80 6 60 22 42 > L 50 40 40 60 62 58|21
Squashed tomato|A fat ball with a star.|Green star:g:Z 50 28 5 18 5|Tomato:r:C 50 58 40 32|21
Fiery chilli|A hook with a cap.|Cap and stalk:g:S 22 8 26 18 22 28 > *S 22 28 32 18 46 28 > *S 46 28 36 36 22 28|Chilli:r:S 22 30 24 56 48 82 88 88 > S 88 88 60 66 50 48 47 30|21
Chubby pepper|Three bumps top and bottom.|Stalk:g:S 44 32 46 20 38 10 > L 38 10 48 6 > S 48 6 56 18 56 32|Pepper:y:S 44 32 28 22 14 38 18 66 28 90 40 86 50 92 60 86 72 90 82 66 86 38 72 22 56 32|21
Glossy aubergine|A purple drop in a hat.|Hat and stalk:g:L 44 6 52 6 54 18 72 34 58 32 50 42 42 32 28 34 46 18 44 6|Aubergine:v:S 32 34 28 60 26 82 50 94 74 82 72 60 68 34|21
Corn in its husk|Two leaves hold it.|Husk:g:S 50 96 26 84 20 46 > S 20 46 36 58 50 80 > S 50 80 64 58 80 46 > S 80 46 74 84 50 96|Corn and grid:y:*S 38 52 38 26 50 6 62 26 62 52 > L 62 52 39 30 60 20 38 44 62 38
Open pea pod|A canoe full of friends.|Peas:!g:loops 24 52 76 52 8 4|Pod:d:S 4 44 30 72 50 78 70 72 96 44 > S 96 44 70 48 50 50 30 48 4 44|21
Tiny broccoli tree|A cloud on a trunk.|Bushy top:d:bumps 28 56 14 40 1 9 > bumps 14 40 28 20 1 10 > bumps 28 20 50 12 1 10 > bumps 50 12 72 20 1 10 > bumps 72 20 86 40 1 10 > bumps 86 40 72 56 1 9 > L 72 56 28 56|Stalk:g:S 40 56 42 76 36 92 > L 36 92 64 92 > S 64 92 58 76 60 56
Celery stick|Dip it in something.|Ribs::L 44 90 44 34 50 34 50 90 56 90 56 34|Celery:g:S 38 94 38 34 26 24 > bumps 26 24 40 8 2 5 > bumps 40 8 62 8 2 6 > bumps 62 8 76 24 2 5 > S 76 24 62 34 62 94 > L 62 94 38 94|21
Spring onion|White at one end, wild at the other.|Roots::L 44 88 38 98 47 90 50 100 53 90 62 98 56 88|Onion and leaves:g:S 44 88 38 76 46 62 44 40 24 8 > S 24 8 40 22 49 36 > S 49 36 50 18 56 2 > S 56 2 56 20 54 36 > S 54 36 62 22 78 10 > S 78 10 60 40 54 62 62 76 56 88|21
Cauliflower cloud|A cloud in a leafy collar.|Leafy collar:g:S 50 94 18 86 10 46 > S 10 46 30 54 50 74 > S 50 74 70 54 90 46 > S 90 46 82 86 50 94|Cloud:c:bumps 20 52 24 28 2 6 > bumps 24 28 50 14 2 7 > bumps 50 14 76 28 2 7 > bumps 76 28 80 52 2 6
Butternut squash|A bell with a big round bottom.|Stalk:n:P 42 14 44 4 56 2 58 14|Squash:a:~S 50 12 66 16 66 42 82 62 78 86 50 94|21
Toast slice|A square with two bumps.|Butter pat:+y:R 38 48 24 18|Toast:s:~S 50 18 74 16 86 30 78 44 > L 78 44 78 88 50 88|21
Farmhouse loaf|Slash the top.|Slashes::S 28 40 36 48 32 58 > S 32 58 46 38 54 46 > S 54 46 58 54 54 60 > S 54 60 66 40 74 48 72 58|Loaf:s:S 12 80 8 60 14 40 34 28 66 28 86 40 92 60 88 80 > L 88 80 12 80|21
Buttery croissant|A crescent with folds.|Folds::S 38 58 28 42 38 30 > S 38 30 48 44 44 54 > S 44 54 52 42 60 30 > S 60 30 72 42 62 58|Croissant:s:S 6 74 14 46 36 28 64 28 86 46 94 74 > S 94 74 78 68 66 56 50 52 34 56 22 68 6 74|21
Pretzel on a plate|Twist the rope without lifting.|Twisted rope::S 26 84 42 64 64 54 82 36 74 14 58 18 50 36 42 18 26 14 18 36 36 54 58 64 74 84|Plate:s:C 50 50 46|21
Crusty baguette|Three slashes on a stick.|Slashes::L 28 62 38 72 44 50 54 60 60 36 70 46|Baguette:s:B 8 80 16 62 40 42 72 16 90 12 90 28 66 54 40 78 18 90|21
Ring bagel|A circle with a hole.|Hole:+w:C 50 48 11 9|Bagel:s:C 50 50 38 34|21
Dripping doughnut|The icing has a wavy edge.|Icing and hole:p:*S 50 14 78 24 84 46 74 62 62 56 52 70 40 60 28 66 16 48 24 24 50 14 > L 50 14 50 36 > C 50 44 10 8|Dough:s:C 50 50 40 38
Bitten cookie|Somebody could not wait.|Chocolate swirl::S 34 40 42 34 44 42 > S 44 42 40 58 52 62 > S 52 62 62 58 56 50 > S 56 50 58 36 48 32|Cookie:s:S 72 24 56 10 28 16 12 42 20 74 48 90 78 78 88 54 > S 88 54 78 54 74 44 > S 74 44 64 42 66 32 > S 66 32 64 26 72 24|21
Gingerbread outline|Arms out, legs out, one line.|Smile::S 42 22 50 29 58 22|Body:n:~S 50 6 66 14 66 30 58 36 > S 58 36 86 38 88 50 66 54 > S 66 54 68 72 78 88 62 94 50 76|21
Wedge of cake|Three sides and a squiggle.|Creamy middle::V 12 62 88 3 5|Slice and top:p:L 10 42 72 16 > S 72 16 88 26 90 40 > L 90 40 10 42 10 80 90 78 90 40|21
Cherry cupcake|A cloud in a paper cup.|Icing and cherry:p:S 18 56 14 44 28 36 > S 28 36 28 22 47 19 > A 50 13 7 7 205 310 > S 53 19 72 22 72 36 > S 72 36 86 44 82 56 > L 82 56 18 56|Paper case:b:L 24 57 34 92 66 92 76 57
Birthday muffin|One candle to blow out.|Candle and flame:y:L 46 35 46 16 50 16 > Q 50 14 0 18 10 > L 50 16 54 16 54 35|Muffin:n:S 22 60 10 48 26 39 50 36 74 39 90 48 78 60 > L 78 60 70 92 30 92 22 60 78 60|21
Two-layer cake|Icing first, then a big box.|Dripping icing:p:L 14 30 86 30 > S 86 30 88 44 84 48 > bumps 84 48 16 48 4 8 > S 16 48 12 44 14 30|Cake:c:L 17 48 17 84 83 84 83 48
Pie with steam|A frilly crust on a dish.|Steam::S 40 28 34 20 44 12 38 2|Pie:s:S 14 56 28 34 50 30 72 34 86 56 > L 86 56 96 56 > zig 96 56 4 56 8 6 > L 4 56 18 84 82 84 94 58|21
Ice cream scoop|A ball on a cone.|Scoop with drips:p:S 22 48 18 24 50 8 82 24 78 48 > bumps 78 48 22 48 4 8|Cone:s:L 28 50 50 98 72 50
Whippy cone|A swirl with steps up the side.|Swirl:c:S 28 56 16 48 26 40 > S 26 40 22 30 34 26 > S 34 26 34 14 50 2 > S 50 2 52 12 64 16 66 26 > S 66 26 80 32 74 40 > S 74 40 84 48 72 56 > L 72 56 28 56|Cone:s:L 28 58 44 98 56 98 72 58
Rounded lolly|A thumb on a stick.|Lolly:r:S 28 66 28 26 50 6 72 26 72 66 > L 72 66 28 66|Stick:s:L 44 67 44 92 > S 44 92 50 97 56 92 > L 56 92 56 67
Bitten ice lolly|Too cold for front teeth.|Lolly:b:S 26 66 26 24 46 8 > bumps 46 8 74 30 3 -5 > L 74 30 74 66 26 66|Stick:s:X 44 68 12 28 5
Swirl lollipop|The spiral becomes the stick.|Swirl and stick:p:*W 50 34 26 3.5 > S 50 60 50 80 50 98|Bow:y:L 50 68 32 58 32 78 50 68 68 58 68 78 50 68
Twisted sweet|A ball with two frills.|Stripes::S 42 34 52 50 42 66 > S 42 66 56 68 62 50 56 32|Sweet and wrapper:p:S 32 42 50 30 68 42 > L 68 42 90 28 86 50 90 72 68 58 > S 68 58 50 70 32 58 > L 32 58 10 72 14 50 10 28 32 42|21
Peppermint cane|A hook with a slanting zigzag.|Stripes::L 40 92 52 82 40 74 52 64 40 56 52 46 40 38 52 30|Cane:r:S 40 96 40 34 48 14 64 6 80 14 84 36 > L 84 36 72 38 > S 72 38 70 24 62 18 54 24 52 38 52 96 > L 52 96 40 96|21
Candyfloss cloud|Fluff on a stick.|Pink fluff:p:K 50 36 24 9 9|Paper stick:w:L 43 66 50 99 57 66
Bar of chocolate|One line makes all the squares.|Squares::L 14 50 86 50 86 30 62 30 62 70 38 70 38 30|Bar:n:X 14 30 72 40 3|21
Wobbly jelly|A castle that shakes.|Plate:l:C 50 82 46 8|Jelly:r:S 16 78 24 44 30 24 > bumps 30 24 70 24 3 7 > S 70 24 76 44 84 78|21
Tall sundae|A glass of everything.|Ice cream and cherry:p:S 24 40 16 26 32 18 47 18 > A 50 12 7 7 205 310 > S 53 18 68 18 84 26 76 40 > L 76 40 24 40|Glass:l:L 20 43 80 43 > S 80 43 72 66 54 76 > L 54 76 54 88 70 96 30 96 46 88 46 76 > S 46 76 28 66 20 43
Sunny fried egg|A splat with a sun in it.|Yolk:+y:C 46 48 15|Runny white:w:B 14 34 34 18 58 24 78 16 92 40 82 58 88 78 64 80 44 90 26 74 8 62|21
Egg in a cup|Tap the top.|Egg:s:S 28 47 30 24 50 6 70 24 72 47 > L 72 47 28 47|Egg cup:b:L 18 50 82 50 > S 82 50 72 70 56 74 > L 56 74 58 84 74 94 26 94 42 84 44 74 > S 44 74 28 70 18 50
Wavy bacon|A ribbon from the frying pan.|Stripe::S 12 44 26 34 40 48 54 40 68 52 88 44|Bacon:r:S 8 30 24 22 40 36 56 26 72 40 92 30 > L 92 30 90 64 > S 90 64 70 70 56 58 40 66 24 54 8 62 > L 8 62 8 30|21
Hot dog in a bun|Two smiles and a wiggle.|Mustard wiggle::V 16 46 84 5 5|Sausage and bun:o:S 14 56 4 46 14 36 50 32 86 36 96 46 86 56 > S 86 56 88 72 50 78 12 72 14 56 > S 14 56 50 60 86 56|21
Stacked burger|A dome on a brick.|Top bun and lettuce:s:S 10 46 16 18 50 10 84 18 90 46 > zig 90 46 10 46 7 8|^Burger and bottom bun:n:L 12 58 88 58 88 68 12 68 > S 12 68 16 84 50 88 84 84 88 68 > L 88 68 12 68 12 58
Droopy pizza slice|The cheese always wins.|Crust:s:X 10 10 80 16 8|Melting cheese:y:L 18 26 40 66 > S 40 66 38 82 45 78 > S 45 78 50 98 56 76 > S 56 76 62 80 60 66 > L 60 66 82 26|21
Whole pizza cut|All the slices from one line.|Cuts::L 50 12 50 88 78 76 22 24 12 50 88 50 78 24 22 76|Pizza:y:C 50 50 40|21
Folded taco|A half moon with a frilly edge.|Shell:y:S 8 80 14 50 50 36 86 50 92 80 > L 92 80 8 80|Filling:g:bumps 14 47 28 27 2 6 > bumps 28 27 72 27 3 8 > bumps 72 27 86 47 2 6
Rolled burrito|Tucked in like a baby.|Foil:e:zig 24 56 76 56 4 7 > L 76 56 70 94 30 94 24 56|Tortilla and filling:c:L 25 56 25 24 > bumps 25 24 75 24 4 9 > L 75 24 75 56
Cone of chips|Straight lines, lots of them.|Paper cone:r:L 18 48 50 98 82 48 > S 82 48 50 60 18 48|Chips:y:L 22 49 14 20 24 18 32 48 34 10 44 8 46 50 52 4 62 6 60 50 72 14 82 18 76 49
Triangle sandwich|Crusts on or crusts off?|Top slice:c:L 8 46 60 12 92 46 8 46 8 54 92 54 92 46|Lettuce and bottom slice:g:zig 92 61 8 61 7 -5 > L 8 61 8 72 92 72 92 61
Slab of cheese|A wedge with a hole.|Hole:+a:C 40 64 10 8|Cheese:y:L 8 48 70 20 92 42 8 48 8 82 92 76 92 42|21
Sushi drum|A circle in a circle, then down.|Fish in the middle:+o:S 38 34 48 26 62 30 60 40 46 42 38 34|Rice and seaweed:k:S 12 34 28 16 72 16 88 34 > S 88 34 72 52 28 52 12 34 > L 12 34 12 74 > S 12 74 28 90 72 90 88 74 > L 88 74 88 34|21
Rice triangle|A mountain with a black door.|Seaweed:+k:L 36 60 64 60 64 88 36 88 36 60|Rice ball:w:~S 50 10 62 16 88 70 82 88 50 88|21
Steaming noodle bowl|Slurp loudly.|Bowl:r:L 8 48 92 48 > S 92 48 84 78 62 90 > L 62 90 38 90 > S 38 90 16 78 8 48|Noodles and steam:y:*bumps 14 45 60 45 3 9 > S 60 45 74 36 66 26 78 18 70 4
Spaghetti twirl|A fork with a nest on it.|Pasta:y:W 50 70 26 4.25|Fork:e:L 40 44 34 4 40 4 42 20 47 20 47 2 53 2 53 20 58 20 60 4 66 4 60 44
Chicken drumstick|A club with a bone.|Bone:w:S 60 60 76 76 > S 76 76 88 72 90 82 > S 90 82 98 86 90 94 > S 90 94 80 98 76 90 > S 76 90 78 84 70 82 54 66|Meat:n:S 62 58 46 72 22 62 10 36 22 12 48 12 64 32 62 58|21
Kebab stick|Three bites on a skewer.|Skewer end::L 4 96 22 78|^Pieces and tip:o:*C 32 68 13 > S 32 55 44 52 54 35 > *C 54 47 12 > S 54 35 64 30 72 18 > *C 72 28 10 > L 72 18 94 4|21
Fish and tail on a plate|Dinner in two strokes.|Fish:+b:S 78 38 56 58 34 62 18 50 34 38 56 42 78 62 > L 78 62 78 38|Plate:w:C 50 50 48 32|21
Teacup with a handle|The handle grows out of the cup.|Saucer:l:C 48 88 42 7|Cup and handle:t:L 14 34 74 34 > S 74 34 94 36 90 56 68 62 > S 68 62 60 76 48 80 > L 48 80 38 80 > S 38 80 18 66 14 34|21
Steaming mug|One line for the mug, one for the steam.|Steam::S 34 30 26 20 40 14 34 2 > S 34 2 50 10 46 20 54 30|Mug:r:L 16 36 16 90 68 90 68 78 > S 68 78 94 76 94 50 68 48 > L 68 48 68 36 16 36|21
Little teapot|Spout, lid and handle, all joined.|Heart on the side:+r:heart 48 74 11 0|Teapot:b:S 24 60 8 40 4 32 > S 4 32 18 30 28 42 40 34 > L 40 34 46 28 > S 46 28 44 20 54 20 52 28 > L 52 28 60 34 > S 60 34 74 44 94 40 92 64 74 70 > S 74 70 62 86 34 86 24 60|21
Glass with a straw|The straw bends at the top.|Straw::L 46 34 56 6 74 2|Glass and juice:o:L 22 18 28 94 72 94 78 18 > L 78 18 76 34 > S 76 34 50 40 24 34|21
Stemmed glass|A bowl on a very thin leg.|Drink:p:S 26 34 40 30 60 38 74 34 > S 74 34 68 50 50 56 32 50 26 34|Glass:-:S 24 10 24 44 48 60 > L 48 60 48 86 28 94 72 94 52 86 52 60 > S 52 60 76 44 76 10 > L 76 10 24 10|21
Cork bottle|Shoulders make it a bottle.|Label:+c:R 34 56 32 22|Bottle:g:L 42 6 42 28 > S 42 28 32 40 32 50 > L 32 50 32 94 68 94 68 50 > S 68 50 68 40 58 28 > L 58 28 58 6 42 6|21
Bottle of milk|Wide at the bottom, narrow at the top.|Milk line::S 27 50 40 46 60 54 73 50|Bottle:w:L 38 8 62 8 60 14 60 28 > S 60 28 74 42 74 54 > L 74 54 74 92 26 92 26 54 > S 26 54 26 42 40 28 > L 40 28 40 14 38 8|21
Fizzy can|A drum with a bubbly label.|Lightning label:+y:L 54 36 38 58 50 58 44 78 64 52 52 52 54 36|Can:b:L 30 10 70 10 > L 70 10 76 20 76 84 70 92 30 92 24 84 24 20 30 10|21
Takeaway coffee|Lid on, off you go.|Lid:w:L 18 26 24 26 28 12 72 12 76 26 82 26 82 34 18 34 18 26|Cup and sleeve:n:L 24 35 32 94 68 94 72 64 29 64 27 48 74 48 76 35|21
Milkshake with cream|A cloud on a tall glass.|Cream and straw:w:L 58 20 68 0 74 2 66 22 > S 66 22 82 22 82 36 > L 82 36 18 36 > S 18 36 14 24 30 22 > S 30 22 40 8 58 20|Glass:p:L 24 36 34 94 66 94 76 36
Jug of juice|A beak on one side, an ear on the other.|Juice line::S 23 50 40 44 52 54 66 48|Jug:y:L 8 18 68 18 > S 68 18 92 24 92 60 69 66 > L 69 66 70 90 22 90 > S 22 90 24 40 8 18|21
Pot of honey|A drip over the edge.|Drippy honey:y:S 18 24 50 20 82 24 > S 82 24 84 38 76 36 > S 76 36 70 34 68 50 > S 68 50 60 58 58 42 > S 58 42 40 34 20 38 18 24|Pot:n:S 20 38 8 60 24 90 50 92 76 90 92 60 80 38|21
Jar of jam|A frilly hat for a jar.|Cloth lid:r:S 28 28 24 14 50 8 76 14 72 28 > L 72 28 84 34 > zig 84 34 16 34 6 6 > L 16 34 28 28|Jar:m:S 26 42 18 48 18 60 > L 18 60 18 86 > S 18 86 24 94 50 94 76 94 82 86 > L 82 86 82 60 > S 82 60 82 48 74 42 > L 74 42 26 42
Salt shaker|Shake, shake.|Letter S::S 60 50 50 44 40 50 48 60 60 68 50 78 38 72|Shaker:w:S 32 30 36 10 50 6 64 10 68 30 > L 68 30 32 30 26 92 74 92 68 30|21
Squeezy ketchup|Pointy hat, red coat.|Pointed top:w:L 36 34 46 6 54 6 64 34|Bottle:r:L 36 34 64 34 > S 64 34 76 46 76 60 > L 76 60 72 94 28 94 24 60 > S 24 60 24 46 36 34|21
Frying pan with an egg|Breakfast, seen from above.|Egg:+w:S 20 40 32 28 46 34 54 48 46 64 30 60 20 40|Pan and handle:k:*A 36 48 32 32 100 340 > *L 67 42 98 36 98 46 68 54|21
Soup pot with a lid|The knob is part of the lid.|Lid and knob:o:S 14 40 28 24 47 21 > A 50 15 7 7 205 310 > S 53 21 72 24 86 40 > L 86 40 14 40|Pot and handles:r:L 18 42 18 48 6 48 6 58 18 58 > S 18 58 20 84 32 90 > L 32 90 68 90 > S 68 90 80 84 82 58 > L 82 58 94 58 94 48 82 48 82 42 18 42|21
Balloon whisk|Loops tied in a bundle.|Wires:-:S 48 52 18 34 24 8 50 2 76 8 82 34 52 52 > S 52 52 34 30 50 2 > S 50 2 66 30 50 52|Handle:n:X 44 52 12 46 6
Rolling pin|A fat stick with two thin ends.|Dough:c:S 6 88 24 80 50 82 76 78 94 88 70 96 30 96 6 88|Pin:n:L 6 44 20 44 20 34 80 34 80 44 > S 80 44 96 44 96 56 80 56 > L 80 56 80 66 20 66 20 56 > S 20 56 4 56 6 44
Wooden spoon|An egg on a pole.|Hollow::S 26 24 34 16 40 26 36 38|Spoon:n:S 44 48 24 48 14 28 24 8 42 12 50 28 50 42 > L 50 42 94 88 88 94 44 48|21
Chef's hat|A cloud with a band.|Band:w:L 26 62 74 62 74 88 26 88 26 62|Puffy top:w:S 28 62 10 48 14 26 32 26 > S 32 26 38 8 62 8 68 26 > S 68 26 86 26 90 48 72 62|21
Pineapple ring|A flower-shaped slice.|Hole:+w:C 50 50 11|Slice:y:F 50 50 42 9 .16|21
Cinnamon bun|Start in the middle of the swirl.|Bun and swirl:s:W 50 42 36 3.5|Plate:l:C 50 84 46 9
`);

two('Two lines: things', `
Table lamp outline|A hat on a curvy stand.|Shade:y:L 34 8 66 8 84 46 16 46 34 8|Stand:n:S 46 47 46 56 34 68 44 82 > L 44 82 28 94 72 94 56 82 > S 56 82 66 68 54 56 54 47
Bright idea bulb|The wire is a little loop.|Glowing wire::L 42 66 38 44 > S 38 44 44 34 50 46 56 34 62 44 > L 62 44 58 66|Bulb:y:S 38 70 36 58 20 40 28 16 50 8 72 16 80 40 64 58 62 70 > L 62 70 62 88 > S 62 88 50 96 38 88 > L 38 88 38 70 62 70|21
Birthday candle|A stick with a teardrop.|Flame and wick:o:*Q 50 6 180 30 18 > L 50 6 50 46|Wax:c:S 38 48 44 54 50 48 56 56 62 48 > L 62 48 62 96 38 96 38 48
Candle in a holder|The saucer has a handle.|^Candle and flame:c:L 40 72 40 34 50 34 50 28 > Q 50 28 0 24 13 > L 50 28 50 34 60 34 60 72|^Holder:b:S 12 74 16 88 50 92 78 88 82 74 > C 90 72 7 > L 82 74 12 74
Two hands on a clock|Three o'clock, or any time you like.|Hands::L 50 26 50 50 70 50|Clock:w:C 50 50 40|21
Ringing alarm clock|Two bells hide in the outline.|Hands::L 50 40 50 60 64 66|Clock, bells and feet:r:~S 50 26 56 26 > S 56 26 60 10 76 8 88 20 78 36 > S 78 36 88 56 74 82 > L 74 82 82 96 66 88 > S 66 88 58 92 50 92|21
Watch on a strap|A circle on a ribbon.|Hands::L 50 40 50 50 60 54|Watch and strap:n:~L 50 4 62 4 62 28 > S 62 28 78 38 78 62 62 72 > L 62 72 62 96 50 96|21
Running hourglass|Sand never hurries.|Sand:+y:L 34 84 50 66 66 84 34 84|Glass:l:L 22 6 78 6 > S 78 6 74 36 54 50 > S 54 50 74 64 78 94 > L 78 94 22 94 > S 22 94 26 64 46 50 > S 46 50 26 36 22 6|21
Magnifier|A circle on a stick.|Shine::A 40 38 20 20 -80 80|Glass and handle:l:*A 40 38 30 30 142 360 > L 58 62 90 96|21
Round spectacles|One line for both lenses.|Arms::S 4 30 8 40 14 46 > S 14 46 50 32 86 46 > S 86 46 92 40 96 30|Lenses and bridge:l:A 28 56 18 18 90 360 > S 46 56 50 50 54 56 > A 72 56 18 18 -90 360|21
Cool sunglasses|Flat on top, round below.|Shine:+w:L 18 48 28 48 20 60 14 58 18 48|Shades:k:L 6 40 94 40 > S 94 40 92 64 74 72 58 62 54 48 > S 54 48 50 45 46 48 > S 46 48 42 62 26 72 8 64 6 40|21
Rainy day umbrella|Scallops along the bottom.|Canopy:r:S 6 52 18 20 50 8 82 20 94 52 > bumps 94 52 6 52 4 -8|Pole and hook::L 50 46 50 86 > S 50 86 46 98 34 96 34 86
Closed umbrella|Rolled up and dripping.|Handle::S 50 24 50 8 58 2 66 10|Folds:b:L 50 24 64 36 50 92 36 36 50 24 50 92|21
Old door key|A clover, a rod and two teeth.|Hole:+w:C 24 50 6|Key:y:F 24 50 20 3 .35 90 > L 44 46 92 46 92 62 84 62 84 54 76 54 76 62 68 62 68 54 44 54|21
Snapped padlock|The loop goes in at both ends.|Keyhole:+k:A 50 60 6 6 210 300 > L 47 65 44 78 56 78 53 65|^Lock and loop:y:*L 20 42 80 42 80 92 20 92 20 42 > L 20 42 32 42 32 28 > S 32 28 36 8 64 8 68 28 > L 68 28 68 42|21
Sealed envelope|A box with a V.|Flap::L 8 24 50 58 92 24|Envelope:w:R 8 24 84 56|21
Paper plane|Fold, fold, throw.|Fold::L 92 14 44 60 40 84 54 66|Plane:w:L 92 14 6 48 44 60 72 78 92 14|21
Parcel with string|A box and a cross.|String and bow:r:L 14 60 86 60 50 60 50 92 50 30 > *U 50 28 -55 26 14 > *U 50 28 55 26 14|Box:s:R 14 30 72 62
Wrapped present|A bow made of two loops.|Bow and ribbon:+r:*U 50 33 -50 30 17 > *U 50 33 50 30 17 > L 50 33 50 94|Box and lid:b:L 16 52 16 94 84 94 84 52 90 52 90 36 10 36 10 52 90 52
Tall postbox|A mouth for letters.|Slot:+k:X 34 34 32 8 3|Postbox:r:S 24 24 28 10 50 6 72 10 76 24 > L 76 24 76 86 82 86 82 96 18 96 18 86 24 86 24 24|21
Book lying open|Two waves and a spine.|^Middle and lines::L 50 32 50 82 50 46 > S 50 46 62 40 80 42 > L 80 42 80 52 > S 80 52 64 52 54 56|Pages:w:S 50 32 30 20 8 26 > L 8 26 8 76 > S 8 76 30 70 50 82 70 70 92 76 > L 92 76 92 26 > S 92 26 70 20 50 32|21
Curly scroll|A page that rolls at both ends.|Writing::S 34 38 42 34 50 38 58 34 66 38 > L 66 38 66 52 > S 66 52 58 56 50 52 42 56 34 52|Scroll:c:S 24 20 14 22 12 12 22 8 > L 22 8 76 8 > S 76 8 84 14 76 20 > L 76 20 76 80 > S 76 80 88 80 88 92 78 92 > L 78 92 24 92 > S 24 92 16 86 24 80 > L 24 80 24 20 76 20|21
Sharp pencil|A long box with a point.|Point and rubber line::L 32 88 14 86 10 92 6 96 16 74 32 88|Pencil:y:L 16 74 78 12 > S 78 12 88 12 94 26 > L 94 26 32 88|21
Dripping paintbrush|A drop of colour at the end.|Bristles and drip:b:S 38 58 14 64 8 94 > S 8 94 38 88 44 64|Handle:n:S 38 58 60 26 88 6 > S 88 6 96 14 76 42 44 64 > L 44 64 38 58|21
Artist's palette|A kidney bean with a thumb hole.|Thumb hole:+w:C 66 62 9 7|Palette:s:B 46 12 78 16 94 40 82 56 78 78 56 90 24 82 8 56 18 24|21
Wax crayon|A tube with a tip.|Wavy label::S 32 40 40 46 50 38 60 46 68 40 > L 68 40 68 78 > S 68 78 60 84 50 76 40 84 32 78|Crayon:r:L 32 26 42 8 58 8 68 26 68 94 32 94 32 26 68 26|21
Open scissors|Two loops, two blades, two lines.|^First half:r:L 72 6 44 56 > *C 30 78 14 > L 40 68 72 6|^Second half:r:L 28 6 56 56 > *C 70 78 14 > L 60 68 28 6
Safety pin|One wire with a loop.|Cap:e:S 80 22 98 24 98 44 80 46 > L 80 46 80 22|Wire::L 82 28 24 28 > C 18 38 10 > S 28 38 50 46 82 40|21
Paper clip|A racetrack inside a racetrack.|Paper corner::L 6 72 6 6 80 6|Bent wire::S 40 28 40 80 50 88 60 80 > L 60 80 60 24 > S 60 24 46 12 32 24 > L 32 24 32 82 > S 32 82 50 98 68 82 > L 68 82 68 34
School backpack|A pocket on a hump.|Pocket:+y:L 32 56 68 56 > S 68 56 72 82 66 86 > L 66 86 34 86 > S 34 86 28 82 32 56|Bag and handle:r:~S 50 4 60 6 60 16 > S 60 16 80 28 82 56 > L 82 56 84 94 50 94|21
Travelling suitcase|One line for the case and handle.|Straps::L 30 90 30 34 70 34 70 90|^Case and handle:n:L 8 34 92 34 92 90 8 90 8 34 36 34 > S 36 34 36 18 50 16 64 18 64 34|21
Swinging handbag|The strap is one big arch.|Flap::S 14 44 30 64 50 70 70 64 86 44|Bag and strap:m:*L 14 44 86 44 > *S 86 44 92 88 84 94 > *L 84 94 16 94 > *S 16 94 8 88 14 44 > S 14 44 30 6 70 6 86 44|21
Three-point crown|Up, down, up, down, up.|Band of jewels::zig 14 78 86 78 6 -8|Crown:y:L 12 88 8 24 32 50 50 12 68 50 92 24 88 88 12 88|21
Sparkling ring|A gem on a hoop.|Hoop:-:C 50 66 26|Gem:l:L 34 24 42 10 58 10 66 24 50 40 34 24 66 24|21
Cut diamond|A shield full of triangles.|^Cuts::L 6 38 94 38 66 38 50 92 34 38 50 14 66 38|Gem:t:L 24 14 76 14 94 38 50 92 6 38 24 14|21
Heart locket|A necklace with a secret.|Chain::S 50 54 14 34 10 4 > S 90 4 86 34 50 54|Locket:y:H 50 72 20
String of beads|Loops for beads.|Beads:m:loops 16 40 84 40 -8 5|Cord::S 6 10 8 32 16 40 > S 84 40 92 32 94 10
Magician's top hat|A tube on an oval.|Ribbon:!r:L 28 56 72 56 73 68 27 68 28 56|Hat:k:L 26 12 74 12 72 70 > S 72 70 94 68 96 78 > S 96 78 50 90 4 78 > S 4 78 6 68 28 70 > L 28 70 26 12|21
Peaked cap|A bowl with a beak.|Seam::S 40 18 52 36 54 62|Cap and peak:b:S 10 62 12 30 40 16 66 28 70 54 > S 70 54 92 58 98 72 > S 98 72 76 66 60 68 10 62|21
Bobble hat|A fluffy ball on a dome.|Ribbed band:w:L 14 64 86 64 86 82 > zig 86 82 14 82 6 5 > L 14 82 14 64|Hat and bobble:r:S 20 63 24 34 44 26 > K 50 16 7 7 3 180 > S 56 26 76 34 80 63|21
Pointed party hat|A cone with a curl on top.|Curl on top:y:W 50 10 7 2 > S 50 3 48 14 50 22|^Hat and stripe:p:*L 50 22 80 88 > *S 80 88 50 96 20 88 > *L 20 88 50 22 > L 50 22 38 48 66 58 26 74 78 86|21
Witch's hat|A bent triangle on a wide brim.|Band:!o:S 30 70 50 76 70 70 > L 70 70 72 80 > S 72 80 50 86 28 80 > L 28 80 30 70|Hat:k:S 4 86 14 78 28 80 > S 28 80 38 44 48 26 72 6 > S 72 6 76 20 66 22 62 36 66 56 72 80 > S 72 80 88 78 96 86 > S 96 86 50 98 4 86|21
Dapper bow tie|A sideways eight with a knot.|Knot:!r:X 42 40 16 20 5|Loops:r:S 50 50 24 24 8 30 > S 8 30 14 50 8 70 > S 8 70 24 76 50 50 > S 50 50 76 24 92 30 > S 92 30 86 50 92 70 > S 92 70 76 76 50 50|21
Stripy tie|A long kite with a knot.|Stripes::L 40 36 62 46 36 58 66 68 38 80|Tie:b:L 38 4 62 4 56 20 68 78 50 98 32 78 44 20 38 4|21
Plain T-shirt|A plus sign with a neck.|Pocket:+w:L 56 42 70 42 70 54 63 60 56 54 56 42|Shirt:t:S 36 12 50 22 64 12 > L 64 12 94 32 82 50 74 44 74 92 26 92 26 44 18 50 6 32 36 12|21
Winter jumper|Zigzag across the chest.|Pattern::zig 28 42 72 42 4 -10|Jumper:r:~S 50 14 60 12 > L 60 12 76 20 > S 76 20 92 48 94 78 > L 94 78 82 80 74 46 74 90 50 90|21
Twirly dress|Narrow in the middle, wide at the hem.|Belt:!y:L 36 40 64 40 65 48 35 48 36 40|Dress:p:L 34 6 42 6 > S 42 6 50 22 58 6 > L 58 6 66 6 > S 66 6 68 28 64 42 > S 64 42 72 70 88 88 > bumps 88 88 12 88 4 5 > S 12 88 28 70 36 42 > S 36 42 32 28 34 6|21
Denim jeans|Two legs in one line.|Pockets::S 24 22 34 32 42 14 > L 42 14 58 14 > S 58 14 66 32 76 22|Jeans:b:L 26 6 74 6 84 94 58 94 50 42 42 94 16 94 26 6|21
Swimming shorts|Short jeans for hot days.|Drawstring::S 40 44 44 28 50 22 56 28 60 44|Shorts:o:L 18 22 82 22 94 80 58 84 50 58 42 84 6 80 18 22|21
Single sock|A letter L with a rounded toe.|Stripes::L 36 30 68 30 68 42 36 42|Sock:y:L 36 6 68 6 68 56 > S 68 56 60 74 40 90 16 92 10 78 26 68 36 54 > L 36 54 36 6|21
Warm mitten|One thumb, no fingers.|Cuff:w:X 24 74 48 18 6|Mitten:r:S 28 73 24 34 34 12 48 6 62 12 68 42 > S 68 42 80 30 90 40 82 56 68 73|21
Lace-up trainer|Zigzag the laces.|Laces::L 38 26 54 38 50 26 62 44 60 34 72 50|Shoe:w:S 10 80 8 50 12 30 30 26 36 20 46 18 > S 46 18 58 42 74 52 94 60 94 80 > L 94 80 10 80 10 68 > S 10 68 50 68 94 72|21
Party shoe|A slide with a spike.|Bow:!p:L 80 68 68 58 68 78 80 68 92 58 92 78 80 68|Shoe:r:S 10 18 30 26 44 52 70 70 96 78 > S 96 78 96 90 72 88 44 76 24 52 > L 24 52 22 94 14 94 10 18|21
Rain boot|A tall tube with a toe.|Top band::L 24 20 60 20|Boot:y:L 24 6 60 6 60 54 > S 60 54 84 60 94 78 92 92 > L 92 92 54 92 50 88 42 88 38 94 20 94 24 6|21
Ballet shoe with ribbon|The ribbon does the dancing.|Ribbon::S 24 46 44 30 26 16 50 4 60 18 40 30 60 50|Shoe:p:S 14 50 34 56 48 66 64 62 88 72 94 84 > S 94 84 60 94 22 88 14 50|21
Threaded needle|The thread takes the scenic route.|Needle:e:S 10 92 60 40 88 6 > S 88 6 96 12 60 50 10 92|Thread::S 88 14 70 4 52 14 40 34 20 24 12 44 30 58
Cotton reel|Wound round and round.|Thread::L 32 26 68 26 68 38 32 40 68 50 32 54 68 62 32 68 68 74 > S 68 74 84 80 78 96|Reel:s:L 20 8 80 8 80 18 68 26 68 74 80 82 80 92 20 92 20 82 32 74 32 26 20 18 20 8|21
Bouncy ball of wool|Curves inside a circle.|Knitting needle::L 74 26 94 4|Ball and loose end:p:*C 48 50 34 > S 48 16 20 40 36 80 > S 36 80 60 60 74 28 > S 74 28 50 36 16 60 > S 16 60 40 90 70 86 96 96|21
Seated teddy|Ears, arms and legs in one outline.|Smile::S 42 32 50 39 58 32|Teddy:n:~S 50 10 60 10 > S 60 10 70 4 78 12 70 24 > S 70 24 72 36 64 44 > S 64 44 84 48 86 62 72 62 > S 72 62 74 74 > S 74 74 92 82 86 96 66 92 50 88|21
Rocking horse outline|A horse on a banana.|Rocker::S 4 70 24 88 54 92 80 88 98 70|Horse:n:S 10 30 22 14 34 10 42 32 > S 42 32 66 34 82 30 96 40 > S 96 40 82 44 82 56 > L 82 56 88 86 80 86 70 62 42 62 32 86 24 86 32 52 > S 32 52 28 36 14 40 10 30|21
Pull-along train|Chimney, boiler, cab.|Smoke::W 24 14 7 2 > S 24 7 40 8 54 14|Train:r:L 8 50 18 50 18 30 32 30 32 50 56 50 56 24 94 24 94 84 > A 80 84 10 10 90 -180 > L 70 84 40 84 > A 30 84 10 10 90 -180 > L 20 84 8 84 8 50|21
Spinning top toy|A turnip that dances.|Stripes::S 12 42 50 56 88 42 > L 88 42 78 58 > S 78 58 50 70 22 58|Top:p:L 46 4 54 4 54 22 > S 54 22 84 28 88 42 74 64 50 94 > S 50 94 26 64 12 42 16 28 46 22 > L 46 22 46 4|21
Yo-yo on a string|A spiral you can walk like a dog.|Finger loop and string::C 50 8 6 > S 50 14 46 30 50 44|Yo-yo:r:W 50 70 26 3|21
Flying kite|The tail joins on at the bottom.|^Cross sticks::L 60 4 44 62 60 4 72 36 28 26|Kite and tail:o:*L 60 4 82 36 44 62 28 26 60 4 > L 60 4 44 62 > S 44 62 32 72 44 80 26 88 30 98|21
Striped beach ball|Curves that meet at the top.|Stripes::S 38 18 20 48 34 82 > S 34 82 48 50 38 18 > S 38 18 66 40 70 78 > S 70 78 88 50 38 18|Ball:y:C 50 50 40|21
Tennis ball|One curl across a circle.|Seam::S 22 22 48 34 52 58 34 88|Ball:g:C 50 50 40|21
Tennis bat|The net is one zigzag.|Net::L 34 20 66 20 70 32 30 32 30 44 70 44 64 56 36 56|^Bat:b:*C 50 36 28 34 > L 50 2 50 2 > A 50 36 28 34 0 170 > L 55 70 55 96 45 96 45 70|21
Pop-out skateboard|A smile on wheels.|Wheels::C 28 66 8 > L 28 58 72 58 > C 72 66 8|Board:p:S 4 34 16 46 30 50 70 50 84 46 96 34 > S 96 34 98 42 84 56 > L 84 56 16 56 > S 16 56 2 42 4 34|21
Folk guitar|An hourglass with a long neck.|Sound hole:+k:C 50 66 8|Guitar:s:~L 50 2 58 2 56 14 54 14 54 38 > S 54 38 68 42 66 54 > S 66 54 80 70 70 92 50 94|21
Sweet violin|Curls in the sides.|Bow::S 88 4 96 50 88 96 > L 88 96 88 4|Violin:n:~S 50 2 56 4 54 12 > L 54 12 54 34 > S 54 34 70 38 66 50 > S 66 50 60 58 66 66 > S 66 66 76 84 64 96 50 96|21
Marching drum|Zigzag round the middle.|Zigzag::L 12 40 26 80 40 48 52 86 64 48 78 78 88 40|Drum:r:S 12 34 28 46 72 46 88 34 > S 88 34 72 22 28 22 12 34 > L 12 34 12 76 > S 12 76 28 92 72 92 88 76 > L 88 76 88 34|21
Brass trumpet|A tube with a flower on the end.|Loop underneath::S 26 50 16 66 24 78 60 78 72 66 60 50|Trumpet:y:L 4 34 12 40 34 40 34 24 40 24 40 40 46 40 46 24 52 24 52 40 66 40 > S 66 40 84 34 92 16 > L 92 16 92 74 > S 92 74 84 56 66 50 > L 66 50 12 50 4 56 4 34|21
Ringing bell|It goes ding.|Clapper:-:S 40 82 42 94 58 94 60 82|Bell and handle:y:~S 50 4 58 6 56 16 > S 56 16 72 26 74 56 > S 74 56 78 72 90 80 > L 90 80 50 80|21
Single music note|A dot, a stick and a flag.|Sound wave::S 82 40 92 54 82 68|Note:k:*C 34 82 14 11 > L 48 80 48 8 > S 48 8 54 26 74 32 70 52|21
Treble clef|The most musical squiggle.|Lines of music::L 4 36 96 36 96 54 4 54 4 72 96 72|Clef::S 54 60 44 62 42 50 54 44 66 54 60 70 44 72 32 60 34 46 48 32 60 16 54 2 46 12 48 40 56 84 48 96 38 90
Big headphones|A rainbow with cushions.|Music::S 42 66 38 74 32 70 42 66 > L 42 66 42 44 62 40 62 62 > S 62 62 58 70 52 66 62 62|Headphones:k:~S 50 4 78 12 88 48 > L 88 48 96 50 96 84 76 84 76 50 81 48 > S 81 48 72 18 50 12|21
Mobile phone screen|A box in a box.|Screen:+l:R 30 18 40 58|Phone:k:X 22 4 56 92 9|21
Snapshot camera|A bump, a box and an eye.|Lens:+l:C 50 58 17|Camera:r:L 6 28 30 28 36 14 64 14 70 28 94 28 94 90 6 90 6 28|21
Retro television|The aerial is a V.|Aerial::L 24 2 50 26 76 2|Television:n:*X 8 26 84 56 10 > S 92 36 70 38 > L 70 38 70 72 18 72 18 36 70 36|21
Open laptop|A book for typing.|Keyboard:e:L 16 62 84 62 98 82 2 82 16 62|Screen:b:L 18 60 18 14 82 14 82 60 74 60 74 22 26 22 26 60 18 60
Boxy robot|A square head on a square body.|Grin::zig 38 32 62 32 3 -6|^Robot:e:~L 50 2 50 12 68 12 68 40 58 40 58 46 80 46 94 66 86 72 78 60 78 80 66 80 66 96 54 96 54 80 50 80|21
Toy rocket|A bullet with fins.|Window:+l:C 50 40 9|Rocket and flame:r:~S 50 4 66 24 66 60 > L 66 60 84 82 66 78 60 78 56 96 52 82 50 98|21
Comfy armchair|The arms and back share a line.|Seat cushion:+p:X 28 54 44 16 5|Chair:m:~S 50 10 74 12 76 40 > S 76 40 92 42 92 54 > L 92 54 90 92 78 92 78 84 50 84|21
Simple chair|Four strokes hiding in two lines.|Seat and front legs::L 24 94 24 56 68 56 68 94|Back and back legs::L 24 56 24 6 36 14 36 50 80 50 80 86|21
Cosy bed|A pillow and a wave of blanket.|Pillow:w:S 18 52 14 38 32 38 40 40 40 52 > L 40 52 18 52|Bed and blanket:b:L 6 18 6 92 12 92 12 82 90 82 90 92 96 92 96 54 > S 96 54 70 46 42 54 12 56 > L 12 56 12 18 6 18|21
Bubble bath|Bubbles in a row, tub below.|Bubbles:l:loops 20 38 72 38 8 4|Tub and feet:w:L 4 40 96 40 > S 96 40 90 74 74 82 > L 74 82 80 94 68 94 64 84 36 84 32 94 20 94 26 82 > S 26 82 10 74 4 40|21
Minty toothbrush|A comb on a stick.|Toothpaste:t:S 6 38 14 24 22 34 30 22 38 32 42 38 > L 42 38 6 38|Brush:p:L 6 56 42 56 > S 42 56 70 56 96 50 > S 96 50 98 62 70 68 6 66 > L 6 66 6 40 42 40 42 56|21
Bathtime duck|Rubber, not real.|Wing::S 44 62 58 78 74 62 62 58|Duck:y:L 28 28 10 34 28 42 > S 28 42 36 54 20 66 30 86 70 88 92 70 94 48 > S 94 48 70 56 54 50 > S 54 50 62 36 58 16 40 10 28 28|21
Beach bucket|A cup with a big handle.|Handle::S 18 34 24 4 76 4 82 34|^Bucket:r:L 12 34 88 34 88 42 80 42 72 94 28 94 20 42 80 42 20 42 12 42 12 34|21
Party balloon|The string joins straight on.|Shine::S 34 22 26 32 28 46|Balloon and string:r:*S 50 66 24 50 18 28 34 8 50 4 66 8 82 28 76 50 50 66 > *L 50 66 44 74 56 74 50 66 > S 50 74 40 84 56 90 50 99|21
Claw hammer|A T with a curved arm.|Handle:n:X 44 32 12 64 4|Head:e:S 10 34 22 12 42 10 > L 42 10 70 10 74 6 88 6 88 34 74 34 70 30 40 30 > S 40 30 24 26 10 34|21
Hand saw|Zigzag along the bottom.|Handle hole:+w:X 78 38 10 20 5|Saw:e:L 4 40 68 26 > S 68 26 94 24 96 46 92 72 > L 92 72 70 70 > zig 70 70 4 50 10 -6 > L 4 50 4 40|21
Twisty screw|Slanting lines down a spike.|Thread::L 38 34 62 40 38 46 60 52 40 58 58 64 42 70 56 76|Screw:e:L 24 8 76 8 > S 76 8 72 22 60 26 > L 60 26 60 76 50 96 40 76 40 26 > S 40 26 28 22 24 8|21
Sweeping broom|A stick with a skirt.|Broom handle:-:L 50 2 50 50|Bristles:y:L 40 50 60 50 > S 60 50 70 66 80 94 > zig 80 94 20 94 6 6 > S 20 94 30 66 40 50|21
Garden rake|A comb for the lawn.|Rake handle::L 50 2 50 68|^Teeth::L 14 92 14 68 26 68 26 92 26 68 38 68 38 92 38 68 50 68 50 92 50 68 62 68 62 92 62 68 74 68 74 92 74 68 86 68 86 92|21
Ladder on a wall|The rungs are one snake.|Rungs and side::L 34 98 34 86 66 86 66 72 34 72 34 58 66 58 66 44 34 44 34 30 66 30 66 16 34 16 34 2|Sides::L 34 98 34 2 66 2 66 98
Smiley face|The happiest two strokes there are.|Winking smile::S 34 38 38 34 42 38 > S 42 38 30 56 50 72 70 56 58 38 > S 58 38 62 34 66 38|Round face:y:C 50 50 42|21
One-line face|A nose, a brow and a smile.|Smile::S 34 74 50 82 64 72|Brow and nose::S 16 38 30 28 42 34 44 50 38 62 50 64 > S 58 36 72 28 86 38|21
Two linked hearts|One passes over the other.|First heart:r:H 36 42 26 -10|Second heart:p:H 64 58 26 10
Heart and arrow|Straight through the middle.|Heart:r:H 50 50 32|Arrow::L 4 78 14 74 12 84 4 78 96 22 84 22 90 32 96 22
`);

two('Two lines: outdoors', `
Beaming sun|A circle, then zigzag round it.|Round middle:y:C 50 50 20|Rays:o:Z 50 50 25 42 14|21
Curly sun|A swirl with pointed rays.|Swirl::W 50 50 17 2.25|Rays:y:Z 50 50 24 40 11|21
Sunset over the sea|Half a sun is enough.|Waves::V 4 66 96 3 4|Setting sun:o:A 50 64 26 28 -90 180 > L 76 64 24 64|21
Sun behind a cloud edge|The cloud goes in front.|Cloud:w:S 20 80 6 70 14 56 28 58 > S 28 58 32 40 50 38 60 52 > S 60 52 74 48 80 60 76 66 > S 76 66 88 68 88 78 80 80 > L 80 80 20 80|Sun and rays:y:Z 68 34 17 26 13
Fluffy cloud pair|One big, one small.|Near cloud:w:S 14 86 0 76 8 62 22 64 > S 22 64 26 44 46 42 54 58 > S 54 58 68 54 74 66 70 72 > S 70 72 80 78 72 86 > L 72 86 14 86|Far cloud:l:S 56 34 48 26 54 18 62 20 > S 62 20 68 6 82 8 84 20 > S 84 20 98 22 94 34 > L 94 34 56 34
Cloud with one raindrop|A single splash.|Raindrop:b:Q 50 56 180 34 22|Cloud:e:S 16 48 4 38 14 26 26 28 > S 26 28 32 8 54 8 62 24 > S 62 24 78 18 84 32 > S 84 32 98 38 88 48 > L 88 48 16 48|21
Lightning bolt|One flash from one cloud.|Lightning:y:L 56 46 34 74 48 74 38 98 68 66 54 66 66 46 56 46|Cloud:e:S 16 44 4 34 14 22 26 24 > S 26 24 32 4 54 4 62 20 > S 62 20 78 14 84 28 > S 84 28 98 34 88 44 > L 88 44 16 44|21
Two-stripe rainbow|Two arches, one line each.|Outer stripe:r:S 6 80 14 38 50 20 86 38 94 80 > L 94 80 78 80 > S 78 80 72 50 50 38 28 50 22 80 > L 22 80 6 80|Inner stripe:y:S 23 80 29 51 50 39 71 51 77 80 > L 77 80 62 80 > S 62 80 60 62 50 56 40 62 38 80 > L 38 80 23 80
Crescent and star|The night sky in two shapes.|Star:o:Z 72 36 6 15 5|Crescent:y:S 56 6 28 16 14 48 30 82 62 92 84 82 > S 84 82 56 76 42 50 46 22 56 6|21
Moon face|A nose in the middle of a crescent.|Sleepy eye::S 36 38 42 44 48 38|Moon with a nose:y:S 70 6 36 10 14 44 32 84 72 94 > S 72 94 56 82 52 68 > S 52 68 58 64 54 60 > L 54 60 66 52 > S 66 52 54 46 54 30 70 6|21
Shooting star trail|A star with a long tail.|Star:y:Z 28 68 10 24 5 -12|Tail::S 42 50 62 28 94 8 > S 94 8 74 38 52 62
Star without lifting|Five straight lines, one stroke.|Star:y:L 50 4 78 90 6 36 94 36 22 90 50 4|Circle round it::C 50 52 50
Spiral galaxy|Two arms spinning together.|First arm::W 50 50 44 1.6 0|Second arm::W 50 50 44 1.6 180
Planet with a ring|The ring wraps round the front.|Ring::S 28 38 8 58 6 72 26 74 58 60 88 40 96 26 84 22 66 27|Planet:o:C 50 48 27
Earth and its lands|A ball with a map on it.|Land:+g:S 34 24 52 20 64 30 54 40 62 50 56 70 44 78 40 62 26 52 24 38 34 24|Planet:b:C 50 50 40|21
Snowflake branches|Out and back along every arm.|^Six arms::L 50 50 50 8 42 16 50 24 58 16 50 8 50 50 86 29 84 40 72 37 76 25 86 29 50 50 86 71 76 75 72 63 84 60 86 71 50 50 50 92 58 84 50 76 42 84 50 92 50 50 14 71 16 60 28 63 24 75 14 71 50 50 14 29 24 25 28 37 16 40 14 29 50 50|Star in the middle:!l:Z 50 50 8 18 6 30
Whirlwind|One scribble, wide to narrow.|Whirlwind::S 10 14 50 6 90 14 50 24 14 18 > S 14 18 46 36 80 28 50 24 24 36 > S 24 36 50 52 72 44 46 40 34 52 > S 34 52 50 66 62 58 46 56 42 68 > S 42 68 54 78 46 86 54 98|Ground::S 14 96 34 92 60 97 90 93
Gust of wind|Two curls blowing sideways.|Upper gust::S 6 40 40 36 66 38 80 26 70 12 56 18 60 28|Lower gust::S 10 58 50 54 80 56 94 68 82 82 68 76 72 66
Two mountain peaks|One zigzag for both.|Snow line::L 24 46 32 38 38 48 44 38 50 48 > L 50 48 60 56 68 48 74 56 82 48|Mountains:e:L 2 90 38 18 58 58 72 34 98 90 2 90|21
Erupting volcano|Smoke curls from the top.|Smoke:e:S 46 34 34 26 42 16 34 6 52 2 66 8 60 18 66 28 54 34|Volcano:n:S 4 94 28 74 38 36 > zig 38 36 62 36 3 -7 > S 62 36 72 74 96 94 > L 96 94 4 94|21
Rolling hills|One line, up and over, twice.|Near hill:g:S 2 74 24 48 50 60 74 82 98 90 > L 98 90 2 90 2 74|Far hill:d:S 38 60 56 38 76 34 98 58 > L 98 58 98 88 60 88
Desert island palm|A bump with a feather duster.|Palm tree:g:S 52 70 50 48 58 28 > *T 58 28 -88 34 11 -40 > *T 58 28 -30 28 11 -40 > *T 58 28 30 28 11 40 > *T 58 28 88 34 11 40|Island and sea:c:*S 16 80 34 72 52 70 70 72 86 80 > L 86 80 96 80 > V 96 90 4 1.5 4
Curling wave|About to break.|Foam::bumps 58 40 90 30 3 -7|Wave:b:S 2 88 14 58 38 28 68 14 90 28 > S 90 28 72 28 60 42 66 62 98 88 > L 98 88 2 88|21
Choppy sea|Two rows of little waves.|Top row::bumps 6 42 94 42 5 -9|Bottom row::bumps 2 64 98 64 6 -9
Sailing boat triangle|A sail on a smile.|Sail and mast:r:*L 50 70 50 8 86 58 50 58 > *L 50 58 44 58 44 20 18 58 44 58|Hull:n:L 8 70 92 70 > S 92 70 82 86 66 90 > L 66 90 34 90 > S 34 90 18 86 8 70
Folded paper boat|A hat turned upside down.|Boat:w:L 2 44 34 58 66 58 98 44 80 84 20 84 2 44|Middle sail:w:L 36 56 50 20 64 56
Little tugboat|A chimney, a cabin and a hull.|Smoke::W 32 12 7 2 > S 32 5 56 8 74 18|Tugboat:r:L 4 58 30 58 30 38 46 38 46 24 60 24 60 38 74 38 74 58 96 58 > S 96 58 88 82 76 88 > L 76 88 20 88 4 58|21
Rowing boat on a lake|One oar in the water.|Oar:!s:L 52 44 78 90 84 98 90 94 84 86 56 42 52 44|Boat:n:S 4 56 30 64 66 64 96 56 > S 96 56 88 78 70 84 30 84 12 78 4 56
Pirate flag|A bandana, not a skull.|^Cross::L 40 20 70 48 55 34 70 20 40 48|^Flag and pole:k:*S 22 8 44 14 66 6 90 12 > *L 90 12 86 56 > *S 86 56 64 50 44 58 22 52 > L 22 52 22 98 22 4|21
Submarine with portholes|A sausage with a chimney.|Three windows::loops 32 66 72 66 7 3|Submarine:y:S 12 60 14 44 32 42 > L 32 42 38 42 38 26 46 26 46 12 58 12 58 26 58 42 > S 58 42 78 42 86 54 > L 86 54 98 42 98 78 86 66 > S 86 66 78 80 50 82 26 80 12 60|21
Ship's anchor|A cross with a smile.|Crossbar::L 30 30 70 30|^Anchor::C 50 12 8 > L 50 4 50 4 > A 50 12 8 8 0 180 > L 50 20 50 92 > S 50 92 22 86 10 62 > L 10 62 6 74 10 62 22 68 10 62 > S 10 62 22 86 50 92 78 86 90 62 > L 90 62 78 68 90 62 94 74|21
Lighthouse beam|A tower with a torch.|Beam of light:y:L 60 22 98 6 98 38 60 28 60 22|Lighthouse:r:~L 50 2 64 14 58 16 58 34 64 34 72 94 50 94|21
House in one line|Walls, roof and chimney without lifting.|Door:+n:L 42 92 42 62 > S 42 62 50 54 58 62 > L 58 62 58 92|House:c:L 14 92 14 48 4 48 50 8 68 24 68 12 78 12 78 32 96 48 86 48 86 92 14 92|21
House with a cross window|The front has one big window.|^Window::L 34 82 34 54 66 54 66 82 34 82 34 68 66 68 50 68 50 54 50 82|^House:p:L 50 10 94 46 12 46 12 94 88 94 88 46 6 46 50 10|21
Castle skyline|Up, down, up, down.|Gate:+k:L 40 92 40 70 > S 40 70 50 58 60 70 > L 60 70 60 92|Castle:e:L 6 92 6 24 14 24 14 32 20 32 20 24 28 24 28 50 36 50 36 42 45 42 45 50 55 50 55 42 64 42 64 50 72 50 72 24 80 24 80 32 86 32 86 24 94 24 94 92 6 92|21
Tower with a flag|A princess might live here.|Window:+y:L 44 66 44 54 > S 44 54 50 46 56 54 > L 56 54 56 66 44 66|Tower and flag:v:L 30 94 32 42 24 42 50 14 > L 50 14 50 2 68 7 50 12 50 14 > L 50 14 76 42 68 42 70 94 30 94|21
Turning windmill|One line makes the sails.|Sails:w:L 50 36 66 10 76 18 50 36 76 54 66 62 50 36 34 62 24 54 50 36 24 18 34 10 50 36|Tower:n:L 48 42 38 96 62 96 52 42
Red barn front|A roof with a bend in it.|^Doors::L 34 92 34 60 66 60 66 92 34 60 66 60 34 92|Barn:r:~L 50 8 76 24 88 46 82 48 82 92 50 92|21
Snowy igloo|A dome with a tunnel.|Doorway:+k:L 40 88 40 74 > S 40 74 50 62 60 74 > L 60 74 60 88|Igloo:l:S 6 88 14 48 50 22 86 48 94 88 > L 94 88 6 88|21
Pointed tent|A triangle with a peeled-back door.|Open flap:+k:S 50 24 46 60 32 87 > L 32 87 62 87 > S 62 87 54 60 50 24|^Tent:g:L 50 16 44 8 50 16 56 8 50 16 94 90 6 90 50 16|21
Tipi tent|Sticks poking out of the top.|Zigzag band::zig 28 66 72 66 5 8|^Tipi:s:L 40 4 50 22 60 4 50 22 86 94 60 94 50 70 40 94 14 94 50 22|21
Crackling campfire|A flame on two crossed sticks.|Flame:o:S 36 74 18 58 32 40 36 24 50 6 > S 50 6 54 26 66 36 78 52 72 68 62 74 > L 62 74 36 74|Crossed logs::L 14 80 86 96 86 80 14 96
Sandcastle by the sea|A lumpy castle and a wave.|Wave::V 4 92 96 2 4|Sandcastle and flag:c:L 12 84 18 48 28 48 28 54 36 54 36 40 46 40 48 22 48 6 64 12 48 18 > L 48 18 52 22 54 40 64 40 64 54 72 54 72 48 82 48 88 84 12 84|21
Parasol on the beach|A slice of shade.|Sand::S 4 92 30 84 64 88 96 82|^Parasol:r:*S 10 50 16 20 44 6 72 14 90 38 > *L 90 38 10 50 > L 10 50 48 44 58 86|21
Message in a bottle|Roll it up, throw it in.|Paper roll:+c:L 34 46 66 40 70 56 38 62 34 46|Bottle:l:S 24 26 12 40 14 64 28 74 > S 28 74 60 68 74 60 > L 74 60 92 54 90 38 70 36 > S 70 36 50 24 24 26|21
Ship in the distance|A tiny boat under a huge sky.|Horizon::S 2 72 30 73 64 71 98 72|^Boat and sail:w:L 38 66 62 66 56 72 44 72 38 66 > L 38 66 50 66 50 32 66 62 50 62|21
Lonely buoy|Bobbing up and down.|Water::V 6 74 94 3 4|Buoy and light:r:L 28 72 34 54 44 54 46 26 > A 50 18 8 8 210 300 > L 54 26 56 54 66 54 72 72|21
Little bridge|An arch over a stream.|Stream::S 30 96 44 90 54 96 72 90|Bridge:e:S 2 58 28 42 50 38 72 42 98 58 > L 98 58 98 84 80 84 > S 80 84 70 62 50 56 30 62 20 84 > L 20 84 2 84 2 58|21
Winding path|A ribbon that gets wider.|Path:s:S 50 30 42 38 60 46 40 58 58 70 22 96 > L 22 96 76 96 > S 76 96 82 72 56 58 72 46 50 38 54 30|Hills::S 2 46 22 26 44 32 60 22 82 26 98 42
Picket gate|Points along the top.|Rails::L 6 50 94 50 94 74 6 74|Pickets:!w:L 14 94 14 30 22 18 30 30 30 94 38 94 38 30 46 18 54 30 54 94 62 94 62 30 70 18 78 30 78 94|21
Pointing signpost|An arrow on a stick.|Arrow board:y:L 12 20 70 20 90 36 70 52 12 52 12 20|Post:-:L 44 54 44 96 54 96 54 54
Tree swing|A plank on two ropes.|Rope and seat::L 32 26 32 74 24 74 24 80 76 80 76 74 68 74 68 26|Branch:n:S 0 20 40 24 100 10 > L 100 10 100 2 > S 100 2 50 14 0 10 > L 0 10 0 20
Playground slide|Up the ladder, down the curve.|Slide:-:S 30 16 44 22 62 60 96 84|^Ladder::L 14 90 28 16 36 16 38 90 36 74 17 74 20 58 34 58 32 42 24 42
Seesaw|Balance needs a friend.|Plank:o:L 4 34 6 28 96 60 94 66 4 34|Stand:n:L 50 48 66 82 34 82 50 48
Leafy tree|A cloud on a trunk.|Leafy top:g:K 50 34 24 10 8|Trunk:n:S 42 60 44 78 32 94 > L 32 94 68 94 > S 68 94 56 78 58 60
Swirly tree|The whole tree is one curl.|Swirl of leaves:d:*W 50 36 30 3.5 > L 50 66 50 66|Trunk:n:S 44 66 44 82 36 96 > L 36 96 64 96 > S 64 96 56 82 56 66
Zigzag fir tree|Down one side, up the other.|Trunk:n:L 43 82 43 96 57 96 57 82|Fir tree:d:~L 50 4 66 30 58 30 76 56 64 56 86 82 50 82|21
One-line fir tree|Swing from side to side, wider each time.|Star:y:Z 50 10 4 10 5|Tree in one scribble::S 50 18 58 28 40 34 > S 40 34 66 40 32 50 > S 32 50 74 56 24 66 > S 24 66 82 72 14 84 > S 14 84 50 92 90 86|21
Tall poplar|A candle flame made of leaves.|Trunk:n:L 45 80 45 97 55 97 55 80|Tall leaves:g:S 50 2 64 26 66 60 50 84 34 60 36 26 50 2|21
Leaning palm|A bendy trunk and four feathers.|Palm leaves:g:T 60 26 -80 38 13 -50 > T 60 26 -20 30 12 -50 > T 60 26 40 32 12 50 > T 60 26 90 34 13 50|Bendy trunk:n:S 57 30 48 60 24 94 > L 24 94 38 94 > S 38 94 58 62 63 32
Bare branches|Every twig is part of the line.|^Tree::L 46 96 46 64 26 48 12 50 26 48 20 32 30 48 46 58 40 34 26 18 40 32 42 10 46 32 52 52 60 30 56 12 62 28 76 14 64 32 56 56 74 44 78 28 80 42 94 40 78 48 54 66 54 96|Snowy ground::S 6 97 30 93 70 95 94 92
Weeping willow curtain|Up and down for the hanging leaves.|Leaves:g:S 10 84 14 34 50 8 86 34 90 84 > zig 90 84 10 84 6 -22|Trunk:n:L 44 78 40 97 60 97 56 78
Apple on a tree|One apple left.|Apple:+r:C 62 42 7|Tree:g:S 44 66 20 70 10 50 20 34 > S 20 34 24 12 46 10 > S 46 10 66 4 78 20 > S 78 20 96 32 88 52 > S 88 52 78 70 56 66 > L 56 66 58 96 42 96 44 66|21
Log with rings|A tube with a target on the end.|Rings::W 20 56 13 2.5|Log:n:*C 20 56 16 22 > L 20 34 80 34 > S 80 34 96 42 96 70 80 78 > L 80 78 20 78|21
Stump with a sprout|A new start.|Sprout:g:S 50 40 50 30 48 22 > *T 48 22 -50 22 11 > *T 48 22 50 22 11|Stump:n:S 24 46 50 38 76 46 > S 76 46 50 56 24 46 > S 24 46 24 74 8 94 > L 8 94 92 94 > S 92 94 76 74 76 46|21
Autumn leaf in the breeze|Swirl, flutter, land.|Wind::S 96 14 70 28 50 18 58 6 68 16 52 40 30 50|Leaf:o:S 30 50 34 70 20 90 > S 20 90 0 80 6 60 30 50 > L 30 50 14 84
Little red car|A bump on two half circles.|Windows:+l:L 32 46 40 30 62 30 74 46 32 46|Car:r:L 4 70 4 52 > S 4 52 16 46 26 46 > L 26 46 36 22 66 22 80 46 > S 80 46 94 50 96 70 > L 96 70 86 70 > A 76 70 10 10 90 -180 > L 66 70 36 70 > A 26 70 10 10 90 -180 > L 16 70 4 70|21
Van with a long window|A box that likes adventures.|^Window line::L 70 26 70 48 94 48 70 48 10 48|Van:b:L 4 76 4 24 > S 4 24 8 18 14 18 > L 14 18 76 18 > S 76 18 92 30 96 54 > L 96 54 96 76 84 76 > A 74 76 10 10 90 -180 > L 64 76 34 76 > A 24 76 10 10 90 -180 > L 14 76 4 76|21
Loaded lorry|A box pulled by a smaller box.|Load:y:L 4 68 4 18 62 18 62 68 4 68|Cab and wheels:r:L 65 71 65 34 82 34 96 54 96 84 90 84 > A 82 84 8 8 90 -180 > L 74 84 30 84 > A 22 84 8 8 90 -180 > L 14 84 4 84 4 71 65 71
Big bus|A loaf of bread with windows.|Windows::L 10 50 10 32 26 32 26 50 42 50 42 32 58 32 58 50 74 50 74 32 90 32 90 50|Bus:y:L 4 76 4 20 96 20 96 76 86 76 > A 76 76 10 10 90 -180 > L 66 76 34 76 > A 24 76 10 10 90 -180 > L 14 76 4 76|21
Farm tractor|One huge wheel, one little nose.|Huge wheel:k:C 34 66 24|Tractor:g:L 24 44 24 10 56 10 60 42 78 42 78 26 84 26 84 42 96 42 96 82 > C 84 74 9 > L 84 82 60 82|21
Steam train|Smoke over a boiler.|Smoke:e:S 76 24 66 18 74 10 70 2 86 0 96 8 90 18 84 24 > L 84 24 76 24|Engine:g:L 8 24 40 24 40 44 74 44 74 28 86 28 86 44 > S 86 44 96 50 94 72 > L 94 72 88 80 > A 76 80 12 12 90 -180 > L 64 80 38 80 > A 26 80 12 12 90 -180 > L 14 80 8 80 8 24|21
Easy bicycle|Two wheels and one long frame.|Wheels::C 22 66 18 > L 22 48 22 66 78 66 78 48 > C 78 66 18|^Frame and handlebars::L 32 28 46 28 39 28 50 66 68 32 42 36 22 66 50 66 > L 50 66 68 32 64 20 78 20
Push scooter|An L with a wheel at each end.|Wheels::C 20 88 8 > L 20 80 78 80 > C 78 88 8|Handle and board:r:L 20 78 20 71 65 71 57 16 50 16 50 10 76 10 76 16 67 16 77 78 20 78|21
Speedy motorboat|Nose up, spray behind.|Spray::S 2 88 14 72 18 84 30 74 36 86 52 80|Boat:r:L 10 50 40 50 46 34 56 34 62 50 98 42 > S 98 42 84 68 66 74 > L 66 74 14 74 10 50|21
Hot air balloon ride|A teardrop with a basket.|Middle stripe::S 50 6 30 32 44 66 > L 44 66 56 66 > S 56 66 70 32 50 6|^Balloon and basket:o:*S 42 68 16 46 18 16 50 6 82 16 84 46 58 68 > *L 58 68 42 68 > L 42 68 42 78 40 78 42 94 58 94 60 78 42 78 58 78 58 68|21
Aeroplane overhead|A cross with a tail.|Trail::S 4 96 20 80 30 86 40 74|Aeroplane:w:S 94 6 98 14 72 38 > L 72 38 80 82 72 86 58 52 40 68 42 82 36 86 28 72 14 64 18 58 32 60 48 42 14 28 18 20 62 28 > S 62 28 84 4 94 6|21
Hovering helicopter|A tadpole under a line.|^Rotor::L 6 14 78 14 42 14 42 28|Helicopter:b:S 10 58 14 36 36 28 58 34 66 46 > L 66 46 90 44 88 28 96 28 98 52 66 60 > S 66 60 54 76 28 76 10 58|21
Flying saucer beam|Beam me up.|Beam:y:L 36 63 64 63 86 98 14 98 36 63|Saucer:e:S 30 38 34 16 50 10 66 16 70 38 > S 70 38 94 42 96 50 80 58 50 62 20 58 4 50 6 42 30 38 > S 30 38 50 44 70 38|21
Rocket on its way|Flame out, nose up.|Window:+l:C 50 36 9|Rocket and flame:w:~S 50 2 66 22 66 58 > L 66 58 84 78 64 72 > L 64 72 58 72 > S 58 72 62 84 50 98|21
Parachute drop|A mushroom in the sky.|Canopy:o:S 8 44 16 16 50 4 84 16 92 44 > bumps 92 44 8 44 3 -7|Ropes and parcel:s:L 10 44 42 78 > L 42 78 42 94 58 94 58 78 42 78 50 40 58 78 90 44
Floating astronaut|A bubble head and a puffy suit.|Visor:+k:S 36 22 50 14 64 22 62 38 50 42 38 38 36 22|Spacesuit:w:~S 50 4 70 10 74 28 66 44 > S 66 44 84 56 90 72 80 76 70 64 > S 70 64 72 80 70 96 > L 70 96 56 96 50 80|21
Three-eyed visitor|Greetings, earthling.|Three eyes:+w:loops 30 42 72 42 8 3|Head and feelers:g:~S 50 14 60 14 > S 60 14 68 4 80 4 78 12 68 16 > S 68 16 88 30 78 60 50 90|21
Sheet ghost|Boo.|Surprised mouth:+k:C 50 48 7 10|Ghost:w:S 14 92 18 40 32 14 50 6 68 14 82 40 86 92 > bumps 86 92 14 92 4 -8|21
Grinning pumpkin|Teeth in one zigzag.|Toothy grin:+y:zig 24 54 76 54 4 -9 > S 76 54 66 76 50 80 34 76 24 54|Pumpkin and stalk:o:S 46 26 44 14 36 8 > L 36 8 46 4 > S 46 4 56 12 56 26 > S 56 26 80 20 96 46 86 82 66 92 50 86 34 92 14 82 4 46 20 20 46 26|21
Witch's broomstick|Ready for take-off.|Broomstick::S 96 10 70 36 45 54|Bristles:y:S 48 56 40 72 36 92 > L 36 92 30 80 24 88 20 74 12 80 12 68 2 68 > S 2 68 24 58 42 46 > L 42 46 48 56
Magic wand|A star on a stick with a trail.|Sparkly trail::S 56 40 74 56 60 70 44 62 58 50 86 66 78 90|Star and stick:y:*Z 34 28 9 26 5 180 > L 34 37 34 37 > L 34 37 14 94|21
Mermaid tail splash|Gone in a flick.|Splash::S 14 92 24 78 32 90 50 80 66 90 76 76 86 92|Tail:t:S 40 82 36 60 46 34 > S 46 34 22 28 12 8 > S 12 8 36 10 52 24 > S 52 24 68 8 92 10 > S 92 10 80 32 58 36 > S 58 36 64 60 60 82|21
Buried treasure|X marks the spot.|^Cross::L 34 34 66 66 50 50 66 34 34 66|Treasure map:c:S 6 14 28 20 50 12 72 20 94 12 > S 94 12 90 50 96 86 > S 96 86 72 80 50 88 28 80 4 88 > S 4 88 10 50 6 14|21
Round compass|The needle is a stretched diamond.|Needle:+r:L 66 24 56 56 34 76 44 44 66 24|Compass:y:C 50 50 42|21
Snowman in two circles|The hat is part of the head.|Head and hat:w:L 28 24 72 24 64 24 64 4 36 4 36 24 > S 36 24 30 38 42 52 58 52 70 38 64 24|Body and arms:w:*S 40 53 20 64 22 90 50 98 78 90 80 64 60 53
Icy snow globe|A world under glass.|Tiny tree:+g:L 50 26 62 44 56 44 68 64 32 64 44 44 38 44 50 26|Globe and base:l:S 32 78 12 62 12 28 50 6 88 28 88 62 68 78 > L 68 78 78 96 22 96 32 78 68 78|21
Hill sledge|A curl at the front.|Runner::L 10 84 74 84 > S 74 84 92 78 88 60 78 66|Sledge top:n:L 8 50 80 50 80 58 62 58 62 82 56 82 56 58 28 58 28 82 22 82 22 58 8 58 8 50
Skate on ice|A blade that curls up.|^Blade::L 26 74 26 88 10 88 78 88 > S 78 88 94 86 92 76 > S 92 76 84 84 72 88 > L 72 88 72 74|Boot:w:L 22 6 54 6 54 38 > S 54 38 80 46 88 70 > L 88 70 20 70 > S 20 70 28 40 22 6|21
Hanging stocking|Ready for Christmas Eve.|Fluffy cuff:w:X 26 8 48 16 7|Stocking:r:L 34 25 34 56 > S 34 56 14 70 12 88 32 94 62 82 70 60 > L 70 60 70 25|21
Bauble on a hook|A ball with a loop.|Wavy band::V 13 58 87 5 3|Bauble and loop:r:*C 50 58 38 > L 50 20 44 20 44 12 48 12 > S 48 12 44 4 54 2 54 12 > L 54 12 56 12 56 20|21
Firework burst|Everything flies out from the middle.|Trail::S 50 58 46 78 54 98|Burst:!y:Z 50 36 5 32 14|21
Party flags|Triangles on one string.|Flags:!r:L 6 20 16 50 26 26 38 28 48 58 58 28 74 26 84 50 94 20|String::S 0 18 26 26 50 28 74 26 100 18
Big wheel|A wheel on a triangle.|^Wheel and spokes::C 50 40 34 > L 50 6 50 74 74 64 26 16 16 40 84 40 74 16 26 64|Stand::L 50 40 24 96 76 96 50 40
Spider web|Round and round from the middle.|Web spiral::L 50.0 46.0 53.7 46.3 56.4 50.0 55.3 55.3 50.0 58.8 43.0 57.0 38.9 50.0 41.3 41.3 50.0 36.5 60.4 39.6 65.9 50.0 62.1 62.1 50.0 68.2 36.3 63.7 29.4 50.0 34.6 34.6 50.0 27.0 67.1 32.9 75.4 50.0 68.8 68.8 50.0 77.8 29.5 70.5 19.9 50.0 27.9 27.9 50.0 17.5 73.8 26.2 84.9 50.0 75.5 75.5 50.0 87.2 22.8 77.2 10.4 50.0 21.1 21.1 50.0 8.0|Cross threads::L 50 4 50 96 82 82 18 18 4 50 96 50 82 18 18 82
`);
}

;return FLOWERS; });
