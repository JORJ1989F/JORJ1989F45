/* 500 ways to draw the sun and the moon. Uses the tools in sketch.js; same format as flowers.js.
   Load after sketch.js and before app.js. Entries are added to the end of FLOWERS if it exists,
   and are always available on their own as SUN_MOON. */
{
const OUT = [];
const mkr = seed => { let s = 7; for (const c of String(seed)) s = (Math.imul(s, 31) + c.charCodeAt(0)) >>> 0; const f = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f(); return f; };

/* name, sun, sun shade, moon, moon shade, sky, night, land, land dark, water, accent */
const PAL = [['Golden', '#ffc93c', '#f08a1d', '#fff3c4', '#e8cf7a', '#bfe4f5', '#1f2a55', '#7fae5a', '#47703f', '#4a9ccb', '#e8615a'], ['Peach', '#ffab73', '#e86a4f', '#ffeede', '#f0c3a0', '#ffd9c2', '#4a2f5e', '#c98a6a', '#8a5560', '#8f8ac2', '#d94f7a'], ['Lemon', '#ffe04f', '#f2b01e', '#fdfbe0', '#dcd98a', '#cdeefa', '#23386b', '#9cc653', '#5d8a36', '#54b0cc', '#f28c28'], ['Coral', '#ff8a65', '#e0524a', '#fff0e8', '#f2bfb0', '#ffe2cf', '#32285a', '#5fa08a', '#356b62', '#3f8fb0', '#ffc145'], ['Berry', '#f7a21b', '#d9436b', '#f6e9ff', '#c9aee8', '#f7cfe3', '#3b1650', '#8a5a9e', '#53336b', '#6d6fc0', '#ff6f9c'], ['Mint', '#ffd35c', '#ee9b2f', '#eafaf2', '#a9ddc7', '#d8f5ea', '#12414c', '#6dba8a', '#35775c', '#3aa6a6', '#f2766b'], ['Lavender', '#ffc65c', '#ef8a62', '#efeaff', '#bdb2ea', '#dcd4f7', '#2c2560', '#8d9ac9', '#57619a', '#7c86d4', '#e779b0'], ['Autumn', '#f5a623', '#c8541e', '#fdf0d0', '#e2bd77', '#fbe0b8', '#3c2238', '#b5793a', '#754526', '#5c8c99', '#b8322c'], ['Ocean', '#ffcf4a', '#f0883a', '#e8f6ff', '#a8cfe8', '#aee0f2', '#0d2b52', '#3f9b8f', '#1f6367', '#1f78b4', '#ff7a59'], ['Rose', '#ffb259', '#e5637a', '#fff0f4', '#efc0cd', '#fbd6de', '#4b1d45', '#9c6f8e', '#643f61', '#8a86b8', '#d93f6a']];

/* ---------- a small painter: later shapes hide the lines behind them ---------- */
const M = (P, x, y, s = 1, a = 0) => { const c = Math.cos(a * DEG), n = Math.sin(a * DEG); return P.map(([u, v]) => [x + (u * c - v * n) * s, y + (u * n + v * c) * s]); };
const close = P => [...P, P[0]];
const circ = (x, y, rx, ry = rx) => ell(x, y, rx, ry);
const smooth = P => spline(P, 8);
/* a crescent: outer half circle and a shallower inner curve; faces right when d = 1 */
const cres = (x, y, R, fat = .45, d = 1, tilt = 0) => { const A = range(41).map(i => { const a = Math.PI * (.5 + i / 40); return [Math.cos(a) * R, Math.sin(a) * R]; }), B = range(41).map(i => { const a = Math.PI * (1.5 - i / 40); return [Math.cos(a) * R * (1 - 2 * fat), Math.sin(a) * R]; }); return M([...A, ...B].map(([u, v]) => [(u + R * (1 + 2 * fat - 1) * .5 + R * .15) * d, v]), x, y, 1, tilt); };
const star = (x, y, R, n = 5, q = .45) => range(2 * n + 1).map(i => polar(x, y, i * 180 / n, i % 2 ? R * q : R));
const cloud = (x, y, s) => { const C = [[-21, -7, 15], [-1, -17, 21], [21, -8, 16]]; const top = range(73).map(i => { const u = -36 + i; let v = 3; for (const [cx, cy, q] of C) if (Math.abs(u - cx) < q) v = Math.min(v, cy - Math.sqrt(q * q - (u - cx) ** 2)); return [u, v]; }); return M(close([...top, [36, 3], [-36, 3]]), x, y, s); };
const hill = (y, amp, ph, wl = 190) => close([...range(61).map(i => { const x = 20 + i * 6; return [x, y - amp * Math.sin((x + ph) / wl * 2 * Math.PI)]; }), [380, 452], [20, 452]]);
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];

function Page() {
  const items = [], steps = []; let cur;
  const P = {
    step(say, hint) { cur = { say, hint, it: [] }; steps.push(cur); return P; },
    shape(pts, fill, w = .9) { const o = { pts, fill, w, z: items.length }; items.push(o); cur.it.push(o); return P; },
    line(pts, w = .8) { const o = { pts, w, z: items.length }; items.push(o); cur.it.push(o); return P; },
    dot(x, y, w = 2) { const o = { dot: [x, y], w, z: items.length }; items.push(o); cur.it.push(o); return P; },
    /* colour only, no line of its own */
    wash(pts, fill) { items.push({ pts, fill, z: items.length }); return P; },
    finish() {
      const solids = items.filter(o => o.fill); solids.forEach(o => o.bb ||= bbox(o.pts));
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

/* ---------- faces ---------- */
const arc = (x, y, w, h) => smooth([[x - w, y], [x, y + h], [x + w, y]]);
const EYES = ['open', 'happy', 'sleepy', 'wink', 'big'], MOUTHS = ['smile', 'grin', 'little', 'oh', 'cat'];
function face(P, r, x, y, s, eyes, mouth, cheek) {
  const ex = 22 * s, ey = y - 8 * s;
  P.step('The eyes', 'Keep them level with each other.');
  [-1, 1].forEach(d => { const X = x + d * ex, e = eyes === 'wink' ? (d > 0 ? 'happy' : 'open') : eyes; if (e === 'happy') P.line(arc(X, ey + 2 * s, 9 * s, -10 * s), 1.1); else if (e === 'sleepy') { P.line(arc(X, ey, 9 * s, 8 * s), 1.1); P.line([[X + d * 6 * s, ey + 3 * s], [X + d * 11 * s, ey + 7 * s]], .7); } else { const q = e === 'big' ? 8 : 5.5; P.shape(circ(X, ey, q * s, (q + 1.5) * s), '#2b2b3a', .7); P.wash(circ(X + 2 * s, ey - 3 * s, 2 * s), '#ffffff'); } });
  P.step('The mouth', 'One smooth curve.');
  const my = y + 14 * s;
  if (mouth === 'smile') P.line(arc(x, my, 17 * s, 13 * s), 1.1);
  if (mouth === 'little') P.line(arc(x, my + 2 * s, 8 * s, 7 * s), 1.1);
  if (mouth === 'grin') P.shape(close(smooth([[x - 17 * s, my], [x, my + 2 * s], [x + 17 * s, my]]).concat(smooth([[x + 17 * s, my], [x + 9 * s, my + 15 * s], [x - 9 * s, my + 15 * s], [x - 17 * s, my]]))), '#8c2f3c');
  if (mouth === 'oh') P.shape(circ(x, my + 6 * s, 6 * s, 8 * s), '#8c2f3c');
  if (mouth === 'cat') { P.line(arc(x - 7 * s, my + 2 * s, 7 * s, 8 * s), 1.1); P.line(arc(x + 7 * s, my + 2 * s, 7 * s, 8 * s), 1.1); }
  if (cheek) { P.step('Rosy cheeks', 'Two soft ovals under the eyes.'); [-1, 1].forEach(d => P.shape(circ(x + d * 35 * s, y + 10 * s, 9 * s, 6 * s), '#f58f8f', .5)); }
}

/* ---------- sun rays ---------- */
const RAYS = {
  straight: ['straight rays', 'Flick outwards from the circle. Do top, bottom and sides first.'], triangle: ['pointed rays', 'Two straight lines for each point.'], wavy: ['wavy rays', 'Let every ray wiggle the same way.'], flame: ['flame rays', 'Curve each one like a candle flame.'], petal: ['petal rays', 'Round loops, like a daisy.'], dotted: ['dotted rays', 'A short line, then a dot beyond it.'], double: ['long and short rays', 'Long ones first, then a short one in each gap.'], drop: ['teardrop rays', 'Small at the sun, round at the tip.'], curl: ['curly rays', 'A line that ends in a little curl.'], block: ['chunky rays', 'Little blocks with a gap from the sun.']
};
function rays(P, kind, x, y, R, n, col, col2) {
  const [name, hint] = RAYS[kind], at = (a, u, v) => M([[u, -v]], x, y, 1, a)[0], each = f => range(n).forEach(i => f(i * 360 / n, i)), w = Math.PI * R / n;
  P.step(`${n} ${name}`, hint);
  if (kind === 'straight') each(a => P.line([at(a, 0, R + 10), at(a, 0, R * 1.65)], 1.4));
  if (kind === 'triangle') each(a => P.shape(close([at(a, -w * .8, R - 3), at(a, 0, R * 1.68), at(a, w * .8, R - 3)]), col2));
  if (kind === 'wavy') each(a => P.line(smooth(range(7).map(i => at(a, (i % 2 ? 1 : -1) * (i && i < 6 ? 6 : 0), R + 8 + i * R * .11))), 1.3));
  if (kind === 'flame') each(a => P.shape(close([...smooth([at(a, -w * .8, R - 3), at(a, -w * .45, R * 1.25), at(a, w * .1, R * 1.42), at(a, w * .25, R * 1.7)]), ...smooth([at(a, w * .25, R * 1.7), at(a, w * .75, R * 1.3), at(a, w * .8, R - 3)])]), col2));
  if (kind === 'petal') each(a => P.shape(close(smooth([at(a, -w * .55, R - 4), at(a, -w * .9, R * 1.35), at(a, 0, R * 1.62), at(a, w * .9, R * 1.35), at(a, w * .55, R - 4)])), col2));
  if (kind === 'dotted') { each(a => P.line([at(a, 0, R + 9), at(a, 0, R * 1.4)], 1.4)); P.step('A dot past every ray', 'All the same distance out.'); each(a => P.shape(circ(...at(a, 0, R * 1.6), 5), col2, .6)); }
  if (kind === 'double') { each(a => P.shape(close([at(a, -w * .6, R - 3), at(a, 0, R * 1.75), at(a, w * .6, R - 3)]), col2)); P.step('Short rays in the gaps', 'Half as long as the big ones.'); each(a => P.shape(close([at(a + 180 / n, -w * .35, R - 2), at(a + 180 / n, 0, R * 1.35), at(a + 180 / n, w * .35, R - 2)]), col)); }
  if (kind === 'drop') each(a => P.shape(close(smooth([at(a, 0, R + 6), at(a, -w * .5, R * 1.4), at(a, 0, R * 1.68), at(a, w * .5, R * 1.4), at(a, 0, R + 6)])), col2));
  if (kind === 'curl') each(a => P.line([...smooth([at(a, 0, R + 7), at(a, -4, R * 1.3), at(a, 0, R * 1.52)]), ...range(20).map(i => { const t = -Math.PI / 2 + i / 19 * 4.7, q = 9 * (1 - i / 32); return at(a, 9 + Math.sin(t) * q, R * 1.52 + Math.cos(t) * q); })], 1.2));
  if (kind === 'block') each(a => P.shape(close([at(a, -w * .35, R + 9), at(a, -w * .55, R * 1.6), at(a, w * .55, R * 1.6), at(a, w * .35, R + 9)]), col2));
}
const stars = (P, r, n, ok, col = '#ffe9a0') => { P.step('Stars in the sky', 'Different sizes, spread out. Leave some room between them.'); const got = []; for (let k = 0; k < 400 && got.length < n; k++) { const x = 45 + r() * 310, y = 62 + r() * 320, q = 6 + r() * 9; if (ok(x, y) && got.every(g => Math.hypot(g[0] - x, g[1] - y) > 42)) { got.push([x, y]); const t = r(); if (t < .62) P.shape(star(x, y, q), col, .6); else if (t < .85) P.shape(star(x, y, q * 1.1, 4, .28), col, .6); else P.dot(x, y, 2.4); } } };
const frame = (P, col, say = 'A frame for the picture', hint = 'Use a ruler. Everything else goes inside it.') => P.step(say, hint).shape(rect(20, 48, 380, 452), col, .9);

/* ---------- the six kinds of picture ---------- */
const pick = (a, i) => a[i % a.length];
const R10 = Object.keys(RAYS);
const skyBits = (P, r, K) => { if (r() < .5) { P.step('Little sparkles round about', 'Four points each.'); [[62, 80], [334, 96], [56, 400], [342, 408]].filter(() => r() < .8).forEach(([x, y]) => P.shape(star(x + r() * 16 - 8, y + r() * 16 - 8, 9 + r() * 6, 4, .3), K, .6)); } };

/* 1. suns with faces */
function sunFace(P, r, c, i) {
  const [, s1, s2] = c, ray = pick(R10, i), n = pick([10, 12, 8, 14], Math.floor(i / 10)), R = 80;
  P.step('A big circle for the sun', 'Turn the page as you go to keep it round.').shape(circ(200, 250, R), s1);
  rays(P, ray, 200, 250, R, n, s1, s2);
  face(P, r, 200, 250, 1.1, pick(EYES, i + Math.floor(i / 5)), pick(MOUTHS, Math.floor(i / 2)), i % 3 !== 1);
  if (i % 7 === 3) { P.step('Sunglasses', 'Two round lenses and a bar between them.'); [-1, 1].forEach(d => P.shape(circ(200 + d * 27, 240, 21, 17), '#2b2b3a')); P.line(arc(200, 238, 7, -6), 1.3); }
  skyBits(P, r, s1);
  return `sun with ${RAYS[ray][0]}`;
}
/* 2. ways to draw the rays */
function sunRays(P, r, c, i) {
  const [, s1, s2, , , , , , , , ac] = c, ray = pick(R10, i + 3), n = pick([12, 16, 10, 20, 8], Math.floor(i / 10)), style = pick(['rings', 'spiral', 'dots', 'flower', 'star', 'stripes', 'scallop'], i), R = 82;
  P.step('A circle for the sun', 'Start in the middle of the page.').shape(circ(200, 250, R), s1);
  rays(P, ray, 200, 250, R, n, s1, s2);
  if (style === 'rings') { P.step('Circles inside circles', 'Keep the gaps even.'); [62, 42, 22].forEach((q, k) => P.shape(circ(200, 250, q), [s2, s1, ac][k], .8)); }
  if (style === 'spiral') { P.step('A spiral in the middle', 'Start at the centre and wind outwards.'); P.line(range(120).map(k => polar(200, 250, k * 10, 3 + k * .57)), 1.1); }
  if (style === 'dots') { P.step('A circle inside', 'A little smaller than the sun.').shape(circ(200, 250, 60), s2); P.step('A ring of dots', 'Space them like the numbers on a clock.'); range(18).forEach(k => P.dot(...polar(200, 250, k * 20, 71), 3)); range(8).forEach(k => P.dot(...polar(200, 250, k * 45, 26), 3)); P.dot(200, 250, 4); }
  if (style === 'flower') { P.step('A flower in the middle', 'Six petals meeting at the centre.'); range(6).forEach(k => P.shape(M(close(smooth([[0, 0], [-19, -30], [0, -62], [19, -30], [0, 0]])), 200, 250, 1, k * 60), s2)); P.step('The middle of the flower', 'A small circle on top.').shape(circ(200, 250, 14), ac); }
  if (style === 'star') { const q = pick([5, 6, 8], i); P.step(`A ${q}-point star inside`, 'Mark the points on the circle first.').shape(star(200, 250, R - 6, q, .48), s2); P.step('A circle in the star', 'Just inside the corners.').shape(circ(200, 250, 24), ac); }
  if (style === 'stripes') { P.step('Stripes across the sun', 'Level lines, stopping at the edge.'); range(7).forEach(k => { const y = -60 + k * 20, h = Math.sqrt(R * R - y * y); P.line([[200 - h, 250 + y], [200 + h, 250 + y]], 1); }); }
  if (style === 'scallop') { P.step('A frilly ring inside', 'Little half circles, all round.').shape(range(161).map(k => { const a = k * 2.25; return polar(200, 250, a, 56 + 9 * Math.abs(Math.sin(a * 7 * DEG))); }), s2); P.step('The centre', 'One more circle.').shape(circ(200, 250, 30), s1); }
  skyBits(P, r, s2);
  return `${style} sun with ${RAYS[ray][0]}`;
}
/* 3. moons */
function moons(P, r, c, i) {
  const [, s1, , m1, m2, , night, , , , ac] = c, kind = pick(['sleeping', 'full', 'crescent', 'phases', 'nightcap', 'hanging', 'cloud', 'swing'], i);
  const sky = i % 4 !== 2; if (sky) frame(P, night);
  const d = i % 2 ? -1 : 1, X = 200, Y = 245;
  const moon = (fat = .36, R = 108, x = X, y = Y, tilt = 0) => P.step('The curve of the moon', 'A big half circle, then a flatter curve inside. They meet in two points.').shape(cres(x, y, R, fat, d, tilt), m1);
  const sideFace = (x = X, y = Y, R = 108) => { const fx = x - d * R * .38; P.step('A closed eye', 'A little curve, with lashes.'); P.line(arc(fx + d * 6, y - 18, 11, 8), 1.1); P.line([[fx - d * 2, y - 12], [fx - d * 7, y - 7]], .8); P.step('A smile and a cheek', 'Small and gentle.'); P.line(arc(fx + d * 8, y + 22, 11, 9), 1.1); P.shape(circ(fx - d * 4, y + 9, 9, 6), '#f2a2a2', .5); };
  const craters = (x, y, R, n) => { P.step('Craters', 'Circles and ovals of different sizes.'); const got = []; for (let k = 0; k < 300 && got.length < n; k++) { const a = r() * 360, q = Math.sqrt(r()) * R * .78, z = 5 + r() * R * .14, p = polar(x, y, a, q); if (Math.hypot(p[0] - x, p[1] - y) + z < R - 6 && got.every(g => Math.hypot(g[0] - p[0], g[1] - p[1]) > g[2] + z + 4)) { got.push([...p, z]); P.shape(circ(...p, z, z * (.75 + r() * .25)), m2, .7); } } };
  const free = (x, y) => Math.hypot(x - X, y - Y) > 135;
  let name;
  if (kind === 'sleeping') { moon(.34); sideFace(); name = 'sleeping crescent moon'; }
  if (kind === 'full') { P.step('A big circle for the full moon', 'Press lightly and go round once or twice.').shape(circ(X, Y, 100), m1); if (i % 16 <= 7) craters(X, Y, 100, 6 + i % 9); if (i % 16 > 7) face(P, r, X, Y, 1.2, pick(EYES, i >> 3), pick(MOUTHS, i >> 4), true); name = i % 16 > 7 ? 'smiling full moon' : 'full moon with craters'; }
  if (kind === 'crescent') { const fat = pick([.18, .28, .4], i >> 3), tilt = pick([-30, -12, 18, 34], i >> 5); moon(fat, 115, X, Y, tilt); P.step('A star by the moon', 'Five points, tucked into the curve.').shape(star(X + d * 62, Y - 30, 26), s1); P.step('Two more small stars', 'One above and one below.'); P.shape(star(X + d * 88, Y + 34, 13), s1); P.shape(star(X + d * 40, Y - 88, 10), s1); name = fat < .2 ? 'thin crescent moon with stars' : 'crescent moon with stars'; }
  if (kind === 'phases') { const cols = 2 + (i % 16 > 7), P8 = cols === 2 ? [[125, 135], [275, 135], [125, 250], [275, 250], [125, 365], [275, 365]] : [[100, 150], [200, 150], [300, 150], [100, 260], [200, 260], [300, 260]], R = cols === 2 ? 48 : 40; P.step('Six circles, all the same size', 'Two rows or two columns, evenly spaced.'); P8.forEach(([x, y]) => P.shape(circ(x, y, R), '#5a6188')); P.step('Light the moon a bit more each time', 'A curve inside each circle, from thin to full.'); P8.forEach(([x, y], k) => { const f = [.14, .5, .76, 1, -.5, -.14][k], e = f < 0 ? -1 : 1, g = Math.abs(f); if (g === 1) P.shape(circ(x, y, R), m1); else P.shape(close([...range(21).map(j => { const a = Math.PI * (j / 20 - .5); return [x + e * Math.cos(a) * R, y + Math.sin(a) * R]; }), ...range(21).map(j => { const a = Math.PI * (.5 - j / 20); return [x + e * Math.cos(a) * R * (1 - 2 * g), y + Math.sin(a) * R]; })]), m1); }); name = cols === 2 ? 'moon phases in pairs' : 'moon phases in rows'; }
  if (kind === 'nightcap') { moon(.36); sideFace(); const tx = X - d * 6; P.step('A nightcap on the top tip', 'A long soft triangle that flops over.').shape(M(close(smooth([[-44, 4], [-30, -34], [8, -46], [48, -22], [62, 20], [45, 6], [22, -14], [6, -8], [8, 12]]).concat([[-18, 6], [-44, 4]])).map(([u, v]) => [u * d, v]), tx - d * 18, Y - 100, 1, 0), ac); P.step('A bobble and a band', 'A round bobble at the end of the cap.').shape(circ(tx + d * 45, Y - 79, 12), '#ffffff'); P.shape(M(rect(-30, -4, 30, 8), tx - d * 36, Y - 96, 1, -d * 4), '#ffffff'); name = 'moon in a nightcap'; }
  if (kind === 'hanging') { moon(.3, 90, X, Y + 8); P.step('Strings from the top', 'Straight down, different lengths.'); const S = [[X - 118, 175 + r() * 80], [X + 118, 190 + r() * 90], [X + d * 45, 190 + r() * 60]]; P.line([[X - d * 20, 48 + (sky ? 0 : 12)], [X - d * 20, Y - 80]], .8); S.forEach(([x, y]) => P.line([[x, sky ? 48 : 60], [x, y]], .8)); P.step('A star on every string', 'Hang each one from its point.'); S.forEach(([x, y]) => P.shape(star(x, y + 17, 17), s1)); name = 'hanging moon and stars'; }
  if (kind === 'cloud') { moon(.38, 100, X, Y - 22); if (i % 3) sideFace(X, Y - 22, 100); P.step('A cloud for the moon to rest on', 'Rows of bumps, flat underneath.').shape(cloud(X + d * 12, Y + 110, 2.6), '#dfe8f8'); P.step('A smaller cloud', 'Off to one side.').shape(cloud(X - d * 90, Y + 140, 1.3), '#c9d6ee'); name = 'moon resting on a cloud'; }
  if (kind === 'swing') { moon(.3, 110); const bx = X - d * 24, by = Y + 74; const who = pick(['cat', 'owl'], i >> 3); P.step(who === 'cat' ? 'A cat sitting in the moon' : 'An owl sitting in the moon', 'A round body, then the head on top.'); P.shape(circ(bx, by - 8, 27, 30), who === 'cat' ? '#3b3b4f' : '#9a6b45'); P.shape(circ(bx, by - 46, 22, 19), who === 'cat' ? '#3b3b4f' : '#9a6b45'); P.step('Ears and face', 'Two triangles, two eyes and a tiny nose.'); [-1, 1].forEach(e => P.shape(close([[bx + e * 20, by - 52], [bx + e * 17, by - 74], [bx + e * 4, by - 63]]), who === 'cat' ? '#3b3b4f' : '#9a6b45')); [-1, 1].forEach(e => { P.shape(circ(bx + e * 8, by - 48, who === 'owl' ? 8 : 4.5), '#fff2a8', .6); P.dot(bx + e * 8, by - 48, 3); }); P.shape(close([[bx - 4, by - 39], [bx + 4, by - 39], [bx, by - 32]]), '#f2a14a', .6); name = `moon with a sitting ${who}`; }
  if (kind !== 'phases' && kind !== 'hanging' && (sky || i % 8 === 6)) stars(P, r, 5 + i % 5, free, sky ? '#ffe9a0' : s1);
  return name;
}
/* 4. sun and moon together */
function together(P, r, c, i) {
  const [, s1, s2, m1, m2, sk, night, , , , ac] = c, kind = pick(['split', 'hug', 'yin', 'corners', 'daynight', 'orbit'], i), ray = pick(R10, i >> 1), n = pick([12, 16, 14, 10], i >> 3);
  const half = (R, d) => close(range(61).map(k => polar(200, 250, d > 0 ? k * 3 : 180 + k * 3, R)));
  if (kind === 'split') { P.step('One big circle', 'This face is half sun and half moon.').shape(circ(200, 250, 90), s1); rays(P, ray, 200, 250, 90, n, s1, s2); P.step('Split it down the middle', 'A curving line from top to bottom.').shape(close([...range(61).map(k => polar(200, 250, k * 3, 90)), ...smooth([[200, 340], [218, 295], [186, 250], [218, 205], [200, 160]])]), night); P.step('The eyes', 'One on each side, both closed.'); P.line(arc(166, 232, 13, 9), 1.2); P.shape(circ(238, 232, 13, 9), m1); P.line(arc(238, 232, 13, 9), 1.2); P.step('Nose and mouth', 'They cross the middle line.'); P.line(smooth([[196, 235], [190, 260], [202, 266]]), 1.1); P.shape(close(smooth([[176, 290], [200, 284], [226, 290]]).concat(smooth([[226, 290], [200, 308], [176, 290]]))), ac); P.step('Stars on the night side', 'Small ones near the edge.'); [[262, 205, 9], [256, 285, 7], [232, 182, 6]].forEach(([x, y, q]) => P.shape(star(x, y, q), m1, .6)); return `half sun half moon with ${RAYS[ray][0]}`; }
  if (kind === 'hug') { const d = i % 4 > 1 ? -1 : 1; P.step('A circle for the sun', 'Leave room around it.').shape(circ(200 + d * 12, 250, 68), s1); rays(P, ray, 200 + d * 12, 250, 68, n, s1, s2); face(P, r, 200 + d * 22, 250, .85, pick(EYES, i), pick(MOUTHS, i >> 2), true); P.step('A crescent moon wrapped round the sun', 'A big curve that covers one side of the rays.').shape(cres(200 - d * 36, 250, 130, .2, d), m1); P.step('The moon sleeps', 'A closed eye and a small smile.'); P.line(arc(200 - d * 105, 232, 9, 7), 1.1); P.line(arc(200 - d * 98, 275, 9, 7), 1.1); return `crescent moon hugging a sun with ${RAYS[ray][0]}`; }
  if (kind === 'yin') { const tilt = pick([0, 45, 90, -45], i >> 2); P.step('A large circle', 'This holds day and night.').shape(circ(200, 250, 135), s1); P.step('An S shape through the middle', 'Two half circles, joined.').shape(M(close([...range(61).map(k => polar(0, 0, k * 3, 135)), ...range(31).map(k => polar(0, 67.5, 180 + k * 6, 67.5)), ...range(31).map(k => polar(0, -67.5, 180 - k * 6, 67.5))]), 200, 250, 1, tilt), night); const a = M([[0, -67]], 200, 250, 1, tilt)[0], b = M([[0, 67]], 200, 250, 1, tilt)[0]; P.step('A little sun on the night side', 'A circle with short rays.').shape(star(...a, 34, 10, .62), s1); P.shape(circ(...a, 17), s2); P.step('A little moon on the day side', 'A small crescent.').shape(cres(...b, 30, .3, 1, tilt), night); P.step('Tiny stars and dots', 'Scatter a few on each half.'); for (let k = 0; k < 7; k++) { const q = M([[35 + r() * 75, -40 + r() * 90]], 200, 250, 1, tilt)[0]; P.shape(star(...q, 6 + r() * 5, 4, .3), m1, .6); const t = M([[-35 - r() * 75, -50 + r() * 90]], 200, 250, 1, tilt)[0]; P.dot(...t, 3); } return 'day and night circle'; }
  if (kind === 'corners') { const d = i % 4 > 1 ? -1 : 1; frame(P, sk); P.step('A slanting line across', 'From one corner to the other.').shape(d > 0 ? [[380, 48], [380, 452], [20, 452], [380, 48]] : [[20, 48], [380, 452], [20, 452], [20, 48]], night); const sx = 200 - d * 95, mx = 200 + d * 95; P.step('The sun in the day corner', 'A circle first.').shape(circ(sx, 140, 40), s1); rays(P, ray, sx, 140, 40, Math.min(n, 12), s1, s2); if (i % 3) face(P, r, sx, 140, .55, pick(EYES, i), pick(MOUTHS, i), false); P.step('The moon in the night corner', 'A crescent facing the sun.').shape(cres(mx, 355, 55, .3, -d), m1); stars(P, r, 4 + i % 4, (x, y) => (d > 0 ? x - 20 > (452 - y) * .9 + 25 : 380 - x > (452 - y) * .9 + 25) && Math.hypot(x - mx, y - 355) > 75); return `sun and moon corners with ${RAYS[ray][0]}`; }
  if (kind === 'daynight') { frame(P, sk); P.step('Cut the picture in two', 'A straight line down the middle.').shape(rect(200, 48, 380, 452), night); const y = 160 + (i % 3) * 25; P.step('The sun on the left', 'A circle with rays.').shape(circ(110, y, 38), s1); rays(P, ray, 110, y, 38, 10, s1, s2); P.step('The moon on the right', 'A crescent at the same height.').shape(cres(290, y, 55, .32, i % 4 > 1 ? -1 : 1), m1); P.step('A hill right across', 'One rolling line.').shape(hill(345, 18 + i % 20, i * 23), c[7]); P.step('A nearer hill', 'Lower down the page.').shape(hill(400, 14, i * 51 + 90), c[8]); stars(P, r, 4, (x, yy) => x > 220 && yy < 320 && Math.hypot(x - 290, yy - y) > 72); P.step('A cloud on the day side', 'Three bumps.').shape(cloud(112, y + 100, 1.3), '#ffffff'); return 'day and night hills'; }
  P.step('A sun in the middle', 'A circle.').shape(circ(200, 250, 52), s1); rays(P, ray, 200, 250, 52, 12, s1, s2); if (i % 12 > 5) face(P, r, 200, 250, .7, pick(EYES, i), pick(MOUTHS, i >> 2), false);
  P.step('A circle for the moon to travel on', 'Draw it large and light.').line(circ(200, 250, 140), .5); const k = 3 + (i >> 3) % 4; P.step(`${k} moons going round`, 'Each one turned a little further.'); range(k).forEach(j => { const a = j * 360 / k + (i % 8) * 9, q = polar(200, 250, a, 140); P.shape(circ(...q, 24), night); P.shape(cres(...q, 19, pick([.16, .28, .42, .3], j), j % 2 ? -1 : 1), m1, .7); }); stars(P, r, 6, (x, y) => Math.hypot(x - 200, y - 250) > 180, s2); return `sun with ${k} circling moons`;
}
/* scenery used by the last two groups */
const SCENE = {
  sea: ['over the sea', (P, c, r, i, hz) => { P.step('The sea', 'A level line for the far edge of the water.').shape(rect(20, hz, 380, 452), c[9]); }],
  hills: ['over rolling hills', (P, c, r, i, hz) => { P.step('The far hill', 'One long soft curve.').shape(hill(hz + 12, 22, i * 37), c[7]); P.step('The near hill', 'It crosses in front of the far one.').shape(hill(hz + 70, 24, i * 37 + 95, 230), c[8]); }],
  mountains: ['behind mountains', (P, c, r, i, hz) => { const a = 75 + r() * 60, h = 90 + r() * 45; P.step('Two mountain peaks', 'Straight sloping lines.'); P.shape(close([[20, hz + 40], [a + 40, hz - h * .6], [255, hz + 80], [255, 452], [20, 452]]), c[8]); P.shape(close([[140, hz + 90], [265 + r() * 30, hz - h * .8], [380, hz + 20], [380, 452], [140, 452]]), c[7]); P.step('Snow on the tops', 'A zigzag edge under each peak.'); P.line([[a + 14, hz - h * .6 + 29], [a + 30, hz - h * .6 + 22], [a + 41, hz - h * .6 + 34], [a + 54, hz - h * .6 + 20], [a + 68, hz - h * .6 + 28]], .9); P.step('Ground in front', 'A gentle line across the bottom.').shape(hill(hz + 98, 10, i * 19), c[8]); }],
  desert: ['over the desert', (P, c, r, i, hz) => { P.step('Sand dunes', 'Long, lazy curves.').shape(hill(hz + 14, 20, i * 41, 260), '#e8b566'); P.step('A nearer dune', 'Lower and wider.').shape(hill(hz + 80, 24, i * 41 + 120, 300), '#d3954a'); const x = 90 + r() * 220, g = '#3f7f57'; P.step('A cactus', 'A tall rounded shape with two arms.'); P.shape(close(smooth([[x - 11, hz + 100], [x - 11, hz + 20], [x, hz + 4], [x + 11, hz + 20], [x + 11, hz + 100]])), g); P.shape(close(smooth([[x - 10, hz + 62], [x - 36, hz + 58], [x - 38, hz + 26], [x - 30, hz + 18], [x - 23, hz + 28], [x - 22, hz + 46], [x - 10, hz + 46]])), g); P.shape(close(smooth([[x + 10, hz + 52], [x + 34, hz + 47], [x + 35, hz + 14], [x + 27, hz + 7], [x + 20, hz + 16], [x + 20, hz + 36], [x + 10, hz + 36]])), g); }],
  forest: ['over the pine trees', (P, c, r, i, hz) => { P.step('The ground', 'A low curve.').shape(hill(hz + 62, 12, i * 29), c[7]); P.step('A row of pine trees', 'Zigzag down each side from the tip.'); range(7).forEach(k => { const x = 50 + k * 48 + r() * 12, y = hz + 72 + r() * 30, h = 55 + r() * 55; P.shape(close([[x, y - h], [x + 13, y - h * .62], [x + 6, y - h * .62], [x + 20, y - h * .28], [x + 10, y - h * .28], [x + 26, y], [x - 26, y], [x - 10, y - h * .28], [x - 20, y - h * .28], [x - 6, y - h * .62], [x - 13, y - h * .62]]), c[8]); }); }],
  town: ['over the rooftops', (P, c, r, i, hz) => { P.step('Houses in a row', 'Boxes of different heights, side by side.'); const H = []; let x = 20; while (x < 379) { const w = Math.min(380 - x, 52 + r() * 30), y = hz + 20 + r() * 50; const ww = 380 - x - w < 40 ? 380 - x : w; H.push([x, ww, y]); x += ww; } H.forEach(([x, w, y]) => P.shape(rect(x, y, Math.min(380, x + w), 452), '#7d6a8c')); P.step('Roofs', 'A triangle on each house.'); H.forEach(([x, w, y]) => P.shape(close([[x, y], [x + w / 2, y - 30], [Math.min(380, x + w), y]]), '#5a3f5c')); P.step('Windows', 'Little squares, some with light in.'); H.forEach(([x, w, y]) => { if (w > 30) P.shape(rect(x + w / 2 - 9, y + 16, x + w / 2 + 9, y + 36), '#ffd96b', .7); }); }],
  lake: ['by a lake', (P, c, r, i, hz) => { P.step('Hills on the far side', 'A wavy line.').shape(hill(hz + 2, 26, i * 33, 160), c[8]); P.step('The lake', 'A level line under the hills.').shape(rect(20, hz + 28, 380, 452), c[9]); P.step('The bank in front', 'A curve across the corner.').shape(hill(432, 16, i * 63), c[7]); P.step('Reeds', 'Tall strokes with a brown tip.'); [45, 62, 78, 330, 348].forEach(x => { const y = 372 + r() * 22; P.line(smooth([[x, 446], [x - 3, (y + 446) / 2], [x + 2, y]]), 1.2); P.shape(circ(x + 2, y, 4, 11), '#8a5a35', .7); }); }]
};
const SKEYS = Object.keys(SCENE);
const ripples = (P, r, x, y0) => { P.step('Shimmer on the water', 'Short level dashes, wider as they come nearer.'); range(7).forEach(k => { const y = y0 + 14 + k * 17, w = 12 + k * 6 + r() * 14, o = r() * 24 - 12; if (y < 440) P.line([[x - w + o, y], [x + w * .2 + o, y]], 1.2); if (y < 440 && k % 2) P.line([[x + w * .55 + o, y + 6], [x + w * 1.1 + o, y + 6]], 1.2); }); };
const birds = (P, r) => { P.step('Birds far away', 'Two tiny curves each.'); range(2 + Math.floor(r() * 4)).forEach(k => { const x = 60 + k * 36 + r() * 20, y = 82 + r() * 55 + (k % 2) * 16; P.line(smooth([[x - 12, y + 1], [x - 6, y - 5], [x, y + 2]]), 1); P.line(smooth([[x, y + 2], [x + 6, y - 5], [x + 12, y + 1]]), 1); }); };
/* 5. sunsets and sunrises */
function sunset(P, r, c, i) {
  const [, s1, s2, , , sk] = c, key = pick(SKEYS, i), rise = Math.floor(i / 7) % 2, style = Math.floor(i / 14) % 5, hz = 285 + Math.floor(r() * 30), x = 130 + Math.floor(r() * 140);
  const R = 50 + r() * 26, y = style === 2 ? hz - R - 45 : hz - R * (rise ? .35 : .15);
  frame(P, sk);
  P.step('The sun', rise ? 'A circle just coming up.' : 'A circle sinking low.').shape(circ(x, y, R), s1);
  if (style === 0) rays(P, 'straight', x, y, R, 14, s1, s2);
  if (style === 1) { P.step('Rings of light', 'Bigger circles around the sun.'); [R + 18, R + 38].forEach(q => P.line(circ(x, y, q).filter(([u, v]) => u > 24 && u < 376 && v > 52), .7)); }
  if (style === 2) { rays(P, pick(['triangle', 'wavy', 'petal', 'drop'], i >> 2), x, y, R * .8, 12, s1, s2); }
  if (style === 3) { P.step('Stripes across the sun', 'Level lines, closer together lower down.'); [-.2, .12, .4, .64, .84].forEach(f => { const h = Math.sqrt(1 - f * f) * R; P.line([[x - h, y + f * R], [x + h, y + f * R]], 1); }); }
  if (style === 4) face(P, r, x, y - R * .25, R / 95, pick(EYES, i), pick(MOUTHS, i >> 2), true);
  if (i % 3 === 0) { P.step('Clouds', 'Fluffy tops and flat bottoms.'); P.shape(cloud(70 + r() * 30, 120 + r() * 40, 1.1), '#ffffff'); P.shape(cloud(310 - r() * 30, 100 + r() * 50, .8), '#ffffff'); }
  SCENE[key][1](P, c, r, i, hz);
  if (key === 'sea') ripples(P, r, x, hz);
  if (i % 3 === 1) birds(P, r);
  if (key === 'sea' && i % 2) { const bx = x < 200 ? 300 : 90; P.step('A little sailing boat', 'A shallow bowl, a mast and two sails.'); P.shape(close([[bx - 36, hz + 46], [bx + 36, hz + 46], [bx + 22, hz + 64], [bx - 22, hz + 64]]), '#a8503c'); P.line([[bx, hz + 46], [bx, hz - 14]], 1.2); P.shape(close([[bx + 3, hz - 12], [bx + 34, hz + 38], [bx + 3, hz + 38]]), '#ffffff'); P.shape(close([[bx - 3, hz - 2], [bx - 26, hz + 38], [bx - 3, hz + 38]]), '#ffffff'); }
  return `${rise ? 'sunrise' : 'sunset'} ${SCENE[key][0]}`;
}
/* 6. moonlit nights */
function night(P, r, c, i) {
  const [, s1, , m1, m2, , nt] = c, key = pick(SKEYS, i + 2), shape = pick(['full', 'crescent', 'big', 'face'], Math.floor(i / 7)), hz = 288 + Math.floor(r() * 28), x = 105 + Math.floor(r() * 190), y = 140 + Math.floor(r() * 45), d = x < 200 ? 1 : -1;
  const dim = c.map((v, k) => k > 6 && k < 10 ? '#' + [1, 3, 5].map((j, q) => Math.round(parseInt(v.slice(j, j + 2), 16) * .62 + [18, 20, 50][q]).toString(16).padStart(2, '0')).join('') : v);
  frame(P, nt);
  if (shape === 'full') { P.step('The full moon', 'A round circle high in the sky.').shape(circ(x, y, 46), m1); P.step('Marks on the moon', 'A few ovals.'); P.shape(circ(x - 14, y - 12, 12, 10), m2, .7); P.shape(circ(x + 17, y + 6, 8), m2, .7); P.shape(circ(x - 6, y + 22, 6, 5), m2, .7); }
  if (shape === 'crescent') P.step('A crescent moon', 'Two curves that meet in points.').shape(cres(x, y, 56, .26, d, -18 * d), m1);
  if (shape === 'big') { const by = hz - 40; P.step('A giant moon on the horizon', 'So big that it sits behind the land.').shape(circ(200, by, 105), m1); P.step('Faint craters', 'Just a few.'); [[165, by - 55, 17], [236, by - 30, 11], [200, by - 75, 7]].forEach(([u, v, q]) => P.shape(circ(u, v, q), m2, .7)); }
  if (shape === 'face') { P.step('The moon', 'A circle.').shape(circ(x, y, 52), m1); face(P, r, x, y, .65, pick(['sleepy', 'happy', 'open', 'wink'], i), pick(MOUTHS, i >> 2), true); }
  stars(P, r, 6 + i % 6, (u, v) => v < hz - 55 && Math.hypot(u - (shape === 'big' ? 200 : x), v - (shape === 'big' ? hz - 40 : y)) > (shape === 'big' ? 125 : 78));
  if (i % 4 === 1 && shape !== 'big') { P.step('A thin cloud across the moon', 'A long soft shape.').shape(cloud(x + d * 34, y + 44, 1.25), '#8f9ac4'); }
  SCENE[key][1](P, dim, r, i, hz);
  if (key === 'sea' || key === 'lake') ripples(P, r, shape === 'big' ? 200 : x, key === 'lake' ? hz + 28 : hz);
  return `${shape === 'big' ? 'giant moon' : shape === 'crescent' ? 'crescent moon' : shape === 'face' ? 'sleepy-eyed moon' : 'full moon'} ${SCENE[key][0].replace('behind mountains', 'behind the mountains')}`;
}
const FAM = [
  ['Suns with faces', 80, sunFace, 'Draw the circle and rays first, and the face last.'],
  ['Sun rays and patterns', 80, sunRays, 'Space the rays like the numbers on a clock.'],
  ['Moons', 90, moons, 'A crescent is two curves that meet in two points.'],
  ['Sun and moon together', 80, together, 'Draw the biggest shapes first.'],
  ['Sunsets and sunrises', 90, sunset, 'Work from the sky towards the front of the picture.'],
  ['Moonlit nights', 80, night, 'Leave the moon pale so that it glows against the sky.']
];
const make = (fn, seed, c, i) => { const P = Page(), name = fn(P, mkr(seed), c, i); return { P, name }; };
/* every picture and every name is different: a repeat moves on to another arrangement or colour */
const used = new Set(), seenPics = new Set();
FAM.forEach(([group, n, fn, tip]) => {
  for (let i = 0; i < n; i++) {
    let seed, j, k0 = (i + Math.floor(i / 10) * 3) % PAL.length, got, sig;
    for (let t = 0; t < 12; t++) { seed = group + i + (t ? '/' + t : ''); j = i + t * 97; got = make(fn, seed, PAL[k0], j); sig = got.P.finish().steps.map(q => q.lines.map(l => l.d).join()).join(); if (!seenPics.has(sig)) break; }
    seenPics.add(sig);
    let c = PAL[k0]; for (let k = 0; k < PAL.length && used.has(`${c[0]} ${got.name}`); k++) c = PAL[(k0 + k + 1) % PAL.length];
    let name = `${c[0]} ${got.name}`;
    for (const w of ['soft', 'bright', 'dreamy', 'quiet', 'little']) { if (!used.has(name)) break; name = `${c[0]} ${w} ${got.name}`; }
    used.add(name);
    const f = { id: 'sm-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, latin: '', group, tip }, sd = seed, jj = j;
    f.draw = S => { S.finish = () => make(fn, sd, c, jj).P.finish(); }; OUT.push(f);
  }
});
globalThis.SUN_MOON = OUT.slice();
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...OUT);
}
