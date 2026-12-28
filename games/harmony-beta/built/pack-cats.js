/* made by build.js; change the original file instead */
PACK("cats", () => {
/* Animals. an(name, group, tip, views) registers one animal with its five versions.
   This file: four-legged bodies from the side, faces, and front views. Side views face left; the ground is y = 300. */
const ANIMALS = [], slug = n => n.toLowerCase().replace(/'/g, '').replace(/[^a-z]+/g, '-').replace(/-$/, '');
const an = (name, group, tip, views) => ANIMALS.push({ id: slug(name), name, group, tip, views: views.map(([n, draw]) => ({ name: n, draw })) });
const GY = 300, DARK = '#2b211d', mix = (h, k, f) => { const a = parseInt(h.slice(1), 16), b = parseInt(k.slice(1), 16); return '#' + [16, 8, 0].map(s => Math.round(lerp((a >> s) & 255, (b >> s) & 255, f)).toString(16).padStart(2, '0')).join(''); };
const dim = (h, f = .14) => mix(h, '#2a2030', f), pale = (h, f = .4) => mix(h, '#ffffff', f);
Sketch.prototype.patch = function (on, pts, fill, say, hint, o = {}) { if (pts.some(q => q[0] < -9000)) return on; return this.add(pts, { on, solid: true, fill, say, hint, w: .85, ...o }); };
Sketch.prototype.eye = function (x, y, r, o = {}) {
  const z = o.z ?? 700, e = this.add(ell(x, y, r, r * (o.k || 1)), { z, fill: o.col || DARK, say: o.say, hint: o.hint || 'A small circle, filled in dark. Leave a tiny white spot.' });
  if (o.col) this.add(o.slit ? ell(x, y, r * .32, r * .8) : ell(x, y, r * (o.pr || .55)), { z: z + .1, fill: DARK });
  if (r > 3) this.add(ell(x - r * .3, y - r * .35, r * .26), { z: z + .2, fill: '#ffffff', w: .5 }); return e;
};
const shift = (P, dx, dy) => P.map(q => [q[0] + dx, q[1] + dy, ...q.slice(2)]);
const scaleP = (P, x, y, s) => P.map(q => [x + (q[0] - x) * s, y + (q[1] - y) * s, ...(q[2] !== undefined ? [q[2] * s] : [])]);
/* a path made of headings: 0 up, 90 right, 180 down */
const crawl = (x, y, len, heads, radii) => { const P = [[x, y, radii[0]]]; heads.forEach((a, i) => { [x, y] = polar(x, y, a, len / heads.length); P.push([x, y, radii[Math.min(i + 1, radii.length - 1)]]); }); return P; };

const QD = { L: 128, hip: 36, mid: 33, sh: 37, leg: 96, ut: 15, lt: 8, back: 0, slope: 0, nk: 46, na: 48, nt: 22, hd: 27, mz: 18, mr: 12, ear: 'point', es: 20, tail: 'long', tl: 120, tw: 6, foot: 'paw', col: '#d9a066', go: 'run', eye: 4.6, ha: 6, fl: .5, mw: .46, fw: 1, nose: 'cat', ex: .42, ey: .06, er: .14, ink: '#3a2a22' };

const TAIL = {
  long: [[125, 150, 120, 60], [1.2, 1, 1, .9, .7]], thin: [[140, 168, 176, 180], [1.1, .9, .8, .8, .7]], up: [[70, 25, 5, -30], [1.2, 1, 1, .9, .7]],
  bush: [[118, 138, 130, 112], [.6, 1.5, 2.1, 1.7, .3]], horse: [[125, 165, 178, 184], [.8, 1.5, 1.9, 1.5, .3]], rat: [[108, 98, 88, 100], [1.2, 1, .85, .7, .5]],
  squirrel: [[62, 8, -6, 22, 78], [1, 2.2, 2.8, 2.8, 2, .8]], short: [[95, 130], [1.1, 1, .6]], stub: [[80], [1.3, 1]], sickle: [[45, -10, -70], [1.2, 1.3, 1.3, .6]], thick: [[115, 112, 100, 88], [3, 2.2, 1.5, .9, .4]], ring: [[60, 15, -10, 20, 70], [1, 1.2, 1.3, 1.2, .9]]
};
function tailPart(p, T, lift = 0) {
  if (!TAIL[p.tail]) return null; const [h, r] = TAIL[p.tail]; return crawl(T[0], T[1], p.tl, h.map(a => a - lift), r.map(q => q * p.tw));
}
/* head seen from the side: f runs towards the nose, u runs up */
function headFrame(cx, cy, ha, s = 1) { const c = Math.cos(ha * DEG), n = Math.sin(ha * DEG); return (f, u, r) => { const q = [cx - (f * c + u * n) * s, cy + (f * n - u * c) * s]; if (r !== undefined) q.push(r * s); return q; }; }
function headSide(S, p, cx, cy, ha, s = 1) {
  const u = headFrame(cx, cy, ha, s), d = p.hd, tip = d * .62 + p.mz, md = p.md ?? d * .28, inner = p.inner || mix(p.col, '#f2b6a8', .6), parts = [], far = [];
  parts.push({
    id: 'head', say: 'Head and nose', hint: 'One smooth line from the forehead to the chin.', k: d * .5,
    P: [u(0, 0, d), u(d * .45, -md * .45, d * .62 + p.mr * .2), u(tip, -md, p.mr)],
    then: h => {
      if (p.fm && p.fmt) S.tint(h, ell(...u(tip + p.mr * .4, -md), p.mr * 1.5 * s, p.mr * 1.5 * s), p.fm);
      else if (p.fm) S.tint(h, loop([u(d * .5, -md * .5), u(tip * .8, -md * .7), u(tip + p.mr * 2, -md * .6), u(tip + p.mr, -d * 1.6), u(d * .3, -d * 1.4), u(d * .05, -d * .75)]), p.fm);
      p.hm?.(S, h, u, p);
      S.eye(...u(d * .4, d * (p.sey ?? .16)), p.eye * s, { say: 'Eye', col: p.eyeCol, slit: p.slit });
      if (p.nose === 'cat' || p.nose === 'dog') S.add(ell(...u(tip + p.mr * .62, -md + p.mr * .42), p.mr * .42 * s, p.mr * .34 * s, 20), { z: 710, fill: p.nc || DARK, say: 'Nose', hint: 'A small rounded shape right at the tip.' });
      else S.ln(ell(...u(tip + p.mr * .3, -md + p.mr * .2), p.mr * .22 * s, p.mr * .14 * s, 30), { z: 710, say: 'Nostril', hint: 'A tiny oval.' });
      S.ln(spline([u(tip + p.mr * .75, -md - p.mr * .32), u(tip * .75, -md - p.mr * .5), u(d * .55, -md - p.mr * .1 + (p.smile ?? .08) * d)], 8), { on: h, w: .85, say: 'Mouth', hint: 'A soft line under the nose.' });
    }
  });
  const e = p.es, b = p.eb ?? -.25, tilt = p.et ?? 0, E = {
    point: [u(d * b, d * .5, e * .5), u(d * b - e * .12 - tilt * .4, d * .75 + e * .45, e * .27), u(d * b - e * .2 - tilt, d * .75 + e, 1.3)],
    round: [u(d * b, d * .8, e * .5), u(d * b - 1, d * .8 + e * .3, e * .46)],
    long: [u(d * b, d * .6, e * .12), u(d * b - e * .1 - tilt * .5, d * .7 + e * .5, e * .17), u(d * b - e * .16 - tilt, d * .75 + e, e * .05)]
  }[p.ear];
  if (E) {
    parts.push({ id: 'ear', say: 'Ear', hint: p.ear === 'round' ? 'A small half circle.' : 'Up to the tip and down again.', P: E, k: 4, then: h => { const q = scaleP(E, E[0][0], E[0][1], .62).map(v => [v[0], v[1], v[2] * .8]); S.ln(q.map(v => [v[0], v[1]]), { on: h, w: .8, say: 'Fold inside the ear' }); if (p.ec) S.tint(h, ell(E[E.length - 1][0], E[E.length - 1][1], e * .5), p.ec); } });
    const du = u(d * .34, 0), D = [du[0] - cx, du[1] - cy]; far.push(() => { const q = S.blob([{ say: 'The other ear', hint: 'Just the part that shows behind the head.', P: shift(E, D[0], D[1] + 2) }], { fill: dim(p.ec || p.col) }); });
  } else if (p.ear === 'flop') { const a = p.fa ?? 188; S.add(petal(...u(d * -.2, d * .62), a, e, e * .56, { a: .45, b: .42, bend: 14 }), { z: 720, say: 'Floppy ear', hint: 'Hang it from the top of the head.', fill: p.ec || dim(p.col) }); }
  else if (p.ear === 'side') S.add(petal(...u(-d * .5, d * .45), 90 - ha + (p.fa ?? 18), e, e * .5, { a: .6, b: .6 }), { z: 720, say: 'Ear', hint: 'A leaf shape pointing back.', fill: p.ec || dim(p.col, .08) });
  else if (p.ear === 'ape') S.add(ell(...u(-d * .3, d * .08), e * .42 * s, e * .56 * s), { z: 720, say: 'Ear', hint: 'A small rounded C.', fill: p.ec || inner });
  else if (p.ear === 'dot') S.ln(ell(...u(-d * .45, d * .1), e * .2, e * .28), { z: 720, say: 'Ear hole', hint: 'Just a small curve.' });
  return { u, parts, far, tip, md };
}
/* the whole animal from the side: 'stand', 'go' or 'rest' */
function quadSide(S, p0, pose) {
  const p = { ...QD, ...p0 }, rest = pose === 'rest', go = pose === 'go', run = go && p.go === 'run', lift = run ? 12 : 0;
  const hx = 330, sx = hx - p.L, G = GY, hipY = rest ? G - p.hip * .98 : G - p.leg - lift, shY = rest ? G - p.sh * 1.06 : G - p.leg - p.slope - lift, scale = p.leg / 96;
  const midY = (hipY + shY) / 2 - p.back + (rest ? 3 : 0), fr = p.fr ?? p.lt * 1.12, hoof = p.foot === 'hoof';
  const na = (go ? p.na - (p.nd ?? 14) : p.na) * DEG, H = [sx - Math.cos(na) * p.nk, shY - Math.sin(na) * p.nk - (rest ? p.rh ?? 4 : 0)];
  const c = { p, hx, sx, hipY, shY, midY, H, pose, G };
  S.guide((hx + sx) / 2, midY, p.L / 2 + p.hip * .8, Math.max(p.mid, p.hip), 'the body'); S.guide(H[0], H[1], p.hd, p.hd, 'the head');
  p.pre?.(S, c, 'side');
  const hs = headSide(S, p, H[0], H[1], p.ha + (go ? 4 : 0)); c.u = hs.u; c.hs = hs;
  const toe = (x, y) => hoof ? [] : [[x - fr * 1.35, y + fr * .22, fr * .8]];
  const front = (dx, up = 0) => { const y = shY + p.sh * .15, fx = sx + dx, fy = G - fr - up, L = fy - y; return [[sx, y, p.sh * .72], [lerp(sx, fx, .45) + 5 * scale, y + L * .45, p.ut], [lerp(sx, fx, .85) + 1, y + L * .8, p.lt], [fx, fy, fr], ...toe(fx, fy)]; };
  const hind = (dx, up = 0) => { const y = hipY + p.hip * .1, fx = hx + 2 + dx, fy = G - fr - up, L = fy - y; return [[hx, y, p.hip * .8], [lerp(hx, fx, .3) - 7 * scale, y + L * .42, p.ut * 1.2], [lerp(hx, fx, .8) + 9 * scale, y + L * .72, p.lt * 1.05], [fx, fy, fr], ...toe(fx, fy)]; };
  let nf, nh, ff, fh;
  if (rest) {
    if (hoof || p.fold) { nf = [[sx, shY, p.sh * .7], [sx - 26 * scale, G - p.ut, p.ut * .85], [sx - 34 * scale, G - p.lt * 1.1, p.lt], [sx + 2, G - p.lt, p.lt * .9]]; nh = [[hx - 4, hipY, p.hip * .85], [hx - 32 * scale, G - p.ut, p.ut], [hx - 40 * scale, G - p.lt, p.lt], [hx + 4, G - p.lt, p.lt * .9]]; ff = null; }
    else { const r = Math.min(74, p.leg * .7); nf = [[sx, shY + p.sh * .2, p.sh * .6], [sx - r * .35, G - p.ut * .85, p.ut * .8], [sx - r, G - p.lt, p.lt], [sx - r - fr * 1.5, G - fr * .85, fr * .9]]; nh = [[hx - 2, G - p.hip * .75, p.hip * .75], [hx - p.hip * .9, G - p.ut * .8, p.ut * .75], [hx - p.hip * 1.7, G - fr * .85, fr * .95]]; ff = shift(nf, -9, -7); }
  } else if (run) { const e = p.leg * .72; nf = front(-e, p.leg * .34); ff = front(-e * .55, p.leg * .1); nh = hind(e * .95, p.leg * .3); fh = hind(e * .55, p.leg * .06); }
  else if (go) { const e = p.leg * .32; nf = front(-e, 0); ff = front(e * .9, p.leg * .08); nh = hind(e, p.leg * .05); fh = hind(-e * .8, 0); }
  else { nf = front(0); ff = front(16 * scale); nh = hind(4); fh = hind(-14 * scale); }
  const T = [hx + p.hip * .72, hipY - p.hip * (p.tb ?? .42)], tp = tailPart(p, T, run ? 28 : 0), tsame = tp && !p.tcol;
  if (rest && tp) tp.forEach(q => { q[1] = Math.min(q[1], G - q[2]); });
  const h = S.blob([
    ...hs.parts, { id: 'neck', say: 'Neck', hint: 'Join the head to the body with two easy curves.', P: [[sx - 2, shY - p.sh * .1, p.sh * .82], [lerp(sx, H[0], .55), lerp(shY, H[1], .5), p.nt], [H[0] + p.hd * .15, H[1] + p.hd * .1, p.nt * .85]] },
    { id: 'body', split: ['Line of the back', 'Line of the belly'], hint: 'Follow the big oval, but keep it flatter.', P: [[hx, hipY, p.hip], [(hx + sx) / 2, midY, p.mid], [sx, shY, p.sh]] },
    tsame && { id: 'tail', say: 'Tail', hint: 'One line out, one line back.', P: tp, k: 6 },
    { id: 'fl', say: 'Front leg', hint: 'Wide at the shoulder, thin at the ankle.', P: nf }, { id: 'hl', say: 'Back leg', hint: 'A big thigh, then a bend, then the foot.', P: nh }
  ], { fill: p.col, ground: G, k: p.k ?? 11 });
  c.h = h; c.T = T; c.tp = tp; c.nf = nf; c.nh = nh;
  if (p.belly) S.tint(h, [...spline([h.at('body', -.02, 1.5), h.at('body', .1, .85), h.at('body', .3, .55), h.at('body', .6, .5), h.at('body', .88, .45), ...(rest ? [h.at('body', 1, 1.4)] : [[sx - p.sh * .62, shY], [H[0] + p.hd * .1, H[1] + p.hd * .75], [H[0] - p.hd * .9, H[1] + p.hd * .9]])], 8), h.at('body', 1, 1.9), h.at('body', .5, 1.6)], p.belly);
  if (p.sock) { const [cl, q] = p.sock; if (!rest) S.tint(h, [[60, G - p.leg * q], [460, G - p.leg * q], [460, G + 9], [60, G + 9]], cl); else if (!hoof) for (const l of [nf, nh]) S.tint(h, ell(l[l.length - 1][0], l[l.length - 1][1], p.leg * q * .5), cl); }
  p.mark?.(S, h, c, 'side');
  S.ln(ell(hx, hipY + p.hip * .1, p.hip * .8, p.hip * .95, 0, 215, 100), { on: h, w: .8, say: 'Curve of the thigh', hint: 'A light curve to show the muscle.' }); if (!rest) S.ln(ell(sx, shY + 2, p.sh * .75, p.sh * .85, 0, 45, 85), { on: h, w: .8 });
  [nf, nh].forEach((l, i) => { const [x, y] = l[3] && !rest ? l[3] : l[l.length - 1], Y = y + fr; if (hoof) { if (!rest) S.patch(h, [[x - fr * 1.7, Y - fr * 1.1], [x + fr * 1.7, Y - fr * 1.1], [x + fr * 1.9, Y + 6], [x - fr * 1.9, Y + 6]], p.hc || '#4a3c36', i ? undefined : 'Hooves', 'A short line across, just above the ground.'); } else [0, 1].forEach(j => S.ln([[x - fr * (.7 + j * .75) + (rest ? fr * .8 : 0), Y - fr * .9], [x - fr * (.85 + j * .75) + (rest ? fr * .8 : 0), Y - 1]], { on: h, w: .75, say: i || j ? undefined : 'Toes', hint: 'Two tiny lines on each paw.' })); });
  hs.far.forEach(f => f()); p.x?.(S, h, c, 'side');
  if (tp && p.tcol) c.th = S.blob([{ id: 'tail', say: 'Tail', hint: 'Start at the rump and let it hang.', P: tp }], { fill: p.tcol, ground: G });
  p.tailx?.(S, c, 'side');
  const fc = p.legc || dim(p.col);
  if (ff) { const f = S.blob([{ id: 'l', say: 'Other front leg', hint: 'Behind the first one, so only part of it shows.', P: ff }], { fill: fc, ground: G }); if (p.sock && !rest) S.tint(f, [[0, G - p.leg * p.sock[1]], [500, G - p.leg * p.sock[1]], [500, G + 9], [0, G + 9]], dim(p.sock[0])); }
  if (fh) { const f = S.blob([{ id: 'l', say: 'Other back leg', P: fh }], { fill: fc, ground: G }); if (p.sock) S.tint(f, [[0, G - p.leg * p.sock[1]], [500, G - p.leg * p.sock[1]], [500, G + 9], [0, G + 9]], dim(p.sock[0])); }
  p.last?.(S, c, 'side'); return c;
}
/* face from the front */
function face(S, p0, cx, cy, R, o = {}) {
  const p = { ...QD, ...p0 }, m = x => 2 * cx - x, w = p.fw, fl = p.fl, mw = p.mw * R, my = cy + fl * R, long = fl > .8, ny = cy + (p.fn ?? (long ? fl + p.mw * .25 : fl * .72)) * R, inner = p.inner || mix(p.col, '#f2b6a8', .6), er = p.es / p.hd, c = { p, cx, cy, R, ny, my, mw, face: true };
  if (o.guide !== false) S.guide(cx, cy, R * w, R, 'the head');
  p.pre?.(S, c, 'face');
  const n = p.nose, nc = p.nc || DARK, nw = (p.nw ?? 1) * R;
  if (n === 'cat') S.add(loop([[cx - nw * .15, ny - nw * .07], [cx, ny - nw * .1], [cx + nw * .15, ny - nw * .07], [cx + nw * .07, ny + nw * .06], [cx, ny + nw * .1], [cx - nw * .07, ny + nw * .06]]), { z: 712, say: 'Nose', hint: 'A small upside-down triangle with soft corners.', fill: nc });
  if (n === 'dog') S.add(ell(cx, ny, nw * .2, nw * .14), { z: 712, say: 'Nose', hint: 'A wide oval.', fill: nc });
  if (n === 'pig') { S.add(ell(cx, ny, mw * .95, mw * .72), { z: 712, say: 'Snout', hint: 'A wide oval, like a button.', fill: p.nc || '#f29aa8' }); [-1, 1].forEach(s => S.add(ell(cx + s * mw * .35, ny, mw * .13, mw * .24), { z: 713, say: s < 0 ? 'Nostrils' : undefined, hint: 'Two small upright ovals.', fill: DARK })); }
  if (n === 'cow') { S.add(ell(cx, ny, mw * 1.02, mw * .66), { z: 712, say: 'Big soft muzzle', hint: 'A wide oval at the bottom of the face.', fill: p.nc || '#e8b7a5' }); [-1, 1].forEach(s => S.add(ell(cx + s * mw * .45, ny - mw * .1, mw * .16, mw * .11, s * 25), { z: 713, say: s < 0 ? 'Nostrils' : undefined, fill: DARK, hint: 'Two slanted ovals.' })); }
  if (n === 'horse') [-1, 1].forEach(s => S.add(ell(cx + s * mw * .48, ny, mw * .13, mw * .25, s * 20), { z: 712, say: s < 0 ? 'Nostrils' : undefined, hint: 'Two slanted ovals near the bottom.', fill: DARK }));
  const mb = n === 'pig' || n === 'cow' ? ny + mw * (n === 'cow' ? .34 : .95) : n === 'horse' ? ny + mw * .55 : ny + nw * .13, a = R * (p.mo ?? .22);
  if (!p.nomouth) { if (n === 'cat' || n === 'dog') { S.ln([[cx, ny + nw * .1], [cx, mb + R * .06]], { z: 714, say: 'Mouth', hint: 'A short line down, then two small smiles.' }); [-1, 1].forEach(s => S.ln(ell(cx + s * a * .55, mb + R * .06, a * .55, a * .42, 0, 90, 180), { z: 714 })); } else S.ln(ell(cx, mb - R * .06, mw * .55, R * .12, 0, 115, 130), { z: 714, say: 'Mouth', hint: 'One gentle curve.' }); }
  const ex = p.ex * R, ey = cy - p.ey * R;
  [-1, 1].forEach(s => S.eye(cx + s * ex, ey, p.er * R, { say: s < 0 ? 'Eyes' : undefined, hint: 'Two circles, level with each other. Leave a white spot in each.', col: p.eyeCol, slit: p.slit, pr: p.pr }));
  if (p.wh) [-1, 1].forEach(s => range(3).forEach(i => S.ln([[cx + s * mw * .75, my - mw * .1 + i * R * .07], [cx + s * R * (w + .22), my - R * .16 + i * R * .16]], { z: 800, w: .7, say: s < 0 && !i ? 'Whiskers' : undefined, hint: 'Three quick flicks on each side.' })));
  if (p.ear === 'flop') [-1, 1].forEach(s => S.add(petal(cx + s * R * (w * .72), cy - R * .55, s * (p.ffa ?? 158), er * R * 1.05, er * R * .62, { a: .45, b: .42, bend: s * 14 }), { z: 60 - s, say: s < 0 ? 'Floppy ears' : undefined, hint: 'One on each side, hanging from the top of the head.', fill: p.ec || dim(p.col) }));
  const ws = Math.max(0, w - .84) * R, h = S.blob([{ id: 'head', say: 'Outline of the head', hint: long ? 'Wide at the eyes, then long and narrow down to the muzzle.' : 'Follow the circle, a little fuller at the cheeks.', P: ws ? [[cx - ws, cy, R * .84], [cx + ws, cy, R * .84]] : [[cx, cy - R * .02, R * .84 * Math.min(1, w + .16)], [cx, cy + .1, R * .84 * Math.min(1, w + .16)]] }, { id: 'muz', say: 'Muzzle', P: [[cx, cy + R * .15, R * (long ? .62 : .5)], [cx, my, mw]] }], { fill: p.col, k: R * .3 });
  c.h = h; if (p.fm && n !== 'cow') { if (long) S.tint(h, ell(cx, my + mw * .4, mw * 1.6, mw * 1.3), p.fm); else S.patch(h, loop([[cx, cy + R * (p.fb ?? .12)], [cx + mw * .95, my - mw * .35], [cx + mw * 1.15, my + mw * .4], [cx, my + mw * 1.35], [cx - mw * 1.15, my + mw * .4], [cx - mw * .95, my - mw * .35]]), p.fm, 'Pale patch round the nose', 'A soft rounded shape.'); }
  p.mark?.(S, h, c, 'face');
  const e = er * R;
  [-1, 1].forEach(s => {
    const say = s < 0 ? 'Ears' : undefined, X = cx + s * R * (w - (p.ei ?? .42)), Y = cy - R * .6;
    if (p.ear === 'point') { const tx = X + s * e * (p.spread ?? .3), ty = Y - e * 1.15, ww = Math.min(e, R * .72), q = [[X - s * ww * .62, Y + ww * .05], [tx, ty], [X + s * ww * .5, Y + ww * .42]]; S.add([...spline([q[0], [lerp(q[0][0], tx, .55) - s * 1, lerp(q[0][1], ty, .6)], q[1]], 6), ...spline([q[1], [lerp(q[2][0], tx, .5) + s * ww * .1, lerp(q[2][1], ty, .5)], q[2]], 6)], { say, hint: 'Two triangles with soft sides.', fill: p.ec || p.col }); const I = [lerp(tx, X, .45), lerp(ty, Y, .45)]; S.patch(S.items[S.items.length - 1], scaleP(q, X + s * e * .06, Y + e * .1, .6), inner, undefined); }
    if (p.ear === 'ape') { const it = S.add(ell(cx + s * R * (w - .02), cy - R * .06, e * .46, e * .6), { say, hint: 'A rounded C on each side.', fill: p.ec || inner }); S.ln(ell(cx + s * R * (w + .02), cy - R * .06, e * .24, e * .34, 0, s > 0 ? 0 : 180, 180), { on: it, w: .8 }); }
    if (p.ear === 'round') { const it = S.add(ell(X + s * e * .1, Y - e * .12, e * .62, e * .62), { say, hint: 'Two half circles on top.', fill: p.ec || p.col }); S.patch(it, ell(X + s * e * .1, Y - e * .02, e * .36), inner, undefined); }
    if (p.ear === 'long') { const A = s * (p.la ?? 12), it = S.add(petal(X - s * e * .06, Y + e * .12, A, e * 1.3, e * .42, { a: .5, b: .5 }), { say, hint: 'Two long petals.', fill: p.ec || p.col }); S.patch(it, petal(X - s * e * .06, Y + e * .02, A, e * 1.0, e * .22, { a: .5, b: .5 }), inner, undefined); }
    if (p.ear === 'side') { const it = S.add(petal(cx + s * R * (w * .62), cy - R * .42, s * (p.sa ?? 96), e * 1.15, e * .58, { a: .6, b: .6 }), { say, hint: 'Leaves pointing out to each side.', fill: p.ec || p.col }); S.patch(it, petal(cx + s * R * (w * .68), cy - R * .41, s * (p.sa ?? 96), e * .92, e * .3, { a: .6, b: .6 }), inner, undefined); }
  });
  p.x?.(S, h, c, 'face');
  if (o.bust !== false) { const b = p.bn ?? .8, y = cy + R * Math.max(1.72, fl + 1.05); const t = S.blob([{ id: 'neck', say: 'Neck and shoulders', hint: 'Two lines that open out below the head.', P: [[cx, cy + R * .4, R * .62 * b], [cx, cy + R * 1.2, R * .78 * b], [cx, y + R * .5, R * 1.25 * b]] }], { fill: p.bustc || p.col, ground: y, open: true }); c.bust = t; if (p.belly) S.tint(t, ell(cx, y, R * .5 * b, R * .95), p.belly); p.bust?.(S, t, c); p.last?.(S, c, 'face'); }
  return c;
}
/* the whole animal facing you */
function quadFront(S, p0) {
  const p = { ...QD, ...p0 }, R = p.hd * 1.22, cx = 250, G = GY, hoof = p.foot === 'hoof' || p.standFront, lt = p.lt * 1.1, fr = (p.fr ?? p.lt * 1.12) * 1.1;
  const B = p.sh * 1.02, by = hoof ? G - p.leg : G - p.hip * 1.1, rise = Math.sin(p.na * DEG) * p.nk, cy = hoof ? by - rise * 1.0 - B * .25 : by - rise * .7 - p.sh * 1.15;
  S.guide(cx, by, B, B, 'the body'); const c = face(S, p, cx, cy, R, { bust: false }); c.front = true;
  const leg = (s, x, y0, w, z, say, f = p.col) => ({ id: 'l' + s, say, hint: 'Straight down, with a rounded foot.', P: [[x, y0, w], [x + s * 1, (y0 + G) / 2, lt * 1.05], [x + s * 1, G - fr, fr * 1.05]] });
  const X = hoof ? B * .52 : p.sh * .42, y0 = hoof ? by + B * .3 : by - p.sh * .35;
  const L = S.blob([leg(-1, cx - X, y0, p.ut * .9, 0, 'Left front leg'), leg(1, cx + X, y0, p.ut * .9, 0, 'Right front leg')], { fill: p.col, ground: G, k: 2, cut: y0 + (hoof ? 2 : -p.ut * .3) });
  if (p.sock) S.tint(L, [[0, G - p.leg * p.sock[1]], [500, G - p.leg * p.sock[1]], [500, G + 9], [0, G + 9]], p.sock[0]);
  [-1, 1].forEach(s => { const x = cx + s * X + s; if (hoof && p.foot === 'hoof') S.patch(L, [[x - 20, G - fr * 1.2], [x + 20, G - fr * 1.2], [x + 20, G + 6], [x - 20, G + 6]], p.hc || '#4a3c36', s < 0 ? 'Hooves' : undefined, 'A line across each foot.'); else [-1, 1].forEach(j => S.ln([[x + j * fr * .38, G - fr * .95], [x + j * fr * .42, G - 1]], { on: L, w: .75, say: s < 0 && j < 0 ? 'Toes' : undefined, hint: 'Two short lines on each foot.' })); });
  p.prebody?.(S, c);
  const h = S.blob([{ id: 'body', say: 'Body', hint: hoof ? 'A rounded barrel behind the legs.' : 'A pear shape: narrow shoulders, wide bottom.', P: hoof ? [[cx, cy + R * .2, p.nt * .95], [cx, lerp(cy, by, .55), p.nt * 1.05], [cx, by, B], [cx, by + 3, B]] : [[cx, cy + R * .4, p.nt], [cx, lerp(cy, by, .55), p.sh * .82], [cx, G - p.hip * 1.12, p.hip * 1.14]] }, !hoof && { id: 'hl', say: 'Left back foot', hint: 'A bump poking out at the side.', P: [[cx - p.hip * .95, G - fr * 1.1, fr * 1.2], [cx - p.hip * 1.2, G - fr, fr * 1.05]] }, !hoof && { id: 'hr', say: 'Right back foot', P: [[cx + p.hip * .95, G - fr * 1.1, fr * 1.2], [cx + p.hip * 1.2, G - fr, fr * 1.05]] }], { fill: p.col, ground: G });
  c.b = h; c.by = by; c.B = B; if (p.belly) S.tint(h, ell(cx, by - (hoof ? 0 : 4), p.sh * .5, hoof ? B : by - cy - R * .2), p.belly); p.chest?.(S, h, c);
  if (hoof) { const q = S.blob([-1, 1].map(s => ({ id: 'b' + s, say: s < 0 ? 'Back legs' : undefined, hint: 'They show just inside or outside the front ones.', P: [[cx + s * B * .72, by + B * .4, p.ut * .7], [cx + s * B * .74, G - fr - 5, lt]] })), { fill: p.legc || dim(p.col), ground: G - 4, k: 2 }); if (p.sock) S.tint(q, [[0, G - p.leg * p.sock[1]], [500, G - p.leg * p.sock[1]], [500, G + 9], [0, G + 9]], dim(p.sock[0])); }
  else if (TAIL[p.tail] && p.tl > 40) S.blob([{ id: 't', say: 'Tail', hint: 'It curls round from behind.', P: crawl(cx + p.hip * .95, G - 13, Math.min(p.tl, 100) * (p.tail === 'squirrel' ? 1.2 : .85), p.tail === 'squirrel' ? [70, 15, -10, 40] : p.tail === 'up' ? [60, 10, -10] : [95, 70, 25, -20], (p.tail === 'squirrel' || p.tail === 'bush' ? [1.2, 1.9, 2, .5] : [1, 1, .9, .7]).map(q => q * Math.min(p.tw, 10))) }], { fill: p.tcol || p.col, ground: G });
  p.last?.(S, c, 'front'); return c;
}
const QV = { stand: 'Standing', go: 'On the move', rest: 'Lying down', face: 'Face', front: 'From the front' };
const lum = h => { const a = parseInt(h.slice(1), 16); return ((a >> 16) * .3 + ((a >> 8) & 255) * .59 + (a & 255) * .11); };
const lift = p => { const q = { ...p }; if (lum(q.col) < 78) { q.col = mix(q.col, '#8f8794', .3); if (q.legc) q.legc = mix(q.legc, '#8f8794', .22); q.eyeCol = q.eyeCol || '#d8a860'; q.nc = q.nc || '#171214'; } return q; };
const quad = (name, tip, p0, o = {}) => { const p = lift(p0); an(name, o.group || 'Mammals', tip, [[p.v1 || QV.stand, S => quadSide(S, p, 'stand')], [o.go || (p.go === 'walk' ? 'Walking' : 'Running'), S => quadSide(S, p, 'go')], [QV.rest, S => quadSide(S, p, 'rest')], [QV.face, S => face(S, p, 250, 170, 92)], [p.foot === 'hoof' || p.standFront ? QV.front : 'Sitting', S => quadFront(S, p)]].map((v, i) => o.views?.[i] || v)); };

/* ---------- markings ---------- */
const wedge = (h, id, t, v0, v1, w) => { const n = 7, A = [], B = []; range(n).forEach(i => { const q = i / (n - 1), v = lerp(v0, v1, q), k = w * (1 - q * .85); A.push(h.at(id, t - k + .03 * Math.sin(q * 3), v)); B.push(h.at(id, t + k + .03 * Math.sin(q * 3), v)); }); return [...A, ...B.reverse()]; };
const M = {
  stripes: (col, { n = 8, reach = .35, w = .03, legs = true, face = true, both = false } = {}) => (S, h, c, view) => {
    if (view === 'side') { range(n).forEach(i => S.patch(h, wedge(h, 'body', -.12 + i * 1.24 / n, -1.2, i % 2 ? reach : reach - .3, w), col, i ? undefined : 'Stripes on the body', 'Start on the back and taper to a point.')); if (both) range(n - 1).forEach(i => S.patch(h, wedge(h, 'body', .1 + i * .94 / n, 1.2, .3, w), col)); if (c.p.nk > 20) [.45, .75].forEach(t => S.patch(h, wedge(h, 'neck', t, -1.2, reach, w * 1.8), col)); if (legs) ['fl', 'hl'].forEach((l, j) => [.4, .54, .68].forEach(t => S.patch(h, wedge(h, l, t, 1.2, -.5, w * .9), col, j || t > .4 ? undefined : 'Stripes on the legs', 'Short bands across.'))); if (h.C.tail) [.4, .6, .8].forEach(t => S.patch(h, wedge(h, 'tail', t, -1.3, 1.3, .04), col)); }
    else if (face) { const { cx, cy, R } = c; [-1, 0, 1].forEach(i => S.patch(h, petal(cx + i * R * .22, cy - R * 1.02, 180 - i * 12, R * .42, R * .11, { a: .3, b: .9 }), col, i < 0 ? 'Stripes on the forehead' : undefined, 'Three little flames.')); [-1, 1].forEach(s => [.0, .28].forEach((d, i) => S.patch(h, petal(cx + s * R * 1.1, cy + R * d, -s * 84, R * .42, R * .1, { a: .3, b: .9 }), col, s < 0 && !i ? 'Stripes on the cheeks' : undefined))); }
  },
  spots: (col, { n = 34, r = 4, ring = false, face = true, fill } = {}) => (S, h, c, view) => {
    const put = (x, y, q, first, say) => S.patch(h, ring ? loop(range(5).map(i => polar(x, y, i * 72 + n, q * (.8 + S.r() * .5))), 4) : ell(x, y, q, q * .8, S.r() * 90), fill || col, first ? say : undefined, ring ? 'Uneven little rings.' : 'Small ovals, scattered evenly.');
    if (view === 'side') { range(n).forEach(i => { const t = -.24 + ((i * .7549) % 1) * 1.46, v = -.85 + ((i * .5698 + .1) % 1) * 1.45; put(...h.at('body', t, v), r * (.8 + S.r() * .5), !i, 'Spots on the body'); }); range(6).forEach(i => put(...h.at('neck', .2 + i * .1, i % 2 ? .4 : -.4), r * .7)); ['fl', 'hl'].forEach(l => range(5).forEach(i => put(...h.at(l, .3 + i * .09, i % 2 ? .4 : -.4), r * .65))); if (h.C.tail) range(5).forEach(i => put(...h.at('tail', .3 + i * .15, 0), r * .55)); }
    else if (face) { const { cx, cy, R } = c; range(14).forEach(i => { const a = -75 + (i % 7) * 25, q = i < 7 ? .82 : .6, [x, y] = polar(cx, cy, a, R * q); if (Math.abs(a) < 70 || i < 7) put(x, y, R * .035, !i, 'Dots on the forehead'); }); }
  },
  blotch: (col, list = [[.12, -.3, 24], [.5, -.5, 26], [.85, .1, 22]], f = [[-.55, -.45, .5]]) => (S, h, c, view) => {
    if (view === 'side') list.forEach(([t, v, r], i) => { const [x, y] = h.at('body', t, v); S.patch(h, loop(range(7).map(j => polar(x, y, j * 51, r * (.75 + S.r() * .5))), 6), col, i ? undefined : 'Patches', 'Uneven shapes, like puddles.'); });
    else f.forEach(([a, b, r], i) => S.patch(h, loop(range(7).map(j => polar(c.cx + a * c.R, c.cy + b * c.R, j * 51, r * c.R * (.8 + (j % 3) * .15))), 6), col, i ? undefined : 'Patch on the face', 'It can go right round one eye.'));
  },
  all: (...f) => (S, h, c, v) => f.forEach(q => q && q(S, h, c, v)),
  side: f => (S, h, c, v) => v === 'side' && f(S, h, c), face: f => (S, h, c, v) => v !== 'side' && f(S, h, c),
  blaze: (col, w = .2) => M.face((S, h, c) => S.patch(h, [[c.cx - c.R * w * .7, c.cy - c.R * 1.2], [c.cx + c.R * w * .7, c.cy - c.R * 1.2], [c.cx + c.R * w, c.ny - c.R * .1], [c.cx - c.R * w, c.ny - c.R * .1]], col, 'White stripe down the face', 'From the forehead to the nose.')),
  eyes: (col, rx = .24, ry = .2, tilt = 30) => M.face((S, h, c) => [-1, 1].forEach(s => S.patch(h, ell(c.cx + s * c.R * c.p.ex * 1.05, c.cy - c.R * c.p.ey, c.R * rx, c.R * ry, s * tilt), col, s < 0 ? 'Patches round the eyes' : undefined, 'Ovals that slant down and out.'))),
  back: (col, v = -.1) => M.side((S, h) => S.patch(h, [...range(12).map(i => h.at('body', i / 11, v + .12 * Math.sin(i * 1.7))), h.at('neck', .5, -.1), h.at('neck', .8, -1.6), h.at('body', .8, -1.8), h.at('body', .2, -1.8), h.at('body', 0, -1.6)], col, 'Darker colour on the back', 'A wobbly line along the side.')),
  fur: (n = 14, L = 9) => (S, h, c, view) => { if (view === 'side') range(n).forEach(i => { const p = h.at('body', -.15 + (i * .7549 % 1) * 1.3, -.6 + (i * .5698 % 1) * 1.3); S.ln(spline([p, [p[0] + L * .5, p[1] + L * .35], [p[0] + L, p[1] + L * .2]], 4), { on: h, w: .75, say: i ? undefined : 'Tufts of fur', hint: 'Little flicks, all going towards the tail.' }); }); }
};
/* ---------- horns ---------- */
const HORN = {
  bull: [70, 14, 52, 40], long: [95, 13, 40, 66], goat: [62, 12, -48, 12], ram: [70, 20, -170, 60], pron: [36, 7, 0, 8], ossi: [20, 9, 0, 14], buff: [60, 22, 120, 95], wilde: [58, 14, 130, 105], gaz: [70, 9, -20, 10]
};
const horns = (type, col = '#d9ceb4', s = 1) => (S, h, c, view) => {
  const [L0, W, b, a] = HORN[type], L = L0 * s, say = view === 'side' ? 'Horn' : 'Horns', hint = 'A curved cone. Finish at a sharp tip.';
  if (view === 'side') { const d = c.p.hd, base = c.u(-d * .15, d * .72), A = -a * .35 + 8, bd = type === 'goat' || type === 'ram' ? -b : -b * .7; [0, 1].forEach(i => S.add(petal(base[0] - i * d * .3, base[1] + i * 2, (type === 'goat' || type === 'ram' ? 18 : A), L * .85, W, { a: .12, b: 1, bend: bd * (type === 'ram' || type === 'goat' ? 1 : 1) }), { z: i ? undefined : 730, say: i ? undefined : say, hint, fill: i ? dim(col) : col })); }
  else [-1, 1].forEach(s2 => S.add(petal(c.cx + s2 * c.R * .42, c.cy - c.R * .68, s2 * a, L * c.R / 34, W * c.R / 30, { a: .12, b: 1, bend: -s2 * b }), { say: s2 < 0 ? say : undefined, hint, fill: col }));
};
const antlers = (kind = 'deer', s = 1, col = '#c9a77c') => (S, h, c, view) => {
  const one = (x, y, d, q, z, f, say) => {
    if (kind === 'moose') { S.add(loop([[0, 0], [18, -14], [44, -22], [62, -58], [58, -30], [78, -62], [74, -30], [96, -52], [88, -18], [98, -14], [70, 2], [36, 0], [10, 8]].map(([a, b]) => [x + d * a * q, y + b * q]), 5), { z, say, hint: 'A flat hand with stubby fingers.', fill: f }); return; }
    const main = [[0, 0, 4.6], [14, -26, 4], [34, -52, 3.6], [34, -86, 2.4]].map(([a, b, r]) => [x + d * a * q, y + b * q, r * Math.max(q, .8)]), tw = kind === 'rein' ? [[.12, -14, -22], [.5, 26, -10], [.7, 24, -14], [.88, 16, -14]] : [[.25, -10, -22], [.55, 24, -16], [.78, -16, -20]];
    const C = chain(main); S.blob([{ id: 'a', say, hint: 'One long curve with branches, like a bare twig.', P: main }, ...tw.map(([t, a, b], i) => { const o = C[Math.round(t * (C.length - 1))]; return { id: 't' + i, P: [[o[0], o[1], 3.4 * Math.max(q, .8)], [o[0] + d * a * q, o[1] + b * q, 1.7]] }; })], { z, fill: f, k: 4, cell: 2 });
  };
  if (view === 'side') { const b = c.u(-c.p.hd * .1, c.p.hd * .8); one(b[0], b[1], 1, s, 730, col, 'Antler'); one(b[0] - 9, b[1] + 1, kind === 'moose' ? .55 : .7, s * .96, undefined, dim(col), 'The other antler'); }
  else [-1, 1].forEach(d => one(c.cx + d * c.R * .3, c.cy - c.R * .74, d, s * c.R / 36, undefined, col, d < 0 ? 'Left antler' : 'Right antler'));
};

/* 500 cats: 20 breeds in five coats and five poses. Uses sketch.js and rig-quad.js. */
const FLOWERS = [];
{
const C = { nose: 'cat', wh: true, slit: true, mz: 11, mr: 12, md: 7, fl: .46, mw: .44, ear: 'point', es: 19, hd: 25, L: 104, hip: 31, mid: 28, sh: 29, leg: 74, ut: 11, lt: 7, fr: 8.5, nt: 22, tail: 'up', tl: 112, tw: 6, inner: '#f0b8a8', nc: '#e08a92' };
const fur = M.fur(16, 12), W = '#fbf8f2';
const tabby = c => M.stripes(c, { n: 6, w: .028, reach: 0 }), blot = c => M.blotch(c), spots = c => M.spots(c, { n: 30, r: 4.4 }), rosy = (c, f) => M.spots(c, { n: 22, r: 6, ring: true, fill: f });
/* coats: name, colour, tummy, markings, more */
const COAT = {
  ginger: ['Ginger tabby', '#e59a4e', '#fbe6c4', [tabby('#c06f28')], {}], grey: ['Grey tabby', '#9298a4', W, [tabby('#5d6474')], {}], brown: ['Brown tabby', '#a5835f', '#e0c9a6', [tabby('#5f4630')], {}], black: ['Black', '#3c3a42', '#4a4852', [], { nc: '#2a262c' }], white: ['White', '#ffffff', W, [], {}], tux: ['Tuxedo', '#3c3a42', W, [M.blaze('#ffffff', .13)], { fm: W }],
  calico: ['Calico', '#ffffff', W, [M.blotch('#e08f45', [[.15, -.3, 22], [.6, -.5, 20]], [[-.55, -.45, .45]]), M.blotch('#46424a', [[.42, -.4, 19], [.9, 0, 20]], [[.55, -.5, .42]])], {}], tortie: ['Tortoiseshell', '#4a4044', '#5d4e4c', [M.blotch('#c97a3c', [[.1, -.2, 17], [.35, .2, 15], [.62, -.4, 18], [.9, .1, 16]], [[.45, -.35, .4]])], {}], blue: ['Blue', '#8792a3', '#9aa5b5', [], {}], cream: ['Cream', '#f1dcb8', W, [], {}], choc: ['Chocolate', '#6f4a36', '#83594a', [], {}], silver: ['Silver tabby', '#cdd2da', W, [tabby('#7d8592')], {}], lilac: ['Lilac', '#c5b4ba', '#dccfd3', [], {}], bicol: ['Grey and white', '#9298a4', W, [M.blaze('#ffffff', .2), blot('#ffffff')], { fm: W }], gw: ['Ginger and white', '#e59a4e', W, [M.blaze('#ffffff', .2), blot('#ffffff')], { fm: W }],
  seal: ['Seal point', '#eadbc4', W, [], { fm: '#4a382f', ec: '#4a382f', legc: '#6a5244', tcol: '#4a382f', eyeCol: '#6fb4ea' }], bpt: ['Blue point', '#e3e4e8', W, [], { fm: '#7f8a9b', ec: '#7f8a9b', legc: '#98a2b1', tcol: '#7f8a9b', eyeCol: '#6fb4ea' }], cpt: ['Chocolate point', '#f3e8d8', W, [], { fm: '#8a6248', ec: '#8a6248', legc: '#a07c62', tcol: '#8a6248', eyeCol: '#6fb4ea' }], lpt: ['Lilac point', '#f4eeea', W, [], { fm: '#b09da4', ec: '#b09da4', legc: '#c0b0b6', tcol: '#b09da4', eyeCol: '#6fb4ea' }], rpt: ['Flame point', '#fbf0de', W, [], { fm: '#e0a064', ec: '#e0a064', legc: '#ecc090', tcol: '#e0a064', eyeCol: '#6fb4ea' }],
  gold: ['Golden', '#d99d52', '#f3d9a4', [], {}], snow: ['Snow', '#efe6d8', W, [], { eyeCol: '#6fb4ea' }], char: ['Charcoal', '#6a6a72', '#85858d', [], {}], pinkc: ['Pink', '#efc4b4', '#f6d8cc', [], {}], darkc: ['Dark grey', '#75707a', '#8a848e', [], {}], odd: ['Odd-eyed white', '#ffffff', W, [], { eyeCol: '#6fb4ea' }],
};
const LONG = { tail: 'bush', tl: 118, tw: 8.5, nt: 29, hd: 27, hip: 34, mid: 32, sh: 34, ut: 13, lt: 9, fr: 10 }, SLIM = { L: 108, hip: 26, mid: 22, sh: 25, leg: 84, ut: 9, lt: 5.6, fr: 7, nk: 52, nt: 14, hd: 21, es: 25, tw: 4.2, tl: 128 }, ROUND = { hd: 29, es: 16, nt: 28, hip: 34, mid: 32, sh: 34, leg: 66, ut: 13, lt: 9, tl: 92, tw: 8 };
const BREED = [
  ['Moggy', {}, [], ['ginger', 'black', 'calico', 'tux', 'white'], '#b9d066', 'Triangles for ears, and a tail like a question mark.'], ['American shorthair', { hd: 27, nt: 24 }, [], ['silver', 'grey', 'brown', 'gw', 'tortie'], '#d8b84a', 'Round cheeks and bold stripes.'], ['British shorthair', ROUND, [], ['blue', 'cream', 'black', 'silver', 'lilac'], '#e8a33a', 'A round head on a round body.'], ['Scottish fold', { ...ROUND, ear: 'flop', es: 12 }, [], ['blue', 'grey', 'cream', 'white', 'gw'], '#e8a33a', 'Its ears fold down like a cap.'], ['Persian', { ...LONG, mz: 3, es: 13, hd: 31, leg: 56, L: 96 }, [fur], ['white', 'cream', 'blue', 'black', 'gold'], '#e88a2e', 'A flat face in a cloud of fur.'],
  ['Maine Coon', { ...LONG, es: 26, L: 128, leg: 82, mz: 16 }, [fur], ['brown', 'silver', 'ginger', 'tortie', 'black'], '#c9c04e', 'Tufted ears and a tail like a feather duster.'], ['Norwegian forest cat', { ...LONG, es: 22, L: 114, leg: 80 }, [fur], ['brown', 'bicol', 'black', 'silver', 'gw'], '#a9c35a', 'A thick ruff for snowy woods.'], ['Siberian', { ...LONG, es: 18, hd: 29 }, [fur], ['grey', 'ginger', 'char', 'calico', 'gold'], '#c9c04e', 'Three coats of fur, one over another.'], ['Ragdoll', { ...LONG, es: 18, L: 118 }, [fur], ['seal', 'bpt', 'cpt', 'lpt', 'rpt'], '#6fb4ea', 'Blue eyes, and it flops when you pick it up.'], ['Birman', { ...LONG, es: 18, sock: ['#ffffff', .18] }, [fur], ['seal', 'bpt', 'cpt', 'lpt', 'rpt'], '#6fb4ea', 'Dark legs that end in white gloves.'],
  ['Siamese', SLIM, [], ['seal', 'bpt', 'cpt', 'lpt', 'rpt'], '#5fb0ee', 'Dark face, ears, legs and tail, as if dipped in cocoa.'], ['Oriental shorthair', { ...SLIM, es: 30, mz: 15 }, [], ['black', 'choc', 'white', 'lilac', 'ginger'], '#6fc06a', 'Enormous ears on a long thin face.'], ['Abyssinian', { ...SLIM, hd: 23, leg: 80 }, [M.fur(10, 5)], ['gold', 'cream', 'blue', 'silver', 'choc'], '#c9b440', 'Every hair is striped, so it looks like sand.'], ['Bengal', { L: 112, leg: 78, tl: 104 }, [], ['gold', 'snow', 'silver', 'char', 'brown'], '#8fc05a', 'Spots like a tiny leopard.'], ['Egyptian Mau', { ...SLIM, hd: 23, es: 21 }, [spots('#4a4a54')], ['silver', 'cream', 'char', 'gold', 'white'], '#a9d060', 'The spots come naturally, and so does the speed.'],
  ['Russian blue', { ...SLIM, hd: 23, es: 23, nt: 17 }, [], ['blue', 'char', 'white', 'black', 'silver'], '#6fc47a', 'Plush coat and bright green eyes.'], ['Sphynx', { ...SLIM, es: 28, nt: 14, tw: 3.6, er: .18 }, [(S, h, c, v) => { if (v === 'side') [.35, .55, .75].forEach((t, i) => S.ln(range(7).map(j => h.at('neck', t, -.9 + j * .3)), { on: h, w: .7, say: i ? undefined : 'Wrinkles', hint: 'Curved lines on the neck.' })); else [0, 1, 2].forEach(i => S.ln(ell(c.cx, c.cy - c.R * (.3 + i * .16), c.R * .3, c.R * .1, 0, -80, 160), { on: h, w: .7, say: i ? undefined : 'Forehead wrinkles' })); }], ['pinkc', 'darkc', 'cream', 'black', 'calico'], '#8cc5d8', 'No fur, so draw the wrinkles.'], ['Munchkin', { leg: 40, hd: 27, ut: 12, lt: 8.5, L: 104 }, [], ['ginger', 'calico', 'grey', 'cream', 'tux'], '#d8b84a', 'A normal cat on very short legs.'], ['Manx', { ...ROUND, tail: 'none', tl: 1 }, [], ['brown', 'black', 'gw', 'blue', 'tortie'], '#c9b440', 'No tail at all, just a round bottom.'], ['Turkish Angora', { ...SLIM, tail: 'bush', tw: 8, tl: 120, hd: 23, nt: 20 }, [fur], ['odd', 'black', 'cream', 'silver', 'gw'], '#7cc0e8', 'Silky, with a plume for a tail.'],
];
const POSE = [['standing', (S, p) => quadSide(S, p, 'stand')], ['walking', (S, p) => quadSide(S, p, 'go')], ['lying down', (S, p) => quadSide(S, p, 'rest')], ['portrait', (S, p) => face(S, p, 250, 170, 92)], ['sitting', (S, p) => quadFront(S, p)]];
const FAM = i => ['Cats: everyday cats', 'Cats: everyday cats', 'Cats: round and soft', 'Cats: round and soft', 'Cats: long fur', 'Cats: long fur', 'Cats: long fur', 'Cats: long fur', 'Cats: long fur', 'Cats: long fur', 'Cats: slim and sleek', 'Cats: slim and sleek', 'Cats: slim and sleek', 'Cats: spots and wild looks', 'Cats: spots and wild looks', 'Cats: slim and sleek', 'Cats: one of a kind', 'Cats: one of a kind', 'Cats: one of a kind', 'Cats: slim and sleek'][i];
BREED.forEach(([breed, ch, more, coats, eye, tip], bi) => coats.forEach(k => { const [cn, col, belly, marks, x] = COAT[k], ring = breed === 'Bengal' ? [rosy('#5f4630', '#c98f4e')] : []; POSE.forEach(([pose, draw]) => { const p = lift({ ...C, go: 'walk', col, belly, eyeCol: eye, ...x, ...ch, mark: M.all(...(breed === 'Bengal' ? ring : marks), ...more) }), n = `${cn} ${breed}`; FLOWERS.push({ id: `cat-${slug(n)}-${slug(pose)}`, name: pose === 'portrait' ? `Portrait of a ${n}`.replace(/ a ([AEIO])/, ' an $1') : `${n} ${pose}`, latin: '', group: FAM(bi), tip, draw(S) { draw(S, p); const end = S.finish; S.finish = () => end.call(S, 500, 400); } }); }); }));
}

;return FLOWERS; });
