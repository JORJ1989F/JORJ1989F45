/* made by build.js; change the original file instead */
PACK("buildings", () => {
const FLOWERS = [];
/* 500 buildings to draw. Uses the tools in sketch.js, in the same format as flowers.js and simple.js.
   Load after sketch.js and before app.js. Entries are added to the end of FLOWERS if it exists,
   and are always available on their own as BUILDINGS. */
{
const OUT = [], G = 420;                       /* G is ground level */
const rnd = seed => { let s = 11; for (const c of seed) s = (s * 33 + c.charCodeAt(0)) >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); };
const pick = (r, a) => a[Math.floor(r() * a.length)];
const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));

const WALL = { Red: '#d9685a', Blue: '#8fb8e8', Yellow: '#ffdc73', Green: '#a9cf94', White: '#fbf8f0', Pink: '#f6b3c4', Brown: '#c39468', Grey: '#c3c8cd', Orange: '#f5a65b', Purple: '#c2a9df', Cream: '#f6e3b4', Teal: '#86c7c0' };
const ROOF = ['#8c3b32', '#55606e', '#7a4e2d', '#3f6b57', '#b9542f', '#4a4a7a'];
const GLASS = '#cfe8fb', DOOR = ['#8a5a33', '#b23b3b', '#2f6690', '#3f6b57', '#5b3f78'], STONE = '#d8d2c4', LEAF = '#8dbb74', WOOD = '#a8794f', GOLD = '#f5c542';

/* ---------- basic strokes ---------- */
const P = (S, pts, fill, z, say, hint = '') => S.add([...pts, pts[0]], { fill, z, say, hint });
const R = (S, x, y, w, h, fill, z, say, hint = '') => P(S, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, z, say, hint);
const C = (S, x, y, rx, ry, fill, z, say, hint = '') => S.add(ell(x, y, rx, ry), { fill, z, say, hint });
const L = (S, pts, z, say, hint = '', w = 1) => S.ln(pts, { z, say, hint, w });
const dome = (x, y, rx, ry) => ell(x, y, rx, ry, 0, -90, 180);
const onion = (x, y, w, h) => spline([[x - w * .36, y], [x - w * .5, y - h * .34], [x - w * .24, y - h * .64], [x, y - h]]).concat(spline([[x, y - h], [x + w * .24, y - h * .64], [x + w * .5, y - h * .34], [x + w * .36, y]]));

/* ---------- parts ---------- */
function win(S, x, y, w, h, st, z, say, hint) {
  const cx = x + w / 2;
  if (st === 'round') { const q = Math.min(w, h) / 2; C(S, cx, y + h / 2, q, q, GLASS, z, say, hint || 'A small circle.'); L(S, [[cx - q, y + h / 2], [cx + q, y + h / 2]], z + .5, undefined, '', .7); L(S, [[cx, y + h / 2 - q], [cx, y + h / 2 + q]], z + .5, undefined, '', .7); return; }
  if (st === 'arch') P(S, [[x, y + h], ...dome(cx, y + w / 2, w / 2, w / 2), [x + w, y + h]], GLASS, z, say, hint || 'Up, over in a half circle, and down.');
  else if (st === 'point') P(S, [[x, y + h], ...spline([[x, y + h * .36], [x + w * .14, y + h * .12], [cx, y]]), ...spline([[cx, y], [x + w * .86, y + h * .12], [x + w, y + h * .36]]), [x + w, y + h]], '#f3d58a', z, say, hint || 'Two curves that meet at a point.');
  else R(S, x, y, w, h, GLASS, z, say, hint || 'A small box.');
  if (st === 'cross' || st === 'arch') { L(S, [[cx, y + (st === 'arch' ? 0 : 0)], [cx, y + h]], z + .5, undefined, '', .7); L(S, [[x, y + h * .55], [x + w, y + h * .55]], z + .5, undefined, '', .7); }
  if (st === 'tall' || st === 'point') L(S, [[cx, y], [cx, y + h]], z + .5, undefined, '', .7);
  if (st === 'bars') L(S, [[x, y + h / 2], [x + w, y + h / 2]], z + .5, undefined, '', .7);
  if (st === 'shutter') { L(S, [[cx, y], [cx, y + h]], z + .5, undefined, '', .7); R(S, x - w * .34, y, w * .34, h, '#7fae8a', z + .2); R(S, x + w, y, w * .34, h, '#7fae8a', z + .2); }
}
/* rows of windows, one step per row; skip(x0,x1,y1) leaves room for a door */
function grid(S, x, y, w, h, cols, rows, st, o = {}) {
  const cw = w / cols, ch = h / rows, ww = cw * (o.fw ?? .58), wh = ch * (o.fh ?? .6), z = o.z ?? 40;
  range(rows).forEach(j => {
    let first = true;
    range(cols).forEach(i => {
      const wx = x + i * cw + (cw - ww) / 2, wy = y + j * ch + (ch - wh) / 2;
      if (o.skip && o.skip(wx, wx + ww, wy + wh)) return;
      win(S, wx, wy, ww, wh, st, z, first ? (rows > 1 ? `${o.name || 'Windows'}: row ${j + 1} of ${rows}` : o.name || 'Windows') : undefined, first ? (o.hint || 'Keep them level and the same size.') : undefined); first = false;
    });
  });
}
const clearOf = (dx, dw, top) => (a, b, bot) => b > dx - dw / 2 - 5 && a < dx + dw / 2 + 5 && bot > top - 5;
function door(S, x, w, h, st, z = 45, base = G, col = DOOR[0]) {
  const l = x - w / 2, t = base - h;
  if (st === 'arch') P(S, [[l, base + 2], ...dome(x, t + w / 2, w / 2, w / 2), [l + w, base + 2]], col, z, 'Door', 'Straight sides and a round top.');
  else if (st === 'point') P(S, [[l, base + 2], ...spline([[l, t + h * .3], [x - w * .3, t + h * .08], [x, t]]), ...spline([[x, t], [x + w * .3, t + h * .08], [l + w, t + h * .3]]), [l + w, base + 2]], col, z, 'Door', 'Straight sides and a pointed top.');
  else R(S, l, t, w, h + 2, col, z, 'Door', 'A tall box standing on the ground.');
  if (st === 'double' || st === 'point') { L(S, [[x, t + 1], [x, base]], z + .5, 'Door details', 'Split it down the middle.'); S.dots([[x - 4, base - h * .42], [x + 4, base - h * .42]], { z: z + 1, w: 2 }); }
  else S.dots([[x + w * .27, base - h * .42]], { z: z + 1, say: 'Door knob', w: 2.4 });
}
const ground = (S, a = 40, b = 360) => L(S, range(17).map(i => [a + (b - a) * i / 16, G + Math.sin(i * 1.7) * 1.2]), -900, 'Ground line', 'Last of all. Stop where it meets the building and start again on the other side.');
function chimney(S, x, top, bottom, z = 25, smoke) {
  R(S, x, top, 20, bottom - top, '#b9664f', z, 'Chimney', 'A thin box poking out of the roof.');
  R(S, x - 3, top - 7, 26, 7, '#b9664f', z + 1);
  if (smoke) [[8, -20, 8], [18, -36, 11], [33, -55, 14]].forEach(([dx, dy, q], i) => S.add(scallop(x + dx, top + dy, q, 6, q * .3), { z: 70, fill: '#eef1f4', say: i ? undefined : 'Smoke', hint: 'Three puffs, each a bit bigger.' }));
}
function tree(S, x, kind, s = 1, z = 80) {
  R(S, x - 5 * s, G - 34 * s, 10 * s, 34 * s + 2, WOOD, z - 1, 'Tree trunk', 'Two short upright lines.');
  if (kind === 'pine') P(S, [[x, G - 120 * s], [x + 20 * s, G - 86 * s], [x + 11 * s, G - 86 * s], [x + 27 * s, G - 58 * s], [x + 17 * s, G - 58 * s], [x + 32 * s, G - 28 * s], [x - 32 * s, G - 28 * s], [x - 17 * s, G - 58 * s], [x - 27 * s, G - 58 * s], [x - 11 * s, G - 86 * s], [x - 20 * s, G - 86 * s]], '#5f9467', z, 'Pine tree', 'Zigzag down one side, then the other.');
  else S.add(scallop(x, G - 62 * s, 27 * s, 8, 8 * s), { z, fill: LEAF, say: 'Tree top', hint: 'A fluffy cloud shape.' });
}
function bush(S, x, say = 'Bushes') { P(S, [[x - 28, G + 2], ...spline([[x - 28, G - 6], [x - 20, G - 22], [x - 8, G - 17], [x, G - 29], [x + 10, G - 17], [x + 22, G - 21], [x + 28, G - 6]]), [x + 28, G + 2]], LEAF, 82, say, 'Little bumps along the ground.'); }
function fence(S, a, b) { L(S, [[a, G - 17], [b, G - 17]], 83, 'Fence rail', 'One level line.'); for (let x = a, i = 0; x < b - 6; x += 15, i++) P(S, [[x, G + 2], [x, G - 24], [x + 4, G - 30], [x + 8, G - 24], [x + 8, G + 2]], '#fffaf0', 84, i ? undefined : 'Fence posts', 'Pointed sticks, evenly spaced.'); }
function flowers(S, a, b) { for (let x = a, i = 0; x <= b; x += 24, i++) { L(S, [[x, G], [x + 1, G - 15]], 85, i ? undefined : 'Flower stems', 'Short upright lines.'); S.add(flo(x + 1, G - 20, 9, 5, { d: .5 }), { z: 86, fill: ['#f590b0', '#ffd23f', '#c9a4f0'][i % 3], say: i ? undefined : 'Little flowers', hint: 'Five tiny bumps each.' }); } }
const sun = (S, x = 52, y = 70) => { C(S, x, y, 20, 20, '#ffd23f', -800, 'Sun', 'A circle up in the corner.'); range(8).forEach(i => L(S, [polar(x, y, i * 45, 26), polar(x, y, i * 45, 37)], -800, i ? undefined : 'Sun rays', 'Short lines all round.')); };
const cloud = (S, x = 320, y = 70) => S.add(loop([[x - 40, y + 10], [x - 25, y - 8], [x - 4, y - 18], [x + 20, y - 8], [x + 40, y + 8], [x + 12, y + 16], [x - 18, y + 16]]), { z: -800, fill: '#f2f8ff', say: 'Cloud', hint: 'A soft, lumpy shape.' });
const birds = (S, x = 70, y = 80) => [[0, 0], [34, -16], [58, 8]].forEach(([dx, dy], i) => L(S, spline([[x + dx - 10, y + dy], [x + dx - 4, y + dy - 6], [x + dx, y + dy], [x + dx + 4, y + dy - 6], [x + dx + 10, y + dy]], 6), -800, i ? undefined : 'Birds', 'Each bird is two little arches.'));
const path = (S, x, w) => { L(S, spline([[x - w / 2, G + 2], [x - w / 2 - 16, G + 24], [x - w / 2 - 8, G + 52]]), 90, 'Path', 'Two wavy lines from the door.'); L(S, spline([[x + w / 2, G + 2], [x + w / 2 + 2, G + 24], [x + w / 2 + 26, G + 52]]), 90); };
function flag(S, x, y, h = 36, col = '#e5301c') { L(S, [[x, y], [x, y - h]], -5, 'Flag pole', 'A thin upright line.'); P(S, [[x, y - h], [x + 26, y - h + 8], [x, y - h + 16]], col, -4, 'Flag', 'A little triangle.'); }

/* an extra that sits around a building spanning a..b */
const EXTRAS = {
  'a round tree': (S, a, b) => tree(S, a - 34, 'round'), 'a pine tree': (S, a, b) => tree(S, b + 36, 'pine'),
  'two trees': (S, a, b) => { tree(S, a - 34, 'round', .85); tree(S, b + 36, 'round', 1.05); }, 'two pines': (S, a, b) => { tree(S, a - 34, 'pine', 1.1); tree(S, b + 36, 'pine', .85); },
  'a fence': (S, a, b) => { fence(S, a - 55, a + 6); fence(S, b - 6, b + 55); }, 'bushes': (S, a, b) => { bush(S, a); bush(S, b, undefined); },
  'flowers': (S, a, b) => { flowers(S, a - 44, a + 8); flowers(S, b - 8, b + 44); },
  'a sunny sky': S => sun(S), 'a cloud': S => cloud(S), 'birds': S => birds(S)
};
const PATHS = { ...EXTRAS, 'a path': null };

const add = (group, name, tip, draw) => OUT.push({ id: 'bld-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, latin: '', group, tip, draw });
const groundLast = S => { const i = S.steps.findIndex(s => s.say === 'Ground line'); if (i >= 0) S.steps.push(...S.steps.splice(i, 1)); };
const used = new Set(), shapes = new Set();
/* make `count` different versions of one kind of building */
function family(group, base, count, tip, make, o = {}) {
  const r = rnd(group + base), extras = o.extras || Object.keys(EXTRAS);
  let made = 0, tries = 0;
  while (made < count) {
    if (++tries > 4000) throw new Error('ran out of versions: ' + base);
    const col = pick(r, o.cols || Object.keys(WALL)), ex = extras[made % extras.length];
    const p = { wall: WALL[col], roof: pick(r, ROOF), door: pick(r, DOOR), v: made };
    for (const [k, q] of Object.entries(o.p || {})) p[k] = Array.isArray(q) ? pick(r, q) : q(r);
    const name = `${col} ${base} with ${ex}`, sig = base + JSON.stringify(Object.keys(o.p || {}).map(k => p[k])) + ex;
    if (used.has(name) || shapes.has(sig)) continue;
    used.add(name); shapes.add(sig); made++;
    add(group, name, tip, S => { const [a, b, dx] = make(S, p); if (ex === 'a path') path(S, dx ?? (a + b) / 2, 30); else EXTRAS[ex](S, a, b); groundLast(S); });
  }
}
const WS = ['plain', 'cross', 'arch', 'round', 'tall', 'bars', 'shutter'], WS2 = ['plain', 'cross', 'arch', 'tall', 'bars'], DS = ['plain', 'arch', 'double'];
const houseExtras = [...Object.keys(PATHS)];
const HO = (p) => ({ extras: houseExtras, p });

/* ================= Houses: 150 ================= */
const H = 'Houses';
family(H, 'front-gable house', 18, 'Draw the box first, then sit a big triangle on top.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'House walls', 'One big box.');
  P(S, [[a - 16, t + 3], [200, t - p.rh], [b + 16, t + 3]], p.roof, 30, 'Roof', 'A wide triangle that sticks out a little.');
  if (p.ch) chimney(S, b - 48, t - p.rh + 8, t, 25, p.smoke);
  win(S, 186, t - p.rh * .5, 28, 28, p.attic, 40, 'Attic window');
  door(S, 200, 36, 66, p.ds, 45, G, p.door);
  grid(S, a + 6, t + 10, p.w - 12, p.h - 24, 3, 1, p.ws, { skip: clearOf(200, 36, G - 66) });
  return [a, b, 200];
}, HO({ w: [160, 180, 200], h: [100, 120, 140], rh: [70, 90, 110], ch: [0, 1], smoke: [0, 1], attic: ['round', 'plain', 'cross', 'arch'], ws: WS, ds: DS }));
family(H, 'long-roofed house', 18, 'The roof is a box with slanted ends.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h, dx = a + p.w * p.dp;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'House walls', 'A wide box.');
  P(S, [[a - 16, t + 3], [a + p.sl, t - p.rh], [b - p.sl, t - p.rh], [b + 16, t + 3]], p.roof, 30, 'Roof', 'Slant up, straight across, slant down.');
  if (p.ch) chimney(S, a + p.sl + 16, t - p.rh - 26, t - p.rh + 10, 25, p.smoke);
  if (p.dorm) range(p.dorm).forEach(i => { const x = a + p.w * (i + 1) / (p.dorm + 1); P(S, [[x - 20, t - p.rh * .2], [x - 20, t - p.rh * .6], [x, t - p.rh * .88], [x + 20, t - p.rh * .6], [x + 20, t - p.rh * .2]], p.wall, 33, i ? undefined : 'Roof windows', 'A tiny house shape on the roof.'); win(S, x - 9, t - p.rh * .58, 18, p.rh * .32, 'cross', 40); });
  door(S, dx, 34, 62, p.ds, 45, G, p.door);
  grid(S, a + 6, t + 6, p.w - 12, p.h - 14, p.n, p.fl, p.ws, { skip: clearOf(dx, 34, G - 62) });
  return [a, b, dx];
}, HO({ w: [220, 240, 260], h: [100, 120, 140], rh: [60, 75, 90], sl: [14, 30, 46], dp: [.5, .2, .8], n: [3, 4, 5], fl: [1, 2], dorm: [0, 1, 2], ch: [0, 1], smoke: [0, 1], ws: WS2, ds: DS }));
family(H, 'two-storey house', 16, 'Line the upstairs windows up with the downstairs ones.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.fl * p.fh;
  ground(S); R(S, a, t, p.w, p.fl * p.fh, p.wall, 20, 'Walls', 'A tall box.');
  P(S, [[a - 14, t + 3], [200, t - p.rh], [b + 14, t + 3]], p.roof, 30, 'Roof', 'A triangle on top.');
  if (p.band) L(S, [[a, t + p.fh], [b, t + p.fh]], 35, 'Floor line', 'A line between the floors.');
  if (p.ch) chimney(S, a + 24, t - p.rh + 10, t, 25, p.smoke);
  door(S, 200, 34, 58, p.ds, 45, G, p.door);
  grid(S, a + 4, t + 6, p.w - 8, p.fl * p.fh - 10, p.n, p.fl, p.ws, { skip: clearOf(200, 34, G - 58) });
  if (p.hood) P(S, [[176, G - 62], [200, G - 80], [224, G - 62]], p.roof, 50, 'Little roof over the door', 'A small triangle.');
  return [a, b, 200];
}, HO({ w: [160, 180, 200], fl: [2, 2, 3], fh: [72, 80], rh: [50, 70, 90], n: [3, 4], band: [0, 1], ch: [0, 1], smoke: [0, 1], hood: [0, 1], ws: WS, ds: DS }));
family(H, 'barn-roof house', 12, 'This roof has two slopes on each side.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Walls', 'A wide box.');
  P(S, [[a - 14, t + 3], [a + 14, t - p.rh * .62], [200, t - p.rh], [b - 14, t - p.rh * .62], [b + 14, t + 3]], p.roof, 30, 'Roof', 'Steep first, then gentle, meeting in the middle.');
  if (p.ch) chimney(S, b - 52, t - p.rh - 8, t - p.rh * .5, 25, p.smoke);
  grid(S, a + 30, t - p.rh * .55, p.w - 60, p.rh * .48, p.up, 1, p.ws, { name: 'Upstairs windows', z: 40 });
  door(S, 200, 36, 64, p.ds, 45, G, p.door);
  grid(S, a + 6, t + 6, p.w - 12, p.h - 16, 3, 1, p.ws, { skip: clearOf(200, 36, G - 64), name: 'Downstairs windows' });
  return [a, b, 200];
}, HO({ w: [180, 200, 220], h: [90, 105, 120], rh: [80, 95, 110], up: [1, 2, 3], ch: [0, 1], smoke: [0, 1], ws: WS2, ds: DS }));
family(H, 'A-frame house', 12, 'The roof reaches all the way to the ground.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  ground(S);
  P(S, [[a, G], [200, t], [b, G]], p.wall, 20, 'A big triangle', 'Up to a point and down again.');
  L(S, [[a - 16, G + 2], [200, t - 18], [b + 16, G + 2]], 30, 'Roof edge', 'A second, bigger triangle.', 1.3);
  if (p.deck) R(S, a - 6, G - 10, p.w + 12, 12, WOOD, 35, 'Deck', 'A long thin box.');
  door(S, 200, 36, 62, p.ds, 45, G - (p.deck ? 10 : 0), p.door);
  const y = t + p.h * .36;
  if (p.style === 0) win(S, 180, y, 40, 40, 'round', 40, 'Round window');
  else if (p.style === 1) grid(S, 164, y, 72, p.h * .25, 2, 1, p.ws);
  else P(S, [[200, t + p.h * .18], [200 + p.w * .17, t + p.h * .54], [200 - p.w * .17, t + p.h * .54]], GLASS, 40, 'Triangle window', 'A smaller triangle.');
  return [a, b, 200];
}, HO({ w: [200, 230, 260], h: [220, 250, 290], style: [0, 1, 2], deck: [0, 1], ws: WS2, ds: DS }));
family(H, 'flat-roofed modern house', 16, 'Stack simple boxes. Use a ruler if you like.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h, ux = a + p.off, ut = t - p.uh;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Bottom box', 'A wide box.');
  R(S, ux, ut, p.uw, p.uh + 3, WALL.White, 25, 'Top box', 'A smaller box sitting on top.');
  R(S, a - 8, t - 6, p.w + 16, 10, p.roof, 30, 'Flat roof', 'A long thin box.'); R(S, ux - 8, ut - 8, p.uw + 16, 10, p.roof, 31);
  grid(S, ux + 6, ut + 8, p.uw - 12, p.uh - 20, p.n, 1, p.ws, { fw: .8, fh: .78, name: 'Big windows' });
  const dx = a + p.w * p.dp;
  door(S, dx, 34, 62, 'plain', 45, G, p.door);
  grid(S, a + 6, t + 10, p.w - 12, p.h - 24, 3, 1, p.ws, { skip: clearOf(dx, 34, G - 62), fw: .75 });
  if (p.rail) { L(S, [[b - 60, t - 30], [b, t - 30]], 36, 'Balcony rail', 'A level line.'); range(6).forEach(i => L(S, [[b - 60 + i * 12, t - 30], [b - 60 + i * 12, t - 6]], 24, i ? undefined : 'Rail posts')); }
  return [a, b, dx];
}, HO({ w: [220, 240, 260], h: [90, 100, 115], uw: [110, 130, 150], uh: [70, 85, 100], off: [10, 40, 80], n: [2, 3], dp: [.18, .5, .8], rail: [0, 1], ws: ['plain', 'tall', 'bars'] }));
family(H, 'porch house', 16, 'Draw the posts in front, then the windows behind them.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h, pt = G - 82;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Walls', 'A wide box.');
  P(S, [[a - 14, t + 3], [200, t - p.rh], [b + 14, t + 3]], p.roof, 30, 'Roof', 'A low triangle.');
  P(S, [[a - 22, pt + 14], [a - 4, pt - 6], [b + 4, pt - 6], [b + 22, pt + 14]], p.roof, 55, 'Porch roof', 'A long flat shape across the front.');
  range(4).forEach(i => R(S, a + 2 + (p.w - 14) * i / 3, pt + 13, 10, G - pt - 12, WALL.White, 60, i ? undefined : 'Porch posts', 'Thin upright boxes.'));
  R(S, a - 10, G - 8, p.w + 20, 12, WOOD, 65, 'Porch floor', 'A long thin box.');
  door(S, 200, 32, 58, p.ds, 45, G - 6, p.door);
  [-1, 1].forEach((k, i) => win(S, 200 + k * (p.w - 14) / 3 - 13, pt + 24, 26, 34, p.ws, 40, i ? undefined : 'Porch windows', 'One on each side, between the posts.'));
  if (p.h > 130) grid(S, a + 20, t + 4, p.w - 40, pt - t - 14, p.n, 1, p.ws, { name: 'Upstairs windows' });
  return [a, b, 200];
}, HO({ w: [200, 220, 250], h: [120, 150, 165], rh: [50, 70, 85], n: [2, 3, 4], ws: WS2, ds: DS }));
family(H, 'winged house', 16, 'Draw the tall part first, then tuck the wing beside it.', (S, p) => {
  const s = p.side, mx = 200 - s * 45, a = mx - p.w / 2, b = mx + p.w / 2, t = G - p.h, wa = s > 0 ? b - 2 : a - p.ww + 2, wt = G - p.wh;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Main walls', 'A box.');
  P(S, [[a - 14, t + 3], [mx, t - p.rh], [b + 14, t + 3]], p.roof, 30, 'Main roof', 'A triangle.');
  R(S, wa, wt, p.ww, p.wh, p.wall, 15, 'Side wing', 'A lower box next to it.');
  P(S, [[wa - 4, wt + 3], [wa + 4, wt - 34], [wa + p.ww - 4, wt - 34], [wa + p.ww + 8, wt + 3]], p.roof, 17, 'Wing roof', 'A flat-topped roof.');
  if (p.ch) chimney(S, s > 0 ? wa + p.ww - 30 : wa + 10, wt - 60, wt - 20, 16, p.smoke);
  door(S, mx, 34, 62, p.ds, 45, G, p.door);
  grid(S, a + 4, t + 6, p.w - 8, p.h - 14, 3, 2, p.ws, { skip: clearOf(mx, 34, G - 62) });
  if (p.gar) { R(S, wa + 10, G - 54, p.ww - 20, 56, WALL.White, 45, 'Garage door', 'A wide box.'); [1, 2, 3].forEach(i => L(S, [[wa + 10, G - 54 + i * 13.5], [wa + p.ww - 10, G - 54 + i * 13.5]], 46, i > 1 ? undefined : 'Garage stripes', 'Level lines.', .7)); }
  else grid(S, wa + 4, wt + 8, p.ww - 8, p.wh - 20, 2, 1, p.ws, { name: 'Wing windows' });
  return [Math.min(a, wa), Math.max(b, wa + p.ww), mx];
}, HO({ side: [-1, 1], w: [130, 150], h: [130, 150, 170], rh: [60, 80], ww: [90, 105], wh: [75, 90], gar: [0, 1], ch: [0, 1], smoke: [0, 1], ws: WS2, ds: DS }));
family(H, 'turret house', 14, 'The round tower gets a tall pointed hat.', (S, p) => {
  const s = p.side, mx = 200 - s * 24, a = mx - p.w / 2, b = mx + p.w / 2, t = G - p.h, tx = s > 0 ? b - 6 : a - p.tw + 6, tt = G - p.th, c = tx + p.tw / 2;
  ground(S); R(S, tx, tt, p.tw, p.th, p.wall, 25, 'Tower', 'A tall narrow box.');
  P(S, [[tx - 10, tt + 3], [c, tt - p.sp], [tx + p.tw + 10, tt + 3]], p.roof, 30, 'Tower roof', 'A tall, sharp triangle.');
  if (p.fl) flag(S, c, tt - p.sp + 3);
  R(S, a, t, p.w, p.h, p.wall, 15, 'House walls', 'A box beside the tower.');
  P(S, [[a - 14, t + 3], [mx, t - p.rh], [b + 14, t + 3]], p.roof, 20, 'House roof', 'A triangle.');
  range(p.n).forEach(i => win(S, c - 11, tt + 16 + i * (p.th - 90) / p.n, 22, 30, p.tws, 40, i ? undefined : 'Tower windows'));
  door(S, mx, 34, 62, p.ds, 45, G, p.door);
  grid(S, a + 6, t + 8, p.w - 12, p.h - 16, 3, 2, p.ws, { skip: (u, v, bot) => clearOf(mx, 34, G - 62)(u, v, bot) || (s > 0 ? v > tx - 3 : u < tx + p.tw + 3) });
  return [Math.min(a, tx), Math.max(b, tx + p.tw), mx];
}, HO({ side: [-1, 1], w: [140, 160, 180], h: [125, 145], rh: [55, 75], tw: [60, 70], th: [200, 230, 250], sp: [65, 85, 105], fl: [0, 1], n: [2, 3], tws: ['arch', 'round', 'cross'], ws: WS2, ds: DS }));
family(H, 'thatched cottage', 12, 'Give the roof a soft, rounded edge.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Cottage walls', 'A low, wide box.');
  P(S, [...spline([[a - 24, t + 10], [a + 2, t - p.rh * .7], [a + 44, t - p.rh], [b - 44, t - p.rh], [b - 2, t - p.rh * .7], [b + 24, t + 10]]), ...range(25).map(i => [b + 24 - (p.w + 48) * i / 24, t + 10 + p.sc * Math.abs(Math.sin(i * Math.PI / 3))])], '#dfbb6a', 30, 'Thatched roof', 'A soft hump with a wavy bottom.');
  range(7).forEach(i => L(S, [[a + 20 + (p.w - 40) * i / 6, t - p.rh * .5], [a + 15 + (p.w - 30) * i / 6, t - p.rh * .2]], 33, i ? undefined : 'Straw strokes', 'Short flicks.', .7));
  chimney(S, a + p.w * p.cp, t - p.rh - 24, t - p.rh + 10, 25, p.smoke);
  door(S, 200, 34, 60, p.ds, 45, G, p.door);
  grid(S, a + 6, t + 18, p.w - 12, p.h - 28, p.n, 1, p.ws, { skip: clearOf(200, 34, G - 60) });
  return [a, b, 200];
}, HO({ w: [190, 210, 240], h: [85, 95, 108], rh: [65, 80, 95], sc: [3, 7], cp: [.2, .7], n: [3, 5], smoke: [0, 1], ws: ['cross', 'arch', 'round', 'shutter'], ds: ['arch', 'plain'] }));

/* ================= Shacks, cabins and barns: 80 ================= */
const K = 'Shacks, cabins and barns';
family(K, 'lean-to shack', 16, 'Make the lines crooked. Shacks look better wonky.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, l = G - p.h - (p.s > 0 ? p.d : 0), r = G - p.h - (p.s < 0 ? p.d : 0), dx = a + p.w * p.dp;
  const at = x => l + (r - l) * (x - a) / p.w;
  ground(S); P(S, [[a, G], [a + p.lean, l], [b + p.lean, r], [b, G]], p.wall, 20, 'Crooked walls', 'A box with a slanted top.');
  P(S, [[a - 18, l + 4], [a - 16, l - 12], [b + 22, r - 12], [b + 20, r + 4]], '#a9adb3', 30, 'Tin roof', 'One sloping slab.');
  range(8).forEach(i => { const x = a + p.w * (i + .5) / 8; L(S, [[x + 2, at(x) - 11], [x, at(x) + 1]], 33, i ? undefined : 'Ridges in the tin', 'Short strokes across the roof.', .7); });
  range(p.pl).forEach(i => { const x = a + p.w * (i + 1) / (p.pl + 1); L(S, [[x + p.lean, at(x) + 5], [x, G - 2]], 22, i ? undefined : 'Planks', 'Long lines, not quite straight.', .7); });
  door(S, dx, 34, 64, 'plain', 45, G, p.door);
  const wx = dx < 200 ? b - 56 : a + 18; win(S, wx, G - p.h + 24, 36, 30, p.ws, 40, 'Window');
  if (p.patch) { R(S, wx + 2, G - 38, 30, 22, '#8f6b4a', 41, 'A patch', 'A small square of spare wood.'); S.dots([[wx + 7, G - 33], [wx + 27, G - 33], [wx + 7, G - 21], [wx + 27, G - 21]], { z: 42, say: 'Nails' }); }
  if (p.pipe) chimney(S, a + p.w * .65, at(a + p.w * .65) - 50, at(a + p.w * .65), 25, p.smoke);
  return [a, b, dx];
}, HO({ w: [160, 180, 210], h: [100, 115, 130], d: [20, 35, 50], s: [-1, 1], lean: [-10, 0, 10], pl: [3, 4, 5], dp: [.25, .72], patch: [0, 1], pipe: [0, 1], smoke: [0, 1], ws: ['plain', 'cross', 'bars'] }));
family(K, 'log cabin', 18, 'Draw the logs as long rounded bars, one on another.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, h = p.n * p.lh, t = G - h;
  ground(S);
  range(p.n).forEach(j => { const y = G - (j + 1) * p.lh; P(S, [[a, y], [b, y], ...ell(b, y + p.lh / 2, p.lh / 2, p.lh / 2, 0, 0, 180), [a, y + p.lh], ...ell(a, y + p.lh / 2, p.lh / 2, p.lh / 2, 0, 180, 180)], p.wall, 20 + j * .1, `Log ${j + 1} of ${p.n}`, 'A long bar with round ends.'); });
  P(S, [[a - 26, t + 3], [200, t - p.rh], [b + 26, t + 3]], p.roof, 30, 'Roof', 'A wide triangle.');
  if (p.gw) win(S, 188, t - p.rh * .5, 24, 24, p.gw, 40, 'Window in the roof end');
  if (p.ch) chimney(S, b - 40, t - p.rh + 2, t, 25, p.smoke);
  const dx = a + p.w * p.dp;
  door(S, dx, 34, Math.min(62, h - 8), p.ds, 45, G, p.door);
  grid(S, a + 8, t + 12, p.w - 16, h - 30, 3, 1, p.ws, { skip: clearOf(dx, 34, G - 62) });
  return [a, b, dx];
}, HO({ w: [160, 185, 210], n: [5, 6, 7], lh: [18, 21], rh: [55, 75, 95], dp: [.5, .22, .78], gw: ['', 'round', 'cross'], ch: [0, 1], smoke: [0, 1], ws: ['plain', 'cross', 'shutter'], ds: ['plain', 'arch'] }));
family(K, 'garden shed', 12, 'A small box, a small roof and a big door.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Shed walls', 'A box.');
  P(S, p.rt ? [[a - 14, t + 3], [200, t - p.rh], [b + 14, t + 3]] : [[a - 14, t + 3], [a + 6, t - p.rh * .7], [200, t - p.rh], [b - 6, t - p.rh * .7], [b + 14, t + 3]], p.roof, 30, 'Roof', 'Sit it on top.');
  range(p.pl).forEach(i => { const x = a + p.w * (i + 1) / (p.pl + 1); L(S, [[x, t + 2], [x, G - 2]], 22, i ? undefined : 'Planks', 'Upright lines.', .7); });
  const dx = a + p.w * p.dp; door(S, dx, 46, p.h - 22, p.ds, 45, G, p.door);
  if (p.brace) L(S, [[dx - 20, G - 6], [dx + 20, G - p.h + 28]], 47, 'Door brace', 'A slanting line.');
  if (p.dp !== .5) win(S, p.dp < .5 ? b - 46 : a + 14, t + 24, 30, 30, p.ws, 40, 'Window');
  if (p.tool) { const x = p.dp < .5 ? b + 4 : a - 4; L(S, [[x, G], [x + 8, G - 92]], 90, 'Spade handle', 'A long thin line.'); P(S, [[x - 9, G + 3], [x - 8, G - 18], [x + 11, G - 17], [x + 9, G + 3]], '#9aa3ab', 91, 'Spade blade'); }
  return [a, b, dx];
}, HO({ w: [130, 150, 170], h: [100, 118, 130], rh: [35, 50, 65], rt: [0, 1], pl: [3, 5], dp: [.34, .5, .66], brace: [0, 1], tool: [0, 1], ws: ['plain', 'cross', 'round'], ds: ['plain', 'double'] }));
family(K, 'big barn', 16, 'The crossed boards on the doors make it a barn.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  ground(S);
  if (p.silo) { const x = p.silo > 0 ? b - 2 : a - 52; R(S, x, t - 46, 54, G - t + 46, '#c7cdd3', 10, 'Silo', 'A tall can shape.'); P(S, [[x - 2, t - 44], ...dome(x + 27, t - 46, 29, 24), [x + 56, t - 44]], '#8f98a3', 11, 'Silo top', 'A dome.'); [1, 2, 3].forEach(i => L(S, [[x, t - 46 + i * (G - t + 46) / 4], [x + 54, t - 46 + i * (G - t + 46) / 4]], 12, i > 1 ? undefined : 'Silo bands', 'Level lines.', .7)); }
  R(S, a, t, p.w, p.h, p.wall, 20, 'Barn walls', 'A wide box.');
  P(S, p.rt ? [[a - 12, t + 3], [a + 16, t - p.rh * .62], [200, t - p.rh], [b - 16, t - p.rh * .62], [b + 12, t + 3]] : [[a - 14, t + 3], [200, t - p.rh], [b + 14, t + 3]], p.roof, 30, 'Barn roof', 'A big roof with a point.');
  win(S, 184, t - p.rh * .5, 32, 32, p.loft, 40, 'Hay loft window');
  const dw = p.dw; R(S, 200 - dw / 2, G - p.h + 20, dw, p.h - 18, WALL.White, 45, 'Barn doors', 'A large box.');
  L(S, [[200, t + 20], [200, G]], 46, 'Split the doors', 'One line down the middle.');
  [-1, 1].forEach(s => { L(S, [[200, t + 22], [200 + s * dw / 2, G]], 46, s < 0 ? 'Crossed boards' : undefined, 'Corner to corner.'); L(S, [[200 + s * dw / 2, t + 22], [200, G]], 46); });
  if (p.sw) [-1, 1].forEach((s, i) => win(S, 200 + s * (p.w + dw) / 4 - 13, t + 30, 26, 26, p.sw, 40, i ? undefined : 'Side windows'));
  return [p.silo < 0 ? a - 52 : a, p.silo > 0 ? b + 52 : b, 200];
}, HO({ w: [180, 210, 230], h: [110, 130, 145], rh: [70, 90, 110], rt: [0, 1], silo: [-1, 0, 1], dw: [80, 96], loft: ['round', 'cross', 'arch', 'plain'], sw: ['', 'plain', 'round'] }));
family(K, 'stilt hut', 10, 'Long legs keep it dry above the water.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, f = G - p.leg, t = f - p.h;
  ground(S);
  range(p.n).forEach(i => R(S, a + 8 + (p.w - 26) * i / (p.n - 1), f - 2, 10, p.leg + 4, WOOD, 10, i ? undefined : 'Stilts', 'Long thin legs.'));
  if (p.brace) { L(S, [[a + 16, f + 8], [b - 16, G - 8]], 8, 'Braces', 'A big X behind the legs.'); L(S, [[b - 16, f + 8], [a + 16, G - 8]], 8); }
  R(S, a - 14, f - 6, p.w + 28, 12, WOOD, 25, 'Floor', 'A long thin box.');
  R(S, a, t, p.w, p.h - 4, p.wall, 20, 'Hut walls', 'A box on the floor.');
  P(S, [[a - 22, t + 6], ...(p.rt ? [[200, t - p.rh]] : spline([[a - 8, t - p.rh * .6], [200, t - p.rh], [b + 8, t - p.rh * .6]])), [b + 22, t + 6]], '#dfbb6a', 30, 'Roof', 'A shaggy hat.');
  door(S, 200, 30, 52, p.ds, 45, f - 6, p.door);
  [-1, 1].forEach((s, i) => win(S, 200 + s * p.w * .3 - 13, t + 20, 26, 24, p.ws, 40, i ? undefined : 'Windows'));
  const lx = a + 26; L(S, [[188, f + 4], [150 + p.lad, G]], 50, 'Ladder sides', 'Two slanting lines.'); L(S, [[212, f + 4], [174 + p.lad, G]], 50);
  [.2, .4, .6, .8].forEach((u, i) => L(S, [[188 - (38 - p.lad) * u, f + 4 + (p.leg - 4) * u], [212 - (38 - p.lad) * u, f + 4 + (p.leg - 4) * u]], 50, i ? undefined : 'Ladder rungs', 'Short level lines.'));
  return [a, b, 162 + p.lad];
}, { extras: ['a sunny sky', 'a cloud', 'birds', 'bushes', 'two trees'], p: { w: [150, 170, 195], h: [85, 100], leg: [70, 90, 110], rh: [55, 75], rt: [0, 1], n: [3, 4], brace: [0, 1], lad: [-30, 0, 20], ws: ['plain', 'round', 'bars'], ds: ['plain', 'arch'] } });
family(K, 'round hut', 8, 'A cone on a drum. Curve the bottom lines a little.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  ground(S); P(S, [[a, t], [b, t], ...spline([[b, G - 8], [200, G + 6], [a, G - 8]])], p.wall, 20, 'Round wall', 'Straight sides and a curved bottom.');
  P(S, [[a - 24, t + 4], [200, t - p.rh], [b + 24, t + 4], ...spline([[b + 24, t + 4], [200, t + 20], [a - 24, t + 4]])], '#dfbb6a', 30, 'Cone roof', 'A pointed hat with a curved brim.');
  range(p.n).forEach(i => L(S, [[200, t - p.rh + 14], [a + 8 + (p.w - 16) * i / (p.n - 1), t + 6]], 33, i ? undefined : 'Straw lines', 'From the top outwards.', .7));
  door(S, 200, p.dw, 62, 'arch', 45, G + 3, p.door);
  if (p.wn) [-1, 1].slice(0, p.wn).forEach((s, i) => win(S, 200 + s * p.w * .3 - 12, t + 28, 24, 24, p.ws, 40, i ? undefined : 'Windows'));
  return [a, b, 200];
}, HO({ w: [160, 185, 210], h: [90, 110], rh: [80, 100, 125], n: [5, 7, 9], dw: [32, 40], wn: [0, 1, 2], ws: ['round', 'plain', 'arch'] }));

/* ================= High rises: 100 ================= */
const T = 'High rises';
const cityExtras = ['a cloud', 'birds', 'a sunny sky', 'bushes', 'two trees', 'neighbours'];
EXTRAS['neighbours'] = (S, a, b) => { [[a - 56, 130], [b + 4, 175]].forEach(([x, h], i) => { R(S, x, G - h, 52, h + 2, '#dfe3e8', -700, i ? undefined : 'Neighbour buildings', 'Plain boxes behind.'); grid(S, x + 5, G - h + 8, 42, h - 20, 2, 5, 'plain', { z: -699, name: 'Tiny windows' }); }); };
const TO = p => ({ extras: cityExtras, p });
const lobby = (S, w, st, col) => { door(S, 200, st === 'double' ? 40 : 30, 40, st, 45, G, col); if (w > 100) R(S, 200 - 34, G - 50, 68, 8, col, 50, 'Awning', 'A thin box over the door.'); };
family(T, 'tower block', 20, 'Lightly mark the floors before drawing windows.', (S, p) => {
  const a = 200 - p.w / 2, t = G - p.h;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Tower', 'A tall box.');
  if (p.cap === 0) R(S, a - 6, t - 12, p.w + 12, 14, p.roof, 30, 'Roof ledge', 'A thin box on top.');
  if (p.cap === 1) { R(S, a + 14, t - 26, p.w - 28, 28, p.wall, 15, 'Roof room', 'A small box.'); L(S, [[200, t - 26], [200, t - 80]], 14, 'Antenna', 'One thin line.'); S.dots([[200, t - 82]], { z: 14, say: 'Light on top', w: 4 }); }
  if (p.cap === 2) { [-1, 1].forEach(s => L(S, [[200 + s * 18, t], [200 + s * 14, t - 16]], 15, s < 0 ? 'Tank legs' : undefined)); R(S, 176, t - 52, 48, 36, WOOD, 16, 'Water tank', 'A drum on the roof.'); P(S, [[172, t - 50], [200, t - 70], [228, t - 50]], p.roof, 17, 'Tank lid', 'A little cone.'); }
  lobby(S, p.w, p.ds, p.door);
  grid(S, a + 5, t + 8, p.w - 10, p.h - 66, p.cols, p.rows, p.ws);
  return [a, a + p.w, 200];
}, TO({ w: [90, 110, 130], h: [270, 310, 350], cap: [0, 1, 2], cols: [3, 4, 5], rows: [6, 7, 8], ws: ['plain', 'tall', 'bars', 'arch'], ds: ['plain', 'double', 'arch'] }));
family(T, 'stepped skyscraper', 20, 'Each block is narrower than the one below.', (S, p) => {
  ground(S);
  let y = G, w = p.w; const lv = [];
  range(p.lv).forEach(i => { const h = p.h * (p.lv - i * .5) / range(p.lv).reduce((s, k) => s + p.lv - k * .5, 0); y -= h; lv.push({ y, w, h }); R(S, 200 - w / 2, y, w, h + 2, p.wall, 20 + i, i ? `Block ${i + 1}` : 'Bottom block', i ? 'A narrower box on top.' : 'A wide box.'); w -= p.step; });
  const top = lv[lv.length - 1];
  if (p.cap === 0) { L(S, [[200, top.y], [200, top.y - 70]], 14, 'Spire', 'A tall thin line.', 1.5); }
  if (p.cap === 1) P(S, [[200 - top.w / 2, top.y + 2], [200, top.y - 60], [200 + top.w / 2, top.y + 2]], p.roof, 40, 'Pointed top', 'A sharp triangle.');
  if (p.cap === 2) { P(S, [[200 - top.w / 2, top.y + 2], ...dome(200, top.y, top.w / 2, 34), [200 + top.w / 2, top.y + 2]], GOLD, 40, 'Domed top', 'A half circle.'); L(S, [[200, top.y - 34], [200, top.y - 56]], 14, 'Point on the dome'); }
  lobby(S, p.w, p.ds, p.door);
  lv.forEach((v, i) => { const hh = v.h - (i ? 10 : 56); if (hh > 16) grid(S, 200 - v.w / 2 + 5, v.y + 6, v.w - 10, hh, Math.max(2, Math.round(v.w / p.cw)), Math.max(1, Math.round(hh / p.rh)), p.ws, { name: `Block ${i + 1} windows`, z: 40 }); });
  return [200 - p.w / 2, 200 + p.w / 2, 200];
}, TO({ w: [140, 160, 180], h: [270, 300, 330], lv: [3, 4], step: [24, 32], cap: [0, 1, 2], cw: [24, 30], rh: [26, 34], ws: ['plain', 'tall', 'bars'], ds: ['plain', 'double', 'arch'] }));
family(T, 'apartment block', 20, 'Every balcony is the same, so take your time on the first one.', (S, p) => {
  const w = p.cols * p.cw + 16, a = 200 - w / 2, h = p.rows * p.fh + 56, t = G - h;
  ground(S); R(S, a, t, w, h, p.wall, 20, 'Building', 'A big box.');
  R(S, a - 6, t - 10, w + 12, 12, p.roof, 30, 'Roof edge', 'A thin box.');
  lobby(S, 120, p.ds, p.door);
  range(p.rows).forEach(j => range(p.cols).forEach(i => {
    const x = a + 8 + i * p.cw, y = t + 8 + j * p.fh, ww = p.cw * .5;
    win(S, x + (p.cw - ww) / 2, y, ww, p.fh * .68, p.ws, 40, i ? undefined : `Floor ${p.rows - j}: windows`);
    if (p.bal === 1 || (p.bal === 2 && (i + j) % 2 === 0) || (p.bal === 3 && i % 2 === 0)) { const by = y + p.fh * .46; R(S, x + p.cw * .12, by, p.cw * .76, p.fh * .3, WALL.White, 42, undefined); [.35, .5, .65].forEach(u => L(S, [[x + p.cw * u, by], [x + p.cw * u, by + p.fh * .3]], 43, undefined, '', .6)); }
  }));
  return [a, a + w, 200];
}, TO({ cols: [3, 4, 5], rows: [4, 5, 6], cw: [38, 44], fh: [40, 46], bal: [1, 2, 3], ws: ['plain', 'tall', 'arch', 'bars'], ds: ['plain', 'double'] }));
family(T, 'glass tower', 20, 'Straight lines down and across make the glass shine.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  const tops = [[[a, t + 50], [b, t]], [[a, t], [b, t + 50]], [[a, t + 40], ...dome(200, t + 40, p.w / 2, 44), [b, t + 40]], [[a, t + 45], [200, t], [b, t + 45]], [...spline([[a, t + 60], [a + p.w * .3, t + 8], [b, t]])]];
  ground(S); P(S, [[a + p.tp, G], ...tops[p.top].map(([x, y]) => [x, y]), [b - p.tp, G]], p.wall, 20, 'Tower shape', 'Two long sides and a special top.');
  const glass = S.items[S.items.length - 1].mask;
  range(p.v).forEach(i => L(S, [[a + p.w * (i + 1) / (p.v + 1), t - 40], [a + p.tp + (p.w - 2 * p.tp) * (i + 1) / (p.v + 1), G]], 22, i ? undefined : 'Upright lines', 'From top to bottom.', .7));
  S.items.slice(-p.v).forEach(it => { it.clip = glass; });
  range(p.n).forEach(i => { const y = t + 58 + (G - t - 110) * i / p.n; S.ln([[a - 4, y + p.sl], [b + 4, y - p.sl]], { z: 23, w: .7, say: i ? undefined : 'Floor lines', hint: 'Across, one under another.' }); S.items[S.items.length - 1].clip = glass; });
  lobby(S, 80, p.ds, p.door);
  if (p.ant) L(S, [[200 + p.w * .2, t + 30], [200 + p.w * .2, t - 50]], 14, 'Antenna', 'One thin line.');
  return [a, b, 200];
}, TO({ w: [100, 120, 140], h: [290, 320, 350], top: [0, 1, 2, 3, 4], tp: [-14, 0, 14], v: [2, 3, 4], n: [7, 9, 11], sl: [0, 8, -8], ant: [0, 1], ds: ['plain', 'double', 'arch'] }));
family(T, 'twin towers', 10, 'Draw one tower, then copy it beside the first.', (S, p) => {
  const h1 = p.h, h2 = p.h - p.dh, xs = [200 - p.gap / 2 - p.w, 200 + p.gap / 2];
  ground(S);
  xs.forEach((x, i) => { const h = i ? h2 : h1, t = G - h; R(S, x, t, p.w, h, p.wall, 20, i ? 'Second tower' : 'First tower', 'A tall box.'); if (p.cap) P(S, [[x - 3, t + 2], [x + p.w / 2, t - 45], [x + p.w + 3, t + 2]], p.roof, 30, 'Pointed cap', 'A triangle.'); else L(S, [[x + p.w / 2, t], [x + p.w / 2, t - 50]], 15, 'Antenna', 'One line.'); });
  R(S, 200 - p.gap / 2 - 3, G - h2 * p.br, p.gap + 6, 20, WALL.White, 25, 'Sky bridge', 'A short box joining them.');
  xs.forEach((x, i) => { const h = i ? h2 : h1; grid(S, x + 4, G - h + 8, p.w - 8, h - 50, p.cols, p.rows, p.ws, { name: i ? 'Second tower windows' : 'First tower windows' }); door(S, x + p.w / 2, 24, 34, p.ds, 45, G, p.door); });
  return [xs[0], xs[1] + p.w, xs[0] + p.w / 2];
}, { extras: ['a cloud', 'birds', 'a sunny sky', 'bushes', 'two trees'], p: { w: [70, 82], h: [280, 320, 350], dh: [0, 30, 60], gap: [30, 46, 60], cap: [0, 1], br: [.45, .65, .8], cols: [2, 3], rows: [6, 8], ws: ['plain', 'tall', 'bars'], ds: ['plain', 'arch', 'double'] } });
family(T, 'round tower', 10, 'Curve every floor line to make it look round.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Tower sides', 'A tall box.');
  C(S, 200, t, p.w / 2, p.e, p.roof, 30, 'Round roof', 'A flat oval.');
  if (p.cap === 1) { R(S, 174, t - 24, 52, 26, p.wall, 35, 'Top room'); C(S, 200, t - 24, 26, 8, p.roof, 36, 'Top room lid', 'A small oval.'); }
  if (p.cap === 2) L(S, [[200, t - p.e * .3], [200, t - 70]], 36, 'Antenna', 'One thin line.');
  range(p.n).forEach(i => L(S, ell(200, t + (p.h - 50) * (i + 1) / (p.n + 1), p.w / 2, p.e, 0, 90, 180), 40, i ? undefined : 'Curved floors', 'Gentle smiles, one under another.'));
  range(p.v).forEach(i => { const u = -1 + 2 * (i + 1) / (p.v + 1), x = 200 + Math.sin(u * 1.2) * p.w / 2 / Math.sin(1.2) * .93; L(S, [[x, t + p.e], [x, G - 46]], 39, i ? undefined : 'Window strips', 'Closer together near the edges.', .7); });
  door(S, 200, 30, 40, p.ds, 45, G, p.door);
  return [a, b, 200];
}, TO({ w: [110, 130, 150], h: [270, 310, 340], e: [12, 18], cap: [0, 1, 2], n: [6, 8, 10], v: [3, 5, 7], ds: ['plain', 'arch', 'double'] }));

/* ================= Churches and places of worship: 60 ================= */
const W = 'Places of worship';
const cross = (S, x, y, s = 1) => { L(S, [[x, y], [x, y - 30 * s]], 60, 'Cross', 'One line up, one across.', 1.3); L(S, [[x - 10 * s, y - 20 * s], [x + 10 * s, y - 20 * s]], 60, undefined, '', 1.3); };
const WO = (p, cols) => ({ extras: ['a round tree', 'a pine tree', 'two trees', 'two pines', 'bushes', 'flowers', 'birds', 'a cloud', 'a sunny sky', 'a path'], cols: cols || ['White', 'Cream', 'Grey', 'Brown', 'Red', 'Yellow', 'Blue'], p });
family(W, 'steeple church', 14, 'The steeple is a tall box with a sharp hat.', (S, p) => {
  const s = p.side, mx = 200 + s * 30, a = mx - p.w / 2, b = mx + p.w / 2, t = G - p.h, tx = s < 0 ? b - 4 : a - p.tw + 4, c = tx + p.tw / 2, tt = G - p.th;
  ground(S); R(S, tx, tt, p.tw, p.th, p.wall, 25, 'Steeple tower', 'A tall narrow box.');
  P(S, [[tx - 8, tt + 3], [c, tt - p.sp], [tx + p.tw + 8, tt + 3]], p.roof, 30, 'Spire', 'A very tall triangle.'); cross(S, c, tt - p.sp);
  R(S, a, t, p.w, p.h, p.wall, 15, 'Church walls', 'A box beside the tower.');
  P(S, [[a - 12, t + 3], [mx, t - p.rh], [b + 12, t + 3]], p.roof, 20, 'Church roof', 'A steep triangle.');
  win(S, c - 11, tt + 18, 22, 36, 'point', 40, 'Tower window'); if (p.clock) { C(S, c, tt + 76, 14, 14, WALL.White, 40, 'Clock', 'A circle.'); L(S, [[c, tt + 67], [c, tt + 76], [c + 7, tt + 79]], 41, 'Clock hands'); }
  door(S, c, p.tw - 26, 56, 'point', 45, G, p.door);
  grid(S, a + 10, t + 16, p.w - 20, p.h - 40, p.n, 1, p.ws, { fw: .5, fh: .8, skip: (u, v) => s < 0 ? v > tx - 3 : u < tx + p.tw + 3 });
  if (p.rose) win(S, mx - 17, t - p.rh * .52, 34, 34, 'round', 40, 'Round window');
  return [Math.min(a, tx), Math.max(b, tx + p.tw), c];
}, WO({ side: [-1, 1], w: [160, 185], h: [105, 125], rh: [65, 85], tw: [60, 70], th: [200, 230], sp: [70, 95], n: [3, 4], clock: [0, 1], rose: [0, 1], ws: ['point', 'arch'] }));
family(W, 'country chapel', 10, 'Small and simple: a gable, a door and a little bell tower.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h, peak = t - p.rh;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Walls', 'A box.');
  P(S, [[a - 14, t + 3], [200, peak], [b + 14, t + 3]], p.roof, 30, 'Roof', 'A triangle.');
  R(S, 180, peak - p.bh, 40, p.bh + 28, p.wall, 32, 'Bell tower', 'A small box on the roof.');
  P(S, [[173, peak - p.bh + 3], ...(p.cap ? dome(200, peak - p.bh, 27, 26) : [[200, peak - p.bh - 36]]), [227, peak - p.bh + 3]], p.roof, 34, 'Tower hat'); cross(S, 200, peak - p.bh - (p.cap ? 26 : 36), .8);
  win(S, 190, peak - p.bh + 9, 20, 28, 'arch', 40, 'Bell opening'); C(S, 200, peak - p.bh + 28, 6, 7, GOLD, 42, 'Bell', 'A tiny oval.');
  if (p.rose) win(S, 185, t - p.rh * .35, 30, 30, 'round', 40, 'Round window');
  door(S, 200, p.dw, 70, p.ds, 45, G, p.door);
  [-1, 1].forEach((s, i) => win(S, 200 + s * p.w * .32 - 12, t + 22, 24, 48, p.ws, 40, i ? undefined : 'Tall windows'));
  return [a, b, 200];
}, WO({ w: [160, 180, 200], h: [105, 125], rh: [65, 85], bh: [30, 50], cap: [0, 1], rose: [0, 1], dw: [36, 46], ws: ['point', 'arch'], ds: ['arch', 'point'] }));
family(W, 'cathedral', 8, 'Both towers match. Work from left to right.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Middle wall', 'A box.');
  P(S, [[a - 2, t + 3], [200, t - p.rh], [b + 2, t + 3]], p.wall, 21, 'Middle gable', 'A triangle.'); cross(S, 200, t - p.rh);
  [a - p.tw + 4, b - 4].forEach((x, i) => { R(S, x, G - p.th, p.tw, p.th, p.wall, 25, i ? 'Right tower' : 'Left tower', 'A tall box.'); P(S, p.cap ? [[x - 4, G - p.th + 3], [x + p.tw / 2, G - p.th - p.sp], [x + p.tw + 4, G - p.th + 3]] : [[x, G - p.th + 3], [x, G - p.th - 14], [x + p.tw * .25, G - p.th - 14], [x + p.tw * .25, G - p.th], [x + p.tw * .4, G - p.th], [x + p.tw * .4, G - p.th - 14], [x + p.tw * .6, G - p.th - 14], [x + p.tw * .6, G - p.th], [x + p.tw * .75, G - p.th], [x + p.tw * .75, G - p.th - 14], [x + p.tw, G - p.th - 14], [x + p.tw, G - p.th + 3]], p.cap ? p.roof : p.wall, 30, i ? 'Right tower top' : 'Left tower top'); range(p.n).forEach(j => win(S, x + p.tw / 2 - 10, G - p.th + 16 + j * (p.th - 60) / p.n, 20, (p.th - 60) / p.n - 14, 'point', 40, j || i ? undefined : 'Tower windows')); });
  C(S, 200, t + 14, p.rose, p.rose, '#e9a6c4', 40, 'Rose window', 'A big circle.'); range(8).forEach(i => L(S, [[200, t + 14], polar(200, t + 14, i * 45 + 22, p.rose)], 41, i ? undefined : 'Spokes in the window', 'Like slices of a pie.', .7)); C(S, 200, t + 14, 6, 6, GOLD, 42);
  door(S, 200, p.dw, 80, 'point', 45, G, p.door);
  [-1, 1].forEach((s, i) => win(S, 200 + s * (p.w / 4 + p.dw / 4) - 9, G - 58, 18, 40, 'point', 40, i ? undefined : 'Side windows'));
  return [a - p.tw + 4, b + p.tw - 4, 200];
}, WO({ w: [130, 150], h: [150, 175], rh: [55, 75], tw: [56, 66], th: [240, 280], cap: [0, 1], sp: [60, 90], n: [3, 4], rose: [24, 30], dw: [46, 56] }, ['Cream', 'Grey', 'White', 'Brown']));
family(W, 'mosque', 10, 'The big dome goes in the middle, with a slim tower each side.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Main hall', 'A box.');
  const dr = p.w * p.dr, top = t - 16 - p.dh;
  R(S, 200 - dr * .8, t - 16, dr * 1.6, 18, p.wall, 25, 'Base of the dome', 'A thin box.');
  P(S, onion(200, t - 16, dr * 2.3, p.dh), p.dome, 30, 'Big dome', 'Bulge out, then come to a point.');
  L(S, [[200, top], [200, top - 18]], 31, 'Finial', 'A short line.'); L(S, ell(200, top - 27, 8, 8, 0, 130, 280), 31, 'Crescent', 'A curve that nearly closes.', 1.3);
  const ms = p.mn === 2 ? [a - 30, b + 6] : p.sd > 0 ? [b + 6] : [a - 30];
  ms.forEach((x, i) => { R(S, x, G - p.mh, 24, p.mh, p.wall, 15, i ? 'Second minaret' : 'Minaret', 'A tall slim tower.'); R(S, x - 6, G - p.mh + 34, 36, 10, p.wall, 18, 'Balcony'); P(S, onion(x + 12, G - p.mh, 34, 42), p.dome, 19, 'Minaret cap', 'A small dome with a point.'); win(S, x + 6, G - p.mh + 10, 12, 18, 'arch', 40, i ? undefined : 'Tiny window'); });
  if (p.sm) [-1, 1].forEach((s, i) => P(S, [[200 + s * p.w * .34 - 22, t + 2], ...dome(200 + s * p.w * .34, t, 22, 22), [200 + s * p.w * .34 + 22, t + 2]], p.dome, 28, i ? undefined : 'Two small domes', 'Half circles.'));
  door(S, 200, p.dw, p.h * .7, 'point', 45, G, p.door);
  grid(S, a + 8, t + 14, p.w - 16, p.h - 30, p.n, 1, p.ws, { fw: .5, fh: .75, skip: clearOf(200, p.dw, G - p.h * .7) });
  return [p.mn === 2 || p.sd < 0 ? a - 30 : a, p.mn === 2 || p.sd > 0 ? b + 30 : b, 200];
}, { ...WO({ w: [170, 190, 210], h: [105, 125], dr: [.22, .27], dh: [80, 100], mn: [2, 2, 1], sd: [-1, 1], mh: [240, 280], sm: [0, 1], n: [4, 5], dw: [40, 50], ws: ['arch', 'point'], dome: [GOLD, '#5f9ea0', '#6f8fc4', '#7fae8a'] }, ['White', 'Cream', 'Yellow', 'Teal', 'Pink']), extras: ['two trees', 'bushes', 'flowers', 'birds', 'a cloud', 'a sunny sky', 'a path'] });
family(W, 'synagogue', 6, 'A wide front, round windows and a star near the top.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Front wall', 'A wide box.');
  P(S, p.top === 0 ? [[a, t + 3], [200, t - 75], [b, t + 3]] : p.top === 1 ? [[a, t + 3], ...dome(200, t, p.w / 2, 70), [b, t + 3]] : [[a, t + 3], [a + 30, t - 30], [a + 50, t - 30], ...dome(200, t - 30, p.w / 2 - 50, 50), [b - 50, t - 30], [b - 30, t - 30], [b, t + 3]], p.wall, 21, 'Top of the front');
  const cy = t - 26;
  [0, 180].forEach((q, i) => L(S, [0, 120, 240, 360].map(v => polar(200, cy, v + q, 19)), 40, i ? undefined : 'Star of David', 'Two triangles, one upside down.', 1.2));
  [a - 6, b - 26].forEach((x, i) => { R(S, x, t - 34, 32, G - t + 34, p.wall, 25, i ? undefined : 'Side columns', 'A tall box at each end.'); P(S, [[x - 2, t - 32], ...dome(x + 16, t - 34, 18, 18), [x + 34, t - 32]], p.roof, 26, i ? undefined : 'Caps'); win(S, x + 8, t - 8, 16, 34, 'arch', 40); });
  door(S, 200, p.dw, 68, p.ds, 45, G, p.door);
  grid(S, a + 32, t + 12, p.w - 64, p.h - 92, p.n, 1, p.ws, { fw: .55, fh: .85 });
  return [a - 6, b + 6, 200];
}, WO({ w: [200, 220, 240], h: [160, 185], top: [0, 1, 2], dw: [46, 58], n: [3, 4, 5], ws: ['arch', 'round'], ds: ['arch', 'double'] }, ['White', 'Cream', 'Grey', 'Yellow']));
family(W, 'temple', 6, 'Draw the columns evenly, like fence posts.', (S, p) => {
  const w = p.n * p.gap, a = 200 - w / 2, t = G - p.st * 12 - p.h;
  ground(S);
  range(p.st).forEach(i => R(S, a - (p.st - i) * 13, G - (i + 1) * 12, w + (p.st - i) * 26, 14, STONE, 20 + i, i ? undefined : 'Steps', 'Long thin boxes, stacked.'));
  range(p.n).forEach(i => { const x = a + i * p.gap + p.gap / 2 - 9; R(S, x, t, 18, p.h + 2, p.wall, 30, i ? undefined : 'Columns', 'Tall thin boxes.'); R(S, x - 4, t, 26, 8, p.wall, 32); [6, 12].forEach(u => L(S, [[x + u, t + 14], [x + u, t + p.h - 6]], 33, undefined, '', .6)); });
  R(S, a - 10, t - 24, w + 20, 26, p.wall, 40, 'Beam', 'A long box on the columns.');
  P(S, [[a - 18, t - 22], [200, t - 24 - p.ph], [a + w + 18, t - 22]], p.wall, 41, 'Pediment', 'A low wide triangle.');
  if (p.orn) C(S, 200, t - 24 - p.ph * .36, 12, 12, GOLD, 45, 'Round ornament', 'A circle.');
  return [a - p.st * 13, a + w + p.st * 13, 200];
}, WO({ n: [4, 5, 6], gap: [44, 52], h: [120, 150], st: [2, 3, 4], ph: [45, 65, 80], orn: [0, 1] }, ['White', 'Cream', 'Grey', 'Yellow']));
family(W, 'pagoda', 6, 'Each roof curls up at the corners and gets smaller.', (S, p) => {
  ground(S);
  let y = G, w = p.w;
  range(p.lv).forEach(i => {
    R(S, 200 - w / 2, y - p.fh, w, p.fh + 2, p.wall, 20 + i * 3, `Floor ${i + 1}`, 'A short box.');
    const e = y - p.fh, o = w / 2 + 34;
    P(S, [...spline([[200 - o, e - 12], [200 - w / 2 - 6, e + 4], [200, e + 2], [200 + w / 2 + 6, e + 4], [200 + o, e - 12]]), [200 + w * .3, e - 22], [200 - w * .3, e - 22]], p.roof, 22 + i * 3, `Roof ${i + 1}`, 'Swoop down and curl up at the ends.');
    if (i) grid(S, 200 - w / 2 + 6, e + 5, w - 12, p.fh - 14, p.n, 1, p.ws, { z: 21 + i * 3, fw: .5, fh: .8, name: `Floor ${i + 1} windows` });
    y = e - 20; w -= p.sh;
  });
  L(S, [[200, y], [200, y - 56]], 10, 'Spire', 'A tall line.'); [12, 26, 40].forEach((u, i) => C(S, 200, y - u, 9 - i * 2, 4, GOLD, 60, i ? undefined : 'Rings on the spire'));
  door(S, 200, 30, p.fh - 8, p.ds, 45, G, p.door);
  return [200 - p.w / 2 - 30, 200 + p.w / 2 + 30, 200];
}, { ...WO({ w: [140, 160], lv: [3, 4, 5], fh: [38, 46], sh: [18, 24], n: [2, 3, 4], ws: ['plain', 'round', 'bars'], ds: ['arch', 'double'] }, ['Red', 'Cream', 'White', 'Yellow', 'Orange']), extras: ['two pines', 'a round tree', 'birds', 'a cloud', 'bushes', 'a sunny sky'] });

/* ================= Town and landmarks: 110 ================= */
const M = 'Town and landmarks';
const sign = (S, x, y, w, col, kind) => { R(S, x - w / 2, y, w, 26, col, 50, 'Sign board', 'A box over the door.'); const c = y + 13; if (kind === 'cup') { P(S, [[x - 9, c - 7], [x + 7, c - 7], [x + 4, c + 8], [x - 6, c + 8]], WALL.White, 52, 'Cup on the sign'); L(S, ell(x + 9, c - 1, 5, 5, 0, 0, 180), 53, 'Cup handle'); } else if (kind === 'loaf') { P(S, [[x - 18, c + 7], ...dome(x, c + 1, 18, 10), [x + 18, c + 7]], '#e0a458', 52, 'Loaf on the sign'); [-8, 0, 8].forEach((d, i) => L(S, [[x + d - 2, c - 5], [x + d + 2, c + 1]], 53, i ? undefined : 'Cuts in the loaf')); } else if (kind === 'book') { P(S, [[x - 18, c - 7], [x, c - 3], [x + 18, c - 7], [x + 18, c + 6], [x, c + 10], [x - 18, c + 6]], WALL.White, 52, 'Book on the sign'); L(S, [[x, c - 3], [x, c + 10]], 53, 'Book spine'); } else if (kind === 'flower') { S.add(flo(x, c, 11, 6), { z: 52, fill: '#f590b0', say: 'Flower on the sign' }); C(S, x, c, 3, 3, GOLD, 53); } else if (kind === 'fish') { P(S, [...spline([[x - 16, c], [x - 2, c - 8], [x + 10, c]]), [x + 19, c - 8], [x + 19, c + 8], ...spline([[x + 10, c], [x - 2, c + 8], [x - 16, c]])], '#8fb8e8', 52, 'Fish on the sign'); S.dots([[x - 8, c - 1]], { z: 53, say: 'Fish eye' }); } else { C(S, x, c, 9, 9, '#f590b0', 52, 'Sweet on the sign'); [-1, 1].forEach((s, i) => P(S, [[x + s * 9, c], [x + s * 19, c - 7], [x + s * 19, c + 7]], '#f590b0', 52, i ? undefined : 'Wrapper ends')); } };
const MO = (p, cols) => ({ extras: ['a round tree', 'two trees', 'bushes', 'flowers', 'birds', 'a cloud', 'a sunny sky', 'a pine tree'], cols, p });
[['bakery', 'loaf'], ['cafe', 'cup'], ['bookshop', 'book'], ['flower shop', 'flower'], ['fish shop', 'fish'], ['sweet shop', 'sweet']].forEach(([kind, icon]) => family(M, kind, 6, 'A big window, a striped awning and a sign make a shop.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h, dx = a + (p.dp > 0 ? p.w - 36 : 36);
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Shop walls', 'A box.');
  if (p.top === 0) R(S, a - 8, t - 14, p.w + 16, 16, p.roof, 30, 'Roof ledge'); else if (p.top === 1) P(S, [[a - 12, t + 3], [200, t - 60], [b + 12, t + 3]], p.roof, 30, 'Roof', 'A triangle.'); else P(S, [[a, t + 3], [a + 22, t - 16], ...dome(200, t - 14, 56, 36), [b - 22, t - 16], [b, t + 3]], p.wall, 30, 'Curly shop front', 'Step up and round over.');
  sign(S, 200, G - 134, p.w * .62, WALL.Cream, icon);
  const ay = G - 100;
  range(p.st).forEach(i => { const x = a - 6 + (p.w + 12) * i / p.st, w = (p.w + 12) / p.st; P(S, [[x + 4, ay], [x + w - 4 + (i === p.st - 1 ? 4 : 4), ay], [x + w, ay + 18], ...ell(x + w / 2, ay + 18, w / 2, 9, 0, 90, 180), [x, ay + 18]], i % 2 ? WALL.White : p.door, 55, i ? undefined : 'Striped awning', 'Stripes with a round bottom edge.'); });
  door(S, dx, 34, 62, p.ds, 45, G, p.door);
  const wa = p.dp > 0 ? a + 12 : dx + 28, ww = p.w - 70; R(S, wa, G - 66, ww, 48, GLASS, 40, 'Shop window', 'A wide box.');
  range(p.pn).forEach(i => L(S, [[wa + ww * (i + 1) / (p.pn + 1), G - 66], [wa + ww * (i + 1) / (p.pn + 1), G - 18]], 41, i ? undefined : 'Window bars', 'Upright lines.'));
  if (p.h > 180) grid(S, a + 8, t + 6, p.w - 16, G - 140 - t, p.n, 1, p.ws, { name: 'Upstairs windows' });
  return [a, b, dx];
}, MO({ w: [180, 200, 220], h: [150, 190, 220], top: [0, 1, 2], st: [5, 6, 7], dp: [-1, 1], pn: [0, 1, 2], n: [2, 3, 4], ws: WS2, ds: ['plain', 'arch'] })));
family(M, 'castle', 14, 'The square notches along the top are called battlements.', (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  const crown = (x, y, w, n) => { const u = w / (2 * n - 1), o = [[x, y + 3], [x, y - 14]]; range(n).forEach(i => { o.push([x + 2 * i * u + u, y - 14]); if (i < n - 1) o.push([x + 2 * i * u + u, y], [x + 2 * i * u + 2 * u, y], [x + 2 * i * u + 2 * u, y - 14]); }); o.push([x + w, y + 3]); return o; };
  ground(S);
  if (p.keep) { R(S, 160, t - p.keep, 80, p.keep + 4, p.wall, 10, 'Middle keep', 'A tall box behind the wall.'); P(S, crown(160, t - p.keep, 80, 3), p.wall, 12, 'Keep battlements'); win(S, 188, t - p.keep + 16, 24, 34, 'arch', 40, 'Keep window'); flag(S, 200, t - p.keep - 14, 40, p.door); }
  R(S, a, t, p.w, p.h, p.wall, 20, 'Castle wall', 'A wide box.'); P(S, crown(a, t, p.w, p.n), p.wall, 22, 'Battlements', 'Up, across, down, across.');
  [a - p.tw + 8, b - 8].forEach((x, i) => { R(S, x, G - p.th, p.tw, p.th, p.wall, 30, i ? 'Right tower' : 'Left tower', 'A tall box.'); if (p.cap) { P(S, [[x - 8, G - p.th + 3], [x + p.tw / 2, G - p.th - p.sp], [x + p.tw + 8, G - p.th + 3]], p.roof, 32, i ? 'Right tower roof' : 'Left tower roof', 'A pointed cone.'); flag(S, x + p.tw / 2, G - p.th - p.sp + 3, 30, p.door); } else P(S, crown(x - 4, G - p.th, p.tw + 8, 3), p.wall, 32, i ? 'Right tower battlements' : 'Left tower battlements'); range(p.tn).forEach(j => win(S, x + p.tw / 2 - 8, G - p.th + 20 + j * 62, 16, 34, p.slit, 40, i || j ? undefined : 'Tower windows')); });
  door(S, 200, p.dw, p.h * .68, 'arch', 45, G, WOOD);
  range(3).forEach(i => L(S, [[200 - p.dw / 2 + p.dw * (i + 1) / 4, G - p.h * .68 + p.dw * .2], [200 - p.dw / 2 + p.dw * (i + 1) / 4, G]], 47, i ? undefined : 'Gate planks', 'Upright lines.', .7));
  [-1, 1].forEach((s, i) => win(S, 200 + s * (p.w + p.dw) / 4 - 9, t + 26, 18, 28, p.slit, 40, i ? undefined : 'Wall windows'));
  if (p.moat) [8, 20].forEach((d, k) => L(S, range(61).map(i => [a - p.tw + i * (p.w + 2 * p.tw) / 60, G + d + 4 * Math.sin(i * .9)]), 90, k ? undefined : 'Moat water', 'Wavy lines.'));
  return [a - p.tw + 8, b + p.tw - 8, 200];
}, { extras: ['birds', 'a cloud', 'a sunny sky', 'bushes', 'flowers'], cols: ['Grey', 'Cream', 'White', 'Brown', 'Pink', 'Yellow'], p: { w: [150, 180, 200], h: [110, 130, 150], tw: [56, 66], th: [200, 230, 260], cap: [0, 1], sp: [60, 85], keep: [0, 70, 100], n: [4, 5, 6], tn: [1, 2], dw: [46, 60], moat: [0, 1], slit: ['arch', 'bars', 'cross'] } });
family(M, 'lighthouse', 10, 'The sides lean in as they go up.', (S, p) => {
  const t = G - p.h, hw = y => p.tw / 2 + (p.bw - p.tw) / 2 * (y - t) / p.h;
  ground(S); P(S, [[200 - p.bw / 2, G], [200 - p.tw / 2, t], [200 + p.tw / 2, t], [200 + p.bw / 2, G]], WALL.White, 20, 'Tower', 'Two leaning sides.');
  range(p.st).forEach(i => { const y0 = t + p.h * (2 * i + 1) / (2 * p.st + 1), y1 = t + p.h * (2 * i + 2) / (2 * p.st + 1); P(S, [[200 - hw(y0), y0], [200 + hw(y0), y0], [200 + hw(y1), y1], [200 - hw(y1), y1]], p.wall, 22, i ? undefined : 'Stripes', 'Bands across the tower.'); });
  R(S, 200 - p.tw / 2 - 10, t - 10, p.tw + 20, 12, p.roof, 30, 'Gallery deck', 'A thin box.');
  R(S, 200 - p.tw / 2 + 8, t - 46, p.tw - 16, 38, GOLD, 25, 'Lamp room', 'A small glass box.'); L(S, [[200, t - 46], [200, t - 8]], 26, 'Lamp bar');
  P(S, p.cap ? [[200 - p.tw / 2 + 2, t - 44], ...dome(200, t - 46, p.tw / 2 - 2, 28), [200 + p.tw / 2 - 2, t - 44]] : [[200 - p.tw / 2 + 1, t - 44], [200, t - 82], [200 + p.tw / 2 - 1, t - 44]], p.roof, 32, 'Lamp roof');
  if (p.beam) [-1, 1].forEach((s, i) => [-18, 0, 18].forEach((d, j) => L(S, [[200 + s * (p.tw / 2 + 12), t - 28 + d * .4], [200 + s * (p.tw / 2 + 70), t - 28 + d * 1.5]], -100, i || j ? undefined : 'Light beams', 'Lines shooting out.', .7)));
  range(p.wn).forEach(i => win(S, 190, t + 24 + i * (p.h - 100) / p.wn, 20, 26, p.ws, 40, i ? undefined : 'Windows'));
  door(S, 200, 30, 46, 'arch', 45, G, p.door);
  if (p.hs) { const s = p.hs, x = s > 0 ? 200 + p.bw / 2 - 8 : 200 - p.bw / 2 - 72; R(S, x, G - 62, 80, 62, p.wall, 10, 'Keeper house', 'A small box.'); P(S, [[x - 8, G - 59], [x + 40, G - 98], [x + 88, G - 59]], p.roof, 11, 'House roof'); win(S, x + (s > 0 ? 40 : 16), G - 46, 24, 24, 'cross', 40, 'House window'); }
  if (p.rock) P(S, [[200 - p.bw, G + 30], ...spline([[200 - p.bw, G + 12], [200 - p.bw * .5, G - 8], [200, G - 2], [200 + p.bw * .6, G - 10], [200 + p.bw, G + 14]]), [200 + p.bw, G + 30]], '#aeb4ba', 70, 'Rocks', 'A lumpy shape at the bottom.');
  return [200 - p.bw / 2 - (p.hs < 0 ? 72 : 0), 200 + p.bw / 2 + (p.hs > 0 ? 72 : 0), 200];
}, { extras: ['birds', 'a cloud', 'a sunny sky'], cols: ['Red', 'Blue', 'Green', 'Orange', 'Teal', 'Purple'], p: { h: [230, 265, 300], bw: [110, 130], tw: [60, 74], st: [2, 3, 4], cap: [0, 1], beam: [0, 1], wn: [1, 2, 3], hs: [-1, 0, 1], rock: [0, 1], ws: ['round', 'plain', 'arch'] } });
family(M, 'windmill', 10, 'Draw the four sails last, in the shape of an X.', (S, p) => {
  const t = G - p.h;
  ground(S); P(S, [[200 - p.bw / 2, G], [200 - p.tw / 2, t], [200 + p.tw / 2, t], [200 + p.bw / 2, G]], p.wall, 20, 'Mill tower', 'Two leaning sides.');
  P(S, [[200 - p.tw / 2 - 8, t + 3], ...(p.cap ? dome(200, t, p.tw / 2 + 8, 40) : [[200, t - 50]]), [200 + p.tw / 2 + 8, t + 3]], p.roof, 30, 'Cap');
  door(S, 200, 32, 52, p.ds, 45, G, p.door); win(S, 188, G - 100, 24, 26, p.ws, 40, 'Window');
  range(4).forEach(i => { const a = p.rot + i * 90, q = (l, o) => { const [x, y] = polar(200, t - 4, a, l); return [x + Math.cos(a * DEG) * o, y + Math.sin(a * DEG) * o]; }; L(S, [[200, t - 4], q(p.sl, 0)], 62, `Sail ${i + 1}: the arm`, 'A line out from the middle.'); P(S, [q(30, 0), q(p.sl, 0), q(p.sl, p.sw), q(30, p.sw)], WALL.Cream, 60, `Sail ${i + 1}: the frame`, 'A long thin box.'); range(p.bars).forEach(k => L(S, [q(30 + (p.sl - 30) * (k + 1) / (p.bars + 1), 0), q(30 + (p.sl - 30) * (k + 1) / (p.bars + 1), p.sw)], 61, k ? undefined : `Sail ${i + 1}: the slats`, '', .7)); });
  C(S, 200, t - 4, 9, 9, p.door, 65, 'Hub', 'A small circle.');
  return [200 - p.bw / 2, 200 + p.bw / 2, 200];
}, MO({ h: [200, 230, 260], bw: [130, 150], tw: [70, 86], cap: [0, 1], rot: [20, 45, 70], sl: [110, 130], sw: [24, 32], bars: [3, 4, 5], ws: ['round', 'cross', 'arch'], ds: ['arch', 'plain'] }));
/* civic buildings */
const civic = (kind, n, tip, extraParts, pp) => family(M, kind, n, tip, (S, p) => {
  const a = 200 - p.w / 2, b = a + p.w, t = G - p.h;
  ground(S); R(S, a, t, p.w, p.h, p.wall, 20, 'Main building', 'A wide box.');
  const skip = extraParts(S, p, a, b, t) || clearOf(200, 44, G - 66);
  grid(S, a + 8, t + 10, p.w - 16, p.h - 26, p.n, p.fl, p.ws, { skip });
  return [a, b, 200];
}, MO({ w: [210, 235, 260], h: [130, 150, 170], n: [4, 5, 6], fl: [2, 3], ws: WS2, ...pp }));
civic('school', 7, 'A clock in the middle and rows of matching windows.', (S, p, a, b, t) => {
  if (p.top) P(S, [[a - 10, t + 3], [a + 30, t - 40], [b - 30, t - 40], [b + 10, t + 3]], p.roof, 30, 'Roof'); else R(S, a - 8, t - 12, p.w + 16, 14, p.roof, 30, 'Roof ledge');
  R(S, 162, t - p.tw, 76, G - t + p.tw, p.wall, 35, 'Middle section', 'A box up the middle.'); P(S, [[154, t - p.tw + 3], [200, t - p.tw - 42], [246, t - p.tw + 3]], p.roof, 36, 'Middle roof');
  C(S, 200, t - p.tw + 26, 17, 17, WALL.White, 40, 'Clock'); L(S, [[200, t - p.tw + 15], [200, t - p.tw + 26], [209, t - p.tw + 29]], 41, 'Clock hands');
  flag(S, 200, t - p.tw - 40, 36); door(S, 200, 48, 66, p.ds, 45, G, p.door);
  grid(S, 166, t - p.tw + 50, 68, G - t + p.tw - 130, 2, 1, p.ws, { name: 'Middle windows' });
  return (u, v) => v > 158 && u < 242;
}, { top: [0, 1], tw: [40, 60], ds: ['double', 'arch'] });
civic('town hall', 7, 'Columns and a clock make it look important.', (S, p, a, b, t) => {
  R(S, a - 10, t - 12, p.w + 20, 14, STONE, 30, 'Roof ledge');
  R(S, 172, t - p.tw, 56, p.tw, p.wall, 25, 'Clock tower', 'A box on the roof.'); P(S, [[166, t - p.tw + 3], ...dome(200, t - p.tw, 34, p.dm), [234, t - p.tw + 3]], p.roof, 28, 'Dome'); C(S, 200, t - p.tw + 28, 18, 18, WALL.White, 40, 'Clock'); L(S, [[200, t - p.tw + 16], [200, t - p.tw + 28], [208, t - p.tw + 32]], 41, 'Clock hands');
  flag(S, 200, t - p.tw - p.dm, 28);
  P(S, [[146, G - 96], [200, G - 130], [254, G - 96]], STONE, 55, 'Porch gable', 'A triangle over the door.'); R(S, 148, G - 98, 104, 10, STONE, 56);
  [154, 172, 218, 236].forEach((x, i) => R(S, x, G - 90, 10, 90, STONE, 57, i ? undefined : 'Porch columns', 'Thin upright boxes.'));
  door(S, 200, 30, 62, p.ds, 45, G, p.door);
  return (u, v, bot) => bot > G - 132 && v > 142 && u < 258;
}, { tw: [60, 80], dm: [28, 45], ds: ['double', 'arch'] });
civic('fire station', 6, 'Big doors, wide enough for a fire engine.', (S, p, a, b, t) => {
  R(S, a - 8, t - 14, p.w + 16, 16, p.roof, 30, 'Roof ledge'); const x = p.sd > 0 ? b - 56 : a + 6; R(S, x, t - p.tw, 50, p.tw, p.wall, 25, 'Lookout tower'); P(S, [[x - 6, t - p.tw + 3], [x + 25, t - p.tw - 32], [x + 56, t - p.tw + 3]], p.roof, 28, 'Tower roof'); win(S, x + 13, t - p.tw + 14, 24, 26, 'arch', 40, 'Lookout window');
  range(p.dn).forEach(i => { const w = (p.w - 20) / p.dn, dx = a + 10 + i * w; P(S, [[dx + 4, G + 2], [dx + 4, G - 58], ...dome(dx + w / 2, G - 58, w / 2 - 4, 16), [dx + w - 4, G + 2]], '#d9483b', 45, i ? undefined : 'Engine doors', 'Arched boxes.'); [20, 40].forEach((u, k) => L(S, [[dx + 4, G - u], [dx + w - 4, G - u]], 46, i || k ? undefined : 'Door stripes', '', .7)); });
  return (u, v, bot) => bot > G - 84;
}, { tw: [55, 75, 95], sd: [-1, 1], dn: [2, 3], fl: [1] });
civic('library', 6, 'A triangle on columns over the door.', (S, p, a, b, t) => {
  P(S, [[a - 12, t + 3], [200, t - p.ph], [b + 12, t + 3]], p.roof, 30, 'Roof', 'A low triangle.'); C(S, 200, t - p.ph * .4, 14, 14, GOLD, 40, 'Round emblem'); 
  range(3).forEach(i => R(S, 150 - i * 8, G - 10 + i * 0 - (2 - i) * 9, 100 + i * 16, 11, STONE, 60 - (2 - i), i ? undefined : 'Front steps'));
  R(S, 148, G - 108, 104, 14, STONE, 50, 'Entrance beam'); range(p.cn).forEach(i => R(S, 152 + i * 88 / (p.cn - 1), G - 95, 9, 67, STONE, 48, i ? undefined : 'Columns'));
  door(S, 200, 28, 56, p.ds, 45, G - 28, p.door);
  return (u, v, bot) => bot > G - 112 && v > 144 && u < 256;
}, { ph: [50, 70, 85], cn: [4, 6], ds: ['double', 'arch'] });
civic('train station', 6, 'A big arch, a clock and tracks out front.', (S, p, a, b, t) => {
  P(S, [[a - 8, t + 3], [a + 8, t - 24], [b - 8, t - 24], [b + 8, t + 3]], p.roof, 30, 'Roof');
  P(S, [[136, G + 2], [136, t + 8], ...dome(200, t + 8, 64, p.ar), [264, t + 8], [264, G + 2]], p.wall, 35, 'Great arch', 'A tall rounded front.');
  C(S, 200, t - p.ar * .45, 19, 19, WALL.White, 40, 'Clock'); L(S, [[200, t - p.ar * .45 - 13], [200, t - p.ar * .45], [209, t - p.ar * .45 + 4]], 41, 'Clock hands');
  P(S, [[152, G + 2], [152, G - 56], ...dome(200, G - 56, 48, 34), [248, G - 56], [248, G + 2]], '#5d6b7a', 45, 'Entrance', 'An arch inside the arch.');
  [16, 34].forEach((d, i) => L(S, [[a - 20, G + d], [b + 20, G + d]], 90, i ? undefined : 'Rails', 'Two level lines.')); for (let x = a - 10, i = 0; x < b + 20; x += 22, i++) L(S, [[x, G + 10], [x - 6, G + 40]], 89, i ? undefined : 'Sleepers', 'Short slanted lines.');
  return (u, v) => v > 130 && u < 270;
}, { ar: [70, 90, 105] });
civic('bank', 4, 'Strong columns and a flat heavy roof.', (S, p, a, b, t) => {
  P(S, [[a - 14, t + 3], [200, t - p.ph], [b + 14, t + 3]], STONE, 30, 'Gable'); C(S, 200, t - p.ph * .38, 15, 15, GOLD, 40, 'Big coin'); L(S, ell(200, t - p.ph * .38, 8, 8), 41, 'Coin ring');
  R(S, a - 10, t, p.w + 20, 16, STONE, 50, 'Beam'); range(p.cn).forEach(i => R(S, a + 10 + i * (p.w - 36) / (p.cn - 1), t + 15, 16, G - t - 13, STONE, 48, i ? undefined : 'Columns'));
  R(S, a - 16, G - 8, p.w + 32, 12, STONE, 60, 'Step'); door(S, 200, 34, 62, 'double', 45, G - 6, p.door);
  return clearOf(200, 40, G - 70);
}, { ph: [50, 75], cn: [4, 6] });
civic('museum', 4, 'A huge dome on a long building.', (S, p, a, b, t) => {
  R(S, a - 10, t - 12, p.w + 20, 14, STONE, 30, 'Roof ledge'); R(S, 152, t - 36, 96, 26, p.wall, 25, 'Base of the dome'); P(S, [[144, t - 34], ...dome(200, t - 36, 56, p.dm), [256, t - 34]], p.roof, 28, 'Great dome'); R(S, 188, t - p.dm - 58, 24, 24, p.wall, 20, 'Little lantern'); P(S, [[184, t - p.dm - 56], ...dome(200, t - p.dm - 58, 16, 16), [216, t - p.dm - 56]], p.roof, 29, 'Lantern cap');
  [-1, 0, 1].forEach((s, i) => L(S, spline([[200 + s * 8, t - 36 - p.dm], [200 + s * 26, t - 36 - p.dm * .65], [200 + s * 32, t - 36]]), 33, i ? undefined : 'Dome ribs', 'Curves from top to bottom.', .7));
  door(S, 200, 44, 72, 'arch', 45, G, p.door);
  return clearOf(200, 44, G - 72);
}, { dm: [55, 75] });

const list = OUT.slice();
globalThis.BUILDINGS = list;
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...list);
}

;return FLOWERS; });
