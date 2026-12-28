/* made by build.js; change the original file instead */
PACK("funny", () => {
const FLOWERS = [];
/* 500 funny drawings for Harmony Draws Everything.
   Put this file in the folder of the app (games/learn-to-draw) and run: node build.js
   Every drawing is one row in the list JOKES near the end. A row is:  name | who mood pose, and what they wear, hold, sit in or say
   Produced by Jack Orville Rose Jr. */
(() => {
const INK = '#2b2b3a', WHITE = '#ffffff', PINK = '#ff9db0', RED = '#e8505b', GOLD = '#ffcf40', WOOD = '#c98f58', GREY = '#c3c9d1', SKY = '#a9dcf5', LEAF = '#6cbf6a', CREAM = '#fff3d6';
const ci = (x, y, rx, ry = rx) => ell(x, y, rx, ry), sm = (P, n = 7) => loop(P, n), re = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], cl = P => [...P, P[0]], sp = (P, n = 8) => spline(P, n);
const sy = half => sm([...half, ...half.filter(p => p[0]).reverse().map(([a, b]) => [-a, b])]);
const st = (x, y, R, n = 5, q = .45) => range(2 * n + 1).map(i => polar(x, y, i * 180 / n, i % 2 ? R * q : R));
const he = (x, y, r) => range(41).map(i => { const t = i / 40 * Math.PI * 2; return [x + r * Math.sin(t) ** 3, y - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * r / 16]; });
const rr = (x0, y0, x1, y1, r) => [...ell(x1 - r, y0 + r, r, r, 0, 0, 90), ...ell(x1 - r, y1 - r, r, r, 0, 90, 90), ...ell(x0 + r, y1 - r, r, r, 0, 180, 90), ...ell(x0 + r, y0 + r, r, r, 0, 270, 90), [x1 - r, y0]];
const mixc = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), t)).toString(16).padStart(2, '0')).join('');
const dk = (c, t = .2) => mixc(c, '#2a1c3a', t), pl = (c, t = .5) => mixc(c, '#ffffff', t);

/* ---------- the paper: a higher layer hides the lines underneath it ---------- */
function Page() {
  const items = [], steps = []; let cur, layer = 0;
  const add = o => { o.z = layer * 1000 + items.length; items.push(o); if (!o.wash) cur.it.push(o); };
  return {
    step(say, hint = '') { steps.push(cur = { say, hint, it: [] }); }, z(n) { layer = n; }, shape(pts, fill, w) { add({ pts, fill, w }); }, line(pts, w) { add({ pts, w }); }, dot(p, w) { add({ dot: p, w }); }, wash(pts, fill) { add({ pts, fill, wash: 1 }); },
    finish() {
      const solids = items.filter(o => o.fill).sort((a, b) => a.z - b.z); solids.forEach(o => o.bb = bbox(o.pts));
      const seen = (z, x, y) => !solids.some(o => o.z > z && x > o.bb[0] && x < o.bb[2] && y > o.bb[1] && y < o.bb[3] && inside(o.pts, x, y));
      const draw = o => {
        if (o.dot) return seen(o.z, ...o.dot) ? [{ d: `M${r1(o.dot[0])} ${r1(o.dot[1])}l.1 .1`, l: 3, w: o.w, dot: true }] : [];
        const segs = []; let run = null, prev = o.pts[0];
        o.pts.forEach((b, i) => { const a = prev, n = i ? Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.5)) : 1; for (let j = 1; j <= n; j++) { const q = [lerp(a[0], b[0], j / n), lerp(a[1], b[1], j / n)]; if (seen(o.z, ...q)) { if (!run) segs.push(run = []); if (j === n || run.length < 1 || !seen(o.z, lerp(a[0], b[0], (j + 1) / n), lerp(a[1], b[1], (j + 1) / n))) run.push(q); } else run = null; } prev = b; });
        return segs.filter(s => s.length > 1 && len(s) > 2).map(s => ({ d: 'M' + s.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L'), l: Math.max(3, len(s)), w: o.w }));
      };
      return { steps: steps.map(s => ({ say: s.say, hint: s.hint, guide: false, lines: s.it.flatMap(draw) })).filter(s => s.lines.length), fills: solids.map(o => ({ d: 'M' + o.pts.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L') + 'Z', c: o.fill })), grads: [] };
    }
  };
}
/* a pen that draws somewhere on the page, at some size and tilt. Everything below is drawn with its feet at 0,0 and up is minus */
const pen = (P, x, y, s = 1, rot = 0, base = 0, py = -120) => {
  const c = Math.cos(rot * DEG), n = Math.sin(rot * DEG), t = ([u, v]) => { const b = v - py; return [x + (u * c - b * n) * s, y + (u * n + b * c + py) * s]; }, w = .55 + .4 * Math.min(1.2, s);
  return { t, s: (p, f, k = 1) => P.shape(p.map(t), f, k * w), l: (p, k = 1) => P.line(p.map(t), k * w), d: (u, v, k = 2.4) => P.dot(t([u, v]), k * w), wash: (p, f) => P.wash(p.map(t), f), step: P.step, z: n => P.z(base + n) };
};

/* ---------- capital letters, each made of straight strokes ---------- */
const GLYPH = { A: '06 20 46;14 34', B: '33 03 00 30 41 42 33 44 45 36 06 03', C: '41 30 10 01 05 16 36 45', D: '00 06 26 44 42 20 00', E: '40 00 06 46;03 33', F: '40 00 06;03 33', G: '41 30 10 01 05 16 36 45 43 23', H: '00 06;40 46;03 43', I: '00 06', J: '40 45 36 16 05', K: '00 06;40 03 46', L: '00 06 46', M: '06 00 23 40 46', N: '06 00 46 40', O: '10 30 41 45 36 16 05 01 10', P: '06 00 30 41 42 33 03', Q: '10 30 41 45 36 16 05 01 10;24 46', R: '06 00 30 41 42 33 03;23 46', S: '41 30 10 01 02 13 33 44 45 36 16 05', T: '00 40;20 26', U: '00 05 16 36 45 40', V: '00 26 40', W: '00 16 23 36 40', X: '00 46;40 06', Y: '00 23 40;23 26', Z: '00 40 06 46', 0: '10 30 41 45 36 16 05 01 10', 1: '01 10 16', 2: '01 10 30 41 42 06 46', 3: '01 10 30 41 42 33 44 45 36 16 05;13 33', 4: '36 30 04 44', 5: '40 00 02 32 43 45 36 06', 6: '40 10 02 05 16 36 45 44 33 03', 7: '00 40 16', 8: '13 02 01 10 30 41 42 33 44 45 36 16 05 04 13 33', 9: '06 36 44 41 30 10 01 02 13 43', '!': '00 04;06', '?': '01 10 30 41 42 23 24;26', '.': '06', ',': '15 07', "'": '00 01', '-': '03 23', ':': '02;05', '+': '03 43;21 25', '=': '02 42;04 44', '%': '40 06;00;46', '/': '40 06', $: '41 30 10 01 02 13 33 44 45 36 16 05;20 26' };
const GW = { I: 0, '!': 0, '.': 0, "'": 0, ':': 0, ',': 1, '-': 2, 1: 1, ' ': 1.6 }, gw = ch => GW[ch] ?? 4, tw = s => [...s].reduce((a, ch) => a + gw(ch) + 1.7, -1.7);
/* breaks the words into lines that fit the box as large as they can be */
function fitText(s, W, H, max = 4) {
  const words = s.split(' '); let best = null;
  for (let n = 1; n <= Math.min(4, words.length); n++) for (let lim = 4; lim < 160; lim += 3) { const L = ['']; for (const w of words) { const k = L.length - 1, t = L[k] ? L[k] + ' ' + w : w; if (tw(t) > lim && L[k]) L.push(w); else L[k] = t; } if (L.length !== n) continue; const u = Math.min(max, W / Math.max(...L.map(tw)), H / (n * 8.6 - 2.6)); if (!best || u > best.u) best = { u, L }; }
  return best;
}
const write = (A, s, x, y, W, H, max, k = 1) => { const { u, L } = fitText(s, W, H, max); L.forEach((t, i) => { let X = x - tw(t) * u / 2; const Y = y + (i - (L.length - 1) / 2) * 8.6 * u - 3 * u; for (const ch of t) { for (const q of (GLYPH[ch] || '').split(';')) { if (!q) continue; const p = q.split(' ').map(a => [X + a[0] * u, Y + a[1] * u]); p.length > 1 ? A.l(p, k) : A.d(p[0][0], p[0][1], k * 1.7); } X += (gw(ch) + 1.7) * u; } }); };

/* ---------- faces: [eyes, mouth, eyebrows, extra] ---------- */
const MOOD = { happy: ['open', 'smile'], grumpy: ['half', 'frown', 'cross'], smug: ['half', 'smirk', 'up'], shocked: ['wide', 'oh', 'up'], sleepy: ['shut', 'tiny'], panic: ['wide', 'scream', 'worry', 'sweat'], sad: ['down', 'frown', 'worry', 'tear'], dizzy: ['swirl', 'wobble'], deadpan: ['half', 'flat'], laugh: ['joy', 'grin'], shifty: ['side', 'flat'], love: ['heart', 'smile', '', 'blush'], proud: ['joy', 'smile', 'up', 'blush'], grit: ['wide', 'teeth', 'cross', 'sweat'], silly: ['derp', 'tongue'], evil: ['half', 'teeth', 'cross'], awkward: ['side', 'teeth', 'worry', 'sweat'], star: ['star', 'grin'], wink: ['wink', 'smirk'], out: ['x', 'tongue'], zen: ['shut', 'smile'], cry: ['shut', 'scream', 'worry', 'tears'], sus: ['narrow', 'flat', 'one'], tired: ['bags', 'flat'], excited: ['open', 'grin', 'up'] };
function face(A, m, k) {
  const [eyes, mouth, brow, extra] = MOOD[m] || MOOD.happy, { fy, g, f = 1, eyeY = fy } = k, R = 13 * f; A.z(3);
  A.step('The eyes', { half: 'Heavy lids: a straight line across the top.', wide: 'Big circles with tiny dots inside.', heart: 'Two little hearts.', star: 'Two little stars.', swirl: 'Round and round into the middle.', shut: 'Two curves, like tiny hammocks.', joy: 'Two curves, like tiny hills.', x: 'Two small crosses.', side: 'Both pupils slide to the same side.' }[eyes] || 'Keep them level.');
  [-1, 1].forEach(e => {
    const x = e * g, y = eyeY, q = eyes === 'wink' ? (e > 0 ? 'joy' : 'open') : eyes;
    if (q === 'joy' || q === 'shut') { const h = q === 'joy' ? -1 : 1; A.l(sp([[x - R * .85, y - h * 3 * f], [x, y + h * 6 * f], [x + R * .85, y - h * 3 * f]]), 1.6); }
    else if (q === 'x') { A.l([[x - 8 * f, y - 8 * f], [x + 8 * f, y + 8 * f]], 1.6); A.l([[x + 8 * f, y - 8 * f], [x - 8 * f, y + 8 * f]], 1.6); }
    else if (q === 'heart') A.s(he(x, y, R * 1.05), RED); else if (q === 'star') A.s(st(x, y, R * 1.2), GOLD);
    else {
      const r = q === 'wide' ? R * 1.2 : q === 'derp' ? R * (e > 0 ? 1.3 : .95) : R; A.s(ci(x, y, r, r * 1.08), WHITE);
      if (q === 'swirl') A.l(range(30).map(j => polar(x, y, j * 32 * e, j / 29 * r * .75)), .9);
      else { const [dx, dy] = { down: [0, .4], side: [.5, .05], derp: [e * -.45, e * .35], half: [.1, .22], bags: [0, .22], narrow: [.3, .1] }[q] || [0, .05], pr = q === 'wide' ? r * .2 : r * .42; A.s(ci(x + dx * r, y + dy * r, pr), INK, .5); if (pr > 4) A.wash(ci(x + dx * r + pr * .3, y + dy * r - pr * .35, pr * .3), WHITE); }
      if (q === 'half' || q === 'bags' || q === 'narrow') { const h = q === 'narrow' ? .1 : .18; A.s([...ell(x, y, r * 1.04, r * 1.12, 0, -80, 160), [x - r * 1.03, y - r * h]], k.lid || '#d8c8b8'); if (q !== 'half') A.l(sp([[x - r * .8, y + r * 1.3], [x, y + r * 1.55], [x + r * .8, y + r * 1.3]]), .8); }
    }
    if (brow) { const Y = y - R * 1.75, d = { cross: [-5, 5], up: [0, 0], worry: [4, -5], one: e > 0 ? [-6, -8] : [6, 6] }[brow]; brow === 'up' ? A.l(sp([[x - 9 * f, Y + 2], [x, Y - 4 * f], [x + 9 * f, Y + 2]]), 1.7) : A.l([[x + e * 10 * f, Y + d[0] * f], [x - e * 10 * f, Y + d[1] * f]], 1.9); }
  });
  if (k.muzzle) k.muzzle(mouth);
  if (!k.beak) {
    const y = k.my ?? fy + 27 * f, j = (k.mf ?? 1) * f, cu = (w, h) => A.l(sp([[-w * j, y], [0, y + h * j], [w * j, y]]), 1.4);
    A.step('The mouth', { smirk: 'One corner goes up.', flat: 'One straight line. Not impressed.', teeth: 'A box with lines in it.', tongue: 'Stick the tongue right out.', oh: 'A small oval.', scream: 'As wide as it goes.' }[mouth] || 'It sets the mood.');
    ({ smile: () => cu(17, 12), frown: () => { A.l(sp([[-15 * j, y + 9 * j], [0, y - 1], [15 * j, y + 9 * j]]), 1.4); }, tiny: () => cu(7, 5), flat: () => A.l([[-13 * j, y + 4], [13 * j, y + 4]], 1.5), smirk: () => A.l(sp([[-12 * j, y + 5], [4 * j, y + 8 * j], [17 * j, y - 4 * j]]), 1.5), wobble: () => A.l(range(19).map(i => [(-18 + i * 2) * j, y + 5 + Math.sin(i * .9) * 3.5 * j]), 1.4), oh: () => A.s(ci(0, y + 7 * j, 7 * j, 10 * j), '#7a2436'),
      grin: () => { A.s(cl([...sp([[-20 * j, y - 2], [0, y + 3 * j], [20 * j, y - 2]]), ...sp([[20 * j, y - 2], [12 * j, y + 18 * j], [-12 * j, y + 18 * j], [-20 * j, y - 2]])]), '#7a2436'); A.wash(ci(0, y + 14 * j, 8 * j, 4 * j), '#ff8fa3'); },
      scream: () => { A.s(sm([[-15 * j, y + 2], [0, y - 4 * j], [15 * j, y + 2], [16 * j, y + 20 * j], [0, y + 27 * j], [-16 * j, y + 20 * j]]), '#7a2436'); A.wash(ci(0, y + 20 * j, 9 * j, 5 * j), '#ff8fa3'); },
      teeth: () => { A.s(rr(-19 * j, y - 1, 19 * j, y + 14 * j, 5 * j), WHITE); A.l([[-19 * j, y + 6.5 * j], [19 * j, y + 6.5 * j]], .8); [-10, 0, 10].forEach(u => A.l([[u * j, y - 1], [u * j, y + 14 * j]], .8)); },
      tongue: () => { cu(17, 8); A.s(cl([[-1 * j, y + 7 * j], [-1 * j, y + 19 * j], ...sp([[-1 * j, y + 19 * j], [6 * j, y + 25 * j], [13 * j, y + 19 * j]]), [12 * j, y + 4 * j]]), '#ff8fa3'); } })[mouth]();
  }
  if (extra === 'blush') { A.step('Rosy cheeks', 'Two small ovals.'); [-1, 1].forEach(e => A.s(ci(e * (g + R * 1.3), fy + 17 * f, 7 * f, 4.5 * f), PINK, .5)); }
  if (extra === 'tear') { A.step('One sad tear', 'A drop with a point at the top.'); A.s(petal(g + 3, eyeY + R * .9, 180, 20 * f, 11 * f, { a: 1, b: .4 }), SKY); }
  if (extra === 'tears') { A.step('Fountains of tears', 'Two big curves of water.'); [-1, 1].forEach(e => { A.s(cl([...sp([[e * (g + 4), eyeY + 5], [e * (g + 38 * f), eyeY - 18 * f], [e * (g + 62 * f), eyeY + 34 * f]]), ...sp([[e * (g + 50 * f), eyeY + 36 * f], [e * (g + 34 * f), eyeY - 2 * f], [e * (g + 2), eyeY + 12]])]), SKY); }); }
  if (extra === 'sweat') { A.step('Drops of sweat', 'Flying off the head.'); const h = k.hw || 46; [[1, -4, 34], [1, 16, 62], [-1, 6, -46]].forEach(([e, d, a]) => A.s(petal(...[e * (h + 20), eyeY - 14 + d], a + 180, 15, 8, { a: 1, b: .4 }), SKY, .7)); }
}

/* ---------- animals made from one head and one body ---------- */
/* colour, second colour, tummy, ears, snout, tail, markings */
const BEAST = {
  cat: ['#f5a94e', '#d97f2b', '#fff0d9', 'point', 'cat', 'long', 'stripes'], blackcat: ['#7d799c', '#4f4b68', '#8b88a3', 'point', 'cat', 'long'], greycat: ['#b9c0cc', '#8d96a6', '#f1f3f7', 'point', 'cat', 'long', 'stripes'], dog: ['#d9a066', '#8f5a2f', '#fbe8cc', 'flop', 'dog', 'short', 'patch'], pug: ['#ecd0a2', '#4c4148', '#f8ead0', 'fold', 'pug', 'curl'], bear: ['#a8744a', '#7d5230', '#e2bd92', 'round', 'dog', ''], panda: ['#ffffff', '#3a3a48', '#ffffff', 'round', 'dog', '', 'panda'], koala: ['#a9b2bf', '#7c8696', '#eef0f4', 'fluffy', 'koala', ''],
  fox: ['#f08040', '#3c3340', '#fff1e0', 'point', 'fox', 'bush'], raccoon: ['#a3a7b3', '#4a4b5a', '#e6e8ee', 'point', 'fox', 'ring', 'mask'], pig: ['#ffb3c1', '#ee8ba0', '#ffd6de', 'tri', 'pig', 'curl'], cow: ['#ffffff', '#4a4350', '#ffe3e3', 'cow', 'cow', 'tuft', 'patches'], bunny: ['#efe4da', '#ffb9c6', '#ffffff', 'long', 'rodent', 'puff'], mouse: ['#c4b8c8', '#ffb9c6', '#f3ecf4', 'big', 'rodent', 'thin'], hamster: ['#f2c078', '#ffffff', '#ffffff', 'round', 'rodent', ''], beaver: ['#9c6a43', '#6c4527', '#d9ad80', 'round', 'rodent', 'paddle'], monkey: ['#a8714a', '#f3d2a8', '#f3d2a8', 'side', 'monkey', 'long'], sloth: ['#b89f84', '#6e5846', '#e9dac6', '', 'sloth', '', 'sloth'], hippo: ['#b3a4cf', '#8f7fb0', '#dcd2ec', 'tiny', 'cow', ''], elephant: ['#a9bccd', '#ffc2cc', '#cfdde8', 'fan', 'trunk', 'tuft'], llama: ['#f3e3c8', '#cfa877', '#fff8ea', 'long2', 'dog', 'puff', 'fluff'], goat: ['#f0ebe0', '#9d9384', '#ffffff', 'horn', 'goat', 'short'], tiger: ['#ff9f45', '#3a3340', '#fff4e2', 'round', 'cat', 'long', 'stripes'], lion: ['#ffcf6b', '#c97a2c', '#ffecc0', '', 'cat', 'tuft', 'mane'], unicorn: ['#ffffff', '#f7a8d8', '#fbf0ff', 'uni', 'cow', 'rainbow', 'mane2'], hedgehog: ['#f2d6b0', '#8a6a52', '#fff1dc', 'tiny', 'fox', '', 'spikes'], sheep: ['#4c4754', '#ffffff', '#ffffff', 'side2', 'dog', '', 'wool'], frog: ['#8ccf5a', '#5fa336', '#dff5bf', 'frog', 'none', ''], croc: ['#6fb56b', '#47894b', '#d6eebc', 'frog', 'croc', 'spike'], duck: ['#ffe066', '#ff9a3c', '#fff3b8', 'quiff', 'bill', 'puff'], chicken: ['#ffffff', '#ff9a3c', '#fff6e6', 'comb', 'beak', 'fan'], penguin: ['#3f4a66', '#ff9a3c', '#ffffff', '', 'beak', '', 'bib'], owl: ['#a37b58', '#ff9a3c', '#e9d3b2', 'tuft', 'beak', '', 'disc'], pigeon: ['#9aa7bd', '#ff8f70', '#c8d1e0', '', 'beak', 'fan', 'collar'], dino: ['#7cc7a2', '#f08a5d', '#dcf5e4', 'plates', 'croc', 'spike'], monster: ['#b48be0', '#7f57b3', '#dcc6f2', 'horn', 'none', 'spike', 'spots']
};
const EAR = {
  point: (A, c, d) => [-1, 1].forEach(e => { A.s(cl([[e * 22, -208], [e * 50, -250], [e * 60, -188]]), c[0]); A.s(cl([[e * 34, -212], [e * 48, -236], [e * 53, -200]]), PINK, .5); }), round: (A, c, p) => [-1, 1].forEach(e => { A.s(ci(e * 46, -212, 20), p.mark === 'panda' ? c[1] : c[0]); if (p.mark !== 'panda') A.s(ci(e * 46, -212, 11), pl(c[0], .4), .5); }), fluffy: (A, c) => [-1, 1].forEach(e => { A.s(scallop(e * 60, -204, 22, 9, 6), c[0]); A.s(ci(e * 58, -202, 13), '#f6cfd6', .5); }),
  big: (A, c) => [-1, 1].forEach(e => { A.s(ci(e * 58, -218, 33), c[0]); A.s(ci(e * 58, -218, 21), PINK, .5); }), tiny: (A, c) => [-1, 1].forEach(e => A.s(ci(e * 38, -220, 11), c[0])), tri: (A, c) => [-1, 1].forEach(e => A.s(cl([[e * 24, -212], [e * 54, -240], [e * 58, -196]]), c[1])), long: (A, c) => [-1, 1].forEach(e => { A.s(petal(e * 24, -204, e * 12, 88, 32, { a: .4, b: .4 }), c[0]); A.s(petal(e * 26, -210, e * 12, 66, 16, { a: .5, b: .4 }), PINK, .5); }), long2: (A, c) => [-1, 1].forEach(e => A.s(petal(e * 30, -206, e * 10, 52, 22, { a: .5, b: .7, bend: -e * 24 }), c[0])),
  cow: (A, c) => [-1, 1].forEach(e => { A.s(petal(e * 48, -196, e * 78, 38, 24, { a: .5, b: .6 }), c[1]); A.s(petal(e * 28, -214, e * 26, 30, 14, { a: .3, b: .9, bend: -e * 40 }), '#f2e2c0'); }), side: (A, c) => [-1, 1].forEach(e => { A.s(ci(e * 64, -176, 19), c[0]); A.s(ci(e * 64, -176, 11), c[1], .5); }), side2: (A, c) => [-1, 1].forEach(e => A.s(petal(e * 48, -182, e * 100, 36, 20, { a: .5, b: .5 }), c[0])), fan: (A, c) => [-1, 1].forEach(e => { A.s(sm([[e * 44, -212], [e * 92, -226], [e * 112, -182], [e * 88, -134], [e * 48, -146]]), c[0]); A.s(sm([[e * 56, -202], [e * 86, -210], [e * 98, -182], [e * 82, -150], [e * 58, -156]]), c[1], .5); }),
  horn: (A, c) => [-1, 1].forEach(e => { A.s(petal(e * 24, -212, e * 14, 44, 18, { a: .3, b: .9, bend: e * 50 }), '#e8dcc0'); A.s(petal(e * 50, -188, e * 104, 32, 17, { a: .5, b: .6 }), c[0]); }), uni: (A, c) => { [-1, 1].forEach(e => A.s(petal(e * 34, -208, e * 16, 32, 18, { a: .4, b: .8 }), c[0])); A.s(cl([[-11, -214], [2, -276], [13, -214]]), GOLD); A.l([[-7, -230], [9, -238]], .8); A.l([[-3, -246], [5, -252]], .8); }, frog: (A, c) => [-1, 1].forEach(e => A.s(ci(e * 30, -210, 23), c[0])), quiff: (A, c) => [-14, 4, 22].forEach(a => A.s(petal(0, -216, a, 27, 9, { a: .5, b: .6 }), c[0])), comb: A => [[-15, 15], [2, 19], [19, 14]].forEach(([x, r]) => A.s(ci(x, -222, r * .8, r), RED)), tuft: (A, c) => [-1, 1].forEach(e => A.s(cl([[e * 20, -212], [e * 52, -244], [e * 56, -192]]), dk(c[0]))), plates: (A, c) => [-1, 0, 1].forEach(i => A.s(cl([[i * 26 - 15, -210], [i * 28, -244 + Math.abs(i) * 8], [i * 26 + 15, -210]]), c[1])),
  flop: (A, c) => { A.z(4); [-1, 1].forEach(e => A.s(sm([[e * 40, -214], [e * 62, -204], [e * 74, -164], [e * 62, -142], [e * 50, -166]]), c[1])); }, fold: (A, c) => { A.z(4); [-1, 1].forEach(e => A.s(sm([[e * 30, -216], [e * 56, -210], [e * 60, -182], [e * 46, -190]]), c[1])); }
};
const TAIL = { long: (A, c) => tube(A, sp([[40, -44], [82, -34], [96, -74], [84, -104]], 8), 7, c[0]), short: (A, c) => A.s(petal(42, -56, 58, 40, 18, { a: .5, b: .7 }), c[0]), curl: (A, c) => A.l(range(26).map(j => [54 + Math.cos(j * .45) * (4 + j * .4), -62 + Math.sin(j * .45) * (4 + j * .4)]), 2), bush: (A, c) => { A.s(petal(38, -40, 62, 96, 44, { a: .7, b: .6, bend: -55 }), c[0]); A.s(petal(100, -86, 14, 32, 27, { a: .3, b: .7 }), WHITE); }, ring: (A, c) => { A.s(petal(38, -40, 62, 96, 40, { a: .6, b: .4, bend: -55 }), c[0]); [.45, .66, .86].forEach(t => { const p = axisAt(38, -40, 62, 96, -55, t, -17), q = axisAt(38, -40, 62, 96, -55, t, 17); A.l([p, q], 4); }); }, tuft: (A, c) => { A.l(sp([[42, -52], [76, -44], [88, -80]]), 2); A.s(petal(88, -78, 8, 26, 17, { a: .5, b: .6 }), c[1]); }, puff: (A, c) => A.s(scallop(54, -56, 13, 7, 4), pl(c[0], .5)), thin: A => A.l(sp([[40, -40], [78, -28], [92, -58], [112, -52]]), 1.8), paddle: (A, c) => { A.s(ell(82, -36, 42, 19, -18), c[1]); A.l([[56, -38], [106, -46]], .8); }, fan: (A, c) => [30, 56, 82].forEach(a => A.s(petal(38, -66, a, 54, 21, { a: .6, b: .4 }), c[0])), spike: (A, c) => A.s(sm([[36, -72], [70, -44], [112, -36], [74, -20], [36, -28]]), c[0]), rainbow: A => [RED, GOLD, '#6cc8f0'].forEach((q, i) => A.s(petal(40, -58 + i * 8, 62 + i * 18, 70, 18, { a: .5, b: .6, bend: 60 }), q)) };
const tube = (A, path, r, col) => { const side = w => path.map((q, j) => { const a = path[Math.max(0, j - 1)], b = path[Math.min(path.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [q[0] - (b[1] - a[1]) / l * w, q[1] + (b[0] - a[0]) / l * w]; }); const e = path[path.length - 1], p = path[path.length - 2], an = Math.atan2(e[0] - p[0], -(e[1] - p[1])) / DEG, L = side(-r), R = side(r), cap = ell(e[0], e[1], r, r, 0, an - 90, 180), o = [...L, ...cap, ...R.reverse()]; A.wash(o, col); A.l(o, 1); };
const billy = (A, c, m, y, W, wide) => { const open = ['grin', 'scream', 'oh', 'tongue', 'teeth'].includes(m); A.step(wide ? 'A big flat bill' : 'The beak', open ? 'Two parts, wide open.' : 'Keep it small and pointy.'); if (open) { A.s(sm([[-W * .7, y + 4], [W * .7, y + 4], [W * .45, y + 26], [-W * .45, y + 26]]), dk(c, .15)); A.wash(ci(0, y + 16, W * .4, 7), '#b03a4a'); } if (wide) { A.s(sm([[-W, y + 6], [-W * .5, y - 8], [0, y - 11], [W * .5, y - 8], [W, y + 6], [0, y + 12]]), c); [-5, 5].forEach(x => A.d(x, y - 3, 1.8)); if (!open) A.l(sp([[-W, y + 6], [0, y + (m === 'frown' ? -1 : 9)], [W, y + 6]]), .8); } else A.s(cl([[-W, y - 3], [0, y - 11], [W, y - 3], [0, y + 15]]), c); };
const SNOUT = {
  cat: (A, c) => { A.step('Nose and whiskers', 'A tiny triangle, then three whiskers each side.'); A.s(cl([[-6, -164], [6, -164], [0, -157]]), PINK); [-1, 1].forEach(e => [-5, 2, 9].forEach((d, i) => A.l([[e * 30, -158 + d * .6], [e * 68, -164 + d * 1.6]], .8))); return -151; }, dog: (A, c) => { A.step('A soft muzzle', 'An oval, with a dark nose on top.'); A.s(ci(0, -150, 28, 21), c[2]); A.s(ci(0, -164, 10, 7), INK); return -149; }, pug: (A, c) => { A.step('A squashed dark muzzle', 'Wide and flat.'); A.s(sm([[-32, -154], [-14, -170], [0, -166], [14, -170], [32, -154], [20, -134], [-20, -134]]), c[1]); A.s(ci(0, -164, 8, 5), INK); A.l(sp([[-14, -206], [0, -211], [14, -206]]), .9); A.wash(ci(0, -146, 19, 10), '#e6c9a0'); return -150; }, koala: (A) => { A.step('A long black nose', 'A tall oval.'); A.s(ci(0, -165, 11, 17), INK); return -144; }, fox: (A, c) => { A.step('A pointed snout', 'A small pale shape with a nose.'); A.s(sm([[-26, -160], [0, -168], [26, -160], [12, -138], [-12, -138]]), c[2]); A.s(ci(0, -164, 8, 6), INK); return -150; }, pig: (A, c) => { A.step('The snout', 'An oval with two holes.'); A.s(ci(0, -158, 20, 14), c[1]); [-7, 7].forEach(x => A.s(ci(x, -158, 3, 5), INK, .5)); return -139; },
  cow: (A, c, p) => { A.step('A great big nose', 'A wide oval with two nostrils.'); A.s(ci(0, -148, 42, 25), p.kind === 'cow' ? '#ffc4c9' : pl(c[0], .3)); [-16, 16].forEach(x => A.s(ci(x, -157, 4, 5), INK, .5)); return -145; }, rodent: (A, c) => { A.step('Nose and two big teeth', 'The teeth hang down.'); A.s(ci(0, -162, 6, 4.5), PINK); A.s(re(-7, -148, 0, -134), WHITE, .8); A.s(re(0, -148, 7, -134), WHITE, .8); return -150; }, monkey: (A, c) => { A.step('A pale muzzle', 'A wide oval with two dots.'); A.s(ci(0, -148, 40, 25), c[1]); [-5, 5].forEach(x => A.d(x, -161, 2.4)); return -149; }, sloth: (A, c) => { A.step('A small nose', 'A soft triangle.'); A.s(ci(0, -163, 10, 7), c[1]); return -149; }, trunk: (A, c) => { A.step('A curly trunk', 'Two lines side by side, with wrinkles.'); A.z(5); tube(A, sp([[0, -164], [-2, -132], [14, -110], [34, -118]], 7), 11, c[0]); [-150, -140, -130].forEach(y => A.l([[-9, y], [6, y + 1]], .8)); A.z(3); return -146; }, goat: (A, c) => { A.step('Muzzle and beard', 'The beard is a droopy point.'); A.s(petal(0, -136, 180, 32, 20, { a: .4, b: .9 }), c[1]); A.s(ci(0, -150, 24, 19), c[2]); A.s(ci(0, -161, 8, 5), INK); return -150; }, croc: (A, c) => { A.step('A long wide jaw', 'It pokes out past the cheeks.'); A.s(sm([[-52, -152], [-30, -166], [0, -168], [30, -166], [52, -152], [40, -132], [0, -126], [-40, -132]]), pl(c[0], .15)); [-12, 12].forEach(x => A.d(x, -160, 3)); return -148; }, none: () => -166
};
function beast(A, k, info) {
  const [a, b, tum, ear, snout, tail, mark] = BEAST[k], c = [a, b, tum], p = { mark, kind: k }, frog = ear === 'frog', bird = /bill|beak/.test(snout);
  A.z(0); A.step('The body', 'An egg shape, wide at the bottom.'); A.s(sy([[0, -146], [34, -134], [54, -84], [50, -38], [28, -22], [0, -18]]), mark === 'wool' ? WHITE : a);
  if (mark === 'wool') { A.step('Fluffy wool', 'Bumps all the way round.'); A.z(.2); A.s(scallop(0, -84, 60, 13, 11, { k: 1.05 }), WHITE); }
  else { A.step('The tummy', 'A smaller oval inside.'); A.z(.4); A.s(mark === 'bib' ? sy([[0, -136], [30, -110], [38, -70], [24, -34], [0, -28]]) : ci(0, -72, 33, 41), tum, .8); }
  if (tail) { A.step('The tail', 'It pokes out from behind.'); A.z(-2); TAIL[tail](A, c); }
  if (mark === 'spikes') { A.step('Lots of prickles', 'Zigzag all the way round, tucked behind.'); A.z(-1.8); A.s(fringe(0, -166, 66, 90, 22, { flat: .1 }), b); A.s(fringe(0, -84, 60, 82, 20, { flat: .1 }), b); }
  if (mark === 'mane') { A.step('A huge mane', 'A big wobbly ring behind the head.'); A.z(.6); A.s(scallop(0, -174, 78, 13, 13), b); }
  if (mark === 'mane2') { A.step('A flowing mane', 'Fat curls down one side.'); A.z(.6);[[-48, -212, RED], [-64, -182, GOLD], [-62, -148, '#6cc8f0']].forEach(([x, y, q]) => A.s(ci(x, y, 21), q)); }
  A.step('The head', 'A wide circle on top.'); A.z(1); A.s(ci(0, -174, k === 'pug' || k === 'hamster' ? 65 : 60, 50), a);
  if (EAR[ear]) { A.step({ plates: 'Bony plates', comb: 'A wobbly red comb', quiff: 'A little quiff', frog: 'Bumps for the eyes', uni: 'Ears and a golden horn', horn: 'Horns and ears' }[ear] || 'The ears', 'The same on both sides.'); A.z(frog ? 1.2 : .8); EAR[ear](A, c, p); if (frog) { A.z(1.3); A.wash(ci(0, -178, 57, 45), a); } }
  if (mark) {
    const M = { stripes: () => { [-16, 0, 16].forEach(x => A.l([[x, -222 + Math.abs(x) * .25], [x * .8, -205]], 2)); [-1, 1].forEach(e => [-108, -92].forEach(y => A.l([[e * 50, y + 14], [e * 38, y + 16]], 2))); }, patch: () => A.s(sm([[8, -206], [32, -208], [42, -186], [30, -166], [10, -172]]), b, .5), panda: () => [-1, 1].forEach(e => A.s(ell(e * 24, -182, 19, 23, e * 24), b)), sloth: () => { A.s(ci(0, -176, 48, 37), '#f3e6d2', .8); [-1, 1].forEach(e => A.s(ell(e * 28, -180, 17, 25, e * 52), b, .8)); [-16, 0, 16].forEach(x => A.l([[x, -222], [x * 1.3, -208]], 1.6)); }, mask: () => A.s(sm([[-52, -184], [-26, -202], [0, -190], [26, -202], [52, -184], [32, -160], [0, -170], [-32, -160]]), b), patches: () => { A.s(sm([[10, -214], [38, -208], [48, -184], [28, -168], [12, -184]]), b, .7); A.s(sm([[-50, -88], [-34, -100], [-28, -70], [-44, -56]]), b, .7); }, bib: () => A.s(sm([[0, -196], [26, -208], [44, -184], [30, -148], [0, -140], [-30, -148], [-44, -184], [-26, -208]]), WHITE, .8), disc: () => [-1, 1].forEach(e => A.s(ci(e * 23, -182, 26), tum, .8)), spots: () => [[-40, -200, 7], [44, -160, 6], [-46, -150, 5], [38, -206, 5]].forEach(([x, y, r]) => A.s(ci(x, y, r), b, .6)), collar: () => A.s(sm([[-40, -136], [0, -128], [40, -136], [36, -118], [0, -110], [-36, -118]]), '#7fcf9f', .8), wool: () => A.s(scallop(0, -212, 27, 8, 9, { k: .7 }), WHITE), fluff: () => A.s(scallop(0, -216, 21, 7, 8, { k: .8 }), a) }[mark];
    if (M) { A.step({ stripes: 'Stripes', panda: 'Dark eye patches', mask: 'A bandit mask', sloth: 'A pale face with dark eye patches', bib: 'A white face', disc: 'Round eye rings', wool: 'A woolly fringe', fluff: 'A fluffy fringe' }[mark] || 'Markings', 'Keep them loose.'); A.z(2); M(); }
  }
  Object.assign(info, { fy: frog ? -196 : -183, eyeY: frog ? -211 : -183, g: frog ? 30 : 23, f: k === 'owl' ? 1.25 : 1, ax: 42, ay: -118, top: frog ? -238 : -218, hw: frog ? 38 : 46, lx: 22, ly: -30, skin: /panda/.test(mark) ? b : mark === 'wool' ? a : a, foot: bird ? b : dk(a, .22), hose: bird, lid: mark === 'mask' || mark === 'panda' ? '#8d8d9e' : dk(a, .14), beak: bird, wing: bird, mf: snout === 'fox' || snout === 'dog' ? .75 : .9, belly: -74 });
  info.muzzle = m => { if (snout === 'bill') billy(A, b, m, -156, 34, 1); else if (snout === 'beak') billy(A, b, m, -160, 14); else info.my = SNOUT[snout](A, c, p); };
}

/* ---------- everybody else: food, things and odd animals ---------- */
const body = (A, say, hint, pts, col) => { A.z(1); A.step(say, hint); A.s(pts, col); A.z(1.5); };
const T = {
  /* food */
  potato(A) { body(A, 'A lumpy potato', 'Wobbly is good.', sm([[-8, -222], [40, -208], [62, -150], [70, -90], [38, -44], [-20, -40], [-62, -72], [-58, -130], [-50, -198]]), '#d9b077'); A.step('Spots', 'A few little marks.'); [[-38, -84], [42, -100], [34, -192], [-10, -62], [-40, -178]].forEach(([x, y]) => A.l([[x, y], [x + 6, y + 2]], 1.2)); return { fy: -156, g: 21, ax: 60, ay: -112, top: -218, lid: '#c29a60' }; },
  banana(A) { body(A, 'A bendy banana', 'Two curves that meet at each end.', sm([[-10, -238], [6, -238], [24, -196], [44, -140], [34, -78], [-4, -40], [-26, -44], [-34, -90], [-38, -150], [-24, -204]]), '#ffe04a'); A.step('Stalk and lines', 'A dark tip on top.'); A.s(re(-11, -250, 6, -234), '#8a6a2c'); A.l(sp([[-20, -86], [-24, -110], [-20, -122]]), .8); return { fy: -160, g: 17, f: .9, ax: 36, ay: -110, top: -240, hw: 26, lid: '#e8c42c' }; },
  avocado(A) { body(A, 'Half an avocado', 'A pear with a thick edge.', sy([[0, -230], [30, -210], [48, -150], [70, -90], [48, -46], [0, -36]]), '#4f8a3c'); A.step('The green inside', 'The same shape, smaller.'); A.s(sy([[0, -220], [22, -202], [38, -148], [58, -90], [40, -54], [0, -46]]), '#dcec94', .8); A.step('The stone', 'A round tummy.'); A.s(ci(0, -84, 27), '#9a6038'); A.wash(ci(-9, -94, 6), '#c48c5e'); return { fy: -160, g: 18, f: .95, ax: 60, ay: -112, top: -228, hw: 30, lid: '#b9cf70' }; },
  toast(A) { body(A, 'A slice of bread', 'A square with a puffy top.', sm([[-60, -216], [-20, -226], [20, -226], [60, -216], [70, -186], [56, -164], [58, -46], [0, -42], [-58, -46], [-56, -164], [-70, -186]], 8), '#c98a45'); A.step('The soft middle', 'The same shape inside.'); A.s(sm([[-52, -208], [0, -216], [52, -208], [58, -186], [46, -164], [48, -56], [0, -52], [-48, -56], [-46, -164], [-58, -186]], 8), '#fbdfa6', .8); return { fy: -156, g: 23, ax: 56, ay: -112, top: -222, hw: 54, lid: '#e6bf7c' }; },
  egg(A) { body(A, 'An egg', 'Narrow at the top.', sy([[0, -226], [38, -204], [64, -134], [60, -76], [34, -44], [0, -38]]), '#fff6e6'); return { fy: -146, g: 21, ax: 60, ay: -104, top: -224, hw: 36, lid: '#e9d9bd' }; },
  friedegg(A) { body(A, 'A runny egg white', 'A puddle shape.', sm([[-20, -224], [36, -214], [70, -176], [62, -130], [84, -90], [44, -46], [-10, -56], [-56, -42], [-78, -96], [-60, -140], [-72, -188]]), '#ffffff'); A.step('The yolk', 'A big round dome.'); A.s(ci(0, -138, 48), '#ffc93c'); return { fy: -148, g: 17, f: .85, ax: 66, ay: -110, top: -216, hw: 40, lid: '#f0ad20' }; },
  pickle(A) { body(A, 'A long pickle', 'A tall bean.', sy([[0, -238], [32, -224], [42, -150], [40, -76], [24, -42], [0, -36]]), '#7fb544'); A.step('Bumps', 'Tiny ovals everywhere.'); [[-26, -206], [24, -198], [-28, -100], [26, -84], [-8, -66], [14, -112], [2, -218], [-14, -124]].forEach(([x, y]) => A.s(ci(x, y, 4, 3), '#a5d468', .6)); return { fy: -164, g: 17, f: .92, ax: 38, ay: -116, top: -236, hw: 30, lid: '#699a34' }; },
  broccoli(A) { body(A, 'A thick stalk', 'Wider at the top.', cl([[-40, -160], [40, -160], [30, -44], [-30, -44]]), '#b6dc7c'); A.step('A bushy top', 'A cloud of bumps.'); A.z(2); A.s(scallop(0, -196, 60, 11, 14, { k: .7 }), '#4fa552'); [[-26, -204], [8, -214], [30, -194]].forEach(([x, y]) => A.l(ell(x, y, 11, 9, 0, -80, 160), .8)); return { fy: -122, g: 16, f: .85, ax: 34, ay: -100, top: -238, hw: 48, lid: '#9cc862' }; },
  carrot(A) { A.z(0); A.step('Leafy hair', 'Five long leaves.'); [-34, -16, 0, 16, 34].forEach(a => A.s(petal(0, -204, a, 58, 17, { a: .7, b: .6 }), LEAF)); body(A, 'A carrot', 'Wide shoulders and a pointed end.', sm([[-44, -196], [0, -212], [44, -196], [40, -130], [16, -52], [0, -34], [-16, -52], [-40, -130]]), '#ff9440'); A.step('Lines across', 'Short curves.'); [[-34, -112, 16], [16, -92, 14], [-14, -72, 12]].forEach(([x, y, w]) => A.l([[x, y], [x + w, y + 2]], .9)); return { fy: -162, g: 18, f: .95, ax: 36, ay: -122, top: -212, hw: 34, lx: 10, ly: -52, lid: '#e07826' }; },
  onion(A) { A.z(0); A.step('A sprout on top', 'Three thin leaves.'); [-16, 0, 16].forEach(a => A.s(petal(0, -204, a, 46, 11, {}), LEAF)); body(A, 'A round onion', 'It comes to a point at the top.', sy([[0, -226], [16, -200], [62, -160], [72, -106], [44, -54], [0, -42]]), '#e9c3dc'); A.step('Skin lines', 'Curves from top to bottom.'); [-1, 1].forEach(e => A.l(sp([[e * 8, -204], [e * 54, -150], [e * 52, -86], [e * 26, -52]]), .8)); return { fy: -132, g: 20, ax: 66, ay: -106, top: -212, hw: 26, lid: '#d3a2c2' }; },
  pizza(A) { body(A, 'A slice of pizza', 'A triangle with drips.', sm([[-66, -196], [0, -206], [66, -196], [40, -128], [12, -60], [0, -40], [-12, -60], [-26, -88], [-34, -84], [-40, -128]], 6), '#ffd25e'); A.step('The crust', 'A fat sausage along the top.'); A.s(rr(-78, -222, 78, -190, 15), '#d9964c'); A.step('Pepperoni', 'Three circles.'); [[-34, -170, 11], [38, -168, 11], [2, -92, 10]].forEach(([x, y, r]) => A.s(ci(x, y, r), '#d9483c')); return { fy: -148, g: 15, f: .85, ax: 40, ay: -122, top: -220, hw: 56, lx: 10, ly: -56, lid: '#eab23c' }; },
  donut(A) { body(A, 'A doughnut', 'A big circle.', ci(0, -132, 86, 84), '#d99a56'); A.step('Pink icing', 'A wavy edge.'); A.s(scallop(0, -132, 71, 11, 8), '#ff9fc2'); A.step('The hole', 'It will be the mouth of the doughnut.'); A.s(ci(0, -98, 18, 15), '#fff8ee'); A.step('Sprinkles', 'Short lines, every direction.'); [[-52, -160, 1], [-30, -194, 0], [34, -192, 1], [56, -152, 0], [50, -104, 1], [-52, -108, 0], [-24, -70, 1], [28, -68, 0]].forEach(([x, y, d]) => A.l([[x, y], [x + 8, y + (d ? 6 : -5)]], 2)); return { fy: -148, g: 25, ax: 82, ay: -118, top: -214, hw: 48, my: -101, mf: .7, lid: '#ee86ad', hole: 1 }; },
  taco(A) { A.z(0); A.step('Salad poking out', 'Crinkly bumps.'); A.s(scallop(0, -128, 80, 16, 8), '#8fce5a'); [[-46, -196], [0, -214], [46, -196]].forEach(([x, y]) => A.s(ci(x, y, 13), '#e8584a')); body(A, 'A folded shell', 'Half a circle.', cl([...ell(0, -70, 92, 120, 0, -90, 180)]), '#f6c65a'); A.step('Toasty dots', ''); [[-60, -92], [58, -96], [-40, -140], [44, -144], [0, -174]].forEach(([x, y]) => A.d(x, y, 3)); return { fy: -132, g: 21, ax: 80, ay: -98, top: -208, hw: 46, ly: -74, lid: '#dfa838' }; },
  hotdog(A) { body(A, 'The sausage', 'A tall round bean.', sy([[0, -240], [26, -230], [32, -190], [32, -80], [24, -48], [0, -42]]), '#d9644a'); A.step('The bun', 'It wraps both sides.'); A.z(1.7); [-1, 1].forEach(e => A.s(sm([[e * 26, -206], [e * 56, -206], [e * 66, -130], [e * 54, -50], [e * 26, -52], [e * 32, -130]]), '#eab566')); A.step('Mustard', 'One wiggly line.'); A.l(range(26).map(i => [Math.sin(i * .9) * 11, -128 + i * 2.6]), 3); return { fy: -186, g: 14, f: .8, ax: 60, ay: -120, top: -238, hw: 26, lid: '#bd4c34' }; },
  burger(A) { body(A, 'The bottom bun', 'A flat rounded box.', rr(-76, -78, 76, -42, 14), '#e2a052'); A.step('The burger', 'A dark band.'); A.s(rr(-84, -100, 84, -74, 12), '#7a4a30'); A.step('Melted cheese', 'Triangles hang down.'); A.s(cl([[-80, -106], [80, -106], [58, -86], [38, -102], [10, -80], [-20, -102], [-46, -86], [-64, -102]]), '#ffce3a'); A.step('Lettuce', 'A wavy strip.'); A.s(cl([...range(33).map(i => [-88 + i * 5.5, -104 + Math.sin(i * 1.1) * 5]), [88, -118], [-88, -118]]), '#8fce5a'); A.step('The top bun', 'A big dome with seeds.'); A.s(cl(ell(0, -114, 86, 98, 0, -90, 180)), '#eeb05e'); [[-40, -190], [0, -202], [40, -190], [-62, -160], [62, -160]].forEach(([x, y]) => A.s(ci(x, y, 5, 3), CREAM, .6)); return { fy: -158, g: 24, ax: 80, ay: -98, top: -210, hw: 46, lid: '#d2924a' }; },
  icecream(A) { body(A, 'A waffle cone', 'A long triangle.', cl([[-46, -132], [46, -132], [0, -36]]), '#e2a860'); A.step('Waffle lines', 'Criss-cross.'); [[-26, -132, 16, -66], [6, -132, 26, -92], [26, -132, -16, -66], [-6, -132, -26, -92]].forEach(([a, b, c, d]) => A.l([[a, b], [c, d]], .8)); A.step('One big scoop', 'A circle with a drippy edge.'); A.s(sm([[0, -240], [44, -222], [62, -172], [54, -130], [40, -118], [28, -132], [10, -110], [-8, -130], [-28, -116], [-44, -132], [-62, -172], [-44, -222]]), '#ffb8cf'); return { fy: -176, g: 21, ax: 50, ay: -140, top: -236, hw: 40, lx: 9, ly: -58, lid: '#f295b3' }; },
  cheese(A) { body(A, 'A wedge of cheese', 'A box with a slanted top.', cl([[-76, -132], [62, -206], [76, -132], [76, -44], [-76, -44]]), '#ffd23f'); A.step('The front edge', ''); A.l([[-76, -132], [76, -132]]); A.step('Holes', 'Different sizes.'); [[-52, -64, 9], [54, -62, 11], [22, -160, 8], [48, -176, 6], [-22, -56, 5]].forEach(([x, y, r]) => A.s(ci(x, y, r), '#eaaa22', .8)); return { fy: -102, g: 20, f: .9, ax: 74, ay: -92, top: -168, hw: 34, lid: '#eab928' }; },
  lemon(A) { body(A, 'A lemon', 'Round, with a bump at each end.', sm([[0, -226], [12, -212], [50, -186], [68, -132], [50, -74], [12, -50], [0, -38], [-12, -50], [-50, -74], [-68, -132], [-50, -186], [-12, -212]]), '#ffe838'); A.step('A leaf and some dots', ''); A.s(petal(4, -220, 62, 38, 18, {}), LEAF); [[-44, -96], [40, -90], [34, -176], [-34, -70]].forEach(([x, y]) => A.d(x, y, 2)); return { fy: -146, g: 20, ax: 64, ay: -108, top: -220, hw: 32, lid: '#e8cc1e' }; },
  mushroom(A) { body(A, 'A chubby stalk', 'Wider at the bottom.', sm([[-34, -150], [34, -150], [44, -64], [0, -42], [-44, -64]]), '#fff1d8'); A.step('A spotty cap', 'A big dome.'); A.z(2); A.s(cl([...ell(0, -146, 88, 84, 0, -90, 180), ...sp([[88, -146], [0, -132], [-88, -146]])]), '#e8505b'); [[-46, -176, 13], [2, -204, 15], [48, -178, 12], [-6, -160, 8]].forEach(([x, y, r]) => A.s(ci(x, y, r, r * .85), WHITE)); return { fy: -112, g: 16, f: .85, ax: 36, ay: -92, top: -228, hw: 44, lid: '#ead2ac' }; },
  sushi(A) { body(A, 'A block of rice', 'Bumpy all round.', scallop(0, -96, 66, 15, 7, { k: .72 }), '#ffffff'); A.step('A slice of salmon', 'It drapes over the top.'); A.z(1.7); A.s(sm([[-78, -140], [-40, -176], [40, -176], [78, -140], [66, -118], [40, -138], [-40, -138], [-66, -118]]), '#ff9166'); [-30, 0, 30].forEach(x => A.l(sp([[x - 8, -170], [x + 4, -156], [x - 2, -142]]), .9)); return { fy: -106, g: 21, f: .9, ax: 66, ay: -92, top: -172, hw: 40, my: -82, lid: '#e8dfd4' }; },
  mug(A) { A.z(0); A.step('A handle', 'A thick loop.'); A.s(ci(66, -118, 34, 40), '#6fb3e0'); A.s(ci(66, -118, 18, 24), WHITE); body(A, 'A mug', 'A box with a round bottom.', cl([[-62, -190], [62, -190], ...sp([[62, -190], [60, -70], [40, -44], [0, -40], [-40, -44], [-60, -70], [-62, -190]])]), '#7cc3f0'); A.step('Coffee on top', 'A flat oval.'); A.s(ci(0, -190, 62, 14), '#7a4a2c'); A.step('Steam', 'Wiggly lines.'); [-22, 0, 22].forEach(x => A.l(range(10).map(i => [x + Math.sin(i * .9) * 5, -212 - i * 4]), 1)); return { fy: -138, g: 22, ax: 58, ay: -98, top: -196, hw: 44, lid: '#5fa6d4' }; },
  teabag(A) { A.z(0); A.step('String and tag', 'A curl with a little square.'); A.l(sp([[0, -204], [20, -238], [60, -236], [74, -206]]), 1); A.s(re(60, -206, 90, -174), '#8fd08a'); body(A, 'A tea bag', 'A square with cut corners.', cl([[-22, -206], [22, -206], [54, -180], [58, -44], [-58, -44], [-54, -180]]), '#f1e2c4'); A.step('Tea inside', 'A brown patch at the bottom.'); A.s(cl([[-48, -92], ...sp([[-48, -92], [-16, -100], [16, -88], [50, -96]]), [52, -52], [-52, -52]]), '#a8703e', .7); return { fy: -148, g: 20, ax: 54, ay: -110, top: -204, hw: 28, lid: '#dcc79c' }; },
  marshmallow(A) { body(A, 'A squashy marshmallow', 'A fat round box.', rr(-60, -202, 60, -44, 34), '#fff4f6'); A.step('A soft top', ''); A.l(sp([[-54, -176], [0, -162], [54, -176]]), .8); return { fy: -132, g: 22, ax: 58, ay: -102, top: -200, hw: 44, lid: '#f3d4dc' }; },
  cookie(A) { body(A, 'A cookie', 'A wobbly circle.', scallop(0, -128, 78, 14, 4), '#d99f5c'); A.step('Chocolate chips', 'Little lumps.'); [[-50, -168, 8], [0, -194, 8], [48, -170, 9], [56, -108, 7], [-54, -98, 8], [26, -70, 8], [-22, -66, 7]].forEach(([x, y, r]) => A.s(ci(x, y, r, r * .8), '#5c3420')); return { fy: -138, g: 23, ax: 76, ay: -108, top: -206, hw: 46, lid: '#c4873f' }; },
  strawberry(A) { body(A, 'A strawberry', 'A heart with no dip.', sm([[0, -206], [48, -204], [68, -164], [48, -96], [0, -38], [-48, -96], [-68, -164], [-48, -204]]), '#f0485a'); A.step('Leafy collar', 'A star of leaves on top.'); A.z(2); [-88, -52, 0, 52, 88].forEach(a => A.s(petal(0, -208, a + 180, 34, 17, { a: .6, b: .8 }), LEAF)); A.step('Seeds', 'Tiny drops.'); A.z(1.6); [[-46, -142], [46, -142], [-28, -92], [28, -92], [0, -62], [-52, -172], [52, -172]].forEach(([x, y]) => A.s(ci(x, y, 2.5, 4), '#ffe08a', .6)); return { fy: -144, g: 20, ax: 58, ay: -118, top: -210, hw: 38, lx: 13, ly: -58, lid: '#d23548' }; },
  popcorn(A) { A.z(0); A.step('A heap of popcorn', 'Lots of little clouds.'); [[-48, -176], [-20, -194], [14, -198], [46, -178], [0, -178]].forEach(([x, y], i) => A.s(scallop(x, y, 17, 6, 7, { rot: i * 20 }), '#fff3c4')); body(A, 'A striped box', 'Wider at the top.', cl([[-64, -168], [64, -168], [48, -42], [-48, -42]]), WHITE); A.step('Red stripes', ''); [-52, -18, 16, 50].forEach((x, i) => i % 1 === 0 && A.s(cl([[x - 10, -168], [x + 8, -168], [(x + 8) * .75, -42], [(x - 10) * .75, -42]]), '#e8505b', .7)); A.s(ci(0, -112, 42, 34), WHITE, .7); return { fy: -120, g: 17, f: .9, ax: 56, ay: -100, top: -208, hw: 44, lid: '#e4d6c8' }; },
  chili(A) { A.z(0); A.step('A green stalk', ''); A.s(sm([[-20, -206], [-10, -232], [-2, -246], [6, -232], [22, -206]]), LEAF); body(A, 'A hot chilli', 'Fat at the top, with a curly tip.', sm([[-42, -198], [0, -210], [42, -198], [44, -140], [30, -84], [0, -46], [-30, -34], [-12, -62], [-24, -96], [-44, -146]]), '#e83a3a'); return { fy: -160, g: 18, f: .95, ax: 40, ay: -122, top: -212, hw: 36, lx: 10, ly: -62, lid: '#c22a2e' }; },
  pineapple(A) { A.z(0); A.step('Spiky hair', 'Long pointed leaves.'); [-44, -24, 0, 24, 44].forEach(a => A.s(petal(0, -196, a, 66, 20, { a: .4, b: .9 }), '#5cb85c')); body(A, 'A pineapple', 'A tall oval.', sy([[0, -208], [44, -194], [60, -124], [44, -56], [0, -40]]), '#ffc53a'); A.step('Criss-cross skin', 'Slanting lines both ways.'); [[-52, -96, -22, -48], [-46, -70, -34, -52], [52, -96, 22, -48], [46, -70, 34, -52], [-30, -100, 6, -44], [30, -100, -6, -44]].forEach(([a, b, c, d]) => A.l([[a, b], [c, d]], .8)); return { fy: -152, g: 20, ax: 56, ay: -112, top: -206, hw: 40, lid: '#e8a624' }; },
  tomato(A) { body(A, 'A fat tomato', 'Wider than it is tall.', sy([[0, -198], [40, -206], [80, -170], [82, -110], [50, -56], [0, -44]]), '#f0503c'); A.step('A star of leaves', ''); A.z(2); [-80, -40, 0, 40, 80].forEach(a => A.s(petal(0, -200, a, 32, 13, { a: .6, b: .8 }), LEAF)); return { fy: -140, g: 24, ax: 78, ay: -106, top: -206, hw: 40, lid: '#d23c2c' }; },
  milk(A) { body(A, 'A milk carton', 'A tall box.', re(-48, -178, 48, -42), '#ffffff'); A.step('The folded top', 'A roof with a flat edge.'); A.s(cl([[-48, -178], [48, -178], [36, -218], [-36, -218]]), '#7cc3f0'); A.s(re(-36, -234, 36, -216), '#7cc3f0'); A.step('A wavy band', ''); A.s(cl([...range(20).map(i => [-48 + i * 96 / 19, -78 + Math.sin(i * .8) * 5]), [48, -42], [-48, -42]]), '#7cc3f0', .8); return { fy: -138, g: 19, ax: 46, ay: -102, top: -232, hw: 36, lid: '#d4e2ee' }; },
  pea(A) { A.z(1); A.step('One round pea', 'A perfect circle.'); A.s(ci(0, -116, 74), '#8fd04a'); A.wash(ci(-34, -154, 12, 9), '#c6ee92'); A.z(1.5); return { fy: -128, g: 23, ax: 72, ay: -98, top: -188, hw: 42, lid: '#76b434' }; },
  corn(A) { A.z(1.7); A.step('Green husks', 'Two big leaves hug the sides.'); [-1, 1].forEach(e => A.s(sm([[e * 16, -40], [e * 54, -70], [e * 72, -150], [e * 48, -112], [e * 30, -84]]), LEAF)); body(A, 'A cob of corn', 'A tall bullet.', sy([[0, -240], [30, -220], [46, -150], [44, -80], [22, -42], [0, -38]]), '#ffd84a'); A.step('Kernels', 'Rows of little squares.'); [-216, -200, -108, -94, -80].forEach(y => A.l([[-38 + (y < -190 ? 12 : 0), y], [38 - (y < -190 ? 12 : 0), y]], .8)); [-22, 0, 22].forEach(x => { A.l([[x * .8, -224], [x, -198]], .8); A.l([[x, -112], [x, -70]], .8); }); return { fy: -160, g: 18, f: .95, ax: 52, ay: -112, top: -236, hw: 30, lid: '#e8bc30' }; },
  /* things */
  loo(A) { A.z(0); A.step('Paper unrolling', 'A long strip hanging down.'); A.s(cl([...sp([[24, -180], [70, -170], [76, -110], [70, -60]]), ...sp([[92, -58], [98, -114], [88, -188], [40, -200]])]), WHITE); body(A, 'A toilet roll', 'A fat tube.', cl([...ell(0, -198, 60, 18, 0, -90, 180), ...ell(0, -58, 60, 16, 0, 90, 180)]), '#ffffff'); A.step('The top', 'An oval in an oval.'); A.s(ci(0, -198, 60, 18), '#f4f4fa'); A.s(ci(0, -198, 20, 6), '#c49a6c'); return { fy: -134, g: 22, ax: 58, ay: -104, top: -206, hw: 44, lid: '#dcdcea' }; },
  sock(A) { body(A, 'A floppy sock', 'Like a letter L.', sm([[-34, -224], [30, -224], [32, -140], [40, -104], [86, -84], [90, -50], [50, -40], [-8, -46], [-36, -84], [-34, -150]]), '#8fc7f2'); A.step('Stripes and a heel', ''); A.s(re(-37, -232, 34, -206), RED); A.s(sm([[-34, -92], [-14, -84], [-6, -48], [-24, -58]]), RED, .8); A.s(sm([[66, -92], [90, -76], [88, -48], [66, -42]]), RED, .8); return { fy: -162, g: 15, f: .85, ax: 32, ay: -120, top: -230, hw: 34, lid: '#74aede', off: -1 }; },
  cactus(A) { A.z(0); A.step('Two stubby arms', 'They bend upwards.'); body(A, 'A round cactus', 'A tall oval.', sy([[0, -230], [40, -212], [52, -150], [46, -94], [0, -86]]), '#6cbf6a'); A.step('Prickles', 'Little Vs.'); [[-32, -198], [28, -204], [-38, -116], [36, -114], [0, -106], [2, -216]].forEach(([x, y]) => A.l([[x - 4, y - 5], [x, y], [x + 4, y - 5]], .9)); A.step('A flowerpot', 'Narrower at the bottom.'); A.z(2); A.s(cl([[-44, -90], [44, -90], [34, -40], [-34, -40]]), '#d97a4c'); A.s(re(-52, -104, 52, -86), '#e58a5a'); return { fy: -164, g: 19, ax: 48, ay: -134, top: -226, hw: 38, lid: '#56a454', armcol: '#6cbf6a' }; },
  clock(A) { A.z(0); A.step('Two bells', 'Half circles on top.'); [-1, 1].forEach(e => A.s(ell(e * 42, -200, 25, 20, e * 32), GOLD)); body(A, 'An alarm clock', 'A big circle.', ci(0, -126, 80), '#e8505b'); A.step('The clock face', 'A smaller circle with marks.'); A.s(ci(0, -126, 65), CREAM); range(12).forEach(i => A.l([polar(0, -126, i * 30, 58), polar(0, -126, i * 30, 63)], 1.4)); return { fy: -138, g: 22, ax: 76, ay: -104, top: -206, hw: 40, lid: '#e0cfa4' }; },
  phone(A) { body(A, 'A phone', 'A tall box with soft corners.', rr(-52, -232, 52, -42, 13), '#3d4260'); A.step('The screen', 'A box inside.'); A.s(re(-43, -214, 43, -62), '#a9e4f5'); A.s(ci(0, -52, 5), GREY, .7); return { fy: -154, g: 20, ax: 50, ay: -112, top: -230, hw: 42, lid: '#86cde4' }; },
  fridge(A) { body(A, 'A tall fridge', 'A big box.', rr(-62, -244, 62, -38, 9), '#dff0f5'); A.step('Door and handles', 'One line across.'); A.l([[-62, -98], [62, -98]]); A.s(re(44, -132, 51, -106), GREY); A.s(re(44, -90, 51, -66), GREY); A.step('Magnets and a note', ''); A.s(re(-50, -86, -18, -52), '#ffe27a', .8); A.l([[-44, -74], [-26, -74]], .8); A.l([[-44, -64], [-30, -64]], .8); A.s(he(10, -70, 8), RED, .8); return { fy: -186, g: 22, ax: 60, ay: -122, top: -242, hw: 50, lid: '#bcd8e0' }; },
  washer(A) { body(A, 'A washing machine', 'A square box.', rr(-74, -204, 74, -40, 7), '#eef2f7'); A.step('Buttons on top', ''); A.l([[-74, -176], [74, -176]]); A.s(re(-62, -196, -30, -183), '#a9e4f5', .7); [30, 50].forEach(x => A.s(ci(x, -190, 6), GOLD, .7)); A.step('The round door', 'Two circles, with washing inside.'); A.s(ci(0, -106, 56), GREY); A.s(ci(0, -106, 46), '#a9dcf5'); A.s(cl([...range(16).map(i => [-44 + i * 88 / 15, -84 + Math.sin(i * .9) * 4]), ...ell(0, -106, 46, 46, 0, 118, 124)]), '#ff9db0', .7); return { fy: -120, g: 18, f: .9, ax: 72, ay: -100, top: -202, hw: 48, lid: '#86c4e2' }; },
  toaster(A) { A.z(0); A.step('Toast popping up', 'Two slices.'); [-30, 30].forEach(x => A.s(sm([[x - 24, -186], [x - 24, -224], [x, -232], [x + 24, -224], [x + 24, -186]]), '#e0a55e')); body(A, 'A shiny toaster', 'A wide box with round corners.', rr(-80, -188, 80, -44, 24), '#c9d6e2'); A.step('A lever', ''); A.s(re(78, -142, 94, -130), INK); A.l([[-70, -66], [70, -66]], .9); return { fy: -130, g: 24, ax: 78, ay: -92, top: -190, hw: 44, lid: '#a9bccc' }; },
  lamp(A) { body(A, 'The lamp stand', 'A round vase.', sm([[-14, -130], [14, -130], [44, -90], [34, -48], [0, -42], [-34, -48], [-44, -90]]), '#7ac3b8'); A.step('A lampshade', 'Narrow at the top.'); A.z(2); A.s(cl([[-36, -228], [36, -228], [72, -134], [-72, -134]]), '#ffe27a'); A.l([[-40, -217], [40, -217]], .9); A.l([[-67, -146], [67, -146]], .9); return { fy: -186, g: 18, ax: 40, ay: -98, top: -228, hw: 32, lid: '#e8c650' }; },
  plunger(A) { body(A, 'The rubber cup', 'A big dome.', cl([...ell(0, -62, 68, 80, 0, -90, 180), [74, -46], [-74, -46]]), '#e05a4a'); A.l([[-68, -62], [68, -62]]); A.step('A wooden handle', 'Straight up.'); A.z(.5); A.s(rr(-10, -252, 10, -130, 6), WOOD); return { fy: -106, g: 21, ax: 62, ay: -84, top: -250, hw: 14, lid: '#c44436' }; },
  balloon(A) { A.z(0); A.step('The string', 'One wiggly line.'); A.l(range(18).map(i => [Math.sin(i * .5) * 7, -74 + i * 4]), 1.2); body(A, 'A balloon', 'An upside-down egg.', sy([[0, -240], [52, -218], [66, -162], [38, -104], [0, -84]]), '#ff7a9c'); A.s(cl([[0, -86], [-9, -72], [9, -72]]), '#ff7a9c'); A.wash(ell(-34, -196, 8, 15, 28), '#ffc4d4'); return { fy: -168, g: 21, ax: 56, ay: -136, top: -238, hw: 40, lid: '#e8607f', nolegs: 1 }; },
  cloud(A) { body(A, 'A fluffy cloud', 'Big bumps, flat bottom.', sm([[-70, -66], [-94, -98], [-74, -134], [-52, -138], [-34, -188], [18, -196], [46, -156], [82, -146], [96, -102], [72, -66], [0, -60]]), '#eaf6ff'); return { fy: -124, g: 23, ax: 84, ay: -96, top: -188, hw: 42, lid: '#c6dff0' }; },
  moon(A) { body(A, 'A crescent moon', 'A big curve and a small curve.', cl([...ell(-6, -134, 92, 94, 0, 160, 220), ...ell(42, -134, 68, 84, 0, 20, -220)]), '#ffe07a'); A.step('Craters', 'Three small circles.'); [[-74, -186, 8], [-46, -78, 9], [-84, -100, 5]].forEach(([x, y, r]) => A.s(ci(x, y, r), '#efc850', .7)); return { fy: -140, g: 12, f: .72, ax: 0, ay: -100, top: -224, hw: 26, lid: '#e8c450', off: -62, noarms: 1, nolegs: 1 }; },
  sun(A) { A.z(0); A.step('Sunbeams', 'A ring of triangles.'); A.s(fringe(0, -130, 70, 106, 14, { flat: .1 }), '#ff9f3a'); body(A, 'The sun', 'A big circle.', ci(0, -130, 70), '#ffd84a'); return { fy: -140, g: 22, ax: 72, ay: -104, top: -206, hw: 40, lid: '#efb92c' }; },
  snowman(A) { body(A, 'Two snowballs', 'A big one with a smaller one on top.', ci(0, -84, 58, 50), '#f4faff'); A.s(ci(0, -174, 46), '#f4faff'); A.step('A scarf', 'It hangs down one side.'); A.z(2); A.s(sm([[-38, -142], [0, -130], [38, -142], [40, -124], [0, -112], [-40, -124]]), RED); A.s(cl([[18, -122], [38, -124], [44, -78], [24, -76]]), RED); A.step('Coal buttons', ''); A.z(1.6); [-98, -80, -62].forEach(y => A.s(ci(-4, y, 4.5), INK)); return { fy: -186, g: 17, f: .85, ax: 52, ay: -104, top: -216, hw: 34, my: -152, lid: '#d2e6f2', twig: 1, muzzle: () => { A.step('A carrot nose', 'It points sideways.'); A.s(cl([[-3, -176], [32, -168], [-3, -163]]), '#ff9440'); } }; },
  robot(A) { body(A, 'A square body', 'With a panel in the middle.', rr(-50, -132, 50, -40, 7), '#a9bccd'); A.s(re(-32, -116, 32, -62), '#7d93a8', .8); [[-18, RED], [0, GOLD], [18, '#7fd067']].forEach(([x, c]) => A.s(ci(x, -100, 6), c, .8)); A.l([[-20, -78], [20, -78]], 1.2); A.step('A square head', 'With a neck and an aerial.'); A.s(re(-12, -146, 12, -130), GREY); A.s(rr(-56, -228, 56, -144, 9), '#c3d2df'); A.l([[0, -228], [0, -246]], 1.6); A.s(ci(0, -251, 7), RED); return { fy: -192, g: 23, ax: 48, ay: -116, top: -230, hw: 48, lid: '#9fb4c5' }; },
  rock(A) { body(A, 'A plain old rock', 'A lumpy shape with corners.', cl([[-64, -44], [-84, -92], [-58, -152], [-12, -178], [42, -164], [76, -118], [80, -66], [58, -44]]), '#b1b3bf'); A.step('Cracks', ''); A.l([[42, -164], [30, -140], [42, -122]], .9); A.l([[-84, -92], [-62, -84]], .9); return { fy: -114, g: 21, ax: 74, ay: -88, top: -172, hw: 38, lid: '#9698a6' }; },
  book(A) { body(A, 'A fat book', 'A box, taller than wide.', re(-60, -222, 60, -42), '#7a6fd0'); A.step('Spine and pages', ''); A.s(re(-60, -222, -44, -42), '#5a4fae'); A.s(re(52, -214, 66, -50), WHITE, .8); [-190, -160, -130, -100, -70].forEach(y => A.l([[53, y], [65, y]], .5)); A.s(re(-30, -92, 38, -62), GOLD, .8); return { fy: -156, g: 19, ax: 60, ay: -116, top: -222, hw: 46, off: 4, lid: '#6459ba' }; },
  pencil(A) { body(A, 'A pencil', 'A long box with a point.', re(-28, -196, 28, -72), '#ffc93c'); A.step('The point', 'A triangle with a dark tip.'); A.s(cl([[-28, -196], [28, -196], [0, -250]]), '#f4d9ac'); A.s(cl([[-8, -234], [8, -234], [0, -250]]), INK); A.step('A pink rubber', ''); A.s(re(-28, -84, 28, -68), GREY); A.s(rr(-28, -70, 28, -40, 8), '#ff9db0'); return { fy: -156, g: 13, f: .78, ax: 28, ay: -116, top: -240, hw: 14, lid: '#e8ae24' }; },
  bin(A) { body(A, 'A dustbin', 'Narrower at the bottom.', cl([[-58, -180], [58, -180], [46, -42], [-46, -42]]), '#8fa3b5'); [-34, 0, 34].forEach(x => A.l([[x, -88], [x * .85, -52]], .9)); A.step('A lid', 'With a handle.'); A.s(rr(-68, -200, 68, -178, 7), '#a9bccd'); A.l(ell(0, -200, 15, 13, 0, -90, 180), 2); return { fy: -136, g: 20, ax: 54, ay: -104, top: -206, hw: 48, lid: '#788da0' }; },
  laptop(A) { body(A, 'A laptop screen', 'A wide box.', rr(-78, -196, 78, -78, 8), '#4a5070'); A.s(re(-68, -186, 68, -88), '#bff0dc'); A.step('The keyboard', 'A slanted box with lines.'); A.s(cl([[-80, -78], [80, -78], [96, -44], [-96, -44]]), GREY); [-68, -58].forEach(y => A.l([[-70, y], [70, y]], 1.2)); return { fy: -148, g: 24, ax: 78, ay: -110, top: -194, hw: 46, lid: '#98d8be' }; },
  tooth(A) { body(A, 'A big tooth', 'Two bumps on top, two roots below.', sm([[0, -202], [38, -214], [66, -182], [58, -120], [46, -60], [26, -44], [14, -84], [0, -100], [-14, -84], [-26, -44], [-46, -60], [-58, -120], [-66, -182], [-38, -214]]), '#ffffff'); return { fy: -160, g: 21, ax: 56, ay: -126, top: -210, hw: 40, lx: 30, ly: -58, lid: '#dfe6ee' }; },
  ghost(A) { body(A, 'A ghost', 'A sheet with a wavy hem.', cl([...sp([[-62, -46], [-60, -150], [-40, -214], [0, -232], [40, -214], [60, -150], [62, -46]]), ...range(25).map(i => [62 - i * 124 / 24, -46 + Math.abs(Math.sin(i / 24 * Math.PI * 4)) * -14 + 8])]), '#f3f1ff'); return { fy: -170, g: 20, ax: 54, ay: -126, top: -228, hw: 38, nolegs: 1, lid: '#d5d0ee', armcol: '#f3f1ff' }; },
  gnome(A) { body(A, 'A round little coat', 'An egg shape.', sy([[0, -140], [42, -124], [56, -76], [46, -42], [0, -38]]), '#5b8fd9'); A.s(re(-54, -84, 54, -70), '#6a4630'); A.s(re(-10, -87, 10, -67), GOLD); A.step('Face', 'A circle.'); A.s(ci(0, -160, 40, 36), '#ffd3b0'); A.step('An enormous beard', 'It covers the tummy.'); A.z(2); A.s(sm([[-40, -158], [-20, -148], [0, -152], [20, -148], [40, -158], [38, -118], [0, -76], [-38, -118]]), WHITE); A.step('A tall pointy hat', 'Let the tip flop.'); A.z(4); A.s(sm([[-46, -178], [0, -190], [46, -178], [26, -222], [16, -262], [30, -280], [2, -272], [-22, -226]]), RED); return { fy: -168, g: 14, f: .72, ax: 48, ay: -116, top: -256, hw: 18, my: -140, mf: .9, lid: '#eab98e', armcol: '#5b8fd9' }; },
  sponge(A) { body(A, 'A washing-up sponge', 'A thick box.', rr(-66, -190, 66, -48, 9), '#ffd95a'); A.step('A scratchy green top', ''); A.s(rr(-68, -212, 68, -182, 7), '#4fb06a'); A.step('Bubbles in the sponge', 'Ovals of all sizes.'); [[-48, -164, 6], [46, -168, 7], [-50, -90, 7], [48, -82, 9], [-20, -64, 6], [16, -70, 5], [-52, -126, 4]].forEach(([x, y, r]) => A.s(ci(x, y, r, r * .8), '#e6b52e', .7)); return { fy: -132, g: 21, ax: 64, ay: -106, top: -210, hw: 48, lid: '#e9bd38' }; },
  brush(A) { body(A, 'A toothbrush', 'A long thin handle.', rr(-26, -232, 26, -40, 18), '#5fc6c0'); A.step('Bristles', 'A block of short lines.'); A.z(.8); A.s(re(22, -224, 58, -168), WHITE); [-214, -204, -194, -184, -176].forEach(y => A.l([[24, y], [58, y]], .8)); A.z(1.5); A.l([[-12, -92], [12, -92]], 1.5); A.l([[-12, -80], [12, -80]], 1.5); return { fy: -150, g: 12, f: .74, ax: 26, ay: -112, top: -230, hw: 26, lid: '#48aaa4' }; },
  pillow(A) { body(A, 'A plump pillow', 'A square with pinched corners.', sm([[-86, -196], [-40, -182], [40, -182], [86, -196], [74, -156], [74, -92], [86, -46], [40, -58], [-40, -58], [-86, -46], [-74, -92], [-74, -156]]), '#d9e2ff'); return { fy: -132, g: 24, ax: 74, ay: -106, top: -182, hw: 44, lid: '#b6c4f0' }; },
  rubberduck(A) { body(A, 'A rubber duck body', 'A boat with a tail.', sm([[-66, -112], [-20, -118], [40, -116], [84, -142], [90, -96], [60, -48], [-20, -40], [-70, -64]]), '#ffdc3c'); A.s(sm([[4, -100], [52, -106], [40, -72], [12, -70]]), '#f4c21e', .8); A.step('A round head', 'It sits at the front.'); A.s(ci(-28, -160, 47), '#ffdc3c'); return { fy: -172, g: 17, f: .9, ax: 40, ay: -90, top: -204, hw: 34, off: -34, beak: 1, muzzle: m => { billy(A, '#ff8a3c', m, -147, 25, 1); }, lid: '#eec022', nolegs: 1, noarms: 1, offhat: -28 }; },
  plant(A) { A.z(.5); A.step('Droopy leaves', 'Big ones, going every way.'); [-78, -44, -14, 18, 48, 80].forEach((a, i) => A.s(petal(0, -118, a, 100 - Math.abs(a) * .2, 40, { a: .7, b: .7, bend: a * .7 }), i % 2 ? '#5fb865' : '#82d07c')); body(A, 'A plant pot', 'With a rim.', cl([[-50, -120], [50, -120], [38, -40], [-38, -40]]), '#d97a4c'); A.s(re(-58, -136, 58, -116), '#e58a5a'); return { fy: -88, g: 16, f: .78, ax: 44, ay: -84, top: -212, hw: 26, lid: '#c0663a' }; },
  candle(A) { A.z(0); A.step('A flame', 'A drop shape.'); A.s(petal(0, -212, 0, 44, 25, { a: .4, b: .9 }), '#ff9f3a'); A.s(petal(0, -214, 0, 25, 13, { a: .4, b: .9 }), '#ffe27a', .7); body(A, 'A candle', 'A tall box with drips.', sm([[-36, -206], [0, -212], [36, -206], [38, -160], [36, -50], [0, -42], [-36, -50], [-38, -160]], 8), '#f4b8e0'); A.step('Wax drips', ''); A.s(sm([[-37, -206], [0, -213], [37, -206], [37, -178], [29, -170], [22, -190], [8, -180], [-6, -192], [-18, -164], [-28, -184], [-37, -178]]), '#ffd9f0', .8); return { fy: -138, g: 16, f: .85, ax: 36, ay: -106, top: -214, hw: 30, lid: '#e29aca' }; },
  bulb(A) { body(A, 'A light bulb', 'A big circle that narrows.', sy([[0, -238], [50, -216], [64, -166], [44, -118], [28, -92], [0, -90]]), '#fff2a0'); A.step('The metal end', 'Three bands.'); A.s(rr(-28, -94, 28, -44, 8), GREY); [-80, -68, -56].forEach(y => A.l([[-28, y], [28, y - 4]], .9)); A.step('Shine lines', 'Short rays.'); [-62, -38, 38, 62].forEach(a => A.l([polar(0, -168, a, 78), polar(0, -168, a, 94)], 1.6)); return { fy: -172, g: 20, ax: 44, ay: -112, top: -236, hw: 40, lid: '#e8d468' }; },
  cone(A) { body(A, 'A traffic cone', 'A tall triangle with a flat top.', cl([[-14, -236], [14, -236], [54, -58], [-54, -58]]), '#ff7a3a'); A.step('White bands', ''); A.s(cl([[-24, -192], [24, -192], [29, -172], [-29, -172]]), WHITE); A.s(cl([[-43, -106], [43, -106], [48, -84], [-48, -84]]), WHITE); A.s(rr(-70, -60, 70, -40, 5), '#ff7a3a'); return { fy: -146, g: 14, f: .78, ax: 42, ay: -112, top: -236, hw: 16, my: -128, lid: '#de5f22' }; },
  boot(A) { body(A, 'An old boot', 'A tall tube and a big toe.', sm([[-46, -214], [16, -214], [20, -128], [60, -112], [88, -78], [84, -52], [-44, -52], [-48, -130]]), '#a8693c'); A.step('Sole and laces', ''); A.s(rr(-52, -58, 90, -40, 7), INK); [-112, -98].forEach(y => A.l([[10, y], [36, y + 8]], 1.4)); A.s(re(-50, -222, 20, -204), '#8a5230'); return { fy: -166, g: 14, f: .78, ax: 30, ay: -130, top: -220, hw: 30, off: -14, lid: '#8f5630', offhat: -14 }; },
  teapot(A) { A.z(0); A.step('Spout and handle', 'One on each side.'); A.s(sm([[52, -96], [84, -122], [92, -162], [110, -160], [104, -108], [60, -66]]), '#8ad0c8'); A.l(ell(-74, -122, 30, 36, 0, 170, 200), 5); body(A, 'A round teapot', 'A fat circle.', ci(0, -114, 76, 70), '#8ad0c8'); A.step('A lid', 'With a round knob.'); A.s(cl(ell(0, -172, 42, 18, 0, -90, 180)), '#6fb8b0'); A.s(ci(0, -196, 9), GOLD); return { fy: -126, g: 23, ax: 66, ay: -82, top: -196, hw: 26, lid: '#6cbab1' }; },
  planet(A) { body(A, 'A planet', 'A big circle.', ci(0, -134, 66), '#f2a65a'); A.step('Stripes', ''); A.l(sp([[-58, -104], [0, -92], [58, -104]]), 1); A.l(sp([[-42, -84], [0, -74], [42, -84]]), 1); A.step('A ring', 'A flat oval that goes behind.'); A.z(.5); A.s(ell(0, -122, 112, 24, -10), '#ffe0a8'); return { fy: -150, g: 21, ax: 58, ay: -96, top: -200, hw: 38, lid: '#dc8c3e' }; },
  star(A) { body(A, 'A chubby star', 'Five soft points.', sm(range(10).map(i => polar(0, -130, i * 36, i % 2 ? 58 : 106)), 6), '#ffd84a'); return { fy: -138, g: 19, f: .92, ax: 70, ay: -120, top: -222, hw: 16, lid: '#e8b82c' }; },
  brain(A) { body(A, 'A wrinkly brain', 'A cloud, wider than it is tall.', scallop(0, -128, 72, 12, 11, { k: .82 }), '#ffb0c4'); A.step('Wrinkles', 'Squiggles going nowhere.'); A.l([[0, -194], [2, -180], [-3, -168]], 1); [[-54, -150], [44, -152], [-40, -88], [32, -86]].forEach(([x, y]) => A.l(range(9).map(i => [x + i * 2.4, y + Math.sin(i * 1.1) * 5]), 1)); return { fy: -136, g: 21, ax: 76, ay: -110, top: -194, hw: 40, lid: '#f08fa8' }; },
  /* odd animals */
  snail(A) { A.z(.5); A.step('A swirly shell', 'A circle with a spiral inside.'); A.s(ci(36, -98, 60), '#e8a05a'); A.l(range(46).map(j => polar(36, -98, j * 20, 52 - j * 1.1)), 1.1); body(A, 'A slimy body', 'A long flat foot with a neck.', sm([[-66, -150], [-30, -150], [-24, -78], [20, -52], [100, -30], [96, -14], [-50, -12], [-68, -50]]), '#c6d977'); A.step('Eyes on stalks', 'Two thin tubes.'); A.z(.8); [-66, -30].forEach(x => A.s(cl([[x - 5, -140], [x + 5, -140], [x + 4 + (x + 48) * .3, -186], [x - 4 + (x + 48) * .3, -186]]), '#c6d977')); return { fy: -148, eyeY: -192, g: 24, f: .95, off: -48, my: -118, mf: .7, ax: 0, ay: -80, top: -150, hw: 24, nolegs: 1, noarms: 1, lid: '#a9bd58', offhat: -48 }; },
  octopus(A) { A.z(0); A.step('Wiggly legs', 'As many as you can fit.'); [-64, -40, -14, 14, 40, 64].forEach((x, i) => { const e = Math.sign(x), L = sp([[x * .6, -90], [x * 1.1, -48], [x * 1.25, -14], [x * 1.25 + e * 24, -18]], 7); tube(A, L, 10, '#e07ab8'); }); body(A, 'A big round head', 'Like a balloon.', sy([[0, -236], [56, -216], [70, -156], [56, -104], [40, -76], [0, -70]]), '#f08cc8'); A.step('Spots', ''); [[-44, -200, 7], [40, -208, 8], [54, -178, 5]].forEach(([x, y, r]) => A.s(ci(x, y, r), '#ffb8e0', .7)); return { fy: -150, g: 22, ax: 54, ay: -104, top: -232, hw: 44, nolegs: 1, lid: '#d86cae', armcol: '#f08cc8' }; },
  shark(A) { A.z(0); A.step('Fins and tail', 'Triangles.'); A.s(cl([[40, -196], [96, -206], [56, -136]]), '#6f94b5'); body(A, 'A tall shark', 'A pointed egg.', sm([[0, -246], [40, -206], [58, -140], [50, -76], [22, -42], [-22, -42], [-50, -76], [-58, -140], [-40, -206]]), '#86aecb'); A.step('A pale tummy', ''); A.s(sy([[0, -148], [36, -132], [38, -84], [18, -50], [0, -48]]), WHITE, .8); A.step('Gills', 'Three short lines each side.'); [-1, 1].forEach(e => [0, 7, 14].forEach(d => A.l([[e * 50, -128 + d], [e * 42, -124 + d]], 1))); return { fy: -184, g: 21, ax: 52, ay: -110, top: -238, hw: 24, my: -156, lid: '#6d96b5', armcol: '#86aecb' }; },
  fish(A) { A.z(0); A.step('Tail and fins', 'A fan at the back.'); A.s(sm([[58, -124], [104, -176], [96, -124], [106, -74]]), '#ff8a5a'); A.s(sm([[-20, -178], [10, -218], [44, -190], [34, -168]]), '#ff8a5a'); body(A, 'A round fish', 'A fat oval.', ci(0, -124, 76, 60), '#ffb347'); A.step('Scales', 'Little curves.'); [[36, -146], [52, -126], [36, -106], [20, -84]].forEach(([x, y]) => A.l(ell(x, y, 9, 9, 0, 0, 180), .9)); return { fy: -138, g: 19, off: -28, ax: 46, ay: -98, top: -180, hw: 30, lid: '#e8942c', offhat: -18 }; },
  crab(A) { A.z(0); A.step('Lots of legs', 'Three on each side.'); [-1, 1].forEach(e => [0, 1, 2].forEach(i => A.l([[e * 50, -62], [e * (84 - i * 6 + 8), -56 + i * 14], [e * (92 - i * 14), -8]], 3))); body(A, 'A wide shell', 'A flat dome.', sm([[-80, -96], [-50, -138], [0, -150], [50, -138], [80, -96], [54, -56], [0, -46], [-54, -56]]), '#ff6f55'); A.step('Eyes on stalks', ''); A.z(.8); [-1, 1].forEach(e => A.s(re(e * 22 - 4, -176, e * 22 + 4, -138), '#ff6f55')); return { fy: -120, eyeY: -180, g: 22, f: .95, ax: 66, ay: -112, top: -148, hw: 14, my: -96, nolegs: 1, claw: 1, armcol: '#ff6f55', lid: '#de5038' }; },
  worm(A) { body(A, 'A wiggly worm', 'One fat curvy tube.', (() => { const L = sp([[86, -20], [30, -14], [-34, -24], [-30, -72], [22, -104], [6, -190]], 9); const side = w => L.map((q, j) => { const a = L[Math.max(0, j - 1)], b = L[Math.min(L.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [q[0] - (b[1] - a[1]) / l * w, q[1] + (b[0] - a[0]) / l * w]; }); return cl([...side(-25), ...ell(6, -190, 25, 25, 0, -90, 180), ...side(25).reverse(), ...ell(86, -20, 12, 12, 0, 40, 60)]); })(), '#f7a8b8'); A.step('Stripes across', ''); [[-34, -46], [-4, -88]].forEach(([x, y]) => A.l(sp([[x - 14, y], [x, y + 6], [x + 14, y]]), 1)); return { fy: -184, g: 11, f: .7, off: 7, ax: 20, ay: -120, top: -212, hw: 20, nolegs: 1, noarms: 1, lid: '#e88ea0', offhat: 6 }; },
  goose(A) { A.z(0); A.step('A tail', ''); A.s(cl([[50, -92], [104, -118], [66, -56]]), WHITE); body(A, 'A plump body', 'A sideways egg.', sm([[-46, -92], [0, -118], [54, -104], [78, -76], [50, -40], [-20, -36], [-50, -58]]), '#ffffff'); A.step('A very long neck', 'Like a question mark.'); A.s(sm([[-46, -64], [-50, -130], [-54, -196], [-40, -232], [-10, -236], [6, -210], [-4, -186], [-18, -168], [-12, -120], [2, -90], [-20, -64]]), '#ffffff'); A.wash(ci(-20, -72, 28, 24), '#ffffff'); return { fy: -212, g: 13, f: .8, off: -24, ax: 24, ay: -88, top: -234, hw: 24, beak: 1, wing: 1, muzzle: m => billy(A, '#ff9a3c', m, -192, 20, 1), foot: '#ff9a3c', lid: '#dcdce6', offhat: -24, armcol: '#ffffff', off2: 1, lx: 16 }; },
  giraffe(A) { A.z(0); A.step('Little horns and ears', ''); [-1, 1].forEach(e => { A.l([[e * 10, -248], [e * 13, -268]], 2.6); A.s(ci(e * 13, -271, 5), '#8f5a2f'); A.s(petal(e * 26, -240, e * 72, 28, 14, {}), '#ffd070'); }); body(A, 'A small body and a very long neck', 'Longer. Even longer.', sm([[-14, -210], [14, -210], [18, -120], [44, -96], [48, -52], [0, -34], [-48, -52], [-44, -96], [-18, -120]]), '#ffd070'); A.step('A long face', ''); A.s(sy([[0, -256], [32, -246], [34, -216], [24, -186], [0, -180]]), '#ffd070'); A.step('Patches', 'Wobbly squares.'); [[-6, -160, 8], [8, -138, 7], [-24, -86, 11], [20, -80, 10], [-4, -58, 9]].forEach(([x, y, r]) => A.s(sm([[x - r, y - r * .6], [x + r * .4, y - r], [x + r, y + r * .4], [x - r * .5, y + r]]), '#c47f3a', .7)); return { fy: -228, g: 17, f: .8, ax: 38, ay: -96, top: -256, hw: 24, my: -200, mf: .8, lid: '#e8b24c' }; },
  jelly(A) { A.z(0); A.step('A plate', 'A flat oval.'); A.s(ci(0, -42, 92, 13), WHITE); body(A, 'A wobbly jelly', 'Like a sandcastle.', sm([[-46, -186], [-22, -204], [0, -190], [22, -204], [46, -186], [54, -120], [76, -60], [0, -44], [-76, -60], [-54, -120]]), '#ff7a8c'); A.wash(ell(-34, -150, 7, 20, 12), '#ffc0c8'); return { fy: -128, g: 21, ax: 58, ay: -102, top: -198, hw: 38, lid: '#e85f74' }; }
};

/* ---------- hats. 0,0 is the top of the head and a head is about 46 to each side ---------- */
const HAT = {
  party: (H, c) => { H.s(cl([[-26, 8], [0, -58], [26, 8]]), c[0]); H.l([[-18, -10], [12, -26]], 1.4); H.l([[-23, 2], [19, -12]], 1.4); H.s(ci(0, -60, 8), c[1]); }, top: (H, c) => { H.s(re(-30, -58, 30, 2), INK); H.s(re(-30, -16, 30, -3), c[0]); H.s(ci(0, 3, 50, 8), INK); }, chef: H => { H.s(scallop(0, -36, 34, 7, 11, { k: .7 }), WHITE); H.s(re(-28, -20, 28, 8), WHITE); }, crown: H => { H.s(cl([[-34, 8], [-38, -34], [-18, -12], [0, -44], [18, -12], [38, -34], [34, 8]]), GOLD); [-38, 0, 38].forEach((x, i) => H.s(ci(x, i === 1 ? -46 : -36, 5), RED)); },
  hard: H => { H.s(cl([...ell(0, 2, 44, 42, 0, -90, 180)]), '#ffc93c'); H.s(rr(-54, -4, 54, 8, 5), '#ffc93c'); H.l([[-12, -38], [-12, -4]], 1.2); H.l([[12, -38], [12, -4]], 1.2); }, cowboy: H => { H.s(sm([[-30, 2], [-28, -38], [-10, -44], [0, -36], [10, -44], [28, -38], [30, 2]]), '#b07a45'); H.s(sm([[-72, -12], [-40, 0], [0, 4], [40, 0], [72, -12], [50, 14], [0, 17], [-50, 14]]), '#b07a45'); H.l(sp([[-30, -7], [0, -2], [30, -7]]), 2.4); }, wizard: (H, c) => { H.s(sm([[-34, 4], [-14, -46], [6, -88], [22, -78], [18, -42], [34, 4]]), '#6a5acd'); H.s(st(-6, -24, 10), GOLD); H.s(st(8, -52, 7), GOLD); H.s(ci(0, 6, 58, 10), '#6a5acd'); }, beanie: (H, c) => { H.s(cl(ell(0, 6, 46, 48, 0, -90, 180)), c[0]); H.s(rr(-50, -4, 50, 14, 8), c[1]); H.s(scallop(0, -48, 11, 7, 4), c[1]); },
  prop: (H, c) => { H.s(cl(ell(0, 6, 44, 38, 0, -90, 180)), RED); H.s(cl([[-14, 6], ...sp([[-14, 6], [-10, -22], [0, -32], [10, -22], [14, 6]])]), GOLD); H.l([[0, -32], [0, -46]], 2); H.s(ell(-20, -48, 20, 6, 8), '#6cc8f0'); H.s(ell(20, -48, 20, 6, -8), '#6cc8f0'); }, fruit: H => { H.s(ci(-22, -20, 15), '#8fce5a'); H.s(ci(22, -18, 15), '#ff9440'); H.s(ci(0, -34, 16), RED); H.s(sm([[10, -40], [36, -54], [48, -40], [34, -40], [20, -28]]), '#ffe04a'); H.s(cl([...ell(0, -8, 46, 24, 0, 90, 180)]), WOOD); }, cone: H => { H.s(cl([[-9, -74], [9, -74], [30, 0], [-30, 0]]), '#ff7a3a'); H.s(cl([[-16, -48], [16, -48], [22, -26], [-22, -26]]), WHITE); H.s(rr(-44, -4, 44, 10, 4), '#ff7a3a'); }, pan: H => { H.s(cl([[-42, -40], [42, -40], [46, 10], [-46, 10]]), GREY); H.s(rr(-48, -46, 48, -36, 4), GREY); H.s(rr(44, -32, 98, -20, 6), INK); }, shade: H => { H.s(cl([[-26, -64], [26, -64], [58, 12], [-58, 12]]), '#ffe27a'); H.l([[-30, -53], [30, -53]], .9); H.l([[-54, 1], [54, 1]], .9); }, bucket: H => { H.s(cl([[-32, -52], [32, -52], [48, 12], [-48, 12]]), '#7cc3f0'); H.l([[-34, -42], [34, -42]]); H.l(ell(0, 6, 62, 40, 0, 100, 160), 1.6); },
  pants: (H, c) => { H.s(sm([[-48, -30], [0, -40], [48, -30], [54, 8], [30, 14], [14, -4], [-14, -4], [-30, 14], [-54, 8]], 8), WHITE); H.l(sp([[-47, -20], [0, -30], [47, -20]]), 1.2); [[-28, -10], [0, -17], [28, -10]].forEach(([x, y]) => H.s(he(x, y, 6), RED, .7)); }, viking: H => { [-1, 1].forEach(e => H.s(petal(e * 38, -14, e * 62, 50, 20, { a: .3, b: .9, bend: -e * 70 }), CREAM)); H.s(cl(ell(0, 6, 44, 46, 0, -90, 180)), GREY); H.s(rr(-48, -4, 48, 10, 4), WOOD); H.s(re(-5, -40, 5, -4), WOOD); }, sleuth: H => { [-1, 1].forEach(e => H.s(sm([[e * 30, 4], [e * 62, 12], [e * 56, 22], [e * 28, 14]]), '#8a6a4a')); H.s(cl(ell(0, 6, 44, 42, 0, -90, 180)), '#b08a5e'); [-20, 0, 20].forEach(x => H.l([[x, -30], [x * 1.4, 4]], .8)); H.l([[-40, -12], [40, -12]], .8); H.s(ci(0, -38, 7), '#8a6a4a'); }, curlers: (H, c) => [-34, -12, 12, 34].forEach((x, i) => { H.s(rr(x - 11, -20 + Math.abs(x) * .3, x + 11, 2 + Math.abs(x) * .3, 7), i % 2 ? c[1] : c[0]); H.l([[x - 11, -9 + Math.abs(x) * .3], [x + 11, -9 + Math.abs(x) * .3]], .8); }), shower: H => { H.s(scallop(0, -6, 48, 10, 7, { k: .72 }), '#a9e4f5'); [[-22, -20], [8, -30], [26, -10], [-4, -6]].forEach(([x, y]) => H.s(ci(x, y, 5), WHITE, .7)); }, flower: (H, c) => { H.s(flo(28, 2, 24, 6), c[0]); H.s(ci(28, 2, 8), GOLD); }, nest: H => { [-14, 4, 20].forEach((x, i) => H.s(ci(x, -22, 11, 14), '#bfe3f0')); H.s(scallop(0, -4, 34, 11, 5, { k: .45 }), WOOD); [[-28, -6, -4, 4], [-10, -10, 22, 0], [4, 4, 32, -8]].forEach(([a, b, d, e]) => H.l([[a, b], [d, e]], .9)); }, plunger: H => { H.s(rr(-5, -84, 5, -26, 4), WOOD); H.s(cl([...ell(0, 2, 32, 34, 0, -90, 180)]), RED); H.s(rr(-37, -4, 37, 8, 4), RED); }, night: (H, c) => { H.s(sm([[-44, 6], [-24, -34], [10, -48], [50, -30], [70, 10], [56, 14], [40, -10], [44, 8]]), c[0]); H.s(rr(-50, -2, 50, 14, 8), WHITE); H.s(ci(64, 18, 9), WHITE); }, sun: (H, c) => { H.s(cl(ell(0, 0, 36, 38, 0, -90, 180)), '#f0d27a'); H.s(ci(0, 5, 80, 14), '#f0d27a'); H.l(sp([[-36, -6], [0, -1], [36, -6]]), 3); }, grad: H => { H.s(cl([[-34, 10], [-34, -12], [34, -12], [34, 10]]), INK); H.s(cl([[0, -40], [66, -20], [0, 0], [-66, -20]]), '#454564'); H.l([[0, -20], [48, -14], [50, 14]], 1.6); H.s(petal(50, 10, 180, 18, 11, {}), GOLD); }, halo: H => { H.s(ci(0, -20, 38, 10), GOLD); H.s(ci(0, -20, 26, 5), WHITE, .8); }, tiny: (H, c) => { H.s(re(-10, -30, 10, -4), INK); H.s(re(-10, -11, 10, -5), RED, .7); H.s(ci(0, -3, 17, 4), INK); }, aerial: H => [-1, 1].forEach(e => { H.l(sp([[e * 14, 4], [e * 18, -22], [e * 30, -40]]), 1.6); H.s(ci(e * 31, -44, 8), '#8ff07a'); }), beret: H => { H.s(sm([[-48, 6], [-40, -22], [0, -34], [46, -26], [62, -4], [30, 8]]), RED); H.l([[2, -33], [6, -44]], 2.4); }, bow: (H, c) => { [-1, 1].forEach(e => H.s(sm([[0, -4], [e * 38, -28], [e * 42, 12]]), c[0])); H.s(ci(0, -4, 9), c[1]); }, foil: H => { H.s(cl([[-46, 8], [-30, -16], [-22, -14], [-10, -42], [0, -62], [8, -40], [24, -18], [30, -20], [46, 8]]), '#d5dde6'); [[-26, -4, -10, -20], [4, -36, -4, -14], [12, -14, 26, -4], [-6, 0, 8, -4]].forEach(([a, b, d, e]) => H.l([[a, b], [d, e]], .9)); }, wig: (H, c) => { H.s(scallop(0, -14, 56, 11, 12, { k: .75 }), c[2]); [[-30, -20], [0, -38], [28, -18]].forEach(([x, y]) => H.l(ell(x, y, 9, 8, 0, -60, 260), .9)); }, mohawk: (H, c) => H.s(cl([[-20, 6], [-28, -28], [-13, -14], [-10, -48], [2, -22], [12, -50], [15, -16], [30, -30], [20, 6]]), c[0]), pirate: H => { H.s(sm([[-62, 6], [-46, -28], [0, -46], [46, -28], [62, 6], [0, -6]]), INK); H.s(ci(0, -20, 9), WHITE); H.l([[-14, -6], [14, -14]], 1); }, spaghetti: H => { H.s(cl(ell(0, 4, 52, 40, 0, -90, 180)), '#ffe9a0'); range(5).forEach(i => H.l(range(22).map(j => [-50 + j * 4.8, -10 + Math.sin(j * .7 + i) * 7 - Math.cos((j - 10.5) / 7) * (10 + i * 5)]), 1.2)); H.s(ci(-14, -30, 10), '#a5553a'); H.s(ci(14, -32, 10), '#a5553a'); }
};
/* ---------- things to wear. x is measured from the middle of the face ---------- */
const WEAR = {
  shades: (A, k) => { A.z(4.4); [-1, 1].forEach(e => A.s(rr(e * k.g - 17 * k.f, k.eyeY - 12 * k.f, e * k.g + 17 * k.f, k.eyeY + 13 * k.f, 8 * k.f), INK)); A.l([[-k.g + 16 * k.f, k.eyeY - 5], [k.g - 16 * k.f, k.eyeY - 5]], 2.4); [-1, 1].forEach(e => A.wash(cl([[e * k.g - 9 * k.f, k.eyeY - 6 * k.f], [e * k.g - 2 * k.f, k.eyeY - 6 * k.f], [e * k.g - 8 * k.f, k.eyeY + 5 * k.f], [e * k.g - 13 * k.f, k.eyeY + 5 * k.f]]), '#8d8db0')); }, specs: (A, k) => { A.z(4.4); [-1, 1].forEach(e => A.l(ci(e * k.g, k.eyeY, 18 * k.f), 1.7)); A.l([[-k.g + 18 * k.f, k.eyeY], [k.g - 18 * k.f, k.eyeY]], 1.7); }, monocle: (A, k) => { A.z(4.4); A.l(ci(k.g, k.eyeY, 18 * k.f), 2); A.l(sp([[k.g + 16 * k.f, k.eyeY + 8], [k.g + 34, k.eyeY + 40], [k.g + 22, k.eyeY + 72]]), .9); }, tash: (A, k) => { A.z(4.3); const y = (k.my ?? k.fy + 27 * k.f) - 4; [-1, 1].forEach(e => A.s(sm([[0, y - 3], [e * 16, y - 7], [e * 34, y - 2], [e * 42, y - 12], [e * 36, y + 9], [e * 14, y + 8]]), '#5a3a2a')); }, beard: (A, k) => { A.z(2.6); const y = (k.my ?? k.fy + 27 * k.f); A.s(sm([[-42, y - 14], [-22, y - 6], [0, y - 9], [22, y - 6], [42, y - 14], [34, y + 28], [0, y + 54], [-34, y + 28]]), '#8a5a3a'); }, nose: (A, k) => { A.z(4.5); A.s(ci(0, (k.my ?? k.fy + 27 * k.f) - 12, 12 * k.f), '#ff4d4d'); }, patch: (A, k) => { A.z(4.4); A.l([[-k.hw, k.eyeY - 24], [k.hw, k.eyeY + 8]], 1.6); A.s(cl(ell(k.g, k.eyeY, 17 * k.f, 17 * k.f, 0, 100, 160).concat(ell(k.g, k.eyeY, 17 * k.f, 17 * k.f, 0, -100, 200))), INK); }, mask: (A, k) => { A.z(2.8); A.s(sm([[-k.g - 26, k.eyeY - 4], [-k.g, k.eyeY - 24], [0, k.eyeY - 12], [k.g, k.eyeY - 24], [k.g + 26, k.eyeY - 4], [k.g, k.eyeY + 22], [0, k.eyeY + 8], [-k.g, k.eyeY + 22]]), INK); }, snorkel: (A, k) => { A.z(2.8); A.s(rr(-k.g - 22, k.eyeY - 22, k.g + 22, k.eyeY + 20, 14), '#a9e4f5'); A.l([[k.g + 26, k.eyeY + 34], [k.g + 40, k.eyeY + 26], [k.g + 40, k.eyeY - 62]], 5); }, sleepmask: (A, k) => { A.z(4.4); A.s(rr(-k.g - 22, k.eyeY - 15, k.g + 22, k.eyeY + 15, 13), '#8f7fd0'); [-1, 1].forEach(e => A.l(ell(e * k.g, k.eyeY - 3, 9, 7, 0, 100, 160), 1.4)); },
  bow: (A, k, c) => { A.z(2.7); const y = k.neck; [-1, 1].forEach(e => A.s(cl([[0, y], [e * 26, y - 14], [e * 26, y + 14]]), c[0])); A.s(ci(0, y, 6), c[1]); }, tie: (A, k, c) => { A.z(2.7); const y = k.neck; A.s(cl([[-6, y + 6], [6, y + 6], [14, y + 48], [0, y + 64], [-14, y + 48]]), c[0]); A.s(cl([[-10, y - 8], [10, y - 8], [6, y + 7], [-6, y + 7]]), c[0]); A.l([[-9, y + 26], [10, y + 34]], 1.4); }, scarf: (A, k, c) => { A.z(2.7); const y = k.neck, w = k.ax + 4; A.s(sm([[-w, y - 8], [0, y + 4], [w, y - 8], [w, y + 9], [0, y + 20], [-w, y + 9]]), c[0]); A.s(cl([[w * .3, y + 10], [w * .3 + 22, y + 8], [w * .3 + 28, y + 60], [w * .3 + 6, y + 62]]), c[0]); [18, 34].forEach(d => A.l([[w * .3 + 2, y + d + 10], [w * .3 + 24, y + d + 8]], 1.4)); }, tutu: (A, k, c) => { A.z(2.7); A.s(scallop(0, -58, k.ax + 34, 15, 9, { k: .26 }), PINK); A.s(scallop(0, -66, k.ax + 22, 13, 7, { k: .24 }), '#ffc9d6'); }, cape: (A, k, c) => { A.z(-3); A.s(sm([[-k.ax + 4, k.neck - 4], [k.ax - 4, k.neck - 4], [k.ax + 58, -26], [k.ax + 14, -34], [0, -22], [-k.ax - 14, -34], [-k.ax - 40, -22]], 8), c[0]); }, apron: (A, k, c) => { A.z(2.7); A.s(rr(-32, k.neck + 14, 32, -28, 8), WHITE); A.l([[-26, k.neck + 14], [-20, k.neck - 6]], 1.4); A.l([[26, k.neck + 14], [20, k.neck - 6]], 1.4); A.s(re(-16, -62, 16, -42), c[1], .8); }, ring: (A, k, c) => { A.z(2.7); A.s(rr(-k.ax - 30, -84, k.ax + 30, -40, 21), c[0]); [-.8, -.3, .3, .8].forEach(u => A.l([[u * (k.ax + 14), -84], [u * (k.ax + 18), -41]], 1.6)); }, medal: (A, k) => { A.z(2.7); A.s(cl([[-20, k.neck], [-10, k.neck], [6, k.neck + 34], [-4, k.neck + 38]]), RED); A.s(cl([[20, k.neck], [10, k.neck], [-6, k.neck + 34], [4, k.neck + 38]]), RED); A.s(ci(0, k.neck + 48, 15), GOLD); A.s(st(0, k.neck + 48, 9), WHITE, .7); }, band: (A, k, c) => { A.z(2.6); const y = k.eyeY - 23 * k.f; A.s(sm([[-k.hw - 6, y], [0, y - 8], [k.hw + 6, y], [k.hw + 6, y + 9], [0, y + 2], [-k.hw - 6, y + 9]]), c[0]); }, vest: (A, k, c) => { A.z(2.6); [-1, 1].forEach(e => A.s(cl([[e * 8, k.neck], [e * (k.ax - 2), k.neck + 2], [e * (k.ax + 6), -40], [e * 12, -36]]), '#ff9a3c')); [-1, 1].forEach(e => A.l([[e * 11, -62], [e * (k.ax + 4), -62]], 3)); }, pearls: (A, k) => { A.z(2.7); range(9).forEach(i => A.s(ci((i - 4) * k.ax / 5, k.neck + 12 - (i - 4) ** 2 * .9, 5.5), WHITE)); }, plaster: (A, k) => { A.z(2.6); A.s(cl([[k.hw * .3, k.eyeY - 36], [k.hw * .3 + 26, k.eyeY - 26], [k.hw * .3 + 22, k.eyeY - 16], [k.hw * .3 - 4, k.eyeY - 26]]), '#f7cfa0'); }, tag: (A, k) => { A.z(2.7); A.s(re(-34, k.neck + 8, 34, k.neck + 46), WHITE); A.s(re(-34, k.neck + 8, 34, k.neck + 20), RED); write(A, k.tag || 'BOB', 0, k.neck + 34, 54, 18, 3); }, towel: (A, k, c) => { A.z(2.7); A.s(cl([[-k.ax - 6, -88], [k.ax + 6, -88], [k.ax + 10, -26], [-k.ax - 10, -26]]), c[1]); A.l([[k.ax * .4, -88], [k.ax * .5, -26]]); A.l([[-k.ax - 9, -36], [k.ax + 9, -36]], .9); }, belt: (A, k) => { A.z(2.7); A.s(rr(-k.ax - 8, -76, k.ax + 8, -56, 4), INK); A.s(rr(-18, -84, 18, -48, 6), GOLD); A.s(st(0, -66, 10), WHITE, .7); }
};
const WEARSAY = { shades: 'Sunglasses', specs: 'Glasses', monocle: 'A monocle on a string', tash: 'A splendid moustache', beard: 'A bushy beard', nose: 'A round red nose', patch: 'An eye patch', mask: 'A sneaky mask', snorkel: 'A mask and snorkel', sleepmask: 'A sleep mask', bow: 'A bow tie', tie: 'A tie', scarf: 'A scarf', tutu: 'A frilly tutu', cape: 'A cape', apron: 'An apron', ring: 'A rubber ring', medal: 'A gold medal', band: 'A sweat band', vest: 'A bright safety vest', pearls: 'A string of pearls', plaster: 'A sticking plaster', tag: 'A name badge', towel: 'A towel', belt: 'A champion belt' };
const HATSAY = { party: 'A party hat', top: 'A top hat', chef: 'A chef hat', crown: 'A crown', hard: 'A hard hat', cowboy: 'A cowboy hat', wizard: 'A wizard hat', beanie: 'A bobble hat', prop: 'A propeller cap', fruit: 'A bowl of fruit for a hat', cone: 'A traffic cone for a hat', pan: 'A saucepan for a hat', shade: 'A lampshade for a hat', bucket: 'A bucket for a hat', pants: 'Underpants for a hat', viking: 'A helmet with horns', sleuth: 'A detective hat', curlers: 'Hair curlers', shower: 'A shower cap', flower: 'A big flower', nest: 'A nest with eggs in it', plunger: 'A plunger, stuck on top', night: 'A nightcap', sun: 'A sun hat', grad: 'A graduation cap', halo: 'A halo', tiny: 'A very tiny top hat', aerial: 'Two springy feelers', beret: 'A beret', bow: 'A bow', foil: 'A tinfoil hat', wig: 'A big curly wig', mohawk: 'A spiky mohawk', pirate: 'A pirate hat', spaghetti: 'Spaghetti, on top' };
/* ---------- things to hold. 0,0 is the hand ---------- */
const HOLD = {
  mug: (A, c) => { A.l(ell(19, -10, 9, 10, 0, 0, 180), 2.4); A.s(rr(-17, -26, 17, 8, 5), c[0]); [-6, 6].forEach(x => A.l(range(7).map(i => [x + Math.sin(i) * 3, -32 - i * 4]), .9)); }, phone: A => { A.s(rr(-13, -34, 13, 14, 4), INK); A.s(re(-9, -29, 9, 7), '#a9e4f5', .6); }, balloon: (A, c) => { A.l(sp([[0, 0], [8, -40], [-4, -76]]), 1); A.s(sy([[0, -146], [24, -132], [28, -108], [0, -76]]).map(([x, y]) => [x - 4, y]), c[0]); }, umbrella: (A, c) => { A.l([[0, 10], [0, -96]], 2.4); A.s(cl([...ell(0, -84, 70, 48, 0, -90, 180), ...range(4).flatMap(i => ell(52.5 - i * 35, -84, 17.5, 8, 0, 90, -180))]), c[0]); }, case: A => { A.l(ell(0, 4, 11, 9, 0, -90, 180), 2.4); A.s(rr(-32, 6, 32, 50, 5), '#9a6038'); A.l([[-32, 24], [32, 24]]); A.s(re(-6, 20, 6, 30), GOLD, .8); }, rod: A => { A.l([[-8, 18], [64, -86]], 2.4); A.l([[64, -86], [70, 20]], .8); A.s(sm([[70, 22], [80, 34], [70, 46], [60, 34]]), '#8fc7f2'); A.s(cl([[70, 44], [62, 56], [78, 56]]), '#8fc7f2'); }, slice: A => { A.s(cl([[-20, -28], [22, -20], [-6, 26]]), '#ffd25e'); A.s(ell(1, -25, 24, 7, 10), '#d9964c'); [[-4, -10], [6, -4]].forEach(([x, y]) => A.s(ci(x, y, 5), '#d9483c', .8)); }, cone: (A, c) => { A.s(cl([[-12, -14], [12, -14], [0, 24]]), '#e2a860'); A.s(ci(0, -24, 16), PINK); A.s(ci(0, -44, 13), '#bfeed4'); }, lens: A => { A.l([[0, 10], [0, -14]], 4); A.s(ci(0, -36, 23), '#d8f1fa'); A.l(ell(0, -36, 14, 14, 0, -80, 60), 1); }, broom: A => { A.l([[0, -70], [0, 40]], 3); A.s(cl([[-12, 38], [12, 38], [24, 84], [-24, 84]]), '#f0c860'); [-8, 0, 8].forEach(x => A.l([[x, 46], [x * 1.8, 84]], .8)); }, trophy: A => { [-1, 1].forEach(e => A.l(ell(e * 22, -44, 11, 13, 0, e > 0 ? 0 : 180, 180), 2)); A.s(cl([[-24, -62], [24, -62], ...sp([[22, -44], [8, -22], [-8, -22], [-22, -44]])]), GOLD); A.s(re(-5, -24, 5, -6), GOLD); A.s(re(-17, -8, 17, 4), WOOD); }, remote: A => { A.s(rr(-9, -32, 9, 12, 4), INK); [-24, -14, -4].forEach(y => A.s(ci(0, y, 3), RED, .5)); }, mic: A => { A.s(cl([[-6, -14], [6, -14], [4, 20], [-4, 20]]), INK); A.s(ci(0, -22, 13), GREY); A.l([[-12, -22], [12, -22]], .7); A.l([[0, -34], [0, -10]], .7); }, brush: (A, c) => { A.l([[4, 24], [-4, -26]], 3); A.s(petal(-3, -22, -6, 26, 15, { a: .4, b: .8 }), c[0]); }, flower: (A, c) => { A.l(sp([[0, 28], [2, 0], [0, -40]]), 2); A.s(petal(2, 4, 60, 24, 12, {}), LEAF); A.s(flo(0, -50, 22, 6), c[0]); A.s(ci(0, -50, 7), GOLD); }, fork: A => { A.l([[0, 24], [0, -24]], 2.6); [-8, 0, 8].forEach(x => A.l([[x, -46], [x, -28], [0, -22]], 1.8)); }, baguette: A => { A.s(ell(14, -30, 11, 66, 24), '#dfa055'); [-26, -4, 18].forEach(d => A.l([[14 - d * .4 - 7, -30 + d], [14 - d * .4 + 8, -36 + d]], 1)); }, plunger: A => { A.s(rr(-4, -56, 4, 18, 3), WOOD); A.s(cl(ell(0, -54, 23, 26, 0, -90, 180)), RED); A.s(rr(-27, -58, 27, -49, 3), RED); }, loo: A => { A.s(cl([[-20, -30], [-20, 8], [20, 8], [20, 56], [28, 56], [28, -30]]), WHITE); A.s(re(-20, -30, 20, 8), WHITE); A.s(ci(0, -30, 20, 7), WHITE); A.s(ci(0, -30, 7, 3), WOOD, .7); }, map: A => { A.s(cl([[-34, -34], [-12, -26], [12, -34], [34, -26], [34, 18], [12, 10], [-12, 18], [-34, 10]]), CREAM); A.l([[-12, -26], [-12, 18]], .8); A.l([[12, -34], [12, 10]], .8); A.l(sp([[-26, 0], [-4, -10], [10, 2]]), 1.2); A.l([[18, -20], [28, -10]], 1.8); A.l([[28, -20], [18, -10]], 1.8); }, wand: A => { A.l([[0, 20], [0, -30]], 3); A.s(st(0, -42, 18), GOLD); }, horn: A => { A.s(cl([[-6, -8], [40, -32], [40, 24], [-6, 4]]), RED); A.s(ell(40, -4, 7, 28), WHITE); [[54, -20, 68, -28], [56, -4, 72, -4], [54, 12, 68, 20]].forEach(([a, b, d, e]) => A.l([[a, b], [d, e]], 1.4)); }, lolly: (A, c) => { A.l([[0, 26], [0, -18]], 2.6); A.s(ci(0, -40, 24), PINK); A.l(range(34).map(j => polar(0, -40, j * 24, 20 - j * .56)), 1.3); }, hammer: A => { A.s(rr(-4, -44, 4, 22, 3), WOOD); A.s(rr(-24, -60, 20, -40, 4), GREY); }, bone: A => { const p = [[-24, -8], [24, -8]]; A.s(sm([[-20, -7], [20, -7], [28, -18], [38, -8], [32, 0], [38, 8], [28, 18], [20, 7], [-20, 7], [-28, 18], [-38, 8], [-32, 0], [-38, -8], [-28, -18]], 5), CREAM); }, fish: A => { A.s(cl([[-4, 26], [-18, 50], [10, 50]]), '#8fc7f2'); A.s(ell(-2, 0, 15, 32), '#8fc7f2'); A.l([[-8, -16], [-2, -10]], 1); A.l([[-2, -16], [-8, -10]], 1); }, sock: (A, c) => { A.s(sm([[-11, -10], [11, -10], [11, 26], [34, 38], [30, 52], [-6, 46], [-12, 28]]), c[1]); A.l([[-11, 2], [11, 2]], 2); }, camera: A => { A.s(rr(-26, -26, 26, 12, 5), INK); A.s(re(-10, -34, 10, -24), INK); A.s(ci(0, -6, 13), '#a9e4f5'); A.s(ci(0, -6, 6), INK, .7); }, flip: A => { A.l([[0, 22], [0, -22]], 3); A.s(rr(-15, -56, 15, -20, 4), GREY); [-6, 0, 6].forEach(x => A.l([[x, -48], [x, -30]], 1.4)); }, clip: A => { A.s(re(-22, -40, 22, 16), WOOD); A.s(re(-17, -32, 17, 11), WHITE, .8); A.s(re(-8, -44, 8, -34), GREY, .8); [-22, -12, -2].forEach(y => A.l([[-11, y], [11, y]], .8)); }, bag: (A, c) => { A.l(ell(0, 8, 12, 14, 0, -90, 180), 1.6); A.s(cl([[-24, 8], [24, 8], [28, 60], [-28, 60]]), c[1]); A.s(he(0, 34, 10), RED, .8); }, cash: A => { [18, 4, -10].forEach(r => A.s(cl([[-26, -26], [26, -26], [26, 2], [-26, 2]].map(([u, v]) => { const a = r * DEG; return [u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a)]; })), '#9ed8a0')); A.s(ci(2, -13, 8), WHITE, .8); }, sand: A => { A.s(cl([[-14, -40], [14, -40], [2, -14], [14, 12], [-14, 12], [-2, -14]]), '#e9f6fb'); A.s(cl([[-9, 9], [9, 9], [0, -4]]), GOLD, .7); A.s(re(-18, -47, 18, -39), WOOD); A.s(re(-18, 11, 18, 19), WOOD); }, racket: A => { A.l([[0, 20], [0, -16]], 3.4); A.s(ci(0, -44, 21, 28), '#fdf8e4'); [-10, 0, 10].forEach(x => A.l([[x, -68], [x, -20]], .6)); [-56, -44, -32].forEach(y => A.l([[-19, y], [19, y]], .6)); }, duck: A => { A.s(sm([[-26, -12], [0, -14], [26, -24], [22, 8], [-20, 10]]), '#ffdc3c'); A.s(ci(-14, -26, 15), '#ffdc3c'); A.s(ci(-32, -23, 8, 4), '#ff8a3c'); A.d(-17, -29, 3); }, ticket: A => { A.s(re(-28, -26, 28, 2), CREAM); write(A, 'NO 987', 0, -12, 46, 14, 2.4); }, duster: (A, c) => { A.l([[0, 22], [0, -12]], 3); A.s(scallop(0, -34, 17, 8, 8, { k: 1.3 }), c[0]); }, scissors: A => { A.l([[-6, 4], [10, -48]], 3); A.l([[6, 4], [-10, -48]], 3); [-1, 1].forEach(e => A.s(ci(e * 11, 14, 9), RED)); }, bill: A => { A.s(cl([[-16, -30], [16, -30], [16, 100], [10, 94], [4, 100], [-3, 94], [-10, 100], [-16, 94]]), WHITE); range(11).forEach(i => A.l([[-10, -20 + i * 10], [i % 3 ? 10 : 3, -20 + i * 10]], .8)); }, candle: A => { A.s(re(-7, -34, 7, 2), '#f4b8e0'); A.s(petal(0, -34, 0, 22, 12, { a: .4, b: .9 }), '#ff9f3a'); A.s(ci(0, 4, 19, 6), GOLD); }, shell: A => { A.s(rr(-14, -44, 14, -4, 12), INK); A.l([[0, -4], [0, 14]], 2.4); }, watering: (A, c) => { A.l([[-28, -2], [-60, -28]], 5); A.s(cl([[-28, -20], [22, -20], [22, 24], [-28, 24]]), c[0]); A.l(ell(24, 0, 14, 18, 0, 0, 180), 3); [[-66, -14], [-60, -4], [-70, 2]].forEach(([x, y]) => A.l([[x, y], [x - 2, y + 9]], 1.3)); }, spoon: A => { A.s(rr(-7, -20, 7, 84, 6), GREY); A.s(sy([[0, -96], [28, -72], [22, -34], [0, -16]]), '#dde4ea'); A.l(ell(-8, -62, 9, 20, 0, 200, 120), 1); }
};
const HOLDSAY = { spoon: 'A gigantic spoon', case: 'A briefcase', rod: 'A fishing rod with a catch', slice: 'A slice of pizza', cone: 'An ice cream', lens: 'A magnifying glass', mic: 'A microphone', loo: 'A roll of toilet paper', horn: 'A loudhailer', lolly: 'A giant lolly', flip: 'A spatula', clip: 'A clipboard', cash: 'A fan of money', sand: 'An egg timer', racket: 'A tennis racket', duck: 'A rubber duck', ticket: 'A ticket', duster: 'A feather duster', bill: 'A very long bill', watering: 'A watering can', shell: 'An ice lolly', map: 'A treasure map', broom: 'A broom', baguette: 'A baguette, held like a sword', brush: 'A paintbrush', remote: 'The remote control' };
/* ---------- things held in both hands, in front. 0,0 is the middle of the chest ---------- */
const BOTH = {
  book: [56, (A, c) => { [-1, 1].forEach(e => A.s(cl([[0, -34], [e * 54, -42], [e * 54, 26], [0, 34]]), c[0])); [-1, 1].forEach(e => A.l([[e * 10, -26], [e * 10, 24]], .7)); A.s(st(28, -8, 11), GOLD, .8); }, 'An open book'], news: [62, A => { A.s(re(-62, -48, 62, 40), '#f7f4ea'); A.l([[0, -48], [0, 40]], 1); write(A, 'NEWS', -31, -34, 48, 14, 2.6, 1.3); A.s(re(8, -40, 54, -8), GREY, .8); [-20, -10, 0, 10, 20, 30].forEach(y => A.l([[-54, y], [-8, y]], .7)); [2, 12, 22, 32].forEach(y => A.l([[8, y], [54, y]], .7)); }, 'A newspaper'], cake: [50, A => { A.s(re(-40, -18, 40, 18), '#f6b7d2'); A.s(cl([...range(17).map(i => [-40 + i * 5, -8 + Math.sin(i * 1.3) * 5]), [40, -20], [-40, -20]]), WHITE); [-24, 0, 24].forEach(x => { A.l([[x, -20], [x, -40]], 3); A.s(petal(x, -40, 0, 15, 9, { a: .4, b: .9 }), '#ff9f3a'); }); A.s(ci(0, 20, 56, 8), WHITE); }, 'A birthday cake'], present: [40, (A, c) => { A.s(re(-38, -8, 38, 48), c[1]); A.s(re(-7, -8, 7, 48), c[0]); A.s(re(-43, -20, 43, -4), c[1]); [-1, 1].forEach(e => A.s(petal(0, -19, e * 72, 32, 16, {}), c[0])); }, 'A present'], teddy: [30, A => { [-1, 1].forEach(e => { A.s(ci(e * 17, -46, 9), '#c98f58'); A.s(ci(e * 24, 4, 10), '#c98f58'); A.s(ci(e * 15, 32, 12), '#c98f58'); }); A.s(ci(0, 6, 23, 26), '#c98f58'); A.s(ci(0, -32, 24, 21), '#c98f58'); A.s(ci(0, -26, 10, 7), CREAM, .8); [-9, 9].forEach(x => A.d(x, -36, 3.4)); A.d(0, -28, 3); }, 'A small teddy'], knit: [38, (A, c) => { A.l([[-52, -30], [16, 6]], 2.4); A.l([[52, -30], [-16, 6]], 2.4); A.s(cl([[-30, -4], [30, -4], [34, 78], [-34, 78]]), c[0]); [10, 24, 38, 52, 66].forEach(y => A.l(range(15).map(i => [-32 + i * 4.5, y + (i % 2) * 5]), .7)); }, 'Some knitting'], guitar: [34, (A) => { A.s(cl([[24, -22], [110, -78], [116, -68], [32, -8]]), '#7d5230'); A.s(rr(104, -92, 130, -66, 4), '#7d5230'); A.s(sm([[36, -30], [44, 0], [16, 20], [-6, 40], [-44, 38], [-50, 0], [-26, -18], [0, -34]]), '#e8a05a'); A.s(ci(6, -4, 11), INK); A.l([[-30, 22], [104, -74]], .7); }, 'A guitar'], pizzabox: [62, A => { A.s(cl([[-58, -34], [58, -34], [70, 12], [-70, 12]]), CREAM); A.s(re(-70, 12, 70, 28), '#e6d3a8'); write(A, 'PIZZA', 0, -11, 80, 26, 4, 1.4); }, 'A pizza box'], laptop: [54, A => { A.s(rr(-50, -44, 50, 24, 5), GREY); A.s(he(0, -8, 10), WHITE); A.s(cl([[-54, 24], [54, 24], [62, 34], [-62, 34]]), '#a9b2c0'); }, 'A laptop'], tray: [60, A => { A.s(rr(-14, -38, 12, -4, 4), WHITE); A.s(sm([[18, -4], [20, -22], [36, -30], [50, -22], [52, -4]]), '#c98f58'); A.s(ci(-38, -14, 14), RED); A.s(rr(-66, -5, 66, 6, 4), WOOD); }, 'A tray of snacks'], box: [54, A => { A.s(re(-52, -30, 52, 40), '#d9b07a'); A.s(re(-9, -30, 9, 40), '#eed3a4', .8); A.s(cl([[-52, -30], [-70, -48], [-10, -48], [0, -30]]), '#e6c290'); A.s(cl([[52, -30], [70, -48], [10, -48], [0, -30]]), '#e6c290'); }, 'A cardboard box'], pumpkin: [44, A => { A.s(re(-5, -40, 5, -24), LEAF); [-1, 1].forEach(e => A.s(ci(e * 25, 4, 25, 31), '#ff9440')); A.s(ci(0, 4, 23, 33), '#ff9440'); }, 'A pumpkin'], ball: [40, (A, c) => { A.s(ci(0, 0, 36), WHITE); A.s(range(6).map(i => polar(0, 0, i * 72, 14)), INK); range(5).forEach(i => A.l([polar(0, 0, i * 72, 14), polar(0, 0, i * 72, 35)], 1)); }, 'A football'], squeeze: [44, (A) => { A.s(cl([[-34, -28], ...range(9).map(i => [-34 + i * 8.5, i % 2 ? -34 : -22]), [34, 28], ...range(9).map(i => [34 - i * 8.5, i % 2 ? 34 : 22])]), WHITE); range(7).forEach(i => A.l([[-25 + i * 8.5, -26], [-25 + i * 8.5, 26]], .8)); [-1, 1].forEach(e => A.s(re(e * 34, -34, e * 54, 34), RED)); }, 'An accordion']
};
/* ---------- things to sit in, stand on or hide behind: [how high it lifts them, half its width, back part, front part, legs hidden?] ---------- */
const wheel = (A, x, y, r) => { A.s(ci(x, y, r), INK); A.s(ci(x, y, r * .5), GREY); };
const RIDE = {
  sofa: [22, 136, (A, c) => { A.s(rr(-112, -146, 112, -30, 22), c[0]); }, (A, c) => { A.s(rr(-112, -62, 112, -16, 9), pl(c[0], .2)); [-1, 1].forEach(e => A.s(rr(e < 0 ? -138 : 100, -96, e < 0 ? -100 : 138, -14, 16), c[0])); [-116, 106].forEach(x => A.s(re(x, -14, x + 10, 0), WOOD)); }, 1, 'A comfy sofa'], loo: [44, 74, A => { A.s(rr(-58, -176, 58, -90, 8), '#eef4f8'); A.s(rr(-64, -188, 64, -172, 5), '#ffffff'); }, A => { A.s(sm([[-62, -76], [62, -76], [50, -38], [28, -20], [34, 0], [-34, 0], [-28, -20], [-50, -38]]), '#ffffff'); A.s(rr(-68, -88, 68, -72, 8), '#e2ecf2'); }, 1, 'A toilet'], throne: [30, 86, (A, c) => { A.s(cl([[-74, 0], [-74, -230], [-52, -204], [-28, -248], [0, -212], [28, -248], [52, -204], [74, -230], [74, 0]]), GOLD); A.s(rr(-54, -196, 54, -30, 10), RED); }, A => { A.s(rr(-80, -58, 80, -34, 8), RED); [-1, 1].forEach(e => A.s(rr(e < 0 ? -88 : 66, -92, e < 0 ? -66 : 88, 0, 8), GOLD)); A.s(re(-66, -34, 66, 0), GOLD); }, 1, 'A golden throne'], bed: [40, 134, A => { A.s(rr(-128, -176, 128, -20, 12), WOOD); A.s(rr(-78, -170, 78, -100, 22), WHITE); }, (A, c) => { A.s(cl([[-124, -78], ...sp([[-124, -78], [-60, -92], [0, -84], [60, -94], [124, -78]]), [130, -18], [-130, -18]]), c[0]); A.l([[-124, -58], [124, -58]], 1); [[-90, -40], [-40, -32], [10, -42], [60, -32], [100, -42]].forEach(([x, y]) => A.s(st(x, y, 9), pl(c[0], .6), .7)); [-124, 112].forEach(x => A.s(re(x, -18, x + 12, 0), WOOD)); }, 1, 'A bed with a starry blanket'], bath: [34, 124, null, A => { A.z(8.2); [[-84, -90, 20], [-50, -98, 24], [-12, -92, 20], [24, -98, 23], [60, -92, 21], [90, -86, 16]].forEach(([x, y, r]) => A.s(ci(x, y, r), '#eaf8ff')); A.z(8.6); A.s(sm([[-112, -78], [112, -78], [98, -24], [70, -12], [-70, -12], [-98, -24]]), WHITE); A.s(rr(-122, -88, 122, -72, 8), WHITE); [-1, 1].forEach(e => A.s(ci(e * 64, -7, 12, 8), GOLD)); }, 1, 'A bath full of bubbles'], box: [16, 96, null, A => { A.s(re(-72, -78, 72, 0), '#d9b07a'); A.s(cl([[-72, -78], [-100, -54], [-92, -46], [-72, -62]]), '#e6c290'); A.s(cl([[72, -78], [100, -54], [92, -46], [72, -62]]), '#e6c290'); A.l([[-52, -20], [-52, -44], [-58, -36]], 1.4); A.l([[-52, -44], [-46, -36]], 1.4); }, 1, 'A cardboard box'], cart: [58, 104, null, A => { A.s(cl([[-84, -124], [78, -124], [62, -52], [-66, -52]]), '#e6eef4'); [-106, -88, -70].forEach(y => A.l([[-82 + (y + 124) * .22, y], [75 - (y + 124) * .2, y]], .9)); [-50, -20, 10, 40].forEach(x => A.l([[x, -124], [x * .8, -52]], .9)); A.l([[78, -124], [100, -134], [112, -132]], 3); A.l([[62, -52], [54, -22], [-60, -22]], 2.4); [-52, 48].forEach(x => wheel(A, x, -11, 11)); }, 1, 'A shopping trolley'], car: [44, 134, (A, c) => { }, (A, c) => { A.s(sm([[-126, -34], [-124, -70], [-84, -84], [0, -82], [84, -86], [122, -70], [128, -34], [100, -22], [-100, -22]]), c[0]); A.s(ci(114, -58, 9), GOLD); A.s(rr(-136, -40, -100, -26, 6), GREY); A.s(rr(102, -40, 138, -26, 6), GREY); A.l([[-30, -80], [-34, -26]], 1); A.l([[-24, -60], [-10, -60]], 2); [-76, 76].forEach(x => wheel(A, x, -23, 23)); }, 1, 'A little car'], boat: [36, 132, null, (A, c) => { A.z(8.5); A.s(cl([[-124, -78], [124, -78], [84, -18], [-84, -18]]), c[0]); A.s(rr(-130, -88, 130, -72, 5), WOOD); A.z(9); A.s(cl([...range(41).map(i => [-140 + i * 7, -26 + Math.sin(i * .8) * 6]), [140, 4], [-140, 4]]), '#8fd4f2'); }, 1, 'A rowing boat on the waves'], rocket: [40, 96, A => { A.s(cl([[-30, -10], [0, 28], [30, -10]]), '#ff9f3a'); }, (A, c) => { [-1, 1].forEach(e => A.s(cl([[e * 50, -66], [e * 92, -6], [e * 44, -14]]), RED)); A.s(sm([[-62, -96], [62, -96], [56, -30], [34, -6], [-34, -6], [-56, -30]]), '#e8eef4'); A.s(ci(0, -50, 19), '#8fd4f2'); A.s(rr(-68, -104, 68, -90, 6), RED); }, 1, 'A home-made rocket'], barrel: [14, 70, null, A => { A.s(sm([[-54, -92], [54, -92], [64, -48], [52, -2], [-52, -2], [-64, -48]]), WOOD); [-72, -24].forEach(y => A.l(sp([[-60, y], [0, y + 6], [60, y]]), 3)); [-22, 22].forEach(x => A.l([[x, -90], [x * 1.1, -4]], .8)); }, 1, 'A barrel'], teacup: [22, 100, null, (A, c) => { A.l(ell(82, -56, 22, 24, 0, 0, 180), 5); A.s(cl([[-80, -96], [80, -96], ...sp([[80, -96], [66, -36], [30, -12], [-30, -12], [-66, -36], [-80, -96]])]), WHITE); [-44, 0, 44].forEach(x => { A.s(flo(x, -62, 13, 5), c[0], .8); A.s(ci(x, -62, 4), GOLD, .7); }); A.s(ci(0, -6, 88, 10), WHITE); }, 1, 'A giant teacup'], desk: [0, 132, null, (A, c) => { A.s(re(-112, -70, 112, 0), '#d9a868'); A.s(re(-126, -84, 126, -68), WOOD); A.l([[-40, -68], [-40, 0]], 1); A.l([[40, -68], [40, 0]], 1); [-88, 64].forEach(x => A.l([[x, -40], [x + 24, -40]], 2.4)); A.z(8.6); A.s(re(56, -98, 106, -84), WHITE); A.s(re(60, -110, 102, -98), WHITE); A.s(re(54, -122, 104, -110), WHITE); }, 1, 'A desk with a pile of paper'], counter: [0, 132, null, (A, c) => { A.s(re(-118, -66, 118, 0), c[1]); A.s(re(-130, -80, 130, -64), WHITE); [-70, 0, 70].forEach(x => A.s(rr(x - 26, -52, x + 26, -8, 4), pl(c[1], .35), .8)); }, 1, 'A kitchen counter'], pulpit: [0, 78, null, (A, c) => { A.s(cl([[-56, -80], [56, -80], [44, 0], [-44, 0]]), WOOD); A.s(rr(-68, -94, 68, -78, 4), '#a8703e'); A.s(st(0, -42, 18), GOLD); A.l(sp([[30, -94], [36, -112], [26, -124]]), 2); A.s(ci(24, -128, 8), INK); }, 1, 'A speaker stand with a microphone'], hole: [-30, 100, null, A => { A.s(sm([[-96, -30], [-60, -56], [0, -48], [60, -56], [96, -30], [70, -6], [-70, -6]]), '#a8703e'); A.l([[-50, -28], [-40, -26]], 2); A.l([[24, -30], [36, -28]], 2); }, 1, 'A hole with a heap of soil'], pot: [26, 88, null, A => { A.s(rr(-72, -92, 72, 0, 16), '#8fa3b5'); A.s(rr(-80, -100, 80, -86, 6), '#a9bccd'); [-1, 1].forEach(e => A.l(ell(e * 76, -58, 14, 16, 0, e > 0 ? 0 : 180, 180), 4)); }, 1, 'A cooking pot'], ball: [84, 60, null, (A, c) => { A.z(-2); A.s(ci(0, -44, 44), c[0]); [-1, 1].forEach(e => A.l(ell(e * 40, -44, 34, 44, 0, e > 0 ? 210 : 30, 120), 1.2)); A.l([[0, -88], [0, 0]], 1.2); }, 0, 'A big beach ball'], board: [26, 96, null, (A, c) => { A.z(-2); A.s(sm([[-92, -34], [-66, -22], [66, -22], [92, -34], [70, -12], [-70, -12]]), c[0]); [-48, 48].forEach(x => wheel(A, x, -8, 9)); }, 0, 'A skateboard'], uni: [92, 50, null, (A, c) => { A.z(-2); A.l([[0, -96], [0, -40]], 4); A.s(rr(-26, -104, 26, -92, 6), c[0]); A.s(ci(0, -40, 40), WHITE); A.l(ci(0, -40, 40), 3); range(6).forEach(i => A.l([polar(0, -40, i * 60, 6), polar(0, -40, i * 60, 38)], .8)); A.s(ci(0, -40, 6), INK); }, 0, 'A unicycle'], ice: [30, 92, null, A => { A.z(-2); A.s(cl([[-84, -34], [80, -38], [88, -8], [60, 2], [-66, 0], [-90, -12]]), '#cdeffb'); A.l([[-50, -22], [-26, -12]], 1); A.l([[30, -26], [50, -14]], 1); }, 0, 'A block of ice'], stool: [64, 50, null, A => { A.z(-2); A.l([[-24, -56], [-36, 0]], 4); A.l([[24, -56], [36, 0]], 4); A.l([[-31, -26], [31, -26]], 2.6); A.s(rr(-40, -66, 40, -52, 6), WOOD); }, 0, 'A wobbly stool'], podium: [58, 78, null, (A) => { A.z(-2); A.s(re(-68, -58, 68, 0), GOLD); write(A, '1', 0, -29, 40, 40, 6, 2); }, 0, 'The winner step'], scale: [24, 76, null, A => { A.z(-2); A.s(rr(-62, -24, 62, 0, 7), GREY); A.s(rr(-20, -19, 20, -5, 3), WHITE); A.l([[0, -7], [9, -16]], 1.4); }, 0, 'Bathroom scales'], mill: [20, 120, A => { A.z(-3); A.l([[84, -16], [104, -150], [70, -156]], 5); A.s(rr(58, -178, 98, -146, 5), INK); }, A => { A.z(-2); A.s(rr(-100, -22, 104, 0, 10), INK); A.l([[-88, -14], [90, -14]], 1.2); }, 0, 'A running machine'], surf: [36, 124, null, (A, c) => { A.z(-2); A.s(ell(0, -30, 104, 11, -4), c[0]); A.l([[-94, -24], [96, -36]], 1.4); A.z(6.5); A.s(cl([...range(41).map(i => [-140 + i * 7, -16 + Math.sin(i * .7) * 9]), [140, 6], [-140, 6]]), '#8fd4f2'); }, 0, 'A surfboard on a wave'], tramp: [118, 104, null, (A, c) => { A.z(-2); A.s(ci(0, -40, 98, 16), c[0]); A.s(ci(0, -40, 80, 10), INK); [-84, -30, 30, 84].forEach(x => A.l([[x, -30], [x, 0]], 3)); [-60, 0, 60].forEach(x => A.l([[x, -72], [x, -92]], 1.4)); }, 0, 'A trampoline'], books: [66, 72, null, (A, c) => { A.z(-2); [[-56, 58, c[0]], [-62, 48, c[1]], [-50, 62, c[2]]].forEach(([x, w, q], i) => { A.s(re(x, -20 - i * 21, w, -i * 21), q); A.l([[x + 12, -20 - i * 21], [x + 12, -i * 21]], 1); }); }, 0, 'A wobbly pile of books'], rug: [58, 110, null, (A, c) => { A.z(-2); A.s(sm([[-104, -44], [-50, -58], [10, -44], [70, -58], [106, -46], [64, -26], [0, -20], [-60, -28]]), c[0]); [-1, 1].forEach(e => [0, 1, 2].forEach(i => A.l([[e * 100, -48 + i * 5], [e * 114, -50 + i * 8]], 1.4))); [[-70, -8, 40], [20, -4, 30]].forEach(([x, y, w]) => A.l([[x, y], [x + w, y]], 1)); }, 0, 'A flying carpet'], roller: [14, 60, null, (A, c) => { A.z(.5); [-1, 1].forEach(e => { A.s(rr(e * 30 - 24, -34, e * 30 + 22, -10, 7), c[0]); [-13, 11].forEach(d => wheel(A, e * 30 + d, -6, 7)); }); }, 0, 'Roller skates'], float: [18, 126, null, (A, c) => { A.z(8.4); A.s(rr(-96, -66, 96, -20, 22), PINK); A.s(sm([[70, -52], [84, -120], [104, -134], [118, -120], [106, -112], [100, -40]]), PINK); A.s(cl([[114, -126], [130, -112], [112, -112]]), INK); A.z(9); A.s(cl([...range(41).map(i => [-140 + i * 7, -26 + Math.sin(i * .8) * 6]), [140, 4], [-140, 4]]), '#8fd4f2'); }, 1, 'A flamingo pool float'], hay: [0, 100, null, A => { A.z(8.4); A.s(scallop(0, -34, 88, 19, 7, { k: .42 }), '#f0cf6a'); [[-50, -40], [-20, -22], [14, -46], [40, -24], [62, -40]].forEach(([x, y]) => A.l([[x, y], [x + 14, y - 8]], 1)); }, 1, 'A heap of hay'], laundry: [0, 110, null, (A, c) => { A.z(8.4); [[-66, -26, 34, 26, c[0]], [64, -26, 36, 26, c[1]], [-24, -44, 38, 28, c[2]], [30, -46, 34, 26, WHITE], [0, -18, 46, 20, c[0]]].forEach(([x, y, a, b, q]) => A.s(sm([[x - a, y + b * .6], [x - a * .7, y - b * .5], [x, y - b], [x + a * .8, y - b * .4], [x + a, y + b * .7], [x, y + b]]), q)); }, 1, 'A mountain of washing']
};
/* ---------- things standing beside them. 0,0 is on the floor ---------- */
const ITEM = {
  tv: A => { A.s(re(-44, -28, 44, 0), WOOD); A.s(rr(-52, -100, 52, -30, 6), INK); A.s(rr(-44, -93, 44, -38, 4), '#a9e4f5'); A.l([[-14, -100], [-30, -126]], 1.6); A.l([[14, -100], [30, -126]], 1.6); }, plant: (A, c) => { [-50, -20, 14, 46].forEach(a => A.s(petal(0, -44, a, 74, 25, { bend: a * .6 }), LEAF)); A.s(cl([[-26, -46], [26, -46], [19, 0], [-19, 0]]), '#d97a4c'); }, vase: A => { A.s(cl([[-44, 0], [-34, -28], [-24, -16], [-12, -36], [0, -10], [2, 0]]), '#8fc7f2'); A.s(cl([[10, 0], [14, -22], [28, -30], [32, -8], [44, 0]]), '#8fc7f2'); A.s(flo(-6, -4, 15, 5), PINK); A.l([[8, -4], [38, -46]], 2); A.s(flo(40, -50, 13, 5), PINK); }, yarn: (A, c) => { A.s(ci(0, -28, 28), c[0]); [20, 80, 140].forEach(r => A.l(ell(0, -28, 26, 12, r, 0, 200), 1)); A.l(sp([[24, -14], [48, -2], [70, -8], [88, -2]]), 1.2); }, cake: A => { A.s(re(-44, -44, 44, -8), '#c98f58'); A.s(cl([...range(17).map(i => [-44 + i * 5.5, -30 + Math.sin(i * 1.4) * 6]), [44, -46], [-44, -46]]), PINK); A.s(ci(0, -52, 8), RED); A.s(ci(0, -4, 56, 8), WHITE); }, fire: A => { [[0, 74, 40, '#ff7a3a'], [-20, 52, 26, '#ff9f3a'], [20, 54, 26, '#ff9f3a'], [0, 46, 22, '#ffe27a']].forEach(([x, h, w, q]) => A.s(petal(x, -10, x * .4, h, w, { a: .4, b: .9 }), q)); [18, -18].forEach(r => A.s(ell(0, -6, 38, 7, r), '#8a5a34')); }, tree: A => { A.s(re(-11, -90, 11, 0), '#9a6a40'); A.s(scallop(0, -134, 46, 9, 10), LEAF); }, bowl: (A, c) => { A.s(ci(0, -30, 34, 13), '#a5703e'); A.s(cl([[-40, -30], [40, -30], [50, 0], [-50, 0]]), c[0]); write(A, 'MINE', 0, -14, 60, 16, 3, 1.3); }, empty: (A, c) => { A.s(ci(0, -30, 36, 9), WHITE); A.s(cl([[-40, -30], [40, -30], [50, 0], [-50, 0]]), c[0]); }, bin: A => { A.s(cl([[-26, -70], [26, -70], [20, 0], [-20, 0]]), GREY); A.s(rr(-32, -82, 32, -68, 5), '#9fb0c0'); A.l([[-10, -56], [-8, -12]], 1); A.l([[10, -56], [8, -12]], 1); }, fan: A => { A.l([[0, -60], [0, -6]], 4); A.s(ci(0, -3, 26, 6), GREY); A.s(ci(0, -92, 36), '#e9f6fb'); range(3).forEach(i => A.s(petal(0, -92, i * 120 + 20, 32, 20, { a: .5, b: .3 }), '#8fc7f2')); A.s(ci(0, -92, 6), INK); }, grave: A => { A.s(cl([[-34, 0], [-34, -56], ...ell(0, -56, 34, 34, 0, -90, 180), [34, 0]]), '#b9bdc9'); write(A, 'RIP SOCK', 0, -44, 54, 44, 3, 1.2); }, clock: A => { A.s(ci(0, -90, 34), CREAM); range(12).forEach(i => A.l([polar(0, -90, i * 30, 28), polar(0, -90, i * 30, 32)], 1)); A.l([[0, -90], [0, -114]], 2); A.l([[0, -90], [16, -84]], 2); }, vac: (A, c) => { A.l(sp([[30, -46], [54, -96], [10, -104], [-44, -8]]), 3.4); A.s(re(-62, -10, -30, 0), INK); A.s(sm([[-20, -20], [-8, -56], [36, -58], [54, -24], [40, -6], [-14, -6]]), c[0]); wheel(A, 0, -9, 9); wheel(A, 38, -9, 9); }, door: A => { A.s(re(-42, -164, 42, 0), WOOD); [[-30, -150, -4, -92], [4, -150, 30, -92], [-30, -76, -4, -14], [4, -76, 30, -14]].forEach(q => A.s(re(...q), '#dcae78', .8)); A.s(ci(33, -84, 4), GOLD); }, leaf: A => { A.s(petal(-26, -4, 72, 58, 30, { a: .6, b: .8, bend: 10 }), '#e8894a'); A.l(sp([[-36, 0], [-8, -10], [24, -20]]), 1); }, open: A => { A.s(re(-42, -164, 42, 0), '#4a4560'); A.s(cl([[-42, -164], [-4, -150], [-4, 12], [-42, 0]]), WOOD); A.s(cl([[-36, -148], [-12, -139], [-12, -84], [-36, -88]]), '#dcae78', .8); A.s(cl([[-36, -74], [-12, -70], [-12, -4], [-36, -14]]), '#dcae78', .8); A.s(ci(-10, -78, 3.5), GOLD, .8); }, stardoor: A => { A.s(re(-42, -164, 42, 0), WOOD); A.s(st(0, -112, 28), GOLD); A.s(re(-28, -64, 28, -14), '#dcae78', .8); A.s(ci(33, -84, 4), GOLD); }, mirror: A => { A.s(ci(0, -96, 40, 64), GOLD); A.s(ci(0, -96, 32, 55), '#dff4fb'); A.l([[-14, -118], [4, -138]], 1.2); A.l([[-12, -98], [16, -128]], 1.2); A.l([[-20, -36], [-28, 0]], 4); A.l([[20, -36], [28, 0]], 4); }, wash: (A, c) => { A.s(sm([[-48, -2], [-38, -34], [-6, -52], [28, -40], [50, -4]]), c[0]); A.s(sm([[-22, -40], [-4, -60], [20, -44], [6, -28]]), c[1]); A.s(sm([[8, -26], [32, -34], [44, -10], [14, -6]]), WHITE); }, ladder: A => { A.l([[-22, 0], [-14, -170]], 4); A.l([[22, 0], [14, -170]], 4); range(7).forEach(i => A.l([[-20 + i, -20 - i * 23], [20 - i, -20 - i * 23]], 3)); }, fridge: A => { A.s(rr(-38, -158, 38, 0, 6), '#dff0f5'); A.l([[-38, -56], [38, -56]]); A.s(re(24, -88, 30, -64), GREY); A.s(re(24, -48, 30, -28), GREY); }, books: (A, c) => [[-38, 34, c[0]], [-30, 42, c[1]], [-40, 28, c[2]], [-28, 36, RED]].forEach(([x, w, q], i) => { A.s(re(x, -17 - i * 18, w, -i * 18), q); A.l([[x + 9, -17 - i * 18], [x + 9, -i * 18]], .9); }), peel: A => { A.s(petal(0, -6, 0, 40, 18, { a: .4, b: .7 }), '#ffe04a'); [-78, 78].forEach(a => A.s(petal(0, -12, a, 46, 17, { a: .4, b: .8, bend: a * .4 }), '#ffe04a')); }, bucket: (A, c) => { A.s(cl([[-32, -54], [32, -54], [25, 0], [-25, 0]]), c[1]); A.s(ci(0, -54, 32, 8), '#a9e4f5'); A.l(ell(0, -54, 33, 34, 0, -90, 180), 1.6); }, stove: A => { A.s(re(-44, -84, 44, 0), WHITE); A.s(re(-32, -54, 32, -12), INK); [-28, -10, 10, 28].forEach(x => A.s(ci(x, -68, 5), GREY)); A.s(rr(-30, -114, 24, -84, 5), RED); A.l([[24, -104], [54, -108]], 4); }, easel: (A, c) => { A.l([[-20, -150], [-42, 0]], 4); A.l([[20, -150], [42, 0]], 4); A.s(re(-44, -142, 44, -52), WHITE); A.s(re(-50, -52, 50, -44), WOOD); A.l([[-12, -112], [-12, -108]], 3); A.l([[12, -112], [12, -108]], 3); A.l(sp([[-20, -88], [0, -74], [20, -88]]), 1.6); A.l(ci(0, -96, 32, 34), 1.2); }, cone: A => { A.s(cl([[-6, -80], [6, -80], [26, -8], [-26, -8]]), '#ff7a3a'); A.s(cl([[-15, -48], [15, -48], [20, -28], [-20, -28]]), WHITE); A.s(rr(-36, -9, 36, 0, 3), '#ff7a3a'); }, burger: A => { A.s(rr(-38, -18, 38, 0, 8), '#e2a052'); A.s(rr(-42, -28, 42, -16, 6), '#7a4a30'); A.s(cl([...range(15).map(i => [-44 + i * 6.3, -28 + (i % 2) * 5]), [44, -36], [-44, -36]]), '#8fce5a'); A.s(cl(ell(0, -34, 42, 36, 0, -90, 180)), '#eeb05e'); [[-16, -54], [4, -60], [20, -50]].forEach(([x, y]) => A.s(ci(x, y, 3, 2), CREAM, .5)); }, hydrant: A => { A.s(rr(-18, -58, 18, -6, 5), RED); A.s(cl(ell(0, -58, 20, 18, 0, -90, 180)), RED); A.s(rr(-32, -44, 32, -28, 5), RED); A.s(rr(-26, -8, 26, 0, 3), RED); }, hourglass: A => HOLD.sand(A), drum: (A, c) => { A.s(cl([...ell(0, -54, 40, 11, 0, -90, 180), ...ell(0, -10, 40, 11, 0, 90, 180)]), c[0]); A.s(ci(0, -54, 40, 11), CREAM); range(5).forEach(i => A.l([[-36 + i * 15, -46 + (i % 2) * 38], [-21 + i * 15, -8 - (i % 2) * 38]], 1)); }, trophy: A => { A.s(re(-28, -14, 28, 0), WOOD); [-1, 1].forEach(e => A.l(ell(e * 28, -62, 14, 17, 0, e > 0 ? 0 : 180, 180), 3)); A.s(cl([[-32, -88], [32, -88], ...sp([[30, -62], [10, -32], [-10, -32], [-30, -62]])]), GOLD); A.s(re(-6, -34, 6, -12), GOLD); }, egg: A => { A.s(sy([[0, -44], [14, -34], [18, -16], [0, 0]]), CREAM); }, eggs: A => [[-30, 0], [0, 0], [30, 0], [-15, -24], [15, -24]].forEach(([x, y]) => A.s(sy([[0, -38], [12, -29], [15, -14], [0, 0]]).map(([u, v]) => [u + x, v + y]), CREAM)), cheese: A => { A.s(cl([[-40, -30], [34, -58], [42, -30], [42, 0], [-40, 0]]), '#ffd23f'); A.l([[-40, -30], [42, -30]]); [[-20, -14, 6], [18, -12, 8], [16, -40, 4]].forEach(([x, y, r]) => A.s(ci(x, y, r), '#eaaa22', .7)); }, coins: A => [[-24, 3], [0, 6], [26, 4]].forEach(([x, n]) => range(n).forEach(i => A.s(ci(x, -6 - i * 9, 17, 6), GOLD))), lamp: A => { A.l([[0, -108], [0, -6]], 3); A.s(ci(0, -4, 24, 6), INK); A.s(cl([[-16, -150], [16, -150], [38, -100], [-38, -100]]), '#ffe27a'); }, sandcastle: A => { [-30, 30].forEach(x => A.s(cl([[x - 14, 0], [x - 14, -56], [x - 14, -64], [x - 5, -64], [x - 5, -56], [x + 5, -56], [x + 5, -64], [x + 14, -64], [x + 14, 0]]), '#f0d08a')); A.s(re(-22, -40, 22, 0), '#f0d08a'); A.s(cl([[-9, 0], [-9, -16], ...ell(0, -16, 9, 10, 0, -90, 180), [9, 0]]), '#a8804a'); A.l([[0, -40], [0, -78]], 1.6); A.s(cl([[0, -78], [24, -70], [0, -62]]), RED); }, toaster: A => { [-12, 12].forEach(x => A.s(rr(x - 10, -70, x + 10, -34, 6), '#e0a55e')); A.s(rr(-34, -48, 34, 0, 10), GREY); A.s(re(32, -32, 42, -26), INK); }, dino: A => { A.s(sm([[-14, -96], [22, -98], [26, -78], [2, -72], [18, -40], [10, 0], [-20, 0], [-28, -18], [-66, -4], [-34, -44], [-16, -72]]), '#7cc7a2'); A.d(6, -88, 3.4); A.l([[8, -78], [24, -80]], 1); A.l([[4, -56], [18, -52]], 2); }, cactus: A => { A.s(rr(-34, -76, -14, -34, 9), LEAF); A.s(rr(14, -90, 34, -46, 9), LEAF); A.s(re(-22, -46, 22, -36), LEAF); A.s(rr(-13, -112, 13, 0, 12), LEAF); [[-4, -90], [4, -66], [-4, -40], [3, -18]].forEach(([x, y]) => A.l([[x - 3, y], [x + 3, y - 3]], 1)); }, sign: A => { }, box: A => { A.s(re(-44, -60, 44, 0), '#d9b07a'); A.s(re(-7, -60, 7, 0), '#eed3a4', .8); A.s(re(-48, -68, 48, -58), '#e6c290'); }, loo: A => { A.s(rr(-30, -92, 30, -46, 5), '#eef4f8'); A.s(sm([[-34, -42], [34, -42], [26, -18], [16, 0], [-16, 0], [-26, -18]]), WHITE); A.s(rr(-38, -50, 38, -40, 5), '#dfeaf0'); }, paper: A => { [[-20, 0], [6, 0], [32, 0], [-8, -26], [18, -26], [5, -52]].forEach(([x, y]) => { A.s(cl([...ell(x, y - 22, 13, 5, 0, -90, 180), ...ell(x, y - 2, 13, 4, 0, 90, 180)]), WHITE); A.s(ci(x, y - 22, 13, 5), WHITE); A.s(ci(x, y - 22, 4, 1.8), WOOD, .6); }); }, sheepy: A => { }, shoe: (A, c) => { A.s(sm([[-34, -34], [-10, -36], [0, -22], [32, -18], [40, -4], [-34, -4]]), c[0]); A.s(rr(-38, -7, 42, 1, 4), WHITE); A.l([[-4, -28], [4, -20]], 1.4); A.l([[4, -26], [12, -18]], 1.4); }
};
const ITEMSAY = { leaf: 'One small leaf', open: 'An open door', stardoor: 'A door with a star on it', tv: 'A television', vase: 'A broken vase', yarn: 'A ball of wool', fire: 'A campfire', bowl: 'A food bowl', empty: 'An empty bowl', grave: 'A small gravestone', vac: 'A vacuum cleaner', wash: 'A heap of washing', peel: 'A banana skin', stove: 'A cooker with a pan', dino: 'A little dinosaur', paper: 'A tower of toilet rolls', loo: 'A toilet', coins: 'Piles of coins', books: 'A pile of books', eggs: 'A heap of eggs', easel: 'A painting on a stand', cone: 'A traffic cone', hydrant: 'A fire hydrant' };
/* ---------- what goes on around them ---------- */
const AIR = {
  rain: (A, c) => { A.step('One private rain cloud', 'Right above, and nowhere else.'); A.s(sm([[-74, 40], [-60, 10], [-34, 12], [-10, -14], [28, 0], [58, 8], [76, 40], [40, 52], [-40, 52]]).map(([x, y]) => [x + 200, y + 38]), '#b9c6d6'); range(9).forEach(i => A.l([[134 + i * 16, 100 + (i % 3) * 12], [129 + i * 16, 118 + (i % 3) * 12]], 1.3)); }, stars: A => { A.step('Stars', 'Big ones and small ones.'); [[44, 70, 14], [352, 58, 16], [30, 190, 9], [372, 180, 11], [92, 34, 9], [300, 28, 9]].forEach(([x, y, r]) => A.s(st(x, y, r), GOLD, .8)); }, hearts: A => { A.step('Floating hearts', ''); [[52, 90, 14], [350, 80, 17], [32, 190, 10], [368, 190, 11], [100, 40, 10], [300, 34, 12]].forEach(([x, y, r]) => A.s(he(x, y, r), RED, .8)); }, zzz: A => { A.step('Zs', 'Getting bigger as they float up.'); [[292, 134, 2.6], [320, 100, 3.8], [350, 56, 5.4]].forEach(([x, y, u]) => write(A, 'Z', x, y, 60, 60, u, 1.5)); }, notes: A => { A.step('Music notes', 'A dot, a stick and a flag.'); [[48, 110], [350, 90], [40, 210], [364, 190]].forEach(([x, y], i) => { A.l([[x + 6, y], [x + 6, y - 32], ...(i % 2 ? [[x + 18, y - 22]] : [[x + 24, y - 38], [x + 24, y - 6]])], 1.7); A.s(ell(x, y, 8, 6, -20), INK); if (!(i % 2)) A.s(ell(x + 18, y - 6, 8, 6, -20), INK); }); }, party: (A, c) => { A.step('Confetti', 'Short lines and little squares.'); range(22).forEach(i => { const q = Math.sin(i * 12.9898 + 4) * 43758.5453, u = q - Math.floor(q), x = 14 + (i * 17.3) % 372, y = 14 + u * 150; if (x > 110 && x < 290 && y > 60) return; i % 2 ? A.l([[x, y], [x + 8, y + 6]], 2) : A.s(re(x, y, x + 8, y + 8), [RED, GOLD, '#6cc8f0', LEAF][i % 4 + (i % 8 > 3 ? 1 : 0)] || GOLD, .7); }); }, what: A => { A.step('Question marks', ''); [[50, 110, 6], [350, 96, 7], [32, 200, 4], [370, 196, 4.6]].forEach(([x, y, u]) => write(A, '?', x, y, 90, 90, u, 1.7)); }, bang: A => { A.step('Shock marks', ''); [[50, 100, 7], [350, 90, 7], [34, 190, 4.6], [368, 186, 4.6]].forEach(([x, y, u]) => write(A, '!', x, y, 90, 90, u, 2)); }, flies: A => { A.step('Buzzing flies', 'Two tiny wings and a dot.'); [[70, 110], [330, 90], [44, 200], [360, 180]].forEach(([x, y]) => { A.s(ell(x - 4, y - 5, 5, 3, 40), WHITE, .7); A.s(ell(x + 4, y - 5, 5, 3, -40), WHITE, .7); A.s(ci(x, y, 4, 3), INK, .6); A.l(sp([[x + 8, y + 2], [x + 18, y + 9], [x + 28, y + 3]]), .7); }); }, smell: A => { A.step('Smelly lines', 'Wavy, and going up.'); [60, 340, 36, 364].forEach((x, i) => A.l(range(16).map(j => [x + Math.sin(j * .8) * 7, 210 - (i > 1 ? -50 : 0) - j * 6]), 1.7)); }, snow: A => { A.step('Snowflakes', 'Three lines crossing.'); range(12).forEach(i => { const q = Math.sin(i * 78.233 + 2) * 43758.5453, x = 20 + (i * 31.7) % 360, y = 18 + (q - Math.floor(q)) * 190; if (x > 120 && x < 280 && y > 60) return; [0, 60, 120].forEach(a => A.l([polar(x, y, a, 7), polar(x, y, a + 180, 7)], 1)); }); }, bubbles: A => { A.step('Bubbles', ''); [[52, 100, 17], [350, 86, 20], [34, 180, 10], [368, 170, 12], [86, 50, 9], [310, 40, 11]].forEach(([x, y, r]) => { A.s(ci(x, y, r), '#dff5fd', .9); A.l(ell(x, y, r * .6, r * .6, 0, -70, 50), .8); }); }, sun: A => { A.step('A blazing sun', 'In the corner.'); A.s(fringe(346, 58, 30, 50, 12, { flat: .12 }), '#ffb03a', .9); A.s(ci(346, 58, 27), '#ffe04a'); }, night: A => { A.step('Moon and stars', ''); A.s(cl([...ell(346, 60, 30, 30, 0, 160, 220), ...ell(360, 60, 22, 27, 0, 20, -220)]), GOLD); [[56, 56, 9], [40, 150, 6], [104, 32, 6], [366, 150, 7]].forEach(([x, y, r]) => A.s(st(x, y, r), GOLD, .7)); }, clouds: A => { A.step('Clouds', ''); [[66, 70, 1], [340, 100, .8]].forEach(([x, y, k]) => A.s(sm([[-46, 12], [-34, -10], [-10, -22], [18, -16], [44, 0], [48, 14], [0, 18]]).map(([u, v]) => [x + u * k, y + v * k]), WHITE)); }, stage: A => { A.z(-60); A.step('Stage curtains', 'Long folds on both sides.'); [-1, 1].forEach(e => { A.s(sm([[200 + e * 206, -14], [200 + e * 136, -14], [200 + e * 150, 120], [200 + e * 172, 220], [200 + e * 160, 300], [200 + e * 168, 470], [200 + e * 206, 470]], 6), '#d9445a'); [158, 180].forEach(d => A.l([[200 + e * d, 4], [200 + e * (d + 14), 190]], 1)); }); A.s(cl([[-4, -4], [404, -4], [404, 28], ...range(5).flatMap(i => ell(363 - i * 81.6, 28, 40.8, 22, 0, 90, -180))]), '#c43650'); }, sweat: A => { A.step('Flying drops', ''); [[70, 170, -50], [330, 170, 50], [90, 130, -30], [310, 130, 30]].forEach(([x, y, a]) => A.s(petal(x, y, a + 180, 22, 12, { a: 1, b: .4 }), SKY, .8)); }, zap: A => { A.step('Zigzags of lightning', ''); [[56, 60], [330, 50]].forEach(([x, y]) => A.s(cl([[x, y], [x + 24, y], [x + 12, y + 32], [x + 28, y + 32], [x - 8, y + 88], [x + 2, y + 46], [x - 12, y + 46]]), GOLD)); }, disco: A => { A.step('A glitter ball', 'A circle full of squares.'); A.l([[68, -100], [68, 40]], 1.2); A.s(ci(68, 72, 32), '#d9d3f5'); [-16, 0, 16].forEach(d => { A.l([[68 - Math.sqrt(1024 - d * d), 72 + d], [68 + Math.sqrt(1024 - d * d), 72 + d]], .8); A.l(ell(68, 72, Math.abs(d) || .1, 32, 0, d > 0 ? 0 : 180, 180), .8); }); [[118, 60], [112, 110], [30, 124]].forEach(([x, y]) => A.s(st(x, y, 9, 4, .3), GOLD, .7)); }, dizzy: A => { A.step('Little birds of dizziness', ''); [[104, 96], [296, 90], [200, 58]].forEach(([x, y]) => A.l([...sp([[x - 14, y], [x - 8, y - 8], [x, y]]), ...sp([[x, y], [x + 8, y - 8], [x + 14, y]])], 1.6)); }, speed: A => { A.step('Speed lines', 'Behind them, all level.'); [[6, 180, 60], [14, 240, 50], [4, 300, 66], [18, 360, 44]].forEach(([x, y, w]) => A.l([[x, y], [x + w, y]], 1.8)); }, space: A => { A.step('Outer space', 'A planet and some stars.'); A.s(ci(340, 70, 26), '#f2a65a'); A.s(ell(340, 70, 46, 8, -18), '#ffe0a8'); [[60, 60, 10], [36, 150, 7], [110, 30, 7], [372, 170, 8]].forEach(([x, y, r]) => A.s(st(x, y, r, 4, .3), GOLD, .8)); }
};

/* ---------- arms and legs ---------- */
const ARMS = { down: ['down', 'down'], wave: ['down', 'up'], cheer: ['up', 'up'], ta: ['out', 'out'], hips: ['hip', 'hip'], think: ['hip', 'chin'], palm: ['down', 'palm'], shrug: ['shrug', 'shrug'], point: ['hip', 'point'], flex: ['flex', 'flex'], dance: ['up', 'hip'], boo: ['boo', 'boo'], run: ['back', 'point'], beg: ['front', 'front'], hug: ['front', 'front'], cover: ['palm', 'palm'], dab: ['point', 'palm'], tree: ['up', 'up'] };
const LEG = { run: 'run', dance: 'kick', cheer: 'star' };
function reach(k, a) { const { ax, ay } = a, fx = Math.max(12, a.g * .9), my = (a.my ?? a.fy + 27 * a.f); return { down: [[14, 26], [16, 56]], up: [[32, -18], [34, -76]], out: [[32, 5], [64, -4]], hip: [[36, 20], [2, 46]], chin: [[52, 56], [18 - ax, my + 25 * a.f - ay]], palm: [[62, 16], [fx - ax + 4, a.eyeY - ay + 4]], shrug: [[26, 24], [54, -10]], point: [[32, -4], [66, -24]], flex: [[42, 6], [28, -44]], boo: [[26, 6], [50, 14]], back: [[30, 14], [48, 40]], front: [[42, 44], [20 - ax, 40]], hold: [[28, 24], [48, -8]], lift: [[34, -30], [26, -108]] }[k]; }
function arm(A, a, e, kind, target, layer) {
  if (a.noarms) return [e * 40, a.ay]; const x = (a.off2 ? 0 : 0) + e * a.ax, p = target ? [[Math.max(20, (target[0] * e - a.ax) * .5 + 34), (target[1] - a.ay) * .5 + 14], [target[0] * e - a.ax, target[1] - a.ay]] : reach(kind, a), front = layer ?? (/chin|palm|front/.test(kind) ? 5 : -.5), Q = [[x, a.ay], ...p.map(([u, v]) => [x + e * u, a.ay + v])], path = front > 4 ? range(19).map(i => { const t = i / 18, m = 1 - t; return [0, 1].map(d => m * m * Q[0][d] + 2 * m * t * Q[1][d] + t * t * Q[2][d]); }) : sp(Q, 9), end = path[path.length - 1]; A.z(front);
  if (a.twig) { A.l(path, 3); [-30, 0, 30].forEach(d => A.l([end, polar(end[0], end[1], e * 50 + d - (kind === 'down' ? -60 * e : 0), 13)], 2)); } else if (a.claw) { A.l(path, 5); A.s(sm([[end[0] - 20, end[1]], [end[0] - 18, end[1] - 26], [end[0] - 4, end[1] - 14], [end[0] + 6, end[1] - 30], [end[0] + 20, end[1] - 6], [end[0] + 4, end[1] + 14]]), a.armcol); }
  else if (a.wing) tube(A, path, 11, a.skin); else if (a.armcol || (a.skin && !a.wing)) { tube(A, path, 9, a.armcol || a.skin); A.s(ci(end[0], end[1], 11), a.armcol || a.skin); } else { A.l(path, 2.7); A.s(ci(end[0], end[1], 10), WHITE); }
  return end;
}
function legs(A, a, k, wheels) {
  A.step('Legs and feet', a.skin ? 'Short ones.' : 'Two lines and two big shoes.'); A.z(-.6); const { lx = 24, ly = -46 } = a;
  [-1, 1].forEach(e => { const F = { stand: [e * (lx + 2), -8], run: e > 0 ? [lx + 46, -26] : [-lx - 38, -12], star: [e * (lx + 28), -8], kick: e > 0 ? [lx + 40, -36] : [-lx, -8], tree: e > 0 ? (a.skin ? [lx + 34, -30] : [2, -34]) : [-lx + 6, -8] }[k] || [e * lx, -8], path = sp([[e * lx, ly], [(e * lx + F[0]) / 2 + (k === 'tree' && e > 0 && !a.skin ? 44 : e * 3), (ly + F[1]) / 2], F], 6), foot = ell(F[0] + e * 7, F[1] + 1, 19, 9, k === 'run' || (k === 'kick' && e > 0) ? -24 * (e > 0 ? 1 : -1) : 0); if (a.skin && !a.hose) { tube(A, path, 10, a.armcol || a.skin); A.s(foot, a.foot); } else { A.l(path, 2.7); A.s(foot, a.foot || a.shoe); } });
}

/* ---------- putting one character together ---------- */
const PALS = [['#ff7a8c', '#ffd34d', '#6cc8f0'], ['#5fb8d9', '#ff9d5c', '#a5dd74'], ['#a58be8', '#ffd86b', '#ff92b8'], ['#ff9550', '#6cc5b8', '#ffe27a'], ['#5cc09a', '#ff8fa8', '#ffd34d'], ['#f0699c', '#8fd2f0', '#ffd057'], ['#6d8ee8', '#ffb454', '#ff8d9c'], ['#efbf34', '#ea6a70', '#7fcfe0']];
/* reads words like:  cat smug hold:mug hat:wizard wear:tie in:sofa  */
function read(s) { const o = { say: null }; s = s.replace(/(say|think|sign|tag|shout):"([^"]*)"/g, (_, k, v) => { o[k] = v.toUpperCase(); return ''; }); const w = s.trim().split(/\s+/); o.kind = w.shift(); o.mood = w.shift(); o.wear = []; for (const q of w) { const [k, v] = q.split(':'); if (k === 'wear') o.wear.push(v); else if (v !== undefined) o[k] = v; else o.pose = k; } return o; }
function actor(P, o, x, y, s, c, base) {
  const ride = o.in ? RIDE[o.in] : null, lift = ride ? ride[0] : 0, G = pen(P, x, y, s, 0, base); if (o.in && !ride) throw Error('no ride ' + o.in);
  const flip = o.flip !== undefined, up = +(o.up || 0), A = pen(P, x, y - (lift + up) * s - (flip ? 12 * s : 0), s, flip ? 180 : +(o.r || 0), base, flip ? -128 : -110), a = {};
  if (BEAST[o.kind]) beast(A, o.kind, a); else if (T[o.kind]) Object.assign(a, { eyeY: undefined }, T[o.kind](A, c)); else throw Error('nobody called ' + o.kind);
  a.eyeY ??= a.fy; a.f ??= 1; a.hw ??= 44; a.shoe = c[0]; a.neck = BEAST[o.kind] ? -132 : (a.my ?? a.fy + 27 * a.f) + 26 * a.f; a.tag = o.tag;
  const off = a.off || 0, hat = a.offhat ?? off, F = off ? { ...A, s: (p, f, k) => A.s(p.map(([u, v]) => [u + off, v]), f, k), l: (p, k) => A.l(p.map(([u, v]) => [u + off, v]), k), d: (u, v, k) => A.d(u + off, v, k), wash: (p, f) => A.wash(p.map(([u, v]) => [u + off, v]), f) } : A;
  if (!MOOD[o.mood]) throw Error('no mood ' + o.mood); face(F, o.mood, a);
  /* arms, and whatever they carry */
  const pose = o.pose || 'down'; if (!ARMS[pose] && !['run', 'tree', 'lift', 'stand', 'star'].includes(pose)) throw Error('no pose ' + pose); let [L, R] = ARMS[pose] || ['down', 'down']; const cy = Math.max(a.neck + 40, -92);
  const two = o.both ? BOTH[o.both] : null; if (o.both && !two) throw Error('no both ' + o.both); if (o.hold && !HOLD[o.hold]) throw Error('no hold ' + o.hold);
  const armSay = () => A.step('The arms', a.noarms ? '' : { cheer: 'Straight up in the air.', hips: 'Hands on hips, elbows out.', shrug: 'Who knows?', flex: 'Show those muscles.', palm: 'One hand goes to the face.', cover: 'Both hands go to the eyes.', think: 'One hand under the chin.', dab: 'One out, one up.' }[pose] || (a.skin ? 'Two lines side by side, with a round hand.' : 'Thin bendy lines with round white hands.'));
  if (o.sign) { const W = Math.min(150, 34 + tw(o.sign) * 3), n = o.sign.length, H = n > 22 ? 88 : n > 11 ? 72 : 50, w = n > 11 ? 170 : Math.max(100, tw(o.sign) * 4 + 28), y0 = -98 + (a.nolegs ? 20 : 0) + (a.neck > -110 ? 18 : 0); armSay(); A.z(4.6); A.step('A big sign', 'A box, then the words in capital letters.'); A.s(re(-w / 2, y0, w / 2, y0 + H), WHITE); write(A, o.sign, 0, y0 + H / 2, w - 34, H - 18, 4.4, 1.5); armSay(); [-1, 1].forEach(e => { const p = arm(A, a, e, 'front', [e * (w / 2 + 1), y0 + H * .5], 4.4); A.z(5); A.s(ci(p[0], p[1], 10), a.armcol || a.skin || WHITE); }); }
  else if (two) { const [hw, fn, say] = two, B = { ...A, s: (p, f, k) => A.s(p.map(([u, v]) => [u, v + cy]), f, k), l: (p, k) => A.l(p.map(([u, v]) => [u, v + cy]), k), d: (u, v, k) => A.d(u, v + cy, k) }; A.z(4.6); A.step(say, 'Draw it right in front.'); fn(B, c); armSay(); [-1, 1].forEach(e => arm(A, a, e, 'front', [e * hw, cy + 2], 5)); }
  else if (pose === 'lift') { armSay(); const h = [-1, 1].map(e => arm(A, a, e, 'lift')), Y = Math.min(h[0][1], a.top - 24); A.z(4); A.step('A barbell', 'One long line with weights on the ends.'); A.l([[-118, Y], [118, Y]], 4); [-1, 1].forEach(e => { A.s(rr(e * 100 - 9, Y - 36, e * 100 + 9, Y + 36, 5), c[0]); A.s(rr(e * 118 - 7, Y - 25, e * 118 + 7, Y + 25, 5), c[1]); }); A.z(5); h.forEach(p => A.s(ci(p[0], Y, 11), a.armcol || a.skin || WHITE)); }
  else if (!a.noarms) { armSay(); if (o.hold) R = /up|cheer|wave/.test(pose + R) ? 'up' : 'hold'; if (o.hold2) L = 'hold'; const hl = arm(A, a, -1, L), hr = arm(A, a, 1, R); [[o.hold, hr, 1], [o.hold2, hl, -1]].forEach(([k, h, e]) => { if (!k) return; const m = e < 0 ? -1 : 1, H = { s: (p, f, q) => A.s(p.map(([u, v]) => [h[0] + u * m, h[1] + v]), f, q), l: (p, q) => A.l(p.map(([u, v]) => [h[0] + u * m, h[1] + v]), q), d: (u, v, q) => A.d(h[0] + u * m, h[1] + v, q) }; A.z(4.2); A.step(HOLDSAY[k] || `A ${{ fish: 'fresh fish', bone: 'juicy bone' }[k] || k}`, 'In the hand.'); HOLD[k](H, c); A.z(4.5); if (a.skin || a.armcol) A.s(a.wing ? ell(h[0], h[1] + 4, 8, 8) : ci(h[0], h[1] + 3, 10), a.armcol || a.skin); else A.s(ci(h[0], h[1] + 3, 9), WHITE); }); }
  if (!a.nolegs && !(ride && ride[4])) legs(A, a, o.legs || LEG[pose] || (pose === 'tree' ? 'tree' : pose === 'star' ? 'star' : 'stand'));
  for (const w of o.wear) { if (!WEAR[w]) throw Error('no wear ' + w); A.step(WEARSAY[w], w === 'cape' ? 'It flaps out behind.' : 'Put it on last.'); WEAR[w](/bow|tie|scarf|tutu|cape|apron|ring|medal|vest|pearls|tag|towel|belt/.test(w) ? A : F, a, c); }
  if (o.hat) { if (!HAT[o.hat]) throw Error('no hat ' + o.hat); const k = Math.max(.42, a.hw / 46), t = a.top + (BEAST[o.kind] ? 6 : 4); A.z(4.1); A.step(HATSAY[o.hat], 'It sits on top of the head.'); const m = ([u, v]) => [hat + u * k, t + v * k]; HAT[o.hat]({ s: (p, f, q) => A.s(p.map(m), f, q), l: (p, q) => A.l(p.map(m), q), d: (u, v, q) => A.d(...m([u, v]), q) }, c); }
  if (ride) { G.z(8); G.step(ride[5], 'Hide the legs behind it.'.replace(/.*/, m => ride[4] ? m : 'Right under the feet.')); ride[3](G, c); if (ride[2]) { G.z(-6); G.step('The back of it', 'Only the parts that show.'); ride[2](G, c); } }
  return A.t([o.kind === 'crab' ? 44 : hat, Math.min(a.top - (o.hat ? 50 : 0) * a.hw / 46, a.eyeY - (a.eyeY < a.top ? 26 : 0))]);
}
const HATH = { tiny: 32, flower: 24, curlers: 22, bow: 30, halo: 32, beret: 44, nest: 38, wizard: 90, cone: 76, plunger: 86, party: 70, shade: 66 };
/* how tall somebody is, with everything */
const tall = o => { const q = o.kind in BEAST ? ({ bunny: 296, unicorn: 284, llama: 272, frog: 250, croc: 250 }[o.kind] || 262) : { crab: 226, giraffe: 278, gnome: 284, plunger: 254, pencil: 252, banana: 252, hotdog: 242, fridge: 246, robot: 260, corn: 240, pickle: 240, broccoli: 252, carrot: 262, pineapple: 262, clock: 226, candle: 258, sun: 236, snail: 212 }[o.kind] || 232, r = o.in ? RIDE[o.in][0] : 0, h = o.hat ? (HATH[o.hat] || 60) - (o.kind in BEAST ? 34 : 0) : 0, l = o.pose === 'lift' ? 60 : 0, m = o.hold && /umbrella|balloon/.test(o.hold) ? 30 : 0; return q + Math.max(r, 0) + +(o.up || 0) + Math.max(h, l, m, 0); };
const AXES = {}, axOf = o => { if (o.kind in BEAST) return 42; if (!(o.kind in AXES)) { const n = () => { }; const q = T[o.kind]({ s: n, l: n, d: n, wash: n, step: n, z: n }, PALS[0]); AXES[o.kind] = Math.max(q.ax, 44); } return AXES[o.kind]; };
const wide = o => Math.max(o.in ? RIDE[o.in][1] : 0, o.pose === 'lift' ? 128 : 0, o.both === 'guitar' ? 158 : 0, o.hold ? ({ rod: 190, horn: 165, umbrella: 165, bag: 142, map: 146, case: 146, cash: 142, watering: 142 }[o.hold] || 134) + axOf(o) - 42 : 0, o.sign ? 104 : 0, o.wear.includes('cape') ? axOf(o) + 62 : 0, axOf(o) + (/wave|cheer|flex|think|palm|cover|front|beg|hug|down|hips/.test(o.pose || 'down') ? 48 : 76));

/* speech bubbles: a cloud for a thought, a box for talking, a spiky one for shouting */
function bubble(P, kind, text, x0, y0, x1, y1, to) {
  const A = pen(P, 0, 0, 1, 0, 90, 0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = (x1 - x0) / 2, h = (y1 - y0) / 2, tx = Math.max(x0 + 24, Math.min(x1 - 24, lerp(cx, to[0], .7))); A.z(0);
  A.step(kind === 'think' ? 'A thought cloud' : kind === 'shout' ? 'A spiky shouting bubble' : 'A speech bubble', 'Point the tail at the one who is talking.');
  if (kind === 'think') { [.28, .66].forEach((t, i) => A.s(ci(lerp(tx, to[0], t), lerp(y1 + 4, to[1], t), 8 - i * 3), WHITE)); const q = scallop(0, 0, 1, 14, .16); A.s(q.map(([u, v]) => { const g = Math.hypot(u, v), n = 3.4, m = (Math.abs(u / g) ** n + Math.abs(v / g) ** n) ** (-1 / n); return [cx + u * m * w * .92, cy + v * m * h * .9]; }), WHITE); }
  else if (kind === 'shout') { A.z(-.1); A.s(cl([[tx - 14, y1 - 14], [lerp(tx, to[0], .8), lerp(y1, to[1], .75)], [tx + 14, y1 - 14]]), '#fff3b0'); A.z(0); A.s(range(41).map(i => { const a = i * 9, k = i % 2 ? .9 : 1.08, u = Math.sin(a * DEG), v = -Math.cos(a * DEG), m = (u ** 4 + v ** 4) ** -.25; return [cx + u * m * w * k, cy + v * m * h * k]; }), '#fff3b0'); A.wash(cl([[tx - 11, y1 - 16], [tx + 11, y1 - 16], [tx + 8, y1 - 3], [tx - 8, y1 - 3]]), '#fff3b0'); }
  else { const r = 15; A.s([[tx + 11, y1], [x1 - r, y1], ...ell(x1 - r, y1 - r, r, r, 0, 180, -90), ...ell(x1 - r, y0 + r, r, r, 0, 90, -90), ...ell(x0 + r, y0 + r, r, r, 0, 0, -90), ...ell(x0 + r, y1 - r, r, r, 0, 270, -90), [tx - 11, y1], [lerp(tx, to[0], .75), lerp(y1, to[1], .62)], [tx + 11, y1]], WHITE); }
  A.z(1); A.step('The words', 'Capital letters, one stroke at a time.'); write(A, text, cx, cy, (x1 - x0) - (kind === 'say' ? 26 : 50), (y1 - y0) - (kind === 'say' ? 20 : 34), 4.2, 1.5);
}

/* ---------- one whole picture ---------- */
function picture(row, i) {
  const P = Page(), c = PALS[(i * 5 + Math.floor(i / 8)) % PALS.length], ctx = {}; let s = row.replace(/\b(bg|by|left):(\S+)/g, (_, k, v) => { (ctx[k] ||= []).push(v); return ''; });
  const who = s.split(' & ').map(read), n = who.length, talk = who.filter(o => o.say || o.think || o.shout), sides = (ctx.by ? 1 : 0) + (ctx.left ? 1 : 0), ground = 458;
  const top = talk.length ? (talk.length > 1 && n < 3 ? 128 : talk.length > 1 ? 160 : 118) : ctx.bg && /rain/.test(ctx.bg) ? 138 : 26, room = n > 1 ? 384 / n : 384 - sides * 88;
  let k = Math.min(n > 1 ? 1.12 : 1.42, (ground - top - 14) / Math.max(...who.map(o => tall(o) * +(o.size || 1)))); k = Math.min(k, ...who.map(o => room / 2 / (wide(o) * (n > 2 ? .72 : n > 1 ? .84 : 1)) / +(o.size || 1))); if (n > 1) k = Math.max(k, .5);
  const xs = n > 1 ? who.map((_, j) => 200 + (j - (n - 1) / 2) * (384 / n)) : [200 + ((ctx.left ? 1 : 0) - (ctx.by ? 1 : 0)) * 42];
  /* colour behind: a big soft shape and a floor */
  P.z(-90); const B = pen(P, 0, 0, 1, 0, -90, 0); P.wash(sm(range(9).map(j => polar(200, 262, j * 40 + i * 13, 158 + ((i * 7 + j * 31) % 5) * 9))).map(([x, y]) => [Math.max(6, Math.min(394, x)), y]), pl(c[2], .62)); P.wash(ci(200, ground, 186, 17), pl(dk(c[2], .18), .3));
  const tops = who.map((o, j) => actor(P, o, xs[j], ground, k * +(o.size || 1), c, j * 20));
  const D = (x, sz = 1) => pen(P, x, ground, sz, 0, -20, 0); (ctx.by || []).forEach((v, j) => { if (!ITEM[v]) throw Error('no item ' + v); const A = D(338 - j * 10); A.z(0); A.step(ITEMSAY[v] || `A ${v}`, 'On the floor, on the right.'); ITEM[v](A, [c[1], c[2], c[0]]); }); (ctx.left || []).forEach(v => { if (!ITEM[v]) throw Error('no item ' + v); const A = D(62); A.z(0); A.step(ITEMSAY[v] || `A ${v}`, 'On the floor, on the left.'); ITEM[v](A, [c[2], c[0], c[1]]); });
  for (const v of ctx.bg || []) { if (!AIR[v]) throw Error('no air ' + v); const low = talk.length && /sun|night|disco|what|bang|zap|hearts|space|party|flies/.test(v) ? 88 : 0, A = pen(P, 0, low, 1, 0, -40, 0); A.z(0); AIR[v](A, c); }
  talk.forEach((o, j) => { const kind = o.shout ? 'shout' : o.think ? 'think' : 'say', text = o.shout || o.think || o.say, to = tops[who.indexOf(o)], one = talk.length === 1, len2 = tw(text); let box; if (one) { const w = Math.min(182, Math.max(70, len2 * 4.2 / (len2 > 76 ? 2 : 1) / 1.6 + 34)), cx = Math.max(12 + w, Math.min(388 - w, lerp(200, to[0], .6))); box = [cx - w, 14, cx + w, len2 > 42 ? 104 : 82]; } else if (n < 3 || talk.length === 2) box = j ? [204, 22, 392, 110] : [8, 10, 196, 98]; else box = [[6, 8, 134, 86], [136, 26, 264, 104], [266, 8, 394, 86]][j]; bubble(P, kind, text, ...box, [to[0], Math.max(to[1] - 4, box[3] + 14)]); });
  return P;
}

/* ---------- the 500 drawings ----------
   name | who, mood, pose, then extras:  hat:  wear:  hold:  both:  in:  say:"" think:"" shout:"" sign:"" | by: and left: stand on the floor, bg: is all around
   Two or three in one picture are joined with " & " */
const JOKES = [
['Cats with no regrets', `
Cat who pushed the vase on purpose | greycat smug hips say:"IT WAS LIKE THAT" by:vase
Cat announcing dinner two hours early | cat panic cheer shout:"I AM STARVING!" by:empty
Cat ignoring a very expensive bed | cat proud in:box say:"THIS ONE" by:lamp
Cat reading the newspaper you wanted to read | blackcat deadpan both:news
Cat at 3 am | cat star run shout:"IT IS 3 AM!" bg:night
Cat who has never been fed in his whole life | blackcat cry beg by:bowl
Cat forced to have a bath | greycat grumpy in:bath hat:shower
Cat supervising your work | cat sus in:desk say:"TYPE FASTER" wear:tie
Cat who caught the red dot at last | greycat shocked palm think:"NOW WHAT?"
Cat judging your outfit | blackcat smug think say:"THAT SHIRT? REALLY?" wear:monocle
Cat stuck in a tutu | cat grumpy hips wear:tutu hat:bow
Cat who thinks the vacuum is a dragon | greycat panic cover by:vac
Cat knitting its own jumper | cat zen both:knit in:sofa
Cat filing a complaint | blackcat grumpy hold:clip say:"ITEM ONE: MONDAYS"
Cat running for mayor | greycat proud in:pulpit say:"FISH FOR ALL!" wear:tie
Cat pretending to be asleep near the cake | cat wink in:sofa by:cake
Cat with a plunger situation | greycat deadpan hat:plunger think:"SAY NOTHING"
Cat in the laundry you just folded | cat smug in:laundry say:"STILL WARM"
Cat on a flying carpet that needs a wash | blackcat happy ta in:rug wear:shades bg:clouds
Cat doing yoga better than you | cat zen tree wear:band bg:notes
Cat who found the scissors | blackcat evil hold:scissors left:plant
Cat burglar with actual loot | blackcat shifty wear:mask hold:bag
Cat waiting for you to open a door | greycat deadpan hips by:door say:"OPEN IT"
Same cat, now that the door is open | greycat smug by:open say:"NO THANKS"
Cat king of the living room | cat smug in:throne hat:crown wear:cape`],
['Dogs doing their best', `
Dog who ate the homework and the desk | dog awkward shrug say:"TASTED LIKE MATHS" by:books
Dog who heard the word walk | dog star cheer shout:"DID YOU SAY WALK?"
Dog guarding the house from a leaf | pug grit flex wear:cape shout:"INTRUDER!" by:leaf
Dog with far too many opinions on squirrels | dog grumpy in:pulpit say:"THEY MOCK US"
Pug who ran for four seconds | pug tired wear:band in:mill bg:sweat
Dog delivering the wrong shoe | dog proud wave by:shoe say:"I FOUND ONE!"
Dog who is definitely a lap dog | dog love in:sofa say:"MAKE ROOM"
Pug in a sports car | pug smug in:car wear:shades bg:speed
Dog having a bath against his will | dog sad in:bath bg:bubbles
Dog detective sniffing out the sausage thief | dog sus hat:sleuth hold:lens say:"IT WAS ME"
Pug wearing the cone of shame with style | pug sad hat:shade say:"IT IS FASHION"
Dog who learned to fish and regrets it | dog shocked hold:rod
Dog applying for a job as a good boy | dog excited wear:tie hold:case say:"TEN YEARS OF SITTING"
Pug meditating near a biscuit | pug zen tree think:"BISCUIT. BISCUIT."
Dog and his emotional support baguette | dog happy hold:baguette
Dog who finally caught his tail | dog dizzy ta bg:dizzy
Pug vs the fire hydrant | pug shifty by:hydrant think:"NOT NOW"
Dog chef who only makes bones | dog proud hat:chef hold:bone wear:apron
Dog who barked at himself in the mirror | dog grit point left:mirror shout:"WHO ARE YOU?"
Pug opera singer | pug laugh ta in:podium bg:stage wear:bow
Dog on a video call | dog silly both:laptop wear:tie say:"YOU ARE ON MUTE"
Dog hiding the evidence | dog awkward hold:broom by:vase bg:sweat
Pug on a unicycle, nobody knows why | pug panic ta in:uni hat:prop
Dog waiting for toast to fall | dog love beg by:toaster bg:hearts
Dog who dug all the way to somewhere else | dog excited in:hole hat:hard say:"WHERE AM I?"`],
['Office animals', `
Sloth who is replying to your email | sloth sleepy in:desk say:"DEAR... SIR..."
Penguin overdressed for the meeting | penguin smug wear:tie hold:case say:"I WAS BORN READY"
Octopus who can hold eight coffees | octopus panic hold:mug hold2:mug bg:sweat
Hamster running the whole company | hamster grit run in:mill wear:tie
Goose from human resources | goose evil hold:clip say:"WE NEED TO TALK"
Owl on the night shift | owl tired hold:mug in:desk bg:night
Raccoon in charge of recycling | raccoon love in:barrel say:"BEST JOB EVER" by:bin
Giraffe who cannot see the small print | giraffe sus hold:clip wear:specs
Bear who has not had his coffee | bear grumpy hold:mug say:"DO NOT."
Pig in a very important meeting | pig sleepy in:desk wear:tie bg:zzz
Shark in sales | shark evil point wear:tie say:"SIGN HERE"
Mouse asking for a new mouse | mouse awkward wave say:"NOT LIKE THAT" by:cheese
Cow boss with a long lunch | cow happy in:desk wear:pearls say:"MOO-VING ON"
Printer repair duck | duck deadpan hold:hammer hat:hard say:"IT IS FIXED NOW"
Koala leaving at 4.59 | koala shifty run hold:case bg:speed
Llama giving a presentation about llamas | llama proud point left:easel wear:specs
Frog who works from home | frog happy both:laptop wear:tie in:bath
Chicken with a corner office | chicken smug in:desk say:"EGGS-ACTLY" by:plant
Snail handing in his report from March | snail star say:"NEARLY THERE"
Elephant who never forgets a deadline | elephant grumpy point say:"IT WAS TUESDAY"
Monkey in the computer department | monkey silly in:desk say:"TURN IT OFF AND ON"
Tiger on hold for six hours | tiger tired hold:phone in:sofa bg:notes
Fox signing for a parcel that is not his | fox shifty both:box wear:vest
Beaver architect with one idea | beaver star hat:hard hold:map say:"A DAM"
Crab who types very loudly | crab grit in:desk shout:"CLACK CLACK!"`],
['Breakfast is not a morning person', `
Toast who woke up on the wrong side of the bread | toast grumpy hips bg:zap
Egg having a crack at stand-up comedy | egg laugh hold:mic say:"SORRY, BAD YOLK" bg:stage
Fried egg on the beach | friedegg zen wear:shades bg:sun say:"NEARLY DONE"
Coffee who needs a coffee | mug tired hold:mug
Banana looking for his other half | banana sad wave say:"WE SPLIT"
Avocado who is ripe for nine minutes | avocado panic hold:sand shout:"EAT ME NOW!"
Tea bag in hot water again | teabag awkward in:teacup say:"NOT AGAIN"
Milk past his date | milk deadpan hold:flower say:"SHE NEVER CAME"
Toaster who pops when he is upset | toaster cry cheer
Egg afraid of spoons | egg panic run say:"A SPOON!" by:toaster
Bear flipping pancakes at the ceiling | bear excited hold:flip hat:chef by:stove
Toast that landed butter side down | toast out flip:1
Boiled egg in a tiny hat | egg proud hat:tiny wear:bow
Banana slipping on a banana | banana shocked ta legs:kick r:-16 left:peel
Mug who has seen things | mug deadpan in:sofa think:"SO MANY MORNINGS"
Lemon blaming life | lemon grumpy hips say:"LIFE GAVE ME YOU"
Duck who stole the bread | duck shifty hold:baguette wear:mask
Toast bodybuilder on a high carb diet | toast grit flex wear:band by:trophy
Egg who will not come down | egg grumpy in:stool say:"I KNOW THIS STORY"
Two eggs and a frying pan rumour | egg shocked say:"SHE SCRAMBLED?" & egg shifty say:"TOTALLY"
Avocado paying the rent | avocado sad hold:bill say:"NO MORE TOAST"
Coffee at midnight, making decisions | mug star cheer bg:night say:"LET US PAINT!"
Teapot who is short and stout and tired of it | teapot grumpy hips say:"NO MORE SONGS"
Milk carton at the gym for calcium | milk grit lift
Strawberry knight with a mighty spoon | strawberry evil hold:spoon wear:cape hat:pan`],
['Fruit and veg with feelings', `
Potato dreaming of being a chip | potato proud think:"ONE DAY, CRISPY" bg:hearts
Onion crying at himself | onion cry both:book
Broccoli at the school dance, picked last | broccoli sad down bg:disco
Carrot who can see everything | carrot sus wear:specs say:"I SEE YOU"
Pickle in a pickle | pickle awkward in:barrel say:"HOW IRONIC"
Pea who feels the princess | pea grumpy in:bed say:"IS THAT A PRINCESS?"
Tomato who is a fruit and will tell you | tomato smug in:pulpit say:"I AM A FRUIT"
Chilli who was told to chill | chili grit bg:zap shout:"I AM CHILLY!"
Pineapple asked to leave the pizza | pineapple sad hold:case by:door
Lemon selling himself on a hot day | lemon wink in:counter say:"FRESH ME, 50C" bg:sun
Corn who hears everything | corn shocked think say:"I AM ALL EARS"
Strawberry in a jam | strawberry panic in:pot
Potato on the couch | potato tired in:sofa hold:remote
Baked potato at the beach | potato zen wear:shades wear:towel bg:sun by:sandcastle
Mushroom who is a fun guy at parties | mushroom laugh dance bg:disco
Broccoli pretending to be a tree | broccoli shifty ta by:tree say:"RUSTLE"
Avocado in therapy | avocado sad in:sofa say:"I FEEL THE PITS"
Carrot running from a snowman | carrot panic run size:.95 & snowman love point say:"MY NOSE!"
Banana on the phone | banana happy hold:phone say:"WRONG NUMBER"
Onion with many layers | onion cry wear:scarf hat:beanie bg:snow
Tomato who cannot ketchup | tomato tired run bg:speed say:"WAIT FOR ME"
Pea with a black belt | pea grit flex wear:belt shout:"HI-YA!"
Pineapple with a new haircut | pineapple star hips by:mirror
Lemon trying to smile for the photo | lemon awkward hold:camera say:"SAY CHEESE"
Two potatoes, one with a wig | potato sus say:"IS THAT YOU, DAD?" & potato awkward hat:wig wear:tash say:"NO"`],
['Things around the house', `
Sock whose partner left | sock sad beg left:wash say:"SHE SAID SHE WOULD BE BACK"
Fridge who knows about midnight | fridge sus say:"YOU AGAIN?" bg:night
Lamp who had a bright idea | lamp star point say:"MORE LAMPS"
Alarm clock nobody likes | clock sad down say:"I WAS ONLY HELPING"
Washing machine who ate your sock | washer awkward shrug say:"WHAT SOCK?"
Phone on one percent | phone panic beg shout:"CHARGER!"
Laptop who picks this moment to update | laptop smug hips say:"47 HOURS LEFT"
Cactus who wants a hug | cactus love cheer say:"ANYONE?" bg:hearts
House plant who has been forgotten | plant cry hold:bill say:"DAY 40"
House plant who has been watered nine times | plant out in:bath
Pillow with your dreams inside | pillow shocked palm think:"THE TEETH ONE AGAIN"
Toaster looking for warm company | toaster love hold:flower
Boot who lost his sole mate | boot sad hold:candle by:shoe
Candle on her own birthday | candle awkward both:cake think:"IS THAT GRANDMA?"
Light bulb who went out last night | bulb tired wear:shades hold:mug
Book who is judging your cover | book sus wear:specs say:"NICE FONT"
Pencil who made a mistake | pencil awkward flip:1
Teapot who spilled the tea | teapot shocked say:"YOU WILL NEVER GUESS"
Cleaning robot with a dream | robot star hold:broom think:"PARIS"
Bear looking for the remote he is sitting on | bear tired hold:lens in:sofa say:"IT WAS JUST HERE"
Balloon at a hedgehog party | hedgehog awkward ta say:"HUG?" & balloon panic size:.85
Clock running late | clock panic run bg:speed say:"I AM LATE!"
Pillow fight champion | pillow proud flex wear:belt
Fridge with one sad lettuce | fridge sad hold:clip say:"ONE LETTUCE. HELP."
Rock who is a very low effort pet | rock deadpan by:bowl say:"I AM HOUSE TRAINED"`],
['Bathroom business', `
Toilet roll on its last sheet | loo panic shout:"SAVE YOURSELF!"
Toilet roll finishing a marathon | loo grit run wear:medal bg:sweat
Plunger with the worst job in the house | plunger deadpan say:"DO NOT ASK"
Toothbrush who has seen your back teeth | brush dizzy ta think:"SO MUCH SPINACH"
Tooth who skipped the dentist | tooth awkward hold:lolly
Sponge who is absorbing it all | sponge zen tree
Rubber duck captain | rubberduck smug in:bath hat:pirate
Rubber duck with a rubber duck | rubberduck proud & rubberduck happy size:.6
Bear reading on the loo | bear zen in:loo both:book
Lion who sings in the shower cap | lion laugh hold:brush hat:shower wear:towel bg:notes
Duck on the toilet who forgot to lock the door | duck shocked in:loo shout:"OCCUPIED!"
Dino who cannot reach the toilet paper | dino sad in:loo by:paper
Toilet paper millionaire | pig smug hat:top wear:monocle left:paper hold:cash
Crab brushing teeth he does not have | crab silly in:counter say:"MINTY"
Tooth fairy who is an actual tooth | tooth proud hold:wand hat:crown wear:tutu
Hippo in a very small bath | hippo happy in:bath hat:shower hold:duck
Frog with his hair done | frog zen hat:wig wear:towel in:scale
Monster scared of the bath | monster panic cover in:bath
Penguin who left the tap on | penguin awkward in:surf say:"OOPS"
Elephant whose nose is the shower | elephant laugh in:bath bg:bubbles
Sheep who shrank in the wash | sheep shocked size:.55 by:wash say:"IT SAID COLD"
Octopus washing all his hands | octopus tired in:bath say:"SIX TO GO"
Goose guarding the bathroom | goose evil hips by:loo say:"WHAT IS THE PASSWORD?"
Toilet roll fashion show | loo smug hips wear:shades bg:stage
Sponge and mug, a love story | sponge love say:"YOU ARE FILTHY" & mug love say:"OH, STOP"`],
['Gym disasters', `
Doughnut on a running machine | donut grit run in:mill bg:sweat
T. rex trying a press-up | dino sad flip:1 say:"ZERO"
Sloth on his second press-up since Tuesday | sloth zen r:-14 wear:band by:hourglass say:"TWO"
Mouse lifting something enormous | mouse grit lift
Hot dog doing stretches | hotdog zen tree wear:band say:"FEEL THE MUSTARD"
Marshmallow who sweats sugar | marshmallow tired wear:band bg:sweat hold:lolly
Snail personal trainer | snail grit say:"FASTER!" by:hourglass
Cow on a trampoline | cow star cheer in:tramp shout:"MOOOON!"
Penguin who blames his coat | penguin sus in:scale say:"IT IS THE COAT"
Burger training to be a salad | burger grit run in:mill think:"LETTUCE BEGIN"
Pig who came for the snack bar | pig love both:tray wear:band
Giraffe with a very long warm-up scarf | giraffe tired wear:scarf wear:band in:mill
Elephant on a beach ball | elephant panic ta in:ball
Hamster who runs in circles for fun | hamster dizzy ta wear:band bg:dizzy
Cat who came to the gym to nap | cat sleepy in:hay bg:zzz wear:band
Taco with a weak core | taco sad palm say:"I FELL APART"
Bear yoga teacher | bear zen tree say:"BREATHE IN... LUNCH"
Chicken who never skips leg day | chicken proud legs:kick flex wear:band
Octopus after one star jump | octopus dizzy cheer wear:band
Unicorn who only lifts sparkles | unicorn proud lift bg:stars
Ice cream after one push-up | icecream panic in:pot bg:sun
Lion with a new gym membership card | lion smug flex wear:medal say:"DAY ONE"
Koala holding on for dear life | koala panic in:uni cover
Robot doing the robot | robot proud dance bg:disco
Cheese who is already ripped | cheese smug flex say:"I HAVE HOLES"`],
['Farmyard nonsense', `
Cow having her portrait painted | cow proud ta left:tree by:easel
Chicken who crossed the road | chicken proud hips by:cone say:"NO COMMENT"
Chicken who does not remember why | chicken sus think think:"WHY DID I?" bg:what
Pig who cleaned his room | pig proud hold:duster wear:apron
Sheep who cannot fall asleep | sheep tired in:bed think:"1... THAT IS ME"
Sheep in wolf fashion | sheep evil wear:cape shout:"GRRR. BAA."
Goat who ate the map | goat smug hold:map say:"WE ARE LOST"
Goat who ate the sign | goat awkward sign:"DO NOT FEED TH"
Cow jumping over the moon, just about | cow panic cheer up:40 legs:star bg:night
Duck asking for grapes | duck happy in:counter say:"GOT ANY GRAPES?"
Goose who chose violence | goose evil hold:baguette wear:belt shout:"HONK!"
Rooster who overslept | chicken shocked in:bed hat:night bg:sun
Llama drama | llama cry palm hat:beret bg:stage
Llama with a better fringe than you | llama smug hips by:mirror
Pig in a blanket | pig zen in:bed bg:hearts
Unicorn with hay fever | unicorn cry in:hay hold:loo
Cow selling milk from next door | cow shifty wear:mask hold:bag say:"PSST. MILK?"
Egg meeting mum | chicken love in:hay & egg love size:.7
Pig farmer who lost his tractor | pig grumpy hat:cowboy in:cart shout:"GIDDY UP!"
Pigeon pretending to be a duck | pigeon awkward hat:cone say:"QUACK?"
Pigeon who is not scared of the scarecrow | pigeon smug say:"NICE HAT" & corn grumpy ta hat:sun wear:scarf
Goat on something he should not be on | goat proud in:stool by:fridge
Sheep barber | sheep evil hold:scissors by:mirror say:"JUST A TRIM?"
Three chickens in one long meeting | chicken grumpy & chicken sleepy & chicken shocked
Cow with a drum solo | cow laugh dance by:drum bg:notes`],
['Party animals', `
Panda who came as a zebra | panda awkward wear:tag tag:"ZEBRA" hat:party
Bear who ate the whole cake before the song | bear awkward shrug hat:party by:empty bg:party
Elephant in the room | elephant awkward wave say:"NOBODY SAID HELLO" hat:party
Penguin dance floor legend | penguin star dance bg:disco wear:bow
Hedgehog in charge of balloons | hedgehog sad hold:sock bg:party think:"POP. AGAIN."
Shark at a kids party | shark silly hat:party both:cake
Raccoon who brought a bin bag | raccoon happy hold:bag hat:party say:"FOR LATER"
Llama limbo gone wrong | llama out r:-24 wear:shades bg:party
Birthday cake thief mouse | mouse shifty by:cake wear:mask run
Lion who hates surprises | lion shocked hat:party shout:"AAARGH!" bg:party
Doughnut wearing a lampshade | donut silly dance hat:shade bg:disco
Frog who sings one song only | frog laugh hold:mic say:"RIBBIT" bg:disco
Goose who was not invited | goose smug hold:horn hat:party
Unicorn karaoke | unicorn cry hold:mic bg:stage say:"THIS ONE IS SAD"
Tiger who wore his dinner to the party | tiger happy hat:spaghetti by:cake
Snail arriving at last year's party | snail excited say:"AM I LATE?" by:cake
Balloon with a very squeaky voice | balloon dizzy say:"SQUEAK" bg:party
Monkey pinning the tail on everyone | monkey silly hold:brush wear:sleepmask bg:party
Sloth starting the conga | sloth smug dance hat:party bg:notes
Sausage dog, hold the dog | hotdog proud hat:party wear:bow
Ghost who popped the balloons | ghost laugh boo hat:party shout:"BOO!" bg:party
Pizza being told it is a party of one | pizza sad hat:party in:sofa
Octopus playing pass the parcel alone | octopus star both:present bg:party
Fridge raider at the buffet | hippo love both:tray by:cake
Popcorn who popped too soon | popcorn panic cheer bg:party`],
['Animals with jobs', `
Crocodile dentist | croc happy hold:lens say:"YOU GO FIRST"
Hippo ballet dancer | hippo proud tree wear:tutu bg:stage
Raccoon butler | raccoon smug both:tray wear:bow
Pigeon postman who read it | pigeon awkward hold:map hat:beanie say:"SAD NEWS ABOUT BOB"
Fox guarding the hen house | fox shifty hat:hard wear:vest by:eggs
Cow in a china shop, first day | cow awkward wear:apron by:vase
Snail courier with a promise | snail smug hat:prop by:box say:"NEXT DAY-ISH"
Beaver carpenter with free samples | beaver excited hold:hammer by:door
Lion hairdresser who only does one style | lion proud hold:scissors by:mirror
Bunny gardener who ate the garden | bunny shifty hold:watering by:cactus
Monkey surgeon | monkey silly hold:hammer hat:shower wear:apron say:"TRUST ME"
Sheep flight attendant | sheep happy both:tray wear:scarf bg:clouds
Owl professor | owl smug hat:grad both:book wear:monocle
Frog spy, seen by nobody | frog shifty hat:sleuth both:news
Bear baker with honey on everything | bear love hat:chef both:cake wear:apron
Dog lifeguard who cannot swim | dog awkward wear:ring hold:horn bg:sun
Cat pilot who knocked off the wing | cat smug in:rocket wear:shades bg:clouds
Pig truffle sommelier | pig smug hold:mug wear:monocle say:"HINTS OF MUD"
Giraffe window cleaner | giraffe happy hold:brush by:bucket
Raccoon selling his own perfume | raccoon happy hold:flower bg:smell say:"FREE SAMPLE?"
Penguin ice cream man | penguin happy hold:cone in:counter bg:snow
Traffic goose | goose grit point wear:vest by:cone shout:"HONK!"
Koala fitness influencer | koala sleepy hold:phone wear:band
Elephant librarian | elephant grumpy in:desk say:"SHHHH" by:books
Hamster mover of heavy boxes | hamster grit both:box wear:belt`],
['Holiday snaps', `
Crab taking a sideways selfie | crab silly hold:phone bg:sun by:sandcastle
Duck relaxing on a flamingo | duck happy in:float wear:shades
Penguin in the desert | penguin tired hat:sun by:cactus bg:sun
Bear with sunburn | bear shocked wear:towel hat:sun bg:sun
Cat on a boat he did not agree to | cat grumpy in:boat say:"SO MUCH WATER"
Shark with armbands | shark happy wear:ring say:"I AM LEARNING"
Fish on a walking holiday | fish happy hold:case hat:sun
Llama tourist who only photographs himself | llama smug hold:camera wear:scarf
Pig with a huge suitcase of snacks | pig excited hold:case by:burger
Snowman in the sunshine | snowman awkward wear:shades bg:sun say:"I FEEL A BIT DRIPPY"
Snowman in a hot tub, a brief story | snowman zen in:bath
Cow surfing | cow star ta in:surf wear:shades
Sloth who missed the plane by a week | sloth sad hold:case by:clock
Goat on top of the holiday reading | goat proud in:books hat:cowboy
Octopus packing all the gloves | octopus happy both:box hat:beanie
Hedgehog and the lilo that was | hedgehog awkward wear:snorkel in:ice say:"IT WAS A LILO"
Bear in a tiny car with no room | bear tired in:car hat:sun
Duck who brought bread for himself | duck smug hold:baguette hat:beret wear:scarf
Dino on a beach break since the ice age | dino zen wear:shades by:sandcastle
Pug with a map upside down | pug sus hold:map say:"LEFT. NO, UP."
Ice cream on a hot day | icecream panic bg:sun shout:"SHADE! SHADE!"
Mouse playing ice tennis for cheese | mouse excited in:ice wear:scarf hold:racket bg:snow by:cheese
Goose with an eye on your burger | goose evil by:burger say:"LOOK OVER THERE"
Tiger with a sock tan | tiger deadpan hat:sun hold:sock wear:towel
Frog in a snorkel in a puddle | frog excited wear:snorkel in:teacup`],
['Showbiz', `
Potato magician | potato smug hat:top hold:wand bg:stage say:"TA-DAH"
Rabbit pulling a hat out of a hat | bunny proud hat:top hold:wand wear:bow bg:stars
Broccoli rock star | broccoli laugh both:guitar wear:shades bg:stage
Pug in a boy band of one | pug smug point wear:shades hat:beanie hold:mic
Banana doing Shakespeare | banana sad hold:mic bg:stage say:"TO PEEL OR NOT"
Chicken on the drums | chicken star cheer left:drum bg:notes
Goat singing one very high note | goat cry ta bg:stage shout:"MEEEEH!"
Elephant playing his own nose | elephant proud in:podium bg:notes wear:bow
Moon going solo | moon sleepy bg:stars say:"THE SUN HELD ME BACK"
Hedgehog punk | hedgehog grumpy hat:mohawk both:guitar
Accordion cat, still practising | cat laugh both:squeeze bg:notes
Neighbours of accordion cat | dog tired hat:plunger say:"MAKE IT STOP" & pug cry cover
Ghost at his first audition | ghost awkward bg:stage say:"BOO, PLEASE"
Pizza accepting an award | pizza cry hold:trophy say:"I THANK MY CRUST" bg:stage
Tomato at a bad comedy show | tomato panic run bg:stage say:"THEY ARE THROWING US"
Mime who is a cloud | cloud deadpan beg hat:beret bg:stage
Penguin ventriloquist | penguin smug both:teddy bg:stage
Sheep in the string section | sheep zen both:guitar say:"BAAAACH"
Cactus acupuncturist to the stars | cactus happy wave wear:specs bg:stars
Worm playing the snake | worm proud hat:cowboy bg:stage say:"HISS"
Opera cow | cow laugh ta wear:pearls hat:viking bg:stage
Frog tap dancer | frog star dance hat:top wear:bow bg:stage
Popcorn watching the watchers | popcorn deadpan in:sofa think:"THEY STARE AT ME"
Hamster stuntman | hamster panic up:60 cheer wear:cape bg:clouds hat:hard
Llama who forgot his lines | llama awkward bg:stage say:"UM... LINE?"`],
['Tiny protests', `
Sloth protest, day one | sloth deadpan sign:"WHAT DO WE WANT? LATER"
Cat protest | blackcat grumpy sign:"OPEN ALL DOORS"
Dog protest | dog excited sign:"MORE WALKS"
Penguin protest | penguin grumpy sign:"FLYING IS OVERRATED"
Potato protest | potato grit sign:"WE HAVE EYES"
Onion protest | onion cry sign:"THIS IS NOT SAD"
Crab protest | crab grumpy sign:"WALK STRAIGHT? NO"
Broccoli protest | broccoli grumpy sign:"WE ARE TREES"
Cow protest | cow deadpan sign:"EAT MORE CAKE"
Pigeon protest | pigeon grit sign:"DROP THE CHIPS"
Sheep protest who copied the sheep in front | sheep deadpan sign:"WHAT SHE SAID"
Pickle protest | pickle grumpy sign:"KIND OF A BIG DILL"
Toast protest | toast grit sign:"BUTTER US BOTH SIDES"
Mouse protest | mouse panic sign:"BAN CATS"
Cat protesting against the mouse protest | greycat smug sign:"LET THEM SPEAK"
Goose protest | goose evil sign:"HONK"
Alarm clock protest | clock tired sign:"FIVE MORE MINUTES"
Ghost protest | ghost sad sign:"DOORS ARE RUDE"
Sock protest | sock grumpy sign:"PAIRS NOT SPARES"
Banana protest | banana grumpy sign:"STOP SLIPPING ON US"
Bear protest | bear sleepy sign:"CANCEL WINTER"
Chicken protest | chicken sus sign:"EGG WAS FIRST"
Egg protest | egg sus sign:"CHICKEN WAS FIRST"
Raccoon protest | raccoon love sign:"BINS FOR ALL"
Shark protest | shark sad sign:"FREE HUGS NO BITING"`],
['Odd couples', `
Cat and mouse at couples therapy | cat smug say:"I ONLY CHASED" & mouse grumpy say:"FOR NINE YEARS"
Toast telling cheese how he feels | toast love say:"SPREAD THE NEWS" & cheese shocked
Goose arguing with a duck about who is a goose | goose evil say:"HONK" & duck deadpan say:"QUACK, ACTUALLY"
Chicken and egg meeting at last | chicken shocked point say:"YOU FIRST" & egg smug say:"NO, YOU"
Sun and owl changing shifts | sun excited wave say:"MORNING!" & owl tired hat:night say:"NIGHT."
Rock on a date with a cactus | rock deadpan say:"I AM SOLID" & cactus love say:"I AM SHARP"
Hot dog meeting an actual dog | hotdog panic say:"NICE DOG" & dog love say:"NICE BUN"
Snowman who fell for the sun | snowman love say:"YOU ARE SO HOT" & sun awkward say:"STEP BACK"
Pug and pig, not related | pug deadpan say:"NO" & pig sus say:"COUSIN?"
Tooth and doughnut, a doomed romance | tooth love say:"YOU ARE SWEET" & donut awkward say:"I AM TROUBLE"
Elephant hiding behind a mouse | mouse proud size:.55 say:"ALL CLEAR" & elephant shifty
Fish asking a cat for directions | fish awkward say:"THE SEA?" & cat love say:"IN HERE"
Panda and penguin arguing about colour | panda proud say:"WHITE ON BLACK" & penguin smug say:"BLACK ON WHITE"
Sheep lending the llama a scarf | sheep happy say:"IT IS ME" & llama awkward wear:scarf say:"IT IS WARM"
Owl telling a joke to a goat | owl laugh say:"KNOCK KNOCK" & goat deadpan say:"WHO WHO?"
Three potatoes in one line-up | potato shifty hat:cone & potato awkward wear:tash & potato evil wear:mask
Plunger meets toilet roll | plunger proud say:"ROUGH DAY?" & loo tired say:"I AM WIPED"
Ice cream and hot chilli on holiday | icecream panic say:"BACK OFF" & chili love say:"HUG?"
Banana asking a telephone to dance | phone shocked say:"HELLO?" & banana smug say:"I GET CALLS TOO"
Tiger paying a cat for lessons | tiger sad say:"HOW DO I PURR?" & cat smug say:"FIRST, FISH"
Rubber duck meets real duck | duck shocked say:"DAD?" & rubberduck happy say:"SQUEAK"
Frog waiting for his princess to change back | frog happy hat:crown say:"I LIKE YOU" & croc love hat:bow say:"SMACK"
Hedgehog and balloon, best of friends | balloon awkward say:"NOT TOO CLOSE" & hedgehog happy
Bear and bunny swapping hats | bear silly hat:bow & bunny deadpan hat:viking
Three wise monkeys, one busy | monkey shocked cover & monkey silly palm & monkey happy hold:phone`],
['Not very spooky', `
Ghost scared of the dark | ghost panic hold:candle bg:night
Ghost dressed for the weather | ghost happy wear:scarf hat:beanie
Ghost who left his sheet in the wash | ghost shocked in:laundry say:"I SHRANK"
Monster under the bed who is also tired | monster sleepy in:bed bg:zzz
Monster afraid of children | monster panic say:"THERE IS ONE UP THERE"
Monster with a teddy | monster happy both:teddy
Monster who only bites his nails | monster awkward think
Bear vampire who asked for tomato juice | bear smug wear:cape hold:mug & tomato panic
Mummy made of toilet roll | loo evil boo bg:night say:"WOOOO"
Pumpkin thief ghost | ghost shifty both:pumpkin wear:mask
Witch cat whose broom is in for repair | blackcat grumpy hat:wizard in:board
Frog who was a prince and prefers this | frog smug in:throne hat:crown say:"I AM GOOD"
Wizard pug who turned himself into a pug | pug shocked hat:wizard hold:wand bg:stars
Wizard potato with one spell | potato proud hat:wizard hold:wand say:"MASHED!"
Ghost doing the vacuuming because it is haunted | ghost deadpan by:vac hat:curlers
Brain who forgot his skull | brain shocked palm say:"MY HEAD!"
Brain on holiday | brain zen wear:shades by:bucket bg:sun
Brain at three in the morning | brain star cheer bg:night say:"REMEMBER 2009?"
Haunted fridge | fridge evil boo bg:night say:"FEEEED ME"
Pigeon standing in for the raven | pigeon evil hat:top bg:night say:"SOMETIMES"
Spooky owl who says who, politely | owl awkward bg:night say:"WHOM?"
Monster at the hairdresser | monster proud hat:curlers by:mirror
Dragon-sized sneeze from a small dino | dino dizzy ta bg:zap shout:"ATISHOO!"
Werewolf who is only a dog in a bad mood | dog grumpy bg:night say:"IT IS FULL MOON"
Ghost and his boo | ghost love say:"MY BOO" & ghost love hat:bow`],
['Lost in space', `
Cat astronaut looking for things to knock over | cat smug hat:aerial in:rocket bg:space
Alien who came for the cheese | frog star hat:aerial both:pizzabox bg:space
Alien asking to see the manager | monster grumpy hat:aerial say:"YOUR LEADER?" bg:space
Pig in a home-made rocket | pig excited hat:pan in:rocket shout:"THREE, TWO, OINK!"
Cow who overdid the moon jump | cow panic ta up:40 bg:space say:"TOO FAR"
Planet with a ring that is too big | planet dizzy ta
Planet looking for the ninth planet | planet sad hold:lens say:"PLUTO?"
Moon who is only half awake | moon sleepy bg:zzz
Sun who forgot the sun cream | sun awkward wear:shades hold:shell
Star who peaked too early | star tired hold:mug
Star with a star on his door | star smug wear:shades by:stardoor
Shooting star with bad aim | star panic run bg:speed shout:"DUCK!"
Robot who failed the I am not a robot test | robot cry hold:clip say:"I SAW NO BUSES"
Robot in love with a toaster | robot love say:"NICE SLOTS" & toaster love
Robot butler who took it literally | robot proud hold:broom hat:bow by:bin say:"I SWEPT YOU"
Robot having an update at the wrong moment | robot dizzy ta legs:kick say:"99%"
Robot dog walker | robot happy hold:bone by:hydrant
Robot learning to laugh | robot awkward say:"HA. HA. HA."
Hamster who powers the spaceship | hamster tired in:mill hat:aerial bg:space
Alien snail taking a holiday photo | snail silly hat:aerial bg:space say:"NEW PHOTO"
Foil hat owl who knows too much | owl sus hat:foil say:"BIRDS ARE REAL"
Penguin who packed for the wrong pole | penguin awkward hat:aerial in:ice bg:space
Potato in orbit | potato shocked up:40 ta bg:space think:"I AM A SPUD-NIK"
Llama on a flying carpet to Mars | llama star in:rug hat:pan bg:space
Rock from space with no story | rock deadpan bg:space say:"I FELL"`],
['Lazy days', `
Sloth who has cancelled everything | sloth zen in:bed bg:zzz
Bear who set seventeen alarms | bear shocked in:bed by:clock shout:"IT IS SPRING?"
Koala on his third nap of the morning | koala sleepy in:hay bg:zzz
Pillow who is also tired | pillow sleepy hat:night bg:zzz
Panda who will start on Monday | panda smug in:sofa hold:slice
Hippo in a box because why not | hippo zen in:box
Pig who found the good blanket | pig love in:bed hold:mug
Dog on the sofa he is not allowed on | dog awkward in:sofa say:"WHAT SOFA?"
Lion king of the sofa | lion smug in:sofa hat:crown hold:remote
Taco Tuesday, now Wednesday | taco sleepy in:sofa
Bunny in curlers doing nothing | bunny deadpan hat:curlers in:bath
Tiger with a face full of spaghetti | tiger zen hat:spaghetti hold:fork
Sheep counting herself to sleep | sheep dizzy in:bed say:"ONE. ONE. ONE."
Frog with a good book and a bad cough | frog tired in:bed both:book wear:scarf
Mug having a lie-in | mug sleepy in:bed hat:night
Beaver who is taking a day off | beaver smug in:sofa say:"DAM TIRED"
Burger in a sleep mask | burger zen wear:sleepmask in:bed
Owl who tried being a morning person | owl tired bg:sun hold:mug
Raccoon having dinner in, in the bin | raccoon zen wear:cape in:barrel hold:slice
Cat asleep on the important papers | cat sleepy in:desk bg:zzz
Duck in a teacup with a plan for later | duck zen in:teacup
Elephant on a very brave sofa | elephant happy in:sofa hold:mug
Jelly who cannot sit still | jelly dizzy ta bg:notes
Cloud with nothing on today | cloud zen in:sofa
Goat in the bath with the door open | goat smug in:bath hat:cowboy hold:mug`],
['Superheroes, sort of', `
Captain Toast | toast proud flex wear:cape wear:mask
Super Snail, here by Thursday | snail grit hat:pants say:"HOLD ON!"
The Incredible Bulk Buy | loo proud hips wear:cape left:paper
Wonder Hamster | hamster proud flex wear:cape wear:belt
Mouse hero of the cheese drawer | mouse grit wear:cape wear:mask by:cheese
Bear with his pants on the wrong end | bear proud hips hat:pants wear:cape
The Masked Tomato | tomato smug hips wear:mask wear:cape
Super Sloth arriving after the credits | sloth happy wear:cape say:"I CAME AS FAST AS..."
The Mighty Pea | pea grit cheer wear:cape bg:zap
Iron Hen | chicken grit flex wear:belt hat:pan
Potato with great power and no plan | potato shocked flex wear:cape bg:zap
Sidekick who does all the work | mouse tired wear:cape both:laptop say:"HE IS NAPPING"
Super Pug, out of breath | pug tired wear:cape bg:sweat hold:mug
Doctor Pickle, villain | pickle evil hips wear:cape wear:monocle say:"MWAHAHA"
Evil genius goldfish who forgot the plan | fish evil think:"WAIT, WHAT?" 
Penguin villain with a cold laugh | penguin evil hat:top wear:cape bg:snow
Ninja carrot in plain sight | carrot shifty wear:mask wear:belt legs:kick
Ninja panda who is behind you | panda grit wear:mask point
Chicken standing in for the parrot | chicken grumpy hat:pirate wear:patch in:boat
Pirate cat with a rubber parrot | cat smug hat:pirate wear:patch hold:duck
Viking bunny on a gentle raid | bunny grit hat:viking hold:flower
Cowboy cow, twice as cow | cow proud hat:cowboy wear:belt wear:tash
Knight in shining kitchenware | dog proud hat:pan hold:plunger wear:cape
King of a very small hill | hamster proud hat:crown wear:cape in:hole
Super Sock looking for his other half | sock grit cheer wear:cape up:30`],
['School for clever things', `
Owl who marked his own homework | owl proud hold:clip say:"10 OUT OF 10"
Pencil afraid of the sharpener | pencil panic run bg:sweat
Goldfish taking a memory exam | fish awkward in:desk think:"MEMORY OF WHAT?"
Goat who really did eat his homework | goat proud in:desk say:"DELICIOUS ESSAY"
Worm who came top in digging | worm proud hat:grad
Rock graduating with honours | rock proud hat:grad say:"I WAS ROLLED IN"
Mouse at the back of the class with cheese | mouse shifty in:desk by:cheese
Croc who ate the other class cactus | croc awkward left:cactus think:"SPICY"
Elephant doing long division | elephant dizzy both:book bg:what
Dino in history class | dino grumpy in:desk say:"IT DID NOT HAPPEN LIKE THAT"
Egg doing his science eggs-periment | egg star hold:candle wear:specs bg:zap
Banana slipping through his exams | banana awkward in:books wear:specs
Skateboarding grandma hippo | hippo star ta in:board wear:pearls hat:curlers
Penguin art teacher who has two colours | penguin proud hold:brush hat:beret by:easel
Cat explaining gravity with a vase | greycat smug point wear:specs by:vase say:"AS YOU SEE"
Chicken doing maths | chicken grit in:desk say:"4 + 4 = ATE"
Monkey who invented the banana phone | monkey proud hold:phone wear:specs
Beaver who chewed all the pencils | beaver awkward in:desk by:bin
Snail on sports day | snail grit by:trophy say:"I CAN SEE THE START"
Three little pigs comparing mortgages | pig sus & pig panic & pig smug hat:hard
Cheese class photo, say humans | cheese laugh say:"SAY HUMANS!" & mouse love
Dog who was asked to sit an exam | dog proud in:desk say:"I SAT"
Bulb who had one good idea in 1998 | bulb smug hips wear:medal
Raccoon show and tell | raccoon proud hold:fish bg:smell say:"FOUND IT"
Everyone waving goodbye | potato happy wave & cat deadpan & duck laugh cheer`]
];
const TIPS = ['Start with the big shapes. The joke lives in the eyebrows, so draw those with care.', 'Wobbly lines make it funnier.', 'Get the eyes right and the rest can be as silly as you like.', 'Draw the face first in your head, then on the paper.'];
const kebabId = s => 'funny-' + s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const OUT = JOKES.flatMap(([group, rows]) => rows.trim().split('\n').map(r => [group, ...r.split('|').map(q => q.trim())])).map(([group, name, row], i) => ({ id: kebabId(name), name, latin: '', group, tip: TIPS[i % 4], draw: S => { S.finish = () => picture(row, i).finish(); } }));
globalThis.FUNNY_DRAWINGS = OUT.slice();
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...OUT);
})();

;return FLOWERS; });
