/* made by build.js; change the original file instead */
PACK("landscapes", () => {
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

/* Landscapes. Each one is a short list of parts, nearest first, such as 'pine 80 320 90, roll 300 0, sun 380 90 26'.
   A part is made of single strokes, and every stroke is its own step, so a scene is 5 to 25 lines in all. */
const SCENES = [];
{
const TINT = { w: '#8cc6de', s: '#eed9a4', n: '#f6fafc', f: '#4f8a5c', g: '#8cc078', y: '#f0cf6a', l: '#b7a0dc', p: '#f4b0c4', r: '#a9a7a4', d: '#a67c58', o: '#ea9a55', b: '#5f8fc4', k: '#4a4a5c', e: '#d9604a', m: '#a9d9b8', c: '#fff4dc' };
const PAL = {
  day: { sky: '#d3ebf7', g: ['#8fc47a', '#a9d08a', '#b9d5b4', '#b5cfdb'], w: '#7fc0dc', t: '#5c9c62', sun: '#ffd95a', cl: '#ffffff' },
  dawn: { sky: '#ffe3cf', g: ['#86ad84', '#a5be98', '#d9b7b0', '#e6c3c6'], w: '#a9cfdc', t: '#5e8c6a', sun: '#ffc46a', cl: '#fff6ee' },
  dusk: { sky: '#fbb98f', g: ['#5f6b7e', '#7d7590', '#a57f98', '#cf8f92'], w: '#d99aa0', t: '#4c5a6e', sun: '#fff0a8', cl: '#ffd9c0' },
  night: { sky: '#3b4878', g: ['#3f6266', '#4f7179', '#5d7a94', '#6a7fa8'], w: '#5a7cae', t: '#2f5257', sun: '#fff6cf', cl: '#7f8dbb', tone: '#2f3c68' },
  snow: { sky: '#d9e8f3', g: ['#ffffff', '#f0f6fa', '#dbe7f0', '#c3d5e4'], w: '#a9cfe4', t: '#5f8f80', sun: '#fff0b8', cl: '#ffffff' },
  autumn: { sky: '#f3ecd6', g: ['#c9a75a', '#dcb870', '#d9a06a', '#c9b7ac'], w: '#8fbccb', t: '#dd7f3f', sun: '#ffd066', cl: '#ffffff' },
  desert: { sky: '#fdebc8', g: ['#eec27e', '#e6ae6c', '#d99466', '#cf9f90'], w: '#8cc6cf', t: '#7da866', sun: '#ffdf70', cl: '#fffaf0' },
  storm: { sky: '#a9b5c4', g: ['#7f9a80', '#8fa596', '#97a5ae', '#a4aebc'], w: '#7f9db4', t: '#557a68', sun: '#f4ecc8', cl: '#7f8a9c' },
  spring: { sky: '#e0f2f4', g: ['#a5d68a', '#bfe0a0', '#cfe6c0', '#cbdde8'], w: '#9ad2e6', t: '#f4a9c4', sun: '#ffe27a', cl: '#ffffff' },
  moon: { sky: '#333552', g: ['#c9c8d2', '#b3b2c0', '#9d9cae', '#87869c'], w: '#7f8fb4', t: '#8fae9c', sun: '#fff3c4', cl: '#5b5d80' },
  mars: { sky: '#f7cba8', g: ['#d9714c', '#c9633f', '#d98c6c', '#e3a68c'], w: '#b8d0d4', t: '#8f6a8a', sun: '#fff4d6', cl: '#fbe2cc' } };
/* the outline of the land, from the left edge of the page to the right */
const hash = (i, s) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5; return v - Math.floor(v); };
const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const LAND = {
  flat: [0, u => 0, 'Level ground', 'One easy line right across the page.'],
  roll: [14, (u, s) => Math.sin(u * 8 + s * 1.7), 'Rolling ground', 'A slow, lazy wave across the page.'],
  left: [80, (u, s) => 1 - smooth(u / (.66 + .05 * s)), 'Slope on the left', 'Start high on the left and slide down.'],
  right: [80, (u, s) => 1 - smooth((1 - u) / (.66 + .05 * s)), 'Slope on the right', 'Start low and climb to the right.'],
  hump: [60, (u, s) => Math.exp(-((u - .35 - .1 * s) ** 2) / .045), 'Rounded hill', 'Up and over, like a sleeping whale.'],
  dip: [70, (u) => Math.abs(u - .5) ** 1.6 * 3, 'Valley', 'High at both edges, low in the middle.'],
  dune: [34, (u, s) => { const v = (u * 1.9 + s * .37) % 1; return v < .68 ? smooth(v / .68) : 1 - smooth((v - .68) / .32); }, 'Sand dunes', 'Long gentle climbs, short steep drops.'],
  cliffl: [100, (u, s) => 1 - smooth((u - .3 - .04 * s) / .07), 'Cliff on the left', 'Flat along the top, then straight down.'],
  cliffr: [100, (u, s) => 1 - smooth((.7 - .04 * s - u) / .07), 'Cliff on the right', 'Along the bottom, then straight up.'] };
const pts = (P) => P.map(q => [q[0], q[1]]);
const PART = {
  jag(k, y = 220, c = 2, a = 80, s = 1) { const n = 5 + Math.floor(hash(3, s) * 3), P = [[-8, y - a * .3]]; for (let i = 0; i < n; i++) { const w = 516 / n, x = -8 + i * w; P.push([x + w * (.4 + .2 * hash(i, s)), y - a * (.55 + .45 * hash(i + 9, s))], [x + w, y - a * (.05 + .3 * hash(i + 20, s))]); } k.ground(P, k.col(c), 'Mountain range', 'Zigzag across, with no two peaks the same.'); },
  mesa(k, y = 220, c = 2, a = 60, s = 1) { const P = [[-8, y]]; let x = 20 + 50 * hash(1, s); for (let i = 0; i < 3 && x < 430; i++) { const w = 60 + 70 * hash(i + 4, s), h = a * (.6 + .4 * hash(i + 7, s)); P.push([x, y], [x + 9, y - h], [x + w, y - h], [x + w + 9, y]); x += w + 45 + 50 * hash(i + 12, s); } P.push([508, y]); k.ground(P, k.col(c), 'Flat-topped hills', 'Along, up, across and down again.'); },
  pines(k, y = 230, c = 'f', h = 30, n = 18, s = 1) { const P = [], w = 516 / n; for (let i = 0; i < n; i++) P.push([-8 + i * w, y], [-8 + (i + .5) * w, y - h * (.65 + .35 * hash(i, s))]); P.push([508, y]); k.ground(P, k.col(c), 'Line of pine trees', 'One long zigzag, like a row of teeth.'); },
  wood(k, y = 230, c = 't', h = 24, n = 11, s = 1) { const P = range(n * 8 + 1).map(i => { const j = Math.min(n - 1, Math.floor(i / 8)), f = i / 8 - j; return [-8 + 516 * i / (n * 8), y - h * (.6 + .4 * hash(j, s)) * Math.pow(Math.sin(Math.PI * f), .5)]; }); k.ground(P, k.col(c), 'Line of round trees', 'A row of bumps, joined together.'); },
  sea(k, y = 220, c = 'w') { k.ground([[-8, y], [508, y]], k.col(c), 'Water line', 'Dead straight. This is your horizon.'); },
  shore(k, y = 320, c = 's', d = 40) { k.ground(spline([[-8, y + d * .4], [120, y - d * .2], [280, y + d * .3], [400, y - d * .5], [508, y - d]]), k.col(c), 'Edge of the shore', 'A curve that wanders across the page.'); },
  lake(k, x = 250, y = 290, w = 120, h = 24, c = 'w') { k.shape(ell(x, y, w, h), c, 'Lake', 'A long flat oval.'); },
  river(k, x = 250, y = 220, x2 = 200, w = 90, c = 'w', say = 'river') { const b = (d, e) => spline([[x + d, y], [lerp(x, x2, .3) + 40 + d * 3, y + (400 - y) * .28], [lerp(x, x2, .65) - 34 + e * .55, y + (400 - y) * .6], [x2 + e, 410]]); const L = b(-3, -w / 2), R = b(3, w / 2); const it0 = k.S.add(L, { mask: [...L, ...R.slice().reverse()], fill: k.col(c), say: `One side of the ${say}`, hint: 'Narrow far away, wide close up.' }); k.S.ln(R, { z: it0.z + 1, say: `Other side of the ${say}`, hint: 'Follow the first line, but drift apart from it.' }); },
  path(k, x, y, x2, w = 70, c = 'c') { PART.river(k, x, y, x2, w, c, 'path'); },
  road(k, x = 250, y = 220, x2 = 250, w = 200, c = 'r') { const l = [[x - 3, y], [x2 - w / 2, 410]], r = [[x + 3, y], [x2 + w / 2, 410]]; const it0 = k.S.add(l, { mask: [...l, r[1], r[0]], fill: k.col(c), say: 'One side of the road', hint: 'A straight line from far to near.' }); k.S.ln(r, { z: it0.z + 1, say: 'Other side of the road', hint: 'It meets the first one far away.' }); [.25, .5, .8].forEach(t => k.S.ln([[lerp(x, x2, t), lerp(y, 400, t)], [lerp(x, x2, t + .12), lerp(y, 400, t + .12)]], { z: it0.z + 2, say: 'Dash down the middle', hint: 'Longer as it comes closer.' })); },
  rows(k, x = 250, y = 240, n = 5, sp = 110) { range(n).forEach(i => { const u = i - (n - 1) / 2; k.S.ln([[x + u * sp * .16, y + 6], [x + u * sp, 408]], { say: 'Row in the field', hint: 'All the rows fan out from far away.' }); }); },
  mount(k, x = 250, y = 240, w = 200, h = 140, c = 2, snow = 1) { const q = (u, v) => [x + u * w / 2, y - v * h], P = [q(-1, 0), q(-.62, .3), q(-.5, .36), q(-.2, .78), q(0, 1), q(.16, .82), q(.3, .7), q(.55, .34), q(.7, .28), q(1, 0)]; const it = k.S.add(P, { mask: [...P, [x + w / 2, y + 40], [x - w / 2, y + 40]], fill: k.col(c), say: 'Mountain', hint: 'Up to a point and down again, a bit crooked.' }); if (snow) k.cap(it, [q(-.42, .52), q(-.2, .62), q(-.1, .5), q(.06, .64), q(.18, .5), q(.44, .52)], [q(.44, 1.2), q(-.44, 1.2)]); },
  cone(k, x = 250, y = 240, w = 260, h = 150, c = 2, snow = 1) { const q = (u, v) => [x + u * w / 2, y - v * h], P = [...spline([q(-1, 0), q(-.5, .36), q(-.14, 1)]), ...spline([q(.14, 1), q(.5, .36), q(1, 0)])], it = k.S.add(P, { mask: [...P, [x + w / 2, y + 40], [x - w / 2, y + 40]], fill: k.col(c), say: 'Smooth mountain', hint: 'Curve up, small flat top, curve down.' }); if (snow) k.cap(it, [q(-.42, .58), q(-.2, .7), q(-.1, .56), q(.06, .7), q(.18, .56), q(.42, .6)], [q(.44, 1.2), q(-.44, 1.2)]); },
  volcano(k, x = 250, y = 240, w = 230, h = 130, c = 'd', smoke = 1) { const q = (u, v) => [x + u * w / 2, y - v * h]; const it = k.shape([...spline([q(-1, 0), q(-.45, .4), q(-.18, 1)]), q(-.06, .93), q(.06, .96), ...spline([q(.18, 1), q(.45, .4), q(1, 0)])], c, 'Volcano', 'A mountain with the top bitten off.', 1); k.S.add(spline([q(-.1, .95), q(-.12, .6), q(-.02, .4), q(.04, .66), q(.1, .96)]), { on: it, solid: true, fill: '#f0713c', say: 'Lava running down', hint: 'A long drip from the top.' }); if (smoke) k.shape(loop([[x - 10, y - h], [x - 26, y - h - 26], [x - 8, y - h - 46], [x + 4, y - h - 66], [x + 34, y - h - 66], [x + 44, y - h - 40], [x + 22, y - h - 22], [x + 10, y - h]]), 'r', 'Puff of smoke', 'A lumpy cloud coming out of the top.'); },
  hill(k, x = 250, y = 260, w = 200, h = 60, c = 1) { k.shape(ell(x, y, w / 2, h, 0, -90, 180), c, 'Round hill', 'Half an oval.', 1); },
  island(k, x = 300, y = 230, w = 120, h = 24, c = 's') { k.shape(spline([[x - w / 2, y], [x - w * .3, y - h * .7], [x, y - h], [x + w * .32, y - h * .6], [x + w / 2, y]]), c, 'Island', 'A low bump on the water.', 1); },
  butte(k, x = 250, y = 260, w = 90, h = 110, c = 'o') { const it = k.shape([[x - w * .62, y], [x - w * .5, y - h * .4], [x - w * .42, y - h * .45], [x - w * .38, y - h], [x + w * .36, y - h * .97], [x + w * .4, y - h * .45], [x + w * .5, y - h * .38], [x + w * .64, y]], c, 'Rock tower', 'Steep sides and a flat top.', 1); k.S.ln([[x - w, y - h * .72], [x + w, y - h * .68]], { on: it, say: 'Layer in the rock', hint: 'One line across.' }); },
  arch(k, x = 250, y = 290, w = 180, h = 120, c = 'o') { const o = spline([[x - w / 2, y], [x - w * .48, y - h * .6], [x - w * .2, y - h], [x + w * .22, y - h * .96], [x + w * .48, y - h * .55], [x + w / 2, y]]), i = spline([[x - w * .26, y], [x - w * .24, y - h * .42], [x, y - h * .68], [x + w * .24, y - h * .4], [x + w * .27, y]]); const it0 = k.S.add(o, { mask: [...o, ...i.slice().reverse()], fill: k.col(c), say: 'Outside of the arch', hint: 'A big bumpy rainbow shape.' }); k.S.ln(i, { z: it0.z + 1, say: 'Inside of the arch', hint: 'A smaller curve that you can see through.' }); },
  rock(k, x = 100, y = 340, w = 60, h = 34, c = 'r') { k.shape([[x - w / 2, y], [x - w * .42, y - h * .6], [x - w * .1, y - h], [x + w * .26, y - h * .8], [x + w / 2, y - h * .2], [x + w * .46, y]], c, 'Rock', 'A lumpy shape, no neat corners.', 1); },
  berg(k, x = 250, y = 250, w = 120, h = 90) { const it = k.shape([[x - w / 2, y], [x - w * .36, y - h * .6], [x - w * .16, y - h * .52], [x, y - h], [x + w * .2, y - h * .62], [x + w * .34, y - h * .7], [x + w / 2, y]], 'n', 'Iceberg', 'Straight, sharp edges.', 1); k.S.ln([[x, y - h], [x - w * .04, y - h * .5], [x + w * .08, y]], { on: it, say: 'Edge down the ice', hint: 'This makes it look solid.' }); },
  pine(k, x = 100, y = 320, h = 90, c = 'f') { const w = h * .3, R = [[0, 1], [.5, .66], [.26, .68], [.8, .4], [.4, .42], [1, .14]].map(([a, b]) => [a * w, y - h * b]), P = [...R.map(([a, b]) => [x + a, b]), ...R.slice().reverse().map(([a, b]) => [x - a, b])]; k.shape([...P, P[0]], c, 'Pine tree', 'Three triangles stacked up, in one line.'); k.trunk(x, y - h * .14, y, h * .045); },
  fir(k, x = 100, y = 300, h = 60, c = 'f') { k.shape([[x - h * .19, y], [x, y - h], [x + h * .19, y]], c, 'Small pine tree', 'Just a tall thin triangle.', 1); },
  tree(k, x = 100, y = 320, h = 80, c = 't') { k.shape(scallop(x, y - h * .66, h * .3, 7, h * .06, { rot: 12 }), c, 'Leafy top of the tree', 'A bumpy cloud shape.'); k.trunk(x, y - h * .34, y, h * .05); },
  oak(k, x = 100, y = 320, h = 90, c = 't') { k.shape(scallop(x, y - h * .66, h * .32, 9, h * .06).map(([a, b]) => [x + (a - x) * 1.5, b]), c, 'Wide leafy top', 'A big bumpy oval.'); k.trunk(x, y - h * .36, y, h * .08); },
  poplar(k, x = 100, y = 320, h = 90, c = 'f') { k.shape(petal(x, y - h * .1, 0, h * .9, h * .24, { a: .5, b: .6 }), c, 'Tall thin tree', 'A long leaf shape, pointing up.'); k.trunk(x, y - h * .1, y, h * .03); },
  acacia(k, x = 100, y = 320, h = 80, c = 't') { k.shape(ell(x, y - h * .84, h * .62, h * .17), c, 'Flat top of the tree', 'A wide oval, like an umbrella.'); k.S.ln([[x - h * .3, y - h * .69], [x, y - h * .34], [x + h * .28, y - h * .69]], { w: 1.4, say: 'Two branches', hint: 'A wide letter V.' }); k.trunk(x, y - h * .36, y, h * .03); },
  willow(k, x = 100, y = 320, h = 90, c = 'm') { const n = 9, B = range(n + 1).flatMap(i => [[x + h * (.5 - i / n), y - h * (.12 + .16 * hash(i, 2))], ...(i < n ? [[x + h * (.5 - (i + .5) / n), y - h * .4]] : [])]); const P = [...ell(x, y - h * .5, h * .5, h * .48, 0, -90, 180), ...B]; k.shape([...P, P[0]], c, 'Drooping willow', 'A dome on top, long fringe underneath.'); k.trunk(x, y - h * .34, y, h * .05); },
  palm(k, x = 100, y = 320, h = 100, lean = 16, c = 't') { const X = x + lean, Y = y - h, P = [-100, -58, -8, 44, 92].flatMap(a => { const t = polar(X, Y, a, h * .42), m = polar(X, Y, a, h * .24), d = h * .13; return [[X, Y], [m[0], m[1] - d * .8], [t[0], t[1] + d], [m[0], m[1] + d * .3]]; }); k.shape([...P, [X, Y]], c, 'Palm leaves', 'Loops from one middle point, all drooping.'); const w = h * .035; k.shape([...spline([[X - w, Y], [x + lean * .3 - w, y - h * .5], [x - w * 1.6, y]]), ...spline([[x + w * 1.6, y], [x + lean * .3 + w, y - h * .5], [X + w, Y]])], 'd', 'Leaning trunk', 'Two lines, a little wider at the bottom.', 1); },
  cactus(k, x = 100, y = 320, h = 90, c = 'f') { const q = L => L.map(([a, b]) => [x + a * h, y - b * h]); k.shape([...q([[-.09, 0], [-.09, .34], [-.26, .36], [-.32, .44], [-.32, .66], [-.27, .7], [-.21, .66], [-.21, .48], [-.09, .47], [-.09, .92], [-.05, .99], [.05, .99], [.09, .92], [.09, .6], [.2, .61], [.2, .8], [.25, .84], [.31, .8], [.31, .56], [.24, .48], [.09, .47], [.09, 0]])], c, 'Cactus', 'One line up, round both arms and down.', 1); },
  bare(k, x = 100, y = 320, h = 90) { [[[0, 0], [.02, .4], [-.03, 1]], [[.01, .42], [.2, .62], [.24, .9]], [[0, .56], [-.18, .72], [-.22, .94]], [[.14, .57], [.3, .6], [.38, .74]]].forEach((L, i) => k.S.ln(spline(L.map(([a, b]) => [x + a * h, y - b * h])), { w: i ? 1.2 : 2.2, say: i ? 'Bare branch' : 'Trunk', hint: i ? 'Curving up and out.' : 'One thick line, not quite straight.' })); },
  bush(k, x = 100, y = 330, w = 50, c = 't') { k.shape(range(37).map(i => { const a = -90 + i * 5, r = 1 + .13 * Math.abs(Math.sin(i / 36 * Math.PI * 5)); return [x + Math.sin(a * DEG) * w / 2 * r, y - Math.cos(a * DEG) * w * .42 * r]; }), c, 'Bush', 'Five bumps in a row.', 1); },
  grass(k, x = 80, y = 380, h = 34) { k.S.ln([[-.5, 0], [-.6, .7], [-.2, .1], [-.14, 1], [.1, .1], [.34, .9], [.4, .1], [.8, .6], [.6, 0]].map(([a, b]) => [x + a * h, y - b * h]), { say: 'Tuft of grass', hint: 'A quick zigzag.' }); },
  reed(k, x = 60, y = 390, h = 100, n = 2) { range(n).forEach(i => { const X = x + i * h * .16, H = h * (1 - i * .18), l = i % 2 ? 6 : -5; k.shape(ell(X + l, y - H, h * .045, h * .14), 'd', 'Reed head', 'A small sausage shape.'); k.S.ln(spline([[X, y], [X + l * .3, y - H * .5], [X + l, y - H * .86]]), { say: 'Reed stem', hint: 'One long line.' }); }); },
  flower(k, x = 80, y = 390, h = 50, c = 'p') { k.shape(scallop(x, y - h, h * .17, 5, h * .1), c, 'Flower', 'Five little bumps in a ring.'); k.S.ln(spline([[x, y - h * .74], [x + 3, y - h * .4], [x - 2, y]]), { say: 'Stem', hint: 'A quick line down.' }); },
  tulip(k, x = 80, y = 390, h = 50, c = 'e') { const w = h * .2; k.shape([[x - w, y - h * 1.1], [x - w * .5, y - h * .95], [x, y - h * 1.15], [x + w * .5, y - h * .95], [x + w, y - h * 1.1], ...ell(x, y - h * .9, w, h * .22, 0, 90, 180)], c, 'Tulip', 'A cup with a zigzag top.'); k.S.ln([[x, y - h * .68], [x, y]], { say: 'Stem', hint: 'A quick line down.' }); },
  sunflower(k, x = 80, y = 390, h = 90) { k.shape(ell(x, y - h, h * .13), 'd', 'Middle of the sunflower', 'A circle.'); k.shape(fringe(x, y - h, h * .16, h * .29, 13, { flat: .1, j: 0 }), 'y', 'Petals', 'Zigzag all the way round.'); k.S.ln(spline([[x, y - h * .72], [x + 4, y - h * .4], [x, y]]), { w: 1.4, say: 'Tall stem', hint: 'One long line.' }); k.shape(petal(x + 2, y - h * .3, 62, h * .3, h * .17), 'g', 'Leaf', 'One loop.'); },
  mush(k, x = 80, y = 380, s = 40, c = 'e') { k.shape([...ell(x, y - s * .55, s * .6, s * .5, 0, -90, 180), ...ell(x, y - s * .55, s * .6, s * .1, 0, 90, 180)], c, 'Mushroom cap', 'Half a circle.'); k.shape([[x - s * .16, y - s * .5], [x - s * .22, y], [x + s * .22, y], [x + s * .16, y - s * .5]], 'c', 'Mushroom stalk', 'Down, across and up.', 1); },
  pad(k, x = 100, y = 340, w = 60, c = 'g') { k.shape([[x, y], ...ell(x, y, w / 2, w * .16, 0, 60, 330), [x, y]], c, 'Lily pad', 'An oval with a slice cut out.'); },
  house(k, x = 250, y = 300, s = 60, c = 'c', r = 'e') { k.shape([[x - s * .62, y - s * .5], [x - s * .36, y - s], [x + s * .36, y - s], [x + s * .62, y - s * .5], [x - s * .62, y - s * .5]], r, 'Roof', 'A wide shape, narrower at the top.'); k.shape([[x - s * .1, y], [x - s * .1, y - s * .28], [x + s * .1, y - s * .28], [x + s * .1, y]], 'd', 'Door', 'Up, across and down.', 1); k.shape([[x - s * .5, y - s * .5], [x - s * .5, y], [x + s * .5, y], [x + s * .5, y - s * .5]], c, 'Walls', 'Down, along and up.', 1); },
  hut(k, x = 250, y = 300, s = 60, c = 'y') { k.shape([[x - s * .62, y - s * .42], ...spline([[x - s * .62, y - s * .42], [x - s * .3, y - s * .8], [x, y - s * 1.05], [x + s * .3, y - s * .8], [x + s * .62, y - s * .42]], 6), ...ell(x, y - s * .42, s * .62, s * .08, 0, 90, 180)], c, 'Straw roof', 'A pointed hat.'); k.shape(ell(x, y, s * .13, s * .3, 0, -90, 180), 'k', 'Doorway', 'A little arch.', 1); k.shape([[x - s * .46, y - s * .4], [x - s * .46, y], [x + s * .46, y], [x + s * .46, y - s * .4]], 'c', 'Round wall', 'Down, along and up.', 1); },
  cabin(k, x = 250, y = 300, s = 60) { k.shape([[x - s * .74, y - s * .42], [x, y - s], [x + s * .74, y - s * .42], [x - s * .74, y - s * .42]], 'k', 'Pointed roof', 'A wide triangle.'); k.shape([[x - s * .11, y], [x - s * .11, y - s * .3], [x + s * .11, y - s * .3], [x + s * .11, y]], 'c', 'Door', 'Up, across and down.', 1); k.shape([[x - s * .56, y - s * .42], [x - s * .56, y], [x + s * .56, y], [x + s * .56, y - s * .42]], 'd', 'Log walls', 'Down, along and up.', 1); k.shape([[x + s * .26, y - s * .6], [x + s * .26, y - s * 1.06], [x + s * .42, y - s * 1.06], [x + s * .42, y - s * .5]], 'r', 'Chimney', 'A small box behind the roof.', 1); },
  barn(k, x = 250, y = 300, s = 80, c = 'e') { k.shape([[x - s * .17, y], [x - s * .17, y - s * .4], [x + s * .17, y - s * .4], [x + s * .17, y]], 'c', 'Barn door', 'A tall box.', 1); k.shape([[x - s * .5, y], [x - s * .5, y - s * .5], [x - s * .32, y - s * .82], [x, y - s], [x + s * .32, y - s * .82], [x + s * .5, y - s * .5], [x + s * .5, y]], c, 'Barn', 'Up the side, over a bent roof and down.', 1); },
  silo(k, x = 320, y = 300, h = 100, c = 'r') { k.shape(ell(x, y - h * .8, h * .14, h * .2, 0, -90, 180).concat([[x - h * .14, y - h * .8]]), 'n', 'Silo roof', 'A small dome.'); k.shape([[x - h * .14, y - h * .8], [x - h * .14, y], [x + h * .14, y], [x + h * .14, y - h * .8]], c, 'Silo', 'Two tall sides.', 1); },
  church(k, x = 250, y = 300, s = 80) { k.S.ln([[x - s * .3, y - s * 1.36], [x - s * .3, y - s * 1.56]], { say: 'Cross on top', hint: 'One small line.' }); k.shape([[x - s * .48, y - s * .8], [x - s * .3, y - s * 1.36], [x - s * .12, y - s * .8], [x - s * .48, y - s * .8]], 'k', 'Pointed steeple', 'A tall thin triangle.'); k.shape([[x - s * .44, y - s * .8], [x - s * .44, y], [x - s * .16, y], [x - s * .16, y - s * .8]], 'c', 'Tower', 'Down, along and up.', 1); k.shape([[x - s * .3, y - s * .4], [x - s * .1, y - s * .74], [x + s * .5, y - s * .74], [x + s * .66, y - s * .4], [x - s * .3, y - s * .4]], 'e', 'Church roof', 'It starts behind the tower.'); k.shape([[x - s * .2, y - s * .4], [x - s * .2, y], [x + s * .58, y], [x + s * .58, y - s * .4]], 'c', 'Church walls', 'Along the bottom and up.', 1); },
  light(k, x = 250, y = 260, h = 120) { k.shape([[x - h * .1, y - h * .9], [x, y - h], [x + h * .1, y - h * .9], [x - h * .1, y - h * .9]], 'k', 'Lighthouse roof', 'A little triangle.'); k.shape([[x - h * .07, y - h * .9], [x - h * .07, y - h * .78], [x + h * .07, y - h * .78], [x + h * .07, y - h * .9]], 'y', 'Lamp room', 'A small box.', 1); const it = k.shape([[x - h * .15, y], [x - h * .1, y - h * .78], [x + h * .1, y - h * .78], [x + h * .15, y]], 'n', 'Lighthouse tower', 'Tall, and wider at the bottom.', 1); [[.56, .4], [.24, .08]].forEach(([a, b]) => { k.S.add([[x - h, y - h * a], [x + h, y - h * a], [x + h, y - h * b], [x - h, y - h * b], [x - h, y - h * a]], { on: it, solid: true, fill: k.col('e'), say: 'Red stripe', hint: 'Two lines across the tower.' }); }); },
  mill(k, x = 250, y = 300, h = 110, c = 'c') { const cy = y - h * .82; [38, 128].forEach((a, i) => { const e = (d, s) => polar(...polar(x, cy, a, d * h * .46), a + 90, s * h * .035); k.shape([e(-1, -1), e(1, -1), e(1, 1), e(-1, 1), e(-1, -1)], 'n', 'Pair of sails', i ? 'Cross it over the first one.' : 'One long thin box.'); }); k.shape([[x - h * .2, y], [x - h * .13, y - h * .8], [x, y - h], [x + h * .13, y - h * .8], [x + h * .2, y]], c, 'Windmill', 'Leaning sides and a pointed cap.', 1); },
  castle(k, x = 250, y = 300, s = 100, c = 'r') { const q = L => L.map(([a, b]) => [x + a * s, y - b * s]); k.shape(ell(x, y, s * .11, s * .26, 0, -90, 180), 'k', 'Castle gate', 'A tall arch.', 1); k.shape(q([[-.62, 0], [-.62, .86], [-.52, .86], [-.52, .76], [-.44, .76], [-.44, .86], [-.32, .86], [-.32, .5], [-.2, .5], [-.2, .6], [-.08, .6], [-.08, .5], [.08, .5], [.08, .6], [.2, .6], [.2, .5], [.32, .5], [.32, .86], [.44, .86], [.44, .76], [.52, .76], [.52, .86], [.62, .86], [.62, 0]]), c, 'Castle', 'Up, along the square teeth and down.', 1); k.shape(q([[-.47, .86], [-.47, 1.16], [-.28, 1.08], [-.47, 1]]), 'e', 'Flag', 'A pole with a triangle on it.', 1); },
  tent(k, x = 250, y = 330, s = 60, c = 'o') { k.shape([[x - s * .16, y], [x, y - s * .74], [x + s * .16, y]], 'k', 'Tent opening', 'A thin triangle.', 1); k.shape([[x - s * .66, y], [x, y - s * .8], [x + s * .66, y], [x - s * .66, y]], c, 'Tent', 'A big triangle.'); },
  igloo(k, x = 250, y = 320, s = 80) { k.shape(ell(x + s * .4, y, s * .16, s * .24, 0, -90, 180), 'k', 'Dark doorway', 'A small arch.', 1); k.shape(ell(x + s * .36, y, s * .24, s * .34, 0, -90, 180), 'n', 'Entrance', 'A bigger arch round it.', 1); const it = k.shape(ell(x, y, s * .55, s * .6, 0, -90, 180), 'n', 'Igloo', 'Half a circle.', 1); [.2, .4].forEach(v => k.S.ln(ell(x, y - s * v, s * .6, s * .06, 0, 90, 180), { on: it, say: 'Row of ice bricks', hint: 'A curve that hugs the dome.' })); },
  pyramid(k, x = 250, y = 260, w = 180, c = 's') { const h = w * .6, it = k.shape([[x - w / 2, y], [x, y - h], [x + w / 2, y]], c, 'Pyramid', 'A wide triangle.', 1); k.S.add([[x, y - h], [x + w * .2, y]], { on: it, solid: true, mask: [[x, y - h - 9], [x + w * .2, y], [x + w, y]], fill: dim(k.col(c), .16), say: 'Edge between two sides', hint: 'One line from the top. The far side is in shade.' }); },
  temple(k, x = 250, y = 290, w = 140, n = 4) { const h = w * .42; k.shape([[x - w * .54, y - h], [x, y - h * 1.5], [x + w * .54, y - h], [x - w * .54, y - h]], 'c', 'Temple roof', 'A low wide triangle.'); range(n).forEach(i => { const X = x - w * .42 + w * .84 * i / (n - 1); k.shape([[X - w * .04, y - h], [X - w * .04, y], [X + w * .04, y], [X + w * .04, y - h]], 'c', 'Column', 'Two straight lines.', 1); }); k.shape([[x - w * .56, y], [x + w * .56, y], [x + w * .6, y + h * .16], [x - w * .6, y + h * .16], [x - w * .56, y]], 'c', 'Stone step', 'A long thin box.'); },
  pagoda(k, x = 250, y = 300, s = 100) { [[.7, .26, .2], [.4, .34, .26], [.1, .42, .32]].forEach(([v, r, b], i) => { k.shape([...spline([[x - s * r, y - s * (v + .2)], [x - s * r * .5, y - s * (v + .26)], [x, y - s * (v + (i ? .32 : .46))]], 6), ...spline([[x, y - s * (v + (i ? .32 : .46))], [x + s * r * .5, y - s * (v + .26)], [x + s * r, y - s * (v + .2)]], 6), [x - s * r, y - s * (v + .2)]], 'e', 'Curved roof', 'The corners flick up.'); k.shape([[x - s * b * .7, y - s * (v + .2)], [x - s * b * .7, y - s * (v - .1)], [x + s * b * .7, y - s * (v - .1)], [x + s * b * .7, y - s * (v + .2)]], 'c', 'Wall', 'Each floor is wider than the one above.', 1); }); },
  torii(k, x = 250, y = 300, s = 100) { k.shape([...spline([[x - s * .62, y - s], [x, y - s * .93], [x + s * .62, y - s]], 6), ...spline([[x + s * .58, y - s * .87], [x, y - s * .81], [x - s * .58, y - s * .87]], 6), [x - s * .62, y - s]], 'e', 'Top beam', 'Its ends curve up.'); k.shape([[x - s * .5, y - s * .68], [x + s * .5, y - s * .68], [x + s * .5, y - s * .58], [x - s * .5, y - s * .58], [x - s * .5, y - s * .68]], 'e', 'Lower beam', 'A straight bar.'); [-1, 1].forEach(d => k.shape([[x + d * s * .34 - s * .05, y - s * .84], [x + d * s * .37 - s * .05, y], [x + d * s * .37 + s * .05, y], [x + d * s * .34 + s * .05, y - s * .84]], 'e', 'Post', 'Two lines down.', 1)); },
  bridge(k, x = 250, y = 300, w = 200, h = 60, c = 'r') { const t = spline([[x - w / 2, y - h * .7], [x, y - h], [x + w / 2, y - h * .7]]), a = ell(x, y, w * .27, h * .72, 0, -90, 180); const it0 = k.S.add([[x - w / 2, y], ...t, [x + w / 2, y]], { mask: [[x - w / 2, y], ...t, [x + w / 2, y], ...a.slice().reverse()], fill: k.col(c), say: 'Top of the bridge', hint: 'Up, over in a low curve and down.' }); k.S.ln(a, { z: it0.z + 1, say: 'Arch underneath', hint: 'Half a circle that you can see through.' }); },
  pier(k, x = 120, y = 300, w = 200, n = 3) { k.shape([[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + 9], [x - w / 2, y + 9], [x - w / 2, y]], 'd', 'Wooden deck', 'A long thin box.'); range(n).forEach(i => { const X = x - w * .4 + w * .8 * i / Math.max(1, n - 1); k.S.ln([[X, y + 9], [X, y + 44]], { w: 1.8, say: 'Post', hint: 'One short line into the water.' }); }); },
  boat(k, x = 250, y = 270, s = 60, c = 'e') { k.shape([[x - s * .5, y - s * .16], [x + s * .56, y - s * .2], [x + s * .34, y + s * .1], [x - s * .36, y + s * .1], [x - s * .5, y - s * .16]], c, 'Boat', 'A shallow bowl.'); k.shape([[x + s * .02, y - s * .28], [x + s * .02, y - s * 1.12], [x + s * .46, y - s * .28], [x + s * .02, y - s * .28]], 'n', 'Sail', 'A tall triangle.'); k.S.ln([[x - s * .03, y - s * .16], [x - s * .03, y - s * 1.2]], { say: 'Mast', hint: 'One line, straight up.' }); },
  canoe(k, x = 250, y = 290, w = 90, c = 'e') { k.shape([...spline([[x - w / 2, y - w * .12], [x, y - w * .01], [x + w / 2, y - w * .12]], 8), ...spline([[x + w * .4, y + w * .1], [x, y + w * .14], [x - w * .4, y + w * .1]], 8), [x - w / 2, y - w * .12]], c, 'Canoe', 'A long banana shape.'); },
  city(k, x = 250, y = 250, w = 300, h = 100, s = 1, c = 3) { const P = [[x - w / 2, y]]; let X = x - w / 2; for (let i = 0; X < x + w / 2 - 12; i++) { const b = Math.min(18 + 22 * hash(i, s), x + w / 2 - X), v = h * (.3 + .7 * hash(i + 30, s)); P.push([X, y - v], ...(hash(i + 60, s) > .7 ? [[X + b / 2, y - v - 14]] : []), [X + b, y - v]); X += b; } P.push([X, y]); k.shape(P, c, 'City skyline', 'Up, along, down, along. One line for the whole city.', 1); },
  fence(k, x = 250, y = 340, w = 260, n = 4) { const m = n * 2, g = w / m, P = range(m).flatMap(i => { const X = x - w / 2 + g * i; return [[X, y], [X, y - 38], [X + g * .28, y - 48], [X + g * .56, y - 38], [X + g * .56, y], [X + g, y]]; }); k.S.ln([[x - w / 2 - 4, y - 26], [x + w / 2 + 4, y - 26]], { say: 'Rail along the fence', hint: 'One long line through all the posts.' }); k.shape(P.slice(0, -1), 'c', 'Picket fence', 'Up, pointed top, down, along. Repeat without lifting your pencil.', 1); },
  sign(k, x = 90, y = 350, s = 60) { k.shape([[x - s * .4, y - s], [x + s * .34, y - s], [x + s * .52, y - s * .8], [x + s * .34, y - s * .6], [x - s * .4, y - s * .6], [x - s * .4, y - s]], 'c', 'Signpost', 'A box with one pointed end.'); k.S.ln([[x, y - s * .6], [x, y]], { w: 2.2, say: 'Post', hint: 'One thick line.' }); },
  lamp(k, x = 90, y = 350, h = 110) { k.shape([[x - h * .07, y - h * .86], [x - h * .1, y - h], [x + h * .1, y - h], [x + h * .07, y - h * .86], [x - h * .07, y - h * .86]], 'y', 'Lantern', 'A little lampshade.'); k.S.ln([[x, y - h * .86], [x, y]], { w: 2, say: 'Lamp post', hint: 'One line down.' }); },
  hay(k, x = 100, y = 340, r = 24) { const it = k.shape(ell(x, y - r, r), 'y', 'Round hay bale', 'A circle.'); k.S.ln(range(40).map(i => polar(x, y - r, i * 20, r * .75 * (1 - i / 42))), { on: it, say: 'Swirl in the hay', hint: 'Wind in towards the middle.' }); },
  snowman(k, x = 250, y = 340, s = 80) { k.shape(ell(x, y - s * .84, s * .16), 'n', 'Snowman’s head', 'A small circle.'); k.shape(ell(x, y - s * .52, s * .22), 'n', 'Middle snowball', 'A bigger one, tucked underneath.'); k.shape(ell(x, y - s * .16, s * .28, s * .24), 'n', 'Bottom snowball', 'The biggest.'); [-1, 1].forEach(d => k.S.ln([[x + d * s * .2, y - s * .56], [x + d * s * .46, y - s * .74]], { say: 'Stick arm', hint: 'One quick line.' })); },
  fire(k, x = 250, y = 350, s = 40) { k.shape(loop([[x, y - s], [x + s * .22, y - s * .6], [x + s * .3, y - s * .24], [x, y - s * .05], [x - s * .3, y - s * .24], [x - s * .14, y - s * .56]]), '!#f7913d', 'Flame', 'A pointed drop with a wobble.'); [-1, 1].forEach(d => k.S.ln([[x - d * s * .5, y - s * .06], [x + d * s * .5, y + s * .1]], { w: 2.4, say: 'Log', hint: 'One thick line, crossing the other.' })); },
  sheep(k, x = 150, y = 340, s = 40) { k.shape(ell(x - s * .52, y - s * .58, s * .15, s * .2, -20), 'k', 'Sheep’s head', 'A small oval.'); k.shape(scallop(x, y - s * .52, s * .28, 8, s * .07).map(([a, b]) => [x + (a - x) * 1.35, b]), 'n', 'Woolly body', 'A bumpy cloud.'); k.S.ln([[x - s * .24, y - s * .24], [x - s * .24, y]], { w: 1.8, say: 'Front leg', hint: 'One short line.' }); k.S.ln([[x + s * .24, y - s * .24], [x + s * .24, y]], { w: 1.8, say: 'Back leg', hint: 'One short line.' }); },
  sun(k, x = 380, y = 90, r = 30, c = 'sun') { k.shape(ell(x, y, r), c, c !== 'sun' ? 'Big circle in the sky' : k.C.tone ? 'Full moon' : 'Sun', 'One circle.'); },
  rays(k, x = 380, y = 90, r = 40, n = 8, from = 0, sweep = 360) { range(n).forEach(i => { const a = from + sweep * i / (sweep === 360 ? n : n - 1); k.S.ln([polar(x, y, a, r), polar(x, y, a, r * 1.5)], { say: 'Ray of light', hint: 'A short line pointing away from the middle.' }); }); },
  moon(k, x = 380, y = 80, r = 28) { const O = range(120).map(i => polar(x, y, i * 3 + 60, r)), cx = x + r * .5, cy = y - r * .2, q = r * .86, far = (p, a, b, d) => Math.hypot(p[0] - a, p[1] - b) > d; const out = O.filter(p => far(p, cx, cy, q)), inn = range(120).map(i => polar(cx, cy, -i * 3 + 60, q)).filter(p => !far(p, x, y, r)); const P = [...out, ...inn]; k.shape([...P, P[0]], 'sun', 'Crescent moon', 'A fat letter C, then a second curve inside it.'); },
  star(k, x = 100, y = 60, r = 8) { k.shape(range(9).map(i => polar(x, y, i * 45, (i % 2 ? .36 : 1) * r * 1.35)), 'sun', 'Star', 'Four thin points.'); },
  cloud(k, x = 120, y = 80, w = 90, c = 'cl') { k.shape(loop([[-.5, .1], [-.44, -.08], [-.28, -.1], [-.18, -.28], [.06, -.3], [.18, -.14], [.36, -.16], [.5, .02], [.4, .12], [0, .13]].map(([a, b]) => [x + a * w, y + b * w])), c, 'Cloud', 'Bumps on top, flat underneath.'); },
  bird(k, x = 180, y = 90, s = 12) { k.S.ln([...spline([[x - s, y - s * .3], [x - s * .5, y - s * .55], [x, y]], 6), ...spline([[x, y], [x + s * .5, y - s * .55], [x + s, y - s * .3]], 6)], { say: 'Bird', hint: 'A soft letter M.' }); },
  rainbow(k, x = 250, y = 260, r = 190) { ['#f07a6a', '#ffe08a', '#8cc6e8'].forEach((c, i) => { const a = ell(x, y, r - i * 16, r - i * 16, 0, -90, 180); k.S.add(a, { mask: [...a, ...ell(x, y, r - i * 16 - 16, r - i * 16 - 16, 0, 90, -180)], fill: c, bg: true, say: ['Top of the rainbow', 'Second line', 'Third line'][i], hint: 'Keep the gap the same all the way round.' }); }); k.S.ln(ell(x, y, r - 48, r - 48, 0, -90, 180), { say: 'Last line of the rainbow', hint: 'The smallest curve.' }); },
  rain(k, x = 200, y = 130, n = 6, w = 160) { range(n).forEach(i => { const X = x + w * (i / Math.max(1, n - 1) - .5), Y = y + 26 * (i % 2); k.S.ln([[X, Y], [X - 9, Y + 26]], { say: 'Rain', hint: 'Short slanting lines, all the same way.' }); }); },
  bolt(k, x = 300, y = 120, h = 90) { k.shape([[.1, 0], [-.22, .5], [0, .48], [-.14, 1], [.26, .38], [.05, .4], [.3, 0], [.1, 0]].map(([a, b]) => [x + a * h, y + b * h]), 'y', 'Lightning', 'Zig, zag and back up.'); },
  flake(k, x = 100, y = 80, r = 5, n = 1) { range(n).forEach(i => k.shape(ell(20 + (x - 20 + i * .7549 * 460) % 460, y + ((i * .5698) % 1) * 140, r), 'n', 'Snowflake', 'A tiny circle.')); },
  aurora(k, y = 90, c = 'm', s = 1) { const f = (o) => spline(range(7).map(i => [-10 + i * 87, y + o + 24 * Math.sin(i * 1.3 + s)])); const a = f(0), b = f(46); const it0 = k.S.add(a, { mask: [...a, ...b.slice().reverse()], fill: k.col(c), say: 'Top of the northern lights', hint: 'A slow ribbon across the sky.' }); k.S.ln(b, { z: it0.z + 1, say: 'Bottom of the northern lights', hint: 'The same wave, a little lower.' }); },
  planet(k, x = 360, y = 90, r = 36, c = 'o') { k.S.ln(ell(x, y, r * 1.7, r * .42, -18, 58, 244), { z: 3, say: 'Ring in front', hint: 'A flat curve across the planet.' }); k.shape(ell(x, y, r), c, 'Planet', 'One circle.'); },
  comet(k, x = 120, y = 90, s = 20) { k.shape(ell(x, y, s * .4), 'sun', 'Comet', 'A small circle.'); [0, 1].forEach(i => k.S.ln(spline([[x + s * .4, y - s * .1 - i * 3 + 5], [x + s * 2, y - s * .8 + i * 9], [x + s * 4, y - s * 1.2 + i * 16]]), { say: 'Comet’s tail', hint: 'A long light curve.' })); },
  balloon(k, x = 250, y = 110, r = 34, c = 'e') { const it = k.shape(spline([[x - r * .24, y + r * 1.24], [x - r * .84, y + r * .5], [x - r, y - r * .1], [x - r * .6, y - r * .82], [x, y - r], [x + r * .6, y - r * .82], [x + r, y - r * .1], [x + r * .84, y + r * .5], [x + r * .24, y + r * 1.24], [x - r * .24, y + r * 1.24]], 8), c, 'Hot-air balloon', 'A big upside-down drop.'); k.S.add(ell(x, y, r * .42, r * 1.34), { on: it, solid: true, fill: k.col('y'), say: 'Stripe', hint: 'A thin oval down the middle.' }); k.shape([[x - r * .2, y + r * 1.5], [x + r * .2, y + r * 1.5], [x + r * .15, y + r * 1.8], [x - r * .15, y + r * 1.8], [x - r * .2, y + r * 1.5]], 'd', 'Basket', 'A tiny box hanging below.'); },
  kite(k, x = 250, y = 90, s = 34, c = 'e') { k.shape([[x, y - s], [x + s * .6, y - s * .1], [x, y + s * .8], [x - s * .6, y - s * .1], [x, y - s]], c, 'Kite', 'A diamond.'); k.S.ln(spline([[x, y + s * .8], [x - s * .5, y + s * 1.6], [x - s * .1, y + s * 2.4], [x - s * .9, y + s * 3.4]]), { say: 'Kite string', hint: 'One long wiggle.' }); },
  ripple(k, x = 250, y = 300, w = 60) { k.S.ln(range(17).map(i => [x + w * (i / 16 - .5), y + 2.6 * Math.sin(i * 1.1)]), { say: 'Ripple', hint: 'A short wavy line.' }); },
  wave(k, x = 200, y = 320, s = 80, c = 'w') { k.shape(spline([[x - s * 1.3, y], [x - s * .7, y - s * .5], [x, y - s], [x + s * .5, y - s * .86], [x + s * .62, y - s * .5], [x + s * .4, y - s * .36], [x + s * .34, y - s * .58], [x + s * .06, y - s * .5], [x + s * .1, y - s * .16], [x + s * .5, y]], 10), c, 'Curling wave', 'Climb up, curl over the top and tuck in.', 1); },
  fall(k, x = 250, y = 150, w = 50, h = 130) { k.shape(range(25).map(i => { const a = -90 + i * 7.5; return [x + Math.sin(a * DEG) * w * .95 * (1 + .1 * Math.abs(Math.sin(i * .785))), y + h + 8 - Math.cos(a * DEG) * w * .32]; }), 'n', 'Splash at the bottom', 'A row of bumps.', 1); const l = spline([[x - w * .4, y], [x - w * .5, y + h * .2], [x - w * .5, y + h]]), r = spline([[x + w * .4, y], [x + w * .5, y + h * .2], [x + w * .5, y + h]]); const it0 = k.S.add(l, { mask: [...l, ...r.slice().reverse()], fill: k.C.tone ? k.col('w') : '#c4e6f2', say: 'One side of the waterfall', hint: 'Over the edge, then straight down.' }); k.S.ln(r, { z: it0.z + 1, say: 'Other side of the waterfall', hint: 'The same line again.' }); k.S.ln([[x, y + h * .16], [x - 2, y + h * .7]], { say: 'Falling water', hint: 'One light line down the middle.' }); },
  geyser(k, x = 250, y = 290, h = 150) { k.shape(loop([[x - 5, y], [x - 9, y - h * .55], [x - h * .24, y - h * .72], [x - h * .2, y - h * .94], [x, y - h], [x + h * .2, y - h * .92], [x + h * .24, y - h * .7], [x + 9, y - h * .55], [x + 5, y]]), 'n', 'Geyser', 'Thin at the bottom, puffy at the top.'); },
  steam(k, x = 250, y = 250, h = 60) { k.S.ln(range(20).map(i => [x + 7 * Math.sin(i * .6), y - h * i / 19]), { say: 'Steam', hint: 'One lazy wiggle.' }); },
  leaf(k, x = 100, y = 200, s = 20, a = 40, c = 'o') { k.shape(petal(x, y, a, s, s * .5, { a: .6, b: .7 }), c, 'Falling leaf', 'A small pointed loop.'); },
  twister(k, x = 330, y = 320, h = 200) { [.95, .72, .5, .28, .08].forEach((v, i) => k.shape(ell(x + 9 * Math.sin(i * 2), y - h * v, h * (.06 + v * .26), h * .14), i % 2 ? 'r' : 'cl', i ? 'Next ring of the tornado' : 'Top of the tornado', 'A flat oval. Each one is smaller than the last.')); },
  beam(k, x, y, x2, y2, w = 60) { const a = [[x, y - 3], [x2, y2 - w / 2]], b = [[x, y + 3], [x2, y2 + w / 2]]; k.S.add(a, { mask: [...a, b[1], b[0]], fill: '#f0dc94', bg: true, say: 'Top of the light beam', hint: 'A straight line out from the lamp.' }); k.S.ln(b, { say: 'Bottom of the light beam', hint: 'It spreads apart from the first line.' }); },
  crater(k, x = 200, y = 330, w = 70, c = 1) { k.shape(ell(x, y, w / 2, w * .15), c, 'Crater', 'A flat oval.'); },
  rocket(k, x = 250, y = 300, h = 90) { k.shape(ell(x, y - h * .62, h * .08), 'w', 'Window', 'A small circle.'); k.shape(petal(x, y - h * .1, 0, h * .9, h * .34, { a: .3, b: .7 }), 'n', 'Rocket', 'A fat leaf shape, pointing up.'); [-1, 1].forEach(d => k.shape([[x + d * h * .1, y - h * .34], [x + d * h * .3, y], [x + d * h * .06, y - h * .1]], 'e', 'Fin', 'A small triangle.', 1)); },
  crystal(k, x = 100, y = 330, h = 70, c = 'l') { const w = h * .2, it = k.shape([[x - w, y], [x - w, y - h * .72], [x, y - h], [x + w, y - h * .72], [x + w, y]], c, 'Crystal', 'A tall box with a pointed top.', 1); k.S.ln([[x, y - h], [x - w * .2, y - h * .66], [x - w * .2, y]], { on: it, say: 'Edge of the crystal', hint: 'One line down from the point.' }); } };
for (const n in LAND) { const [a0, f, say, hint] = LAND[n]; PART[n] = (k, y = 300, c = 0, a = a0, s = 1) => k.ground(range(65).map(i => [-8 + i * 516 / 64, y - a * f(Math.max(0, Math.min(1, i / 64)), s)]), k.col(c), say, hint); }

const kit = (S, C) => {
  const k = { S, C, col(c) { if (typeof c === 'number') return C.g[c]; if (c === 't') return C.t; if (c[0] === '!') return c.slice(1); if (c === 'w') return C.w; if (c === 'sun') return C.sun; if (c === 'cl') return C.cl; const v = TINT[c] || c; return C.tone && c !== 'y' ? mix(v, C.tone, .42) : v; },
    ground(P, fill, say, hint) { S.add(P, { mask: [...P, [520, 460], [-20, 460]], fill, say, hint }); },
    shape(P, c, say, hint, open) { return S.add(P, { mask: open ? [...P, P[0]] : P, fill: k.col(c), say, hint }); },
    trunk(x, y0, y1, w) { k.shape([[x - w, y0 - 3], [x - w * 1.2, y1], [x + w * 1.2, y1], [x + w, y0 - 3]], 'd', 'Tree trunk', 'Down, a tiny bit across, and back up.', 1); },
    cap(on, L, top) { S.add(L, { on, solid: true, mask: [...L, ...top], fill: C.tone ? '#c9d4ec' : '#ffffff', say: 'Edge of the snow', hint: 'A zigzag across the top.' }); } };
  return k; };
const sceneTips = {};
/* L: one scene per line, 'Name; palette; part, part, part' */
globalThis.scenes = (group, tips, L) => L.trim().split('\n').forEach((line, i) => {
  const [name, pal, parts] = line.split(';').map(s => s.trim());
  SCENES.push({ id: 'scene-' + slug(name), name, latin: '', group, tip: tips[i % tips.length], draw(S) {
    const C = PAL[pal], k = kit(S, C); if (!C) throw Error('palette ' + pal); S.full = C.sky;
    parts.split(',').forEach(p => { const [f, ...a] = p.trim().split(/\s+/); if (!PART[f]) throw Error('part ' + f); PART[f](k, ...a.map(v => isNaN(v) ? v : +v)); }); } });
});
}

/* The first 250 landscapes */
scenes('Mountains', ['Draw the nearest things first. The mountains wait behind them.', 'Peaks look better a little crooked.', 'Leave the snow white and shade the rock.', 'Far mountains are paler than near ones.', 'Big shapes first, then stop before you add too much.'], `
Snowy peak; day; cloud 100 90 100, roll 320 0, mount 250 325 340 230 2 1, sun 420 70 24
Twin peaks; day; roll 310 0, mount 170 315 230 190 2 1, mount 340 315 260 150 3 1, cloud 420 80 80
Three sisters; dawn; roll 320 0 10, mount 100 325 190 150 2 1, mount 250 325 210 210 2 1, mount 400 325 190 140 2 1
Mountain behind the pines; day; pine 60 370 120, pine 120 385 90, pine 440 375 130, roll 330 0, mount 260 335 360 220 2 1
Great blue peak; dawn; flat 330 0, cone 250 335 440 210 b 1, cloud 110 190 100, cloud 400 230 90, sun 400 80 26
Peak in the clouds; day; roll 340 0, cloud 160 190 170, cloud 350 210 180, mount 250 345 320 270 2 1
Sunrise over the range; dawn; roll 330 0, jag 270 2 90 1, sun 250 175 44, rays 250 175 54 5 -70 140
Sunset ridge; dusk; bird 110 80 14, bird 150 100 12, left 330 0 70, jag 270 1 80 2, jag 220 3 80 3, sun 370 120 34
Mountain valley; day; dip 360 0 120, dip 300 1 150, mount 250 300 220 170 2 1, sun 80 60 22
River from the mountains; day; river 250 270 180 130, roll 270 0 8, mount 160 275 240 170 2 1, mount 360 275 260 130 3 1
Mountain lake; day; pine 50 390 110, lake 270 340 170 30, roll 300 0 10, mount 260 305 380 210 2 1
Climber’s tent; day; tent 120 350 80, right 350 0 60, mount 280 345 340 230 2 1, sun 70 70 24
Cabin under the peak; day; cabin 150 345 80, pine 50 350 110, roll 330 0 12, mount 320 335 300 220 2 1
Birds over the ridge; day; bird 120 90 14, bird 160 70 12, bird 200 95 13, left 340 0 100, mount 330 345 280 200 2 1
Volcano erupting; dusk; roll 340 0, volcano 250 345 320 180 d 1, cloud 90 90 90, bolt 400 60 70
Sleeping volcano; day; palm 70 380 120 20, sea 320, cone 280 325 360 170 g 0, cloud 280 145 120
Volcano island; day; ripple 100 340 70, ripple 380 360 80, sea 280, volcano 270 285 260 140 d 1, sun 60 60 24
Lava mountain at night; night; jag 340 0 40 4, volcano 260 330 300 190 d 1, star 80 60 9, star 150 110 7, star 430 80 8
Red mountains; mars; sun 180 60 14 cl, rock 400 385 120 50 o, roll 330 0, jag 280 1 90 5, jag 230 3 90 2, sun 90 80 26
Blue ridges; dawn; left 350 0 60 2, hump 300 1 70 1, right 260 2 70 1, left 210 3 60 3, sun 400 80 26
Mist in the hills; dawn; cloud 130 300 200, cloud 370 270 220, jag 340 1 60 1, jag 270 2 90 3, jag 200 3 70 5
Bird over the peaks; day; sun 400 60 24, bird 250 80 34, dip 380 0 70, jag 320 1 80 4, jag 250 3 100 2
Mountain path; day; path 330 210 160 80, left 330 0 50, right 280 1 100, mount 170 290 260 190 2 1
Hut on the pass; day; hut 250 300 60, hump 340 0 60 1, jag 290 2 130 2, bird 90 80 13, bird 130 100 11
Pine slope; day; pine 60 330 100, pine 140 345 90, pine 220 360 80, left 350 0 80, mount 360 360 260 220 2 1
Waterfall mountain; day; pine 70 390 120, fall 250 200 60 130, roll 360 0 10, cliffl 330 1 140 2, cliffr 320 1 140 2, mount 260 330 240 230 2 1
Broken peak; storm; roll 340 0, jag 330 1 120 7, bolt 350 40 100, cloud 330 60 180, cloud 120 80 150
Moon over the mountains; night; pines 360 f 50 14, jag 320 1 130 3, moon 380 80 34, star 80 60 9, star 180 100 7
Mountain reflected; dawn; ripple 180 350 90, ripple 320 370 100, ripple 260 325 60, lake 250 345 300 55, mount 250 290 320 200 2 1
Balloon over the range; day; balloon 130 90 40, roll 340 0, jag 290 2 110 6, balloon 340 70 24 o
Mountain meadow; spring; flower 60 385 50, flower 110 392 40 y, flower 410 388 50 l, roll 330 0, mount 250 335 340 210 2 1
Autumn mountain; autumn; tree 70 370 100, tree 420 380 120 e, wood 330 o 34 10, mount 250 330 340 210 3 1
Stone bridge pass; day; bridge 250 330 220 90, dip 350 0 90, jag 270 2 110 1, sun 70 70 24
Snowy pass at dusk; dusk; pine 440 380 130 k, left 350 n 80, jag 300 2 130 4, sun 250 130 30
Road to the mountains; day; road 250 280 250 260, flat 280 0, mount 170 285 220 150 2 1, mount 330 285 240 180 2 1
Rocky foreground; day; rock 80 385 130 70, rock 400 390 150 60, roll 330 0, mount 260 335 380 240 2 1
Needle rocks; dawn; roll 340 0, butte 130 345 70 200 r, butte 230 345 60 250 r, butte 350 345 80 170 r, sun 430 70 24
Table mountain; day; cactus 430 380 110, roll 340 0, mesa 320 2 130 5, cloud 250 160 160, sun 60 60 22
Valley castle; dawn; castle 330 250 90, right 340 0 100, jag 290 2 120 3, bird 100 90 12, bird 140 75 12
Monastery on the rock; dawn; pagoda 250 210 90, cliffl 390 0 40, butte 250 330 170 125 r, jag 320 3 110 2
Village at the foot; day; house 90 350 50, house 160 360 54 n b, house 390 350 50, roll 340 0, mount 260 340 360 230 2 1
Sheep on the mountain; day; sheep 110 345 54, sheep 210 370 60, left 350 0 60, mount 340 355 300 230 2 1
Lone tree and peak; dawn; tree 110 345 130, left 350 0 50, mount 340 350 280 180 2 1, sun 230 90 26
Shooting star peak; night; comet 90 70 26, pines 350 f 40 16, mount 270 350 380 230 2 1
Northern lights range; night; pines 370 f 44 15, jag 330 1 120 5, aurora 90 m 1, star 420 40 8
Campfire below the cliffs; night; fire 220 360 50, tent 340 360 80, roll 360 0 8, cliffr 330 1 180 1, star 90 70 9, star 180 50 7
Foothills in spring; spring; wood 370 p 34 10, hump 330 1 60 1, right 290 2 80 1, mount 200 290 300 180 3 1
Canyon peaks; desert; cactus 80 380 100, dip 360 0 90, jag 300 2 110 6, sun 400 80 30
Mountain rainbow; day; roll 340 0, mount 330 345 280 190 2 1, rainbow 170 345 180
Highest peak; day; tent 90 370 50, tent 150 380 50 e, left 370 n 40, mount 270 375 460 310 2 1, cloud 110 130 100`);

scenes('Hills and farms', ['Soft curves make soft hills.', 'Overlap the hills like blankets.', 'Rows get closer together as they go away from you.', 'One small house makes the hills look huge.', 'Keep the far hills plain.'], `
Rolling green hills; day; cloud 120 90 110, roll 330 0 20 1, roll 280 1 24 3, roll 230 2 20 5, sun 400 80 28
House on the hill; day; house 250 262 60, hump 330 0 70 1, right 290 1 50 2, sun 80 70 26
Lone tree on a hill; day; tree 260 265 120, hump 330 0 70 1, cloud 100 90 100, cloud 410 70 80
Red barn; day; barn 180 320 110, silo 260 320 130, roll 320 0 10, hump 280 2 40 3, sun 410 70 26
Ploughed field; autumn; rows 250 250 7 100, flat 250 d, roll 235 2 20 2, sun 380 90 30
Lavender rows; spring; rows 250 260 7 100, flat 260 l, house 400 262 46, roll 250 2 18 1, sun 90 70 26
Tulip field; spring; tulip 50 390 60, tulip 110 395 56 y, tulip 400 392 60 p, mill 330 290 130, flat 285 0, cloud 130 80 110
Windmill on a green hill; day; mill 250 260 140, hump 330 0 70 1, roll 300 1 16 4, cloud 90 100 90
Hay bales; autumn; hay 110 370 34, hay 230 350 24, hay 340 340 18, roll 320 y 16, roll 260 2 24 3, sun 410 70 28
Sheep pasture; day; sheep 120 350 60, sheep 240 370 66, sheep 380 340 50, roll 320 0 18, roll 260 1 20 4
Fence and field; day; fence 250 385 480 5, roll 320 0 14, wood 280 t 30 9, sun 80 70 26
Farm road; day; path 280 250 200 110, roll 250 0 10, barn 380 250 60, hump 235 2 40 1, sun 90 70 24
Country lane; spring; path 250 240 250 130, tree 70 340 130, tree 430 340 130, roll 250 0 12, roll 225 2 14 3
Cypress hill; dawn; poplar 180 275 120, poplar 220 268 130, poplar 260 266 120, house 330 270 50 c o, hump 340 0 80 1, sun 90 90 28
Tuscan road; autumn; path 300 230 160 90, poplar 120 330 120, poplar 390 300 90, roll 280 y 30 2, hump 240 2 50 1
Vineyard; autumn; rows 200 250 6 120, right 250 0 40 1, house 380 228 50, roll 240 2 20 2, sun 90 80 26
Wheat at sunset; dusk; grass 60 390 60, grass 130 395 50, grass 420 390 60, flat 290 y, wood 280 t 26 11, sun 260 220 48
Scattered hay at noon; day; hay 90 380 30, hay 400 375 34, tree 260 330 110, roll 320 y 14, sun 90 70 30, bird 330 90 12
Apple orchard; day; tree 90 370 110, tree 220 360 100, tree 350 370 110, roll 340 0 12, roll 290 1 20 3
Blossom orchard; spring; tree 80 370 120, tree 240 380 130, tree 400 370 120, roll 350 0 8, sun 250 70 24
Patchwork fields; day; right 360 0 60 1, left 310 y 60 2, hump 270 g 50 2, right 230 2 50 3, cloud 130 80 100
Terraced hills; day; tree 90 285 90, right 370 0 70 1, right 330 1 80 1, right 290 m 90 1, right 250 2 100 1, hut 420 210 40
Rice terraces; spring; lake 130 380 120 14, lake 300 345 130 13, lake 420 310 80 10, right 340 0 60, right 280 1 90 2, sun 90 80 26
Farm at dawn; dawn; barn 130 330 90, house 250 335 64, silo 190 330 110, roll 330 0 8, hump 290 2 60 3, sun 390 180 34
Sunflower path; autumn; sunflower 60 390 120, sunflower 440 390 120, path 250 270 250 90, flat 270 y, roll 262 2 20 1
Sunflower field; day; sunflower 80 395 150, sunflower 230 395 110, sunflower 400 395 170, flat 330 g, sun 300 70 28
Hill of flowers; spring; flower 70 370 60, flower 160 380 60 y, flower 270 370 60 l, flower 390 380 60 e, hump 340 0 90 1, sun 420 60 24
Kite on the hill; day; kite 330 80 40, hump 340 0 90 1, tree 90 330 90, roll 310 1 16 3
Two hills and a sun; day; cloud 90 90 100, bird 400 100 13, hill 130 330 300 130 0, hill 380 330 320 100 1, sun 250 190 40, flat 325 0
Three round hills; day; cloud 110 80 110, hill 90 340 230 90 0, hill 400 340 260 110 0, hill 250 340 280 160 1, flat 335 0, sun 400 80 24
Church in the valley; day; church 230 330 90, dip 360 0 80, roll 300 1 26 2, roll 240 2 26 5, bird 380 80 12
Village in the hills; day; house 110 300 44, house 170 320 50 n b, house 240 305 44, left 340 0 50 1, right 300 1 70 2, sun 90 70 24
Old oak; day; oak 180 340 200, fence 390 350 200 3, roll 340 0 12, sun 420 70 26
Picnic hill; spring; oak 380 300 140, right 350 0 60 1, roll 310 1 18 2, kite 140 80 34, cloud 260 60 90
Stormy farm; storm; barn 330 320 100, roll 320 0 10, rows 160 330 4 90, cloud 140 90 190, bolt 170 120 100
Rain on the hills; storm; tree 100 320 100, roll 320 0 18, roll 270 1 22 4, cloud 270 80 220, rain 270 120 8 190
Farm by moonlight; night; barn 160 320 90, silo 90 320 110, roll 320 0 10, moon 390 80 34, star 250 60 8, star 310 110 7
Green valley stream; day; river 260 250 200 90, dip 310 0 70, roll 240 1 14 2, hump 230 2 60 1, sun 400 70 24
Gate to the meadow; day; fence 90 370 200 3, fence 420 370 180 3, path 250 280 250 80, roll 290 0 14, sun 250 90 28
Cottage garden; spring; flower 60 390 60, flower 120 392 54 y, flower 420 390 60 l, house 250 330 110, roll 325 0 8, cloud 90 80 90
Hut among hills; dawn; hut 170 310 70, hump 350 0 60 3, hump 300 1 80 1, right 250 2 60 2, sun 390 80 26
Balloon over fields; day; balloon 340 100 48, right 360 y 50 1, left 320 0 50 1, roll 270 2 22 3, cloud 110 90 90
Poplar avenue; autumn; road 250 250 250 240, poplar 60 350 190 o, poplar 150 300 110 o, poplar 350 300 110 o, poplar 440 350 190 o, flat 250 0
Shepherd’s hill; dawn; sheep 180 300 40, sheep 260 290 40, hump 350 0 90 1, roll 310 1 20 5, sun 80 110 34
Hills after sunset; dusk; roll 350 0 24 1, roll 300 1 26 3, roll 250 2 24 5, roll 200 3 20 7, moon 380 70 26
Goose pond farm; day; lake 340 365 110 18, barn 130 320 100, reed 440 385 80 2, roll 320 0 8, sun 390 80 26
Beehive hill; spring; hut 330 300 50 y, flower 80 385 60, flower 150 390 50 l, right 330 0 50 1, tree 420 290 80, sun 90 70 26
Winding road; day; path 330 180 130 120, right 280 0 70 1, left 230 1 40 2, hump 200 2 40 3, sun 80 60 24
Stile and signpost; day; sign 100 370 90, fence 350 370 280 3, roll 330 0 16, roll 270 2 24 3, bird 300 90 12, bird 340 110 12
Hill with a view; dawn; tree 90 270 110, cliffl 380 0 120 2, roll 330 1 18 2, roll 280 2 18 5, sun 390 150 38`);

scenes('Coast and sea', ['The horizon is always dead straight.', 'Ripples get longer as they come closer.', 'Draw the boat before the sea, so the sea can tuck behind it.', 'Leave plenty of empty sky.', 'The shore wanders. The sea does not.'], `
Beach and sun; day; grass 80 385 40, shore 330 s, ripple 120 260 70, ripple 260 285 80, sea 220, sun 380 90 34, cloud 110 80 100
Palm on the beach; day; palm 110 370 230 50, shore 340 s, ripple 350 270 70, sea 230, sun 390 80 30
Two palms; dusk; palm 90 380 240 60, palm 160 390 190 -40, shore 350 s, sea 250, sun 340 200 46
Sunset at sea; dusk; ripple 250 270 100, ripple 240 300 70, ripple 260 330 110, sea 240, sun 250 200 54, bird 100 90 14, bird 140 110 12
Little sailboat; day; boat 250 270 100, ripple 130 300 80, ripple 370 320 90, sea 240, sun 90 70 28, cloud 390 80 90
Three boats; day; boat 100 310 90, boat 260 270 60 b, boat 390 255 44 y, sea 230, sun 400 70 26
Lighthouse on a rock; day; light 330 250 190, rock 330 300 200 70, ripple 100 310 90, sea 260, bird 120 90 13, bird 160 110 12
Lighthouse on the cliff; day; light 100 220 150, cliffl 350 0 130 2, ripple 370 310 80, sea 270, sun 390 80 28
Lighthouse at night; night; light 360 250 180, rock 360 290 180 60, ripple 130 310 90, sea 260, moon 110 80 32, star 220 60 8, star 180 130 7
White cliffs; day; cliffr 340 n 150 1, boat 110 290 60, sea 250, bird 200 80 13, bird 240 100 12, sun 80 70 24
Sea arch; day; arch 330 300 220 170 r, ripple 110 290 80, ripple 200 330 90, sea 250, sun 90 80 30
Sea stacks; dawn; butte 110 300 60 170 r, butte 210 285 50 120 r, butte 390 310 80 210 r, sea 250, sun 290 200 36, bird 290 80 12
Desert island; day; palm 260 240 120 20, island 250 262 180 34, ripple 110 300 80, ripple 370 330 100, sea 245, sun 400 70 28
Treasure island; day; palm 200 240 110 -20, palm 290 240 130 24, island 250 264 240 40, boat 80 330 80 k, sea 245, cloud 390 80 90
Far islands; dawn; ripple 200 340 110, island 110 240 180 50 2, island 380 238 200 70 3, sea 235, sun 250 160 34
Big wave; day; wave 200 350 210, sea 280, sun 420 80 28, bird 380 160 13
Surf’s up; day; wave 130 330 140, wave 360 370 160 b, sea 260, sun 260 80 30
Wave under the moon; night; wave 220 350 200, sea 280, moon 400 80 34, star 100 60 9, star 300 50 7
Wooden pier; day; pier 130 310 270 4, ripple 380 300 90, ripple 340 340 80, sea 240, sun 380 90 32
Pier at sunset; dusk; pier 370 310 260 4, ripple 130 290 90, ripple 130 330 70, sea 250, sun 130 210 46, bird 260 100 13
Harbour town; day; house 36 272 56, house 100 272 56 y b, house 162 272 54 p k, cliffl 380 r 110 3, boat 360 320 100, ripple 420 360 80, sea 262, sun 400 70 26
Fishing boat; dawn; boat 230 300 130 b, ripple 380 330 100, sea 260, bird 120 100 14, bird 340 90 13, sun 400 150 34
Storm at sea; storm; boat 250 300 90, wave 90 370 150, wave 410 380 170, sea 270, bolt 350 60 100, cloud 330 60 200
Calm bay; dawn; right 330 0 110 1, boat 240 300 50, left 290 1 80 1, sea 250, sun 230 130 32
Dunes and sea; day; grass 90 340 44, grass 160 360 40, left 370 s 80 1, ripple 390 290 70, sea 250, sun 390 80 28
Beach path; day; path 270 270 150 90, fence 420 360 160 3, shore 290 s 20, sea 230, sun 100 80 28
Rock pools; day; lake 130 350 80 16, lake 300 370 90 16, rock 220 350 80 40, rock 420 380 110 60, shore 310 s, sea 220, sun 400 70 26
Tropical bay; day; palm 60 390 260 70, right 300 f 100 1, shore 340 s, boat 230 270 46, sea 240, sun 200 70 28
Between two palms; dusk; palm 110 380 230 30, palm 400 380 230 -30, shore 350 s, sea 260, sun 250 220 44
Seagulls; day; bird 90 80 20, bird 160 120 17, bird 260 70 22, bird 350 130 16, bird 420 90 19, ripple 150 310 90, ripple 350 340 110, sea 270
Rainbow over the sea; day; boat 130 310 70, ripple 370 320 90, sea 270, rainbow 250 272 210
Moonlit sea; night; ripple 250 290 60, ripple 250 315 90, ripple 250 345 130, sea 260, sun 250 110 44, star 90 70 9, star 410 90 8
Beach huts; day; shore 340 s, house 90 325 80 b e, house 200 325 80 y b, house 310 325 80 m o, sea 250, sun 410 80 28
Bridge over the bay; dawn; bridge 250 290 440 110, ripple 110 330 80, ripple 330 340 90, sea 260, sun 380 90 30
Smugglers’ cove; dusk; cliffl 370 0 190 1, cliffr 370 1 170 1, boat 250 310 70 k, sea 280, moon 260 80 30
Castle by the sea; dawn; castle 110 220 130, cliffl 360 0 140 3, sea 270, bird 300 90 13, bird 340 110 12, sun 400 160 34
Village on the cliff; day; house 60 215 44, house 120 215 48 n b, cliffl 370 0 155 3, boat 370 320 60, sea 280, sun 400 80 28
Whale of an island; day; hill 250 270 260 70 f, palm 420 390 200 -40, ripple 110 320 90, sea 265, sun 90 70 28
Low tide; dawn; ripple 180 260 100, ripple 330 275 80, lake 140 330 90 14, lake 350 350 110 16, shore 290 s 10, sea 230, sun 390 100 32
High cliffs and birds; day; cliffr 390 0 230 1, sea 290, bird 90 90 15, bird 150 130 14, bird 200 80 13, bird 120 170 12, sun 70 50 20
Balloon over the ocean; dawn; balloon 200 110 54, ripple 130 320 80, ripple 340 340 110, sea 280, sun 410 90 28
Boat at the jetty; day; boat 300 330 90, pier 120 310 220 3, sea 250, hill 400 254 180 40 1, cloud 120 80 100
Quiet shore; day; flower 60 385 40, grass 420 385 50, shore 320 s, ripple 200 265 90, ripple 340 285 70, sea 230, sun 250 90 34
Tent on the beach; day; tent 130 350 100, shore 330 s 30, sea 230, sun 380 90 36, rays 380 90 46 8
Seaside mountains; day; boat 340 330 80, ripple 130 330 90, sea 280, jag 285 2 130 4, sun 80 60 24
Fjord; day; left 340 f 200 1, right 330 1 210 1, boat 250 310 50, sea 280, mount 250 285 180 130 3 1
Lagoon; day; palm 430 390 230 -60, lake 220 340 160 34, shore 290 s 10, sea 230, sun 100 80 30
Shipwreck bay; storm; boat 330 330 130 d, rock 160 360 130 60, sea 290, cliffl 300 2 120 1, cloud 340 80 180
Comet over the coast; night; comet 120 80 28, shore 340 s, ripple 330 300 90, sea 260, star 330 60 8, star 420 110 7
Morning swim; dawn; ripple 90 250 70, ripple 210 280 90, ripple 350 262 80, ripple 290 320 110, shore 360 s 20, sea 220, sun 250 215 50`);

scenes('Lakes and rivers', ['Rivers start thin and end wide.', 'Water lies flat, even in the hills.', 'Reeds in front make the lake look far away.', 'Two wandering lines are enough for a river.', 'A few ripples go a long way.'], `
Winding river; day; river 280 220 180 140, roll 225 0 8, roll 200 2 18 3, sun 400 70 28, cloud 110 80 100
Quiet lake; dawn; reed 60 395 130 2, ripple 220 320 80, ripple 340 340 90, lake 260 325 220 44, roll 280 0 10, hump 260 2 60 1, sun 390 90 28
Waterfall; day; fall 250 140 90 190, cliffl 370 0 230 1, cliffr 370 0 230 1, sun 60 40 20
Tall thin waterfall; day; fall 180 110 40 230, rock 260 370 100 50, left 380 0 270 2, sun 400 70 28
Double waterfall; day; fall 170 160 50 170, fall 320 180 60 150, flat 350 0, flat 165 1, wood 150 f 34 11
Waterfall in the forest; day; pine 60 380 170, pine 440 385 180, fall 250 160 70 170, roll 350 0 8, flat 170 r, pines 165 f 50 15
Bridge over the river; day; bridge 250 310 230 80, river 250 250 250 170, roll 250 0 10, wood 240 t 28 10, sun 90 70 24
Canoe on the lake; day; canoe 240 340 130, ripple 120 370 80, ripple 380 360 80, sea 260, pines 262 f 44 16, sun 400 70 26
Red canoe at dawn; dawn; canoe 300 330 120, ripple 140 330 90, sea 270, hump 272 2 80 1, right 272 3 60 1, sun 130 130 32
Lily pond; day; pad 90 350 90, pad 230 370 110, pad 380 340 90, flower 235 366 34 p, reed 450 390 140 2, sea 260, wood 262 t 44 9
Frog pond; spring; reed 50 395 150 2, pad 180 360 100, pad 330 345 90, lake 260 350 210 40, roll 300 0 8, sun 390 80 28
Lakeside cabin; day; cabin 120 280 90, pine 40 285 120, pier 260 320 140 2, sea 290, roll 280 1 24 2, sun 400 80 28
Willow by the water; day; willow 130 320 220, lake 330 350 160 34, roll 310 0 8, sun 390 80 28
Stepping stones; day; rock 120 380 90 26, rock 220 350 76 22, rock 310 322 62 18, rock 385 300 46 14, river 420 240 180 260, roll 250 0 8
River delta; day; river 160 230 90 80, river 300 230 380 120, flat 232 0, wood 230 t 24 13, sun 420 70 26
River through the canyon; desert; river 250 230 220 120, cliffl 390 0 200 1, cliffr 390 0 200 1, sun 250 100 30
River to the sunset; dusk; river 250 240 200 150, flat 242 0, sun 250 195 44, wood 238 t 20 14, bird 110 90 13, bird 390 110 12
Autumn river; autumn; tree 70 330 140, tree 430 330 140 e, river 250 260 240 150, roll 265 0 8, wood 258 o 30 11
Winter river; snow; pine 70 350 130, pine 430 350 140, river 260 260 220 130, roll 265 0 8, jag 255 3 70 2
Old mill stream; day; mill 120 290 130, river 330 250 280 120, roll 270 0 8, wood 262 t 30 9, sun 400 70 26
Beaver lodge; day; hill 220 320 130 46 d, ripple 110 360 70, ripple 350 350 80, sea 290, pines 292 f 60 14, sun 400 60 24
Lake with an island; day; pine 230 285 80, pine 270 288 60, island 250 294 150 20 g, ripple 110 330 80, ripple 380 340 90, sea 280, jag 282 2 90 3
Heron’s reeds; dawn; reed 60 395 170 2, reed 400 395 150 2, ripple 250 310 90, sea 270, hump 272 2 40 2, sun 250 180 40
Mountain stream; day; rock 110 370 80 40, river 290 200 190 110, right 270 0 70 1, mount 170 260 260 170 2 1
Lake at night; night; ripple 260 310 70, ripple 270 340 100, sea 280, pines 282 f 60 15, sun 270 90 36, star 90 60 9, star 420 80 8
Fishing pier; dawn; pier 140 320 240 3, ripple 370 330 90, sea 280, hump 282 2 70 3, sun 390 120 32, bird 270 90 12
Three ripples; day; ripple 250 300 60, ripple 250 325 110, ripple 250 355 170, sea 270, roll 268 1 26 2, sun 250 100 34
River and poplars; autumn; poplar 80 300 170 o, poplar 130 290 140 o, poplar 180 280 120 o, river 340 240 260 130, roll 265 0 8, sun 400 80 26
Swamp; storm; bare 100 340 190, bare 390 330 160, ripple 220 360 90, sea 310, wood 312 f 60 9
Jungle river; day; palm 60 330 200 30, palm 440 330 210 -40, river 250 250 250 180, flat 255 0, wood 252 f 50 8
Hot spring; snow; steam 200 270 80, steam 260 265 100, steam 320 270 80, lake 260 310 150 36, rock 80 350 110 60, roll 280 0 10, jag 268 3 70 5
Geyser; day; geyser 250 300 210, lake 250 310 90 14, roll 300 0 8, pines 290 f 40 17, sun 420 70 24
Sailing on the lake; day; boat 180 310 90, boat 350 285 56 b, sea 270, hump 272 1 60 1, right 272 2 90 2, sun 90 70 26
River bend; day; lake 210 330 190 50, tree 390 290 110, roll 270 0 12, wood 262 t 26 12, sun 90 80 28
Rope bridge falls; day; pier 250 150 440 2, fall 250 190 80 160, cliffl 390 0 230 1, cliffr 390 0 230 1
Blossom pond; spring; lake 260 340 170 36, reed 440 380 120 2, flower 60 385 50, tree 110 300 130, roll 300 0 8, sun 370 80 28
Flooded field; dawn; fence 250 350 460 4, sea 300, wood 302 t 30 10, sun 250 170 40, bird 110 90 12
Desert spring; desert; palm 150 310 150 20, palm 210 312 120 -16, lake 280 330 130 24, dune 310 0 20 1, dune 270 1 40 3, sun 400 80 30
Moon river; night; river 250 230 200 150, roll 240 0 10, sun 250 110 42, star 90 70 9, star 400 60 8, star 440 140 7
Lake reflections; dusk; ripple 160 310 80, ripple 330 330 90, ripple 240 355 110, sea 280, jag 282 1 100 2, sun 390 120 28
Boathouse; day; house 130 295 100 d e, pier 240 320 150 2, canoe 370 350 100, sea 290, wood 292 f 50 10, sun 390 80 26
Rapids; day; rock 100 370 80 40, rock 250 340 60 30, rock 330 385 90 44, river 250 220 230 260, roll 235 0 8, pines 228 f 40 16
Ice on the lake; snow; berg 160 310 100 50, berg 340 320 120 60, sea 290, jag 292 3 90 1, sun 250 90 26
River valley at dawn; dawn; river 250 260 260 110, dip 330 0 110, dip 280 2 110, sun 250 150 38
Bamboo lake; day; reed 60 395 230 2, reed 420 395 210 2, lake 250 330 150 30, roll 290 0 8, hump 270 2 60 1
Boat among reeds; dawn; reed 90 395 160 2, boat 270 320 90 d, reed 440 395 120 2, sea 280, sun 390 130 34
Crossing place; day; pier 250 310 230 3, river 250 240 250 200, tree 80 290 110, tree 430 290 110, roll 250 0 8
Puddles on the path; storm; lake 180 350 60 10, lake 290 310 40 7, path 250 240 230 180, roll 250 0 10, cloud 150 80 170, rain 330 90 5 120
Castle lake; dusk; ripple 180 330 90, ripple 340 350 100, lake 260 335 230 44, castle 370 280 90, roll 285 0 8, moon 120 80 30
River source; spring; river 200 190 280 110, flower 420 385 60, left 280 0 100 1, right 240 1 70 2, sun 400 70 26`);

scenes('Forests', ['Big trees in front, tiny ones behind.', 'A forest far away is just one bumpy line.', 'Trunks go down past the grass.', 'No two trees are the same height.', 'Leave a gap so the eye can walk in.'], `
Three pines; day; pine 130 330 160, pine 230 345 210, pine 340 335 170, roll 325 0 10, sun 430 70 26
Pine forest; day; pine 60 380 190, pine 440 385 210, pine 180 350 130, pine 330 355 140, roll 340 0 10, pines 320 1 60 14
Forest path; day; path 250 250 250 140, pine 70 350 220, pine 430 350 230, roll 260 0 8, pines 255 f 60 15
Forest at night; night; pine 80 380 220, pine 420 380 240, roll 340 0 8, pines 330 1 80 12, moon 250 90 36, star 160 60 8
Autumn woods; autumn; tree 80 370 170, tree 220 350 130 e, tree 350 375 170 y, roll 340 0 10, wood 320 o 40 11
Autumn path; autumn; path 250 270 250 150, oak 80 350 200, oak 430 350 200 e, roll 280 0 8, wood 272 y 34 11
Birch grove; day; poplar 70 370 230 g, poplar 170 360 200 m, poplar 290 370 220 g, poplar 400 365 210 m, roll 350 0 8
Clearing in the forest; day; roll 330 0 10, wood 300 f 80 8, wood 230 g 50 11, sun 250 100 34
Cabin in the woods; day; cabin 250 330 110, pine 90 350 200, pine 410 350 210, roll 325 0 8, pines 310 f 80 12
Mushroom forest; day; mush 90 380 110, mush 210 390 70 o, mush 390 385 130, roll 340 0 10, pines 320 f 60 13
Mushroom ring; autumn; mush 100 340 50, mush 180 365 60, mush 290 368 60, mush 390 345 50, roll 310 0 8, wood 300 o 60 9
Campsite; day; tent 180 350 110, fire 310 365 50, pine 60 350 190, pine 430 350 200, roll 335 0 8, sun 260 80 26
Camp under the stars; night; tent 170 350 120, fire 310 360 50, pine 430 350 210, roll 335 0 8, star 90 70 10, star 220 50 8, star 320 100 7
Foggy forest; dawn; pine 90 370 200, pine 400 375 220, cloud 250 290 330, pines 300 2 100 9, pines 220 3 60 13
Giant redwood; day; rock 90 380 90 40, oak 270 390 400 f, roll 350 0 8, pines 335 f 70 14
Jungle; day; palm 80 390 240 40, palm 250 390 200 -30, palm 420 390 250 -50, roll 350 0 10, wood 320 f 90 7
Jungle temple; day; temple 250 300 160 4, palm 70 370 220 30, palm 430 370 220 -30, roll 330 0 8, wood 310 f 80 8
Bamboo grove; spring; reed 70 395 300 2, reed 210 395 330 2, reed 370 395 290 2, roll 370 0 8, sun 300 80 28
Forest pond; day; lake 250 350 150 30, tree 80 340 170 f, tree 420 340 170 f, roll 310 0 8, wood 300 g 60 10
Forest stream; day; river 260 250 200 120, pine 80 340 200, pine 420 340 190, roll 265 0 8, pines 255 f 60 14
Meadow at dawn; dawn; grass 80 385 50, grass 400 390 50, roll 330 0 10, wood 300 t 60 9, sun 250 200 42
Bare winter trees; snow; bare 100 370 220, bare 260 360 180, bare 410 370 210, roll 350 0 10, sun 330 70 26
One bare tree; dusk; bare 250 345 260, hump 370 0 40 1, sun 370 200 46, bird 110 90 13
Spooky wood; night; bare 90 380 260, bare 410 380 270, roll 360 0 8, moon 250 80 38, bird 200 150 13, bird 300 160 13
Snowy pines; snow; pine 90 370 200 m, pine 250 380 160 m, pine 410 370 210 m, roll 350 0 8, flake 60 60 5 4
Cherry trees; spring; oak 120 350 190, oak 370 360 210, path 250 300 250 90, roll 310 0 8, sun 250 70 26
Forest edge; day; pine 60 370 220, pine 130 365 180, pine 200 360 140, roll 350 0 10, roll 300 1 20 3, sun 390 80 30
Woodland gate; day; fence 250 370 300 4, tree 60 350 200, tree 440 350 200, roll 330 0 8, wood 315 f 50 10
Moonlit oak; night; oak 200 360 290, roll 350 0 10, sun 400 90 38, star 440 180 7, star 50 50 8
Spring wood; spring; flower 60 390 50, flower 130 393 44 l, flower 420 390 50 y, tree 110 340 170 m, tree 380 340 180 m, roll 325 0 8, wood 310 g 40 11
Fir plantation; day; fir 60 350 110, fir 130 350 110, fir 200 350 110, fir 270 350 110, fir 340 350 110, fir 410 350 110, roll 345 0 6, sun 420 60 24
Fairy house; spring; mush 250 350 200, mush 90 370 60 p, flower 400 385 70, roll 340 0 8, wood 320 g 50 10
Treehouse; day; house 250 220 90 d e, oak 250 390 340 f, roll 360 0 8, sun 60 60 24
Forest road; autumn; road 250 250 250 230, tree 60 340 220, tree 440 340 220 e, flat 252 0, wood 250 o 40 11
Sun through the trees; dawn; poplar 60 390 330, poplar 170 390 300, poplar 330 390 310, poplar 440 390 330, sun 250 170 40, rays 250 170 52 6, roll 350 0 6
Log bridge; day; pier 250 290 260 2, river 250 260 250 150, pine 70 330 200, pine 430 330 200, roll 270 0 8
Weeping willows; spring; willow 120 340 230, willow 380 350 250, lake 250 370 90 16, roll 330 0 8, sun 250 70 26
Pine island; dawn; pine 190 300 130, pine 250 304 180, pine 310 300 140, island 250 312 210 24 g, sea 290, sun 80 100 30
Woodcutter’s hut; autumn; hut 260 330 110, tree 80 350 200, tree 420 350 190 e, roll 325 0 8, wood 310 o 40 11
Autumn hillside; autumn; pine 380 260 130, right 350 0 90 1, tree 90 350 120, roll 320 y 14 2, sun 200 90 30
Moss and boulders; day; rock 110 380 170 90 f, rock 330 385 200 110 f, pine 440 330 200, roll 330 0 8, pines 315 f 60 13
Tall trunks; dusk; poplar 80 395 360 k, poplar 200 395 330 k, poplar 330 395 350 k, poplar 430 395 320 k, sun 260 220 50, roll 350 0 6
Forest from above; day; bird 250 80 24, wood 370 f 60 8, wood 310 g 50 10, wood 255 m 40 12, roll 210 3 16 2
Rainy forest; storm; pine 80 370 200, pine 410 370 210, roll 345 0 8, pines 330 1 70 13, cloud 250 80 230, rain 250 130 8 200
Treeline and moon; night; pines 370 f 120 7, pines 290 1 80 11, moon 370 80 34, star 100 70 9, star 200 50 7
Storybook wood; spring; tree 80 360 190 p, tree 230 340 150 m, tree 390 365 200 l, path 300 280 200 90, roll 300 0 10
Hollow hill; day; hut 250 325 70 g, hill 250 330 340 130 g, tree 250 215 110, roll 325 0 6, sun 430 60 22
Acorn oak; autumn; oak 250 370 330, hay 420 385 28, roll 360 0 8, sun 60 60 24
Forest lookout; dawn; rock 80 390 160 110, wood 370 f 50 10, wood 310 1 46 12, wood 255 2 40 13, sun 380 110 34
Snow in the clearing; snow; cabin 250 330 90, pine 80 360 200, pine 420 360 210, roll 325 0 8, pines 312 2 60 14, flake 40 50 5 3`);

/* Landscapes 251 to 500 */
scenes('Deserts and canyons', ['Dunes climb slowly and drop fast.', 'One cactus tells you it is hot.', 'Canyon walls are steps, not slopes.', 'A low sun makes the best desert.', 'Empty space is part of the picture.'], `
Desert dunes; desert; cactus 90 380 90, dune 340 0 50 1, dune 280 1 50 3, dune 230 2 40 5, sun 390 80 34
One cactus; desert; cactus 250 350 230, mesa 330 2 60 3, dune 335 0 20 1, sun 90 80 34
Cactus trio; desert; cactus 90 360 190, cactus 260 350 130, cactus 390 365 210, roll 335 0 10, mesa 300 2 70 1
Desert sunset; dusk; cactus 110 360 200 k, flat 330 0, mesa 325 1 90 2, sun 330 230 56
Desert at night; night; cactus 380 360 200, dune 340 0 24 2, moon 120 80 34, star 230 60 9, star 300 120 7, star 430 70 8
Pyramids; desert; pyramid 180 320 260 s, pyramid 380 316 170 s, dune 315 0 10 1, sun 420 70 30
Three pyramids; dawn; pyramid 110 320 170 s, pyramid 260 330 250 s, pyramid 420 318 130 s, flat 312 0, sun 60 80 26
Pyramids under the moon; night; pyramid 200 330 280 s, palm 420 380 180 -30, flat 325 0, moon 400 70 30, star 90 70 9
Oasis; desert; palm 120 330 190 30, palm 190 335 150 -20, lake 280 345 150 26, dune 310 0 30 1, sun 400 80 32
Big oasis; dawn; palm 80 340 200 30, palm 400 340 210 -30, palm 340 330 140 20, lake 230 350 170 30, dune 300 0 40 3, sun 230 120 34
Red rock towers; desert; butte 120 330 100 210 e, butte 270 325 80 150 e, butte 400 330 110 230 e, flat 320 0, sun 200 80 26
Two buttes; dusk; road 250 290 250 200, butte 120 295 110 150, butte 380 295 120 130, flat 290 0, sun 250 220 40
Rock arch; desert; arch 250 350 340 250 o, flat 330 0, sun 250 220 40, bird 90 80 13
Arch at sunset; dusk; cactus 420 380 130 k, arch 210 350 280 220 d, dune 330 0 16 1, sun 210 280 44
Grand canyon; desert; river 250 280 230 80, cliffl 390 0 230 1, cliffr 390 0 230 1, mesa 290 2 90 3, sun 250 70 24
Canyon layers; desert; cliffl 380 e 180 1, cliffr 370 o 160 1, cliffl 320 2 150 3, mesa 290 3 70 5, sun 270 80 28
Slot canyon; desert; path 250 260 250 120, cliffl 410 e 360 3, cliffr 410 o 360 3, sun 250 60 24
Desert road; desert; road 250 270 250 240, cactus 80 340 130, cactus 430 330 110, flat 270 0, mesa 268 2 70 4, sun 370 80 28
Lonely road at night; night; road 250 270 250 240, flat 270 0, jag 268 2 60 6, comet 120 80 26, star 330 60 8, star 420 120 7
Desert tent; desert; tent 180 340 150, palm 360 345 180 24, dune 330 0 26 1, sun 90 70 30
Tents in the dunes; dusk; tent 110 340 100, tent 230 330 80 e, tent 340 335 90 y, dune 325 0 30 3, moon 400 80 30
Lost temple; desert; temple 250 320 230 5, palm 60 370 150 20, dune 340 0 14 1, sun 420 70 30
Broken columns; dawn; temple 180 320 160 3, rock 360 350 110 50 c, rock 440 370 70 34 c, flat 325 0, sun 390 90 30
Hoodoos; desert; butte 70 340 50 150 e, butte 150 345 54 190 o, butte 240 340 46 130 e, butte 330 345 56 210 o, butte 420 340 50 160 e, flat 330 0
Desert mountain; desert; cactus 100 370 150, roll 330 0 10, jag 320 2 150 4, sun 400 70 28
Wide mesa; desert; grass 80 380 34, grass 390 385 38, flat 320 0, mesa 318 o 130 6, cloud 380 80 100, sun 80 80 28
Dry river bed; desert; path 260 250 180 140 y, roll 260 0 8, butte 390 262 80 110 o, mesa 255 2 60 2, sun 110 80 30
Cracked ground; desert; rock 390 370 100 40, bare 130 330 190, flat 320 0, mesa 318 2 50 4, sun 380 90 38
Skeleton tree; dusk; bare 180 350 260, dune 340 0 20 2, sun 350 230 50, bird 380 90 14
Vultures; desert; bird 130 80 20, bird 210 120 17, bird 310 70 19, cactus 400 360 160, flat 330 0, mesa 328 2 80 1
Sandstorm coming; desert; cloud 160 220 300 s, cloud 380 180 260 s, hut 390 340 60, dune 330 0 20 1
Adobe village; desert; house 100 330 80 s d, house 210 335 90 o d, house 320 330 80 s d, cactus 430 360 130, flat 322 0, sun 390 70 28
Desert church; dawn; church 230 330 120, cactus 420 360 150, flat 322 0, mesa 320 2 70 3, sun 90 80 28
Well of palms; desert; palm 90 340 180 20, palm 160 345 150 -14, palm 240 340 170 18, hut 370 335 90, dune 325 0 14 3
Dune and star; night; dune 350 0 90 1, dune 290 1 60 3, star 330 90 22, star 100 60 8, star 440 60 7
Dawn on the dunes; dawn; dune 360 s 70 2, dune 310 o 60 4, dune 260 2 50 1, sun 250 170 38, rays 250 170 50 5 -70 140
Hot noon; desert; sun 250 110 50, rays 250 110 64 8, cactus 90 360 120, dune 330 0 26 2
Desert rainstorm; storm; cactus 110 360 170, flat 330 s, mesa 328 o 80 5, cloud 330 90 210, rain 330 140 7 170
Desert in bloom; spring; cactus 250 350 180, flower 80 385 60, flower 150 392 50 y, flower 370 388 60 l, roll 335 s 10, sun 400 70 28
Meteor crater; dusk; crater 250 320 330 d, crater 250 330 230 k, flat 290 0, mesa 288 2 40 2, comet 110 90 24
Desert balloon; dawn; balloon 180 110 56, butte 380 330 100 170 o, dune 325 0 18 1, balloon 330 90 26 b
Canyon bridge; desert; bridge 250 260 230 80, cliffl 390 0 190 1, cliffr 390 0 190 1, river 250 330 240 90, sun 250 80 28
Canyon camp; night; fire 230 350 50, tent 340 350 100, flat 340 0, cliffl 340 1 210 1, star 250 70 9, star 330 50 7, star 420 110 8
Cactus on a ledge; dusk; cactus 90 230 130 k, cliffl 390 0 170 2, mesa 330 1 90 2, sun 370 170 44
Sandstone wave; desert; roll 370 e 34 1, roll 330 o 34 2, roll 290 s 32 3, roll 250 2 28 4, sun 390 80 28
Salt flat; dawn; ripple 150 310 90, ripple 330 340 120, flat 260 n, jag 262 3 60 3, sun 250 130 34
Desert fort; desert; castle 250 320 170 s, palm 70 370 170 20, palm 430 370 180 -24, flat 315 0, sun 420 60 24
Rocky outpost; mars; hut 170 320 80, rock 340 350 140 80 o, rock 430 370 90 50, roll 320 0 10, jag 310 2 80 2
Tumbling hills; desert; grass 80 385 34, hump 350 0 70 1, left 310 o 80 1, right 280 2 80 1, sun 250 120 34
Palms at dusk; dusk; palm 100 360 240 40, palm 200 365 200 -30, palm 390 360 230 -40, dune 340 0 20 1, sun 290 240 44`);

scenes('Snow and ice', ['Leave the snow as white paper.', 'Shadows on snow are pale blue.', 'Snowy hills need very few lines.', 'Ice has corners. Snow does not.', 'Warm windows look best in cold scenes.'], `
Snowy hills; snow; fir 110 330 70, fir 150 335 60, roll 340 0 20 1, roll 290 1 24 3, roll 240 2 20 5, sun 390 80 28
Snowman; snow; snowman 250 360 210, roll 340 0 10, flake 60 60 6 4
Snowman and pines; snow; snowman 190 365 150, pine 380 350 200, pine 440 355 150, roll 335 0 10, sun 80 70 24
Igloo; snow; igloo 240 340 200, roll 330 0 6, sun 410 70 26
Igloo at night; night; igloo 220 340 180, roll 330 n 6, aurora 90 m 2, star 90 50 8, star 420 60 8
Icebergs; snow; berg 140 290 190 130, berg 360 280 150 90, ripple 240 330 100, sea 260, sun 400 70 26
One giant iceberg; snow; bird 400 70 14, bird 440 95 12, berg 250 300 330 220, ripple 100 340 80, ripple 400 350 90, sea 270
Icy shore; snow; shore 340 n, berg 390 270 140 90, ripple 180 290 80, sea 250, sun 110 80 28
Cabin in the snow; snow; cabin 200 330 120, pine 380 350 200, roll 320 0 10, jag 300 3 90 2, flake 40 50 5 3
Christmas tree; snow; star 250 82 20, pine 250 370 270, roll 350 0 10, flake 60 60 6 4
Snowy village; snow; house 90 320 70, house 190 330 80 n b, house 310 325 74 y k, roll 315 0 8, hump 290 2 60 1, flake 40 50 5 3
Village on a snowy night; night; house 100 330 80, house 220 335 80 b k, church 370 330 100, roll 325 n 8, moon 70 70 26
Frozen lake; snow; pine 60 330 150, pine 440 330 160, lake 250 340 190 40, roll 300 0 8, jag 292 3 90 4, sun 250 90 26
Snowy road; snow; path 250 260 250 150 3, pine 70 340 180, pine 430 340 180, roll 265 0 8, pines 258 2 50 14
Ski slope; snow; left 370 0 190 1, pine 400 370 140, pine 330 375 110, mount 390 360 220 180 2 1, sun 300 60 22
Ski lodge; snow; cabin 120 270 100, left 370 0 100 1, pine 380 370 150, jag 330 3 130 3, sun 330 70 24
Snowy peak at dawn; dawn; pine 70 370 110, roll 340 n 14, mount 250 345 420 270 2 1, sun 420 90 26
Glacier; snow; river 250 210 230 220 n, left 320 r 160 1, right 320 r 170 1, mount 250 240 200 140 2 1
Ice cave; snow; arch 250 400 470 340 b, roll 350 0 8, berg 250 340 120 80, sun 260 130 24
Northern lights; night; pines 360 f 60 13, roll 370 n 6, aurora 70 m 1, aurora 150 l 3, star 90 40 8
Aurora over a cabin; night; cabin 160 340 100, pine 400 360 180, roll 330 n 8, aurora 80 m 2, star 60 50 8, star 440 50 7
Polar sunset; dusk; berg 120 290 140 80, ripple 330 310 90, ripple 200 340 110, sea 270, sun 330 230 46
Snowy trail; snow; path 270 240 150 100 3, roll 260 0 12, pines 252 f 50 15, jag 230 3 100 5, sun 80 70 24
Bare trees in snow; snow; bare 110 350 200, bare 380 360 220, roll 340 0 12, hump 300 2 50 1, flake 60 60 5 3
Snowy bridge; snow; bridge 250 320 260 90 r, river 250 280 250 170, roll 280 0 8, pines 272 f 44 15, flake 50 50 5 2
Snowy barn; snow; barn 180 330 130, fence 380 340 220 3, roll 325 0 8, roll 280 2 20 3, flake 50 50 5 2
Lamp in the snow; night; lamp 130 370 200, roll 350 n 10, house 340 335 100, flake 60 50 5 4
Snowdrifts; snow; dune 350 0 50 1, dune 300 1 50 3, dune 250 2 40 5, sun 390 90 30, bird 120 90 12
Frosty fields; snow; fence 250 350 440 4, roll 310 0 10, wood 290 3 40 11, sun 250 130 36
Snow ridge; snow; rock 100 370 160 80, left 360 0 90 2, jag 320 2 140 6, sun 390 70 24
Ice floes; snow; lake 110 310 90 16 n, lake 260 340 110 18 n, lake 410 310 90 16 n, lake 330 285 50 8 n, sea 260, sun 250 110 30
Frozen waterfall; snow; fall 250 130 90 210, pine 430 390 130, cliffl 380 1 260 1, cliffr 380 1 260 1
Snowy cypress; snow; poplar 110 350 230, poplar 390 350 230, house 250 330 90, roll 325 0 8, sun 250 90 26
First snow; autumn; tree 110 350 180, tree 400 350 170 e, roll 335 n 10, flake 50 50 6 5
Snowball hill; snow; hill 250 360 420 180 0, snowman 250 185 110, flat 350 0, flake 60 60 5 3
Sledge run; snow; path 260 180 330 120 2, fir 430 340 120, hump 330 0 160 1, fir 90 330 110, sun 410 70 24
Snowy castle; snow; castle 250 270 180, hump 340 0 80 1, jag 300 3 100 2, flake 40 50 5 3
Snow hill at moonrise; night; right 370 n 120 1, pines 330 f 60 13, sun 130 100 44, star 270 60 8, star 220 140 7
Research station; snow; hut 180 320 100 e, tent 330 330 80, roll 315 0 6, berg 420 312 120 80, sun 80 70 26
Antarctic mountains; snow; berg 120 380 120 60, bird 130 90 13, ripple 200 370 120, flat 340 0, jag 335 b 150 2, sun 400 70 26
Snowy pagoda; snow; pagoda 250 330 210, pine 80 360 170, pine 430 360 170, roll 325 0 8, flake 40 50 5 2
Snowy torii; snow; torii 250 340 190, roll 330 0 8, mount 250 330 300 180 2 1, flake 50 60 5 2
Winter sun; snow; sun 250 170 44, rays 250 170 56 8, roll 320 0 14, wood 310 3 40 11
Snowy churchyard; snow; church 220 330 150, bare 420 350 180, roll 325 0 8, flake 50 50 5 4
Thaw; spring; lake 250 350 140 24, rock 110 370 80 40, flower 420 388 60, roll 310 n 12, roll 280 0 20 3, sun 390 80 30
Blizzard; storm; pine 110 370 180, pine 380 370 200, roll 350 n 10, flake 30 60 8 10
Mountain hut in winter; snow; hut 150 320 90 d, right 350 0 60 1, mount 340 330 280 220 2 1, flake 40 50 5 3
Snowy fir hill; snow; fir 110 330 120, fir 190 305 120, fir 270 295 120, fir 350 300 120, hump 360 0 70 1, sun 420 70 26
Ice canyon; snow; cliffl 390 b 260 1, cliffr 390 b 260 1, river 250 300 240 120, mount 250 310 160 150 3 1, sun 250 80 22
Smoke from the chimney; snow; steam 178 210 50, cabin 140 330 130, bare 390 350 170, roll 325 0 8, flake 240 50 5 3`);

scenes('Villages and landmarks', ['Draw the building before the ground behind it.', 'Buildings need straight lines, so slow down.', 'Windows are optional. Doors are not.', 'Small buildings make a big sky.', 'Start with the roof and hang the walls from it.'], `
Little village; day; house 90 320 80, house 200 330 86 n b, house 320 322 80 y k, roll 315 0 8, sun 410 80 28
Village church; day; church 270 330 130, house 90 330 80, roll 320 0 8, hump 290 2 60 1, cloud 400 80 90
Castle on a hill; day; castle 250 250 190, hump 340 0 100 1, roll 310 1 16 3, sun 70 70 26
Castle at night; night; castle 250 280 220, hump 350 0 80 1, moon 90 80 32, star 200 50 8, star 410 90 8
Castle by the river; dawn; castle 340 260 150, right 340 0 90 1, river 130 280 170 110, bird 110 90 14, bird 160 110 12
Old windmill; day; mill 250 340 260, tulip 60 392 60, tulip 440 392 60 y, roll 330 0 8
Two windmills; dawn; mill 130 310 170, mill 340 325 230, flat 305 0, sun 230 90 26, cloud 80 70 80
Dutch canal; spring; mill 130 280 170, river 330 260 300 180, tulip 50 392 60, tulip 100 394 54 y, flat 268 0, cloud 390 80 90
Lighthouse village; day; light 100 270 180, house 220 280 70, house 300 285 70 b k, roll 275 0 8, sea 262, sun 410 70 26
City skyline; day; cloud 110 60 100, ripple 340 365 90, ripple 200 340 110, sea 300, city 250 305 460 190 3 2, sun 420 60 22
City at night; night; ripple 250 340 120, sea 300, city 250 305 460 200 5 1, moon 90 60 26, star 200 40 7, star 400 50 7
City sunrise; dawn; bird 110 80 13, bird 150 60 12, flat 330 0, city 130 335 260 180 2 2, city 390 335 240 150 7 2, sun 260 210 48
City across the park; spring; oak 80 370 170, oak 420 370 170, lake 250 360 100 18, roll 330 0 6, city 250 330 360 160 4 3
Bridge to the city; dusk; bridge 230 310 420 100, sea 290, city 330 292 320 150 8 1, sun 90 150 32
Pagoda; spring; pagoda 250 350 270, tree 70 370 150, tree 430 370 150, roll 340 0 8
Pagoda by the lake; dawn; pagoda 340 290 180, ripple 180 340 100, sea 290, cone 130 292 260 130 2 1, sun 80 80 24
Torii gate; dawn; torii 250 340 240, roll 330 0 6, sun 250 210 44, bird 90 90 13
Torii in the sea; dusk; torii 250 310 190, ripple 250 330 120, ripple 150 350 80, sea 290, sun 390 200 40, hump 292 2 60 3
Greek temple; day; temple 250 280 260 5, hump 350 0 60 1, poplar 60 350 160, sun 420 70 26
Temple on the hill; dawn; temple 250 235 180 4, hump 350 0 110 1, poplar 90 340 130, poplar 420 340 140, sun 70 80 26
Thatched huts; day; hut 110 330 110, hut 260 335 130, hut 410 330 100, roll 322 0 6, palm 190 330 180 20
Hut on the savanna; desert; hut 140 330 100, acacia 360 330 190, flat 320 y, sun 230 90 34
Farmhouse; day; house 200 330 140, tree 390 340 170, fence 90 360 160 2, roll 325 0 8, sun 420 60 22
Row of cottages; day; house 70 330 90, house 170 330 90 y k, house 270 330 90 p b, house 370 330 90 m o, path 250 340 200 200, flat 325 0
Street lamp corner; dusk; lamp 110 370 230, house 330 340 140, flat 330 r, moon 210 80 26, star 420 60 8
Old stone bridge; day; bridge 250 310 330 120, river 250 270 250 190, tree 60 280 130, roll 270 0 8, sun 410 70 24
Watchtower; day; butte 250 300 80 200 r, hump 350 0 70 1, pines 320 f 40 16, bird 100 90 13, bird 390 100 13
Ruined tower; storm; butte 170 320 90 220 r, right 350 0 40 2, bare 380 330 170, cloud 330 80 180
Barn at dusk; dusk; barn 250 330 190, lamp 80 350 130, lamp 420 350 130, flat 325 0, moon 90 80 26
Chapel in the woods; day; church 240 330 130, pine 80 350 190, pine 420 350 190, roll 325 0 8, pines 312 f 60 14
Market tents; day; tent 90 340 120, tent 220 345 120 y, tent 350 340 120 b, flat 330 0, castle 400 330 110, sun 60 60 22
Circus tent; day; tent 250 350 320 e, lamp 60 370 130, lamp 440 370 130, flat 335 0, cloud 90 80 90
Harbour lights; night; light 390 280 170, house 90 290 80, house 180 290 80 y b, shore 300 r 10, sea 290, moon 270 80 28
Track to the hills; day; road 250 260 250 130, flat 262 0, hump 260 1 60 1, jag 240 3 80 2, sun 80 70 24
Windmill at sunset; dusk; mill 170 330 220 k, flat 320 0, sun 350 230 52, bird 380 100 13, bird 420 120 12
Desert city; desert; city 250 320 300 130 6 s, palm 60 370 170 24, dune 315 0 14 1, sun 410 80 30
Lonely house; storm; house 330 270 80, right 350 0 90 1, bare 420 260 110, cloud 150 90 210, bolt 170 130 90
House by the river; day; house 130 290 100, river 330 260 270 150, tree 50 300 130, roll 275 0 8, hump 260 2 50 3, sun 400 70 24
Cliff village; day; house 80 200 60, house 150 200 60 y b, cliffl 390 0 180 3, boat 390 340 70, sea 300, sun 390 90 30
Garden gate; spring; fence 100 370 190 3, fence 410 370 170 3, path 250 300 250 70, house 250 300 90, flat 295 0, sun 80 70 26
Windmill hill road; day; path 200 250 140 100, mill 270 245 150, hump 330 0 80 1, roll 320 1 14 3, cloud 420 90 90
Snow globe town; snow; house 170 330 70, church 260 330 90, pine 360 335 90, hill 250 335 330 20 0, ripple 250 370 160, flake 90 70 6 5
Floating market; dawn; canoe 120 330 130, canoe 270 360 140 b, canoe 390 320 110 y, sea 280, hut 390 282 80, palm 90 285 150 20
Stilt houses; day; house 150 260 110 d y, pier 150 262 170 3, house 360 265 90 d y, pier 360 267 140 3, sea 290, sun 260 80 26
Stone circle; dawn; torii 130 330 120 r, butte 250 335 40 110 r, butte 330 335 40 100 r, butte 410 335 40 110 r, roll 325 0 6, sun 330 160 36
Fairground balloon; day; balloon 250 130 80, tent 100 350 120, tent 400 350 120 b, flat 340 0
Hillside chapel; dawn; church 330 240 90, right 350 0 110 1, poplar 230 300 130, roll 320 1 14 2, sun 90 90 30
Farm village at dusk; dusk; barn 100 330 100, house 220 335 80, silo 300 330 130, church 410 330 90, roll 325 0 6, moon 200 80 26
Gatehouse; day; castle 250 330 260, path 250 335 250 150, flat 325 0, cloud 90 60 90, cloud 420 70 80
Palace lake; spring; temple 250 260 220 4, lake 250 350 180 28, poplar 70 320 170, poplar 430 320 170, roll 290 0 6`);

scenes('Night and space', ['Colour the sky last, and leave the stars white.', 'Stars work best in uneven groups.', 'A dark shape against a light sky is all you need.', 'Craters are just flat ovals.', 'Big planet, tiny ground.'], `
Crescent moon; night; roll 340 0 20, moon 250 140 70, star 90 80 10, star 400 90 9, star 370 200 7
Full moon hills; night; roll 340 0 20 1, roll 290 1 20 4, sun 330 110 52, star 100 60 9, star 180 120 7
Shooting star; night; comet 130 90 40, roll 340 0 16, pines 320 1 40 16, star 370 60 9, star 420 150 7
Starry field; night; tree 100 340 150, roll 330 0 10, star 200 70 11, star 270 130 8, star 340 60 9, star 420 110 10, star 400 200 7
Moon and tree; night; bare 160 350 260, hump 360 0 40 2, sun 340 120 60, star 440 50 8
Tent and stars; night; tent 250 350 170, roll 335 0 8, star 80 70 10, star 180 50 8, star 330 60 9, star 420 120 10
Moon landing; moon; rocket 340 330 170, crater 120 350 110, crater 230 380 80, flat 310 0, planet 110 100 44 b
Moon craters; moon; crater 110 330 130, crater 290 350 170, crater 400 300 90, crater 210 295 60, flat 265 0, star 90 80 9, star 250 60 8, star 400 100 9
Earth from the moon; moon; crater 140 350 120, crater 340 370 140, roll 310 0 12, sun 270 130 64 b, star 80 60 8, star 430 70 8
Rocket launch; dawn; rocket 250 250 210, cloud 250 340 280, flat 350 0, sun 420 80 26
Rocket on Mars; mars; rocket 150 330 210, rock 330 360 100 50 o, roll 325 0 10, jag 310 2 90 3, sun 390 80 22
Mars; mars; rock 90 370 100 50 o, rock 390 380 130 60 o, crater 250 350 110, roll 310 0 10, mesa 300 2 80 2, sun 380 90 22
Mars base; mars; igloo 180 330 150, rocket 380 330 180, flat 322 0, jag 318 2 80 5, sun 90 80 22
Ringed planet; moon; planet 270 150 80, roll 340 0 14, star 80 80 9, star 430 70 8, star 100 220 7
Two moons; mars; crater 130 370 90, rock 400 385 90 40 o, sun 130 110 44, sun 340 80 24 cl, dune 340 0 40 1, dune 290 1 40 3
Alien desert; mars; arch 180 350 240 190 e, crystal 390 360 130, dune 335 0 20 1, planet 400 90 36 b
Crystal valley; moon; crystal 80 370 170, crystal 170 380 110 m, crystal 370 375 190 b, crystal 440 380 110, dip 350 0 50, planet 250 110 40 p
Alien trees; moon; tree 100 350 200 l, tree 390 360 220 p, mush 250 370 90 m, roll 340 0 10, planet 250 90 36 o
Mushroom planet; moon; mush 110 370 210 l, mush 290 380 140 p, mush 410 375 180 m, roll 350 0 10, star 230 70 10, star 330 110 8
Asteroid rocks; moon; rock 120 150 130 80 r, rock 360 120 100 60 r, rock 270 260 80 50 r, roll 350 0 14, star 230 70 9, star 440 220 8, star 60 240 7
Comet over the village; night; comet 100 90 36, house 130 330 90, house 260 335 90 b k, church 390 330 100, roll 325 0 6
Moonrise; night; ripple 250 310 90, ripple 250 340 130, sea 290, sun 250 230 60, star 80 80 9, star 410 90 8
Moon in the clouds; night; cloud 90 130 130, cloud 250 160 150, cloud 410 130 130, sun 250 90 40, roll 340 0 16, roll 300 1 18 3
Lantern path; night; lamp 90 370 200, lamp 410 370 200, path 250 270 250 140, roll 285 0 8, moon 250 90 32
Campfire story; night; fire 250 360 90, pine 70 370 200, pine 430 370 200, roll 345 0 8, star 180 70 9, star 320 60 8, moon 250 120 26
Star over the desert; night; star 300 90 34, palm 100 360 170 20, dune 350 0 40 1, dune 310 1 40 3
Observatory hill; night; hill 250 250 110 60 n, hump 350 0 100 1, comet 90 70 24, star 330 60 10, star 420 110 8
Big moon over the pines; night; sun 330 130 80, pine 100 390 290, pine 430 395 190, roll 370 0 8
Northern lights lake; night; ripple 200 340 100, sea 300, jag 302 1 80 3, aurora 80 m 1, aurora 160 g 4
Windmill under the stars; night; mill 170 340 220, roll 330 0 8, star 300 70 10, star 370 130 8, star 430 60 9, star 60 80 8
Sleeping village; night; house 80 330 80, house 180 335 84 b k, house 290 330 80 y k, hump 350 0 20 1, hump 310 1 80 3, moon 420 80 28
Lighthouse beam; night; light 130 290 200, rock 130 330 180 50, ripple 380 350 90, sea 300, beam 146 104 510 60 110, star 60 50 8
Bats at moonrise; night; bird 150 110 18, bird 230 70 15, bird 380 120 17, sun 300 160 60, bare 90 370 220, roll 355 0 10
Black hills; dusk; hump 350 k 60 1, right 310 0 70 1, left 270 1 70 1, moon 300 100 36, star 100 80 9
Constellation; night; star 100 180 12, star 170 110 10, star 250 140 12, star 320 80 10, star 390 130 12, star 420 210 10, roll 340 0 14, pines 325 1 40 15
Snowy night; night; pine 100 370 180, pine 400 370 190, roll 350 n 12, moon 250 90 36, flake 60 60 5 5
Space port; moon; rocket 120 330 200, rocket 250 335 150, rocket 370 330 200, flat 322 0, planet 250 90 32 e
Moon hills; moon; roll 350 0 16 1, hump 310 1 60 3, jag 280 2 60 2, sun 120 90 40 b, star 300 70 9, star 420 60 8
Saturn sunrise; moon; planet 250 210 90 y, crater 130 360 90, crater 370 370 110, roll 320 0 12, star 80 70 8, star 440 250 8
Purple planet; moon; crystal 90 370 130 m, hump 350 l 80 1, right 300 p 70 1, planet 350 100 44 o, star 120 80 9
Volcano planet; mars; volcano 170 340 260 170 e 1, roll 330 0 10, sun 390 80 40 l, sun 320 50 14 cl
Alien lagoon; moon; lake 270 340 180 34 m, mush 90 370 150 p, crystal 430 370 130, roll 300 0 10, planet 260 110 48 o
Eclipse; night; sun 250 130 50 k, rays 250 130 64 10, roll 340 0 14, tree 100 340 110
Moonlit cactus; night; cactus 250 360 260, flat 340 0, sun 380 100 44, star 90 80 9, star 170 50 7
Night ferry; night; boat 230 310 130, ripple 380 340 90, sea 280, moon 400 80 32, star 90 70 9, star 170 120 7
City under the stars; night; city 250 340 480 170 9 1, flat 335 0, star 90 60 10, star 180 90 8, star 290 50 9, star 400 80 10
Bridge at midnight; night; bridge 250 320 360 120, river 250 280 250 200, roll 290 0 8, moon 110 80 30, star 330 60 8
Firefly meadow; night; grass 70 390 60, grass 200 394 50, grass 420 390 60, star 130 250  9, star 280 230  9, star 370 270  9, roll 320 0 10, wood 300 1 50 10, moon 400 80 28
Wishing hill; night; tree 250 240 130, hump 350 0 110 1, comet 60 80 30, star 400 60 9, star 430 170 7
Last light; dusk; roll 350 0 16, wood 320 1 40 12, moon 130 80 28, star 330 60 9, star 410 120 7`);

scenes('Weather and seasons', ['Weather comes last, on top of a simple place.', 'Rain all leans the same way.', 'Blossom trees are just pink clouds on sticks.', 'Big clouds, small land.', 'Pick one season and three shapes that belong to it.'], `
Rainbow meadow; day; tree 420 340 110, roll 330 0 14, rainbow 250 330 220, sun 60 50 22
Rainbow and waterfall; day; fall 130 170 70 180, cliffl 370 0 210 2, rainbow 330 370 170, roll 350 1 8
Thunderstorm; storm; bolt 200 110 160, cloud 200 90 260, cloud 390 70 180, roll 330 0 14, tree 420 330 100
Rain cloud; storm; cloud 250 110 280, rain 250 150 10 230, roll 340 0 12
Lightning over the sea; storm; bolt 320 90 150, cloud 320 80 240, ripple 150 320 100, boat 120 310 70, sea 280
Sunny day; day; sun 250 130 56, rays 250 130 70 10, roll 320 0 18, roll 280 1 20 3
Big fluffy clouds; day; cloud 130 120 220, cloud 370 80 190, cloud 330 190 150, roll 330 0 16, roll 300 1 18 4
Windy hill; day; oak 180 310 160, hump 360 0 60 1, ripple 330 110 120, ripple 380 150 90, kite 430 90 30
Four clouds; dawn; cloud 100 80 120, cloud 270 60 100, cloud 400 120 130, cloud 190 160 110, ripple 250 320 100, sea 280
Fog on the moor; storm; cloud 150 280 280, cloud 380 310 260, bare 260 340 190, roll 340 0 10, hump 300 2 80 1
Spring blossom; spring; oak 180 350 250, flower 400 388 60 y, roll 340 0 8, sun 410 80 30
Cherry blossom path; spring; path 250 260 250 130, tree 70 340 220, tree 430 340 220, roll 275 0 8, sun 250 90 28
Spring lambs; spring; sheep 130 350 60, sheep 230 365 50, tree 390 340 170, roll 330 0 12, sun 90 70 28
Daffodil hill; spring; flower 60 380 70 y, flower 130 390 60 y, flower 210 380 66 y, flower 390 388 70 y, hump 340 0 80 1, sun 390 80 30
April shower; spring; cloud 170 90 190, rain 170 130 7 150, sun 370 90 34, tulip 400 390 60, tulip 440 394 50 y, roll 330 0 14
Summer beach; day; sun 380 90 40, rays 380 90 52 8, palm 90 380 230 40, shore 340 s, sea 250
Summer meadow; day; flower 60 390 70, flower 120 394 56 y, grass 220 392 50, grass 430 390 54, roll 320 0 14, wood 295 t 40 10, sun 350 80 30
Summer storm; storm; sunflower 90 395 170, flat 330 y, bolt 330 100 130, cloud 330 90 220
Autumn hill; autumn; tree 120 310 150, tree 260 290 160 e, tree 390 310 150 y, hump 350 0 70 1, sun 60 70 24
Falling leaves; autumn; oak 170 350 260, leaf 340 180 26 60, leaf 400 240 24 -40 e, leaf 330 290 24 110 y, leaf 440 130 22 20, roll 340 0 8, sun 420 60 24
Harvest moon; autumn; hay 100 370 40, hay 220 350 28, flat 325 y, wood 315 o 40 11, sun 330 180 60
Pumpkin field; autumn; hay 90 370 36, bush 230 370 80 o, bush 370 380 100 o, barn 380 320 100, flat 315 0, sun 100 80 26
Autumn lake; autumn; ripple 230 340 100, sea 290, wood 292 o 60 9, wood 236 e 40 12, sun 390 80 28
Goose flight; autumn; bird 250 70 16, bird 210 90 14, bird 290 90 14, bird 170 112 13, bird 330 112 13, roll 330 0 14, wood 310 o 40 11
Winter morning; snow; bare 110 350 200, house 340 325 100, roll 320 0 10, sun 230 110 30
Snowfall; snow; roll 340 0 16, hump 310 1 50 1, flake 30 50 7 12
Four trees; day; tree 80 350 180 p, tree 190 350 180 t, tree 310 350 180 o, bare 420 350 170, flat 340 0
Morning mist; dawn; cloud 250 300 380, pines 330 1 70 11, jag 270 2 90 3, sun 390 90 30
Golden hour; dusk; grass 70 390 70, grass 160 394 56, tree 360 330 180, roll 325 y 12, sun 170 200 50
Red sky at night; dusk; sheep 120 340 56, roll 325 0 14, roll 280 1 18 3, cloud 330 90 160, cloud 160 140 130, sun 390 230 38
Sun and rain; day; sun 130 100 40, cloud 340 90 210, rain 340 130 7 160, roll 330 0 14, roll 290 1 18 4
Hail on the farm; storm; barn 170 330 130, flat 320 0, cloud 300 80 260, flake 260 150 6 6
Tornado; storm; house 120 330 90, twister 340 330 260, flat 322 0, cloud 120 80 170
Heat haze; desert; sun 250 150 60, ripple 130 260 120, ripple 370 270 130, road 250 290 250 200, flat 290 0
Breezy sailing; day; boat 200 310 140, ripple 380 90 110, ripple 340 120 80, ripple 380 330 90, sea 270, cloud 110 70 100
Storm clearing; storm; rainbow 300 330 170, roll 325 0 12, cloud 110 100 200, sun 430 60 24
Dew at dawn; dawn; grass 70 394 90, grass 180 396 70, grass 330 396 80, grass 440 394 90, flat 330 g, sun 250 190 50
Apple picking; autumn; tree 130 350 200 g, tree 370 355 210 g, hay 250 380 26, roll 335 0 8, sun 250 80 28
Rainy window view; storm; house 110 330 90, house 230 335 90 b k, lamp 380 370 200, flat 325 r, rain 250 90 10 380
Balloon weather; day; balloon 110 110 40, balloon 260 90 54 b, balloon 400 130 36 y, roll 340 0 16, roll 300 1 18 3
Kites in the wind; spring; kite 130 90 40, kite 270 70 36 b, kite 400 100 40 y, hump 350 0 60 1, roll 320 1 14 3
Frost on the meadow; snow; grass 80 390 60, grass 190 394 50, grass 420 390 60, fence 300 350 340 3, roll 310 0 8, sun 120 100 32
Monsoon; storm; palm 90 370 220 60, hut 330 335 120, flat 325 0, cloud 270 70 280, rain 270 110 9 330
Snow meets spring; spring; flower 70 390 60, flower 140 392 50 l, left 350 n 50 1, right 330 0 60 1, mount 260 330 260 180 2 1
Dusk after rain; dusk; lake 160 350 80 12, lake 330 370 100 14, flat 310 0, wood 305 1 40 11, moon 380 80 28, star 100 70 8
Cloud shadows; day; cloud 120 80 170, cloud 350 100 190, roll 350 0 14 1, lake 140 330 90 14 f, hump 310 1 40 2, right 270 2 50 1
Double rainbow; day; rainbow 250 350 170, rainbow 250 350 235, sheep 400 380 50, flat 335 0
Storm lantern; storm; lamp 250 370 260, roll 350 0 10, cloud 110 90 180, cloud 390 80 180, rain 130 140 5 120
Longest day; day; ripple 250 300 110, sea 270, sun 250 220 60, rays 250 220 76 7 -80 160, roll 350 0 14
Year’s end; night; house 130 330 90, bare 390 350 190, roll 325 n 8, star 250 80 20, moon 90 70 26, flake 220 60 5 3`);

;return SCENES; });
