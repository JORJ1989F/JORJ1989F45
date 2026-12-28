/* made by build.js; change the original file instead */
PACK("showpiece-animals", () => {
const FLOWERS = [];
/* Showpiece animals: 50 animals, each drawn 10 ways, with fur, feathers, scales or veins.
   Produced by Jack Orville Rose Jr */
{
const GYA = 400, INK = '#3a3035';
const tone = (c, t, k) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), a = h(c), b = h(t); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const dark = (c, k = .22) => tone(c, '#3a2c34', k), light = (c, k = .5) => tone(c, '#ffffff', k);
const F = 20000; /* z that lifts a whole animal in front */
const line = (S, pts, say, hint, o = {}) => S.ln(pts, { say, hint, ...o });
const shape = (S, pts, fill, say, hint, o = {}) => S.add(pts, { fill, say, hint, ...o });
const patch = (S, on, pts, fill, say, hint, o = {}) => S.add(pts, { on, solid: true, fill, say, hint, ...o });
const bez = (a, b, c, n = 10) => range(n + 1).map(i => { const t = i / n; return [0, 1].map(k => (1 - t) * (1 - t) * a[k] + 2 * t * (1 - t) * b[k] + t * t * c[k]); });
const seg = (a, b, n = 6) => range(n + 1).map(i => [lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]);
/* evenly scattered points inside a shape */
function scatter(S, on, gap, keep) {
  const L = on.loops, [x0, y0, x1, y1] = bbox(L.flat()), out = [];
  let row = 0;
  for (let y = y0 + gap / 2; y < y1; y += gap * .86, row++) for (let x = x0 + (row % 2 ? gap : gap / 2); x < x1; x += gap) {
    const p = [x + (S.r() - .5) * gap * .5, y + (S.r() - .5) * gap * .5];
    if (within(L, p[0], p[1]) && within(L, p[0] + 3, p[1]) && within(L, p[0] - 3, p[1]) && (!keep || keep(p))) out.push(p);
  }
  return out;
}
/* short strokes of fur; flow is the direction they lie, in drawing degrees */
function fur(S, on, gap, len, flow, say = 'Fur texture', keep, w = .42) {
  scatter(S, on, gap, keep).forEach((p, i) => {
    const a = (typeof flow === 'function' ? flow(p) : flow) + (S.r() - .5) * 24, q = polar(p[0], p[1], a, len * (.7 + S.r() * .6));
    S.ln(bez(p, [(p[0] + q[0]) / 2 + 1.2, (p[1] + q[1]) / 2], q, 4), { on, w, say: i ? undefined : say, hint: 'Short flicks that all lie the same way. Leave some gaps.' });
  });
}
/* ragged tufts along an outline */
function tufts(S, on, step, len, say, o = {}) {
  let n = 0;
  for (const l of on.loops) for (let i = 0; i < l.length; i += step) {
    const p = l[i]; if (o.keep && !o.keep(p)) continue;
    const a = l[(i - 3 + l.length) % l.length], b = l[(i + 3) % l.length], d = Math.atan2(b[0] - a[0], a[1] - b[1]) / DEG + (o.lean ?? 40);
    const q = polar(p[0], p[1], d, len * (.6 + S.r() * .7));
    S.ln(bez(p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 1.5], q, 4), { z: on.z + .5, w: .6, say: n++ ? undefined : say, hint: 'Little pointed tufts that break up the edge.' });
  }
}
function eye(S, x, y, r, iris, o = {}) {
  const z = o.z ?? 900, open = o.open ?? .78, pu = o.pupil || 'round';
  shape(S, ell(x, y, r, r * open), iris, o.say || 'Eye', 'A rounded almond.', { z });
  shape(S, ell(x - r * .05, y, pu === 'slit' ? r * .2 : r * .5, pu === 'slit' ? r * open * .9 : r * .5 * Math.min(1, open * 1.2)), INK, 'Pupil', 'Fill it in dark.', { z: z + 1 });
  shape(S, ell(x - r * .26, y - r * .24, r * .17), '#ffffff', 'Glint in the eye', 'Leave a tiny circle white.', { z: z + 2 });
  line(S, bez([x - r * 1.35, y + r * .1], [x, y - r * (open + .75)], [x + r * 1.3, y - r * .1]), 'Eyelid', 'A soft curve over the top.', { z: z + 3, w: .9 });
  line(S, bez([x - r * .8, y + r * open * 1.25], [x, y + r * open * 1.75], [x + r * .8, y + r * open * 1.2]), 'Crease under the eye', '', { z: z + 3, w: .45 });
}
/* ---------------- four-legged animals ---------------- */
const QB = { L: 120, D: 40, M: 34, H: 36, lg: 92, ut: 11, lt: 7, fr: 9, nl: 40, na: 50, nt: 22, hr: 27, ml: 24, mr: 12, md: 112, ear: 'point', es: 24, foot: 'paw', tail: 'long', tl: 100, tw: 7, col: '#d9a066', belly: null, iris: '#d9a520', pupil: 'round', nose: '#5a3f42', coat: 'fur', gap: 10, fl: 7 };
function marks(S, p, h, kind, c) {
  const k = p.coat, box = bbox(h.loops.flat()), [x0, y0, x1, y1] = box, W = x1 - x0, H = y1 - y0, sz = c.sz;
  const flow = q => q[1] > GYA - p.lg * .7 * sz ? 182 : 112;
  if (k === 'stripes') {
    const n = Math.round(W / (kind === 'face' ? 30 : 19));
    range(n).forEach(i => [0, 1].forEach(s => {
      const x = x0 + (i + .5 + s * .45) * W / n, y = s ? y1 + 2 : y0 - 2, len = (kind === 'face' ? .22 : .4) * H * (.55 + S.r() * .6), dir = s ? -1 : 1, lean = (S.r() - .3) * 16, wd = 3 + S.r() * 4;
      patch(S, h, [...bez([x - wd, y], [x + lean * .2 - wd * .5, y + dir * len * .5], [x + lean, y + dir * len]), ...bez([x + lean, y + dir * len], [x + lean * .5 + wd, y + dir * len * .5], [x + wd, y])], '#3b2b26', i || s ? undefined : 'Stripes', 'Long wedges, thick at the edge and pointed at the end.');
    }));
  }
  if (k === 'zebra') {
    const n = Math.round(W / 17);
    range(n).forEach(i => {
      const x = x0 + (i + .5) * W / n, wd = 3.6 + S.r() * 1.6, bend = (i / n - .5) * 30;
            patch(S, h, [...bez([x - wd, y0 - 3], [x - wd + bend, y0 + H * .36], [x + bend * .2, y0 + H * .66]), ...bez([x + bend * .2, y0 + H * .66], [x + wd + bend, y0 + H * .36], [x + wd, y0 - 3])], '#2f2a30', i ? undefined : 'Stripes down the body', 'Bands that taper towards the belly.');
      if (c.legY) for (let y = c.legY; y < y1; y += 13) patch(S, h, [...bez([x - 14, y], [x, y + 3 + S.r() * 3], [x + 14, y - 1]), ...bez([x + 14, y + 4], [x, y + 9], [x - 14, y + 5])], '#2f2a30', i || y > c.legY + 1 ? undefined : 'Rings round the legs', 'Short level bands.');
    });
  }
  if (k === 'rosettes' || k === 'spots') scatter(S, h, (k === 'spots' ? 14 : 22.5) * Math.max(1, sz * .7)).forEach((q, i) => {
    const r = (1.8 + S.r() * 1.8) * (kind === 'face' ? .75 : 1) * Math.max(1, sz * .6);
    if (k === 'spots') patch(S, h, ell(q[0], q[1], r, r * .82, S.r() * 180), '#3b2b26', i ? undefined : 'Solid spots', 'Small dark ovals, never in rows.');
    else {
      patch(S, h, ell(q[0], q[1], r * 1.25, r, S.r() * 180), dark(p.col, .2), i ? undefined : 'Middles of the rosettes', 'Soft blobs.');
      const a0 = S.r() * 360;
      range(3).forEach(j => S.ln(ell(q[0], q[1], r * 1.9, r * 1.6, a0, j * 125, 78), { on: h, w: 1.5, say: i || j ? undefined : 'Broken rings', hint: 'Three thick curves round each blob.' }));
    }
  });
  if (k === 'patches') scatter(S, h, 25).forEach((q, i) => {
    const n = 5 + (S.r() * 3 | 0), a0 = S.r() * 90;
    patch(S, h, range(n).map(j => polar(q[0], q[1], a0 + j * 360 / n, 10.5 + S.r() * 4)).flatMap((a, j, A) => seg(a, A[(j + 1) % n], 3)), '#a86535', i ? undefined : 'Patchwork', 'Many-sided shapes with thin gaps between.');
  });
  if (k === 'wrinkles') { scatter(S, h, 19).forEach((q, i) => { const r = 5 + S.r() * 8; S.ln(bez([q[0] - r, q[1]], [q[0], q[1] + r * .55], [q[0] + r, q[1] - 1]), { on: h, w: .45, say: i ? undefined : 'Wrinkles in the skin', hint: 'Short sagging curves.' }); }); fur(S, h, 26, 3, 180, 'A few stray hairs'); }
  else if (k === 'curls') scatter(S, h, 11.5).forEach((q, i) => S.ln(ell(q[0], q[1], 5, 4.4, 0, S.r() * 360, 250), { on: h, w: .55, say: i ? undefined : 'Curly wool', hint: 'Lots of little hooks and loops.' }));
  else if (k === 'shaggy') fur(S, h, 10.5, 15, q => q[0] < x0 + W * .4 ? 165 : 150, 'Long shaggy hair', null, .5);
  else if (k === 'zebra' || k === 'patches') fur(S, h, 19, 4, flow);
  else fur(S, h, k === 'fur' ? p.gap : p.gap * 1.5, p.fl, kind === 'face' ? q => Math.atan2(q[0] - c.x, c.y - q[1]) / DEG : flow);
}
function horns(S, p, H, r, front, z) {
  const t = p.horn; if (!t) return;
  const sides = front ? [-1, 1] : [1];
  const each = (fn) => sides.forEach(s => fn(front ? s : 1, front ? s * r * .5 : r * .1, s));
  if (t === 'antlers') each((s, dx, raw) => [[front ? 0 : 14, 0, 1], ...(front ? [] : [[-22, -z, .9]])].forEach(([ox, far, k]) => {
    const B = [H[0] + dx + ox, H[1] - r * .7], at = (u, v) => [B[0] + s * u * k, B[1] - v * k], fill = far ? '#a98b68' : '#c9ab84';
    S.limb([at(0, 0), at(20, 30), at(24, 62), at(42, 92)], 8, fill, 'Antler', 'A long curving branch.', { end: .35 });
    [[[14, 20], [-6, 40], [-10, 56]], [[23, 46], [46, 56], [54, 74]], [[26, 66], [12, 86], [12, 102]]].forEach((P, i) => S.limb(P.map(q => at(...q)), 6, fill, i ? undefined : 'Points of the antler', 'Each one curves upwards.', { end: .25 }));
  }));
  if (t === 'wide') each((s, dx) => S.limb([[H[0] + dx, H[1] - r * .7], [H[0] + dx + s * 34, H[1] - r * .85], [H[0] + dx + s * 58, H[1] - r * 1.35], [H[0] + dx + s * 60, H[1] - r * 2.1]], 11, '#e3d3b0', 'Long horn', 'Out, then up to a point.', { end: .2, z: 850 }));
  if (t === 'short') each((s, dx) => S.limb([[H[0] + dx, H[1] - r * .7], [H[0] + dx + s * 16, H[1] - r * 1.05], [H[0] + dx + s * 12, H[1] - r * 1.6]], 10, '#5d5058', 'Curved horn', 'Up and inwards.', { end: .2, z: 850 }));
}
function ear(S, p, x, y, ang, s, fill, far, z) {
  const t = p.ear, say = far ? 'Far ear' : 'Ear';
  if (t === 'fan') {
    const d = Math.sign(ang || 1), k = s / 30;
    const e = shape(S, loop([[x - d * 4, y - 26 * k], [x + d * 26 * k, y - 36 * k], [x + d * 46 * k, y - 8 * k], [x + d * 38 * k, y + 34 * k], [x + d * 14 * k, y + 46 * k], [x - d * 2, y + 14 * k]]), fill, say, 'A huge, soft flap.', { z });
    range(6).forEach(i => S.ln(bez([x + d * 3, y - 6], [x + d * 20 * k, y + (i - 3) * 9 * k], [x + d * 36 * k, y + (i - 2.5) * 12 * k]), { on: e, w: .45, say: i ? undefined : 'Folds in the ear', hint: '' }));
    return;
  }
  const L = t === 'long' ? s * 1.5 : t === 'round' ? s * .8 : s, W = t === 'long' ? s * .66 : t === 'round' ? s * 1.05 : s * .86;
  const o = t === 'round' ? { a: .55, b: .42 } : t === 'long' ? { a: .8, b: .7 } : { a: .5, b: .95 };
  const e = shape(S, petal(x, y, ang, L, W, o), fill, say, t === 'round' ? 'A half circle.' : 'A pointed flap.', { z });
  if (!far) {
    patch(S, e, petal(...polar(x, y, ang, L * .14), ang, L * .68, W * .55, o), p.earIn || '#e9b6ae', 'Inside the ear', 'A smaller copy inside.');
    range(5).forEach(i => { const q = polar(x, y, ang + (i - 2) * 11, L * .16); S.ln([q, polar(q[0], q[1], ang + (i - 2) * 9, L * .34)], { on: e, w: .45, say: i ? undefined : 'Hairs in the ear', hint: 'Fine flicks from the bottom.' }); });
  }
}
function mane(S, p, path, z, col) {
  path.forEach((q, i) => range(7).forEach(j => {
    const a = q[2] + (j - 3) * 6 + (S.r() - .5) * 14, L = p.maneL * (.7 + S.r() * .5), m = polar(q[0], q[1], a - 14, L * .55), e = polar(q[0], q[1], a + 8, L);
    shape(S, [...bez([q[0] - 3, q[1]], [m[0] - 3, m[1]], e, 8), ...bez(e, [m[0] + 3, m[1] + 1], [q[0] + 3, q[1]], 8)], (i + j) % 3 ? col : dark(col, .2), i || j ? undefined : 'Mane', 'Long locks that taper to a point.', { z: z - i * .3 - j * .01, w: .45 });
  }));
}
/* head seen from the side, facing left */
function headSide(S, p, x, y, tilt, sz, z) {
  const r = p.hr * sz * 1.08, a = -(p.md + tilt), trunk = p.nose === 'trunk';
  const tip = polar(x, y, a, r * .5 + p.ml * sz);
  const P = (u, v) => { const q = polar(x, y, a, u * r); return polar(q[0], q[1], a + 90, v * r); };
  const eyeAt = P(.22, .34), col = p.face || p.col;
  if (p.horn === 'rhino') { S.limb([P(1.25, .45), P(1.5, 1.2), P(1.35, 1.95)], 15 * sz, '#cfc2ad', 'Big front horn', 'A thick cone curving back.', { end: .1, z: z + 6 }); S.limb([P(.55, .65), P(.65, 1.1), P(.55, 1.35)], 10 * sz, '#cfc2ad', 'Small back horn', 'A shorter cone.', { end: .15, z: z + 6 }); }
  if (p.nose !== 'trunk') {
    const ne = P(.5 + p.ml * sz / r, .05), R = p.mr * sz * .78;
    if (p.foot === 'paw') { shape(S, loop([polar(...ne, a + 62, R * .95), polar(...ne, a + 8, R * 1.05), polar(...ne, a - 38, R * .8), polar(...ne, a, R * .35)]), p.nose, 'Nose', 'A rounded leather pad.', { z: z + 40 }); line(S, ell(...polar(...ne, a + 24, R * .66), R * .24, R * .16, a + 90, 30, 300), 'Nostril', '', { z: z + 41 }); }
    else line(S, ell(...P(.3 + p.ml * sz / r, .12), R * .34, R * .2, a + 40), 'Nostril', 'A comma shape.', { z: z + 41 });
    const m0 = polar(...ne, a - 62, R * .85), m1 = P(.55, -.52);
    line(S, bez(m0, P(1.05, -.72), m1), 'Mouth', 'A line running back from the nose.', { z: z + 39 });
    line(S, bez(m1, polar(...m1, a - 170, 4), polar(...m1, a - 130, 8)), undefined, '', { z: z + 39 });
    if (p.whisk) { range(7).forEach(i => { const q = P(1 + (i % 3) * .2, -.14 - (i % 2) * .22 - (i > 4 ? .1 : 0)); S.dots([q], { z: z + 42, w: 1.1, say: i ? undefined : 'Whisker spots' }); line(S, bez(q, [q[0] - r * .55, q[1] + (i - 3) * 3], [q[0] - r * .7 - i, q[1] + (i - 3) * 9 + 8]), i ? undefined : 'Whiskers', 'Fast, thin curves.', { z: z + 43, w: .45 }); }); }
  }
  eye(S, eyeAt[0], eyeAt[1], r * (p.eyeS || .17), p.iris, { z: z + 44, pupil: p.pupil });
  if (p.tear) line(S, bez([eyeAt[0] - r * .1, eyeAt[1] + r * .2], P(.8, .08), P(.95, -.3)), 'Tear line', 'A bold black curve from eye to mouth.', { z: z + 45, w: 2.6 });
  horns(S, p, [x, y], r, false, z);
  const earAt = P(-.3, .7);
  if (p.ear !== 'none') ear(S, p, earAt[0], earAt[1], p.ear === 'fan' ? 90 : p.earAng ?? 18, p.es * sz, col, false, z + 20);
  if (p.tusk) S.limb([P(.55, -.5), P(1.2, -1.15), P(2.1, -1.05)], 9 * sz, '#f4ecd8', 'Tusk', 'A long curve ending in a point.', { end: .15, z: z + 12 });
  const parts = [{ id: 'skull', say: 'Head', hint: 'A round skull.', P: [[x, y, r], [...polar(x, y, a + 180, r * .12), r * .96]] }];
  const nose = [[...P(.45, -.1), r * .66], [...P(.55 + p.ml * sz / r, -.04), p.mr * sz]];
  if (trunk) {
    const T = [[...P(.5, -.1), r * .62], [...P(1.2, -.55), r * .46], [...polar(...P(1.25, -.55), 184, r * 1.3), r * .3], [...polar(...P(1.2, -.55), 178, r * 2.5), r * .21], [...polar(...P(2, -.55), 196, r * 2.85), r * .17]];
    parts.push({ id: 'muzzle', say: 'Trunk', hint: 'Thick at the face, thinner all the way down.', P: T });
  } else parts.push({ id: 'muzzle', say: 'Muzzle', hint: 'It grows out of the head, narrower at the end.', P: nose });
  const h = S.blob(parts, { fill: col, k: 9, z });
  if (trunk) range(15).forEach(i => { const t = .18 + .8 * i / 15; S.ln(bez(h.at('muzzle', t, -1), h.at('muzzle', t + .03, 0), h.at('muzzle', t, 1)), { on: h, w: .55, say: i ? undefined : 'Rings on the trunk', hint: 'Curved creases, all the way down.' }); });
  if (p.muzzleC) S.tint(h, ell(...P(.9, -.34), r * .85, r * .46, a + 90), p.muzzleC);
  if (p.chin) S.tint(h, ell(...P(.4, -.72), r, r * .5, a + 90), p.chin);
  if (p.coat === 'panda') patch(S, h, ell(eyeAt[0], eyeAt[1], r * .42, r * .34, a + 50), '#2f2a30', 'Black eye patch', 'A tilted oval round the eye.');
  else marks(S, p, h, 'face', { x, y, sz });
  if (p.mane === 'ruff') mane(S, p, range(14).map(i => { const g = -38 + i * 17, q = polar(x, y, g, r * .92); return [q[0], q[1], g + (g < 60 ? 45 : 20)]; }), z - 12, p.maneC);
  else if (p.foot === 'paw') tufts(S, h, 7, 6 * sz, 'Cheek and head tufts', { keep: q => q[0] > x });
  if (p.ear !== 'none') { const e2 = P(-.55, .42); ear(S, p, p.ear === 'fan' ? earAt[0] - r * .12 : e2[0], p.ear === 'fan' ? earAt[1] - r * .5 : e2[1] - r * .3, p.ear === 'fan' ? 90 : (p.earAng ?? 18) + 22, p.es * sz * .9, dark(col), true, z - 20); }
  if (p.tusk) S.limb([P(.7, -.3), P(1.45, -.75), P(2.3, -.5)], 7 * sz, '#d9cfb6', 'Far tusk', 'Behind the trunk.', { end: .15, z: z - 25 });
  return h;
}
function quad(S, p, pose, o = {}) {
  const sz = o.sz || 1, G = GYA, z = o.z || 0, x0 = 200;
  const lg = p.lg * sz, D = p.D * sz, M = p.M * sz, H = p.H * sz, L = p.L * sz, ut = p.ut * sz, lt = p.lt * sz, fr = p.fr * sz;
  const sit = pose === 'sit', lie = pose === 'lie';
  let C = [x0, G - lg - D * .35], P = [x0 + L, G - lg - H * .35];
  if (sit) { C = [x0, G - lg - D * .75]; P = [x0 + L * .56, G - H * 1.05]; }
  if (lie) { C = [x0, G - D * 1.08]; P = [x0 + L * .92, G - H * 1.02]; }
  if (pose === 'graze') C = [C[0], C[1] + lg * .08];
  if (pose === 'run') { C = [C[0], C[1] - lg * .1]; P = [P[0], P[1] - lg * .2]; }
  /* feet: [dx, lift] for near front, near back, far front, far back */
  const FT = { stand: [[-6, 0], [4, 0], [26, 0], [-28, 0]], walk: [[-34, 0], [22, 0], [30, 16], [-34, 12]], run: [[-70, 34], [58, 30], [-44, 52], [34, 14]], graze: [[-22, 0], [12, 0], [24, 0], [-24, 0]], sit: [[-4, 0], [0, 0], [24, 0], [-16, 0]], lie: [[0, 0], [0, 0], [0, 0], [0, 0]], alert: [[-10, 0], [8, 0], [20, 0], [-22, 0]] }[pose] || [[-6, 0], [4, 0], [26, 0], [-28, 0]];
  const front = (i, dx) => {
    const S0 = [C[0] + dx + 4 * sz, C[1] + D * .25], f = [C[0] + dx + FT[i][0] * sz - 2, G - fr - FT[i][1] * sz];
    if (lie) return [[...S0, ut * 1.6], [C[0] + dx + 6 * sz, G - ut, ut * 1.15], [C[0] + dx - lg * .5, G - lt * 1.05, lt], [C[0] + dx - lg * .72, G - fr, fr]];
    const run = pose === 'run';
    return [[...S0, ut * 1.65], [lerp(S0[0], f[0], .46) + (run ? 8 : 4) * sz, lerp(S0[1], f[1], .48), ut * .95], [lerp(S0[0], f[0], .84) + (run ? 7 : 2) * sz, lerp(S0[1], f[1], .84), lt], [f[0] - 4 * sz, f[1], fr]];
  };
  const back = (i, dx) => {
    const B = [P[0] + dx, P[1] + H * .1], f = [P[0] + dx + FT[i][0] * sz + 6, G - fr - FT[i][1] * sz];
    if (sit || lie) return [[B[0], B[1], H * .9], [B[0] - H * 1.05, G - H * .82, ut * 1.3], [B[0] + H * .18, G - lt * 1.25, lt * 1.15], [B[0] - H * 1.35, G - fr, fr]];
    return [[B[0], B[1], H * .86], [B[0] - H * .5, lerp(B[1], f[1], .34), ut * 1.25], [f[0] + H * (pose === 'run' ? .25 : .46), lerp(B[1], f[1], .7), lt * 1.02], [f[0] - 3 * sz, f[1], fr]];
  };
  const na = pose === 'graze' ? p.gz ?? 132 : pose === 'run' ? p.na + 18 : pose === 'alert' ? Math.max(8, p.na - 26) : lie || sit ? Math.max(6, p.na - 30) : p.na;
  const N = polar(C[0] - D * .25, C[1] - D * .2, -na, p.nl * sz + D * .35);
  const tilt = pose === 'graze' ? -40 : pose === 'run' ? 10 : 0;
  const feet = (chain_, say, far) => {
    const f = chain_[chain_.length - 1], [x, y, r] = f;
    if (p.foot === 'paw') range(3).forEach(i => { const tx = x - r * .85 + i * r * .46; line(S, bez([tx, y + r * .98], [tx - r * .12, y + r * .4], [tx + r * .12, y + r * .1]), i || far ? undefined : say, 'Short curves for toes.', { z: z + (far ? -55 : 62), w: .7 }); line(S, [[tx - r * .28, y + r * .82], [tx - r * .55, y + r * 1.02]], i || far ? undefined : 'Claws', 'Tiny hooks.', { z: z + (far ? -55 : 62), w: .9 }); });
    else shape(S, [...seg([x - r * .9, y + r * .15], [x + r * .9, y + r * .15]), ...seg([x + r * 1.12, y + r * 1.1], [x - r * 1.18, y + r * 1.1])], '#4a3c40', far ? undefined : 'Hoof', 'A small block, wider at the bottom.', { z: z + (far ? -55 : 60) });
  };
  if (!o.bare) line(S, [[x0 - L * .9, G + 2], [x0 + L * 2.1, G + 2]], 'Light ground line', 'Press softly: the feet stand on it.', { guide: true });
  S.ln(ell((C[0] + P[0]) / 2, (C[1] + P[1]) / 2, Math.hypot(P[0] - C[0], P[1] - C[1]) * .5 + (D + H) * .5, (D + H) * .52, Math.atan2(P[1] - C[1], P[0] - C[0]) / DEG), { guide: true, say: 'Light guide shape', hint: 'Press softly. It sets the size of the body and gets rubbed out at the end.' }); S.guide(N[0], N[1], p.hr * sz, p.hr * sz, 'the head');
  const headOpt = o.face ? null : headSide;
  if (headOpt) headSide(S, p, N[0], N[1], tilt, sz, z + 30);
  else faceHead(S, p, N[0], N[1], sz * .98, z + 30);
  const nf = front(0, 0), nb = back(1, 0);
  const legCol = p.legs || p.col;
  const tailP = () => {
    const B = [P[0] + H * .72, P[1] - H * .42], l = p.tl * sz, w = p.tw * sz;
    const way = sit || lie ? [[30, 60], [44, 100], [20, 104], [-30, 96]] : pose === 'run' ? [[32, -4], [66, -12], [96, -6], [118, -18]] : p.tail === 'hair' ? [[24, 6], [34, 38], [32, 70], [38, 96]] : [[26, 8], [42, 42], [52, 70], [74, 72]];
    return [[...B, w], ...way.map(([u, v], i) => [B[0] + u * l / 100, Math.min(G - w, B[1] + v * l / 100), w * (p.tail === 'brush' ? [1.6, 2.2, 1.9, .5][i] : p.tail === 'tuft' ? [.6, .55, .5, .5][i] : 1 - i * .08)])];
  };
  const body = () => S.blob([
    { id: 'neck', say: 'Neck', hint: 'It widens into the chest.', P: [[N[0] + 2, N[1] + 4, p.nt * sz * .82], [C[0] - D * .2, C[1] - D * .12, p.nt * sz * 1.2]] },
    { id: 'body', say: 'Body', hint: 'Deep at the chest, lifting at the belly, round at the rump.', P: [[C[0], C[1], D], [lerp(C[0], P[0], .5), lerp(C[1], P[1], .5) - (p.back ?? 0) * sz, M], [P[0], P[1], H]] },
    p.hump && { id: 'hump', say: 'Hump over the shoulders', P: [[C[0] + D * .25, C[1] - D * .55, D * .72]] },
    !p.legs && { id: 'fl', say: 'Front leg', hint: 'Shoulder, elbow, wrist, then the foot.', P: nf, k: 7 },
    !p.legs && { id: 'bl', say: 'Back leg', hint: 'A big thigh, then a sharp bend at the hock.', P: nb, k: 7 },
  ], { fill: p.col, z, k: 14 });
  if (p.legs) {
    [['Front leg', nf], ['Back leg', nb]].forEach(([say, c]) => { const h = S.blob([{ id: 'l', say, P: [[c[1][0], c[1][1], ut * .9], ...c.slice(2)] }], { fill: p.legs, z: z + 5 }); fur(S, h, 11, 6, 182); });
  }
  feet(nf, 'Toes'); feet(nb);
  if (p.tail !== 'none') {
    const t = tailP(), end = t[t.length - 1];
    if (p.tail === 'hair') { range(34).forEach(i => { const B = t[0], e = t[4], q = [e[0] + (S.r() - .5) * 34, e[1] + (S.r() - .5) * 22]; line(S, bez([B[0] - 3 + (i % 5), B[1] + (i % 3) * 3], [t[2][0] + (S.r() - .5) * 30 + 8, t[2][1] - 14], q), i ? undefined : 'Flowing tail', 'Long sweeping hairs.', { z: z - 30, w: .7 }); }); }
    else {
      const q = S.blob([{ id: 't', say: 'Tail', hint: 'One smooth curve with some weight.', P: t }], { fill: p.tcol || p.col, z: sit || lie ? z + 14 : z - 8 });
      if (p.coat === 'stripes' || p.coat === 'rosettes' || p.coat === 'spots') range(7).forEach(i => { const u = .34 + .09 * i; patch(S, q, [...bez(q.at('t', u, -1.3), q.at('t', u + .03, 0), q.at('t', u, 1.3)), ...bez(q.at('t', u + .045, 1.3), q.at('t', u + .075, 0), q.at('t', u + .045, -1.3))], '#3b2b26', i ? undefined : 'Rings on the tail', 'Bands all the way round.'); });
      else fur(S, q, 9, p.tail === 'brush' ? 13 : 5, p.tail === 'brush' ? 100 : 140, 'Fur on the tail');
      if (p.tail === 'brush') { S.tint(q, ell(end[0], end[1], 24 * sz, 20 * sz), '#fbf3e6'); tufts(S, q, 5, 9 * sz, 'Fluffy edge'); }
      if (p.tail === 'tuft') mane(S, { maneL: 24 * sz }, [[end[0], end[1], 150], [end[0], end[1], 190]], z + 1, p.maneC || '#4a372f');
    }
  }
  const h = body();
  /* colour areas first, then markings, then fur */
  if (p.belly) S.tint(h, loop([[C[0] - D * 1.6, C[1] - D * .2], [C[0] - D * .2, C[1] + D * .35], [lerp(C[0], P[0], .5), lerp(C[1], P[1], .5) + M * .55], [P[0] - H * .2, P[1] + H * .7], [P[0] - H * .4, G], [C[0] - D * 1.7, G]]), p.belly);
  if (p.coat === 'panda') { patch(S, h, loop([[C[0] - D * .5, C[1] - D * 1.3], [C[0] + D * .65, C[1] - D * .9], [C[0] + D * .35, C[1] + D * .5], [C[0] + D * .6, G + 20], [C[0] - D * 1.4, G + 20], [C[0] - D * .9, C[1]]]), '#2f2a30', 'Black shoulder band and front legs', 'A broad strap over the shoulders.'); patch(S, h, loop([[P[0] - H * .2, P[1] + H * .45], [P[0] + H * .9, P[1] + H * .2], [P[0] + H * 1.3, G + 20], [P[0] - H * 1.8, G + 20]]), '#2f2a30', 'Black back legs', 'Fill the legs dark.'); }
  if (p.socks) [nf, nb].forEach((c, i) => patch(S, h, ell(c[3][0] + 4, c[3][1] - 12 * sz, 17 * sz, 26 * sz), p.socks, i ? undefined : 'Dark socks', 'Colour the lower legs.'));
  if (p.blaze) patch(S, h, loop([[P[0] + H * .3, P[1] - H], [P[0] + H * 1.2, P[1] - H * .2], [P[0] + H * .5, P[1] + H * .5], [P[0] + H * .1, P[1] - H * .2]]), p.blaze, 'Pale rump patch', 'A soft shape at the back.');
  if (p.coat !== 'panda') marks(S, p, h, 'body', { sz, legY: lie || sit ? 0 : G - lg * .68 });
  else fur(S, h, 10, 7, 120);
  const inB = q => within(h.loops, q[0], q[1]);
  if (!lie) { line(S, bez([C[0] - D * .35, C[1] - D * .45], [C[0] + D * .8, C[1] + D * .1], [C[0] + D * .1, C[1] + D * .9]).filter(inB), 'Shoulder muscle', 'A soft curve.', { on: h, w: .7 }); line(S, bez([P[0] - H * .1, P[1] - H * .75], [P[0] - H * 1.1, P[1] + H * .1], [P[0] - H * .45, P[1] + H * .95]), 'Thigh muscle', 'A matching curve at the back.', { on: h, w: .7 }); }
  else line(S, ell(P[0] - H * .1, P[1] + H * .1, H * .8, H * .75, 0, 230, 210), 'Folded thigh', 'A big curve for the haunch.', { on: h, w: .9 });
  if (p.coat === 'curls' || p.coat === 'shaggy') tufts(S, h, p.coat === 'curls' ? 4 : 5, p.coat === 'curls' ? 6 : 14, p.coat === 'curls' ? 'Woolly edge' : 'Hair hanging off the edge', { lean: p.coat === 'curls' ? 70 : 40 });
  else tufts(S, h, 11, 6 * sz, 'Tufts of fur along the edge', { keep: q => q[1] < C[1] + D * .9 && p.coat !== 'wrinkles' });
  if (p.mane === 'crest') { const a = [N[0] + p.hr * sz * .35, N[1] - p.hr * sz * .8], b = [C[0] + D * .35, C[1] - D * .86]; if (pose !== 'graze' || true) mane(S, { maneL: p.maneL * sz }, range(10).map(i => { const q = bez(a, [lerp(a[0], b[0], .6) + 6, lerp(a[1], b[1], .4) - 6], b, 9)[i]; return [q[0], q[1], 128]; }), z + 8, p.maneC); }
  if (p.mane === 'ruff') mane(S, { maneL: p.maneL * sz * .9 }, range(8).map(i => [lerp(N[0] + 12, C[0] + 6, i / 7), lerp(N[1] + 8, C[1] + D * .3, i / 7), 158]), z + 3, p.maneC);
  if (p.mane === 'beard') mane(S, { maneL: p.maneL * sz }, range(7).map(i => [lerp(N[0] - 6, C[0], i / 6), lerp(N[1] + p.hr * sz * .7, C[1] + D * .75, i / 6), 182]), z + 3, p.maneC);
  [front(2, 22 * sz), back(3, 18 * sz)].forEach((c, i) => {
    if (lie && i) return;
    const fc = lie ? c.map(([x, y, r]) => [x - 14, y - 12, r]) : c;
    const hh = S.blob([{ id: 'l', say: i ? 'Far back leg' : 'Far front leg', hint: 'Behind the body, a little darker.', P: fc }], { fill: dark(p.coat === 'panda' ? '#4a4248' : legCol), z: z - 40 });
    if (p.coat === 'stripes' || p.coat === 'zebra') range(6).forEach(k => patch(S, hh, [...bez(hh.at('l', .25 + k * .12, -1.3), hh.at('l', .29 + k * .12, 0), hh.at('l', .25 + k * .12, 1.3)), ...bez(hh.at('l', .3 + k * .12, 1.3), hh.at('l', .34 + k * .12, 0), hh.at('l', .3 + k * .12, -1.3))], '#3b2b26', k ? undefined : 'Stripes on the far legs', ''));
    else fur(S, hh, 12, 6, 182, 'Fur on the far legs');
    feet(fc, undefined, true);
  });
  return { C, P, N };
}
/* head seen from the front */
function faceHead(S, p, x, y, sz, z) {
  const r = p.hr * sz * 1.08, trunk = p.nose === 'trunk', col = p.face || p.col, big = p.eyeS ? p.eyeS * 1.1 : .17;
  const longF = p.foot === 'hoof';
  const my = y + r * (longF ? 1.15 : .48), mw = r * (longF ? .46 : .56), mh = r * (longF ? .5 : .42);
  if (p.horn === 'rhino') { shape(S, loop([[x - r * .34, y + r * .75], [x - r * .1, y - r * .15], [x + r * .02, y - r * .55], [x + r * .16, y - r * .05], [x + r * .34, y + r * .75]]), '#cfc2ad', 'Front horn', 'A tall cone.', { z: z + 56 }); }
  if (!trunk) {
    if (longF) [-1, 1].forEach(s => line(S, ell(x + s * mw * .48, my + mh * .1, mw * .2, mw * .3, s * 28), s < 0 ? 'Nostrils' : undefined, 'Two tilted ovals.', { z: z + 52 }));
    else { shape(S, loop([[x - r * .24, my - mh * .5], [x, my - mh * .66], [x + r * .24, my - mh * .5], [x + r * .12, my - mh * .05], [x, my + mh * .08], [x - r * .12, my - mh * .05]]), p.nose, 'Nose', 'A rounded triangle.', { z: z + 52 }); [-1, 1].forEach(s => line(S, ell(x + s * r * .11, my - mh * .34, r * .05, r * .04), s < 0 ? 'Nostrils' : undefined, '', { z: z + 53 })); }
    line(S, seg([x, my + mh * (longF ? .5 : .08)], [x, my + mh * (longF ? .7 : .42)]), 'Mouth', 'A short line down, then two curves.', { z: z + 52 });
    [-1, 1].forEach(s => line(S, bez([x, my + mh * (longF ? .7 : .42)], [x + s * mw * .34, my + mh * .86], [x + s * mw * .66, my + mh * .42]), undefined, '', { z: z + 52 }));
    if (p.whisk) [-1, 1].forEach(s => range(6).forEach(i => { const q = [x + s * r * (.2 + (i % 3) * .1), my + (i < 3 ? 0 : mh * .26)]; S.dots([q], { z: z + 54, w: 1.1, say: i || s > 0 ? undefined : 'Whisker spots' }); line(S, bez(q, [q[0] + s * r * .62, q[1] - 6 + i * 2], [q[0] + s * r * 1.1, q[1] + i * 7 - 6]), i || s > 0 ? undefined : 'Whiskers', 'Long, fine curves.', { z: z + 55, w: .45 }); }));
  }
  [-1, 1].forEach(s => {
    const ex = x + s * r * (longF ? .66 : .43), ey = y - r * .08;
    eye(S, ex, ey, r * big, p.iris, { z: z + 44, pupil: p.pupil, say: s < 0 ? 'Eye' : 'Other eye' });
    if (p.tear) line(S, bez([ex - s * r * .14, ey + r * .14], [x + s * r * .2, y + r * .2], [x + s * r * .34, my + mh * .1]), s < 0 ? 'Tear lines' : undefined, 'Bold black curves.', { z: z + 45, w: 2.6 });
  });
  if (p.tusk) [-1, 1].forEach(s => S.limb([[x + s * r * .34, y + r * .9], [x + s * r * .72, y + r * 1.75], [x + s * r * 1.12, y + r * 1.9]], 10 * sz, '#f4ecd8', s < 0 ? 'Tusks' : undefined, 'Curving out and up.', { end: .15, z: z + 46 }));
  horns(S, p, [x, y - r * .1], r, true, z);
  if (p.ear !== 'none') [-1, 1].forEach(s => ear(S, p, x + s * r * (p.ear === 'fan' ? .8 : .66), y - r * (p.ear === 'fan' ? .1 : .66), p.ear === 'fan' ? s * 90 : s * (p.earAngF ?? (longF ? 66 : 32)), p.es * sz * (p.ear === 'fan' ? 1.45 : 1.08), col, false, z - 4));
  const parts = [{ id: 'skull', say: 'Head', hint: longF ? 'Wide at the forehead.' : 'A wide, round shape.', P: longF ? [[x, y - r * .14, r * .9], [x, y + r * .4, r * .66], [x, my, mw * 1.04]] : [[x - r * .14, y, r * .92], [x + r * .14, y, r * .92]] }];
  if (!longF) parts.push({ id: 'muzzle', say: 'Chin', P: [[x - r * .12, my + mh * .1, mw * .86], [x + r * .12, my + mh * .1, mw * .86]] });
  if (trunk) parts.push({ id: 'trunk', say: 'Trunk', hint: 'Straight down the middle, with a curl.', P: [[x, y + r * .3, r * .44], [x, y + r * 1.35, r * .3], [x + r * .08, y + r * 2.2, r * .2], [x + r * .55, y + r * 2.5, r * .16]] });
  const h = S.blob(parts, { fill: col, k: 10, z: z + 2 });
  if (trunk) range(14).forEach(i => { const t = .2 + .78 * i / 14; S.ln(bez(h.at('trunk', t, -1), h.at('trunk', t + .04, 0), h.at('trunk', t, 1)), { on: h, w: .55, say: i ? undefined : 'Rings on the trunk', hint: '' }); });
  if (p.muzzleC) S.tint(h, loop([[x, my - mh * .8], [x + mw * 1.3, my + mh * .2], [x, my + mh * 1.3], [x - mw * 1.3, my + mh * .2]]), p.muzzleC);
  if (p.chin) [-1, 1].forEach(s => S.tint(h, ell(x + s * r * .55, y + r * .55, r * .52, r * .34, s * 30), p.chin));
  if (p.coat === 'panda') [-1, 1].forEach(s => patch(S, h, ell(x + s * r * .45, y - r * .04, r * .24, r * .34, s * 38), '#2f2a30', s < 0 ? 'Black eye patches' : undefined, 'Tilted ovals.'));
  else if (p.coat === 'zebra') range(9).forEach(i => [-1, 1].forEach(s => { const yy = y - r * .8 + i * r * .24; patch(S, h, [...bez([x + s * 3, yy + r * .1], [x + s * r * .4, yy], [x + s * r * 1.2, yy - r * .34]), ...bez([x + s * r * 1.2, yy - r * .2], [x + s * r * .4, yy + r * .13], [x + s * 3, yy + r * .1])], '#2f2a30', i || s > 0 ? undefined : 'Face stripes', 'V shapes down the nose.'); }));
  else marks(S, p, h, 'face', { x, y, sz });
  [-1, 1].forEach(s => line(S, bez([x + s * r * .14, y - r * .1], [x + s * r * .2, y + r * .2], [x + s * mw * .52, my - mh * (longF ? .3 : .55)]), s < 0 ? 'Sides of the nose' : undefined, 'Two gentle lines.', { on: h, w: .6 }));
  if (p.mane === 'ruff') range(2).forEach(k => mane(S, { maneL: p.maneL * sz * (k ? 1.25 : .9) }, range(24).map(i => { const g = i * 15 + k * 7, q = polar(x, y + r * .1, g, r * (.92 + k * .2)); return [q[0], q[1], g + (g > 180 ? -16 : 16)]; }), z - 12 - k * 10, k ? dark(p.maneC, .18) : p.maneC));
  else if (p.foot === 'paw') tufts(S, h, 5, 8 * sz, 'Ruff of cheek fur', { lean: 24, keep: q => q[1] > y - r * .2 });
  return h;
}
function portrait(S, p, sideways) {
  const x = 250, y = 190, k = 118 / Math.max(p.hr, 24) * (p.foot === 'hoof' ? .72 : .82), sz = k;
  S.guide(x, y, p.hr * sz, p.hr * sz, 'the head');
  const r = p.hr * sz;
  if (sideways) headSide(S, p, x, y, -6, sz, 40); else faceHead(S, p, x, y, sz * .92, 40);
  const bx = sideways ? x + r * 1.05 : x, by = y + r * (p.foot === 'hoof' && !sideways ? 2.1 : 1.6);
  const h = S.blob([{ id: 'neck', say: 'Neck and shoulders', hint: 'Wide at the bottom of the page.', P: sideways ? [[x + r * .2, y + r * .2, r * .8], [bx + r * .2, by, r * 1.1], [bx + r * .4, by + r * .5, r * 1.2]] : [[x, y + r * .5, r * .72], [bx - r * .5, by, r * .9], [bx + r * .5, by, r * .9]] }], { fill: p.col, z: 0, ground: by + r * .8 });
  if (p.belly) S.tint(h, ell(sideways ? x - r * .1 : x, by + r * .2, r * .7, r * 1.2), p.belly);
  if (p.coat !== 'panda') marks(S, p, h, 'body', { sz: 1 }); else { S.tint(h, ell(bx, by + r * .6, r * 2, r * .9), '#2f2a30'); fur(S, h, 10, 8, 175); }
  if (p.mane === 'crest') mane(S, { maneL: p.maneL * sz * .9 }, range(12).map(i => sideways ? [x + r * (.45 + i * .1), y - r * (.82 - i * .17), 118] : [x + (i - 5.5) * r * .07, y - r * .92, (i - 5.5) * 5 + 8]), sideways ? 8 : 60, p.maneC);
  if (p.mane === 'ruff' && sideways) mane(S, { maneL: p.maneL * sz }, range(12).map(i => [x + r * (.55 + i * .03), y - r * .5 + i * r * .18, 120 + i * 4]), 4, p.maneC);
  if (p.mane === 'beard') mane(S, { maneL: p.maneL * sz }, range(8).map(i => [x + (i - 3.5) * r * .14 - (sideways ? r * .6 : 0), y + r * (sideways ? .95 : 1.62), 180 + (i - 3.5) * 5]), 70, p.maneC);
  tufts(S, h, 9, 9, 'Soft edge');
}
/* ten ways to draw a four-legged animal */
function quadScene(S, p, v) {
  if (v === 7) return portrait(S, p, false);
  if (v === 8) return portrait(S, p, true);
  if (v === 9) {
    const n = S.items.length; quad(S, p, 'stand', { sz: 1 });
    const m = S.items.length, kp = { ...p, hr: p.hr * 1.22, ml: p.ml * .75, lg: p.lg * .92, horn: null, tusk: false, mane: p.mane === 'crest' ? 'crest' : null, maneL: (p.maneL || 0) * .5, es: p.es * 1.1, eyeS: (p.eyeS || .17) * 1.15 };
    quad(S, kp, 'walk', { sz: .5, bare: true });
    S.items.slice(m).forEach(q => { q.z += F; }); S.turn(m, ([x, y]) => [x - 62, y + 12]);
    return;
  }
  quad(S, p, ['stand', 'walk', 'run', 'graze', 'alert', p.nosit ? 'alert' : 'sit', 'lie'][v], { face: v === 4 });
  if (v === 5 && p.nosit) S.turn(0, ([x, y]) => [500 - x, y]);
  if (v === 1 || v === 6) S.turn(0, ([x, y]) => [500 - x, y]);
  if (v === 3) range(16).forEach(i => { const x = 90 + i * 21 + S.r() * 10; line(S, bez([x, GYA + 14], [x + 2, GYA + 2], [x + (S.r() - .5) * 16, GYA - 8 - S.r() * 10]), i ? undefined : 'Grass', 'Quick upward flicks.', { z: F, w: .7 }); });
}
/* ---------------- birds ---------------- */
function branch(S, y, x0 = 110, x1 = 400) {
  const h = S.blob([{ id: 'b', say: 'Branch', hint: 'A slightly knobbly log.', P: [[x0, y + 18, 9], [(x0 + x1) / 2, y + 12, 12], [x1, y + 4, 7]] }, { id: 't', say: 'Twig', P: [[x1 - 70, y + 10, 6], [x1 - 40, y - 22, 3]] }], { fill: '#9b7455', z: -200 });
  range(22).forEach(i => { const t = .03 + .9 * i / 22; S.ln(bez(h.at('b', t, -.6 + (i % 4) * .4), h.at('b', t + .03, -.5 + (i % 3) * .4), h.at('b', t + .07, -.6 + (i % 4) * .4)), { on: h, w: .55, say: i ? undefined : 'Bark', hint: 'Broken lines along the wood.' }); });
  [[x1 - 40, y - 22, 40], [x1 - 48, y - 14, -55], [x1, y + 2, 70]].forEach(([a, b, g], i) => S.leafAt(a, b, g, 38, 19, { sv: 3, say: i ? undefined : 'Leaves' }));
}
const feather = (S, x, y, a, L, W, fill, say, z, shaft = true) => { const it = shape(S, petal(x, y, a, L, W, { a: .5, b: .55, bend: 5 }), fill, say, 'A long rounded feather.', { z }); if (shaft) { S.ln(seg(axisAt(x, y, a, L, 5, .08), axisAt(x, y, a, L, 5, .82)), { on: it, w: .45, say: say && 'Shafts of the feathers', hint: 'A line down the middle of each.' }); } return it; };
/* a folded wing: rows of small feathers, then long flight feathers */
function foldWing(S, p, x, y, a, L, W, z) {
  const P = (u, v) => { const q = polar(x, y, a, u * L); return polar(q[0], q[1], a - 90, v * W); };
  [[0, .06, 4, .17], [1, .17, 5, .2], [2, .31, 5, .25]].forEach(([row, u, n, len]) => range(n).forEach(i => { const v = (i - (n - 1) / 2) * (.88 / n) * (1 - row * .03) + .02, q = P(u + Math.abs(v) * .06, v); feather(S, q[0], q[1], a + v * 8, L * len, W / n * 1.35, p.cov[row], row === 0 && i === 0 ? 'Small wing feathers' : undefined, z - row * 2 - i * .05, row === 2); }));
  range(5).forEach(i => { const q = P(.4, (i - 2) * .14); feather(S, q[0], q[1], a + (i - 2) * 2.5, L * (.36 + i * .025), W * .2, i % 2 ? p.wing : dark(p.wing, .1), i ? undefined : 'Middle wing feathers', z - 8 - i * .1); });
  range(5).forEach(i => { const q = P(.5, -.3 + i * .11); feather(S, q[0], q[1], a - 4 + i * 2.4, L * (.66 - i * .05), W * .16, p.flight, i ? undefined : 'Long flight feathers', z - 12 - i * .1); });
}
/* an open wing: shoulder at x,y reaching out to side s */
function openWing(S, p, x, y, s, k, up, z) {
  const E = [x + s * 66 * k, y - up * k], T = [x + s * 140 * k, y - up * .55 * k];
  const lead = spline([[x, y - 12], E, T], 20), at = t => lead[Math.round(t * (lead.length - 1))];
  [0, 1, 2].forEach(row => range(12 - row).forEach(i => { const q = at(.02 + i / (13 - row) * .94); feather(S, q[0], q[1] + 4 + row * 11 * k, 180 - s * (6 + i * 3), (18 + row * 8) * k, 13 * k, p.cov[row], row === 0 && !i ? 'Rows of small wing feathers' : undefined, z - row * 3 - i * .05, row > 0); }));
  range(9).forEach(i => { const q = at(.05 + i * .065); feather(S, q[0], q[1] + 18 * k, 180 - s * (4 + i * 4), (66 + i * 2) * k, 15 * k, i % 2 ? p.wing : dark(p.wing, .1), i ? undefined : 'Inner flight feathers', z - 12 - i * .1); });
  range(8).forEach(i => { const q = at(.66 + i * .048); feather(S, q[0], q[1] + 6 * k, 180 - s * (44 + i * 9), (78 - Math.abs(i - 3) * 6) * k, 12 * k, p.flight, i ? undefined : 'Wing-tip fingers', z - 14 - i * .1); });
  S.limb([[x, y - 6], E, T], 11 * k, p.cov[0], 'Front edge of the wing', 'One bent bone shape.', { end: .3, z: z + 2 });
}
function beakSide(S, p, x, y, r, open, z) {
  const t = p.beak, L = p.bl * r, c = p.beakC, P = (u, v) => [x - u * L, y + v * r];
  const up = (pts, say, hint, fill = c) => shape(S, loop(pts), fill, say, hint, { z });
  const gap = open ? .34 : 0;
  if (t === 'hook') { up([P(-.05, -.42), P(.55, -.4 - gap * .4), P(.95, -.14 - gap), P(1.02, .42 - gap), P(.8, .14 - gap), P(.4, .12 - gap * .4), P(-.05, .14)], 'Hooked upper beak', 'It curves down to a sharp point.'); up([P(-.02, .18), P(.4, .18 + gap * .6), P(.72, .24 + gap), P(.35, .48 + gap), P(-.02, .5)], 'Lower beak', 'A smaller scoop underneath.', dark(c, .1)); }
  else if (t === 'toucan') { const h = up([P(-.02, -.62), P(.45, -.7 - gap * .2), P(.85, -.45 - gap), P(1.02, .2 - gap), P(.7, .05 - gap), P(.3, .02), P(-.02, .08)], 'Huge upper beak', 'Longer than the head, with a curved top.'); S.tint(h, ell(...P(1, -.1), L * .22, r * .5), '#d8452f'); range(9).forEach(i => S.ln([P(.12 + i * .08, .02 - gap * i / 9), P(.14 + i * .08, -.12 - gap * i / 9)], { on: h, w: .7, say: i ? undefined : 'Saw edge', hint: 'Little nicks along the bottom.' })); S.ln(bez(P(.02, -.4), P(.5, -.5), P(.9, -.2 - gap)), { on: h, w: .7, say: 'Ridge along the beak' }); up([P(-.02, .12), P(.4, .12 + gap * .5), P(.9, .2 + gap), P(.5, .5 + gap), P(-.02, .52)], 'Lower beak', '', dark(c, .14)); }
  else if (t === 'macaw') { up([P(-.02, -.66), P(.6, -.62), P(1, -.1), P(.9, .78 - gap), P(.66, .2 - gap), P(.3, .16), P(-.02, .16)], 'Deep curved beak', 'A half circle ending in a hook.', '#eee2cc'); up([P(-.02, .2), P(.44, .22 + gap), P(.6, .48 + gap), P(.3, .66 + gap), P(-.02, .5)], 'Lower beak', '', '#453a42'); }
  else if (t === 'duck') { up([P(-.02, -.28), P(.45, -.16 - gap), P(.92, -.02 - gap), P(1.02, .14 - gap), P(.55, .18 - gap * .5), P(-.02, .18)], 'Flat bill', 'Long and rounded at the tip.'); line(S, ell(...P(.4, -.04 - gap * .5), 4, 2), 'Nostril', '', { z: z + 1 }); up([P(-.02, .22), P(.5, .22 + gap * .6), P(.92, .2 + gap), P(.55, .36 + gap), P(-.02, .38)], 'Lower bill', '', dark(c, .14)); }
  else if (t === 'flamingo') { const h = up([P(-.02, -.34), P(.36, -.26), P(.72, .02), P(.82, .9), P(.56, .58), P(.3, .24), P(-.02, .24)], 'Bent bill', 'Out, then sharply down.', '#f2e4d8'); S.tint(h, ell(...P(.85, .6), L * .4, r * .7), '#3b3138'); line(S, bez(P(0, -.02), P(.5, -.02), P(.72, .62)), 'Line of the mouth', '', { z: z + 1 }); }
  else { const k = t === 'dagger' ? .2 : .26; up([P(-.02, -k), P(.5, -k * .6 - gap), P(1, .02 - gap * 1.2), P(.5, .06 - gap * .4), P(-.02, .06)], 'Upper beak', 'A sharp, pointed wedge.'); up([P(-.02, .1), P(.5, .1 + gap), P(.88, .08 + gap * 1.2), P(.45, k + .1 + gap), P(-.02, k + .1)], 'Lower beak', '', dark(c, .12)); }
}
function legs(S, p, x, y, foot, grip, z) {
  [[0, 'Leg', p.legC], [20, 'Far leg', dark(p.legC)]].forEach(([dx, say, c], k) => {
    const zz = z - k * 260 + (k ? 0 : 0), a = [x + dx, y], b = [x + dx + p.ll * .12, lerp(y, foot, .55)], c2 = [x + dx - 2, foot - 5];
    const l = S.limb([a, b, c2], p.lw, c, say, 'Two thin lines with a bend in the middle.', { sharp: true, z: k ? -100 : z });
    range(Math.max(3, p.ll / 9 | 0)).forEach(i => { const t = (i + .5) / Math.max(3, p.ll / 9 | 0), q = [lerp(b[0], c2[0], t), lerp(b[1], c2[1], t)]; S.ln([[q[0] - p.lw / 2, q[1]], [q[0] + p.lw / 2, q[1] + 1.5]], { on: l, w: .45, say: i || k ? undefined : 'Scales on the legs', hint: 'Little bands.' }); });
    const toes = p.web ? [[-30, 5], [-22, 12], [-8, 13]] : [[-20, grip ? 10 : 4], [-10, grip ? 14 : 8], [14, grip ? 12 : 5]];
    if (p.web) shape(S, [...seg(c2, [c2[0] - 30, foot + 5]), ...bez([c2[0] - 30, foot + 5], [c2[0] - 14, foot + 4], [c2[0] - 6, foot + 14]), ...seg([c2[0] - 6, foot + 14], c2)], c, k ? undefined : 'Webbed foot', 'A fan between the toes.', { z: k ? -105 : z + 1 });
    toes.forEach(([u, v], i) => { const tip = [c2[0] + u, foot + v]; const t = S.limb([c2, [c2[0] + u * .65, foot + v * .25], tip], p.lw * .72, c, i || k ? undefined : 'Toes', 'Curled round what it stands on.', { z: k ? -110 - i : z + 4 + i }); line(S, bez(tip, [tip[0] + Math.sign(u) * 4, tip[1] + 1], [tip[0] + Math.sign(u) * 4.5, tip[1] + 7]), i || k ? undefined : 'Claws', 'Small hooks.', { z: k ? -99 : z + 9, w: 1.3 }); });
  });
}
function plumage(S, p, on, gap, keep, say = 'Body feathers') {
  scatter(S, on, gap, keep).forEach((q, i) => S.ln(ell(q[0], q[1], gap * .42, gap * .34, -22, 92, 176), { on, w: .45, say: i ? undefined : say, hint: 'Little scoops in overlapping rows.' }));
}
function birdBody(S, p, o = {}) {
  const sz = o.sz || 1, stand = o.ground, by = o.y ?? 250, x = 252, tilt = o.tilt ?? p.tilt, bl = p.body * sz, bw = p.bw * sz, hr = p.head * sz;
  const chest = polar(x, by, -tilt, bl * .5), tailB = polar(x, by, 180 - tilt, bl * .52);
  const neck = p.neck * sz, H = o.head || (neck > 30 ? [chest[0] - neck * .34, chest[1] - neck] : polar(chest[0], chest[1], -tilt * .6, hr * .75 + neck));
  const foot = by + bw + p.ll * sz;
  S.guide(x, by, bl * .62, bw, 'the body'); S.guide(H[0], H[1], hr, hr, 'the head');
  const back = o.lookBack, hx = H[0], hy = H[1];
  const n0 = S.items.length;
  const eyeAt = [hx - hr * .22, hy - hr * .18];
  eye(S, eyeAt[0], eyeAt[1], hr * (p.eyeS || .2), p.iris, { open: .95, z: 900 });
  line(S, ell(eyeAt[0], eyeAt[1], hr * (p.eyeS || .2) * 1.55, hr * (p.eyeS || .2) * 1.45), 'Ring round the eye', 'A second circle outside the first.', { z: 899, w: .55 });
  beakSide(S, p, hx - hr * .86, hy + hr * .02, hr, o.open, 850);
  if (p.crest) range(5).forEach(i => feather(S, hx - hr * .1 + i * 4, hy - hr * .82, 40 + i * 14, hr * (1.5 - i * .12), hr * .36, p.crest, i ? undefined : 'Crest feathers', 870 - i));
  const h = S.blob([{ id: 'h', say: 'Head', hint: 'A round head.', P: [[hx, hy, hr], [hx + hr * .2, hy + hr * .14, hr * .9]] }], { fill: p.headC, z: 40 });
  if (p.cheek) patch(S, h, ell(hx - hr * .2, hy + hr * .24, hr * .6, hr * .46, -16), p.cheek, 'Cheek patch', 'An oval under the eye.');
  if (p.mask) patch(S, h, loop([[hx - hr * 1.3, hy - hr * .2], [hx - hr * .2, hy - hr * .52], [hx + hr * 1.2, hy - hr * .06], [hx + hr * .2, hy + hr * .2], [hx - hr * 1.2, hy + hr * .26]]), p.mask, 'Stripe through the eye', 'A band from beak to nape.');
  if (p.facelines) range(5).forEach(i => S.ln(bez([hx - hr * .95, hy + hr * (i * .16 - .1)], [hx - hr * .4, hy + hr * (.1 + i * .14)], [hx + hr * .1, hy + hr * (.12 + i * .13)]), { on: h, w: .5, say: i ? undefined : 'Fine face lines', hint: 'Thin curved rows of tiny feathers.' }));
  plumage(S, p, h, 8.5, q => Math.hypot(q[0] - eyeAt[0], q[1] - eyeAt[1]) > hr * .46, 'Head feathers');
  tufts(S, h, 8, 5 * sz, 'Soft edge to the head', { keep: q => q[0] > hx - hr * .2 && q[1] < hy + hr * .3 });
  if (back) { const m = new Set(S.items.slice(n0)); const k = S.items.findIndex(q => m.has(q)); S.turn(k, ([u, v]) => [2 * hx - u, v]); }
  const shoulder = polar(x, by, -tilt, bl * .26);
  if (o.wings === 'open') { openWing(S, p, shoulder[0] + 10, shoulder[1] - 4, 1, sz * p.ws, o.up ?? 40, -20); openWing(S, p, shoulder[0] - 14, shoulder[1] - 4, -1, sz * p.ws, o.up ?? 40, -60); }
  else foldWing(S, p, shoulder[0] + 4, shoulder[1] - bw * .12, 180 - tilt, bl * p.wl, bw * 1.3, 20);
  range(7).forEach(i => feather(S, tailB[0] + (i - 3) * 2.5 * sz, tailB[1] - 8 + Math.abs(i - 3), 180 - tilt + (i - 3) * p.fan + (p.lift || 0), p.tail * sz * (1 - Math.abs(i - 3) * .07), 15 * sz, i % 2 ? p.tailC : dark(p.tailC, .1), i ? undefined : 'Tail feathers', -90 - Math.abs(i - 3)));
  const b = S.blob([{ id: 'b', say: 'Body', hint: 'An egg shape, tipped up at the front.', P: [[chest[0], chest[1], bw * .84], [x, by, bw], [tailB[0], tailB[1], bw * .42]] }, { id: 'n', say: 'Neck', hint: neck > 30 ? 'A long S shape.' : 'A short join.', P: neck > 30 ? [[hx + hr * .2, hy + hr * .2, hr * .62], [hx + neck * .42, hy + neck * .34, hr * .52], [hx + neck * .04, hy + neck * .72, hr * .56], [chest[0], chest[1], bw * .46]] : [[hx + hr * .1, hy + hr * .2, hr * .8], [chest[0], chest[1], bw * .66]] }], { fill: p.col, z: -100 });
  if (p.breast) patch(S, b, loop([[chest[0] - bw * 1.6, chest[1] - bw], [chest[0] - bw * .1, chest[1] - bw * .5], [x - bw * .1, by + bw * .16], [tailB[0] - bw * .1, tailB[1] + bw * .2], [x, by + bw * 2], [chest[0] - bw * 1.7, by + bw]]), p.breast, 'Breast colour', 'Colour the whole front.');
  plumage(S, p, b, 12);
  tufts(S, b, 9, 7 * sz, 'Feathers breaking the outline', { keep: q => q[1] > by - bw * .2 && q[0] < x + bw });
  if (o.fly) range(2).forEach(i => range(3).forEach(j => S.limb([[tailB[0] - 10 + i * 14, tailB[1] - 4], [tailB[0] + 8 + i * 14 + j * 5, tailB[1] + 12 + j * 2]], 3.5, dark(p.legC, i * .2), i || j ? undefined : 'Tucked-up feet', 'Short toes trailing behind.', { z: -80 })));
  else legs(S, p, x - 8, by + bw * .86, foot, !stand, -95);
  return { foot };
}
function owlFront(S, p, o = {}) {
  const sz = o.sz || 1, x = o.x ?? 250, y = o.y ?? 190, R = p.head * sz * 1.7, z = o.z || 0, by = y + R * 1.55;
  const tl = o.tilt || 0;
  S.guide(x, y, R, R * .92, 'the head'); S.guide(x, by, R * .92, R * 1.15, 'the body');
  const ey = y - R * .06;
  [-1, 1].forEach(s => { const ex = x + s * R * .38; eye(S, ex, ey + s * tl, R * (p.eyeS || .2) * 1.05, p.iris, { open: o.sleepy && s ? .4 : .96, z: z + 90, say: s < 0 ? 'Big eye' : 'Other eye' }); });
  shape(S, loop([[x - R * .12, y + R * .1], [x, y + R * .02], [x + R * .12, y + R * .1], [x + R * .05, y + R * .36], [x, y + R * .46], [x - R * .05, y + R * .36]]), p.beakC, 'Hooked beak', 'A narrow diamond pointing down.', { z: z + 92 });
  [-1, 1].forEach(s => line(S, ell(x + s * R * .05, y + R * .13, 2, 1.4), s < 0 ? 'Nostrils' : undefined, '', { z: z + 93 }));
  [-1, 1].forEach(s => {
    const ex = x + s * R * .38;
    const d = shape(S, loop([[x, y - R * .46], [x + s * R * .46, y - R * .62], [x + s * R * .84, y - R * .16], [x + s * R * .7, y + R * .48], [x, y + R * .76]]), p.cheek, s < 0 ? 'Face disc' : 'Other half of the face', 'A heart-shaped half.', { z: z + 60 });
    range(44).forEach(i => { const g = i * 360 / 44, a = polar(ex, ey, g, R * .26), b = polar(ex, ey, g, R * (.36 + S.r() * .2)); S.ln([a, b], { on: d, w: .4, say: i || s > 0 ? undefined : 'Rays round the eyes', hint: 'Very fine lines pointing out from each eye.' }); });
    line(S, bez([ex - R * .24, ey - R * .24], [ex, ey - R * .36], [ex + R * .26, ey - R * .2 + (s < 0 ? 6 : -6)]), s < 0 ? 'Brows' : undefined, '', { z: z + 95 });
  });
  if (p.tufts) [-1, 1].forEach(s => range(5).forEach(i => feather(S, x + s * R * (.5 + i * .05), y - R * .66 + i * 3, s * (20 + i * 9), R * (.62 - i * .06), R * .17, i % 2 ? p.col : dark(p.col, .25), i || s > 0 ? undefined : 'Ear tufts', z + 40 - i)));
  const h = S.blob([{ id: 'h', say: 'Head', hint: 'Broad and round, slightly flat on top.', P: [[x - R * .16, y, R * .9], [x + R * .16, y, R * .9]] }], { fill: p.headC, z: z + 30 });
  plumage(S, p, h, 9, null, 'Speckled head feathers');
  tufts(S, h, 6, 6 * sz, 'Fluffy outline', { keep: q => q[1] < y + R * .4 });
  [-1, 1].forEach(s => { if (o.wings === 'open') openWing(S, p, x + s * R * .62, y + R * 1.02, s, sz * p.ws * 1.05, o.up ?? 34, z + 8); else foldWing(S, p, x + s * R * .68, y + R * .9, 180 - s * 9, R * 2.05, s * R * .66, z + 24); });
  [-1, 1].forEach(s => range(4).forEach(i => { const f = [x + s * R * .28 + (i - 1.5) * 9, by + R * 1.08]; S.limb([[x + s * R * .28, by + R * .86], [f[0], f[1]]], 7 * sz, p.legC, i || s > 0 ? undefined : 'Toes gripping the branch', 'Four short, thick toes.', { z: z + 20 - i * .1 }); line(S, bez([f[0], f[1] + 2], [f[0] + 3, f[1] + 6], [f[0] + 1, f[1] + 10]), i || s > 0 ? undefined : 'Talons', 'Curved hooks.', { z: z + 22, w: 1.4 }); }));
  const b = S.blob([{ id: 'b', say: 'Body', hint: 'An egg hanging under the head.', P: [[x, y + R * .6, R * .72], [x, by - R * .1, R * .88], [x, by + R * .6, R * .5]] }], { fill: p.col, z: z });
  if (p.breast) S.tint(b, ell(x, by + R * .05, R * .66, R * 1.05), p.breast);
  scatter(S, b, 14).forEach((q, i) => { S.ln([[q[0], q[1] - 5], [q[0] + .5, q[1] + 4]], { on: b, w: 1, say: i ? undefined : 'Chest streaks', hint: 'Short dashes in rows.' }); S.ln(bez([q[0] - 4, q[1] - 1], [q[0], q[1] + 2], [q[0] + 4, q[1] - 1]), { on: b, w: .45, say: i ? undefined : 'Bars across the streaks' }); });
  range(5).forEach(i => feather(S, x + (i - 2) * 11 * sz, by + R * .7, 180 + (i - 2) * 9, R * .9, R * .2, i % 2 ? p.tailC : dark(p.tailC, .1), i ? undefined : 'Tail', z - 40 - i));
  return { foot: by + R * 1.08 };
}
function water(S, y, n = 7) { range(n).forEach(i => { const yy = y + i * 9, w = 140 - i * 13, x = 250 + (i % 2 ? 18 : -14); line(S, spline([[x - w, yy], [x - w * .5, yy - 4], [x, yy], [x + w * .5, yy - 4], [x + w, yy]]), i ? undefined : 'Ripples', 'Wavy lines, shorter lower down.', { z: F, w: .7 }); }); }
function ground(S, y) { range(30).forEach(i => { const x = 110 + i * 10 + S.r() * 6; line(S, bez([x, y + 8], [x + 2, y], [x + (S.r() - .5) * 14, y - 6 - S.r() * 7]), i ? undefined : 'Grass', 'Quick flicks.', { z: 2, w: .65 }); }); }
function birdScene(S, p, v) {
  const owl = p.owl, onGround = p.ground, wet = p.water;
  const under = r => { if (wet) water(S, r.foot + 4); else if (onGround) ground(S, r.foot + 8); else branch(S, r.foot - 4); };
  if (v === 7) { /* head portrait */
    if (owl) { owlFront(S, p, { sz: 1.55, y: 220 }); S.items.forEach(q => { q.pts = q.pts; }); return; }
    const q = { ...p, neck: p.neck, ll: p.ll }, n = S.items.length; const r = birdBody(S, q, { sz: 1.6 }); void r;
    const hy = 250; void hy; const top = bbox(S.items.slice(n).filter(i => i.pts.length && !i.guide).flatMap(i => i.pts))[1];
    const cut = top + p.head * 1.6 * 4.6;
    S.items = S.items.filter(i => !i.pts.length || i.guide || bbox(i.pts)[1] < cut); S.steps.forEach(s => { s.items = s.items.filter(i => S.items.includes(i)); });
    return;
  }
  if (owl && [0, 4, 6, 8, 9].includes(v)) {
    if (v === 8) { const a = owlFront(S, p, { sz: .76, x: 190 }); const n = S.items.length; owlFront(S, p, { sz: .62, x: 318, y: 214, z: -500, sleepy: true }); void n; branch(S, a.foot - 4, 90, 420); return; }
    under(owlFront(S, p, { wings: v === 4 ? 'open' : null, tilt: v === 6 ? 9 : 0, sleepy: v === 9 })); return;
  }
  if (v === 4 || v === 5) { const r = birdBody(S, p, { wings: 'open', tilt: v === 5 ? 18 : p.tilt, up: v === 5 ? -10 : 44, fly: v === 5 }); if (v === 4) under(r); else if (wet) water(S, r.foot + 30); else range(3).forEach(i => line(S, spline([[90 + i * 14, 370 + i * 16], [190 + i * 8, 362 + i * 16], [300, 372 + i * 16]]), i ? undefined : 'Air under the wings', 'Long soft lines.', { w: .6 })); return; }
  if (v === 8) { const a = birdBody(S, p, { sz: .86 }); const m = S.items.length; birdBody(S, p, { sz: .7, lookBack: true }); S.turn(m, ([x, y]) => [x + 128, y + 24]); S.items.slice(m).forEach(q => { q.z -= 700; }); under(a); return; }
  const o = [{}, { lookBack: true }, { open: true }, { tilt: p.tilt - 26, head: null }, , , { tilt: Math.min(70, p.tilt + 24) }, , , { sz: .94 }][v] || {};
  const r = birdBody(S, p, o);
  if (v === 2) range(3).forEach(i => line(S, ell(132 - i * 13, 180, 18, 18, 0, 240, 60), i ? undefined : 'Song', 'Little curves in the air.', { z: F }));
  if (v === 9) { wet ? water(S, r.foot + 4) : ground(S, r.foot + 8); } else under(r);
  if (v === 3 || v === 9) S.turn(0, ([x, y]) => [500 - x, y]);
}
/* ---------------- fish ---------------- */
function fish(S, p, o = {}) {
  const sz = o.sz || 1, x = o.x ?? 250, y = o.y ?? 250, L = p.len * sz, D = p.deep * sz, z = o.z || 0, n0 = S.items.length;
  const x0 = x - L / 2, at = (u, v) => [x0 + u * L, y + v * D];
  const top = [at(0, p.nose), at(.08, p.nose - .2), at(.26, -.48), at(.46, -.52), at(.7, -.36), at(.9, -.13), at(1, -.14)];
  const bot = [at(1, .14), at(.9, .13), at(.7, .34), at(.46, .5), at(.24, .44), at(.08, p.nose + .2), at(0, p.nose)];
  const out = [...spline(top, 10), ...spline(bot, 10)];
  const er = D * (p.eyeS || .085);
  const E = at(.13, p.nose - .14);
  eye(S, E[0], E[1], er, p.iris, { open: 1, z: z + 80 });
  line(S, ell(E[0], E[1], er * 1.55), 'Ring round the eye', '', { z: z + 79, w: .6 });
  line(S, bez(at(0, p.nose + .02), at(.05, p.nose + .06), at(.1, p.nose + .02)), 'Mouth', 'A short line back from the snout.', { z: z + 78 });
  line(S, bez(at(.01, p.nose + .06), at(.04, p.nose + .14), at(.09, p.nose + .12)), 'Lower lip', '', { z: z + 78, w: .7 });
  line(S, ell(...at(.07, p.nose - .12), 2 * sz, 1.4 * sz), 'Nostril', '', { z: z + 78 });
  if (p.beard) range(4).forEach(i => line(S, bez(at(.05 + i * .012, p.nose + .12), at(.02 + i * .02, p.nose + .34), at(.08 + i * .03, p.nose + .38)), i ? undefined : 'Barbels', 'Little whiskers by the mouth.', { z: z + 79 }));
  /* side fin in front of the body */
  const fin = (base0, base1, tips, fill, say, zz, rays = 12) => {
    const edge = spline([base0, ...tips, base1], 12), pts = [...edge, ...seg(base1, base0, 8)];
    const f = shape(S, pts, fill, say, 'Draw the outer edge, then join it to the body.', { z: zz });
    range(rays).forEach(i => { const t = (i + .5) / rays, a = [lerp(base0[0], base1[0], t), lerp(base0[1], base1[1], t)], b = edge[Math.round((.04 + .92 * t) * (edge.length - 1))]; S.ln(bez(a, [lerp(a[0], b[0], .5) + 3, lerp(a[1], b[1], .5) + (b[1] > a[1] ? -2 : 3)], b), { on: f, w: .5, say: i ? undefined : 'Fin rays', hint: 'Fine lines fanning from the base.' }); });
    return f;
  };
  const w = p.flow || 1;
  fin(at(.3, .12), at(.33, .28), [at(.44, .08 * w), at(.52, .26), at(.44, .42 * w)], p.finC, 'Side fin', z + 60, 10);
  const head = bez(at(.24, -.42), at(.36, 0), at(.22, .41));
  line(S, head, 'Gill cover', 'A big curve behind the head.', { z: z + 40 });
  line(S, bez(at(.2, -.3), at(.29, .02), at(.17, .3)), 'Inner gill line', '', { z: z + 40, w: .5 });
  if (p.shark) range(5).forEach(i => line(S, bez(at(.26 + i * .028, -.12), at(.28 + i * .028, .04), at(.25 + i * .028, .2)), i ? undefined : 'Gill slits', 'Five short curves.', { z: z + 41 }));
  if (p.teeth) range(8).forEach(i => line(S, [at(.015 + i * .012, p.nose + .03), at(.022 + i * .012, p.nose + .085), at(.028 + i * .012, p.nose + .03)], i ? undefined : 'Teeth', 'Tiny sharp triangles.', { z: z + 79, w: .7 }));
  const b = shape(S, out, p.col, 'Body', 'Top curve first, then the belly.', { z: z + 20 });
  if (p.belly) S.tint(b, loop([at(-.05, p.nose + .05), at(.3, .12), at(.7, .14), at(1.02, .02), at(1, .7), at(0, .8)]), p.belly);
  if (p.bands) p.bands.forEach((u, i) => { const wd = p.bw || .045; patch(S, b, [...bez(at(u - wd, -.7), at(u - wd + .05, 0), at(u - wd, .7)), ...bez(at(u + wd, .7), at(u + wd + .07, 0), at(u + wd, -.7))], p.bandC, i ? undefined : 'Bands', 'Broad stripes from top to bottom.'); });
  if (p.blotch) range(7).forEach(i => { const c = at(.28 + i * .1 + (S.r() - .5) * .06, (i % 2 ? .2 : -.24) + (S.r() - .5) * .2); patch(S, b, loop(range(8).map(j => polar(c[0], c[1], j * 45, D * (.1 + S.r() * .14)))), i % 3 === 2 ? '#3b3138' : p.blotch, i ? undefined : 'Colour patches', 'Irregular islands of colour.'); });
  if (p.stripes) range(p.stripes).forEach(i => { const v = -.34 + i * .68 / p.stripes; S.ln(spline([at(.3, v * .9), at(.6, v), at(.95, v * .25)]), { on: b, w: 1.3, say: i ? undefined : 'Stripes along the side', hint: 'Lines from gill to tail.' }); });
  if (!p.shark) {
    const g = (p.scale || 12) * sz; let row = 0, first = true;
    for (let v = -D * .5; v < D * .5; v += g * .62, row++) for (let u = L * .31 + (row % 2) * g / 2; u < L * .93; u += g) {
      const c = [x0 + u, y + v]; if (!inside(out, c[0] + g * .3, c[1]) || !inside(out, c[0], c[1] + g * .3) || !inside(out, c[0], c[1] - g * .3)) continue;
      S.ln(ell(c[0], c[1], g * .46, g * .4, 0, 20, 140), { on: b, w: .45, say: first ? 'Scales' : undefined, hint: 'Rows of little C shapes, each row shifted over.' }); first = false;
    }
  } else scatter(S, b, 20, q => q[0] > x0 + L * .36).forEach((q, i) => S.ln([q, [q[0] + 4, q[1] + 1]], { on: b, w: .4, say: i ? undefined : 'Rough skin', hint: '' }));
  if (p.dots) scatter(S, b, p.dots, q => q[0] > x0 + L * .24 && q[1] < y + D * .14).forEach((q, i) => patch(S, b, ell(q[0], q[1], 2.4 * sz, 2 * sz), '#3b3138', i ? undefined : 'Spots', 'Small dots on the back.'));
  S.ln(spline([at(.3, -.1), at(.55, -.04), at(.8, .02), at(.98, 0)]), { on: b, w: .6, say: 'Line along the side', hint: 'One faint dotted line down the middle.' });
  if (p.spikes) scatter(S, b, 17, q => q[0] > x0 + L * .28).forEach((q, i) => shape(S, [...seg([q[0] - 2, q[1] + 2], [q[0] + 8 * sz, q[1] - 6 * sz]), ...seg([q[0] + 8 * sz, q[1] - 6 * sz], [q[0] + 3, q[1] + 3])], p.finC, i ? undefined : 'Spines', 'Little thorns all over.', { z: z + 30 }));
  const t = p.tail * sz, Tx = x + L / 2 - 4;
  const TP = (u, v) => [Tx + u * t, y + v * t];
  const shapes = { fork: [TP(.4, -.34), TP(1, -.74), TP(.66, 0), TP(1, .74), TP(.4, .34)], round: [TP(.3, -.46), TP(.86, -.5), TP(1.02, 0), TP(.86, .5), TP(.3, .46)], veil: [TP(.3, -.6), TP(.9, -.9), TP(1.22, -.4), TP(1, -.05), TP(1.4, .42), TP(1.05, .92), TP(.55, .66), TP(.2, .4)], shark: [TP(.42, -.55), TP(.92, -1.02), TP(.62, -.3), TP(.5, .02), TP(.7, .5), TP(.36, .3)] }[p.tailK];
  fin(at(.985, -.13), at(.985, .13), shapes, p.finC, 'Tail fin', z + 5, p.tailK === 'veil' ? 26 : 18);
  const d = p.dorsal;
  if (d === 'shark') fin(at(.4, -.47), at(.6, -.4), [at(.52, -.98), at(.57, -1), at(.57, -.62)], p.finC, 'Tall back fin', z + 4, 6);
  else if (d === 'spiny') { fin(at(.28, -.47), at(.6, -.42), [at(.31, -.86), at(.36, -.68), at(.4, -.9), at(.45, -.68), at(.5, -.86), at(.55, -.6)], p.finC, 'Spiny back fin', z + 4, 9); fin(at(.62, -.41), at(.86, -.19), [at(.68, -.68), at(.82, -.52)], p.finC, 'Second back fin', z + 3, 8); }
  else fin(at(.28, -.47), at(.84, -.2), d === 'sail' ? [at(.46, -1.12), at(.74, -1.34), at(.7, -.86), at(.82, -.5)] : d === 'veil' ? [at(.38, -.9 * w * .7), at(.64, -1.06), at(.96, -.86), at(.94, -.36)] : [at(.38, -.78), at(.56, -.74), at(.76, -.5)], p.finC, 'Back fin', z + 4, 16);
  fin(at(.6, .41), at(.86, .18), d === 'sail' ? [at(.7, .9), at(.8, 1.36), at(.84, .7)] : d === 'veil' ? [at(.62, .98), at(.86, 1.14), at(1.02, .62)] : [at(.68, .72), at(.82, .52)], p.finC, 'Bottom fin', z + 3, 10);
  fin(at(.3, .45), at(.42, .49), d === 'sail' ? [at(.32, .9), at(.36, 1.3), at(.4, .8)] : d === 'veil' ? [at(.3, .86), at(.38, 1.02), at(.48, .76)] : [at(.36, .72), at(.46, .68)], p.finC, 'Belly fin', z + 2, 6);
  if (o.rot || o.curve) { const a = (o.rot || 0) * DEG, c = Math.cos(a), s = Math.sin(a), cv = o.curve || 0; S.turn(n0, ([u, v]) => { const dx = u - x, dy = v - y + cv * Math.min(1.2, Math.abs(u - x) / (L / 2)) ** 2; return [x + dx * c - dy * s, y + dx * s + dy * c]; }); }
  if (o.flip) S.turn(n0, ([u, v]) => [2 * x - u, v]);
}
function weed(S, x, h, n = 3) {
  range(n).forEach(i => { const bx = x + i * 16 - 16, H = h * (1 - i * .18), P = spline([[bx, 420], [bx - 14, 420 - H * .3], [bx + 12, 420 - H * .62], [bx - 6, 420 - H]], 10); const it = S.limb([[bx, 420], [bx - 14, 420 - H * .3], [bx + 12, 420 - H * .62], [bx - 6, 420 - H]], 15, i % 2 ? '#79a96a' : '#5f9060', i ? undefined : 'Seaweed', 'Wavy ribbons.', { end: .15, z: -300 - i }); S.ln(P, { on: it, w: .5, say: i ? undefined : 'Middle of each weed' }); });
}
function bubbles(S, x, y, n = 7) { range(n).forEach(i => { const bx = x + Math.sin(i * 2.1) * 13, by = y - i * 22, r = 3 + (i % 3) * 2.4; line(S, ell(bx, by, r), i ? undefined : 'Bubbles', 'Circles, drifting upwards.', { z: F }); line(S, ell(bx, by, r * .62, r * .62, 0, 290, 60), undefined, '', { z: F, w: .6 }); }); }
function fishScene(S, p, v) {
  const o = [{}, { flip: true, rot: -4 }, { rot: 22 }, { rot: -24 }, { curve: 22 }][v];
  if (o) { fish(S, p, o); if (v === 1) bubbles(S, 396, 200); return; }
  if (v === 5) { fish(S, p, { sz: .74, y: 190, x: 226 }); fish(S, p, { sz: .6, y: 316, x: 290, z: -500, flip: true }); return; }
  if (v === 6) { fish(S, p, { sz: .5, x: 190, y: 170 }); fish(S, p, { sz: .46, x: 322, y: 240, z: -400, rot: 8 }); fish(S, p, { sz: .42, x: 204, y: 322, z: -800, rot: -10 }); return; }
  if (v === 7) { fish(S, p, { sz: .86, y: 224, rot: -8 }); weed(S, 140, 190); weed(S, 372, 240); range(34).forEach(i => { const x = 100 + i * 9.4, y = 424 + (i % 3) * 7; line(S, ell(x, y, 5 + i % 4, 3.5 + i % 3), i ? undefined : 'Pebbles', 'Little ovals along the bottom.', { z: -900 }); }); return; }
  if (v === 8) { fish(S, p, { sz: .9, rot: 12, x: 262 }); bubbles(S, 250 - p.len * .56, 190, 9); weed(S, 390, 200, 2); return; }
  fish(S, p, { sz: .86, y: 214, rot: -30, curve: 14 }); water(S, 372, 6);
  range(16).forEach(k => { const x = 130 + k * 16 + S.r() * 8, y = 362 - Math.abs(Math.sin(k * 1.9)) * 46; line(S, petal(x, y, (k - 8) * 7, 11 + (k % 3) * 4, 7, { a: 1.1, b: .35 }), k ? undefined : 'Splash drops', 'Little teardrops flying up.', { z: F }); });
}
/* ---------------- insects ---------------- */
const CX = 250, CY = 240;
function antennae(S, p, y, z) { [-1, 1].forEach(s => { const e = [CX + s * p.al * .52, y - p.al]; line(S, bez([CX + s * 6, y], [CX + s * p.al * .12, y - p.al * .7], e), s < 0 ? 'Feelers' : undefined, 'Two long curves.', { z, w: 1.1 }); if (p.ant === 'club') shape(S, petal(e[0], e[1], s * 46, 17, 8, { a: .9, b: .4 }), '#3b3138', s < 0 ? 'Knobs on the tips' : undefined, '', { z: z + 1 }); else range(12).forEach(i => { const t = .2 + .78 * i / 12, q = bez([CX + s * 6, y], [CX + s * p.al * .12, y - p.al * .7], e, 40)[Math.round(t * 40)]; [-1, 1].forEach(k => line(S, [q, [q[0] + k * 9 * (1 - t * .5) + s * 4, q[1] - 5 * (1 - t * .5)]], i || s > 0 || k > 0 ? undefined : 'Feathery barbs', 'Tiny strokes on both sides.', { z, w: .6 })); }); }); }
function butterfly(S, p, o = {}) {
  const k = o.k || 1, cx = CX, cy = CY, close = o.close || 1;
  const n0 = S.items.length;
  const T = (s, [u, v]) => [cx + s * u * k * close, cy + v * k];
  shape(S, ell(cx, cy - 46 * k, 11 * k, 12 * k), p.body, 'Head', 'A small circle.', { z: 100 });
  [-1, 1].forEach(s => shape(S, ell(cx + s * 9 * k, cy - 49 * k, 5 * k), '#2f2a30', s < 0 ? 'Eyes' : undefined, '', { z: 101 }));
  const th = shape(S, ell(cx, cy - 20 * k, 13 * k, 20 * k), p.body, 'Chest', 'An oval below the head.', { z: 99 });
  const ab = shape(S, petal(cx, cy - 4 * k, 180, 92 * k, 19 * k, { a: .4, b: .7 }), p.body, 'Tail body', 'A long tapering shape.', { z: 98 });
  range(8).forEach(i => S.ln(bez([cx - 11 * k, cy + (6 + i * 9) * k], [cx, cy + (11 + i * 9) * k], [cx + 11 * k, cy + (6 + i * 9) * k]), { on: ab, w: .6, say: i ? undefined : 'Body segments', hint: 'Curved bands.' }));
  fur(S, th, 6, 6, 180, 'Fuzz on the chest');
  antennae(S, { al: 96 * k, ant: p.ant }, cy - 54 * k, 102);
  [-1, 1].forEach(s => {
    const fore = p.fore.map(q => T(s, q)), hind = p.hind.map(q => T(s, q));
    [[fore, T(s, [8, -24]), 'Top wing', 30, p.c1], [hind, T(s, [8, 2]), 'Bottom wing', 10, p.c2]].forEach(([P, base, say, z, col], w) => {
      const out = loop(P, 14), m = shape(S, out, p.edge, s < 0 ? say : `Other ${say.toLowerCase()}`, 'A broad curved shape joined at the chest.', { z });
      const shrink = out.map(q => [lerp(base[0], q[0], .84), lerp(base[1], q[1], .84)]);
      const inner = patch(S, m, shrink, col, s < 0 ? 'Inner colour' : undefined, 'Follow the edge, leaving a wide border.');
      const nv = w ? 7 : 8, ends = range(nv).map(i => shrink[Math.round((.08 + .84 * i / (nv - 1)) * (shrink.length - 1) * (w ? 1 : 1))]).filter(q => Math.hypot(q[0] - base[0], q[1] - base[1]) > 36 * k);
      ends.forEach((e, i) => { const mid = [lerp(base[0], e[0], .55), lerp(base[1], e[1], .55) - 6 * k]; S.ln(bez(base, mid, e), { on: m, w: 1.5, say: i || s > 0 ? undefined : 'Veins', hint: 'Lines fanning out from the body.' }); if (i % 2 === 0) S.ln(bez([lerp(base[0], mid[0], .9), lerp(base[1], mid[1], .9)], [lerp(mid[0], e[0], .4) + 6 * s, lerp(mid[1], e[1], .4) + 8], [lerp(base[0], e[0], .9) + 4 * s, lerp(base[1], e[1], .9) + 12]), { on: m, w: .8, say: i || s > 0 ? undefined : 'Branching veins' }); });
      for (let i = 0; i < out.length; i += 6) { const q = [lerp(base[0], out[i][0], .92), lerp(base[1], out[i][1], .92)]; if (Math.hypot(q[0] - base[0], q[1] - base[1]) < 45 * k) continue; patch(S, m, ell(q[0], q[1], 2.6 * k, 2.6 * k), p.dot, s < 0 && i < 24 ? 'Dots round the border' : undefined, 'A row of small spots.'); }
      if (p.eye && (w || p.eye2)) { const e = [lerp(base[0], P[2][0], .6), lerp(base[1], P[2][1], .6)]; [[17, '#3b3138'], [13, p.eye], [8, '#8fb7ea'], [4, '#2f2a30']].forEach(([r, c], i) => patch(S, m, ell(e[0], e[1], r * k, r * k), c, i || s > 0 ? undefined : 'Eye spot', 'Circles inside circles.')); }
      scatter(S, inner, 15, q => Math.hypot(q[0] - base[0], q[1] - base[1]) < 58 * k).forEach((q, i) => S.ln(seg(q, [lerp(q[0], base[0], .14), lerp(q[1], base[1], .14)]), { on: m, w: .45, say: i || s > 0 ? undefined : 'Dusting of scales near the body', hint: '' }));
    });
  });
  if (o.rot) { const a = o.rot * DEG, c = Math.cos(a), s = Math.sin(a); S.turn(n0, ([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]); }
}
function dragonfly(S, p, o = {}) {
  const k = o.k || 1, cx = CX, cy = CY, n0 = S.items.length, sp = o.sweep || 0;
  [-1, 1].forEach(s => shape(S, ell(cx + s * 11 * k, cy - 66 * k, 11 * k, 10 * k), p.eyeC, s < 0 ? 'Huge eyes' : undefined, 'Two domes that almost touch.', { z: 101 }));
  [-1, 1].forEach(s => line(S, ell(cx + s * 14 * k, cy - 69 * k, 4 * k, 3 * k, 0, 270, 110), undefined, '', { z: 103 }));
  shape(S, ell(cx, cy - 56 * k, 10 * k, 8 * k), p.body, 'Head', '', { z: 100 });
  const th = shape(S, ell(cx, cy - 34 * k, 14 * k, 22 * k), p.body, 'Chest', 'A sturdy oval.', { z: 99 });
  fur(S, th, 6, 5, 180, 'Bristles');
  range(10).forEach(i => { const s = shape(S, loop([[cx - (8 - i * .4) * k, cy + (-14 + i * 17) * k], [cx + (8 - i * .4) * k, cy + (-14 + i * 17) * k], [cx + (6.5 - i * .35) * k, cy + (4 + i * 17) * k], [cx - (6.5 - i * .35) * k, cy + (4 + i * 17) * k]]), i % 2 ? p.body : p.band, i ? undefined : 'Long segmented body', 'A chain of narrow beads.', { z: 98 - i }); S.ln([[cx, cy + (-12 + i * 17) * k], [cx, cy + (2 + i * 17) * k]], { on: s, w: .5 }); });
  antennae(S, { al: 30 * k, ant: 'club' }, cy - 70 * k, 90);
  [-1, 1].forEach(s => range(3).forEach(i => S.limb([[cx + s * 9 * k, cy + (-50 + i * 12) * k], [cx + s * 30 * k, cy + (-72 + i * 30) * k], [cx + s * 24 * k, cy + (-92 + i * 46) * k]], 3.4 * k, '#3b3138', i || s > 0 ? undefined : 'Bristly legs', 'Thin, bent in the middle.', { sharp: true, z: 80 - i })));
  [-1, 1].forEach(s => [[-42, 82 - sp, 156, 30], [-24, 108 + sp, 146, p.damsel ? 24 : 40]].forEach(([y, a, L, W], w) => {
    const base = [cx + s * 9 * k, cy + y * k], m = shape(S, petal(base[0], base[1], s * a, L * k, W * k, { a: .8, b: .34 }), p.wing, s < 0 ? (w ? 'Back wing' : 'Front wing') : (w ? 'Other back wing' : 'Other front wing'), 'A long, narrow blade with a rounded tip.', { z: 40 - w * 5 });
    const at = (t, v) => axisAt(base[0], base[1], s * a, L * k, 0, t, v * W * k * .5 * s);
    const veins = [-.62, -.3, .02, .34, .66];
    veins.forEach((v, i) => S.ln(spline([at(.02, v * .1), at(.35, v * .72), at(.68, v * .9), at(.96, v * .55)]), { on: m, w: i < 2 ? .9 : .6, say: i || s > 0 || w ? undefined : 'Long veins', hint: 'Lines running from root to tip.' }));
    let first = true; const ext = t => Math.min(1, t * 2.2 + .12);
    range(veins.length - 1).forEach(j => { for (let t = .08 + (j % 2) * .025; t < .93; t += .05) { S.ln([at(t, veins[j] * ext(t) * .98), at(t + .012 * (j % 2 ? -1 : 1), veins[j + 1] * ext(t) * .98)], { on: m, w: .35, say: first && !w && s < 0 ? 'Net of tiny veins' : undefined, hint: 'Short cross lines make little windows.' }); first = false; } });
    patch(S, m, loop([at(.8, -.86), at(.89, -.74), at(.89, -.5), at(.8, -.6)]), '#3b3138', s < 0 && !w ? 'Dark wing mark' : undefined, 'A small block near the tip.');
  }));
  if (o.rot) { const a = o.rot * DEG, c = Math.cos(a), s = Math.sin(a); S.turn(n0, ([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]); }
}
function beetle(S, p, o = {}) {
  const k = o.k || 1, cx = CX, cy = CY, n0 = S.items.length;
  const P = (u, v) => [cx + u * k, cy + v * k];
  const lady = p.kind === 'lady', hw = lady ? 72 : 52, top = lady ? -30 : -18, len = lady ? 140 : 156;
  [-1, 1].forEach(s => shape(S, ell(...P(s * (lady ? 17 : 26), lady ? -72 : -90), 6 * k, 6 * k), '#2f2a30', s < 0 ? 'Eyes' : undefined, '', { z: 101 }));
  [-1, 1].forEach(s => line(S, ell(...P(s * (lady ? 18 : 27), lady ? -74 : -92), 1.8 * k, 1.8 * k), undefined, '', { z: 103 }));
  [-1, 1].forEach(s => {
    const e = P(s * (lady ? 34 : 54), lady ? -104 : -108);
    line(S, spline([P(s * 12, lady ? -80 : -94), P(s * (lady ? 24 : 44), lady ? -100 : -122), e]), s < 0 ? 'Feelers' : undefined, '', { z: 90, w: 1.6 });
    range(4).forEach(i => shape(S, ell(e[0] + s * i * 4 * k, e[1] + (i * 2 - 2) * k, 3.4 * k), '#3b3138', i || s > 0 ? undefined : 'Beads at the tips', '', { z: 91 }));
    if (!lady) { const jaw = p.jaw || 1; S.limb([P(s * 14, -96), P(s * 42, -96 - 46 * jaw), P(s * 32, -96 - 88 * jaw), P(s * 9, -96 - 96 * jaw)], 13 * k, p.dark, s < 0 ? 'Great jaws' : 'Other jaw', 'Curved like antlers.', { end: .25, z: 95 }); [[36, -52, 16], [34, -76, 14]].forEach(([u, v, d]) => S.limb([P(s * u, -96 + (v + 0) * jaw * .9), P(s * (u - d), -96 + v * jaw)], 7 * k, p.dark, s < 0 ? 'Teeth on the jaws' : undefined, '', { end: .15, z: 94 })); }
  });
  const hd = shape(S, ell(...P(0, lady ? -70 : -86), (lady ? 27 : 38) * k, (lady ? 18 : 20) * k), p.dark, 'Head', '', { z: 80 });
  if (lady) [-1, 1].forEach(s => patch(S, hd, ell(...P(s * 12, -76), 6 * k, 5 * k), '#f4efe4', s < 0 ? 'White face spots' : undefined, ''));
  const pr = shape(S, loop([P(-hw * .72, top - 20), P(-hw * .44, top - 50), P(0, top - 56), P(hw * .44, top - 50), P(hw * .72, top - 20), P(hw * .5, top + 3), P(0, top + 8), P(-hw * .5, top + 3)]), p.dark, 'Shield behind the head', 'A wide, rounded collar.', { z: 70 });
  if (lady) [-1, 1].forEach(s => patch(S, pr, ell(...P(s * 38, top - 26), 11 * k, 15 * k, s * -26), '#f4efe4', s < 0 ? 'White shoulder patches' : undefined, ''));
  else scatter(S, pr, 10).forEach((q, i) => S.ln(ell(q[0], q[1], 1.6, 1.6, 0, 0, 260), { on: pr, w: .45, say: i ? undefined : 'Pitted shell', hint: 'Tiny curls.' }));
  [-1, 1].forEach(s => {
    const half = shape(S, loop([P(s * 1.5, top + 8), P(s * hw * .7, top + 4), P(s * hw, top + 34), P(s * hw * .95, top + len * .6), P(s * hw * .6, top + len * .9), P(s * 1.5, top + len), P(s * 1.5, top + len * .5)]), p.col, s < 0 ? 'Left wing case' : 'Right wing case', 'Half of an egg.', { z: 50 });
    S.ln(ell(...P(s * hw * .4, top + len * .42), hw * .34 * k, len * .34 * k, 0, s < 0 ? 270 : 30, 70), { on: half, w: 1.1, say: s < 0 ? 'Shine on the shell' : undefined, hint: 'A curved highlight.' });
    if (lady) p.spots.forEach(([u, v, r], i) => patch(S, half, ell(...P(s * u, v), r * k, r * k), '#2f2a30', i || s > 0 ? undefined : 'Spots', 'Matching on both sides.'));
    range(lady ? 5 : 7).forEach(j => { const u = hw * (.16 + .12 * j); S.ln(spline([P(s * u * .72, top + 14 + j * 2), P(s * u, top + len * .45), P(s * u * .5, top + len * (.93 - j * .03))]), { on: half, w: .4, say: j || s > 0 ? undefined : 'Fine grooves', hint: 'Faint lines following the curve.' }); });
    scatter(S, half, 11).forEach((q, i) => S.dots([q], { z: half.z + .9, w: .8, say: i || s > 0 ? undefined : 'Tiny pits' }));
  });
  [-1, 1].forEach(s => range(3).forEach(i => {
    const a = P(s * hw * .55, -30 + i * 38), b = P(s * (hw + 36), -52 + i * 58), c = P(s * (hw + 50), -26 + i * 66), d = P(s * (hw + 72), -18 + i * 72);
    S.limb([a, b], 10 * k, p.dark, i || s > 0 ? undefined : 'Legs: the thigh', 'Thick, from under the shell.', { z: 20 }); S.limb([b, c], 7 * k, p.dark, i || s > 0 ? undefined : 'Legs: the shin', '', { z: 19 });
    range(4).forEach(j => shape(S, ell(lerp(c[0], d[0], j / 3.4), lerp(c[1], d[1], j / 3.4), (4 - j * .5) * k), p.dark, i || j || s > 0 ? undefined : 'Jointed feet', 'A string of beads.', { z: 18 - j * .1 }));
    [-1, 1].forEach(h => line(S, bez(d, [d[0] + s * 8, d[1] + h * 2], [d[0] + s * 10, d[1] + h * 9]), undefined, '', { z: 17, w: 1.2 }));
    range(4).forEach(j => { const q = [lerp(b[0], c[0], .2 + j * .2), lerp(b[1], c[1], .2 + j * .2)]; line(S, [q, [q[0] + s * 8 * k, q[1] - 4 * k]], i || j || s > 0 ? undefined : 'Spurs on the shins', '', { z: 21, w: .9 }); });
  }));
  if (o.rot) { const a = o.rot * DEG, c = Math.cos(a), s = Math.sin(a); S.turn(n0, ([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]); }
}
function blossom(S, x, y, r, col, z) {
  shape(S, ell(x, y, r * .26), '#f3bd3c', 'Middle of the flower', '', { z });
  S.dots(range(20).map(i => polar(x, y, i * 137.5, Math.sqrt(i / 20) * r * .22)), { z: z + .5, say: 'Pollen', w: 1.6 });
  range(9).forEach(i => { const q = shape(S, petal(...polar(x, y, i * 40, r * .18), i * 40, r, r * .5, { a: .7, b: .5 }), col, i ? undefined : 'Petals', '', { z: z - 1 - (i % 2) }); S.ln(seg(polar(x, y, i * 40, r * .32), polar(x, y, i * 40, r * .86)), { on: q, w: .5 }); });
}
function insectScene(S, p, v) {
  const draw = o => (p.type === 'fly' ? dragonfly : p.type === 'beetle' ? beetle : butterfly)(S, p, o);
  const leafU = (ang, L, W) => S.leafAt(250 - Math.sin(ang * DEG) * L / 2, 244 + Math.cos(ang * DEG) * L / 2, ang, L, W, { sv: 9, say: 'A leaf to rest on', fill: '#8dbb74' });
  if (v < 3) return draw({ rot: [0, -32, 38][v], k: 1 });
  if (v === 3) return draw(p.type ? (p.type === 'fly' ? { sweep: 20, rot: 90 } : { rot: 90 }) : { close: .56 });
  if (v === 4) { draw({ k: .72, rot: -18 }); return leafU(34, 390, 210); }
  if (v === 5) { draw({ k: .7, rot: 24 }); blossom(S, 190, 306, 92, '#f2a7bd', -400); return blossom(S, 340, 180, 58, '#f7d76a', -600); }
  if (v === 6) { draw({ k: .66, rot: -30 }); const n = S.items.length; draw({ k: .46, rot: 34 }); S.turn(n, ([x, y]) => [x + 112, y + 128]); S.items.slice(n).forEach(q => { q.z -= 3000; }); return; }
  if (v === 7) { draw({ k: .74, rot: 12 }); S.limb([[96, 420], [210, 290], [330, 232], [420, 150]], 14, '#9b7455', 'A twig', 'A gently bent stick.', { z: -500, end: .5 }); [[150, 356, -40], [300, 246, 150], [372, 196, -20]].forEach(([x, y, a], i) => S.leafAt(x, y, a, 62, 32, { sv: 4, say: i ? undefined : 'Leaves on the twig' })); return; }
  if (v === 8) { draw({ k: 1.28 }); return; }
  draw({ k: .74, rot: 62 }); range(20).forEach(i => { const x = 96 + i * 17, h = 70 + (i * 37) % 90; line(S, bez([x, 440], [x - 8, 440 - h * .6], [x + (i % 2 ? 16 : -16), 440 - h]), i ? undefined : 'Tall grass', 'Long sweeping blades.', { z: -900, w: 1 }); });
}
/* ---------------- the animals ---------------- */
const CAT = { whisk: true, foot: 'paw', nose: '#b96a68', iris: '#d8b23a', earIn: '#f0c6bd' };
const HOOF = { foot: 'hoof', ear: 'long', iris: '#6b4226', nose: '#4a3c40', na: 40, nl: 52, hr: 24, ml: 34, mr: 11, md: 128, lg: 108, ut: 10, lt: 5.5, fr: 7, pupil: 'round', nosit: true };
const MAMMALS = [
  ['Tiger', 'Panthera tigris', 'Stripes follow the shape of the body, so curve them.', { ...CAT, col: '#e8903a', belly: '#f8eedd', muzzleC: '#f8eedd', chin: '#f8eedd', coat: 'stripes', ear: 'round', es: 20, hr: 29, mr: 13, D: 42, M: 34, H: 36, ut: 13, lt: 9, fr: 11, lg: 80, tl: 116, tw: 8 }],
  ['Lion', 'Panthera leo', 'The mane is built from many separate locks.', { ...CAT, col: '#dca95c', belly: '#efd7a8', muzzleC: '#f4e2bd', coat: 'fur', mane: 'ruff', maneL: 30, maneC: '#a8682f', ear: 'round', es: 19, hr: 28, ml: 26, mr: 13, D: 44, M: 33, H: 34, ut: 13, lt: 8.5, fr: 11, lg: 84, tail: 'tuft', tl: 112, tw: 5 }],
  ['Leopard', 'Panthera pardus', 'Rosettes are broken rings, never full circles.', { ...CAT, col: '#e6ae55', belly: '#f7ecd5', muzzleC: '#f7ecd5', coat: 'rosettes', ear: 'round', es: 18, hr: 25, mr: 11, D: 36, M: 28, H: 31, L: 126, lg: 78, fr: 10, tl: 130, tw: 7, iris: '#a8b84a' }],
  ['Cheetah', 'Acinonyx jubatus', 'A deep chest, a tiny waist and a small head.', { ...CAT, col: '#e2b265', belly: '#f7ead0', muzzleC: '#f7ead0', coat: 'spots', tear: true, ear: 'round', es: 15, hr: 21, ml: 18, mr: 9, D: 39, M: 22, H: 27, L: 124, lg: 104, ut: 9, lt: 5.5, fr: 8, nl: 42, tl: 124, tw: 6 }],
  ['Snow leopard', 'Panthera uncia', 'The thick tail is almost as long as the body.', { ...CAT, col: '#d8d6d2', belly: '#f6f4f0', muzzleC: '#f6f4f0', coat: 'rosettes', ear: 'round', es: 15, hr: 26, mr: 11, iris: '#9fb4a2', D: 38, M: 32, H: 35, lg: 72, ut: 13, lt: 9, fr: 11, tl: 132, tw: 12 }],
  ['Lynx', 'Lynx lynx', 'Tufted ears and a short, stubby tail.', { ...CAT, col: '#c99f6e', belly: '#f1e5d0', muzzleC: '#f1e5d0', coat: 'spots', es: 27, earAng: 10, hr: 27, ml: 16, mr: 11, mane: 'ruff', maneL: 13, maneC: '#e7d6b8', D: 37, M: 31, H: 36, L: 98, lg: 94, ut: 12, lt: 8.5, fr: 11, tl: 36, tw: 8, iris: '#c9a42c' }],
  ['Grey wolf', 'Canis lupus', 'Long legs, big paws and a level back.', { col: '#98948f', belly: '#e6e0d6', muzzleC: '#e6e0d6', chin: '#e6e0d6', foot: 'paw', nose: '#2f2a30', iris: '#d3a02c', hr: 24, ml: 34, mr: 9, es: 26, D: 40, M: 29, H: 31, lg: 100, tail: 'brush', tl: 92, tw: 7, fl: 10, gap: 9 }],
  ['Red fox', 'Vulpes vulpes', 'A sharp muzzle, huge ears and a brush of a tail.', { col: '#dd7a35', belly: '#f8f0e2', muzzleC: '#f8f0e2', chin: '#f8f0e2', socks: '#3f302c', foot: 'paw', nose: '#2f2a30', iris: '#dda52c', pupil: 'slit', whisk: true, hr: 22, ml: 30, mr: 6, es: 32, D: 31, M: 24, H: 26, L: 104, lg: 76, ut: 8, lt: 5, fr: 7, nl: 34, tail: 'brush', tl: 118, tw: 9, fl: 9 }],
  ['Brown bear', 'Ursus arctos', 'A big hump over the shoulders and a dished face.', { col: '#8d5f3e', muzzleC: '#c79a6e', coat: 'shaggy', hump: true, foot: 'paw', nose: '#2f2a30', iris: '#4b2f1d', ear: 'round', es: 17, hr: 30, ml: 28, mr: 13, D: 50, M: 48, H: 49, L: 112, lg: 66, ut: 19, lt: 13, fr: 14, nl: 30, na: 70, nt: 31, tail: 'brush', tl: 14, tw: 6 }],
  ['Giant panda', 'Ailuropoda melanoleuca', 'Black patches: eyes, ears, shoulders and legs.', { col: '#f3f0ea', coat: 'panda', face: '#f3f0ea', earIn: '#4a4248', foot: 'paw', nose: '#2f2a30', iris: '#4b2f1d', ear: 'round', es: 22, hr: 33, ml: 16, mr: 13, md: 108, D: 46, M: 46, H: 45, L: 94, lg: 62, ut: 18, lt: 13, fr: 14, nl: 24, na: 58, nt: 30, tail: 'brush', tl: 12, tw: 8, eyeS: .14 }],
  ['Horse', 'Equus ferus caballus', 'The hock bends backwards, like a heel.', { ...HOOF, col: '#a5623a', coat: 'sleek', gap: 12, fl: 6, mane: 'crest', maneL: 42, maneC: '#3f2a22', tail: 'hair', tl: 120, tw: 9, D: 42, M: 36, H: 42, nt: 23, earAng: 14, es: 19, muzzleC: '#6e4a3a' }],
  ['Zebra', 'Equus quagga', 'Stripes run down the body and round the legs.', { ...HOOF, col: '#f4f1ea', coat: 'zebra', mane: 'crest', maneL: 20, maneC: '#3b3138', tail: 'tuft', tl: 92, tw: 5, D: 40, M: 36, H: 40, muzzleC: '#4a3f46', es: 20 }],
  ['Giraffe', 'Giraffa camelopardalis', 'The neck is as long as the legs.', { ...HOOF, col: '#f0cf8e', coat: 'patches', nl: 140, na: 30, nt: 17, gz: 118, hr: 20, ml: 30, lg: 150, L: 94, D: 38, M: 30, H: 30, back: -6, mane: 'crest', maneL: 14, maneC: '#a86535', tail: 'tuft', tl: 100, tw: 4, horn: 'short', es: 17 }],
  ['African elephant', 'Loxodonta africana', 'Huge ears, pillar legs and a wrinkled hide.', { col: '#a49c9b', coat: 'wrinkles', foot: 'hoof', ear: 'fan', es: 40, nose: 'trunk', tusk: true, iris: '#5a3a22', hr: 37, ml: 20, mr: 15, md: 140, D: 58, M: 56, H: 54, L: 112, lg: 92, ut: 20, lt: 16, fr: 16, nl: 16, na: 62, nt: 34, gz: 100, tail: 'tuft', tl: 92, tw: 4, eyeS: .1, nosit: true }],
  ['White rhinoceros', 'Ceratotherium simum', 'Two horns on a long, low head.', { col: '#aaa4a0', coat: 'wrinkles', foot: 'hoof', ear: 'long', es: 19, nose: '#6d6468', horn: 'rhino', iris: '#4b2f1d', hr: 29, ml: 46, mr: 19, md: 122, D: 54, M: 52, H: 50, L: 120, lg: 68, ut: 21, lt: 15, fr: 14, nl: 34, na: 82, nt: 34, gz: 120, hump: true, tail: 'tuft', tl: 60, tw: 4, eyeS: .1, nosit: true }],
  ['Red deer stag', 'Cervus elaphus', 'Each antler has points called tines.', { ...HOOF, col: '#a96b41', belly: '#d9bd98', blaze: '#ecd9b6', muzzleC: '#e3d0b4', horn: 'antlers', coat: 'fur', fl: 6, tail: 'stub', tl: 24, tw: 7, D: 38, M: 30, H: 34, nt: 21, earAng: 66, es: 22, lg: 112, L: 104 }],
  ['Highland cow', 'Bos taurus', 'Long ginger hair falls over the eyes.', { ...HOOF, col: '#c9722f', coat: 'shaggy', horn: 'wide', muzzleC: '#e8c39a', mane: 'beard', maneL: 24, maneC: '#c9722f', hr: 28, ml: 26, mr: 15, D: 46, M: 46, H: 44, L: 118, lg: 74, ut: 14, lt: 8, nl: 30, na: 62, nt: 30, tail: 'tuft', tl: 92, tw: 4.5, earAng: 76, es: 17 }],
  ['American bison', 'Bison bison', 'A giant shoulder hump and a woolly front.', { ...HOOF, col: '#77503a', coat: 'shaggy', hump: true, horn: 'short', mane: 'beard', maneL: 36, maneC: '#4d3326', face: '#573a2b', hr: 31, ml: 26, mr: 14, md: 140, D: 58, M: 44, H: 36, L: 108, lg: 76, ut: 14, lt: 7.5, nl: 22, na: 96, nt: 34, gz: 130, tail: 'tuft', tl: 74, tw: 4, ear: 'long', es: 13, earAng: 60 }],
  ['Sheep', 'Ovis aries', 'A cloud of curls on thin black legs.', { ...HOOF, col: '#f1ead9', coat: 'curls', face: '#5c4a48', legs: '#5c4a48', earIn: '#c99b93', iris: '#c89a3c', pupil: 'round', hr: 22, ml: 22, mr: 10, D: 46, M: 46, H: 44, L: 96, lg: 76, lt: 5, nl: 24, na: 58, nt: 22, tail: 'brush', tl: 22, tw: 10, earAng: 88, es: 18 }],
  ['Reindeer', 'Rangifer tarandus', 'Both males and females grow antlers.', { ...HOOF, col: '#8e7565', belly: '#ddd2c4', blaze: '#eee6da', muzzleC: '#e8e0d4', horn: 'antlers', coat: 'fur', mane: 'beard', maneL: 26, maneC: '#e9e2d6', ear: 'round', es: 17, earAng: 60, tail: 'stub', tl: 22, tw: 8, D: 41, M: 33, H: 36, lg: 96, na: 58, fr: 10 }],
];
const BD = { body: 110, bw: 46, head: 30, neck: 0, tilt: 32, ll: 36, lw: 7, legC: '#8a6a58', beak: 'cone', bl: .8, beakC: '#e0a53c', tail: 80, fan: 4, wl: 1.05, ws: 1, iris: '#4b2f1d' };
const pal = (wing, cov, flight) => ({ wing, cov, flight });
const BIRDS = [
  ['Bald eagle', 'Haliaeetus leucocephalus', 'A white head, a heavy hooked beak and dark wings.', { ...BD, ...pal('#6b4730', ['#8a5f40', '#7c553a', '#6b4730'], '#46301f'), col: '#5f3f2b', headC: '#f4f0e8', tailC: '#f4f0e8', beak: 'hook', bl: 1.05, beakC: '#eeb42c', iris: '#e3b12c', legC: '#e3ad35', lw: 11, ws: 1.15, body: 126, bw: 50 }],
  ['Barn owl', 'Tyto alba', 'A heart-shaped face that funnels sound to the ears.', { ...BD, ...pal('#d9a75f', ['#e8c085', '#dfb06d', '#d29d52'], '#b98a4c'), owl: true, col: '#e6bd7e', headC: '#dcab66', cheek: '#faf6ee', breast: '#faf3e4', tailC: '#d9a75f', beakC: '#e8d6c0', iris: '#3b2a2a', legC: '#d9cbb4', head: 37, eyeS: .15 }],
  ['Eagle owl', 'Bubo bubo', 'Tall ear tufts and fierce orange eyes.', { ...BD, ...pal('#8a6240', ['#a97c50', '#966b45', '#825b3a'], '#5d422c'), owl: true, tufts: true, col: '#b08050', headC: '#a47649', cheek: '#e3c9a2', breast: '#e8cfa3', tailC: '#8a6240', beakC: '#4a3c40', iris: '#ee8a24', legC: '#c9a374', head: 39, eyeS: .21 }],
  ['Flamingo', 'Phoenicopterus roseus', 'A long S neck and a bent bill for filtering food.', { ...BD, ...pal('#f2708a', ['#f7a3b0', '#f58b9e', '#f2788f'], '#3b3138'), col: '#f6a3b2', headC: '#f6a3b2', tailC: '#f2708a', beak: 'flamingo', bl: 1.5, beakC: '#f2e4d8', head: 19, neck: 108, ll: 128, lw: 5.5, legC: '#e8808c', tilt: 14, water: true, ground: true, body: 112, bw: 40, tail: 44, web: true, iris: '#e8c23a', eyeS: .17 }],
  ['Toco toucan', 'Ramphastos toco', 'The huge beak is light and hollow.', { ...BD, ...pal('#34313c', ['#4a4654', '#403c4a', '#34313c'], '#25232c'), col: '#2f2c36', headC: '#2f2c36', cheek: '#fbf7ee', breast: '#fbf7ee', tailC: '#2f2c36', beak: 'toucan', bl: 2.6, beakC: '#f5a128', iris: '#2b4a8a', legC: '#6f86b4', head: 29 }],
  ['Scarlet macaw', 'Ara macao', 'Red, yellow and blue, with a very long tail.', { ...BD, ...pal('#2d63c4', ['#e23b34', '#f5c232', '#3b8a4e'], '#264f9e'), col: '#de3430', headC: '#de3430', cheek: '#f8f1ea', facelines: true, tailC: '#d8343a', tail: 170, fan: 2.6, beak: 'macaw', bl: .95, beakC: '#eee2cc', iris: '#e8d27a', legC: '#6d646c', head: 30, lw: 9 }],
  ['Kingfisher', 'Alcedo atthis', 'A dagger beak and a flash of electric blue.', { ...BD, ...pal('#1c7fae', ['#2aa7c9', '#2292bb', '#1b83ad'], '#155f86'), col: '#1f96bc', headC: '#1f8db4', cheek: '#f28a36', mask: '#f28a36', breast: '#f28a36', tailC: '#1c7fae', tail: 44, beak: 'dagger', bl: 1.8, beakC: '#3b3138', legC: '#e8603c', ll: 22, head: 32, body: 94, bw: 42, iris: '#3b2a2a' }],
  ['Robin', 'Erithacus rubecula', 'A round little bird with a warm orange breast.', { ...BD, ...pal('#8a6a48', ['#a5835c', '#957450', '#8a6a48'], '#6b5238'), col: '#98784f', headC: '#98784f', cheek: '#ee7a33', breast: '#ee7a33', tailC: '#8a6a48', beakC: '#4a3c40', bl: .62, legC: '#8a6a58', lw: 5, ll: 44, body: 92, bw: 46, head: 31, tail: 66 }],
  ['Mallard', 'Anas platyrhynchos', 'A glossy green head and a curly tail.', { ...BD, ...pal('#9a8f88', ['#c3bab1', '#aea49b', '#3f62a8'], '#5d534e'), col: '#cfc8bf', headC: '#1f7a54', breast: '#7a4632', tailC: '#f4f0ea', tail: 46, lift: 16, beak: 'duck', bl: 1.3, beakC: '#f0c234', legC: '#f08a30', tilt: 10, neck: 14, ll: 24, body: 134, bw: 48, water: true, ground: true, web: true }],
  ['Blue jay', 'Cyanocitta cristata', 'A pointed crest and a black necklace.', { ...BD, ...pal('#3c78c8', ['#6aa0e0', '#4f8bd4', '#3c78c8'], '#2d5a9a'), col: '#5590d4', headC: '#6aa0e0', crest: '#4f8bd4', cheek: '#f6f4ee', mask: '#33313c', breast: '#e9e7e2', tailC: '#3c78c8', tail: 108, beakC: '#3b3138', bl: .9, legC: '#4a424a' }],
];
const FD = { len: 230, deep: 120, nose: .04, tail: 70, tailK: 'fork', dorsal: 'plain', iris: '#e8b53a', col: '#f08a32', finC: '#f7ad52', scale: 13 };
const FISH = [
  ['Goldfish', 'Carassius auratus', 'Round body, flowing tail and neat rows of scales.', { ...FD, col: '#f28c28', belly: '#fbc56a', finC: '#fbb04e', tailK: 'veil', deep: 128, len: 200, tail: 104, flow: 1.3 }],
  ['Koi carp', 'Cyprinus rubrofuscus', 'No two koi have the same patches.', { ...FD, col: '#f7f2e8', blotch: '#e85a2a', finC: '#f6e3cc', beard: true, len: 260, deep: 100, tail: 76, scale: 15 }],
  ['Clownfish', 'Amphiprion ocellaris', 'Three white bands with dark edges.', { ...FD, col: '#f27b22', finC: '#f59a3c', bands: [.3, .6, .9], bandC: '#fbf9f4', bw: .042, tailK: 'round', deep: 122, len: 210, scale: 11 }],
  ['Angelfish', 'Pterophyllum scalare', 'Tall sail fins and dark upright bands.', { ...FD, col: '#dfe1de', finC: '#c9ccc6', bands: [.2, .48, .76], bandC: '#4a454e', dorsal: 'sail', tailK: 'round', deep: 150, len: 180, tail: 74, iris: '#d8552f', scale: 11 }],
  ['Siamese fighting fish', 'Betta splendens', 'Huge ruffled fins like silk.', { ...FD, col: '#3d5ac0', finC: '#c23a70', dorsal: 'veil', tailK: 'veil', len: 182, deep: 72, tail: 124, flow: 1.6, iris: '#5a4a8a', scale: 10 }],
  ['Perch', 'Perca fluviatilis', 'A spiny back fin and bold bars.', { ...FD, col: '#a9b04e', belly: '#eee6bc', finC: '#e9702f', bands: [.34, .46, .58, .7, .82], bandC: '#59663a', bw: .022, dorsal: 'spiny', deep: 108, scale: 11 }],
  ['Salmon', 'Salmo salar', 'A sleek shape built for leaping.', { ...FD, col: '#8aa0ad', belly: '#f0dcd6', finC: '#a9b4ba', dots: 20, len: 290, deep: 92, tail: 62, scale: 10, iris: '#c9b36a' }],
  ['Great white shark', 'Carcharodon carcharias', 'Grey above, white below, with five gill slits.', { ...FD, col: '#7f8c97', belly: '#f3f3f0', finC: '#75828d', shark: true, teeth: true, tailK: 'shark', dorsal: 'shark', len: 300, deep: 96, tail: 90, nose: .08, iris: '#3b3138', eyeS: .055 }],
  ['Pufferfish', 'Tetraodon', 'It gulps water to puff itself into a ball.', { ...FD, col: '#d9bd62', belly: '#f8f0d6', finC: '#e8d489', spikes: true, dots: 19, deep: 170, len: 196, tailK: 'round', tail: 56, scale: 22, eyeS: .08, iris: '#4a9a6a' }],
  ['Emperor angelfish', 'Pomacanthus imperator', 'Fine stripes running the length of the body.', { ...FD, col: '#2a4f9e', finC: '#f2c233', stripes: 8, mask: true, deep: 142, len: 210, tailK: 'round', tail: 64, iris: '#3b3138', scale: 14 }],
];
const morpho = { fore: [[8, -34], [66, -112], [146, -122], [150, -84], [112, -26], [40, -6]], hind: [[8, -2], [70, 2], [104, 40], [86, 100], [44, 112], [10, 52]] };
const swallow = { fore: [[8, -36], [58, -106], [150, -140], [136, -78], [92, -22], [32, -8]], hind: [[8, -4], [68, 4], [90, 46], [58, 84], [70, 150], [44, 100], [14, 68]] };
const luna = { fore: [[8, -34], [70, -96], [148, -86], [118, -48], [78, -18], [30, -6]], hind: [[8, -4], [62, 6], [76, 54], [58, 92], [76, 178], [46, 188], [34, 90], [8, 46]] };
const atlas = { fore: [[8, -36], [70, -110], [142, -138], [164, -106], [128, -64], [118, -12], [42, -4]], hind: [[8, -2], [88, 8], [112, 50], [90, 106], [40, 114], [10, 56]] };
const bf = (shape_, c1, c2, o = {}) => ({ ...shape_, c1, c2, edge: '#3b3138', dot: '#ffffff', body: '#4a3b38', ant: 'club', ...o });
const INSECTS = [
  ['Monarch butterfly', 'Danaus plexippus', 'Orange wings, black veins and white dots.', bf(morpho, '#ef8a2a', '#f29a32')],
  ['Swallowtail butterfly', 'Papilio machaon', 'Long tails on the back wings.', bf(swallow, '#f6d24a', '#f3c93c', { dot: '#f6d24a', eye: '#d8452f' })],
  ['Blue morpho butterfly', 'Morpho peleides', 'Wings that flash like blue metal.', bf(morpho, '#2a7fd6', '#3b92e2', { edge: '#26202c' })],
  ['Peacock butterfly', 'Aglais io', 'Four eye spots to startle birds.', bf(morpho, '#c2492f', '#b8432c', { eye: '#f2c94c', eye2: true, edge: '#4a342e', dot: '#e9d9b8' })],
  ['Luna moth', 'Actias luna', 'Pale green with feathery feelers and ribbon tails.', bf(luna, '#bfe09a', '#c6e4a4', { edge: '#8a6a8a', dot: '#f4efd8', body: '#eee8dc', ant: 'feather', eye: '#f2c94c' })],
  ['Atlas moth', 'Attacus atlas', 'One of the largest moths in the world.', bf(atlas, '#b0582c', '#a85028', { edge: '#d9b488', dot: '#6b3a26', ant: 'feather', eye: '#f4e6c4', eye2: true })],
  ['Emperor dragonfly', 'Anax imperator', 'Four wings, each a net of tiny windows.', { type: 'fly', body: '#3f8a58', band: '#3b86c4', eyeC: '#4aa3b8', wing: '#e4f1f6' }],
  ['Banded demoiselle', 'Calopteryx splendens', 'A slender cousin of the dragonfly.', { type: 'fly', damsel: true, body: '#1f7a86', band: '#2f9aa0', eyeC: '#256a72', wing: '#d6e4f4' }],
  ['Seven-spot ladybird', 'Coccinella septempunctata', 'Matching spots on a glossy red dome.', { type: 'beetle', kind: 'lady', col: '#e03c31', dark: '#332c34', spots: [[38, 4, 14], [48, 62, 13], [18, 86, 9]] }],
  ['Stag beetle', 'Lucanus cervus', 'The males wrestle with their giant jaws.', { type: 'beetle', kind: 'stag', col: '#8a3f2a', dark: '#3d2c2c' }],
];
const QUAD_WAYS = ['standing', 'walking', 'running', 'head down', 'looking at you', 'sitting', 'lying down', 'face portrait', 'profile portrait', 'with a young one'];
const BIRD_WAYS = ['perching', 'looking back', 'singing', 'leaning forward', 'wings spread', 'in flight', 'sitting upright', 'close-up', 'a pair', 'on the ground'];
const OWL_WAYS = ['facing you', 'looking back', 'calling', 'leaning forward', 'wings spread', 'in flight', 'head tilted', 'face portrait', 'a pair', 'dozing'];
const FISH_WAYS = ['swimming', 'turning back', 'diving', 'rising', 'swishing round', 'a pair', 'a small shoal', 'among the weeds', 'blowing bubbles', 'leaping'];
const BUG_WAYS = ['from above', 'turning left', 'turning right', 'side on', 'on a leaf', 'among flowers', 'two together', 'on a twig', 'close-up', 'in the grass'];
const list = [];
const add = (group, rows, scene, ways) => rows.forEach(r => list.push({ group, r, scene, ways: typeof ways === 'function' ? ways(r[3]) : ways }));
add('Showpiece hunters and bears', MAMMALS.slice(0, 10), quadScene, QUAD_WAYS);
add('Showpiece grazers and giants', MAMMALS.slice(10), quadScene, p => p.nosit ? QUAD_WAYS.map((w, i) => i === 5 ? 'facing the other way' : w) : QUAD_WAYS);
add('Showpiece birds', BIRDS, birdScene, p => p.owl ? OWL_WAYS : BIRD_WAYS);
add('Showpiece fish', FISH, fishScene, FISH_WAYS);
add('Showpiece butterflies and insects', INSECTS, insectScene, p => BUG_WAYS.map((w, i) => i !== 3 ? w : p.type ? 'heading sideways' : 'wings half closed'));
list.slice(0, 20).forEach(a => { a.r = [...a.r.slice(0, 3), { ...QB, ...a.r[3] }]; });
if (list.length !== 50) throw new Error('animal count ' + list.length);
list.forEach(({ group, r: [name, latin, tip, p], scene, ways }) => ways.forEach((way, v) => FLOWERS.push({
  id: `beast-${name.toLowerCase().replace(/[^a-z]+/g, '-')}-${v + 1}`, name: `${name}, ${way}`, latin, group, tip, size: 30,
  draw(S) { scene(S, p, v); }
})));
}

;return FLOWERS; });
