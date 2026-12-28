/* made by build.js; change the original file instead */
PACK("leaves", () => {
const FLOWERS = [];
/* 500 leaves, all real plants. Uses sketch.js; load after flowers.js and before app.js.
   One row is:  Name | botanical name | shape and its settings | colours | tip
   Colours are letters from PAL: middle of the leaf / edge / pattern or fruit. */
{
const PAL = { g: '#6fae62', d: '#3f7d4c', l: '#a5cf7d', y: '#d3dc6a', s: '#b9c9bd', b: '#83aaa8', r: '#d2402f', o: '#ee8430', w: '#f6c33c', p: '#7b4a86', c: '#a9693c', k: '#ef9fb4', x: '#f7f0cf', n: '#5b3440', u: '#4763b0', t: '#c9a27a', h: '#ffffff', q: '#e6603f' };
const Q = (c, i) => PAL[c[i] || c[0]], fillOf = (S, c, x, y, r) => c[1] && c[1] !== c[0] ? S.gr(x, y, r, Q(c, 0), Q(c, 1)) : Q(c, 0);
const V = 'Light, quick lines. Stop just before the edge.';
const lines = (S, on, L, say, hint = V, w = .8) => L.forEach((P, i) => S.ln(P, { on, w, say: i ? undefined : say, hint }));
/* width of a leaf at s (0 = stalk, 1 = tip), before teeth and lobes */
const prof = (s, a, b) => { const m = a / (a + b), pk = m ** a * (1 - m) ** b; return s ** a * (1 - s) ** b / pk; };
const half = (o, W, L, A, side, k = 1) => {
  const N = 260, out = [], T = o.t ? .2 * o.t : 0;
  for (let i = 0; i <= N; i++) {
    const s = i / N, q = Math.min(1, s / (1 - T)); let w = prof(q, o.a, o.b), ax = s; if (T && s > .6) w = Math.max(w, .1 * (1 - s) / T);
    if (o.p) { const f = (s * 1.04 + .02) * o.p % 1, e = Math.min(1, s * 9) * Math.min(1, (1 - s) * 7); if (o.o === 2) w *= 1 - o.d * e * Math.exp(-(((f - .5) / .1) ** 2)); else if (o.o) { const z = f < .72 ? f / .72 : (1 - f) / .28; w *= 1 - o.d * e * (1 - z ** 1.5); ax += .05 * e * z; } else w *= 1 - o.d * e * (.5 + .5 * Math.cos(f * 2 * Math.PI)) ** .8; }
    if (o.s) { const f = s * o.s % 1, e = Math.min(1, s * 8) * Math.min(1, (1 - s) * 9); w *= 1 - (o.p ? .1 : o.d) * e * (f < .75 ? 1 - f / .75 : (f - .75) / .25); }
    if (o.r) w *= 1 + .07 * o.r * Math.sin(s * Math.PI * 2 * 6 + side) * Math.min(1, s * 6) * Math.min(1, (1 - s) * 6);
    if (o.h) ax -= o.h * .46 * Math.sin(Math.PI * Math.min(1, s / .34));
    if (o.y) ax -= o.y * .2 * Math.max(0, 1 - w * 1.8) * (s > .5 ? 1 : 0);
    out.push(A(ax, side * w * W / 2 * k));
  }
  return out;
};
/* one simple leaf, drawn side by side */
const simple = (S, x, y, ang, L, o, c, pre = '') => {
  o = { w: .5, a: .7, b: .7, v: 6, d: .12, ...o }; if (o.h) { o.a = Math.max(.55, o.a); if (o.b > .45) o.b = Math.max(1, o.b); } if (o.a > .75 && o.b > .35) o.b = Math.max(.66, o.b); const W = L * o.w, bd = o.e ? o.e * 10 : 8, A = (t, off = 0) => axisAt(x, y, ang, L, bd, t, off), say = t => pre ? pre + t[0].toLowerCase() + t.slice(1) : t;
  const l = half(o, W, L, A, -1), r = half(o, W, L, A, 1), poly = [...l, ...r.slice().reverse()], mid = A(.5), edge = o.x === 'e', base = edge ? Q(c, 2) : fillOf(S, c, ...mid, L * .55);
  const hint = o.p ? 'Go in and out, making the lobes one at a time.' : o.s ? 'Little teeth all the way up, like a saw.' : o.r ? 'Let the line ripple as you go up.' : 'One smooth curve from the stalk to the tip.';
  const it = S.add(l, { mask: poly, fill: base, say: say('Left edge'), hint }); S.ln(r, { z: it.z, say: say('Right edge'), hint: 'Match the first side, back to back.' });
  if (edge || o.x === 'm') { const k = edge ? .7 : .36, q = { ...o, s: 0, r: 1.4 }; S.add([...half(q, W, L, A, -1, k), ...half(q, W, L, A, 1, k).reverse()].map(p => p), { on: it, solid: true, say: say(edge ? 'The pale border' : 'A flame down the middle'), hint: edge ? 'A wobbly line just inside the edge.' : 'A wavy shape along the centre.', fill: edge ? fillOf(S, c, ...mid, L * .5) : Q(c, 2) }); }
  const m = o.m || 'p', n = o.v, wAt = t => prof(t, o.a, o.b) * W / 2;
  if (o.x === 'z' || o.x === 'n') range(n).forEach(i => [-1, 1].forEach(d => { const t = .1 + .72 * i / n, p = A(t); S.add(petal(p[0], p[1], ang + bd * t + d * 56, wAt(t + .06) * 1.12, o.x === 'n' ? 7 : L * .5 / n, { a: .5, b: .8, bend: -d * 16 }), { on: it, solid: true, say: i || d > 0 ? undefined : say(o.x === 'n' ? 'Bright veins' : 'Painted stripes'), hint: 'Slim shapes fanning out from the middle.', fill: Q(c, 2) }); }));
  if (o.x === 's') { const P = range(17).map(i => { const t = .14 + .72 * i / 17; return A(t, ((i * 7 % 5) / 2 - 1) * wAt(t) * .72); }); P.forEach((p, i) => S.add(ell(p[0], p[1], 5 + i * 3 % 5, 4 + i % 3, i * 40), { on: it, solid: true, say: i ? undefined : say('Spots'), hint: 'Scatter them, some big and some small.', fill: Q(c, 2) })); }
  if (o.x === 'o') range(3).forEach(i => [-1, 1].forEach(d => { const t = .26 + i * .17, p = A(t, d * wAt(t) * .36); S.add(ell(p[0], p[1], 7, 15, ang + d * 62), { on: it, solid: true, say: i || d > 0 ? undefined : say('Holes'), hint: 'Ovals near the middle line.', fill: '#fffefb' }); }));
  const top = o.y ? .82 : .95; lines(S, it, [range(20).map(i => A(top * i / 19))], say('Middle line'), 'One line from the stalk up to the tip.', 1);
  if (m === 'l') [-1, 1].forEach(d => lines(S, it, range(Math.max(2, n >> 1)).map(j => range(20).map(i => { const t = .02 + .93 * i / 19; return A(t, d * wAt(t) * (j + 1) / ((n >> 1) + 1)); })), say(d < 0 ? 'Long lines on the left' : 'Long lines on the right'), 'They all run from the bottom to the tip.'));
  else if (m === 'c') [-1, 1].forEach(d => lines(S, it, range(n).map(j => range(12).map(i => { const u = i / 11, t = .05 + .55 * j / n + u * .38; return A(t, d * wAt(Math.min(.98, t)) * .86 * Math.sin(u * Math.PI / 2)); })), say(d < 0 ? 'Curved veins on the left' : 'Curved veins on the right'), 'They sweep up towards the tip.'));
  else if (o.x !== 'z' && o.x !== 'n' && n) [-1, 1].forEach(d => lines(S, it, range(n).map(i => { const t = (o.p ? .02 : .06) + .76 * i / n, up = .09 + .15 * o.w; return range(8).map(j => A(t + up * j / 7 * (1 - .3 * t), d * wAt(Math.min(.96, t + up)) * (o.p ? .82 : .86) * j / 7)); }), say(d < 0 ? 'Veins on the left' : 'Veins on the right')));
  return { it, A };
};
const stalk = (S, P, w = 4.6, name = 'stalk') => S.stem(P, w, { name, hint: 'A short line, a little thicker at the end.', fill: '#93a862' });
/* something from the same plant, beside the leaf */
const extra = (S, f, k, x = 296, y = 392) => {
  if (!f) return; const F = PAL[k] || PAL.r;
  if (f === 'a') { [[x, y, 0], [x + 44, y - 26, 18]].forEach(([u, v, a], i) => { S.add([...ell(u, v - 9, 19, 11, 0, -90, 180), [u + 19, v - 5], [u - 19, v - 5], [u - 19, v - 9]], { say: `Acorn ${i + 1}: cup`, hint: 'A shallow cap.', fill: '#9a6a3c' }); S.add(petal(u, v - 8, 180, 42, 32, { a: .35, b: .4 }), { say: 'The nut', hint: 'A smooth oval with a tiny point.', fill: '#d9ad5c' }); S.ln([[u, v - 20], [u + 3, v - 34]], { z: -3000 }); }); }
  else if (f === 'k') [-1, 1].forEach(d => { S.add(ell(x + d * 10, y, 10, 9), { say: d < 0 ? 'First seed' : 'Second seed', hint: 'A small bump.', fill: F }); S.add(petal(x + d * 6, y - 2, d * 112, 66, 27, { a: .6, b: .35, bend: d * 18 }), { say: 'Its wing', hint: 'Like one blade of a propeller.', fill: PAL.t }); });
  else if (f === 'c') { const it = S.add(petal(x, y - 40, 180, 88, 52, { a: .4, b: .5 }), { say: 'A cone', hint: 'A fat oval, hanging down.', fill: '#a9774a' }); lines(S, it, range(6).map(i => range(13).map(j => [x - 30 + j * 5, y - 26 + i * 13 + Math.abs(Math.sin(j * Math.PI / 3)) * 7])), 'Scales on the cone', 'Rows of little curves.'); }
  else if (f === 'n') { S.add(fringe(x, y, 24, 36, 17, { flat: .04, rnd: S.r }), { say: 'Spiky case', hint: 'A quick zigzag circle.', fill: F }); lines(S, S.items[S.items.length - 1], [[[x - 20, y + 4], [x, y + 9], [x + 20, y + 3]]], 'The crack where it opens'); }
  else if (f === 'p') { [0, 1].forEach(i => S.add(petal(x + i * 34, y - 50 + i * 12, 180 - i * 8, 104, 19, { a: .35, b: .5, bend: 14 }), { say: i ? 'Second pod' : 'A pod', hint: 'Long and slim.', fill: F })); }
  else if (f === 'b') [[0, 0], [20, 8], [-18, 12], [6, 24], [28, 28], [-8, 38], [16, 44]].forEach(([u, v], i) => { S.add(ell(x + u, y + v - 14, 11), { say: `Berry ${i + 1} of 7`, hint: 'A small circle.', fill: F }); });
  else if (f === 'f') { S.add(ell(x, y, 38, 36), { say: 'The fruit', hint: 'A plump circle.', fill: S.gr(x - 10, y - 12, 56, hexUp(F), F) }); S.ln(spline([[x, y - 34], [x + 4, y - 50], [x + 14, y - 62]]), { say: 'Its stalk' }); S.ln(spline([[x - 22, y - 10], [x - 18, y - 20], [x - 8, y - 25]]), { z: 700, say: 'A shine mark', hint: 'One small curve.' }); }
  else if (f === 'o') { S.add(petal(x, y - 48, 180, 92, 62, { a: .5, b: .5 }), { say: 'The fruit', hint: 'A smooth egg shape.', fill: S.gr(x - 10, y - 10, 60, hexUp(F), F) }); S.ln(spline([[x, y - 46], [x + 4, y - 62], [x + 12, y - 72]]), { say: 'Its stalk' }); }
  else if (f === 't') { const it = S.add(petal(x, y - 56, 180, 104, 22, { a: .3, b: .4, bend: 10 }), { say: 'A catkin', hint: 'A long soft tail.', fill: F }); lines(S, it, range(8).map(i => [[x - 9, y - 44 + i * 10], [x, y - 39 + i * 10], [x + 9, y - 44 + i * 10]]), 'Fluff on the catkin', 'Small V shapes all the way down.'); }
};
const hexUp = h => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(h.substr(i, 2), 16), 255, .45)).toString(16).padStart(2, '0')).join('');

const F = {
  leaf(S, o, c) {
    const L = 290 * (o.l || 1); S.guideLine([[200, 370], [204, 220], [220, 370 - L]], 'Press softly. The leaf grows up along this curve.');
    simple(S, 200, 370, 0, L, o, c, o.n ? 'Big leaf: ' : ''); stalk(S, [[200, 372], [197, 410], [190, 370 + 76 * (o.k ?? 1)]]);
    if (o.n) { simple(S, 194, 398, -58, L * .58, o, c, 'Small leaf: '); }
    extra(S, o.f, c[2]);
  },
  palm(S, o, c) { /* lobes spreading from the stalk */
    o = { n: 5, d: .5, t: 2, g: 108, k: .4, ...o }; const X = 200, Y = 315, R = 235 * (o.l || 1), pt = (a, r) => polar(X, Y, a, r), A = range(o.n).map(i => lerp(-o.g, o.g, i / (o.n - 1))), Ls = A.map((_, i) => R * (1 - o.k * Math.abs(2 * i / (o.n - 1) - 1) ** 1.25)); S.guide(X, Y - R * .4, R * .82, R * .78, 'the leaf');
    const gap = A[1] - A[0], sin = i => i < 0 ? pt(-o.g - gap * .55, Ls[0] * .42) : i >= o.n - 1 ? pt(o.g + gap * .55, Ls[0] * .42) : pt((A[i] + A[i + 1]) / 2, Math.min(Ls[i], Ls[i + 1]) * (1 - o.d));
    const edge = (p, q, d, j) => { const out = [], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), nx = dy / l * d, ny = -dx / l * d, B = l * (o.r ? .24 : .13) * (o.w || 1); const at = (u, e = 0) => [p[0] + dx * u + nx * (B * Math.sin(u ** (j ? 1.4 : .8) * Math.PI) + e), p[1] + dy * u + ny * (B * Math.sin(u ** (j ? 1.4 : .8) * Math.PI) + e)]; if (o.r || !o.t) range(9).forEach(i => out.push(at((i + .5) / 9))); else range(o.t).forEach(i => { const u = (i + .75) / (o.t + .55), e = l * .11; j ? out.push(at(1 - u + .02, -e * .1), at(1 - u - .02, e)) : out.push(at(u - .02, e), at(u + .02, -e * .1)); }); return out; };
    const L = [], Rr = []; let pts = [[X, Y]]; A.forEach((a, i) => { const s0 = sin(i - 1), s1 = sin(i), tip = pt(a, Ls[i]); const e0 = edge(s0, tip, 1, 0), e1 = edge(s1, tip, -1, 0).reverse(); pts.push(s0, ...e0, tip, ...e1); }); pts.push(sin(o.n - 1), [X, Y]);
    if (o.r) { const q = pts.slice(1, -1); pts = [[X, Y], ...spline(q, 4), [X, Y]]; }
    const midI = pts.reduce((m, p, i) => p[1] < pts[m][1] ? i : m, 0), it = S.add(pts.slice(0, midI + 1), { mask: pts, fill: fillOf(S, c, X, Y - R * .25, R * .9), say: 'Left half of the outline', hint: o.r ? 'Smooth bumps, one lobe after another.' : 'Out to each point and back in again.' }); S.ln(pts.slice(midI), { z: it.z, say: 'Right half of the outline', hint: 'Mirror the first half.' });
    lines(S, it, A.map((a, i) => [[X, Y], pt(a, Ls[i] * .9)]), 'Main veins', 'One line from the stalk to the tip of every lobe.', 1);
    if (o.x === 's') range(12).forEach((_, i) => S.add(ell(...pt(lerp(-90, 90, (i * 5 % 12) / 11), R * (.25 + (i % 3) * .12)), 7, 5, i * 30), { on: it, solid: true, say: i ? undefined : 'Spots', hint: 'Scatter them about.', fill: Q(c, 2) }));
    lines(S, it, A.flatMap((a, i) => [.42, .62].flatMap(u => [-1, 1].map(d => { const p = pt(a, Ls[i] * u); return [p, polar(p[0], p[1], a + d * 42, Ls[i] * .15)]; }))), 'Small side veins', 'Short pairs along each main vein.', .7);
    stalk(S, [[X, Y + 1], [X + 4, Y + 70], [X - 6, Y + 140]]); extra(S, o.f, c[2], 314, 420);
  },
  fing(S, o, c) { /* leaflets from one point */
    o = { n: 5, l: 1, w: .36, g: 100, a: .8, b: .7, v: 5, ...o }; const X = 200, Y = 300, R = 215 * o.l, A = range(o.n).map(i => o.n > 1 ? (o.g >= 180 ? -180 + 360 / o.n * (i + (o.n % 2 ? .5 : 0)) : lerp(-o.g, o.g, i / (o.n - 1))) : 0).sort((a, b) => Math.abs(a) - Math.abs(b)); S.guide(X, Y - (o.g >= 180 ? 0 : R * .3), R * .95, R * .85, 'the leaf');
    A.forEach((a, i) => { const L = R * (o.g >= 180 ? .8 : 1 - .34 * (Math.abs(a) / Math.max(1, o.g)) ** 1.5), p = polar(X, Y, a, o.k ? 16 : 4), it = S.add(petal(p[0], p[1], a, L, L * o.w, { a: o.a, b: o.b, ser: o.s || 0, sd: o.d || .14, notch: o.h ? .13 * o.h : 0, teeth: o.t || 0, td: .16, bend: a * .06 }), { say: `Leaflet ${i + 1} of ${o.n}`, hint: o.h ? 'A heart, with its point at the stalk.' : 'Out along one side, round the tip and back.', fill: fillOf(S, c, X, Y, R) }); const ax = (t, f = 0) => axisAt(p[0], p[1], a, L, a * .06, t, f); if (o.x === 'm') S.add(petal(...ax(.3), a, L * .3, L * o.w * .7, { a: .5, b: .3, notch: .3 }), { on: it, solid: true, fill: Q(c, 2) }); lines(S, it, [[ax(0), ax(.9)], ...(o.n < 10 ? range(o.v).flatMap(j => [-1, 1].map(d => { const t = .16 + .6 * j / o.v; return [ax(t), ax(t + .1, d * L * o.w * .34)]; })) : [])], undefined); });
    stalk(S, [[X, Y], [X + 4, Y + 80], [X - 6, Y + 150]]); extra(S, o.f, c[2], 314, 420);
  },
  pin(S, o, c) { /* leaflets in pairs along a stalk */
    o = { n: 5, l: 1, w: .38, a: .7, b: .75, u: 60, ...o }; const st = spline([[214, o.e ? 74 : 110], [204, 240], [196, 460]]), at = t => { const i = Math.min(st.length - 2, Math.max(1, Math.round(t * (st.length - 1)))); return [...st[i], Math.atan2(st[i - 1][0] - st[i + 1][0], st[i + 1][1] - st[i - 1][1]) / DEG]; }; S.guideLine([[214, 60], [204, 240], [196, 460]], 'Press softly. The leaflets sit along this line.');
    const one = (x, y, a, L, say, d) => { const it = S.add(petal(x, y, a, L, L * o.w, { a: o.a, b: o.b, ser: o.s || 0, sd: o.d || .15, bend: d * 12, skew: 0 }), { say, hint: 'Pointed at both ends, wider in the middle.', fill: fillOf(S, c, 204, 240, 210) }); lines(S, it, [range(6).map(j => axisAt(x, y, a, L, d * 12, j / 6.6)), ...(L > 62 && o.w > .25 ? range(3).flatMap(j => [-1, 1].map(q => { const t = .2 + j * .2; return [axisAt(x, y, a, L, d * 12, t), axisAt(x, y, a, L, d * 12, t + .1, q * L * o.w * .33)]; })) : [])], undefined); };
    if (!o.e) one(214, 112, 4, 100 * o.l * (o.q || 1), 'Leaflet at the tip', 0); const every = o.n > 9 ? 2 : 1;
    range(o.n).forEach(i => { const t = .05 + .66 * i / Math.max(1, o.n - 1), [x, y, a] = at(o.n < 2 ? .3 : t), k = .72 + .28 * Math.sin(Math.PI * (.3 + .55 * i / o.n)); [-1, 1].forEach(d => { const L = 118 * o.l * k, say = d > 0 || i % every ? undefined : every > 1 ? `Leaflets, part ${i / 2 + 1} of ${Math.ceil(o.n / 2)}` : `Pair of leaflets ${i + 1} of ${o.n}`; if (o.z) { const P = range(7).map(j => axisAt(x, y, a + d * o.u, L * 1.05, d * 10, j / 6)); range(o.z).forEach(j => { const u = .16 + .84 * j / o.z, p = axisAt(x, y, a + d * o.u, L * 1.05, d * 10, u); [-1, 1].forEach(q => S.add(petal(p[0], p[1], a + d * o.u + q * 62, 17 * o.l, 8 * o.l, { a: .5, b: .4 }), { say: j || q > 0 ? undefined : say, hint: 'Tiny leaflets along a side branch, like a feather.', fill: Q(c, (i + j) % 2) })); }); S.ln(P, { z: -4000 }); } else one(x, y, a + d * o.u, L, say, d); }); });
    stalk(S, [[214, o.e ? 74 : 110], [204, 240], [196, 460]], 4.8, 'middle stalk'); if (o.j) range(6).forEach(i => { const [x, y] = at(.1 + i * .15); S.ln([[x, y], [x + (i % 2 ? 9 : -9), y - 5]], { say: i ? undefined : 'Prickles', hint: 'Tiny sharp ticks.' }); }); extra(S, o.f, c[2], 316, 424);
  },
  fern(S, o, c) {
    o = { n: 13, l: 1, w: .24, m: .3, ...o }; const st = spline(o.c ? [[250, 96], [214, 70], [186, 120], [202, 260], [196, 470]] : [[232, 40], [208, 150], [200, 280], [194, 470]], 24), N = st.length - 1; S.guideLine(o.c ? [[250, 96], [214, 70], [186, 120], [202, 260], [196, 470]] : [[232, 40], [208, 150], [200, 280], [194, 470]], 'Press softly. This is the backbone of the frond.');
    range(o.n).forEach(i => { const q = (i + .4) / o.n, t = (o.c ? .32 : .02) + q * (o.c ? .5 : .76), j = Math.max(1, Math.min(N - 1, Math.round(t * N))), [x, y] = st[j], a = Math.atan2(st[j - 1][0] - st[j + 1][0], st[j + 1][1] - st[j - 1][1]) / DEG, f = 1 - q, k = f < o.m ? .55 + .45 * f / o.m : ((1 - f) / (1 - o.m)) ** .8, L = Math.max(13, 132 * o.l * k); [-1, 1].forEach(d => { const it = S.add(petal(x, y, a + d * (o.u || 66), L, Math.max(8, L * o.w * (o.s ? 1.25 : 1)), { a: .32, b: o.b || .75, ser: o.s && L > 26 ? o.s : 0, sd: o.d || .5, bend: -d * 14 }), { say: d < 0 ? `Pair ${i + 1} of ${o.n}` : undefined, hint: i ? 'A little longer than the pair above.' : 'Start small at the tip and work down.', fill: Q(c, i % 2) }); if (L > 26) S.ln(range(6).map(z => axisAt(x, y, a + d * (o.u || 66), L, -d * 14, z / 6)), { on: it, w: .7 }); if (o.j && L > 40) S.dots(range(4).flatMap(z => [-1, 1].map(e => axisAt(x, y, a + d * 66, L, -d * 14, .2 + z * .17, e * L * o.w * .24))), { w: 2.2, z: it.z + .4 }); }); });
    if (o.c) S.ln(range(46).map(i => { const a = -60 + i * 17, r = 30 - i * .62; return [226 + Math.sin(a * DEG) * r, 100 - Math.cos(a * DEG) * r]; }), { say: 'Curled tip', hint: 'Round and round, like a snail shell.', w: 1.6 });
    stalk(S, o.c ? [[200, 96], [188, 130], [202, 260], [196, 470]] : [[232, 40], [208, 150], [200, 280], [194, 470]], 4.6, 'backbone');
  },
  need(S, o, c) { /* conifer twigs */
    o = { k: 'f', l: 1, n: 16, w: 6, ...o }; const st = spline([[282, 58], [236, 170], [180, 300], [130, 452]], 20), N = st.length - 1, at = t => { const j = Math.max(1, Math.min(N - 1, Math.round(t * N))); return [...st[j], Math.atan2(st[j - 1][0] - st[j + 1][0], st[j + 1][1] - st[j - 1][1]) / DEG]; }, nd = (x, y, a, L, say, i, b = 0) => S.add(petal(x, y, a, L, o.w, { a: .25, b: o.b || .3, bend: b }), { say, hint: 'Slim and stiff. Keep them close together.', fill: Q(c, i % 2) });
    if (o.k === 's') { [[.02, 0, 80], ...range(o.n > 12 ? 8 : 6).map(i => [.1 + i * .1, i % 2 ? 1 : -1, 128 - Math.abs(i - 4) * 9])].forEach(([t, d, L], i, Z) => { const [x, y, a] = at(t); const B = (X, Y, A, l, say) => S.add(petal(X, Y, A, l, 15 * o.l, { a: .25, b: .3, ser: Math.round(l / 9), sd: .34 }), { say, hint: 'A bumpy finger covered in tiny scales.', fill: Q(c, i % 2) }); B(x, y, a + d * 48, L * o.l, `Scaly branch ${i + 1} of ${Z.length}`); if (d) [.35, .62].forEach((u, j) => { const p = axisAt(x, y, a + d * 48, L * o.l, 0, u); B(p[0], p[1], a + d * 48 + (j ? -44 : 44), L * .42 * o.l); }); }); }
    else if (o.k === 'b' || o.k === 'k') { const m = o.k === 'b' ? 5 : 8; range(m).forEach(i => { const t = .02 + .7 * i / m, [x, y, a] = at(t), d = i % 2 ? 1 : -1, cnt = o.k === 'k' ? 11 : o.n; range(cnt).forEach(j => { const sp = o.k === 'k' ? lerp(-82, 82, j / (cnt - 1)) : (cnt > 1 ? lerp(-15, 15, j / (cnt - 1)) : 0); [0, o.k === 'b' ? 1 : 0].filter((v, z) => !z || v).forEach(z => nd(x, y, a + (z ? -d : d) * (o.k === 'k' ? 56 : 40) + sp, (o.k === 'k' ? 42 : 118) * o.l, j || z ? undefined : `Bundle ${i + 1} of ${m}`, j, o.k === 'b' ? d * 10 : 0)); }); }); }
    else range(o.n).forEach(i => { const t = .01 + .8 * i / o.n, [x, y, a] = at(t), g = Math.floor(i / 3), L = 50 * o.l * (i < 3 ? .7 : 1); if (o.k === 'r') nd(x, y, a + (i % 2 ? 14 : -14), L * .75, undefined, i); [-1, 1].forEach(d => nd(x, y, a + d * (o.u || 58), L, d < 0 && i % 3 === 0 ? `Needles, part ${g + 1} of ${Math.ceil(o.n / 3)}` : undefined, i)); });
    S.stem([[282, 58], [236, 170], [180, 300], [130, 452]], 6, { name: 'twig', fill: '#a5846a' }); extra(S, o.f, c[2], 306, 356);
  },
  sprig(S, o, c) { /* a twig with several leaves */
    o = { n: 5, l: 1, w: .42, a: .7, b: .7, u: 52, v: 3, ...o }; const pt = [[220, 96], [208, 220], [196, 460]], st = spline(pt, 24), N = st.length - 1; S.guideLine([[222, 60], [208, 220], [196, 460]], 'Press softly. The twig follows this line.');
    const one = (x, y, a, L, say, d, i) => { const it = S.add(petal(x, y, a, L, L * o.w, { a: o.a, b: o.b, ser: o.s || 0, sd: o.d || .14, bend: d * 12, notch: o.h ? .1 : 0 }), { say, hint: 'Out along one side to the tip, and back.', fill: o.x === 'e' ? Q(c, 2) : fillOf(S, c, x, y, L * 1.1) }); if (o.x === 'e') S.add(petal(...axisAt(x, y, a, L, d * 12, .06), a, L * .84, L * o.w * .62, { a: o.a, b: o.b, bend: d * 12 }), { on: it, solid: true, fill: Q(c, i % 2) }); lines(S, it, [range(7).map(j => axisAt(x, y, a, L, d * 12, j / 7.2)), ...(L > 50 && o.v ? range(o.v).flatMap(j => [-1, 1].map(q => { const t = .2 + .5 * j / o.v; return [axisAt(x, y, a, L, d * 12, t), axisAt(x, y, a, L, d * 12, t + .13, q * L * o.w * .32)]; })) : [])], undefined); };
    one(220, 98, 6, 92 * o.l, 'Leaf at the top', 0, 0); range(o.n).forEach(i => { const j = Math.round((.04 + .68 * i / o.n) * N) + 1, [x, y] = st[j], a = Math.atan2(st[j - 1][0] - st[j + 1][0], st[j + 1][1] - st[j - 1][1]) / DEG, L = 112 * o.l * (.78 + .22 * Math.sin(Math.PI * (i + 1) / (o.n + 1))); if (o.g) range(o.g).forEach(z => one(x, y, a + lerp(-104, 104, z / (o.g - 1)), L * .8, z ? undefined : `Ring of leaves ${i + 1} of ${o.n}`, 0, i)); else if (o.k) one(x, y, a + (i % 2 ? 1 : -1) * o.u, L, `Leaf ${i + 2} of ${o.n + 1}`, i % 2 ? 1 : -1, i); else [-1, 1].forEach(d => one(x, y, a + d * o.u, L, d < 0 ? `Pair ${i + 1} of ${o.n}: left` : 'And its twin on the right', d, i)); if (o.j && i < 4) [-1, 1].forEach(d => { S.add(ell(x + d * 15, y - 16, 9), { z: 60 - i, say: d < 0 && !i ? 'Berries by the stem' : undefined, hint: 'Small circles tucked in the corners.', fill: Q(c, 2) }); }); });
    S.stem(pt, 5, { name: 'twig', fill: o.o ? '#a5846a' : '#93a862' });
  },
  ros(S, o, c) { /* rosettes seen from above */
    o = { n: 8, l: 3, w: .5, a: .7, b: .6, ...o }; S.guide(200, 250, 165, 165, 'the rosette'); range(o.l).forEach(i => { const q = (i + 1) / o.l, L = 165 * q; S.ring(200, 250, { n: o.n, off: i * 180 / o.n + i * 7, r0: 4 + i * 5, L, W: L * o.w, a: o.a, b: o.b, jit: .03, ser: o.s && q > .4 ? o.s : 0, sd: .14, fill: S.gr(200, 250, 170, Q(c, 0), Q(c, 1)), name: ['Middle leaf', 'Next leaf', 'Outer leaf', 'Biggest leaf'][o.l === 2 && i ? 2 : i], hint: i ? 'Put each one in a gap between the leaves before.' : 'Start small, right in the middle.' }).forEach((it, j) => { if (o.x === 's' && q > .4) range(3).forEach(z => { const p = it.vein(.35 + z * .18, .36 + z * .18, z % 2 ? .2 : -.2)[0]; S.add(ell(...p, 5, 4), { on: it, solid: true, fill: Q(c, 2) }); }); else if (o.x === 'z' && q > .4) range(4).forEach(z => S.ln([it.vein(.3 + z * .14, .31 + z * .14, -.3)[0], it.vein(.3 + z * .14, .31 + z * .14, .3)[0]], { on: it, w: 1 })); else if (o.v) S.ln(it.vein(.1, .8), { on: it, w: .8 }); }); });
  },
  blade(S, o, c) { /* long leaves from the ground */
    o = { n: 7, l: 1, w: 26, b: .9, r: 1, ...o }; const A = range(o.n).map(i => (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 12 * o.r); A.forEach((a, i) => { const L = (300 - Math.abs(a) * 1.4 - i * 5) * o.l, x = 200 + a * .9, bd = a * (o.g ?? .8), it = S.add(petal(x, 440, a, L, o.w, { a: .2, b: o.b, bend: bd, ser: o.s || 0, sd: .2 }), { say: `Long leaf ${i + 1} of ${o.n}`, hint: i ? 'Lean each one out a bit further.' : 'Up to the tip and back down.', fill: o.x === 'e' ? Q(c, 2) : Q(c, i % 2) }), ax = (t, f = 0) => axisAt(x, 440, a, L, bd, t, f); if (o.x === 'e') S.add(petal(x, 440, a, L * .93, o.w * .62, { a: .2, b: o.b, bend: bd }), { on: it, solid: true, fill: Q(c, i % 2), say: i ? undefined : 'Green middle', hint: 'A thinner leaf inside each one.' }); if (o.x === 'z') range(9).forEach(j => S.ln(range(5).map(z => ax(.12 + j * .085 + (z % 2) * .018, (z / 2 - 1) * o.w * .42)), { on: it, w: .9 })); else if (o.x === 's') range(9).forEach(j => S.add(ell(...ax(.12 + j * .085, (j % 3 - 1) * o.w * .24), 4.5, 3), { on: it, solid: true, fill: Q(c, 2) })); else if (o.w > 9) S.ln(range(10).map(j => ax(.04 + j * .095)), { on: it, w: .8 }); }); S.ln(spline([[84, 442], [150, 438], [250, 444], [318, 440]]), { say: 'The ground', hint: 'One bumpy line.' });
  },
  disc(S, o, c) { /* round leaves with the stalk in the middle */
    o = { n: 9, k: 1, l: 1, ...o }; const X = 200, Y = 190, R = 145 * o.l; S.guide(X, Y, R + 6, R * o.k + 6, 'the leaf'); const cut = o.c, C = o.c ? [X, Y + R * .1] : [X, Y - R * .06], P = range(181).map(i => { const a = cut ? 180 + o.c * 13 + i / 180 * (360 - o.c * 26) : i * 2, q = R * (1 + (o.r || 0) * .035 * Math.sin(a * DEG * (o.z || 9))) * (o.s ? 1 - .06 * (i * o.s / 180 % 1) : 1); return [X + Math.sin(a * DEG) * q, Y - Math.cos(a * DEG) * q * o.k]; }), out = cut ? [C, ...P, C] : P, it = S.add(out, { say: 'Round outline', hint: cut ? 'Nearly a full circle, with one slice missing.' : 'One big easy circle.', fill: o.x === 'e' ? Q(c, 2) : fillOf(S, c, X, Y, R) });
    if (o.x === 'e') S.add(P.map(([x, y]) => [lerp(X, x, .78), lerp(Y, y, .78)]), { on: it, solid: true, say: 'Inner ring', hint: 'A wobbly circle inside.', fill: fillOf(S, c, X, Y, R * .8) }); if (!cut && !o.b) S.add(ell(...C, 6), { on: it, solid: true, say: 'Where the stalk joins', hint: 'A small dot near the middle.', fill: PAL.l });
    range(o.n).forEach(i => { const a = cut ? 180 + 28 + (i + .5) / o.n * 304 : i * 360 / o.n, e = q => [lerp(C[0], X + Math.sin(a * DEG) * R, q), lerp(C[1], Y - Math.cos(a * DEG) * R * o.k, q)]; S.ln([C, e(.86)], { on: it, w: .9, say: i ? undefined : 'Veins like wheel spokes', hint: 'They spread from one point.' }); }); if (!o.b) range(o.n).forEach(i => { const a = cut ? 208 + (i + .5) / o.n * 304 : i * 360 / o.n, p = [lerp(C[0], X + Math.sin(a * DEG) * R, .55), lerp(C[1], Y - Math.cos(a * DEG) * R * o.k, .55)]; [-28, 28].forEach((d, j) => S.ln([p, [p[0] + Math.sin((a + d) * DEG) * R * .24, p[1] - Math.cos((a + d) * DEG) * R * .24 * o.k]], { on: it, w: .7, say: i || j ? undefined : 'Forks at the ends', hint: 'Every spoke splits into a small V.' })); });
    if (o.w) [[60, 356, 280], [96, 374, 200]].forEach(([x, y, w], i) => S.ln(range(30).map(j => [x + w * j / 29, y + Math.sin(j * .8) * 4]), { say: i ? undefined : 'Ripples on the water', hint: 'Wavy lines underneath.' })); else stalk(S, [[X, Y + R * o.k * (cut ? .1 : .9)], [X + 8, Y + R + 70], [X - 8, Y + R + 150]], 4.8);
  },
  fan(S, o, c) { /* fan palms */
    o = { n: 17, g: 128, l: 1, w: 1, ...o }; const X = 200, Y = 270; S.guide(X, Y - 40, 190, 180, 'the fan'); const A = range(o.n).map(i => lerp(-o.g, o.g, i / (o.n - 1))).sort((a, b) => Math.abs(a) - Math.abs(b)); A.forEach((a, i) => { const L = 205 * o.l * (1 - .22 * (Math.abs(a) / o.g) ** 2), it = S.add(petal(X, Y, a, L, 2 * Math.PI * L * .56 * o.w * (o.g / 180) / o.n, { a: .9, b: o.b || .75, bend: a * .08, notch: o.h ? .14 : 0 }), { say: i % 2 && i ? undefined : i ? `Next blades, ${Math.ceil(i / 2) + 1} of ${Math.ceil(o.n / 2)}` : 'Middle blade', hint: 'Long and pointed, all from one spot.', fill: Q(c, i % 2) }); S.ln([polar(X, Y, a, 6), axisAt(X, Y, a, L, a * .08, .88)], { on: it, w: .8 }); }); stalk(S, [[X, Y], [X + 6, Y + 90], [X - 4, Y + 190]], 7);
  },
  gink(S, o, c) { const P = [[200, 330], [150, 262], [70, 206], [78, 170], [104, 146], [136, 118], [170, 108], [192, 112], [199, 176], [208, 112], [232, 106], [268, 118], [300, 146], [324, 172], [330, 206], [250, 262], [200, 330]], out = [[200, 330], ...spline([[200, 330], [150, 262], [70, 206]]), ...spline(P.slice(2, 8), 6), P[8], ...spline(P.slice(9, 15), 6), ...spline([[330, 206], [250, 262], [200, 330]])], it = S.add(out, { say: 'Fan outline', hint: 'Like a skirt with a split in the hem.', fill: fillOf(S, c, 200, 300, 230) }); lines(S, it, range(13).map(i => { const a = -50 + i * 8.3; return [polar(200, 330, a * .5, 60), polar(200, 330, a, 205)]; }), 'Fine lines across the fan', 'They all spread up from the stalk.'); stalk(S, [[200, 328], [204, 390], [190, 460]]); extra(S, o.f, c[2], 296, 410); },
  coil(S, o, c) { /* a fern tip still curled up */
    const X = 214, Y = 160, R = 84, sp = range(110).map(i => { const a = 268 - i * (o.n || 9), r = R * (1 - i / 122); return [X + Math.sin(a * DEG) * r, Y - Math.cos(a * DEG) * r]; }); S.guide(X, Y, R + 4, R + 4, 'the curl'); S._mask([ell(X, Y, R)], { fill: fillOf(S, c, X, Y, R), bg: true, z: -20000 });
    S.ln(sp, { say: 'The big spiral', hint: 'Start on the left and wind slowly in to the middle.', w: 1.5 }); range(9).forEach(i => { const a = -60 + i * 27, p = polar(X, Y, a, R + 1); S.add(petal(p[0], p[1], a + 40, o.l ? 32 : 22, 14, { a: .5, b: .5 }), { say: i ? undefined : 'Tiny folded leaflets', hint: 'Little buds all round the outside of the curl.', fill: Q(c, i % 2) }); });
    [-1, 1].forEach(d => range(5).forEach(i => S.ln([[X - R + 6 + d * 10 + i * 2, 226 + i * 46], [X - R + 6 + d * 21 + i * 2, 216 + i * 46]], { say: i || d > 0 ? undefined : 'Hairs on the stalk', hint: 'Short flicks on both sides.' }))); S.stem([[X - R + 3, Y - 2], [X - R + 2, 250], [X - R + 14, 360], [X - R + 8, 470]], 15, { fill: Q(c, 0) });
  },
  poly(S, o, c) { /* leaves with an outline all of their own: right half, from stalk to tip */
    const H = { t: [[0, 0], [62, 6], [118, -22], [96, -74], [70, -104], [96, -136], [104, -196], [58, -176], [0, -160]], a: [[0, 0], [22, 24], [58, 92], [70, 78], [66, 10], [58, -60], [34, -130], [0, -196]], m: [[0, 0], [30, -40], [92, -84], [98, -122], [70, -128], [44, -110], [52, -160], [40, -212], [0, -236]], b: [[0, 0], [56, 10], [104, -34], [116, -96], [92, -160], [54, -176], [22, -140], [0, -104]], s: [[0, 0], [40, 14], [92, 44], [102, 28], [66, -8], [56, -50], [40, -120], [0, -190]], f: [[0, 0], [16, -40], [58, -100], [76, -150], [70, -196], [46, -206], [38, -186], [22, -212], [0, -196]], l: [[0, 0], [58, 18], [96, -8], [86, -46], [58, -62], [96, -88], [100, -130], [66, -156], [36, -150], [32, -196], [0, -214]], v: [[0, 0], [70, 40], [104, 8], [84, -28], [118, -70], [80, -88], [92, -140], [48, -130], [0, -214]] }[o.k], T = q => q.map(([x, y]) => [200 + x * 1.15, 320 + y * 1.15]), sm = o.r ? q => spline(q, 8) : q => q, r = sm(T(H)), l = r.map(([x, y]) => [400 - x, y]); S.guideLine([[200, 330], [200, 100]], 'Press softly. Both halves mirror across this line.'); const it = S.add(l, { mask: [...l, ...r.slice().reverse()], fill: fillOf(S, c, 200, 230, 170), say: 'Left half', hint: 'Follow the bumps and corners up to the top.' }); S.ln(r, { z: it.z, say: 'Right half', hint: 'The same shape, flipped over.' }); lines(S, it, [[[200, 320], [200, 320 + H[H.length - 1][1] * 1.05]]], 'Middle line', V, 1); const tips = T(H).slice(1, -1); lines(S, it, tips.filter((_, i) => i % 2 === (o.q || 0)).flatMap(([x, y]) => [-1, 1].map(d => [[200, Math.min(318, y + 46)], [200 + d * (x - 200) * .82, y + 4]])), 'Side veins', 'One to every corner.'); stalk(S, [[200, 322], [204, 390], [192, 456]]); extra(S, o.f, c[2], 310, 410);
  },
};
const END = { leaf: ' leaf', palm: ' leaf', fing: ' leaf', pin: ' leaf', poly: ' leaf', gink: ' leaf', disc: ' leaf', need: ' twig', sprig: ' sprig', fan: ' frond', blade: ' leaves', ros: ' rosette', fern: '' };
const num = v => v === '' ? 1 : isNaN(v) ? v : +v;
const LEAVES = (group, rows) => rows.trim().split('\n').forEach(row => {
  const [name, latin, shape, col, tip] = row.split('|'), [form, ...a] = shape.split(' '), o = Object.fromEntries(a.map(t => [t[0], num(t.slice(1))])), full = name[0] === '=' ? name.slice(1) : name + (/fern$/.test(name) ? '' : END[form]);
  FLOWERS.push({ id: 'leaf-' + full.toLowerCase().normalize('NFD').replace(/[^a-z0-9 -]/g, '').replace(/ +/g, '-'), name: full, latin, group: 'Leaves: ' + group, tip, draw(S) { F[form](S, o, col.split('/')); } });
});
LEAVES('broadleaf trees', `
Beech|Fagus sylvatica|leaf w.62 v7 r.6|l/g|Straight veins and a soft wavy edge.
Copper beech|Fagus sylvatica f. purpurea|leaf w.62 v7 r.6|p/n|The same as a beech, dressed in purple.
Hornbeam|Carpinus betulus|leaf w.5 v11 s26 d.13|g/d|Deep pleats, like a folded fan.
Silver birch|Betula pendula|leaf w.72 a.4 b1 s14 d.2 ft|l/y/t|A small triangle with double teeth.
Paper birch|Betula papyrifera|leaf w.62 a.5 b.85 s18 d.16|y/w|Egg-shaped with a sharp tip.
Alder|Alnus glutinosa|leaf w.8 a.9 b.4 s14 d.1 y1 v6 fc|d/g|A flat or notched top, like a tennis bat.
Hazel|Corylus avellana|leaf w.85 h.4 b.5 s14 d.16 t.5 ft|l/g/y|Round, soft and hairy, with a sudden point.
Small-leaved lime|Tilia cordata|leaf w.92 h.7 b.65 s24 d.08|l/g|A neat heart with fine teeth.
Large-leaved lime|Tilia platyphyllos|leaf w.86 h.7 b.7 s20 d.12 n|g/d|A bigger, hairier heart.
American basswood|Tilia americana|leaf w.8 h.6 b.75 s16 d.17|g/y|One side of the base sits lower than the other.
English elm|Ulmus minor|leaf w.62 a.6 b.6 s20 d.14 v10|d/g|Rough as sandpaper, with a lopsided base.
Wych elm|Ulmus glabra|leaf w.66 a.9 b.5 s18 d.16 t.6 v12|g/d|Widest near the top, with a long point.
American elm|Ulmus americana|leaf w.5 a.7 b.65 s22 d.15 v13|y/w|Many straight veins, neat as a comb.
Aspen|Populus tremula|leaf w1 a.45 b.4 s9 d.1 v4|w/y|Nearly round, on a flat stalk that makes it tremble.
Quaking aspen|Populus tremuloides|leaf w.95 a.42 b.6 s22 d.05 v4|w/o|A gold coin with a tiny point.
Black poplar|Populus nigra|leaf w.95 a.32 b1 s16 d.08 v5|g/l|A wide diamond with a long tip.
White poplar|Populus alba|palm n5 r d.3 k.35 g95|d/s|Dark on top and white as snow beneath.
Eastern cottonwood|Populus deltoides|leaf w1 a.28 b.9 s12 d.12 v5|y/w|A triangle with curved teeth.
White willow|Salix alba|leaf w.17 a.6 b.8 s30 d.1 v12|s/b|Long, thin and silvery.
Crack willow|Salix fragilis|leaf w.2 a.6 b1 s26 d.12 v12 n|g/l|Slim, with a tip that leans to one side.
Weeping willow|Salix babylonica|sprig n6 l.95 w.13 k u150|l/y|Thin leaves that hang like green rain.
Goat willow|Salix caprea|leaf w.6 a.7 b.5 r1 ft|g/s/s|Oval and wrinkled, soft grey below.
Ash|Fraxinus excelsior|pin n5 s7 w.32 fp|g/d/t|Pairs of leaflets with one at the end.
White ash|Fraxinus americana|pin n3 w.42 l1.15|p/o|Only seven leaflets, on little stalks.
Manna ash|Fraxinus ornus|pin n3 s8 w.45|w/o|Rounder leaflets than other ashes.
Rowan|Sorbus aucuparia|pin n7 s9 w.27 fb|o/r/r|Saw-edged leaflets and bright berries.
Whitebeam|Aria edulis|leaf w.72 a.8 b.45 s18 d.13 v11 fb|s/g/r|The back is white and felty.
Wild service tree|Torminalis glaberrima|palm n7 t3 d.45 k.35 g115|o/r|Like a maple, but the lobes point forwards.
Horse chestnut|Aesculus hippocastanum|fing n7 a1.3 b.5 s14 w.4 v7 fn|g/d/l|Seven fingers, each widest near the end.
Red horse chestnut|Aesculus x carnea|fing n5 a1.2 b.5 s12 w.44 v6|d/g|Five crinkled fingers of darker green.
Ohio buckeye|Aesculus glabra|fing n5 a.9 b.7 s16 w.34 v7 fn|w/o/t|Five slim leaflets and a lucky nut.
London plane|Platanus x hispanica|palm n5 t2 d.42 k.38 fn|g/l/t|Big pointed lobes and bobble seeds.
Oriental plane|Platanus orientalis|palm n5 t2 d.68 k.35 w.8|g/d|Cut much deeper than a London plane.
American sycamore|Platanus occidentalis|palm n5 t3 d.25 k.4|y/c|Broad and shallow, often wider than long.
Tulip tree|Liriodendron tulipifera|poly kt|w/y|It looks as if the top was cut off with scissors.
Sweetgum|Liquidambar styraciflua|palm n5 t0 d.6 k.2 g112 fn|r/p/c|A perfect five-pointed star.
Oriental sweetgum|Liquidambar orientalis|palm n5 t2 d.62 k.25 w.7|o/r|A star whose points have points.
Black locust|Robinia pseudoacacia|pin n8 w.5 a.5 b.4 l.72 fp|l/g/c|Neat rows of round-ended leaflets.
Honey locust|Gleditsia triacanthos|pin n6 z7 e|y/l|Feathers made of feathers.
Kentucky coffeetree|Gymnocladus dioicus|pin n5 z6 l1.1|g/b|A giant leaf made of tiny leaflets.
Indian bean tree|Catalpa bignonioides|leaf w.9 h.8 b.8 v5 fp|l/g/c|A huge heart, bigger than your face.
Foxglove tree|Paulownia tomentosa|leaf w.95 h.7 b.75 v5 r.6|g/l|Velvety and as wide as an umbrella.
Katsura|Cercidiphyllum japonicum|leaf w1 h.6 b.4 s18 d.05 mc v2|o/k|A little heart that smells of toffee in autumn.
Redbud|Cercis canadensis|leaf w1.05 h.8 b.6 mc v2 fp|l/g/p|A smooth heart with veins from one point.
Judas tree|Cercis siliquastrum|leaf w1.1 h.7 b.35 mc v2|b/g|Nearly round, with a notch at the stalk.
Sassafras|Sassafras albidum|poly km r|o/r|Three lobes; the same tree also grows mittens.
Black tupelo|Nyssa sylvatica|leaf w.5 a.9 b.6 v7|r/o|Glossy, and among the first to turn red.
Tree of heaven|Ailanthus altissima|pin n10 w.3 l.95 e|g/d|Very long, with two bumps at each leaflet base.
Dove tree|Davidia involucrata|leaf w.82 h.5 b.75 s14 d.17 v8|g/l|A heart with sharp triangular teeth.
Ginkgo biloba|Ginkgo biloba|gink fo|w/y/o|A fan with no middle vein at all.
`);
LEAVES('oaks and maples', `
English oak|Quercus robur|leaf w.62 a1.1 b.42 p5 d.42 v5 fa k.4|g/d|Round lobes and hardly any stalk.
Sessile oak|Quercus petraea|leaf w.58 a.9 b.5 p6 d.32 v6 fa|g/l|Round lobes on a longer stalk.
Turkey oak|Quercus cerris|leaf w.46 a.8 b.6 p7 o d.5 v7|d/g|Narrow, with jagged, uneven lobes.
Holm oak|Quercus ilex|leaf w.42 s6 d.12 v8 fa|d/b|Leathery and evergreen, a little like holly.
Cork oak|Quercus suber|leaf w.5 s6 d.16 v6 r1|d/s|Small, tough and wavy.
Downy oak|Quercus pubescens|leaf w.6 a.9 b.45 p5 d.36 v5 r.8|s/g|Soft grey fuzz on both sides.
Hungarian oak|Quercus frainetto|leaf w.62 a1.3 b.4 p9 d.4 v9|g/d|Lots of lobes, crowded and neat.
Red oak|Quercus rubra|leaf w.68 a.8 b.55 p5 o d.5 v5 fa|r/c|Pointed lobes with bristly tips.
Pin oak|Quercus palustris|leaf w.74 a.7 b.55 p4 o d.78 v4|r/o|Cut so deep it is mostly gaps.
Scarlet oak|Quercus coccinea|leaf w.8 a.7 b.5 p4 o d.72 v4|r/r|Bright red, with C-shaped gaps.
Black oak|Quercus velutina|leaf w.72 a1 b.45 p4 o d.48 v4|c/o|Broad, dark and glossy.
White oak|Quercus alba|leaf w.6 a1 b.5 p4 d.6 v4 fa|r/p|Long rounded fingers.
Bur oak|Quercus macrocarpa|leaf w.68 a1.7 b.4 p4 d.5 v5 fa|g/y|A narrow waist and a big fan-shaped top.
Swamp white oak|Quercus bicolor|leaf w.6 a1.2 b.45 s8 d.16 v7|g/s|Shallow bumps and a silvery back.
Chestnut oak|Quercus montana|leaf w.5 a.9 b.55 s11 d.14 v11|w/c|Rows of round teeth, like a wavy crisp.
Chinkapin oak|Quercus muehlenbergii|leaf w.42 a.8 b.65 s12 d.2 v12|y/w|Slim with sharp, even teeth.
Post oak|Quercus stellata|leaf w.75 a1.1 b.42 p3 d.6 v3|c/w|Shaped like a cross.
Blackjack oak|Quercus marilandica|leaf w.85 a2 b.22 v4 r.6|c/r|A wedge, wide at the top like a duck's foot.
Willow oak|Quercus phellos|leaf w.17 v12|y/c|You would never guess it was an oak.
Live oak|Quercus virginiana|leaf w.4 a.8 b.45 v7 fa|d/g|A plain leathery oval that lasts all winter.
Water oak|Quercus nigra|leaf w.45 a2.1 b.32 v5|g/d|Like a spoon or a spatula.
Shingle oak|Quercus imbricaria|leaf w.28 v11 r.4|o/c|Long and smooth; once split for roof tiles nearby.
Garry oak|Quercus garryana|leaf w.64 a1 b.45 p4 d.52 v4|d/y|Deep round lobes, thick and shiny.
California black oak|Quercus kelloggii|leaf w.7 a.8 b.5 p4 o d.6 v4|w/o|Deep lobes, each with a few bristles.
Cork-barked oak|Quercus variabilis|leaf w.34 s16 d.14 v15|g/s|Long, with a bristle on every tooth.
Mongolian oak|Quercus mongolica|leaf w.58 a1.5 b.4 s9 d.2 v9|o/c|Blunt teeth, widest near the top.
Sugar maple|Acer saccharum|palm n5 t1 d.45 k.35 fk|o/r/g|Maple syrup comes from this one.
Red maple|Acer rubrum|palm n3 t4 d.4 g72 k.28 fk|r/o/r|Three main lobes and lots of small teeth.
Silver maple|Acer saccharinum|palm n5 t3 d.72 k.35|y/s|Deep cuts and a flash of silver underneath.
Norway maple|Acer platanoides|palm n5 t2 d.36 k.3 g115 fk|w/y/y|Wide, with fine points like whiskers.
Sycamore|Acer pseudoplatanus|palm n5 t3 d.38 k.42 fk|g/d/l|Blunt teeth and helicopter seeds.
Field maple|Acer campestre|palm n5 r d.5 k.38 fk|w/o/k|Small, with rounded lobes.
Japanese maple|Acer palmatum|palm n7 t2 d.68 k.35 g125 w.8|r/n|Seven slender points like a hand.
Laceleaf Japanese maple|Acer palmatum var. dissectum|fing n9 w.13 s9 d.5 g125|r/n|So finely cut that it looks like a feather.
Full moon maple|Acer japonicum|palm n9 t2 d.35 k.22 g140|o/r|Almost a circle, with up to eleven points.
Golden full moon maple|Acer shirasawanum|palm n11 t1 d.25 k.12 g150|y/w|A lemon-yellow fan.
Paperbark maple|Acer griseum|fing n3 g62 w.45 s5 d.2|r/o|Three separate leaflets, so not typical at all.
Box elder|Acer negundo|pin n2 s4 d.25 w.5 l1.25 fk|l/y/t|A maple that looks more like an ash.
Striped maple|Acer pensylvanicum|palm n3 t3 d.2 g42 k.16|y/w|Three points at the top, like a goose foot.
Mountain maple|Acer spicatum|palm n3 t4 d.32 g68 k.32|r/o|Crinkled, with coarse teeth.
Bigleaf maple|Acer macrophyllum|palm n5 t1 d.65 k.3 w1.3|y/w|The biggest of all, up to thirty centimetres.
Vine maple|Acer circinatum|palm n9 t1 d.28 k.18 g135|r/w|Round, with neat points like a paper sun.
Trident maple|Acer buergerianum|palm n3 t0 d.35 g38 k.05|o/r|Three prongs that all point forwards.
Snakebark maple|Acer davidii|leaf w.58 h.3 b.8 s18 d.1 v8|g/r|One simple leaf with a long tip.
Hornbeam maple|Acer carpinifolium|leaf w.4 s24 d.13 v18|g/y|A maple pretending to be a hornbeam.
Montpellier maple|Acer monspessulanum|palm n3 r d.4 g72 k.12|d/g|Three smooth lobes, tough and small.
Tatar maple|Acer tataricum|leaf w.65 h.4 b.6 s12 d.13 v6 fk|g/y/r|An oval with uneven teeth.
Amur maple|Acer ginnala|palm n3 t3 d.45 g88 k.55|r/r|A long middle lobe between two short ones.
Coral bark maple|Acer palmatum 'Sango-kaku'|palm n5 t2 d.62 k.35 g110 w.75|y/k|Pale leaves edged in pink.
Chalk maple|Acer leucoderme|palm n5 r d.35 k.45|o/w|Soft lobes that droop at the ends.
`);
LEAVES('fruit and nuts', `
Apple|Malus domestica|leaf w.6 s22 d.08 v7 ff|g/d/r|Oval, soft and slightly fuzzy.
Crab apple|Malus sylvestris|leaf w.64 b.6 s18 d.1 t.4 ff l.85|g/y/w|Smaller and more pointed than an apple's.
Pear|Pyrus communis|leaf w.64 a.5 b.6 s30 d.04 v8 fo|d/g/y|Shiny, with teeth so fine you can hardly see them.
Quince|Cydonia oblonga|leaf w.7 a.55 b.5 v6 fo|g/s/w|A plain oval with a woolly back.
Medlar|Mespilus germanica|leaf w.36 a.7 b.6 v10 ff|g/o/c|Long and downy, with sunken veins.
Plum|Prunus domestica|leaf w.55 a.8 b.6 s20 d.09 fo|g/d/p|A wrinkled oval.
Damson|Prunus insititia|leaf w.56 a.8 b.5 s16 d.11 l.88 fo|g/l/u|Like a small plum leaf.
Sweet cherry|Prunus avium|leaf w.48 a.65 b.7 s18 d.13 t.6 v9 ff|g/o/r|Two red bumps sit at the top of the stalk.
Sour cherry|Prunus cerasus|leaf w.52 a.7 b.65 s22 d.09 v7 ff l.9|d/g/q|Shorter, stiffer and glossier.
Peach|Prunus persica|leaf w.24 a.7 b1 s28 d.08 v12 e2 ff|l/g/o|Long, thin and folded down the middle.
Nectarine|Prunus persica var. nucipersica|leaf w.27 a.6 b.9 s22 d.1 v10 e-2 ff|g/l/r|Just like a peach leaf, curving the other way.
Apricot|Prunus armeniaca|leaf w.92 h.3 b.6 s22 d.07 v5 t.4 ff|g/l/o|Broad and round with a sharp little tip.
Almond|Prunus dulcis|leaf w.22 a.6 b.85 s26 d.06 v11 fo l.95|g/s/l|A slim blade, silver-green.
Fig|Ficus carica|palm n5 r d.55 k.25 g98 fo|g/d/p|Big rounded lobes, rough as a cat's tongue.
Grape vine|Vitis vinifera|palm n5 t3 d.3 k.25 g125 fb|g/y/p|Broad, with coarse teeth all round.
Fox grape|Vitis labrusca|palm n3 t4 d.18 k.18 g90 fb|d/s/u|Barely lobed, with a felted back.
White mulberry|Morus alba|leaf w.75 h.5 b.7 s13 d.16 v5|l/y|Shiny; the only thing silkworms want to eat.
Black mulberry|Morus nigra|leaf w.85 h.8 b.65 s13 d.17 v5 fb|d/g/n|A rough, dark heart.
Olive|Olea europaea|sprig n6 l.72 w.22 v0 j o|s/b/n|Narrow and silvery, in neat pairs.
Orange|Citrus x sinensis|leaf w.48 b.6 v7 ff|d/g/o|Glossy, with a tiny winged stalk.
Lemon|Citrus x limon|leaf w.46 b.65 s20 d.05 v7 fo|g/l/w|Smells of lemon when you crush it.
Lime|Citrus x aurantiifolia|leaf w.52 b.45 s14 d.06 v5 l.85 ff|g/d/l|Small and rounded at the end.
Grapefruit|Citrus x paradisi|leaf w.6 b.55 v7 ff|d/l/w|Large, with broad wings on the stalk.
Kumquat|Citrus japonica|leaf w.36 v6 fo l.85|d/g/o|A small, neat, pointed oval.
Dessert banana|Musa acuminata|leaf w.36 a.3 b.3 v22 r.4|l/g|A giant paddle that tears along its veins.
Mango|Mangifera indica|leaf w.24 a.6 b.8 v14 r.6 fo|d/g/o|Long and drooping; the young ones are pink.
Avocado|Persea americana|leaf w.48 a.7 b.7 v8 fo|d/g/g|A leathery oval with pale veins.
Papaya|Carica papaya|palm n7 t2 d.72 k.25 g135 fo|g/l/o|Deep star-shaped lobes on a hollow stalk.
Pomegranate|Punica granatum|leaf w.3 a.8 b.45 v7 ff|l/g/r|Small, narrow and shiny.
Persimmon|Diospyros kaki|leaf w.66 b.6 v6 ff|o/r/o|A thick glossy oval that turns flame orange.
Kiwi|Actinidia deliciosa|leaf w1 h.7 b.35 s26 d.05 v5 fo|g/d/c|Almost round, with a furry back.
Guava|Psidium guajava|leaf w.48 a.55 b.45 v14 ff|g/y/l|Veins stand out like ribs.
Lychee|Litchi chinensis|pin n3 e w.3 l1.1 ff|d/g/r|Pairs of long glossy leaflets.
Passion fruit|Passiflora edulis|palm n3 r d.58 g68 k.15 ff|g/d/p|Three smooth fingers.
Jackfruit|Artocarpus heterophyllus|leaf w.55 a.9 b.45 v7 fo|d/d/y|Thick, dark and shiny.
Breadfruit|Artocarpus altilis|leaf w.75 a.8 b.5 p5 d.62 v5 ff|d/g/l|Huge, with long finger-like lobes.
Cocoa|Theobroma cacao|leaf w.38 a.7 b.8 v10 t.5 fo|g/q/c|New leaves are red and hang limp.
Coffee|Coffea arabica|leaf w.42 a.6 b.8 v9 t.5 r1 fb|d/g/r|Dark and wavy with a long tip.
Tea|Camellia sinensis|sprig n4 l.9 w.38 s12 k|l/g|Only the top bud and two leaves are picked.
Walnut|Juglans regia|pin n3 w.5 l1.2 ff|g/l/g|Big leaflets, the largest at the end.
Black walnut|Juglans nigra|pin n8 w.28 s8 l.95 ff|g/y/l|Lots of narrow leaflets.
Pecan|Carya illinoinensis|pin n6 w.28 s8 l1.05|g/d|Leaflets curve like small sickles.
Shagbark hickory|Carya ovata|pin n2 w.5 s10 l1.35 q1.15|w/c|Five leaflets, the end one biggest.
Sweet chestnut|Castanea sativa|leaf w.32 a.6 b.75 s15 d.24 v15 fn|g/d/l|Long, with teeth like a saw blade.
American chestnut|Castanea dentata|leaf w.28 a.7 b.9 s17 d.3 v17 fn|w/g/t|The teeth hook like waves.
Pistachio|Pistacia vera|fing n3 g72 w.62 b.45 fb|g/s/k|Three broad leathery leaflets.
Macadamia|Macadamia integrifolia|sprig n3 g4 l1.05 w.22 s7|d/g|Leaves in rings of three or four.
Cashew|Anacardium occidentale|leaf w.62 a1.1 b.28 v10 fo|g/l/r|An egg shape, rounded at the top.
Carob|Ceratonia siliqua|pin n4 e w.68 a.5 b.38 l.85 fp|d/g/n|Round, wavy leaflets, always in pairs.
Tamarind|Tamarindus indica|pin n11 e w.28 a.4 b.35 l.6 fp|l/g/c|Tiny leaflets that fold up at night.
`);
LEAVES('hedges and shrubs', `
Holly|Ilex aquifolium|leaf w.55 a.6 b.65 p5 o d.4 v5 fb|d/g/r|Curves between sharp spines.
Variegated holly|Ilex aquifolium 'Argentea Marginata'|leaf w.55 a.6 b.65 p5 o d.4 v5 xe fb|d/g/x|A cream edge round every spine.
American holly|Ilex opaca|leaf w.5 a.6 b.6 s5 d.24 v5 fb|g/y/r|Duller green, with fewer spines.
Japanese holly|Ilex crenata|sprig n7 l.4 w.5 s6 k v0 o|d/g|Small and round, more like box than holly.
Box|Buxus sempervirens|sprig n8 l.42 w.55 b.35 v0|d/g|Tiny shiny ovals in tight pairs.
Privet|Ligustrum ovalifolium|sprig n6 l.68 w.42 v0|g/l|Smooth pairs, very neat.
Golden privet|Ligustrum ovalifolium 'Aureum'|sprig n6 l.68 w.42 v0 xe|g/l/w|Green in the middle and gold outside.
Cherry laurel|Prunus laurocerasus|leaf w.38 a.65 b.6 s12 d.05 v8|d/g|Thick and glossy as plastic.
Portugal laurel|Prunus lusitanica|leaf w.36 b.75 s22 d.07 v9 fb|d/d/n|Darker, on a red stalk.
Spotted laurel|Aucuba japonica|leaf w.42 a.7 b.65 s6 d.12 xs v6|d/g/w|As if flicked with yellow paint.
Rhododendron|Rhododendron ponticum|sprig n3 g6 l1.05 w.28 v4|d/g|A ruff of long leathery leaves.
Azalea|Rhododendron simsii|sprig n6 l.55 w.42 k v0|g/d|Small hairy ovals in clusters.
Japanese camellia|Camellia japonica|leaf w.52 b.6 s26 d.05 v6|d/d|Dark, shiny and stiff.
Lilac|Syringa vulgaris|leaf w.8 h.6 b.85 v5|g/l|A smooth heart with a long point.
Mophead hydrangea|Hydrangea macrophylla|leaf w.68 b.65 s18 d.13 v7|l/g|Big, floppy and toothed.
Oakleaf hydrangea|Hydrangea quercifolia|palm n5 t3 d.42 g85 k.3|r/p|Lobed like an oak and wine red in autumn.
Midland hawthorn|Crataegus laevigata|leaf w.75 a.9 b.4 p3 d.5 v3 fb|g/d/r|Three blunt lobes like a mitten.
Purple blackthorn|Prunus spinosa 'Purpurea'|sprig n7 l.5 w.45 s10 k v0 o|p/n|Small dull ovals among the thorns.
Elder|Sambucus nigra|pin n2 s14 w.42 l1.2 fb|g/d/n|Five leaflets with a strong smell.
Black lace elder|Sambucus nigra 'Eva'|pin n3 s6 d.55 w.36 l1.15|n/p|Cut as fine as black lace.
Dogwood|Cornus sanguinea|leaf w.6 mc v4|r/p|Veins sweep round to follow the edge.
Variegated dogwood|Cornus alba 'Elegantissima'|leaf w.56 mc v4 xe|g/s/h|A white border and grey-green middle.
Guelder rose|Viburnum opulus|palm n3 t3 d.4 g66 k.12 fb|r/o/r|Three toothed lobes, like a small maple.
Wayfaring tree|Viburnum lantana|leaf w.62 a.5 b.5 s26 d.06 v8 fb|g/s/r|Thick, felty and finely wrinkled.
Laurustinus|Viburnum tinus|leaf w.5 b.55 v5 fb|d/d/u|A plain dark oval with a hairy edge.
Spindle|Euonymus europaeus|leaf w.42 s26 d.05 v7|k/r|Turns the pinkest pink in autumn.
Winged spindle|Euonymus alatus|sprig n5 l.85 w.4 s12|r/k|Fiery leaves on twigs with corky wings.
Evergreen spindle|Euonymus japonicus 'Aureus'|leaf w.6 a.8 b.4 s14 d.06 xm|d/g/w|A splash of gold in the middle.
Barberry|Berberis thunbergii|sprig n4 g5 l.42 w.5 a1.2 b.35 v0 o|p/r|Little spoons in tufts, with thorns.
Mahonia|Mahonia x media|pin n8 s5 d.35 w.38 l.95 fb|d/g/u|Like two rows of holly leaves.
Pyracantha|Pyracantha coccinea|sprig n6 l.62 w.32 s8 k j o|d/g/o|Narrow leaves, thorns and orange berries.
Cotoneaster|Cotoneaster horizontalis|sprig n9 l.33 w.62 k j v0 o|d/r/r|Tiny leaves set out like fish bones.
Photinia|Photinia x fraseri|leaf w.4 s28 d.07 v9|r/q|New leaves come out bright red.
Forsythia|Forsythia x intermedia|leaf w.42 a.6 b.7 s9 d.14 v6|g/y|Toothed on the top half only.
Butterfly bush|Buddleja davidii|leaf w.24 a.45 b.95 s22 d.07 v12|b/s|Long, grey-green and soft.
Weigela|Weigela florida|leaf w.46 s16 d.1 v7 t.4|g/w|An oval with a long pointed tip.
Mock orange|Philadelphus coronarius|leaf w.56 a.5 b.7 s7 d.1 mc v2|l/y|A few small teeth, spaced well apart.
Smoke bush|Cotinus coggygria|leaf w.8 a.8 b.3 v9|p/r|A smooth purple disc on a thin stalk.
Witch hazel|Hamamelis mollis|leaf w.8 a.65 b.42 p7 d.14 v7|w/o|Wavy edges and slanting veins.
Beautyberry|Callicarpa bodinieri|leaf w.42 a.6 b.8 s14 d.1 v7 fb|k/y/p|Pinkish leaves with violet berries.
Bay laurel|Laurus nobilis|leaf w.38 v9 r.8|d/g|The one in the kitchen, with a crinkled edge.
Myrtle|Myrtus communis|sprig n7 l.52 w.4 b.85 v0|d/g|Small glossy points that smell sweet.
Oleander|Nerium oleander|sprig n4 g3 l1.2 w.15 v0|d/b|Leaves in threes, like spears. Very poisonous.
Pittosporum|Pittosporum tenuifolium|sprig n6 l.6 w.48 k v0 o|s/l|Wavy grey-green leaves on black twigs.
Elaeagnus|Elaeagnus x submacrophylla|leaf w.52 b.55 v6 xm r.8|g/s/w|Gold in the middle and silver behind.
Silverberry|Elaeagnus commutata|sprig n5 l.85 w.36 k v0 o|s/s|Silver on both sides, as if painted.
Smooth sumac|Rhus glabra|pin n9 s9 w.26 l1|r/o|A long feather that turns scarlet.
Staghorn sumac|Rhus typhina|pin n8 s12 w.24 l1.1|o/r|Drooping saw-edged leaflets on furry stems.
Common ivy|Hedera helix|palm n5 t0 d.38 k.36 g96|d/g|Five points with pale veins.
Persian ivy|Hedera colchica|leaf w.85 h.6 b.8 xe mc v2|g/d/y|A great leathery heart with a creamy rim.
`);
LEAVES('ferns', `
Male fern|Dryopteris filix-mas|fern s7|g/l|Grows in a ring like a shuttlecock.
Lady fern|Athyrium filix-femina|fern s9 d.6 n14|l/y|Softer and lacier than the male fern.
=Bracken|Pteridium aquilinum|pin n6 z8 l1.1|g/y|Three big triangles made of tiny pieces.
Hart's tongue fern|Asplenium scolopendrium|leaf w.18 a.25 b.6 v22 h.25 r.7|l/g|One long shiny strap, not divided at all.
Crinkled hart's tongue fern|Asplenium scolopendrium 'Crispum'|leaf w.24 a.25 b.6 v18 r2|l/y|The edge ruffles like a lasagne sheet.
Maidenhair spleenwort fern|Asplenium trichomanes|fern n17 l.36 w.8 b.35 m.1|l/g|Little round beads on a black thread.
Wall rue fern|Asplenium ruta-muraria|fing n5 k g95 w.75 a1.2 b.35 l.75|d/g|Small wedges that grow in brick walls.
Common polypody fern|Polypodium vulgare|fern n13 w.24 b.4 m.12 l.8 u72 j|g/l|A simple ladder with orange dots behind.
Hard fern|Blechnum spicant|fern n18 w.2 b.45 l.62 m.35 u74|d/g|As neat as a comb.
Royal fern|Osmunda regalis|pin n5 z7 w.4 l1.2|l/y|One of the biggest ferns in Europe.
Cinnamon fern|Osmundastrum cinnamomeum|fern s6 n13 l1.05|l/c|A cinnamon-brown stick stands in the middle.
Interrupted fern|Claytosmunda claytoniana|fern s5 n11 w.3|g/y|A gap halfway up where brown leaflets fall.
Ostrich fern|Matteuccia struthiopteris|fern n18 l1.1 w.13 m.65 s0|l/g|Shaped like an ostrich feather.
Sensitive fern|Onoclea sensibilis|fern n7 l1.1 w.32 r1 b.5 m.1|l/y|Wide wavy lobes that hate the first frost.
Christmas fern|Polystichum acrostichoides|fern n16 l.7 w.24 m.15 u72 s4 d.14|d/g|Each piece is shaped like a stocking.
Soft shield fern|Polystichum setiferum|fern s10 d.6 n15 w.2|g/l|Soft and springy to touch.
Hard shield fern|Polystichum aculeatum|fern s8 d.45 n15 w.17|d/g|The same shape but stiff and prickly.
Western sword fern|Polystichum munitum|fern n20 l.95 w.13 m.18 u70|d/g|Long blades, each with a tiny hilt.
Holly fern|Cyrtomium falcatum|fern n8 l.9 w.42 b.8 m.1 s4 d.2|d/d|Glossy leaflets shaped like holly.
Japanese painted fern|Athyrium niponicum|fern s8 d.5 n13|s/p|Silver with a dusky purple middle.
Autumn fern|Dryopteris erythrosora|fern s7 n12|o/c|New fronds come out copper red.
Golden shield fern|Dryopteris affinis|fern s6 n15 w.19|w/l|Golden scales run up the stalk.
Broad buckler fern|Dryopteris dilatata|fern s9 d.6 n10 w.36 m.08 l1.15|d/g|A wide triangle of dark lace.
Marsh fern|Thelypteris palustris|fern s6 n15 w.17 l.85|l/l|Thin and pale, with its feet in water.
Beech fern|Phegopteris connectilis|fern s5 n9 w.3 m.12|l/g|The lowest pair points down like a moustache.
Oak fern|Gymnocarpium dryopteris|fing n3 g66 w.75 s9 d.55 b.95|l/g|Three lacy triangles held flat.
Brittle bladder fern|Cystopteris fragilis|fern s6 d.55 n10 l.75 w.36|l/y|Delicate stems that snap easily.
Rusty-back fern|Asplenium ceterach|fern n10 l.55 w.62 b.32 m.15 u74|d/c|Fat lobes with rusty scales behind.
Black spleenwort fern|Asplenium adiantum-nigrum|fern s6 d.5 n9 w.4 m.05|d/d|A shiny triangle on a black stalk.
Sea spleenwort fern|Asplenium marinum|fern n10 l.72 w.42 b.42 m.12 s5 d.12|d/g|Leathery, and splashed by the waves.
Bird's nest fern|Asplenium nidus|leaf w.3 a.8 b.45 v24 r1|l/g|Wavy paddles round a dark centre.
Staghorn fern|Platycerium bifurcatum|poly kf r|g/s|Forked like a stag's antlers.
Boston fern|Nephrolepis exaltata|fern n22 l.55 w.26 b.4 m.12 u76|l/g|A long arching ladder of small leaves.
Maidenhair fern|Adiantum raddianum|pin n5 z6 l1|l/y|Tiny fans on hair-thin black stalks.
Northern maidenhair fern|Adiantum pedatum|fing n9 g128 w.16 s9 d.35|l/g|Fingers that spread like a peacock's tail.
Button fern|Pellaea rotundifolia|fern n16 l.42 w.85 b.3 m.08|d/d|Rows of round leathery buttons.
Silver lace fern|Pteris ensiformis|fern n5 l1.15 w.16 m.05 u48|d/s|Silver stripes on thin fingers.
Cretan brake fern|Pteris cretica|fing n5 g88 w.13 b.85|g/x|A few long straps from one point.
Rabbit's foot fern|Davallia solida|pin n5 z7 l1.05 w.5|d/g|Furry runners creep over the pot like paws.
Asparagus fern|Asparagus setaceus|pin n8 z9 l.8|l/g|Not a true fern, but as fine as mist.
Foxtail fern|Asparagus densiflorus|need kr n34 l.72 w4|l/g|A fluffy tail, and not a real fern either.
Soft tree fern|Dicksonia antarctica|fern s9 d.55 n17 w.16 l1.1|g/d|One frond can be longer than a car.
Silver fern|Alsophila dealbata|fern s8 d.5 n15 w.18 l1.1|s/h|The emblem of New Zealand.
Black tree fern|Sphaeropteris medullaris|fern s10 d.55 n16 l1.15|d/g|Stalks as black as ink.
Climbing fern|Lygodium japonicum|pin n5 s6 d.5 w.4 u78|l/g|A fern that twines up like a bean.
Water clover fern|Marsilea quadrifolia|fing n4 g180 k w1 a.9 b.28|g/l|Four wedges that look like a lucky clover.
Water fern|Azolla filiculoides|need ks l.75|l/q|Tiny floating scales that turn red in sun.
Resurrection fern|Pleopeltis polypodioides|fern n9 l.6 w.34 b.4 m.12 u74|c/g|Curls up brown, then turns green after rain.
=Bracken fiddlehead|Pteridium esculentum|coil n9|l/y|A curled fist that slowly unrolls.
=Fern crozier|Dryopteris wallichiana|coil n8 l|l/c|A furry spiral, just waking up.
`);
LEAVES('conifers', `
Scots pine|Pinus sylvestris|need kb n1 l.75 fc|b/g|Twisted needles, always in twos.
Austrian pine|Pinus nigra|need kb n1 l1.05 w7 fc|d/d|Long, dark, stiff pairs.
Maritime pine|Pinus pinaster|need kb n1 l1.35 w7|g/d|Very long pairs of thick needles.
Stone pine|Pinus pinea|need kb n1 l1.1 fc|g/l|The tree that pine nuts come from.
Aleppo pine|Pinus halepensis|need kb n1 l.85 w4 fc|l/g|Soft, thin and bright green.
Ponderosa pine|Pinus ponderosa|need kb n2 l1.35 fc|y/g|Bundles of three, as long as a hand.
Monterey pine|Pinus radiata|need kb n2 l1.1 w5|g/d|Bright green threes.
Longleaf pine|Pinus palustris|need kb n3 l1.75 w4|l/g|The longest needles of all, like a pompom.
Eastern white pine|Pinus strobus|need kb n5 l.95 w4 fc|b/s|Five soft needles, one for each letter of white.
Swiss pine|Pinus cembra|need kb n5 l.7 w5|d/b|Dense tufts of five.
Bristlecone pine|Pinus longaeva|need kk l.72 w5|d/g|Needles can stay on for forty years.
Dwarf mountain pine|Pinus mugo|need kb n2 l.52 w7 fc|d/g|Short, stiff and close together.
Norway spruce|Picea abies|need kr n24 l.62 w5 fc|d/g|The classic Christmas tree.
Sitka spruce|Picea sitchensis|need kr n22 l.68 w5 b.8|b/g|Flat needles sharp enough to hurt.
Blue spruce|Picea pungens|need kr n20 l.8 w6 b.8|b/s|Stiff needles of icy blue.
White spruce|Picea glauca|need kr n26 l.55 w5|b/g|Short needles with a strong smell.
Serbian spruce|Picea omorika|need kf n26 l.55 w6|d/b|Two white stripes under each needle.
Silver fir|Abies alba|need kf n20 l.85 w7 b.25|d/g|Flat rows with tiny notches at the ends.
Nordmann fir|Abies nordmanniana|need kf n22 l.95 w7 b.25 u46|d/d|Soft, glossy and slow to drop.
Balsam fir|Abies balsamea|need kf n22 l.72 w6 b.25|g/d|Smells like Christmas.
Noble fir|Abies procera|need kr n22 l.8 w6 b.25 u44|b/s|Needles curve up like a hockey stick.
Fraser fir|Abies fraseri|need kf n24 l.65 w7 b.25 u50|d/s|Dark on top and silver below.
Korean fir|Abies koreana|need kr n18 l.6 w8 b.22 fc|g/s|Stubby needles and purple cones.
Douglas fir|Pseudotsuga menziesii|need kr n22 l.78 w5 fc|g/l|Cones with little mouse tails.
Western hemlock|Tsuga heterophylla|need kf n28 l.42 w6 b.25 fc|d/g|Short needles of mixed lengths.
Eastern hemlock|Tsuga canadensis|need kf n30 l.36 w6 b.25|g/l|Tiny flat needles in neat rows.
European larch|Larix decidua|need kk l.72 w4 fc|l/y|Soft tufts that turn gold and fall.
Tamarack|Larix laricina|need kk l.55 w4|w/y|Golden tufts in autumn.
Cedar of Lebanon|Cedrus libani|need kk l.8 w5 fc|d/g|Tufts on flat, table-like branches.
Atlas cedar|Cedrus atlantica|need kk l.65 w5|b/s|Tufts of silvery blue.
Deodar cedar|Cedrus deodara|need kk l1.15 w4|g/s|Longer needles on drooping tips.
Yew|Taxus baccata|need kf n20 l.8 w8 b.6 fb|d/g/r|Dark flat rows with red cups. Very poisonous.
Japanese yew|Taxus cuspidata|need kf n18 l.72 w9 b.7 u44|d/y|Needles stand up in a V.
Coast redwood|Sequoia sempervirens|need kf n22 l.7 w8 b.7|d/g|From the tallest tree in the world.
Giant sequoia|Sequoiadendron giganteum|need ks l.8 fc|b/g|Scaly ropes from the biggest tree of all.
Dawn redwood|Metasequoia glyptostroboides|need kf n20 l1.05 w8 b.3|l/c|Soft and feathery; it was once thought extinct.
Bald cypress|Taxodium distichum|need kf n26 l.72 w5|o/c|Drops its needles, so it goes bald.
Common juniper|Juniperus communis|need kr n18 l.6 w7 b.95 fb|b/g/u|Prickles in threes, and blue berries.
Eastern red cedar|Juniperus virginiana|need ks l.9 fb|g/b/u|Scaly twigs with waxy blue berries.
Leyland cypress|Cupressus x leylandii|need ks n16|g/d|Flat sprays, and it grows very fast.
Italian cypress|Cupressus sempervirens|need ks l.7 n16 fc|d/d|Thin cords from a tall, narrow tree.
Lawson cypress|Chamaecyparis lawsoniana|need ks l1.05 n16|b/g|Fern-like sprays that smell of parsley.
Western red cedar|Thuja plicata|need ks l1.15|g/l|Shiny flat braids that smell of pineapple.
White cedar|Thuja occidentalis|need ks l.95 n16 fc|g/y|Flat fans, duller underneath.
Hinoki cypress|Chamaecyparis obtusa|need ks l1.2 n16|d/g|Curved fans like small seashells.
Monkey puzzle|Araucaria araucana|need kr n18 l.72 w17 b.9|d/g|Tough triangles, sharp as knives.
Norfolk Island pine|Araucaria heterophylla|need kr n30 l.5 w5 u46|l/g|Soft green ropes, often kept indoors.
Japanese umbrella pine|Sciadopitys verticillata|sprig n3 g8 l1.05 w.07 v0 o|g/d|Needles spread like umbrella spokes.
Plum yew|Cephalotaxus harringtonii|need kf n16 l1.15 w9 b.7|d/l|Like a yew with much longer needles.
Yellow-wood|Podocarpus macrophyllus|need kr n14 l1.35 w11 b.6|g/d|A conifer with proper flat leaves.
`);
LEAVES('houseplants', `
Swiss cheese plant|Monstera adansonii|leaf w.62 h.5 b.7 v6 xo|g/d|Holes all the way through, like cheese.
Split-leaf monstera|Monstera deliciosa 'Borsigiana'|leaf w.92 h.8 b.5 p6 o2 d.65 xo v6|d/d|Deep slits that reach right to the edge.
Heartleaf philodendron|Philodendron hederaceum|leaf w.8 h.8 b.9 mc v3|g/d|A glossy heart with a tail.
Tree philodendron|Thaumatophyllum bipinnatifidum|leaf w.9 h.6 b.45 p7 d.62 v7|d/g|Big and floppy, with wavy fingers.
Pink princess|Philodendron erubescens|leaf w.52 h.5 b.75 v7 xs|n/d/k|Dark leaves splashed with bubblegum pink.
Golden pothos|Epipremnum aureum|leaf w.72 h.6 b.8 v5 xs|g/l/w|Marbled with yellow, and very hard to kill.
Satin pothos|Scindapsus pictus|leaf w.68 h.6 b.85 v4 xs|d/b/s|Matt green dotted with silver.
Snake plant|Dracaena trifasciata|blade n5 w38 xz r.55 g.2|d/s|Stiff swords with zigzag bands.
Golden snake plant|Dracaena trifasciata 'Laurentii'|blade n5 w38 xe r.55 g.2|d/g/w|A gold ribbon down each side.
Spider plant|Chlorophytum comosum|blade n9 w17 xe g1.7|g/l/x|Arching ribbons with a pale stripe.
Peace lily|Spathiphyllum wallisii|leaf w.38 a.7 b.85 t.6 v11 n|d/d|Glossy, ribbed and pointed.
Rubber plant|Ficus elastica|leaf w.52 a.7 b.4 t.35 v14|d/n|Thick, with a red sheath on each new leaf.
Fiddle-leaf fig|Ficus lyrata|leaf w.72 a1.5 b.3 v6 r1|g/d|Shaped like a violin.
Weeping fig|Ficus benjamina|sprig n6 l.75 w.4 k v3 o|d/l|Small, shiny and always drooping.
Zebra plant|Aphelandra squarrosa|leaf w.42 v8 xz|d/d/x|White stripes along every vein.
Calathea medallion|Goeppertia veitchiana|leaf w.78 a.55 b.45 v8 xz|d/g/l|A round leaf with a painted feather.
Rattlesnake plant|Goeppertia insignis|leaf w.24 v9 xs r1.6|l/g/d|Dark spots on a long wavy leaf.
Peacock plant|Goeppertia makoyana|leaf w.64 a.6 b.5 v7 xz|x/l/d|Like the eye of a peacock feather.
Pinstripe calathea|Goeppertia ornata|leaf w.52 v11 xn|d/d/k|Pink lines, thin as pencil marks.
Prayer plant|Maranta leuconeura|leaf w.6 a.6 b.42 v6 xn|g/d/r|Red veins; it folds up at night to pray.
Nerve plant|Fittonia albivenis|leaf w.66 a.6 b.42 v6 xn l.85|g/d/h|A net of white lines.
Pink nerve plant|Fittonia albivenis 'Pink Angel'|leaf w.64 a.6 b.42 v7 xn l.85|d/g/k|The same net in bright pink.
Polka dot plant|Hypoestes phyllostachya|leaf w.55 v5 xs l.9|k/k/g|Freckled all over.
Coleus|Coleus scutellarioides|leaf w.68 a.5 b.7 s13 d.16 xe v6|r/p/l|A red heart in a lime frame.
Rex begonia|Begonia rex|leaf w.85 h.8 b.75 s16 d.07 xe mc v3|p/n/s|Purple in the middle with a silver band.
Angel wing begonia|Begonia coccinea|leaf w.45 h.5 b.8 v6 xs e3|d/n/h|A wing with white polka dots.
Watermelon peperomia|Peperomia argyreia|leaf w.88 h.3 b.5 mc v4 xz|d/g/s|Silver stripes just like a watermelon.
Baby rubber plant|Peperomia obtusifolia|leaf w.7 a.8 b.28 v3|g/d|Thick and round as a spoon.
Chinese money plant|Pilea peperomioides|disc n7 b|l/g|A flat round pancake on a stalk.
Aluminium plant|Pilea cadierei|leaf w.55 a.6 b.6 s8 d.06 mc v2 xz|d/g/s|Shiny silver patches between the veins.
Chinese evergreen|Aglaonema commutatum|leaf w.4 a.6 b.8 v8 xz|d/g/s|Feathery grey-green marks.
Dumb cane|Dieffenbachia seguine|leaf w.46 a.6 b.6 v12 xm|g/d/x|A creamy flame in the middle.
Dragon tree|Dracaena marginata|blade n11 w10 g.95 xe|d/g/r|Skinny leaves with a red rim.
Corn plant|Dracaena fragrans|blade n9 w28 xe g1.3|l/w/g|Like sweetcorn, with a yellow stripe.
Croton|Codiaeum variegatum|leaf w.36 v9 xn r.8|r/o/w|Red, orange, yellow and green all at once.
Elephant ear|Alocasia macrorrhizos|leaf w.8 h1 b.7 v7 r.5|g/l|Big enough to shelter under.
African mask|Alocasia x amazonica|leaf w.56 h1 b.95 p5 o d.18 v5 xn|d/d/h|A dark shield with bold white veins.
Angel wings|Caladium bicolor|leaf w.72 h1 b.8 v6 xe|k/r/g|Paper thin, with a red heart.
Arrowhead vine|Syngonium podophyllum|poly ka r|l/x|A soft pale arrowhead.
Cast iron plant|Aspidistra elatior|leaf w.27 a.7 b.75 ml v8 k1.4|d/d|Tough and dark, with lines all the way up.
Umbrella plant|Heptapleurum arboricola|fing n8 g165 w.34 b.4 v0 l.85|g/d|Fingers spread like an umbrella.
False aralia|Plerandra elegantissima|fing n9 g140 w.1 s8 d.35 v0|n/d|Thin, dark and saw-edged.
Japanese aralia|Fatsia japonica|palm n9 t0 d.62 k.25 g140|d/g|A shiny hand with nine fingers.
Jade plant|Crassula ovata|sprig n5 l.52 w.6 a1 b.28 v0|g/r|Fat little pads edged in red.
String of hearts|Ceropegia woodii|sprig n6 l.42 w1 a.42 b.6 v0 u84|s/g|Tiny marbled hearts on a thread.
Wandering dude|Tradescantia zebrina|leaf w.42 a.45 b.8 ml v4 xm|p/g/s|Two silver stripes on purple.
Purple shamrock|Oxalis triangularis|fing n3 g120 h w1.15 a1.1 b.2 v0|p/n|Three purple triangles that fold at night.
ZZ plant|Zamioculcas zamiifolia|pin n8 w.38 e l.82|d/d|Shiny and plump, as if polished.
Inch plant|Callisia repens|sprig n8 l.36 w.65 a.42 b.6 k v0 u72|l/p|Small stacked leaves on trailing stems.
Parlour palm|Chamaedorea elegans|pin n10 w.13 l1.02|l/g|A little palm for a shady room.
`);
LEAVES('herbs and vegetables', `
Basil|Ocimum basilicum|leaf w.62 b.6 r.6 v5 n|l/g|Shiny and puffed up like a cushion.
Purple basil|Ocimum basilicum 'Dark Opal'|leaf w.58 s10 d.1 v5 n|p/n|Dark purple with a ruffled edge.
Mint|Mentha spicata|leaf w.45 s15 d.15 v8 n|l/g|Wrinkled, pointed and toothed.
Apple mint|Mentha suaveolens|leaf w.68 b.4 s16 d.08 v6|l/s|Round and woolly.
Lemon balm|Melissa officinalis|leaf w.74 h.3 b.55 s11 d.12 v6|l/y|Round teeth, and it smells of lemon.
Sage|Salvia officinalis|leaf w.34 b.45 v12 r.4 n|s/b|Soft, grey and pebbly.
Purple sage|Salvia officinalis 'Purpurascens'|leaf w.34 b.45 v10|p/s|Dusky purple fading to grey.
Rosemary|Salvia rosmarinus|need kr n28 l.62 w5 b.3 u46|d/s|Short needles that smell of roast dinners.
Thyme|Thymus vulgaris|sprig n9 l.27 w.45 v0|g/s|Tiny leaves on wiry stems.
Oregano|Origanum vulgare 'Aureum'|sprig n6 l.52 w.65 v0|l/y|Small soft ovals in pairs.
Marjoram|Origanum majorana|sprig n7 l.38 w.62 b.35 v0|s/g|Little grey spoons.
Tarragon|Artemisia dracunculus|sprig n7 l.78 w.12 k v0|g/l|Thin smooth ribbons.
Flat parsley|Petroselinum crispum var. neapolitanum|pin n2 s3 d.55 w.75 l.95|g/d|Three-pointed pieces on a long stalk.
Curly parsley|Petroselinum crispum|pin n3 s7 d.5 w.9 b.35 l.72|g/l|As frilly as a sheep.
Coriander|Coriandrum sativum|palm n3 t2 d.5 r g74 k.1|l/g|Round, scalloped fans.
Dill|Anethum graveolens|pin n7 z8 l1|b/g|Soft green threads.
Fennel|Foeniculum vulgare|pin n8 z8 l1.12|l/g|Like green hair, smelling of aniseed.
Chervil|Anthriscus cerefolium|pin n4 s5 d.55 w.6 l.85|l/l|Finer and paler than parsley.
Lovage|Levisticum officinale|pin n3 s3 d.4 w.62 l1.05 b.6|g/d|Tastes of celery.
Chives|Allium schoenoprasum|blade n9 w7 r.6 g.4|g/l|Thin hollow tubes.
Lemongrass|Cymbopogon citratus|blade n9 w11 g1.4 b1|l/g|Long arching blades with sharp edges.
Curry tree|Murraya koenigii|pin n8 w.34 l.72|d/g|Shiny leaflets that smell of curry.
Lemon verbena|Aloysia citrodora|sprig n4 g3 l.95 w.2 v4|l/y|Thin leaves in rings of three.
Borage|Borago officinalis|leaf w.52 a.6 b.6 r1 v6|b/g|Rough and hairy like a beard.
Comfrey|Symphytum officinale|leaf w.38 a.5 b.95 v9 r.6|g/d|Very big and bristly.
Lettuce|Lactuca sativa|leaf w.85 a.8 b.28 r2 v6|l/y|Frilly round the top.
Red oak leaf lettuce|Lactuca sativa var. crispa|leaf w.6 a1.1 b.4 p4 d.52 v4|r/l|Lobed like an oak and dipped in red.
Romaine lettuce|Lactuca sativa var. longifolia|leaf w.46 a.7 b.35 r1 v9|l/g|Tall, with a thick crunchy rib.
Rocket|Eruca vesicaria|leaf w.36 a1.9 b.45 p4 d.7 v4|g/d|Skinny lobes and a rounded end.
Spinach|Spinacia oleracea|leaf w.68 h.4 a.6 b.5 v5 r.5|d/g|Smooth, soft and spade-shaped.
Rainbow chard|Beta vulgaris var. cicla|leaf w.6 a.6 b.4 v8 xn r1.4|d/g/r|A bright red stalk runs right up the leaf.
Beetroot|Beta vulgaris|leaf w.48 a.6 b.5 v7 xn r1|g/d/p|Purple veins stain your fingers.
Kale|Brassica oleracea var. sabellica|leaf w.62 a.7 b.35 s18 d.26 r2 v7|b/g|Curls on top of curls.
Cavolo nero|Brassica oleracea var. palmifolia|leaf w.24 a.6 b.35 v14 r.7|d/b|Long, dark and bubbly.
Cabbage|Brassica oleracea var. capitata|leaf w1.05 a.6 b.22 r1 v6|l/b|Round and waxy with thick white veins.
Red cabbage|Brassica oleracea var. capitata f. rubra|leaf w1 a.6 b.22 r.8 v6 xn|p/p/k|Purple with pale veins.
Pak choi|Brassica rapa subsp. chinensis|leaf w.6 a1.7 b.3 v5|d/g|A dark spoon on a fat white handle.
Radish|Raphanus sativus|leaf w.42 a1.6 b.4 p4 d.5 v5 ff|g/d/r|Hairy, with small lobes near the stalk.
Rhubarb|Rheum rhabarbarum|leaf w.95 h.9 b.65 r1.5 v6|g/d|A huge crinkled heart. Eat only the stalks.
Tomato|Solanum lycopersicum|pin n3 s4 d.42 w.52 ff|g/d/r|Jagged leaflets with a strong smell.
Potato|Solanum tuberosum|pin n3 w.62 l1.05 b.6|d/g|Big and small leaflets take turns.
Aubergine|Solanum melongena|leaf w.7 a.5 b.55 p3 d.16 v4 fo|g/s/n|Large, soft and lobed.
Chilli pepper|Capsicum annuum|leaf w.44 b.95 v5 fp|g/d/r|Smooth with a long point.
Cucumber|Cucumis sativus|palm n5 t2 d.2 k.3 g115|g/l|Rough, with five shallow points.
Courgette|Cucurbita pepo 'Zucchini'|palm n5 t3 d.45 k.25 g120 xs|g/d/s|Jagged, with silver splashes.
Garden pea|Pisum sativum|pin n2 e w.62 b.42 l1 fp|l/g/l|Pairs of ovals with a curly end.
Runner bean|Phaseolus coccineus|fing n3 g92 w.72 b.8 a.5 fp|g/l/g|Three wide leaflets with pointed tips.
Carrot|Daucus carota subsp. sativus|pin n7 z7 l.95|l/g|A feathery top for the orange root.
Sweet potato|Ipomoea batatas|leaf w.82 h.9 b.85 mc v2|g/p|A heart with purple edges.
Globe artichoke|Cynara cardunculus|leaf w.45 a.8 b.6 p7 o d.6 v7|s/b|Silvery, jagged and as long as your arm.
`);
LEAVES('tropics and palms', `
Coconut palm|Cocos nucifera|pin n15 w.1 l1.15 a.35 ff|l/g/c|A giant feather, longer than a car.
Date palm|Phoenix dactylifera|pin n16 w.09 l.95 u44 a.35 fb|b/s/c|Stiff grey blades in a V.
Canary Island date palm|Phoenix canariensis|pin n17 w.1 l1.02 a.35 u58|g/d|Hundreds of narrow leaflets.
Areca palm|Dypsis lutescens|pin n13 w.13 l1 u42 a.4|y/l|Golden stalks and arching plumes.
Oil palm|Elaeis guineensis|pin n16 w.12 l1.1 a.4 u66 fb|g/d/r|Shaggy fronds with leaflets at all angles.
Queen palm|Syagrus romanzoffiana|pin n15 w.08 l1.2 a.35 u70|g/l|Soft and droopy.
Royal palm|Roystonea regia|pin n16 w.11 l1.05 a.35 u54|d/g|Tall and grand along city streets.
Fishtail palm|Caryota mitis|pin n6 w.72 a1.8 b.2 s5 d.2 l.88|g/l|Every piece looks like a torn fish tail.
Chusan palm|Trachycarpus fortunei|fan n19 g140|g/d|A round fan of folded blades.
Dwarf fan palm|Chamaerops humilis|fan n13 g115 w.62|b/s|A small, stiff, silvery fan.
Mexican fan palm|Washingtonia robusta|fan n21 g135 w1.05|l/g|A big glossy fan with prickly stalks.
Bismarck palm|Bismarckia nobilis|fan n21 g145 l1.05|s/b|A huge silver-blue fan.
Saw palmetto|Serenoa repens|fan n15 g120 w.68|g/y|The stalk has teeth like a saw.
Cabbage palm|Sabal palmetto|fan n19 g150 w.85|g/l|The state tree of Florida.
Lady palm|Rhapis excelsa|fan n7 g95 w.72 b.35 h|d/g|A few broad fingers with blunt ends.
Ruffled fan palm|Licuala grandis|disc c.5 n15 r1 z15 b|l/g|One round pleated plate.
Talipot palm|Corypha umbraculifera|fan n23 g155 l1.05|g/s|Big enough to shelter several people.
Traveller's tree|Ravenala madagascariensis|leaf w.34 a.35 b.35 v20 k1.5|g/l|Paddles that spread out like a giant fan.
White bird of paradise|Strelitzia nicolai|leaf w.42 a.4 b.4 v18 k1.4|d/g|Grey-green paddles that split in the wind.
Lobster claw|Heliconia bihai|leaf w.3 a.4 b.55 v20|l/g|Like a slim banana leaf.
Torch ginger|Etlingera elatior|pin n9 w.24 l1.05 e u50|d/n|Tall leafy canes with purple undersides.
Turmeric|Curcuma longa|leaf w.32 a.6 b.8 t.4 v18|l/g|Broad blades above an orange root.
Ginger|Zingiber officinale|sprig n7 l1.05 w.13 k v0 u50|l/g|Two neat rows of narrow blades.
Cardamom|Elettaria cardamomum|sprig n5 l1.2 w.18 k v0 u50|g/d|Long blades with a silky back.
Taro|Colocasia esculenta|leaf w.8 h1 b.65 v6|l/g|Water rolls off it in silver beads.
Black taro|Colocasia esculenta 'Black Magic'|leaf w.8 h1 b.65 v6 r.5|n/p|Nearly black and velvety.
Giant rhubarb|Gunnera manicata|palm n7 t4 d.3 k.2 g140|g/d|Two metres wide, with spiny stalks.
Hibiscus|Hibiscus rosa-sinensis|leaf w.66 a.5 b.7 s10 d.17 v5|d/g|Glossy, with teeth on the top half.
Sea hibiscus|Talipariti tiliaceum|leaf w1.05 h.7 b.6 mc v3|g/s|A round heart with a grey back.
Frangipani|Plumeria alba|leaf w.32 a.9 b.6 v15|g/d|Side veins join up near the edge.
Kapok|Ceiba pentandra|fing n7 g140 w.24 a.8|g/l|Long fingers from a very spiky tree.
Baobab|Adansonia digitata|fing n5 g98 w.44 a1 b.55|g/d|Five fingers from the upside-down tree.
African tulip tree|Spathodea campanulata|pin n5 w.45|d/g|Bronze when young, then deep green.
Flame tree|Delonix regia|pin n8 z8 l1|l/g|Soft ferny leaves under scarlet flowers.
Jacaranda|Jacaranda mimosifolia|pin n8 z7 l1.08|g/y|A lacy frond of tiny points.
Rain tree|Samanea saman|pin n4 z5 l1.1|g/d|It folds up before the rain.
Banyan|Ficus benghalensis|leaf w.64 a.6 b.4 v6 ff|d/g/r|A thick oval with pale veins.
Sacred fig|Ficus religiosa|leaf w.92 h.6 b.75 t1.6 v7|g/k|A heart with a very long tail.
Teak|Tectona grandis|leaf w.66 a.75 b.55 v9 r.6|g/d|Big and rough enough to sand wood.
Mahogany|Swietenia mahagoni|pin n4 e w.4 b.85|d/r|Shiny pairs with uneven sides.
Neem|Azadirachta indica|pin n7 s6 d.25 w.3 l.9|g/l|Curved, toothed leaflets that taste bitter.
Moringa|Moringa oleifera|pin n5 z5 l1.02 w.5|l/g|Small round leaflets packed with goodness.
Betel|Piper betle|leaf w.8 h.6 b.9 mc v3|g/l|A shiny heart with curved veins.
Black pepper|Piper nigrum|leaf w.66 b.75 mc v3 fb|d/g/r|Leathery, with strings of peppercorns.
Vanilla|Vanilla planifolia|sprig n5 l.92 w.3 k v0 fp|g/l|Flat and fleshy on a climbing stem.
Cinnamon|Cinnamomum verum|leaf w.48 b.65 ml v2|d/q|Three bold veins from bottom to top.
Clove|Syzygium aromaticum|leaf w.36 a.65 b.85 v14|d/r|New leaves are pink and shiny.
Rambutan|Nephelium lappaceum|pin n2 e w.45 l1.25 fn|d/g/r|Beside the hairiest fruit you have seen.
Durian|Durio zibethinus|leaf w.34 b.6 t.8 v12 fn|d/c/l|Dark above and golden bronze below.
Mangrove|Rhizophora mangle|leaf w.48 a.7 b.6 v6 n|d/y|Waxy, to keep out the salt.
`);
LEAVES('wild plants, water and desert', `
Dandelion|Taraxacum officinale|leaf w.3 a1.7 b.42 p6 o d.68 v6 k.3|g/l|Teeth that point back, like a lion's.
Stinging nettle|Urtica dioica|leaf w.62 h.3 a.55 b.8 s13 d.2 v6|g/d|A toothed heart covered in stinging hairs.
White dead-nettle|Lamium album|leaf w.66 h.3 b.85 s12 d.18 v5 n|l/g|It looks like a nettle but does not sting.
Dock|Rumex obtusifolius|leaf w.42 h.4 a.6 b.6 r1 v10|g/r|Big and wavy, often growing by the nettles.
Greater plantain|Plantago major|leaf w.7 a.55 b.4 ml v5 k1.2|g/d|Strong lines like the strings of a guitar.
Ribwort plantain|Plantago lanceolata|leaf w.18 a.6 b.75 ml v4 k.8|g/l|Narrow, with five long ribs.
White clover|Trifolium repens|fing n3 g120 w.95 a.9 b.3 h.5 xm v3|g/l/x|Each leaflet has a pale V.
Four-leaf shamrock|Oxalis tetraphylla|fing n4 g180 h w.95 a1.1 b.24 xm v2|g/l/p|Four hearts with a purple band.
Shamrock|Trifolium dubium|fing n3 g118 h.7 w.85 a1 b.28 v3 l.85|g/l|The Irish one, small and plain.
Bramble|Rubus fruticosus|fing n5 g112 s11 d.16 w.62 b.65|d/r|Five toothed leaflets and hooked prickles.
Wild strawberry|Fragaria vesca|fing n3 g88 s8 d.2 w.75 a.9 b.45 v6|g/l|Three pleated leaflets.
Raspberry|Rubus idaeus|pin n2 s10 d.16 w.62 l1.12 fb|l/s/r|White felt on the back.
Dog rose|Rosa canina|pin n2 s10 w.6 l1 j fo|g/d/r|Neat leaflets with a prickly stalk.
Wood sorrel|Oxalis acetosella|fing n3 g120 h w1.05 a1.1 b.22 v2 l.85|l/l|Three folded hearts that taste sour.
Lady's mantle|Alchemilla mollis|palm n9 r d.12 k.15 g150|l/g|A pleated skirt that catches dewdrops.
Ground ivy|Glechoma hederacea|disc c1.2 n5 s16|g/p|Kidney-shaped, with rounded teeth.
Garlic mustard|Alliaria petiolata|leaf w.92 h.6 b.65 s9 d.15 v4|l/g|Crush it and you smell garlic.
Wild garlic|Allium ursinum|leaf w.26 b.75 ml v7 k1.2|g/l|Soft, flat and very smelly.
Italian arum|Arum italicum|poly ka r|d/s|Dark arrows with silver veins. Poisonous.
Lesser celandine|Ficaria verna|leaf w1.05 h.9 b.35 mc v2 l.8 xs|d/g/s|A shiny little heart, often with blotches.
Coltsfoot|Tussilago farfara|disc c1.3 n7 s11|g/s|Shaped like a horse's hoof.
Butterbur|Petasites hybridus|disc c1.6 n9 s22 l1.15|l/g|Once used to wrap butter.
Burdock|Arctium lappa|leaf w.75 h.6 b.6 r1 v6 fn|g/s/p|Huge and woolly, with sticky burrs.
Spear thistle|Cirsium vulgare|leaf w.4 a.8 b.7 p6 o d.7 v6|d/g|A spine on the end of every lobe.
Milk thistle|Silybum marianum|leaf w.42 a.8 b.55 p6 o d.5 v6 xn|g/d/h|Veins that look as if milk was spilt on them.
Yarrow|Achillea millefolium|pin n12 z5 l.6|g/d|It looks like a green squirrel's tail.
Tansy|Tanacetum vulgare|pin n8 s7 d.55 w.32 l.92|d/g|Toothed feathers with a strong smell.
Silverweed|Potentilla anserina|pin n9 s7 d.25 w.45 l.65|s/h|Silver leaflets, shining like tinfoil.
Cleavers|Galium aparine|sprig n5 g8 l.48 w.18 v0|l/g|Rings of leaves that stick to your clothes.
Horsetail|Equisetum arvense|sprig n8 g12 l.72 w.04 v0|g/l|A bottle brush older than the dinosaurs.
Poison ivy|Toxicodendron radicans|fing n3 g86 w.65 s3 d.2 b.85|g/r|Leaves of three, let it be.
Virginia creeper|Parthenocissus quinquefolia|fing n5 g112 s9 d.2 w.44 a.9 b.65|r/o|Five fingers that blaze red in autumn.
Boston ivy|Parthenocissus tricuspidata|palm n3 t3 d.28 g60 k.1|r/p|Three points, and it sticks with little pads.
Hop|Humulus lupulus|palm n3 t4 d.55 g70 k.12|l/g|Rough lobes on a twisting stem.
Kudzu|Pueraria montana|fing n3 g90 w.85 b.6 a.6|g/l|It grows so fast you can almost watch it.
White water lily|Nymphaea alba|disc c.8 w k.45 l1.2 n11|g/d|A round raft with one slice missing.
Giant water lily|Victoria cruziana|disc w k.42 l1.25 n15 xe|l/g/r|A tray with a turned-up rim.
Lotus|Nelumbo nucifera|disc n17 r1 z7 l1.05|b/g|Water cannot stick to it.
Duckweed|Lemna minor|fing n3 g120 w.9 a.7 b.3 v0 l.7|l/y|One of the smallest plants, drawn very large.
Water hyacinth|Pontederia crassipes|leaf w.9 a.5 b.3 ml v7|l/g|Its stalk swells into a float.
Broadleaf arrowhead|Sagittaria latifolia|poly ka|l/g|A sharp arrow with two long tails.
Nasturtium|Tropaeolum majus|disc n8 r.7 z8 xs|l/g|A round parasol with the stalk in the middle.
Marsh pennywort|Hydrocotyle vulgaris|disc n10 r1.2 z10 l.85|l/g|A penny with a scalloped edge.
Aloe vera|Aloe vera|ros n7 l3 w.24 a.4 b.85 s9 xs|g/b/h|Thick, spiky and full of cooling jelly.
Agave|Agave americana|blade n7 w46 s13 b.95 r1.25 xe|b/s/y|Giant blue blades with hooks down the sides.
Echeveria|Echeveria secunda|ros n8 l3 w.55 b.45|b/k|A stone rose that never wilts.
Houseleek|Sempervivum tectorum|ros n9 l3 w.42 b.75|g/n|Pointed leaves packed like an artichoke.
Zebra haworthia|Haworthiopsis attenuata|ros n7 l3 w.3 b.95 xz|d/d|Raised white stripes on dark fingers.
=Prickly pear pad|Opuntia ficus-indica|leaf w.62 a.8 b.32 v0 xs k.2|g/b/x|A flat stem that does a leaf's job.
Desert fan palm|Washingtonia filifera|fan n19 g130 w.8|s/g|Threads hang from the end of every blade.
`);
}

;return FLOWERS; });
