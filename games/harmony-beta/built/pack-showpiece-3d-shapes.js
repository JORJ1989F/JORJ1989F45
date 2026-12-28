/* made by build.js; change the original file instead */
PACK("showpiece-3d-shapes", () => {
const FLOWERS = [];
/* 500 showpiece 3D shape drawings: 50 models, each seen 10 ways.
   Produced by Jack Orville Rose Jr */
{
/* A small 3D studio: models are lit, hidden edges are removed with a depth buffer, and the result is drawn line by line. */
const PI = Math.PI, TAU = PI * 2, seq = n => Array.from({ length: n }, (_, i) => i), mix = (a, b, t) => a + (b - a) * t;
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => mul(a, 1 / (Math.hypot(...a) || 1));
const tint = (c, to, k) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), a = h(c), b = h(to); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
function rot(p, rx, ry, rz) {
  let [x, y, z] = p, c, s;
  if (rx) { c = Math.cos(rx); s = Math.sin(rx); [y, z] = [y * c - z * s, y * s + z * c]; }
  if (rz) { c = Math.cos(rz); s = Math.sin(rz); [x, y] = [x * c - y * s, x * s + y * c]; }
  if (ry) { c = Math.cos(ry); s = Math.sin(ry); [x, z] = [x * c + z * s, -x * s + z * c]; }
  return [x, y, z];
}
/* ---- the model: parts made of triangles, plus lines drawn on their surfaces. y is up, z comes towards you ---- */
class Model {
  constructor(rnd) { this.parts = []; this.r = rnd; this.stack = []; }
  /* move, turn and scale whatever is built inside fn */
  at(o, fn) { this.stack.push(o); fn(); this.stack.pop(); }
  tf(p) { for (let i = this.stack.length - 1; i >= 0; i--) { const o = this.stack[i]; if (o.s) p = Array.isArray(o.s) ? [p[0] * o.s[0], p[1] * o.s[1], p[2] * o.s[2]] : mul(p, o.s); p = rot(p, o.rx || 0, o.ry || 0, o.rz || 0); if (o.p) p = add(p, o.p); } return p; }
  part(name, col, tris, o = {}) { const P = { name, col, tris: tris.map(t => t.map(p => this.tf(p))), lines: [], o }; this.parts.push(P); P.draw = (pts, w = .7, say) => { P.lines.push({ pts: pts.map(p => this.tf(p)), w, say }); return P; }; return P; }
  /* surface from a function of (u, v) */
  surf(name, col, f, nu, nv, o) { const V = seq(nv + 1).map(j => seq(nu + 1).map(i => f(i / nu, j / nv))), T = []; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = V[j][i], b = V[j][i + 1], c = V[j + 1][i + 1], d = V[j + 1][i]; T.push([a, b, c], [a, c, d]); } const P = this.part(name, col, T, o); P.f = f; return P; }
  /* spin a profile of [radius, height] round the upright axis */
  lathe(name, col, prof, o = {}) {
    const n = o.n || 48, L = prof.length - 1, sq = o.sq || 1;
    const f = (u, v) => { const k = Math.min(L - 1, Math.floor(v * L + 1e-9)), t = v * L - k, a = prof[k], b = prof[k + 1], r = mix(a[0], b[0], t), g = u * TAU; return [Math.sin(g) * r * (o.lobe ? 1 + o.lobe(g, mix(a[1], b[1], t)) : 1), mix(a[1], b[1], t), Math.cos(g) * r * sq * (o.lobe ? 1 + o.lobe(g, mix(a[1], b[1], t)) : 1)]; };
    return this.surf(name, col, f, n, L, o);
  }
  /* egg, ball, pillow or rounded block: e below 1 squares it off */
  ball(name, col, [a, b, c], o = {}) {
    const e1 = o.e1 ?? o.e ?? 1, e2 = o.e2 ?? o.e ?? 1, sg = (v, e) => Math.abs(v) < 1e-9 ? 0 : Math.sign(v) * Math.abs(v) ** e;
    return this.surf(name, col, (u, v) => { const g = u * TAU, t = (v - .5) * PI, ct = sg(Math.cos(t), e1); const p = [a * ct * sg(Math.sin(g), e2), b * sg(Math.sin(t), e1), c * ct * sg(Math.cos(g), e2)]; return o.warp ? o.warp(p) : p; }, o.n || 40, o.m || 24, o);
  }
  box(name, col, w, h, d, o) { return this.ball(name, col, [w / 2, h / 2, d / 2], { e: .12, n: 64, m: 40, ...o }); }
  /* round bar following a path; r may be a function of the distance along it */
  tube(name, col, path, r, o = {}) {
    const P = o.smooth === false ? path : smooth(path, o.steps || 8), n = P.length - 1, closed = !!o.closed;
    let nn = null; const fr = P.map((p, i) => { const t = unit(closed ? sub(P[(i + 1) % n], P[(i % n + n - 1) % n]) : sub(P[Math.min(n, i + 1)], P[Math.max(0, i - 1)])); if (!nn) nn = unit(cross(t, Math.abs(t[1]) < .9 ? [0, 1, 0] : [1, 0, 0])); else nn = unit(sub(nn, mul(t, dot(nn, t)))); return [nn, unit(cross(t, nn))]; });
    const R = typeof r === 'function' ? r : () => r;
    const f = (u, v) => { const i = Math.round(v * n), g = u * TAU, q = R(i / n), [a, b] = fr[i]; return add(P[i], add(mul(a, Math.cos(g) * q), mul(b, Math.sin(g) * q))); };
    const S = this.surf(name, col, f, o.n || 16, n, o);
    if (!closed && !o.open) for (const [i, v] of [[0, 0], [n, 1]]) { if (R(i / n) > .5) { const ring = seq(o.n || 16).map(k => f(k / (o.n || 16), v)); S.tris.push(...ring.map((p, k) => [P[i], p, ring[(k + 1) % ring.length]].map(q => this.tf(q)))); } }
    return S;
  }
  torus(name, col, R, r, o = {}) { const A = o.arc ?? TAU; return this.tube(name, col, seq(49).map(i => { const g = (o.from || 0) + A * i / 48; return o.flat ? [Math.cos(g) * R, 0, Math.sin(g) * R] : [Math.cos(g) * R, Math.sin(g) * R, 0]; }), r, { smooth: false, closed: A >= TAU - .01, ...o }); }
  /* a flat shape [x, z] pushed up from y0 to y1 */
  prism(name, col, poly, y0, y1, o = {}) {
    const n = poly.length, T = [], c = o.c || [poly.reduce((s, p) => s + p[0], 0) / n, poly.reduce((s, p) => s + p[1], 0) / n], tp = o.top || 1;
    const lo = poly.map(p => [p[0], y0, p[1]]), hi = poly.map(p => [c[0] + (p[0] - c[0]) * tp, y1, c[1] + (p[1] - c[1]) * tp]);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; T.push([lo[i], lo[j], hi[j]], [lo[i], hi[j], hi[i]]); }
    /* ends: clip ears, so notched outlines fill correctly */
    const ix = poly.map((p, i) => i), turn = (a, b, d) => (poly[b][0] - poly[a][0]) * (poly[d][1] - poly[a][1]) - (poly[b][1] - poly[a][1]) * (poly[d][0] - poly[a][0]);
    const sense = Math.sign(poly.reduce((s, p, i) => s + p[0] * poly[(i + 1) % n][1] - poly[(i + 1) % n][0] * p[1], 0)) || 1;
    const cap = (a, b, d) => T.push([hi[a], hi[b], hi[d]], [lo[a], lo[d], lo[b]]);
    for (let guard = 0; ix.length > 2 && guard < n * n; guard++) {
      const m = ix.length, k = guard % m, a = ix[(k + m - 1) % m], b = ix[k], d = ix[(k + 1) % m];
      if (turn(a, b, d) * sense <= 0 || ix.some(q => q !== a && q !== b && q !== d && turn(a, b, q) * sense >= 0 && turn(b, d, q) * sense >= 0 && turn(d, a, q) * sense >= 0)) continue;
      cap(a, b, d); ix.splice(k, 1);
    }
    return this.part(name, col, T, o);
  }
  /* solid with flat faces, from its corners */
  hull(name, col, V, o = {}) {
    const n = V.length, seen = new Set(), T = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
      let N = cross(sub(V[j], V[i]), sub(V[k], V[i])); if (Math.hypot(...N) < 1e-6) continue; N = unit(N);
      let hi = 0, lo = 0; const on = []; for (let m = 0; m < n; m++) { const d = dot(N, sub(V[m], V[i])); if (d > 1e-4 * o.size || d > .05) hi++; else if (d < -.05) lo++; else on.push(m); if (hi && lo) break; }
      if (hi && lo) continue; if (hi) N = mul(N, -1); const key = on.join(); if (seen.has(key)) continue; seen.add(key);
      const c = mul(on.reduce((s, m) => add(s, V[m]), [0, 0, 0]), 1 / on.length), e = unit(sub(V[on[0]], c)), f = cross(N, e);
      on.sort((a, b) => Math.atan2(dot(sub(V[a], c), f), dot(sub(V[a], c), e)) - Math.atan2(dot(sub(V[b], c), f), dot(sub(V[b], c), e)));
      for (let q = 0; q < on.length; q++) T.push([c, V[on[q]], V[on[(q + 1) % on.length]]]);
    }
    return this.part(name, col, T, o);
  }
  /* round dot or seed lying on a surface at p, facing n */
  spot(name, col, p, n, rx, ry = rx, spin = 0, o) { n = unit(n); let a = unit(cross(n, Math.abs(n[1]) < .9 ? [0, 1, 0] : [1, 0, 0])), b = cross(n, a); const c = Math.cos(spin), s = Math.sin(spin); [a, b] = [add(mul(a, c), mul(b, s)), sub(mul(b, c), mul(a, s))]; const q = add(p, mul(n, 1.2)), ring = seq(10).map(i => add(q, add(mul(a, Math.cos(i / 10 * TAU) * rx), mul(b, Math.sin(i / 10 * TAU) * ry)))); return this.part(name, col, ring.map((v, i) => [q, v, ring[(i + 1) % 10]]), o); }
  /* dots scattered over a surface made with surf, lathe or ball */
  sprinkle(S, name, col, count, rx, ry, u = [0, 1], v = [0, 1]) {
    for (let i = 0; i < count; i++) { const a = mix(u[0], u[1], (i * .6180339) % 1), b = mix(v[0], v[1], (i + .5) / count), p = S.f(a, b), du = sub(S.f(a + .004, b), p), dv = sub(S.f(a, Math.min(1, b + .004)), sub(p, [0, 0, 0])); let N = cross(du, dv); if (dot(N, [p[0], 0, p[2]]) < 0) N = mul(N, -1); if (Math.hypot(...N) < 1e-9) N = [0, 1, 0]; this.spot(name, Array.isArray(col) ? col[i % col.length] : col, p, N, rx, ry, i * 2.4, { tiny: true }); }
  }
}
function smooth(P, k) { const out = []; for (let i = 0; i < P.length - 1; i++) { const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c; for (let j = 0; j < k; j++) { const t = j / k, t2 = t * t, t3 = t2 * t; out.push([0, 1, 2].map(q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3))); } } out.push(P[P.length - 1]); return out; }
/* ---- camera, hidden-line removal and the pencil order ---- */
const W = 400, H = 500, SC = 2;
function picture(M, view, rnd) {
  const { yaw, pitch, roll = 0 } = view, D = 1500;
  const cam = p => { let q = rot(p, 0, yaw, 0); q = rot(q, pitch, 0, 0); if (roll) q = rot(q, 0, 0, roll); const k = D / (D - q[2]); return [q[0] * k, -q[1] * k, q[2]]; };
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, floor = 1e9, fx0 = 1e9, fx1 = -1e9, fz0 = 1e9, fz1 = -1e9;
  for (const P of M.parts) { P.c = P.tris.map(t => t.map(cam)); for (const t of P.tris) for (const p of t) { if (p[1] < floor) floor = p[1]; if (p[0] < fx0) fx0 = p[0]; if (p[0] > fx1) fx1 = p[0]; if (p[2] < fz0) fz0 = p[2]; if (p[2] > fz1) fz1 = p[2]; } for (const t of P.c) for (const [x, y] of t) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
  const rx = (fx1 - fx0) * .58, rz = (fz1 - fz0) * .52, mx = (fx0 + fx1) / 2 + rx * .08, mz = (fz0 + fz1) / 2;
  const shadow = seq(48).map(i => cam([mx + Math.cos(i / 48 * TAU) * rx, floor - 1, mz + Math.sin(i / 48 * TAU) * rz]));
  for (const [x, y] of shadow) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const k = Math.min(352 / (x1 - x0), 440 / (y1 - y0)), tx = 200 - (x0 + x1) / 2 * k, ty = 250 - (y0 + y1) / 2 * k;
  const fit = p => [p[0] * k + tx, p[1] * k + ty, p[2] * k];
  /* depth buffer */
  const hi = Math.max, lo = Math.min, up = Math.ceil, down = Math.floor, size = Math.abs;
  const bw = W * SC, bh = H * SC, Z = new Float32Array(bw * bh).fill(-1e9), ID = new Int16Array(bw * bh).fill(-1), keys = [], keyAt = new Map(), light = unit([-.45, .72, .55]);
  const keyOf = (part, tone) => { const id = part * 4 + tone; if (!keyAt.has(id)) { keyAt.set(id, keys.length); keys.push({ part, tone, n: 0, z: 0, b: [bw, bh, 0, 0] }); } return keyAt.get(id); };
  M.parts.forEach((P, pi) => {
    P.s = P.c.map(t => t.map(fit));
    const vk = p => (p[0] * 20 | 0) + ',' + (p[1] * 20 | 0) + ',' + (p[2] * 20 | 0), norm = P.tris.map(t => { const N = cross(sub(t[1], t[0]), sub(t[2], t[0])), l = Math.hypot(...N); if (l < 1e-7) return null; let n = rot(rot(mul(N, 1 / l), 0, yaw, 0), pitch, 0, 0); return n[2] < 0 ? mul(n, -1) : n; }), around = new Map();
    P.tris.forEach((t, i) => { if (norm[i]) t.forEach(p => { const q = vk(p); (around.get(q) || around.set(q, []).get(q)).push(norm[i]); }); });
    P.face = P.s.map((t, i) => {
      const [a, b, c] = t, area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      let N = cross(sub(P.tris[i][1], P.tris[i][0]), sub(P.tris[i][2], P.tris[i][0])); const len = Math.hypot(...N); if (len < 1e-7) return { area: 0 };
      N = rot(rot(mul(N, 1 / len), 0, yaw, 0), pitch, 0, 0); if (N[2] < 0) N = mul(N, -1);
      const flat = P.o.flat || P.o.tiny, lit = flat ? [0, 0, 0] : P.tris[i].map(p => { let x = 0, y = 0, z = 0; for (const n of around.get(vk(p))) if (n[0] * N[0] + n[1] * N[1] + n[2] * N[2] > .8) { x += n[0]; y += n[1]; z += n[2]; } return (x * light[0] + y * light[1] + z * light[2]) / (Math.hypot(x, y, z) || 1); });
      let i0 = -1, i1 = -1, i2 = -1; const idOf = l => flat || (l <= .78 && l > .3) ? (i1 >= 0 ? i1 : (i1 = keyOf(pi, 1))) : l > .3 ? (i0 >= 0 ? i0 : (i0 = keyOf(pi, 0))) : (i2 >= 0 ? i2 : (i2 = keyOf(pi, 2)));
      const ax = a[0] * SC, ay = a[1] * SC, bx = b[0] * SC, by = b[1] * SC, cx = c[0] * SC, cy = c[1] * SC, det = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
      if (size(det) > 1e-9) for (let y = hi(0, up(lo(ay, by, cy))), yl = lo(bh - 1, down(hi(ay, by, cy))), xf = hi(0, up(lo(ax, bx, cx))), xl = lo(bw - 1, down(hi(ax, bx, cx))); y <= yl; y++) for (let x = xf; x <= xl; x++) {
        const u = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / det, v = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / det, w = 1 - u - v; if (u < -.001 || v < -.001 || w < -.001) continue;
        const z = u * a[2] + v * b[2] + w * c[2], o = y * bw + x; if (z > Z[o]) { Z[o] = z; ID[o] = idOf(u * lit[0] + v * lit[1] + w * lit[2]); }
      }
      return { area, N };
    });
  });
  const partAt = (x, y) => { const i = x * SC | 0, j = y * SC | 0; if (i < 0 || j < 0 || i >= bw || j >= bh) return -1; const id = ID[j * bw + i]; return id < 0 ? -1 : keys[id].part; };
  const visible = p => { const i = Math.round(p[0] * SC), j = Math.round(p[1] * SC); for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const x = i + dx, y = j + dy; if (x >= 0 && y >= 0 && x < bw && y < bh && Z[y * bw + x] <= p[2] + 2.2) return true; } return false; };
  /* clip a polyline to its visible pieces */
  const pieces = (pts, test) => { const out = []; let cur = null; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], m = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)); for (let j = i ? 1 : 0; j <= m; j++) { const t = j / m, p = [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; if (test(p)) { if (!cur) out.push(cur = []); cur.push(p); } else cur = null; } } return out; };
  /* edges: rims, creases and outlines */
  const groups = [];
  M.parts.forEach((P, pi) => {
    const E = new Map(), key = p => (p[0] * 20 | 0) + ',' + (p[1] * 20 | 0) + ',' + (p[2] * 20 | 0), pos = new Map();
    P.tris.forEach((t, i) => { if (!P.face[i].area && !P.face[i].N) return; const ks = t.map(key); ks.forEach((q, j) => pos.set(q, P.s[i][j])); for (let j = 0; j < 3; j++) { const a = ks[j], b = ks[(j + 1) % 3]; if (a === b) continue; const e = a < b ? a + '|' + b : b + '|' + a; (E.get(e) || E.set(e, { a, b, f: [] }).get(e)).f.push(i); } });
    const keep = [];
    for (const e of E.values()) {
      const [f, g] = e.f.map(i => P.face[i]);
      if (!g) keep.push(e); else if (f.area * g.area < 0) keep.push(e); else if (Math.abs(dot(f.N, g.N)) < (P.o.crease ?? .84)) keep.push(e);
    }
    /* join the edges end to end */
    const at = new Map(); keep.forEach((e, i) => { for (const q of [e.a, e.b]) (at.get(q) || at.set(q, []).get(q)).push(i); });
    const used = new Set(), chains = [];
    const walk = start => { let q = start; const c = [pos.get(q)]; for (;;) { const i = (at.get(q) || []).find(i => !used.has(i)); if (i === undefined) break; used.add(i); q = keep[i].a === q ? keep[i].b : keep[i].a; c.push(pos.get(q)); } return c; };
    for (const [q, l] of at) if (l.length === 1) { const c = walk(q); if (c.length > 1) chains.push(c); }
    for (const [q] of at) for (;;) { const c = walk(q); if (c.length < 2) break; chains.push(c); }
    const out = chains.flatMap(c => pieces(c, visible)).filter(c => plen(c) > (P.o.tiny ? 1.5 : 5));
    const det = [];
    for (const l of P.lines) { const pts = l.pts.map(p => fit(cam(p))); const seg = pieces(pts, p => visible(p) && partAt(p[0], p[1]) >= 0).filter(c => plen(c) > 2.5); if (seg.length) det.push({ seg, w: l.w, say: l.say }); }
    const depth = out.concat(...det.map(d => d.seg)).reduce((s, c) => s + c[0][2], 0) / (out.length + det.reduce((s, d) => s + d.seg.length, 0) || 1);
    groups.push({ P, out, det, depth });
  });
  /* colour: trace each visible patch of one part and one tone */
  for (let o = 0; o < ID.length; o++) { const id = ID[o]; if (id < 0) continue; const K = keys[id], x = o % bw, y = o / bw | 0; K.n++; K.z += Z[o]; const b = K.b; if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; }
  const loops = (test, b, cell) => trace((x, y) => { const i = Math.round(x), j = Math.round(y); let c = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const u = i + dx, v = j + dy; if (u >= 0 && v >= 0 && u < bw && v < bh && test(v * bw + u)) c++; } return .5 - c / 9; }, [b[0] - 4, b[1] - 4, b[2] + 4, b[3] + 4], cell).filter(l => l.length > 3);
  const path = ls => ls.map(l => 'M' + l.map(p => r1(p[0] / SC) + ' ' + r1(p[1] / SC)).join('L') + 'Z').join('');
  const fills = [];
  const shadowPath = 'M' + shadow.map(p => fit(p)).map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z';
  fills.push({ d: shadowPath, c: '#e6e2ea', e: false, k: -1 });
  keys.forEach((K, id) => { if (K.n < 6) return; const P = M.parts[K.part], c = K.tone === 0 ? tint(P.col, '#ffffff', .28) : K.tone === 2 ? tint(P.col, '#2c2440', .26) : P.col; const tiny = P.o.tiny, ls = loops(o => ID[o] === id, K.b, tiny ? 2 : 3); if (ls.length) fills.push({ d: path(ls), c, e: true, k: -1, tiny: !!tiny }); });
  fills.sort((a, b) => !!a.tiny - !!b.tiny); fills.forEach(f => delete f.tiny);
  /* hatching where the light does not reach */
  const hatch = [], dir = [Math.cos(-.9), Math.sin(-.9)];
  for (let c = -500; c < 700; c += 6.5) { let cur = null; for (let t = -100; t < 700; t += 1.6) { const x = c + dir[0] * t * .9, y = 500 + dir[1] * t; const i = x * SC | 0, j = y * SC | 0, id = i >= 0 && j >= 0 && i < bw && j < bh ? ID[j * bw + i] : -1; if (id >= 0 && keys[id].tone === 2 && !M.parts[keys[id].part].o.tiny && !M.parts[keys[id].part].o.bare) { if (!cur) hatch.push(cur = []); cur.push([x, y]); } else cur = null; } }
  const hatched = hatch.filter(s => plen(s) > 9).map(s => { const a = s[0], b = s[s.length - 1]; return [[mix(a[0], b[0], .08), mix(a[1], b[1], .08)], [(a[0] + b[0]) / 2 + .7, (a[1] + b[1]) / 2 + .7], [mix(a[0], b[0], .92), mix(a[1], b[1], .92)]]; });
  /* steps */
  const wob = ([x, y]) => [x + .5 * Math.sin(y * .09 + x * .02) + (rnd() - .5) * .25, y + .5 * Math.sin(x * .08) + (rnd() - .5) * .25];
  const line = (pts, w, dotted) => { const thin = pts.length > 6 ? pts.filter((_, i) => i % 2 === 0 || i === pts.length - 1) : pts; return { d: toPath(thin.map(wob)), l: plen(pts), w, dot: !!dotted }; };
  const steps = [];
  const step = (say, hint, lines, guide) => { if (lines.length) steps.push({ say, hint, guide: !!guide, lines }); };
  step('Light guide shapes', 'Press softly. An oval for the floor and a centre line set the size and place.', [line(shadow.map(p => fit(p)).concat([fit(shadow[0])]), .7), line(seq(21).map(i => [200, mix(y0 * k + ty, y1 * k + ty, i / 20)]), .7)], true);
  const byName = new Map();
  groups.sort((a, b) => !!a.P.o.tiny - !!b.P.o.tiny || (a.P.o.order ?? 0) - (b.P.o.order ?? 0) || b.depth - a.depth);
  for (const g of groups) { const n = g.P.name; if (!byName.has(n)) byName.set(n, []); byName.get(n).push(g); }
  for (const [name, list] of byName) {
    const out = list.flatMap(g => g.out).map(c => line(c, list[0].P.o.tiny ? .7 : 1.1));
    for (let i = 0; i < out.length; i += 14) step(i ? name + ', carried on' : name, i ? 'Keep going round the same shape.' : list[0].P.o.tiny ? 'Small closed shapes, scattered but not in rows.' : 'Draw the outline and the hard edges. Stop where something sits in front.', out.slice(i, i + 14));
    const det = list.flatMap(g => g.det), says = new Map(); for (const d of det) { const s = d.say || 'Details on the ' + name.toLowerCase(); if (!says.has(s)) says.set(s, []); says.get(s).push(...d.seg.map(c => line(c, d.w))); }
    for (const [say, ls] of says) for (let i = 0; i < ls.length; i += 16) step(i ? say + ', carried on' : say, 'Lighter lines that follow the surface.', ls.slice(i, i + 16));
  }
  const hl = hatched.map(c => line(c, .4));
  for (let i = 0; i < hl.length; i += 24) step(i ? 'More hatching' : 'Shade with hatching', 'Quick parallel strokes on the sides turned away from the light.', hl.slice(i, i + 24));
  return { steps, fills, grads: [], clips: [], W, H };
}
const plen = P => { let l = 0; for (let i = 1; i < P.length; i++) l += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return l; };
/* ten ways of looking at each model */
const VIEWS = [
  ['from the front', .12, .28, 1], ['turned left', .65, .4, 1], ['turned right', -.65, .4, 1], ['corner on', .8, .62, 1], ['from high up', .35, .95, 1],
  ['at eye level', -.3, .06, 1], ['from the side', 1.45, .3, 1], ['from behind', 2.65, .42, 1], ['tipped', -.4, .45, 1], ['a pair', .4, .5, 2]];
function register(group, list, wheel, pre = 'solid') {
  if (list.length !== 50) throw Error(group + ': ' + list.length);
  list.forEach(([name, tip, build], k) => VIEWS.forEach(([way, yaw, pitch, count], v) => FLOWERS.push({
    id: `${pre}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${v + 1}`, name: `${name}, ${way}`, latin: '', group, tip, size: 30,
    draw(S) { S.finish = () => {
      const M = new Model(S.r), c = wheel[(k + v * 3) % wheel.length];
      if (count === 2) { M.at({ p: [-52, 0, -30], ry: .5 }, () => build(M, c, v)); const n = M.parts.length; M.at({ s: .72, p: [78, -26, 62], ry: -.7 }, () => build(M, wheel[(k + v * 3 + 4) % wheel.length], v)); M.parts.slice(n).forEach(p => { p.name = 'Second one: ' + p.name.toLowerCase(); p.o = { ...p.o, order: 1 }; });
        const low = ps => ps.reduce((m, p) => p.tris.reduce((n, t) => Math.min(n, t[0][1], t[1][1], t[2][1]), m), 1e9), a = low(M.parts.slice(0, n)), b = M.parts.slice(n), d = a - low(b), up = p => [p[0], p[1] + d, p[2]]; b.forEach(p => { p.tris = p.tris.map(t => t.map(up)); p.lines.forEach(l => { l.pts = l.pts.map(up); }); }); }
      else M.at(v === 8 ? { rz: .32, rx: -.1 } : {}, () => build(M, c, v));
      return picture(M, { yaw, pitch }, S.r);
    }; }
  })));
}
const WHEEL = ['#e2574c', '#4f8fd6', '#f2b53c', '#5cb07a', '#9a74c8', '#ef8a5a', '#4bb3b0', '#e87ca6', '#8fa3b8', '#c9a06a'];
/* ---- the shapes ---- */
const phi = (1 + Math.sqrt(5)) / 2;
const perms = v => [[v[0], v[1], v[2]], [v[1], v[2], v[0]], [v[2], v[0], v[1]]];
const signs = v => v.reduce((out, x) => out.flatMap(p => x ? [[...p, x], [...p, -x]] : [[...p, 0]]), [[]]);
const uniq = V => [...new Map(V.map(p => [p.map(x => x.toFixed(3)).join(), p])).values()];
const cyclic = (...vs) => uniq(vs.flatMap(v => signs(v).flatMap(perms)));
const allPerm = v => uniq([...perms(v), ...perms([v[1], v[0], v[2]])].flatMap(signs));
const fitR = (V, R = 100) => mul2(V, R / Math.max(...V.map(p => Math.hypot(...p))));
const mul2 = (V, k) => V.map(p => mul(p, k));
const ring = (n, r, y, off = 0) => seq(n).map(i => [Math.sin((i + off) / n * TAU) * r, y, Math.cos((i + off) / n * TAU) * r]);
const poly = (n, r, off = .5) => seq(n).map(i => [Math.sin((i + off) / n * TAU) * r, Math.cos((i + off) / n * TAU) * r]);
/* hull solids also get a ruled inner line on every face so the flat sides read clearly */
function solid(M, name, col, V) {
  const P = M.hull(name, col, V, { size: 100 });
  const faces = new Map(); P.tris.forEach(t => { const k = t[0].map(x => x.toFixed(1)).join(); (faces.get(k) || faces.set(k, { c: t[0], e: [] }).get(k)).e.push(t); });
  for (const f of faces.values()) { const loop = f.e.map(t => t[1]); loop.push(loop[0]); const pts = loop.map(p => p.map((x, i) => mix(f.c[i], x, .86))); P.lines.push({ pts, w: .4, say: 'A thin border inside each face' }); }
  return P;
}
const prismV = (n, r, h, r2 = r) => [...ring(n, r, -h / 2, .5), ...ring(n, r2, h / 2, .5)];
const meridians = (P, n, m, say) => { for (let i = 0; i < n; i++) P.lines.push({ pts: seq(41).map(j => P.world(i / n, j / 40)), w: .5, say: say || 'Lines running from end to end' }); for (let j = 1; j < m; j++) P.lines.push({ pts: seq(65).map(i => P.world(i / 64, j / m)), w: .5, say: say || 'Rings round the shape' }); };
/* wrap a surface so lines can be asked for in world space */
const grid = (M, P, n, m) => { P.world = (u, v) => M.tf(P.f(u, v)); meridians(P, n, m); return P; };
const L = (M, name, col, prof, n = 8, m = 1) => grid(M, M.lathe(name, col, prof), n, m);
const split = (a, b, k) => seq(k + 1).map(i => [mix(a[0], b[0], i / k), mix(a[1], b[1], i / k)]);
const knotty = (M, c, f, r, n = 160) => { const path = seq(n + 1).map(i => f(i / n * TAU)); const T = M.tube('Looping bar', c, path, r, { smooth: false, closed: true, n: 20 }); T.world = (u, v) => M.tf(T.f(u, v)); for (let i = 0; i < 6; i++) T.lines.push({ pts: seq(n + 1).map(j => T.world(i / 6, j / n)), w: .45, say: 'Lines along the bar' }); for (let j = 0; j < 28; j++) T.lines.push({ pts: seq(17).map(i => T.world(i / 16, j / 28)), w: .45, say: 'Bands round the bar' }); };
const extr = (M, name, col, P, h) => { const s = M.prism(name, col, P, -h / 2, h / 2); for (const y of [-h / 4, 0, h / 4]) s.draw([...P, P[0]].map(p => [p[0], y, p[1]]), .45, 'Contour lines round the sides'); return s; };
const tile = (M, c, w, h, d, p, name = 'Block') => M.at({ p }, () => solid(M, name, c, signs([w / 2, h / 2, d / 2])));
const SOLIDS = [
  ['Cube', 'Twelve edges; the three sets stay parallel.', (M, c) => solid(M, 'Cube', c, signs([62, 62, 62]))],
  ['Cuboid', 'A stretched box: length, height and depth all differ.', (M, c) => solid(M, 'Cuboid', c, signs([95, 45, 55]))],
  ['Sphere', 'Curved guide rings make a circle read as a ball.', (M, c) => L(M, 'Sphere', c, seq(33).map(i => { const t = (i / 32 - .5) * PI; return [Math.cos(t) * 80, Math.sin(t) * 80]; }), 12, 8)],
  ['Cylinder', 'The circles at both ends become ovals.', (M, c) => L(M, 'Cylinder', c, [[0, -80], [50, -80], ...split([50, -80], [50, 80], 4).slice(1), [0, 80]], 12, 6)],
  ['Cone', 'Two straight sides meeting at a point above an oval.', (M, c) => L(M, 'Cone', c, [[0, -70], ...split([70, -70], [0, 90], 8)], 12, 9)],
  ['Square pyramid', 'The tip sits over the middle of the square.', (M, c) => solid(M, 'Pyramid', c, [...signs([65, 0, 65]).map(p => [p[0], -55, p[2]]), [0, 75, 0]])],
  ['Triangular prism', 'Two matching triangles joined by three rectangles.', (M, c) => M.at({ rx: PI / 2 }, () => solid(M, 'Prism', c, prismV(3, 68, 140)))],
  ['Hexagonal prism', 'Six flat sides, like a pencil.', (M, c) => solid(M, 'Prism', c, prismV(6, 60, 130))],
  ['Torus', 'A ring doughnut shape: the hole is an oval too.', (M, c) => M.at({ rx: .25 }, () => { const T = M.torus('Ring', c, 72, 30, { flat: true, n: 24 }); T.world = (u, v) => M.tf(T.f(u, v)); for (let j = 0; j < 24; j++) T.lines.push({ pts: seq(25).map(i => T.world(i / 24, j / 24)), w: .45, say: 'Rings round the tube' }); for (let i = 0; i < 8; i++) T.lines.push({ pts: seq(49).map(j => T.world(i / 8, j / 48)), w: .45, say: 'Circles round the ring' }); })],
  ['Tetrahedron', 'Four triangles; the simplest solid.', (M, c) => solid(M, 'Tetrahedron', c, fitR([[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], 105))],
  ['Octahedron', 'Eight triangles, two pyramids base to base.', (M, c) => solid(M, 'Octahedron', c, fitR(cyclic([1, 0, 0]), 100))],
  ['Dodecahedron', 'Twelve pentagons.', (M, c) => solid(M, 'Dodecahedron', c, fitR([...signs([1, 1, 1]), ...cyclic([0, 1 / phi, phi])], 95))],
  ['Icosahedron', 'Twenty triangles, five at every corner.', (M, c) => solid(M, 'Icosahedron', c, fitR(cyclic([0, 1, phi]), 95))],
  ['Cuboctahedron', 'Squares and triangles taking turns.', (M, c) => solid(M, 'Cuboctahedron', c, fitR(cyclic([1, 1, 0]), 95))],
  ['Truncated tetrahedron', 'A tetrahedron with its corners sliced off.', (M, c) => solid(M, 'Solid', c, fitR(uniq([[3, 1, 1], [1, 3, 1], [1, 1, 3]].flatMap(v => [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(s => v.map((x, i) => x * s[i])))), 100))],
  ['Truncated cube', 'Octagons and little triangles.', (M, c) => solid(M, 'Solid', c, fitR(cyclic([Math.SQRT2 - 1, 1, 1]), 95))],
  ['Truncated octahedron', 'Squares and hexagons that can pack space.', (M, c) => solid(M, 'Solid', c, fitR(allPerm([0, 1, 2]), 95))],
  ['Football solid', 'Pentagons surrounded by hexagons.', (M, c) => solid(M, 'Football', c, fitR(cyclic([0, 1, 3 * phi], [1, 2 + phi, 2 * phi], [phi, 2, 2 * phi + 1]), 92))],
  ['Rhombicuboctahedron', 'Eighteen squares and eight triangles.', (M, c) => solid(M, 'Solid', c, fitR(cyclic([1, 1, 1 + Math.SQRT2]), 95))],
  ['Rhombic dodecahedron', 'Twelve diamonds.', (M, c) => solid(M, 'Solid', c, [...signs([48, 48, 48]), ...cyclic([96, 0, 0])])],
  ['Square antiprism', 'Two squares, twisted, joined by triangles.', (M, c) => solid(M, 'Antiprism', c, [...ring(4, 70, -48), ...ring(4, 70, 48, .5)])],
  ['Hexagonal antiprism', 'A zigzag belt of twelve triangles.', (M, c) => solid(M, 'Antiprism', c, [...ring(6, 72, -45), ...ring(6, 72, 45, .5)])],
  ['Pentagonal prism', 'Five rectangles between two pentagons.', (M, c) => solid(M, 'Prism', c, prismV(5, 64, 125))],
  ['Octagonal prism', 'Eight flat sides.', (M, c) => solid(M, 'Prism', c, prismV(8, 62, 120))],
  ['Pentagonal pyramid', 'Five triangles rise from a pentagon.', (M, c) => solid(M, 'Pyramid', c, [...ring(5, 76, -55, .5), [0, 85, 0]])],
  ['Hexagonal pyramid', 'Six triangles to one tip.', (M, c) => solid(M, 'Pyramid', c, [...ring(6, 70, -55, .5), [0, 90, 0]])],
  ['Square frustum', 'A pyramid with its top cut off.', (M, c) => solid(M, 'Frustum', c, [...prismV(4, 90, 100, 45)])],
  ['Cone frustum', 'Like a bucket upside down.', (M, c) => L(M, 'Frustum', c, [[0, -60], ...split([75, -60], [40, 60], 5), [0, 60]], 16, 5)],
  ['Hemisphere', 'Half a ball, flat face up.', (M, c) => M.at({ rx: .18 }, () => L(M, 'Dome', c, [...seq(17).map(i => { const t = -PI / 2 + i / 16 * PI / 2; return [Math.cos(t) * 90, Math.sin(t) * 90 + 40]; }), [66, 40], [33, 40], [0, 40]], 12, 6))],
  ['Ellipsoid', 'A ball stretched one way.', (M, c) => L(M, 'Ellipsoid', c, seq(33).map(i => { const t = (i / 32 - .5) * PI; return [Math.cos(t) * 55, Math.sin(t) * 92]; }), 10, 8)],
  ['Capsule', 'A cylinder with rounded ends.', (M, c) => M.at({ rz: 1.1 }, () => L(M, 'Capsule', c, [...seq(13).map(i => { const t = -PI / 2 + i / 12 * PI / 2; return [Math.cos(t) * 42, Math.sin(t) * 42 - 55]; }), [42, -18], [42, 18], ...seq(13).map(i => { const t = i / 12 * PI / 2; return [Math.cos(t) * 42, Math.sin(t) * 42 + 55]; })], 10, 8))],
  ['Hollow pipe', 'Two circles at each end show the thickness.', (M, c) => M.at({ rz: PI / 2 - .2 }, () => L(M, 'Pipe', c, [[40, -85], [52, -85], ...split([52, -85], [52, 85], 4).slice(1), [40, 85], ...split([40, 85], [40, -85], 4).slice(1)], 14, 4))],
  ['Hourglass solid', 'Straight lines that sweep out a curved waist.', (M, c) => { L(M, 'Waisted solid', c, [[0, -85], ...seq(17).map(i => { const y = -85 + i / 16 * 170; return [30 * Math.sqrt(1 + (y / 45) ** 2), y]; }), [0, 85]], 16, 8); }],
  ['Bowl shape', 'A curve spun round: a paraboloid.', (M, c) => L(M, 'Bowl', c, [...seq(13).map(i => { const r = i / 12 * 85; return [r, -40 + r * r / 85]; }), ...seq(13).map(i => { const r = (12 - i) / 12 * 77; return [r, -30 + r * r / 85]; })], 12, 6)],
  ['Coil spring', 'Each turn is an oval hiding part of the next.', (M, c) => { const T = M.tube('Coil', c, seq(241).map(i => { const t = i / 240, g = t * 6 * TAU; return [Math.sin(g) * 52, -85 + t * 170, Math.cos(g) * 52]; }), 9, { smooth: false, n: 14 }); T.world = (u, v) => M.tf(T.f(u, v)); for (let i = 0; i < 3; i++) T.lines.push({ pts: seq(241).map(j => T.world(i / 3 + .1, j / 240)), w: .4, say: 'A line along the wire' }); }],
  ['Trefoil knot', 'One bar that passes over and under itself three times.', (M, c) => M.at({ rx: .5 }, () => knotty(M, c, t => [(Math.sin(t) + 2 * Math.sin(2 * t)) * 32, (Math.cos(t) - 2 * Math.cos(2 * t)) * 32, -Math.sin(3 * t) * 34], 15))],
  ['Cinquefoil knot', 'Five crossings in one loop.', (M, c) => M.at({ rx: .45 }, () => knotty(M, c, t => { const r = 62 + 26 * Math.cos(5 * t); return [r * Math.cos(2 * t), r * Math.sin(2 * t), 30 * Math.sin(5 * t)]; }, 11, 220))],
  ['Mobius strip', 'A band with half a twist has only one side.', (M, c) => M.at({ rx: -.9 }, () => { const f = (u, v) => { const g = u * TAU, w = (v - .5) * 62, r = 78 + w * Math.cos(g / 2); return [r * Math.cos(g), w * Math.sin(g / 2), r * Math.sin(g)]; }; const P = M.surf('Twisted band', c, f, 96, 6, {}); for (const v of [.17, .5, .83]) P.draw(seq(193).map(i => f(i / 192, v)), .5, 'Lines along the band'); for (let i = 0; i < 36; i++) P.draw(seq(7).map(j => f(i / 36, j / 6)), .45, 'Cross lines that show the twist'); })],
  ['Twisted column', 'Each square layer turns a little more.', (M, c) => { const f = (u, v) => { const k = Math.min(3, Math.floor(u * 4 + 1e-9)), t = u * 4 - k, a = k / 4 * TAU + PI / 4 + v * 1.7, b = (k + 1) / 4 * TAU + PI / 4 + v * 1.7; return [mix(Math.sin(a), Math.sin(b), t) * 58, -90 + v * 180, mix(Math.cos(a), Math.cos(b), t) * 58]; }; const P = M.surf('Column', c, f, 16, 36, {}); for (let j = 0; j <= 18; j++) P.draw(seq(17).map(i => f(i / 16, j / 18)), .5, 'Square layers, each one turned'); M.prism('Top', c, [0, 1, 2, 3].map(k => { const p = f(k / 4, 1); return [p[0], p[2]]; }), 89, 90); }],
  ['Spiral shell', 'A tube that grows as it winds.', (M, c) => M.at({ rx: .75 }, () => { const path = seq(181).map(i => { const t = i / 180, g = t * 3 * TAU, r = 8 * Math.exp(t * 2); return [Math.cos(g) * r, 40 - t * 70, Math.sin(g) * r]; }); const T = M.tube('Shell coil', c, path, t => 4 + 36 * t * t, { smooth: false, n: 24 }); T.world = (u, v) => M.tf(T.f(u, v)); for (let j = 4; j < 46; j++) T.lines.push({ pts: seq(25).map(i => T.world(i / 24, j / 46)), w: .5, say: 'Growth rings' }); })],
  ['Star prism', 'A five pointed star with thickness.', (M, c) => M.at({ rx: PI / 2 - .1 }, () => extr(M, 'Star', c, seq(10).map(i => { const g = i / 10 * TAU + PI, r = i % 2 ? 42 : 100; return [Math.sin(g) * r, Math.cos(g) * r]; }), 48))],
  ['Cross prism', 'Twelve corners, all square.', (M, c) => M.at({ rx: PI / 2 - .15 }, () => extr(M, 'Cross', c, [[-28, -85], [28, -85], [28, -28], [85, -28], [85, 28], [28, 28], [28, 85], [-28, 85], [-28, 28], [-85, 28], [-85, -28], [-28, -28]], 52))],
  ['Heart prism', 'Two round tops and one point.', (M, c) => M.at({ rx: PI / 2 - .1 }, () => extr(M, 'Heart', c, seq(72).map(i => { const t = i / 72 * TAU; return [96 * Math.sin(t) ** 3, -(78 * Math.cos(t) - 30 * Math.cos(2 * t) - 12 * Math.cos(3 * t) - 6 * Math.cos(4 * t)) ]; }), 46))],
  ['Staircase', 'Every step has the same rise and tread.', (M, c) => M.at({ rx: PI / 2 }, () => M.at({ rx: -PI / 2 }, () => { for (let i = 0; i < 5; i++) tile(M, c, 34, 28 * (i + 1), 90, [-68 + i * 34, -70 + 14 * (i + 1), 0], 'Steps'); }))],
  ['Archway', 'A semicircle resting on two posts.', (M, c) => M.at({ rx: PI / 2 }, () => extr(M, 'Arch', c, [[-85, 80], [-85, -5], ...seq(17).map(i => { const g = PI - i / 16 * PI; return [Math.cos(g) * 85, -5 - Math.sin(g) * 85]; }).slice(1), [85, 80], [50, 80], [50, -5], ...seq(17).map(i => { const g = i / 16 * PI; return [Math.cos(g) * 50, -5 - Math.sin(g) * 50]; }).slice(1), [-50, 80]], 56))],
  ['L block', 'A box with a bite out of it.', (M, c) => M.at({ rx: PI / 2 }, () => extr(M, 'L block', c, [[-70, -85], [-15, -85], [-15, 30], [75, 30], [75, 85], [-70, 85]], 70))],
  ['Stacked cubes', 'Three cubes, each turned differently.', (M, c) => [[70, -55, 0, 0], [52, 6, .6, 1], [36, 50, 1.2, 2]].forEach(([s, y, a, i]) => M.at({ p: [0, y, 0], ry: a }, () => solid(M, ['Bottom cube', 'Middle cube', 'Top cube'][i], tint(c, '#ffffff', i * .2), signs([s / 2, s / 2, s / 2]))))],
  ['Ball on a block', 'A sphere touching a flat face at one point.', (M, c) => { solid(M, 'Block', tint(c, '#2c2440', .1), signs([62, 38, 62])); M.at({ p: [0, 90, 0] }, () => L(M, 'Ball', tint(c, '#ffffff', .25), seq(25).map(i => { const t = (i / 24 - .5) * PI; return [Math.cos(t) * 52, Math.sin(t) * 52]; }), 10, 6)); }],
  ['Linked rings', 'Two rings threaded through each other.', (M, c) => { const ringAt = (name, col, o) => M.at(o, () => { const T = M.torus(name, col, 62, 14, { flat: true, n: 18 }); for (let j = 0; j < 30; j++) T.draw(seq(19).map(i => T.f(i / 18, j / 30)), .45, 'Bands round the rings'); }); ringAt('First ring', c, { p: [-32, 0, 0], rx: .35 }); ringAt('Second ring', tint(c, '#ffffff', .35), { p: [32, 0, 0], rx: PI / 2 + .35 }); }],
  ['Gear wheel', 'Equal teeth spaced round a circle.', (M, c) => M.at({ rx: PI / 2 - .2 }, () => { const P = seq(14).flatMap(i => [[.0, 70], [.18, 92], [.46, 92], [.64, 70]].map(([f, r]) => { const g = (i + f) / 14 * TAU; return [Math.sin(g) * r, Math.cos(g) * r]; })); const s = M.prism('Gear', c, P, -18, 18, { c: [0, 0] }); for (const r of [52, 34]) s.draw(seq(49).map(i => [Math.sin(i / 48 * TAU) * r, 19, Math.cos(i / 48 * TAU) * r]), .7, 'Rings on the face'); M.lathe('Hub', tint(c, '#ffffff', .3), [[0, 18], [24, 18], [24, 40], [12, 40], [12, 30], [0, 30]]); for (let i = 0; i < 6; i++) M.spot('Holes', '#4a4252', [Math.sin(i / 6 * TAU) * 43, 18.5, Math.cos(i / 6 * TAU) * 43], [0, 1, 0], 7); })],
];
register('Showpiece solids', SOLIDS, WHEEL);
}

;return FLOWERS; });
