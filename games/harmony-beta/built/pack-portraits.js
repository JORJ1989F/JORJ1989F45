/* made by build.js; change the original file instead */
PACK("portraits", () => {
const FLOWERS = [];
/* 500 realistic portraits of invented people. Uses the tools in sketch.js, same format as flowers.js.
   Load after sketch.js and before app.js. Entries are added to the end of FLOWERS if it exists,
   and are always available on their own as PORTRAITS.
   Each head is a small 3D model: it is turned, lit from one side and then traced into lines and tones. */
{
const OUT = [];
const mkr = seed => { let s = 11; for (const c of String(seed)) s = (Math.imul(s, 33) + c.charCodeAt(0)) >>> 0; const f = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f(); return f; };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, sin = Math.sin, cos = Math.cos, sq = v => v * v;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const al = (c, a) => c + Math.round(clamp(a, 0, 1) * 255).toString(16).padStart(2, '0');
/* value from a table of [position, value] pairs, eased between them */
const table = K => v => { if (v <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (v <= K[i][0]) { const a = K[i - 1], b = K[i], p = K[i - 2] || a, n = K[i + 1] || b, h = b[0] - a[0], t = (v - a[0]) / h, m0 = i > 1 ? (b[1] - p[1]) / (b[0] - p[0]) * h : (b[1] - a[1]), m1 = i < K.length - 1 ? (n[1] - a[1]) / (n[0] - a[0]) * h : (b[1] - a[1]), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a[1] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * b[1] + (t3 - t2) * m1; } return K[K.length - 1][1]; };
const along = (P, t) => { const q = clamp(t, 0, 1) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(q)), f = q - i; return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)]; };
/* spread points evenly along a line */
const even = (P, n) => { const d = [0]; for (let i = 1; i < P.length; i++) d.push(d[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const T = d[d.length - 1], out = []; let j = 1; for (let i = 0; i <= n; i++) { const t = T * i / n; while (j < d.length - 1 && d[j] < t) j++; const f = (t - d[j - 1]) / (d[j] - d[j - 1] || 1); out.push([lerp(P[j - 1][0], P[j][0], f), lerp(P[j - 1][1], P[j][1], f)]); } return out; };
/* a stroke that is thick in the middle and thin at the ends */
const taper = (P, w, f = u => Math.pow(sin(Math.PI * u), .7)) => { const A = [], B = []; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, h = w / 2 * f(i / (P.length - 1)); A.push([p[0] - dy / l * h, p[1] + dx / l * h]); B.push([p[0] + dy / l * h, p[1] - dx / l * h]); }); return [...A, ...B.reverse()]; };

/* ---------- the head ---------- */
function head(p) {
  const j = p.jaw, W0 = 81 * p.wide;
  const kW = table([[-45, 1], [-10, .985], [20, .945], [45, .87 + j * .05], [68, .765 + j * .09], [86, .60 + j * .09], [100, .43 + j * .08]]);
  const kF = table([[-45, 90], [-14, 95], [0, 93], [30, 94], [60, 97], [80, 96], [100, 91]]), kB = table([[-45, 104], [0, 98], [25, 66], [50, 24], [100, 6]]);
  const cap = y => y < -45 ? Math.pow(Math.max(0, 1 - Math.pow((-45 - y) / 75, 2.25)), .5) : y > 100 ? Math.pow(Math.max(0, 1 - Math.pow((y - 100) / 21, 2.3)), .5) : 1;
  const W = y => W0 * kW(y) * cap(y), F = y => kF(y) * cap(y), B = y => kB(y) * cap(y), N = 2.35;
  const nw = p.noseW, np = p.noseP, tip = 43 * p.noseL, base = tip + 8.5, sp = p.eyeGap, g = (x, y, cx, cy, sx, sy) => { const a = (x - cx) / sx, b = (y - cy) / sy, q = a * a + b * b; return q > 9 ? 0 : Math.exp(-q); };
  /* bumps and hollows on the front of the face */
  const D = (x, y) => {
    const ax = Math.abs(x); let d = 0;
    if (y > -30 && y < base + 12) { const t = clamp((y + 12) / (tip + 12), 0, 1), h = lerp(4.5, 25 * np, Math.pow(t, 1.15)) * (y < -12 ? Math.exp(-sq((y + 12) / 9)) : 1) * (y > tip ? Math.exp(-sq((y - tip) / 6.5)) : 1), s = lerp(6.5, 9.5 * nw, t); d += h * Math.exp(-Math.pow(ax / s, 2.1)); d += 9.5 * np * g(ax, y, 11.5 * nw, tip + 2, 5.5, 6); }
    d += (4 + 3 * j) * g(ax, y, 27, -17, 24, 7); d -= 11 * g(ax, y, sp - 3, -2, 21, 11); d += 5.5 * g(ax, y, sp, 1, 14, 8);
    d += (4 + 3 * p.bone) * g(ax, y, 49, 24, 18, 14); d -= (2 + 5 * p.bone) * g(ax, y, 50, 58, 15, 20);
    d += 5 * g(x, y, 0, 76, 26, 17); d += 3.6 * g(x, y, 0, 69.5, 17, 4.2); d += 4.6 * g(x, y, 0, 83, 14, 5); d -= 3 * g(x, y, 0, 75.5, 22, 1.9); d -= 5 * g(x, y, 0, 94, 17, 5); d += (6 + 3 * j) * g(x, y, 0, 107, 17, 9);
    if (p.fold) { const u = clamp((y - 44) / 40, 0, 1), fx = lerp(17, 33, u); d -= p.fold * 4 * Math.exp(-sq((ax - fx) / 4)) * smooth(38, 50, y) * (1 - smooth(78, 92, y)); d += p.fold * 3 * Math.exp(-sq((ax - fx - 9) / 7)) * smooth(38, 52, y) * (1 - smooth(74, 90, y)); }
    if (p.bags) d += p.bags * (2.6 * g(ax, y, sp, 13, 14, 4) - 2 * g(ax, y, sp, 19, 15, 3));
    return d;
  };
  const cy = cos(p.yaw * DEG), sy = sin(p.yaw * DEG), cp = cos(p.pitch * DEG), spt = sin(p.pitch * DEG), cr = cos(p.roll * DEG), sr = sin(p.roll * DEG);
  const turn = (x, y, z) => { y = y > 0 ? y * p.low : y; const a = x * cy + z * sy, c = -x * sy + z * cy, b = y * cp - c * spt, e = y * spt + c * cp, v = b - 110; return [200 + a * cr - v * sr, 210 + 110 + a * sr + v * cr, e]; };
  const surf = (x, y) => F(y) * Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(x) / (W(y) || 1)), N)), 1 / N);
  const face = (x, y, dz = 0) => { const q = turn(x, y, surf(x, y) + D(x, y) + dz); return [q[0], q[1]]; };
  const skull = (ph, y, off = 0) => { const s = sin(ph * DEG), c = cos(ph * DEG), e = 2 / N, q = turn(Math.sign(s) * Math.pow(Math.abs(s), e) * (W(y) + off), y, Math.sign(c) * Math.pow(Math.abs(c), e) * ((c > 0 ? F(y) : B(y)) + off)); return [q[0], q[1], q[2]]; };
  /* mesh */
  const nu = 88, nv = 94, X = new Float32Array(nu * nv), Y = new Float32Array(nu * nv), Z = new Float32Array(nu * nv), FX = new Float32Array(nu * nv), FY = new Float32Array(nu * nv);
  for (let v = 0; v < nv; v++) {
    const y = 0.5 - 120.5 * cos(Math.PI * (v + .5) / nv), w = W(y), f = F(y), b = B(y);
    for (let u = 0; u < nu; u++) { const a = (-128 + 256 * u / (nu - 1)) * DEG, s = sin(a), c = cos(a), x = Math.sign(s) * Math.pow(Math.abs(s), 2 / N) * w, z = c > 0 ? Math.pow(c, 2 / N) * f + D(x, y) * smooth(0, .3, c) : -Math.pow(-c, 2 / N) * b, q = turn(x, y, z), i = v * nu + u; X[i] = q[0]; Y[i] = q[1]; Z[i] = q[2]; FX[i] = c > 0 ? x : 999; FY[i] = y; }
  }
  /* outline, measured from the middle of the head */
  const C = turn(0, 0, 0), NB = 150, raw = new Float32Array(NB);
  for (let i = 0; i < X.length; i++) { const dx = X[i] - C[0], dy = Y[i] - C[1], k = Math.round(((Math.atan2(dx, -dy) / DEG + 360) % 360) / 360 * NB) % NB, r = Math.hypot(dx, dy); if (r > raw[k]) raw[k] = r; }
  let R = [...raw]; for (let n = 0; n < 3; n++) R = R.map((v, i) => (R[(i + NB - 1) % NB] + 2 * v + R[(i + 1) % NB]) / 4);
  let RS = R.map((v, i) => Math.max(...range(9).map(k => R[(i + k - 4 + NB) % NB]))); for (let n = 0; n < 5; n++) RS = RS.map((v, i) => (RS[(i + NB - 1) % NB] + 2 * v + RS[(i + 1) % NB]) / 4);
  R = R.map((v, i) => Math.max(v, RS[i] - 4.5)); R = R.map((v, i) => (R[(i + NB - 1) % NB] + 2 * v + R[(i + 1) % NB]) / 4);
  const rad = a => { const q = ((a % 360) + 360) % 360 / 360 * NB, i = Math.floor(q), f = q - i; return lerp(R[i % NB], R[(i + 1) % NB], f); };
  const rim = (a, v = 0) => { const q = ((a % 360) + 360) % 360 / 360 * NB, i = Math.floor(q), f = q - i, w = clamp(v / 5, 0, 1); return polar(C[0], C[1], a, lerp(rad(a), lerp(RS[i % NB], RS[(i + 1) % NB], f), w) + v); };
  return { turn, face, skull, rim, rad, C, W, D, mesh: { X, Y, Z, FX, FY, nu, nv }, tip, base, nw, sp };
}

/* light the mesh, then trace bands of equal tone */
function tones(h, p) {
  const { X, Y, Z, FX, FY, nu, nv } = h.mesh, c = 3.2, x0 = 70, y0 = 60, gw = 84, gh = 94, S = new Float32Array(gw * gh), K = new Float32Array(gw * gh), Ld = p.light, L = [Ld * .56, -.52, .645], g = (x, y, cx, cy, sx, sy) => { const q = sq((x - cx) / sx) + sq((y - cy) / sy); return q > 7 ? 0 : Math.exp(-q); };
  for (let v = 1; v < nv - 1; v++) for (let u = 1; u < nu - 1; u++) {
    const i = v * nu + u, ax = X[i + 1] - X[i - 1], ay = Y[i + 1] - Y[i - 1], az = Z[i + 1] - Z[i - 1], bx = X[i + nu] - X[i - nu], by = Y[i + nu] - Y[i - nu], bz = Z[i + nu] - Z[i - nu];
    let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; if (nz < .03) continue;
    let t = .30 + .70 * Math.pow(clamp((nx * L[0] + ny * L[1] + nz * L[2] + .22) / 1.22, 0, 1), 1.1); t -= .10 * (1 - smooth(0, .5, nz));
    const fx = FX[i], fy = FY[i], af = Math.abs(fx);
    if (fx < 900) { t -= .13 * g(af, fy, 17, -5, 8, 9) + .10 * g(af, fy, h.sp, -9, 18, 4) + .16 * g(fx, fy, -Ld * 7, h.base + 6, 13, 6) + .12 * g(fx, fy, 0, 93, 15, 4) + .10 * g(af, fy, 30, 76, 5, 5); t -= .10 * g(fx, fy, -Ld * 17, 30, 7, 18); }
    const gx = (X[i] - x0) / c, gy = (Y[i] - y0) / c, xi = Math.floor(gx), yi = Math.floor(gy), fu = gx - xi, fv = gy - yi;
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { const X1 = xi + a, Y1 = yi + b; if (X1 < 0 || Y1 < 0 || X1 >= gw || Y1 >= gh) continue; const w = (a ? fu : 1 - fu) * (b ? fv : 1 - fv), k = Y1 * gw + X1; S[k] += t * w; K[k] += w; }
  }
  const blur = A => { const O = new Float32Array(gw * gh); for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { let s = 0, n = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const X1 = x + a, Y1 = y + b; if (X1 < 0 || Y1 < 0 || X1 >= gw || Y1 >= gh) continue; const w = (a ? 1 : 2) * (b ? 1 : 2); s += A[Y1 * gw + X1] * w; n += w; } O[y * gw + x] = s / n; } return O; };
  const s = blur(blur(S)), k = blur(blur(K)), T = new Float32Array(gw * gh), E = new Float32Array(gw * gh);
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const i = y * gw + x, px = x0 + x * c - h.C[0], py = y0 + y * c - h.C[1]; T[i] = k[i] > 1e-4 ? s[i] / k[i] : .3; E[i] = (Math.hypot(px, py) - h.rad(Math.atan2(px, -py) / DEG)) * .03; }
  /* marching squares; all loops joined into one shape */
  const band = (lv, sign) => {
    const V = new Float32Array(gw * gh); for (let i = 0; i < V.length; i++) V[i] = Math.max(sign * (T[i] - lv), E[i] + .01) || 1e-6;
    const nx = new Map(), pt = new Map(), edge = (a, b) => { const q = a < b ? a * 65536 + b : b * 65536 + a; if (!pt.has(q)) { const t = V[a] / (V[a] - V[b]); pt.set(q, [x0 + c * lerp(a % gw, b % gw, t), y0 + c * lerp(Math.floor(a / gw), Math.floor(b / gw), t)]); } return q; };
    for (let y = 0; y < gh - 1; y++) for (let x = 0; x < gw - 1; x++) {
      const a = y * gw + x, c4 = (V[a] < 0) + (V[a + 1] < 0) + (V[a + gw] < 0) + (V[a + gw + 1] < 0); if (c4 === 0 || c4 === 4) continue; const q = [a, a + 1, a + gw + 1, a + gw], m = q.map(i => V[i] < 0);
      const out = [], inn = []; for (let e = 0; e < 4; e++) { const u = m[e], w = m[(e + 1) % 4]; if (u && !w) out.push([e, edge(q[e], q[(e + 1) % 4])]); if (!u && w) inn.push([e, edge(q[e], q[(e + 1) % 4])]); }
      out.forEach(([e, id]) => { let best = inn[0], bd = 9; inn.forEach(z => { const d = (e - z[0] + 4) % 4; if (d < bd) { bd = d; best = z; } }); nx.set(id, best[1]); });
    }
    const loops = []; while (nx.size) { const st = nx.keys().next().value; let q = st; const P = []; while (nx.has(q)) { P.push(pt.get(q)); const z = nx.get(q); nx.delete(q); q = z; } if (P.length > 7) loops.push(P); }
    if (!loops.length) return null; const o = loops[0][0], out = [...loops[0], o]; loops.slice(1).forEach(l => out.push(...l, l[0], o)); return out;
  };
  const at = (x, y) => { const X1 = Math.round((x - x0) / c), Y1 = Math.round((y - y0) / c); return X1 < 0 || Y1 < 0 || X1 >= gw || Y1 >= gh || E[Y1 * gw + X1] > -.04 ? 1 : T[Y1 * gw + X1]; };
  return { band, at };
}

/* drop points that do not change the shape */
const thin = (P, tol) => { if (P.length < 4) return P; const keep = new Uint8Array(P.length); keep[0] = keep[P.length - 1] = 1; const st = [[0, P.length - 1]]; while (st.length) { const [a, b] = st.pop(); if (b - a < 2) continue; const A = P[a], B = P[b], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy); let m = 0, k = -1; for (let i = a + 1; i < b; i++) { const d = l < 1e-6 ? Math.hypot(P[i][0] - A[0], P[i][1] - A[1]) : Math.abs((P[i][0] - A[0]) * dy - (P[i][1] - A[1]) * dx) / l; if (d > m) { m = d; k = i; } } if (m > tol) { keep[k] = 1; st.push([a, k], [k, b]); } } return P.filter((_, i) => keep[i]); };
/* same result as Sketch.finish, but true to the page (no wobble) and much lighter for shaded drawings */
function finishFace(W = 400, H = 500, pad = 14) {
  const solids = this.items.filter(i => i.mask && !i.paint).map(i => ({ z: i.z, m: i.mask, b: bbox(i.mask) })), all = [];
  for (const it of this.items) {
    if (it.paint) { it.segs = []; continue; }
    if (it.dot) { it.segs = [it.pts]; continue; }
    const P = [it.pts[0]]; for (let i = 1; i < it.pts.length; i++) { const a = it.pts[i - 1], b = it.pts[i], m = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3.2); for (let j = 1; j <= m; j++) P.push([lerp(a[0], b[0], j / m), lerp(a[1], b[1], j / m)]); }
    const bb = bbox(P), over = it.guide ? [] : solids.filter(q => q.z > it.z && q.b[0] < bb[2] && q.b[2] > bb[0] && q.b[1] < bb[3] && q.b[3] > bb[1]), vis = p => !over.some(q => p[0] > q.b[0] && p[0] < q.b[2] && p[1] > q.b[1] && p[1] < q.b[3] && inside(q.m, p[0], p[1]));
    const cut = (a, b) => { for (let i = 0; i < 4; i++) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (vis(m)) a = m; else b = m; } return a; }, segs = []; let cur = null, prev = null, pv = false;
    if (!over.length) segs.push(P); else for (const p of P) { const v = vis(p); if (v) { if (!cur) segs.push(cur = prev ? [cut(p, prev)] : []); cur.push(p); } else if (pv) { cur.push(cut(prev, p)); cur = null; } prev = p; pv = v; }
    if (segs.length > 1) { const f = segs[0], l = segs[segs.length - 1], a = f[0], b = l[l.length - 1]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < .6 && vis(a)) { segs.pop(); segs[0] = [...l, ...f.slice(1)]; } }
    it.segs = segs.filter(q => len(q) > (it.w < .5 ? 2.5 : 4)); if (!it.guide) it.segs.forEach(q => all.push(...q));
  }
  const b = bbox(all), s = Math.min((W - 2 * pad) / (b[2] - b[0]), (H - 2 * pad) / (b[3] - b[1]), 1.45), tx = W / 2 - s * (b[0] + b[2]) / 2, ty = H - pad - s * b[3], f = p => [p[0] * s + tx, p[1] * s + ty];
  const poly = g => 'M' + g.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L') + (g.length < 2 ? 'l.1 .1' : ''), steps = this.steps.map(st => ({ say: st.say, hint: st.hint, guide: st.guide, lines: st.items.flatMap(it => it.segs.map(g => ({ d: poly((it.dot ? g : thin(g, .1)).map(f)), l: it.dot ? 3 : Math.max(3, len(g) * s), w: it.w, dot: it.dot }))) })).filter(st => st.lines.length);
  const fills = this.items.filter(i => i.mask).sort((a, b) => a.z - b.z).map(it => ({ d: 'M' + thin(it.mask, .16).map(p => f(p).map(r1).join(' ')).join('L') + 'Z', c: it.fill }));
  return { steps, fills, grads: this.grads.map(g => { const p = f([g.x, g.y]); return { x: r1(p[0]), y: r1(p[1]), r: r1(g.r * s), c: g.c }; }) };
}

/* ---------- drawing ---------- */
function portrait(S, p) {
  const r = mkr(p.seed), h = head(p), { face: Fp, skull, rim, C } = h, sg = p.yaw < 0 ? -1 : 1, near = -sg, turnA = Math.abs(p.yaw);
  const un = P => P; S.finish = finishFace;
  const shape = (P, fill, z, say, hint = '', o = {}) => S.add(un(o.line || [...P, P[0]]), { mask: un(P), fill, z, say, hint, w: o.w || .7, solid: true });
  const line = (P, z, say, hint = '', w = .55) => S.ln(un(P), { z, say, hint, w });
  const paint = (P, fill, z) => { const it = S.add([[0, 0], [0, 0]], { mask: un(P), fill, z }); it.paint = it.bg = true; return it; }; /* colour only: no line, hides nothing */
  const glow = (x, y, R, c, a, z, mask) => { const f = S.gr(x, y, R, al(c, a), al(c, a * .55), al(c, a * .15), al(c, 0)); paint(mask || ell(x, y, R), f, z); };
  const sk = p.skin, sh = p.shade, hc = p.hair, hd = mix(hc, '#0d0a0c', .5), hl = mix(hc, p.shine, .5);

  /* backdrop */
  { const f = S.gr(200, 215, 285, al(p.back, .95), al(p.back, .8), al(p.back, .35), al(p.back, 0)); S.add([[200, 200], [200, 200]], { mask: ell(200, 215, 285), fill: f, z: -9000 }).paint = true; }

  /* guides */
  const gl = (P, say, hint) => S.ln(un(P), { guide: true, say, hint });
  gl(range(61).map(i => rim(i * 6)), 'Light guide: the head', 'An egg shape, narrower at the chin. Press softly; it gets rubbed out.');
  gl(range(30).map(i => Fp(0, -112 + 230 * i / 29, -h.D(0, -112 + 230 * i / 29))), 'Light guide: centre line', turnA > 6 ? 'It bends because the head is turned. Nose, lips and chin all sit on it.' : 'Straight down the middle. Everything balances on it.');
  [[0, 'Light guide: eye line', 'Halfway down the head. Most people put the eyes too high.'], [h.base, 'Light guides: nose and mouth', 'The nose ends about halfway from the eyes to the chin. The mouth is a third of the way below it.'], [75.5]].forEach(([y, s, t]) => gl(range(25).map(i => { const x = h.W(y) * .86 * (-1 + i / 12); return Fp(x, y, -h.D(x, y)); }), s, t));

  /* ---- head ---- */
  const HO = range(121).map(i => rim(i * 3));
  shape(HO, sk, 0, 'Shape of the face', 'Follow the egg, but let the cheekbone and jaw show as gentle corners.', { w: .55 });
  const tn = tones(h, p);
  [.86, .80, .74, .68, .62, .56, .50, .44, .38, .32].forEach((lv, i) => { const b = tn.band(lv, 1); if (b) paint(b, al(i > 5 ? mix(sh, '#1a0d10', .25) : sh, p.sa * (.8 + i * .045)), .1 + i * .01); });
  [.925, .955, .98].forEach((lv, i) => { const b = tn.band(lv, -1); if (b) paint(b, al(p.lite, .13), .3 + i * .01); });
  [-1, 1].forEach(s => { const q = Fp(s * 44, 34); glow(q[0], q[1], 32, p.blush, p.rosy, .35, HO); }); { const q = Fp(0, h.tip); glow(q[0], q[1], 17, p.blush, p.rosy * .8, .35); }

  /* ---- ears ---- */
  const ear = s => {
    if (s === sg && turnA > 9) return; const nearE = s === near && turnA > 9, b = skull(s * (nearE ? 93 : 90), 2), t = skull(s * 90, -14), e = skull(s * (nearE ? 90 : 88), 44), wd = 9 + turnA * .55, dy = e[1] - t[1], zz = nearE ? .8 : -1, X = b[0], d = s;
    const pts = nearE ? [[2, .02], [wd * .55, -.09], [wd * 1.02, .06], [wd * 1.05, .34], [wd * .74, .62], [wd * .56, .88], [wd * .16, 1.02], [-2, .84]] : [[-3, .06], [5, -.05], [11.5, .06], [12, .34], [8.5, .66], [6, .92], [1, 1], [-4, .84]];
    const E = spline(pts.map(([u, v]) => [X + d * u, t[1] + dy * v]), 8); const it = shape(E, mix(sk, p.blush, .18), zz, S.earDone ? undefined : 'Ear', 'Between the eyebrow and the bottom of the nose.', { line: E, w: .65 }); S.earDone = 1;
    const k = nearE ? wd / 12 : 1, I = spline([[3 * k, .12], [8 * k, .1], [8.6 * k, .36], [5 * k, .62]].map(([u, v]) => [X + d * u, t[1] + dy * v]), 8), J = spline([[1.5 * k, .36], [5 * k, .3], [4.6 * k, .55], [1.5 * k, .66]].map(([u, v]) => [X + d * u, t[1] + dy * v]), 8);
    paint(taper(J, 5), al(sh, .5), zz + .01); line(I, zz + .02, undefined, '', .4); if (nearE) line(J, zz + .02, undefined, '', .4);
    if (p.earring && !p.coverEar) { const q = [X + d * (nearE ? wd * .34 : 3), t[1] + dy * 1.02]; if (p.earring === 'hoop') { S.earr = 1; line(ell(q[0], q[1] + 9, 7, 9), zz + .05, 'Earring', 'A small ring.', .7); } else paint(ell(q[0], q[1] + 1, 3, 3), '#f3e6c0', zz + .05), line(ell(q[0], q[1] + 1, 3, 3), zz + .05, 'Earring', '', .5); }
  };
  if (!p.hideEar) { ear(near); ear(sg); }

  /* ---- eyes ---- */
  const ew = p.eyeW, up = p.eyeUp, lo = p.eyeLo, sp = h.sp, eyes = [near, sg].map(s => {
    const lid = (u, q) => { const x = s * sp + s * ew * (u - .5), b = lerp(1.6, -p.tilt, u); return [x, b + (q < 0 ? -up * Math.pow(sin(Math.PI * Math.pow(u, .86)), .82) : lo * Math.pow(sin(Math.PI * Math.pow(u, 1.25)), .9))]; };
    const U = range(23).map(i => lid(i / 22, -1)), Lw = range(23).map(i => lid(i / 22, 1)), ix = s * sp + p.gaze, iy = -up * .22, ir = ew * .212;
    return { s, lid, U, Lw, ix, iy, ir };
  });
  const F2 = (P, dz) => P.map(q => Fp(q[0], q[1], dz));
  eyes.forEach((e, n) => {
    const { s, lid, U, Lw, ix, iy, ir } = e, nm = n ? 'Other eye' : 'First eye', uOf = x => clamp((x - s * sp) / (s * ew) + .5, 0, 1), fit = P => P.map(([x, y]) => { const u = uOf(x); return [x, clamp(y, lid(u, -1)[1] + .2, lid(u, 1)[1] - .1)]; });
    const al1 = [...U, ...Lw.slice().reverse()], c = Fp(s * sp, -1);
    paint(F2(al1), mix('#f4efe9', sk, .16), .6); paint(F2([...U, ...U.slice().reverse().map(([x, y]) => [x, y + 3.6 * sin(Math.PI * uOf(x))])]), al(sh, .42), .66);
    paint(F2(fit(ell(s * (sp - ew * .5 + 1.8), 1.6, 2.6, 1.8))), al('#c9736a', .75), .61);
    const I = F2(fit(ell(ix, iy, ir, ir))), ic = Fp(ix, iy); paint(I, mix(p.iris, '#0a0808', .55), .62); paint(F2(fit(ell(ix, iy, ir * .84, ir * .84))), S.gr(ic[0], ic[1] + ir * .4, ir * 1.05, mix(p.iris, '#fff3d0', .3), p.iris, mix(p.iris, '#0a0808', .35)), .63); paint(F2(fit(ell(ix, iy, ir * .42, ir * .42))), '#0b0909', .64);
    paint(F2(ell(ix + p.light * ir * .36, iy - ir * .30, 1.55, 1.45)), '#fffffff2', .68); paint(F2(ell(ix - p.light * ir * .4, iy + ir * .42, 1, .8)), '#ffffff66', .68);
    line(F2(U), .7, `${nm}: upper lid`, n ? 'Match the first one. Leave one eye-width between them.' : 'A curve that rises quickly and falls slowly. This is the darkest line of the eye.', 1.05);
    line(F2(Lw.slice(2, 22)), .7, undefined, '', .4);
    line(I, .7, `${nm}: iris and pupil`, 'The lid hides the top of the circle. Leave a tiny white spot of light.', .5); line(F2(fit(ell(ix, iy, ir * .42, ir * .42))), .7, undefined, '', .6);
    const lash = range(18).map(i => lid(.12 + .9 * i / 17, -1)); paint(taper(F2(lash), p.lash * 2.6 + 1, u => .35 + .65 * u), '#120c0c', .69);
    if (p.lash > .8) range(5).forEach(i => { const u = .5 + .115 * i, a = lid(u, -1), l = p.lash * 3.4; line(F2([a, [a[0] + s * l * (.35 + u * .5), a[1] - l * .62], [a[0] + s * l * (.7 + u * .75), a[1] - l * .95]]), .7, undefined, '', .4); });
    const cr = range(19).map(i => { const u = .06 + .94 * i / 18, q = lid(u, -1); return [q[0], q[1] - p.crease * Math.pow(sin(Math.PI * clamp(u * .82 + .12, 0, 1)), .7)]; });
    paint([...F2(cr), ...F2(U).reverse()], al(p.lidc, p.lidA), .58); if (p.crease > 1) line(F2(cr), .7, 'Fold above the lid', 'It follows the lid, just above.', .4);
    if (p.bags) line(F2(range(12).map(i => { const u = .08 + .6 * i / 11, q = lid(u, 1); return [q[0], q[1] + 5.5 + 2 * sin(Math.PI * u)]; })), .7, undefined, '', .3);
    if (p.crow) range(3).forEach(i => line(F2(range(6).map(k => [s * (sp + ew * .5 + 4 + k * 1.9), -4 + i * 4.4 + (i - 1) * k * .75])), .7, undefined, '', .3));
  });

  /* ---- eyebrows ---- */
  [near, sg].forEach((s, n) => {
    const by = -17 - p.browUp, M = [[sp - ew * .52, by + .3], [sp - ew * .12, by - 2], [sp + ew * .3, by - 4 - p.arch], [sp + ew * .74, by + 1.5]].map(q => [s * q[0], q[1]]), m = spline(M, 8), T = u => (u < .16 ? .55 + u * 2.8 : 1 - Math.pow((u - .16) / .84, 1.7) * .88);
    const bw = p.brow; paint(F2(taper(m, bw, T)), al(p.browC, .5), .71); paint(F2(taper(m.slice(2, -1), bw * .62, T)), al(p.browC, .55), .72);
    range(13).forEach(i => { const u = .02 + .93 * i / 12, q = along(m, u), t = bw * T(u); line(F2([[q[0] - s * 1, q[1] + t * .42], [q[0] + s * (1.6 + 3 * u), q[1] - t * (.32 - .3 * u)], [q[0] + s * (3 + 2 * u), q[1] - t * (.46 - .8 * u)]]), .73, i ? undefined : n ? 'Other eyebrow' : 'Eyebrow', 'Short hairs leaning outwards, not one solid line.', .34); });
  });

  /* ---- nose ---- */
  {
    const w = 12.5 * h.nw, t = h.tip, b = h.base, sd = turnA > 6 ? sg : -p.light, N = range(17).map(i => { const u = -1 + i / 8; return [u * w * .62, b - 1 + 2.4 * (1 - u * u) - Math.abs(u) * 1.6]; });
    [-1, 1].forEach(s => { const q = spline([[s * w * .28, b - .6], [s * w * .5, b - 3.4], [s * w * .8, b - 2.1]], 6); paint(F2(taper(q, 3.6)), al('#2a1110', .82), .7); line(F2(q), .7, s < 0 ? 'Nostrils' : undefined, 'Two small, soft commas. Not round holes.', .7); });
    [-1, 1].forEach(s => { if (s === sg && turnA > 21) return; line(F2(spline([[s * w * 1.0, t - 5], [s * w * 1.15, t + 1], [s * w * .96, b - 1.2]], 7)), .7, s < 0 || (sg < 0 && turnA > 21) ? 'Sides of the nose' : undefined, 'Two small brackets.', .55); });
    line(F2(N), .7, 'Under the nose', 'One soft curve. The rest of the nose is only shading.', .45);
    const br = range(15).map(i => { const u = i / 14, y = lerp(-13, t - 12, u); return [sd * lerp(7.5, 6.2 * h.nw, sin(u * 2.2)), y]; }); line(F2(br), .7, 'Bridge of the nose', 'One light line, on the side away from the light.', .26);
  }

  /* ---- mouth ---- */
  {
    const w = p.mouth, m = p.smile, y0 = 75.5, U = p.lipU, Lo = p.lipL, open = p.teeth ? 5.5 + m * 2 : 0, cy = u => -m * 7.5 * Math.pow(Math.abs(u), 2.3) + m * 1.2;
    const A = u => y0 + cy(u) - open * .3 * (1 - u * u), mid = range(33).map(i => { const u = -1 + i / 16; return [u * w, A(u) + .9 * Math.exp(-sq(u / .16)) - .5 * Math.exp(-sq((Math.abs(u) - .35) / .2))]; });
    const top = range(33).map(i => { const u = -1 + i / 16, a = Math.abs(u); return [u * w, y0 + cy(u) - open * .3 * (1 - u * u) - U * (Math.pow(1 - a, .72) * 1.32 - .42 * Math.exp(-sq(u / .13)) * 1)]; });
    const dn = range(33).map(i => { const u = -1 + i / 16; return [u * w, y0 + cy(u) + open * Math.pow(1 - u * u, .7)]; }), bot = range(33).map(i => { const u = -1 + i / 16; return [u * w * .97, y0 + cy(u) + open * Math.pow(1 - u * u, .7) + Lo * Math.pow(1 - u * u, .62)]; });
    paint(F2([...top, ...mid.slice().reverse()]), al(mix(p.lip, '#2a0c10', .22), p.lipA), .6); paint(F2([...dn, ...bot.slice().reverse()]), al(p.lip, p.lipA), .6);
    if (open) { const d2 = dn.map(q => q.slice()); paint(F2([...mid, ...d2.reverse()]), '#4a1d1f', .605); const t2 = range(27).map(i => { const u = -.86 + 1.72 * i / 26; return [u * w, y0 + cy(u) + (open - 1.2) * Math.pow(Math.max(0, 1 - sq(u / .92)), .6)]; }), t1 = range(27).map(i => { const u = -.86 + 1.72 * i / 26; return [u * w, A(u) + .3]; }); paint(F2([...t1, ...t2.reverse()]), '#f1ebe2', .606); [-.42, -.2, 0, .2, .42].forEach(u => paint(taper(F2([[u * w, A(u) + .6], [u * w, y0 + cy(u) + open * .62]]), .7), al('#8d7468', .45), .607)); }
    const hi = range(9).map(i => { const u = -.42 + .84 * i / 8; return [u * w, y0 + cy(u) + open + Lo * .45]; }); paint(taper(F2(hi), Lo * .34), al('#fff4ee', .3), .61);
    paint(taper(F2(mid), 1.5 + .5 * p.lipA), al('#35100f', .75), .62);
    line(F2(mid), .7, p.teeth ? 'Top of the smile' : 'Line between the lips', 'Start here. It dips a little in the middle.', .8); if (open) line(F2(dn), .7, 'Bottom of the smile', 'Leave the teeth as white paper.', .5);
    line(F2(top), .7, 'Upper lip', 'Two soft peaks under the nose.', .4); line(F2(bot.slice(5, 28)), .7, 'Lower lip', 'Fuller, and lighter than the top one.', .45);
    [-1, 1].forEach(s => { const q = Fp(s * (w + 1.2), y0 + cy(1)); glow(q[0], q[1], 5.5, sh, .5, .59); });
    if (m > .55 || p.fold > .3) [-1, 1].forEach(s => { if (s === sg && turnA > 20) return; line(F2(spline([[s * (h.nw * 14 + 3), h.tip + 2], [s * (w * .86 + 6), 62], [s * (w + 7 + p.fold * 2), 74 - m * 3]], 7).slice(2)), .7, s < 0 || turnA > 20 ? 'Smile lines' : undefined, 'From the nose towards the corners of the mouth. Keep them faint.', .2 + p.fold * .15); });
  }
  if (p.fore) range(p.fore).forEach(i => line(range(17).map(k => { const u = -1 + k / 8; return Fp(u * (30 - i * 3), -36 - i * 9 - 1.8 * cos(u * 3) + sin(k * 1.3 + i) * .4); }), .7, i ? undefined : 'Lines on the forehead', 'Faint and slightly wavy.', .3));
  if (p.freckles) { const D2 = []; range(34).forEach(() => { const x = (r() - .5) * 104, y = 14 + r() * 30 - Math.abs(x) * .06; if (Math.abs(x) > 6 || y > 20) D2.push(Fp(x, y)); }); D2.forEach(q => paint(ell(q[0], q[1], .7 + r() * .6), al(sh, .55), .4)); D2.slice(0, 16).forEach((q, i) => S.add(un([q, [q[0] + .2, q[1] + .2]]), { z: .7, line: true, dot: true, w: .7, say: i ? undefined : 'Freckles', hint: 'Tiny dots across the nose and cheeks. Vary the spacing.' })); }

  /* ---- beard and moustache ---- */
  const stub = (P, a, z) => paint(P, al(p.beardC, a), z);
  if (p.beard) {
    const full = p.beard === 'full' || p.beard === 'long' || p.beard === 'stubble', ln = p.beard === 'long' ? 26 : p.beard === 'full' ? 8 : 0;
    const jawR = (a, v) => rim(a, v), a0 = [104, 256], outer = range(41).map(i => { const a = lerp(a0[0], a0[1], i / 40), k = sin(Math.PI * i / 40); return rim(a, ln * Math.pow(k, 1.6) + (full && ln ? 1.5 + (i % 2) * .9 : 0)); });
    const inner = [[-74, 6], [-68, 32], [-54, 50], [-38, 59], [-24, 60], [-12, 58.5], [0, 60], [12, 58.5], [24, 60], [38, 59], [54, 50], [68, 32], [74, 6]].map(q => Fp(clamp(q[0], -h.W(q[1]) * .985, h.W(q[1]) * .985), q[1])), In = spline(inner, 6);
    const w = p.mouth, hole = range(25).map(i => { const a = i / 24 * 2 * Math.PI; return Fp(cos(a) * (w + 1.5), 77.5 + sin(a) * (sin(a) > 0 ? 11 + p.lipL * .3 : 6.5) - p.smile * 4 * sq(cos(a))); });
    const ring = full ? [...outer, ...In, outer[0], hole[0], ...hole.slice().reverse(), outer[0]] : null;
    if (p.beard === 'stubble') { stub(ring, .16, .5); stub(ring, .10, .51); range(90).forEach(() => { const a = lerp(108, 252, r()), q = rim(a, -3 - r() * 34), f = q; if (inside(ring, f[0], f[1])) paint(ell(f[0], f[1], .55), al(p.beardC, .6), .52); }); line(In.slice(6, 26), .7, 'Edge of the beard', 'Very faint. Then add tiny dots below it.', .25); }
    else if (full) {
      stub(ring, .82, .5); const oo = outer.slice(3, 38); line(oo, .7, 'Edge of the beard', 'Short, broken strokes. It hides the jaw.', .5);
      range(58).forEach(i => { const t = (i % 29) / 28, o = along(outer, .05 + .9 * t), q = along(In, .05 + .9 * (1 - t)), k0 = i < 29 ? .06 + r() * .2 : .42 + r() * .22, k1 = k0 + .28 + r() * .14, a = [lerp(q[0], o[0], k0), lerp(q[1], o[1], k0)], b = [lerp(q[0], o[0], k1), lerp(q[1], o[1], k1)], M = [(a[0] + b[0]) / 2 + (r() - .5) * 4, (a[1] + b[1]) / 2]; if (inside(hole, ...a) || inside(hole, ...b) || inside(hole, ...M)) return; const c = spline([a, M, b], 5); paint(taper(c, 2.4), al(i % 3 ? mix(p.beardC, '#0a0808', .5) : mix(p.beardC, p.shine, .5), .5), .53); line(c, .7, i ? undefined : 'Beard hairs', 'Flick downwards, following the jaw.', .35); });
    } else { /* goatee */ const g = range(29).map(i => { const a = i / 28 * 2 * Math.PI, y = 104 + sin(a) * 15; return Fp(cos(a) * (15 + 3 * sin(a)), Math.min(119, y)); }); stub(g, .8, .5); range(12).forEach(i => { const x = -12 + 24 * i / 11, c = [Fp(x, 95 + r() * 3), Fp(x * .95, 105), Fp(x * .8, 113 + r() * 4)]; line(c, .7, i ? undefined : 'Chin beard', 'Short downward flicks.', .4); }); }
  }
  if (p.tache) {
    const w = p.mouth * (p.tache === 'big' ? 1.15 : .95), th = p.tache === 'big' ? 8.5 : 5.5;
    [-1, 1].forEach(s => { const m = spline([[s * .6, 64], [s * w * .45, 66], [s * w, 74.5 - p.smile * 3]], 9); paint(F2(taper(m, th, u => .75 + .4 * sin(u * 2.4) - u * .85)), al(p.beardC, .88), .65); range(9).forEach(i => { const q = along(m, .04 + .85 * i / 8); line(F2([[q[0] - s, q[1] - th * .42], [q[0] + s * 1.4, q[1]], [q[0] + s * 4, q[1] + th * (.4 - i * .03)]]), .72, i || s > 0 ? undefined : 'Moustache', 'Short strokes from the middle outwards.', .4); }); });
  }

  /* ---- neck and shoulders ---- */
  const nk = p.neck, bx = 200 - p.yaw * .28 + p.roll * .3, chinY = rim(180)[1], shY = 210 + 110 + 52 + p.shY, nT = 210 + 40, wS = p.shW, bot = 478, cl = p.cloth, cd = mix(cl, '#0c0d14', .45);
  const nL = spline([[bx - nk + 1, nT], [bx - nk, nT + 60], [bx - nk - 2, shY - 22], [bx - nk - 22, shY - 4]], 8), nR = spline([[bx + nk - 1, nT], [bx + nk, nT + 60], [bx + nk + 2, shY - 22], [bx + nk + 22, shY - 4]], 8), nP = [...nL, [bx - 60, shY + 58], [bx + 60, shY + 58], ...nR.slice().reverse()];
  S.add(un(nL), { mask: un(nP), fill: mix(sk, sh, .16), z: -6, say: 'Neck', hint: 'Wider than you expect. It starts just inside the jaw.', w: .5 }); line(nR, -6, undefined, '', .5);
  const jawShadow = v => [...range(31).map(i => rim(lerp(98, 262, i / 30), v * (.55 + .45 * sin(Math.PI * i / 30)))), C]; [30, 25, 20, 15, 10].forEach((v, i) => { const J = jawShadow(v).map(q => [clamp(q[0] - p.light * 4, bx - nk + .5, bx + nk - .5), q[1]]); paint(J, al(sh, p.sa * 1.5), -5.9 + i * .01); });
  { const d = -p.light, E = d < 0 ? nL : nR; [16, 11, 6].forEach((v, i) => paint([...E, ...E.slice().reverse().map(q => [q[0] - d * v, q[1]])], al(sh, p.sa * 1.3), -5.8 + i * .01)); }
  { const s = near, q0 = [bx + s * nk * .82, nT + 48], q1 = [bx + s * 5, shY + 8]; const M = spline([q0, [bx + s * nk * .5, (q0[1] + q1[1]) / 2], q1], 7); paint(taper(M, 5), al(sh, .22), -5.7); if (p.age !== 'kid') line(M.slice(5), -5.6, 'Neck muscle', 'One faint slanting line.', .22); [-1, 1].forEach(k => { const c = spline([[bx + k * 5, shY + 9], [bx + k * 26, shY + 3], [bx + k * 52, shY - 3]], 7); paint(taper(c, 4), al(sh, .3), -5.7); line(c, -5.6, k < 0 ? 'Collarbones' : undefined, 'Two faint lines.', .22); }); }
  /* clothes: open shape O is the neckline, from left to right */
  const lS = [bx - nk - 20, shY - 7], rS = [bx + nk + 20, shY - 7], ne = p.wear, dep = { tee: 27, scoop: 44, vneck: 56, shirt: 40, blazer: 66, hoodie: 26, roll: 0, dress: 50 }[ne] ?? 27;
  const O = ne === 'vneck' || ne === 'blazer' || ne === 'shirt' ? [...spline([lS, [bx - nk * .72, shY + dep * .32], [bx, shY + dep]], 8), ...spline([[bx, shY + dep], [bx + nk * .72, shY + dep * .32], rS], 8).slice(1)] : spline([lS, [bx - nk * .82, shY + dep * .5], [bx, shY + dep * .82], [bx + nk * .82, shY + dep * .5], rS], 8);
  const sideL = spline([lS, [bx - wS * .62, shY + 9], [bx - wS * .92, shY + 30], [bx - wS, shY + 62], [bx - wS - 3, bot]], 8), sideR = spline([rS, [bx + wS * .62, shY + 9], [bx + wS * .92, shY + 30], [bx + wS, shY + 62], [bx + wS + 3, bot]], 8), torso = [...sideL.slice().reverse(), ...O, ...sideR];
  S.add(un(sideL), { mask: un(torso), fill: cl, z: -4, say: 'Shoulders', hint: 'Slope down from the neck, then round over.', w: .6 }); line(sideR, -4, undefined, '', .6);
  line(O, -3.9, 'Neckline', 'Curve it around the neck, because the neck is a cylinder.', .55);
  { const d = -p.light, E = d < 0 ? sideL : sideR; [60, 42, 26, 12].forEach((v, i) => paint([...E, ...E.slice().reverse().map(q => [q[0] - d * v * smooth(shY - 10, shY + 60, q[1]), q[1]])], al(cd, .2), -3.95 + i * .005)); paint([...O, ...O.slice().reverse().map(q => [q[0], q[1] + 7])], al(cd, .28), -3.93); }
  [[-1, .55], [1, .55], [-1, .82], [1, .82]].forEach(([k, u], i) => { const x = bx + k * wS * u, c = spline([[x, shY + 44 + i * 4], [x - k * 9, shY + 66], [x - k * 7, bot - 6 - i * 3]], 7); paint(taper(c, 7), al(cd, .35), -3.9); line(c, -3.88, i ? undefined : 'Folds in the clothes', 'A few long, loose lines.', .45); });
  if (ne === 'tee' || ne === 'scoop') line(O.map((q, i) => [q[0], q[1] + 5.5 * sin(Math.PI * i / (O.length - 1)) + 1.5]), -3.85, undefined, '', .4);
  if (ne === 'roll') { const t = shY - 34, R1 = [...spline([[bx - nk - 4, t], [bx, t + 11], [bx + nk + 4, t]], 9), ...spline([[bx + nk + 8, t + 22], [bx + nk + 20, shY], [bx, shY + 17], [bx - nk - 20, shY], [bx - nk - 8, t + 22]], 7)]; shape(R1, mix(cl, '#ffffff', .06), -3.8, 'Rolled collar', 'A soft band around the neck.'); range(7).forEach(i => { const x = bx + (i - 3) * nk * .3; line([[x, t + 12 - Math.abs(i - 3) * 2.4], [x * 1.0, shY + 10 - Math.abs(i - 3) * 2.6]], -3.7, undefined, '', .35); }); paint([...spline([[bx - nk - 4, t], [bx, t + 11], [bx + nk + 4, t]], 9), ...spline([[bx + nk + 5, t + 9], [bx, t + 21], [bx - nk - 5, t + 9]], 9)], al(cd, .3), -3.75); }
  if (ne === 'shirt' || ne === 'blazer') {
    const col = ne === 'blazer' ? p.under : mix(cl, '#ffffff', .12);
    if (ne === 'blazer') { paint([...O, [bx + nk + 20, shY - 7]], '#00000000', -4); const V = [[bx - nk * .98, shY - 4], [bx, shY + 34], [bx + nk * .98, shY - 4], [bx + 30, shY + dep], [bx, shY + dep + 14], [bx - 30, shY + dep]]; shape(V, col, -4.2, 'Shirt', 'It shows inside the jacket.', { line: [V[0], V[1], V[2]] }); }
    [-1, 1].forEach(k => { const c0 = [bx + k * (nk + 3), shY - 25], T = [c0, [bx + k * 5, shY + (ne === 'blazer' ? 28 : 34)], [bx + k * 25, shY + (ne === 'blazer' ? 46 : 54)], [bx + k * (nk + 21), shY + 4]]; shape(T, col, -3.7, k < 0 ? 'Collar' : undefined, 'Two folded points.'); paint([T[1], T[2], [T[2][0] + k * 5, T[2][1] + 7], [T[1][0], T[1][1] + 6]], al(cd, .3), -3.72); });
    if (ne === 'shirt') { line([[bx, shY + 40], [bx - 1, bot]], -3.8, 'Buttons', 'One line and a few small circles.', .5); [66, 92].forEach(v => { paint(ell(bx + 6, shY + v, 2.3), '#f5f1e6', -3.7); line(ell(bx + 6, shY + v, 2.3), -3.7, undefined, '', .4); }); }
    else [-1, 1].forEach(k => { const L = [[bx + k * (nk + 14), shY - 8], [bx + k * (nk + 30), shY + 24], [bx + k * (nk + 38), shY + 34], [bx + k * (nk + 24), shY + 44], [bx + k * 2, bot], [bx + k * 9, shY + 64]]; shape(L, mix(cl, '#ffffff', .07), -3.6, k < 0 ? 'Jacket lapels' : undefined, 'Two long folded shapes with a notch.'); });
  }
  if (ne === 'hoodie') { [-1, 1].forEach(k => { const H1 = spline([[bx + k * (nk - 2), shY - 32], [bx + k * (nk + 20), shY - 24], [bx + k * (nk + 34), shY + 2], [bx + k * 34, shY + 30], [bx, shY + 38]], 7), H2 = spline([[bx, shY + 22], [bx + k * 24, shY + 12], [bx + k * (nk - 2), shY - 32]], 7); shape([...H1, ...H2], mix(cl, '#ffffff', .06), -3.6, k < 0 ? 'Hood' : undefined, 'A thick, soft roll around the neck.'); line(spline([[bx + k * 9, shY + 34], [bx + k * 12, shY + 56], [bx + k * 9, shY + 80]], 6), -3.5, k < 0 ? 'Cords' : undefined, 'Two hanging strings.', .8); }); }
  if (p.scarf) { const sc = p.scarfC, A = [...spline([[bx - nk - 10, shY - 34], [bx, shY - 16], [bx + nk + 10, shY - 34]], 9), ...spline([[bx + nk + 26, shY - 8], [bx + nk + 8, shY + 18], [bx, shY + 27], [bx - nk - 8, shY + 18], [bx - nk - 26, shY - 8]], 8)], T = spline([[bx + 8, shY + 14], [bx + 38, shY + 16], [bx + 42, shY + 60], [bx + 40, bot - 6], [bx + 10, bot - 4], [bx + 9, shY + 60]], 6); shape(T, mix(sc, '#0c0d14', .12), -3.4, 'Hanging end of the scarf', 'A long strip.'); shape(A, sc, -3.3, 'Scarf', 'A thick wrap around the neck.'); range(4).forEach(i => { const c = spline([[bx - nk - 14 + i * 5, shY - 22 + i * 9], [bx, shY - 6 + i * 8], [bx + nk + 14 - i * 5, shY - 24 + i * 9]], 8); paint(taper(c, 4), al(mix(sc, '#0c0d14', .5), .35), -3.2); line(c, -3.1, i ? undefined : 'Folds in the scarf', '', .4); }); }
  if (p.chain) { const c = spline([[bx - nk + 1, shY - 20], [bx - nk * .5, shY + 8], [bx, shY + 20], [bx + nk * .5, shY + 8], [bx + nk - 1, shY - 20]], 8); line(c, -5.4, 'Necklace', 'A thin curve with one small drop.', .5); paint(ell(bx, shY + 24, 3, 4), '#e8c35a', -5.4); line(ell(bx, shY + 24, 3, 4), -5.4, undefined, '', .5); }

  /* ---- glasses ---- */
  if (p.glasses) {
    const gw = ew * .66, gy = 3.5, st = p.glasses, ge = s => range(41).map(i => { const a = i / 40 * 2 * Math.PI, n = st === 'round' ? 2 : st === 'square' ? 4.2 : 2.7, c = cos(a), q = sin(a), X = Math.sign(c) * Math.pow(Math.abs(c), 2 / n), Y1 = Math.sign(q) * Math.pow(Math.abs(q), 2 / n); return Fp(s * sp + X * gw * (st === 'round' ? .93 : 1.03), 0, 0) && (() => { const x = s * sp + X * gw * (st === 'round' ? .93 : 1.03), y = gy + Y1 * (st === 'round' ? gw * .9 : st === 'cat' ? 13 : 13.5) - (st === 'cat' ? Math.max(0, X * s) * 5 * (q < 0 ? 1 : .3) : 0), z = h.turn(x, y, 103 - Math.abs(x) * .16); return [z[0], z[1]]; })(); });
    const fw = st === 'round' ? .75 : 1.25;
    [near, sg].forEach((s, i) => { const G = ge(s); paint(G, al('#dfeeff', .16), 4); const g0 = G[24], g1 = G[34]; paint([[lerp(g0[0], g1[0], .25), g0[1]], [lerp(g0[0], g1[0], .5), g0[1]], [lerp(g0[0], g1[0], .2), g0[1] + 17], [lerp(g0[0], g1[0], -.02), g0[1] + 17]], al('#ffffff', .22), 4.1); line(G, 4.2, i ? 'Second lens' : 'First lens', 'Centre it on the eye.', fw * 1.25); });
    const br = [-1, 0, 1].map(u => { const z = h.turn(u * (sp - gw), gy - 5 - (u ? 0 : 2.5), 103); return [z[0], z[1]]; }); line(spline(br, 6), 4.2, 'Bridge and arms', 'A short curve between the lenses, then a line back to the ear.', fw * 1.25);
    [near, sg].forEach(s => { if (s === sg && turnA > 12) return; const a = h.turn(s * (sp + gw), gy - 5, 97), b = skull(s * 88, -4, 1); line([[a[0], a[1]], [b[0], b[1]]], 4.2, undefined, '', fw * 1.1); });
  }

  /* ---- hair ---- */
  if (p.below) HAIR[p.below]({ S, p, h, r, shape, line, paint, glow, rim, skull, Fp, C, hc, hd, hl, near, sg, turnA, bx, nk, shY, bot, wS, un });
  HAIR[p.style] && HAIR[p.style]({ S, p, h, r, shape, line, paint, glow, rim, skull, Fp, C, hc, hd, hl, near, sg, turnA, bx, nk, shY, bot, wS, un });

  /* ---- shading lines ---- */
  { const segs = []; for (let k = -30; k < 60; k++) { let cur = null; for (let t = 0; t < 150; t++) { const x = 60 + k * 9 + t * 2 * (p.light > 0 ? 1 : 1) * .55, y = 60 + t * 2, on = tn.at(x, y) < .43 && !(p.beard && p.beard !== 'goatee' && y > 210 + 40); if (on) { if (!cur) segs.push(cur = []); cur.push([x, y]); } else cur = null; } } segs.filter(q => q.length > 5).slice(0, 34).forEach((q, i) => line([q[0], q[q.length - 1]], .45, i ? undefined : 'Shade the dark side', 'Light, even lines, all slanting the same way. Then smudge them softly.', .16)); }
}

/* ---------- hair ---------- */
/* hairline on the forehead, s from -1 (left ear) to 1 (right ear) */
const hairline = (c, o = {}) => { const top = o.top ?? -77, rec = o.rec || 0, K = o.flat ? table([[0, top], [.5, lerp(top, o.burn, .1)], [.8, lerp(top, o.burn, .45)], [1, o.burn]]) : table([[0, top], [.22, top + 1 - rec * 5], [.42, top + (o.round ?? 5) - rec * 15], [.6, Math.max(-63, top + 14) - rec * 11], [.76, -42], [.88, -22], [1, o.burn ?? 4]]); return s => c.skull(s * (o.wide ?? 77), K(Math.abs(s)), 1.2); };
/* sheet of hair between an inner and an outer curve */
function sheet(c, I, E, z, o = {}) {
  const { r, paint, line, hd, hl, hc } = c, n = 34, wv = o.wave || 0, wf = o.wf || 3, w0 = r() * 6, A = even(I, n), B = even(E, n);
  const cur = (k, t0 = 0, t1 = 1, m = n) => range(m + 1).map(i => { const t = lerp(t0, t1, i / m), a = along(A, t), b = along(B, t), w = wv * smooth(.22, .5, t) * sin(t * wf * 6.283 + w0 + k * 1.4), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [lerp(a[0], b[0], k) + w * (l > 8 ? 1 : l / 8), lerp(a[1], b[1], k)]; });
  const e = cur(1), i = cur(0), tipE = e[n], tipI = i[n], end = o.tuft === 0 ? [] : range(9).map(q => { const u = (q + .5) / 9; return [lerp(tipE[0], tipI[0], u), lerp(tipE[1], tipI[1], u) + (q % 2 ? -.5 : 1) * (o.tuft ?? 3) + 9 * sin(Math.PI * u)]; }), M = [...e, ...end, ...i.slice().reverse()];
  c.shape(M, hc, z, o.say, o.hint, { w: .55, line: [...e, ...end, ...i.slice().reverse()] });
  range(o.locks ?? 34).forEach(q => { const k = .04 + .92 * r(), t0 = r() * .6, t1 = Math.min(1, t0 + .25 + r() * .4), dark = q % 5 < 3; paint(taper(cur(k, t0, t1, 16), (dark ? 5.5 : 4) * (.5 + r())), al(dark ? hd : hl, dark ? .32 : .26), z + .01 + q * 1e-4); });
  range(o.shine ?? 9).forEach(q => { const k = .1 + .8 * (q + r()) / (o.shine ?? 9), s0 = (o.sh0 ?? .16) + r() * .05; paint(taper(cur(k, s0, s0 + .13 + r() * .08, 10), 4.5), al(hl, .42), z + .02); });
  if (o.rope) { const N = o.rope; [...range(N)].sort((a, b) => (a % 2) - (b % 2)).forEach((q, j) => { const k = (q + .5) / N, zz = z + .1 + j * .02, P = cur(k, 0, 1 - r() * .07, 40), wd = 9.5; c.shape(taper(P, wd, v => v < .1 ? .45 + v * 5 : v > .985 ? .55 : 1), hc, zz, j ? undefined : o.say3, 'Long ropes that fall from the parting. Overlap them.', { w: .4 }); paint(taper(P.map(v => [v[0] + p1(c) * 2, v[1]]), 2.6), al(hl, .3), zz + .001); range(15).forEach(m => { const a = along(P, .1 + .058 * m + r() * .01), b = along(P, .125 + .058 * m); line([[a[0] - 3.2, a[1]], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 1], [b[0] + 3.2, b[1]]], zz + .002, undefined, '', .26); }); }); return; }
  [.0, .03, .06].forEach(k => paint([...cur(0), ...cur(.10 - k).reverse()], al(hd, .2), z + .015));
  range(o.n ?? 11).forEach(q => { const k = clamp((q + .5 + (r() - .5) * .6) / (o.n ?? 11), .03, .97), t0 = q % 3 ? r() * .25 : 0, t1 = q % 4 ? 1 : .6 + r() * .4; line(cur(k, t0, t1, 30), z + .03, q ? undefined : o.say2 || 'Strands of hair', o.hint2 || 'Long lines that follow the way the hair falls. Leave some areas empty for shine.', q % 3 ? .26 : .42); });
}
const p1 = c => c.p.light;
/* cap of short hair, combed by a direction rule */
function cap(c, o = {}) {
  const { r, paint, line, hd, hl, hc, rim, p } = c, HLf = hairline(c, o), vol = o.vol || (() => 9), a0 = o.a0 ?? 97, jag = o.jag || 0, z = o.z ?? 10, sh = o.shift || 0, HLfar = hairline(c, { ...o, burn: -10 }), isFar = u => c.turnA > 8 && u * c.sg > 0;
  const out = u => { const a = u * (isFar(u) ? lerp(a0, 84, Math.abs(u)) : a0); return rim(a, vol(a) + (o.rough ? (sin(u * 41 + p.seed) + sin(u * 67)) * o.rough : 0)); }, inn = u => { const q = isFar(u) ? HLfar(u) : HLf(u), f = Math.abs(u) < .62 ? 1 : 0; return [q[0], q[1] + (jag && f ? jag * (.5 + .5 * sin(u * 34 + 1)) + jag * .4 * sin(u * 13) : (o.soft ?? 1) * sin(u * 60))].map((v, i) => Math.abs(u) > .88 ? lerp(v, out(u)[i], Math.pow((Math.abs(u) - .88) / .12, 1.5) * .8) : v); };
  const Ou = range(91).map(i => out(-1 + i / 45)), In = range(91).map(i => inn(1 - i / 45)), M = [...Ou, ...In];
  c.shape(M, o.fill || hc, z, o.say || 'Hair: the whole shape', o.hint || 'Draw one big shape first. Hair sits above the skull, not on it.', { w: .5 });
  const G = (u, t) => { const a = inn(clamp(u, -1, 1)), v = clamp(u + sh * t + (o.fan || 0) * u * t, -1, 1), b = out(v), l = o.lift ? o.lift * sin(Math.PI * t) : 0; return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - l]; };
  const st = (u, t0, t1, m = 10) => range(m + 1).map(i => G(u, lerp(t0, t1, i / m)));
  const dens = o.dens ?? 1, nl = Math.round(32 * dens);
  [.05, .10, .16].forEach(t => paint([...range(61).map(i => G(-1 + i / 30, 0)), ...range(61).map(i => G(1 - i / 30, t))], al(hd, .2), z + .01));
  range(Math.round(84 * dens)).forEach(q => { const u = -1 + 2 * r(), t0 = r() * .55, t1 = Math.min(.97, t0 + .25 + r() * .35), dark = q % 5 < 3; paint(taper(st(u, t0, t1), (dark ? 4.6 : 3.2) * (.5 + r())), al(dark ? hd : hl, dark ? .34 : .3), z + .02); });
  range(16).forEach(q => { const u = (p.light > 0 ? .28 : -.28) + (q / 15 - .5) * 1.15, t = .48 + r() * .08; paint(taper(st(u, t, t + .2), 4.5), al(hl, .34), z + .025); });
  range(nl).forEach(q => { const u = clamp(-1 + 2 * (q + .5) / nl + (r() - .5) * .05, -.98, .98), t0 = q % 2 ? 0 : .2 + r() * .3, t1 = Math.min(.98, t0 + .35 + r() * .45); line(st(u, t0, t1), z + .03, q ? undefined : o.say2 || 'Strands of hair', o.hint2 || 'Start at the hairline and flick back. Group them in little clumps.', q % 3 ? .28 : .44); });
}
/* curly mass inside an outline */
function curls(c, M, z, o = {}) {
  const { r, paint, line, hd, hl, hc, p } = c, bb = bbox(M), cs = o.size || 7, n = o.n || 70, pts = [];
  c.shape(M, hc, z, o.say || 'Hair: the whole shape', o.hint || 'A bumpy cloud. No two bumps the same.', { w: .5 });
  let g = 0; while (pts.length < n && g++ < n * 14) { const x = lerp(bb[0], bb[2], r()), y = lerp(bb[1], bb[3], r()); if (inside(M, x, y) && inside(M, x + cs * .7, y + cs * .5) && inside(M, x - cs * .7, y - cs * .5) && pts.every(q => Math.hypot(q[0] - x, q[1] - y) > cs * .95)) pts.push([x, y]); }
  pts.forEach(([x, y], i) => {
    const a = r() * 360, k = .75 + r() * .5, dk = clamp((x - (bb[0] + bb[2]) / 2) / (bb[2] - bb[0]) * -p.light * 1.4 + .5, 0, 1);
    if ([0, 90, 180, 270].every(q => inside(M, ...polar(x, y + cs * .35, q, cs * 1.2)))) glow2(c, x, y + cs * .35, cs * 1.25, hd, .25 + .35 * dk, z + .01); paint(taper(ell(x, y, cs * k * .72, cs * k * .6, a, -70, 150), 2.6), al(hl, .5 - .25 * dk), z + .02);
    if (i % (o.skip || 1) === 0) line(range(15).map(j => { const t = j / 14, q = cs * k * (.95 - .55 * t); return polar(x, y, a + t * (o.sw || 400), q); }), z + .03, i ? undefined : o.say2 || 'Curls', o.hint2 || 'Loose loops and commas, all different sizes.', i % 3 ? .26 : .42);
  });
}
const glow2 = (c, x, y, R, col, a, z) => { c.paint(ell(x, y, R), al(col, a * .4), z); c.paint(ell(x, y, R * .62), al(col, a * .4), z + .001); };
const bumpy = (P, r, amp, len) => { const n = Math.round(P.length ? even(P, 1).length && (() => { let l = 0; for (let i = 1; i < P.length; i++) l += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return l; })() / len : 1), Q = even(P, n * 8), sz = range(n + 1).map(() => .6 + r() * .8); return Q.map((q, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, h = amp * Math.pow(Math.abs(sin(Math.PI * i / 8)), .7) * sz[Math.floor(i / 8)]; return [q[0] + dy / l * h, q[1] - dx / l * h]; }); };

/* two falling sides from a parting */
function parted(c, o) {
  const { p, rim, h, near, sg, turnA, shY, bot, C } = c, HLf = hairline(c, { top: -80, round: 9, wide: 75 }), part = o.part, len = o.len, vol = o.vol ?? 13;
  if (o.back !== false) { const bl = Math.min(len, bot - 14) - (o.tuck ? 12 : 0), L = rim(-76, vol - 3), Rr = rim(76, vol - 3), M = [...range(41).map(i => rim(-76 + 152 * i / 40, vol - 4)), ...spline([Rr, [Rr[0] + (o.flare || 2), lerp(Rr[1], bl, .5)], [Rr[0] + (o.flare || 2) - 6, bl]], 8), [C[0] + 40, bl - 9], [C[0] - 40, bl - 9], ...spline([[L[0] - (o.flare || 2) + 6, bl], [L[0] - (o.flare || 2), lerp(L[1], bl, .5)], L], 8)]; c.shape(M, mix(c.hc, '#0b0809', .42), -20, 'Hair behind the neck', 'It shows on both sides. Make it the darkest part.', { w: .6 }); }
  [near, sg].forEach((s, n) => {
    const top0 = rim(part * 32, vol), pr = HLf(part), far = s === sg && turnA > 8, Wd = o.tight ? 0 : 1;
    const E = [...range(23).map(i => rim(lerp(part * 32, s * 88, i / 22), vol * (.88 + .12 * sin(i / 22 * Math.PI)))), ...spline([rim(s * 88, vol), [rim(s * 98, vol + 3)[0] + s * (o.flare || 2) * .6, C1(c, .42, len)], [rim(s * 98, vol)[0] + s * (o.flare || 2), C1(c, .75, len)], [rim(s * 98, vol)[0] + s * ((o.flare || 2) - (o.tuck || 0)), len]], 8).slice(1)];
    const lv = s * (o.cover ?? .80), H0 = range(15).map(i => HLf(lerp(part, lv, i / 14))), q = H0[14], jx = (y, f) => { const a = h.turn(s * h.W(y) * f, y, 10), e = rim(s * (y < 30 ? 96 : 122), 0), lim = far ? e[0] - s * 3 : 1e9; return [far ? (s > 0 ? Math.max(a[0], lim) : Math.min(a[0], lim)) : a[0], a[1]]; };
    const I = [...H0, ...spline([q, jx(12, o.in0 ?? .99), jx(56, o.in1 ?? 1.06), [lerp(jx(56, 1.06)[0], E[E.length - 1][0], o.inEnd ?? .25) - s * (o.pull || 0), C1(c, .72, len)], [lerp(jx(56, 1.06)[0], E[E.length - 1][0], o.inEnd ?? .25) - s * (o.pull || 0) * 1.3, len]], 8).slice(1)];
    sheet(c, I, E, n ? 10 : 11, { ...o, say: n ? 'Hair on the other side' : 'Hair on the first side', hint: 'From the parting, over the head and down. One smooth sweep.', say2: n ? 'More strands' : undefined });
  });
}
const C1 = (c, t, len) => lerp(c.rim(90)[1], len, t);
const bun = (c, x, y, R, z) => { const M = bumpy(ell(x, y, R, R * .88), c.r, 1.5, 12); c.shape(M, c.hc, z, 'Bun', 'A slightly squashed ball.', { w: .7 }); [.8, .55, .3].forEach((k, i) => { glow2(c, x - c.p.light * R * .3, y + R * .25, R * k, c.hd, .4, z + .01); }); range(9).forEach(i => { const a = i * 40 + c.r() * 14, P = range(13).map(j => polar(x, y, a + j * 13, R * (.93 - .058 * j))); c.paint(taper(P, 4), al(i % 2 ? c.hl : c.hd, .35), z + .02); c.line(P, z + .03, i ? undefined : 'Twist of the bun', 'Curved lines that wrap around.', .42); }); };
const backed = (c, z = 10) => cap(c, { top: -83, vol: a => 6, burn: -2, wide: 80, fan: -.55, dens: 1.05, z, say: 'Hair pulled back', hint: 'Close to the skull and smooth.', hint2: 'All the lines run back from the face.' });

const HAIR = {
  crop: c => cap(c, { vol: a => 10 - Math.abs(a) * .055, shift: .1, rough: .5, rec: c.p.rec, burn: 10 }),
  sidepart: c => cap(c, { vol: a => 13 + 5 * cos((a + 28 * c.p.pd) * DEG * 1.4) - Math.abs(a) * .09, shift: .42 * c.p.pd, rough: .4, rec: c.p.rec, burn: 10, hint2: 'Sweep every line over from the parting to one side.' }),
  quiff: c => cap(c, { vol: a => 22 * Math.exp(-sq((a - 8 * c.p.pd) / 46)) + 4, shift: .18 * c.p.pd, lift: 7, rough: .7, rec: c.p.rec, burn: 8, hint2: 'Lift the lines up off the forehead, then curl them back.' }),
  slick: c => cap(c, { vol: a => 8 - Math.abs(a) * .03, fan: -.42, rec: c.p.rec, burn: 9, dens: 1.1, hint2: 'Long, smooth lines straight back from the forehead.' }),
  fringe: c => cap(c, { top: -60, vol: a => 14 - Math.abs(a) * .07, jag: 7, shift: .3 * c.p.pd, rough: .9, burn: 12, hint2: 'Let the ends fall on the forehead in uneven points.' }),
  messy: c => cap(c, { top: -70, vol: a => 19 - Math.abs(a) * .07 + 2.4 * sin(a * .21 + c.p.seed) , jag: 8, shift: .22 * c.p.pd, rough: 1.7, lift: 4, burn: 16, hint2: 'Change direction often. Overlap the clumps.' }),
  buzz: c => { const { paint, line, rim, r, hc } = c, HLf = hairline(c, { rec: c.p.rec, burn: 8 }), M = [...range(61).map(i => rim(-95 + 190 * i / 60, 1.5)), ...range(61).map(i => HLf(1 - i / 30))]; [.45, .45, .35].forEach((a, i) => paint(M, al(hc, a), 9 + i * .01)); line(range(61).map(i => rim(-95 + 190 * i / 60, 1.5)), 9.1, 'Very short hair', 'Trace the skull. The hair adds almost no height.', .6); range(70).forEach(i => { const u = -.97 + 1.94 * r(), t = r() * .8, a = HLf(u), b = rim(u * 95, 1), q = [lerp(a[0], b[0], t), lerp(a[1], b[1], t)], e = [q[0] + (b[0] - a[0]) * .05, q[1] + (b[1] - a[1]) * .05 - 2.6]; line([q, [(q[0] + e[0]) / 2 + .3, (q[1] + e[1]) / 2], e], 9.2, i ? undefined : 'Tiny hairs', 'Little ticks. Pack them closer at the sides.', .35); }); },
  bald: c => { const q = c.rim(c.p.light * 24, -24); c.glow(q[0], q[1], 26, '#fff6ea', .5, .36); },
  horseshoe: c => { HAIR.bald(c); [-1, 1].forEach(s => { if (s === c.sg && c.turnA > 14) return; const a = range(17).map(i => c.rim(s * (58 + 38 * i / 16), 7 * Math.pow(sin(Math.PI * (.04 + .92 * i / 16)), .6))), b = range(17).map(i => { const t = i / 16, q = c.skull(s * (77 - 9 * sin(Math.PI * t)), lerp(16, -50, t), 1), e = c.rim(s * lerp(96, 58, t), 0), k = Math.pow(t, 4); return [lerp(q[0], e[0], k), lerp(q[1], e[1], k)]; }), M = [...a, ...b]; c.shape(M, c.hc, 10, s === c.near || c.turnA <= 14 && s < 0 ? 'Hair at the sides' : undefined, 'A small patch above each ear. The top is bare.', { w: .55 }); range(16).forEach(i => { const u = i / 15, p0 = along(b, 1 - u), p1 = along(a, Math.min(1, u * .85 + .22)), P = range(8).map(k => [lerp(p0[0], p1[0], k / 7), lerp(p0[1], p1[1], k / 7) + 3 * sin(Math.PI * k / 7)]); c.paint(taper(P, 2.6), al(i % 2 ? c.hd : c.hl, .35), 10.1); c.line(P, 10.2, undefined, '', .38); }); }); },
  curlytop: c => { const HLf = hairline(c, { top: -68, burn: 6 }), o = bumpy(range(61).map(i => { const a = -97 + 194 * i / 60; return c.rim(a, 19 - Math.abs(a) * .1); }), c.r, 6, 17), i = bumpy(range(61).map(k => HLf(1 - k / 30)), c.r, 3.4, 13); curls(c, [...o, ...i], 10, { size: 7, n: 95 }); },
  coils: c => { const HLf = hairline(c, { top: -76, burn: 6, rec: c.p.rec }), o = bumpy(range(61).map(i => { const a = -97 + 194 * i / 60; return c.rim(a, 10 - Math.abs(a) * .04); }), c.r, 2, 6), i = bumpy(range(61).map(k => HLf(1 - k / 30)), c.r, 1.2, 6); curls(c, [...o, ...i], 10, { size: 3.9, n: 240, skip: 2, sw: 300, hint: 'Short and even, with a softly bumpy edge.', say2: 'Tight coils', hint2: 'Tiny loops, packed close together.' }); },
  afro: c => { const HLf = hairline(c, { top: -74, burn: 14 }), V = c.p.big, o = bumpy(range(73).map(i => { const a = -114 + 228 * i / 72, m = Math.abs(a); return c.rim(a, V * (1 - .12 * m / 114) * (1 - .8 * smooth(84, 114, m))); }), c.r, 4, 11), i = bumpy(range(61).map(k => HLf(1 - k / 30)), c.r, 2, 8); curls(c, [...o, ...i], 10, { size: 6, n: 250, skip: 2, sw: 330, hint: 'A big, round cloud that is wider than the face.', say2: 'Texture', hint2: 'Small loops all over. Darker near the face, lighter at the top.' }); },
  straight: c => parted(c, { part: c.p.part, len: c.p.len, wave: 1.2, wf: 1.4, vol: 12, flare: 12, inEnd: .0, in1: 1.0 }),
  wavy: c => parted(c, { part: c.p.part, len: c.p.len, wave: 6, wf: 2.4, vol: 15, flare: 20, inEnd: .0, pull: 7, in1: 1.02 }),
  bob: c => parted(c, { part: c.p.part, len: 300 + c.p.bobL, wave: 1.5, wf: 1.2, vol: 13, flare: 9, tuck: 14, inEnd: .02, tuft: 2 }),
  bangs: c => { parted(c, { part: 0, len: c.p.len, wave: 1.2, wf: 1.3, vol: 12, flare: 5, tuck: c.p.len < 330 ? 9 : 0, inEnd: .05 }); const n = 40, T = range(n + 1).map(i => { const u = -1 + 2 * i / n; return c.skull(u * 80, -26 - 4 * cos(u * 2) + (i % 3) * 1.1, 4); }), top = range(n + 1).map(i => { const u = -1 + 2 * i / n; return [lerp(c.C[0], c.rim(u * 74, 0)[0], .93), c.rim(u * 34, 0)[1] + 12 + 34 * u * u]; }), M = [...top, ...T.slice().reverse()]; c.shape(M, c.hc, 12, 'Fringe', 'A soft curtain that stops just above the eyebrows.', { w: .55, line: T }); range(44).forEach(i => { const u = i / 43, a = along(top, u), b = along(T, u), P = range(10).map(k => [lerp(a[0], b[0], k / 9) + 2 * sin(k * .5 + i), lerp(a[1], b[1], k / 9)]); c.paint(taper(P, 4), al(i % 5 < 3 ? c.hd : c.hl, .28), 12.1); if (i % 2) c.line(P.slice(i % 4 ? 0 : 4), 12.2, i > 1 ? undefined : 'Fringe strands', 'Straight down, in small groups.', .4); }); range(12).forEach(i => { const u = .15 + .7 * i / 11, a = along(top, u), b = along(T, u); c.paint(taper(range(6).map(k => [lerp(a[0], b[0], .3 + k * .06), lerp(a[1], b[1], .3 + k * .06)]), 5), al(c.hl, .4), 12.15); }); },
  longcurls: c => { const HLf = hairline(c, { top: -76, burn: 4 }), len = c.p.len, h = c.h, V = 24, a = [...range(49).map(i => c.rim(-95 + 190 * i / 48, V)), ...spline([c.rim(95, V), [c.rim(95, V)[0] + 24, lerp(c.rim(95)[1], len, .5)], [c.rim(95, V)[0] + 18, len - 8], [c.rim(95, 0)[0] - 14, len], [c.rim(118, 6)[0] + 2, lerp(c.rim(95)[1], len, .62)], c.rim(108, -1), HLf(.97)], 9)], b = [...range(41).map(i => HLf(.92 - 1.84 * i / 40)), ...spline([HLf(-.97), c.rim(-108, -1), [c.rim(-118, 6)[0] - 2, lerp(c.rim(-95)[1], len, .62)], [c.rim(-95, 0)[0] + 14, len], [c.rim(-95, V)[0] - 18, len - 8], [c.rim(-95, V)[0] - 24, lerp(c.rim(-95)[1], len, .5)], c.rim(-95, V)], 9)]; const L = c.rim(-95, V), R1 = c.rim(95, V); c.shape([L, R1, [R1[0] - 10, len - 14], [L[0] + 10, len - 14]], mix(c.hc, '#0b0809', .45), -20); curls(c, bumpy([...a, ...b], c.r, 5, 16), 10, { size: 10, n: 170, sw: 420 }); },
  topbun: c => { const q = c.rim(-c.p.yaw * .35, 22); bun(c, q[0], q[1], 27, 8); backed(c); },
  lowbun: c => { const q = c.rim(c.near * 118, 14); bun(c, q[0] + c.near * 2, q[1] - 6, 23, -8); backed(c); },
  ponytail: c => { const s = c.near, A = c.rim(s * 62, 6), len = c.p.len, E = spline([[A[0] - s * 6, A[1] - 14], [A[0] + s * 24, A[1] - 4], [A[0] + s * 31, lerp(A[1], len, .45)], [A[0] + s * 12, len]], 9), I = spline([[A[0] - s * 8, A[1] + 12], [A[0] + s * 2, A[1] + 26], [A[0] + s * 2, lerp(A[1], len, .5)], [A[0] - s * 6, len]], 9); sheet(c, I, E, -8, { say: 'Ponytail', hint: 'It lifts up first, then falls.', wave: 3, wf: 1.6, n: 11, locks: 18 }); backed(c); },
  braids: c => { backed(c); [c.near, c.sg].forEach((s, n) => { const a = c.rim(s * 112, 0), end = c.p.len, N = 8, x0 = a[0] - s * 2, x1 = c.bx + s * 74; range(N).forEach(i => { const t = i / N, y = lerp(a[1] - 4, end - 16, t), x = lerp(x0, x1, Math.pow(t, .7)), w = 12.5 - 4 * t, hh = (end - a[1]) / N * .92; [-1, 1].forEach(k => { const M = petal(x + k * w * .92, y - hh * .2, k > 0 ? 218 : 142, hh * 1.32, w * 1.25, { a: .55, b: .6 }); c.shape(M, c.hc, 11 + i * .1 + (k > 0 ? .05 : 0), i || k > 0 ? undefined : n ? 'Other braid' : 'Braid', 'Overlapping leaf shapes, left then right, getting smaller.', { w: .55 }); const m = range(9).map(j => axisAt(x + k * w * .92, y - hh * .2, k > 0 ? 218 : 142, hh * 1.1, 0, .12 + .1 * j, 1.5)); c.paint(taper(m, 3), al(c.hl, .4), 11 + i * .1 + .051); c.line(m, 11 + i * .1 + .052, undefined, '', .3); }); }); const y = end - 14; c.shape([[x1 - 6, y - 4], [x1 + 6, y - 4], [x1 + 6, y + 3], [x1 - 6, y + 3]], c.p.scarfC, 13, undefined, '', { w: .5 }); const T = range(9).map(j => [x1 - 8 + 16 * j / 8, y + 14 + (j % 2) * 4]); c.shape([[x1 - 5, y + 3], ...T, [x1 + 5, y + 3]], c.hc, 12.9, undefined, '', { w: .5 }); }); },
  locs: c => parted(c, { part: c.p.part * .6, len: c.p.len, wave: 1.5, wf: 1.2, vol: 13, flare: 16, inEnd: 0, in1: 1.0, rope: 9, say3: 'Locs' }),
  pixie: c => cap(c, { top: -58, vol: a => 14 - Math.abs(a) * .06, jag: 9, shift: .5 * c.p.pd, rough: .6, burn: 14, hint2: 'Long strokes swept across the forehead, short ones at the sides.' }),
  /* head coverings */
  headscarf: c => {
    const { rim, bx, shY, bot, p, h } = c, col = p.scarfC, dk = mix(col, '#0b0c14', .5), lt = mix(col, '#ffffff', .4);
    const inn = range(73).map(i => { const a = i * 5; const v = Math.abs(((a + 180) % 360) - 180); return rim(a, v < 100 ? lerp(-23, -3.5, smooth(8, 88, v)) : lerp(-3.5, -1, smooth(100, 170, v))); }), out = [...range(41).map(i => rim(-88 + 176 * i / 40, 12 + 2 * cos((i / 40 - .5) * 3))), ...spline([rim(88, 12), rim(106, 11), [bx + 72, shY - 26], [bx + 104, shY + 26], [bx + 78, shY + 66], [bx + 6, shY + 84], [bx - 78, shY + 62], [bx - 104, shY + 22], [bx - 72, shY - 26], rim(-106, 11), rim(-88, 12)], 9)];
    const o0 = out[0], M = [...out, o0, inn[52], ...range(73).map(i => inn[(52 - i + 144) % 72]), o0]; c.shape(M, col, 10, 'Headscarf: outer shape', 'It sits a little above the head and drapes on the shoulders.', { line: [...out, o0], w: .7 }); c.line(inn, 10.5, 'Headscarf: around the face', 'An oval that follows the cheeks and chin.', .65);
    range(4).forEach(i => c.paint([...inn, inn[0], ...inn.map((q, k) => { const a = k * 5; return polar(q[0], q[1], a, 3 + i * 3); }).reverse()], al(dk, .16), 10.05));
    const fd = [[[-70, 6], [-104, 8], [-150, 26], [-178, 44]], [[-98, 7], [-128, 20], [-160, 40], [170, 52]], [[72, 6], [108, 8], [150, 24], [178, 34]], [[100, 7], [130, 22], [164, 44], [-172, 62]], [[-40, 3], [-10, -6], [30, -8], [66, 4]], [[-60, 7], [-20, 3], [26, 2], [80, 8]], [[140, 18], [176, 20], [-150, 34], [-128, 60]], [[120, 40], [150, 62], [178, 74], [-150, 70]]];
    fd.forEach((f, i) => { const P0 = spline(f.map(([a, v]) => rim(a, v)), 9), P = P0.filter(q => [-1, 1].every(k => inside(out, q[0] + k * 7, q[1]))); if (P.length < 8) return; c.paint(taper(P, 9), al(dk, .32), 10.1); c.paint(taper(P.map(q => [q[0] + p.light * 4, q[1] - 4]), 5), al(lt, .3), 10.11); c.line(P, 10.2, i ? undefined : 'Folds of the cloth', 'Long curves that all sweep around the face.', .45); });
  },
  turban: c => { const { rim, p } = c, col = p.scarfC, dk = mix(col, '#0b0c14', .5), lt = mix(col, '#ffffff', .4), HLf = hairline(c, { top: -62, burn: -14, wide: 88, flat: 1 }), e0 = HLf(-1), e1 = HLf(1), aL = Math.atan2(e0[0] - c.C[0], c.C[1] - e0[1]) / DEG, aR = Math.atan2(e1[0] - c.C[0], c.C[1] - e1[1]) / DEG, M = [...range(61).map(i => { const a = lerp(aL, aR, i / 60); return rim(a, 20 + 9 * cos(a * DEG * 1.1)); }), ...range(61).map(i => { const u = 1 - i / 30, q = HLf(u); return [q[0], q[1] - 13 * Math.exp(-sq(u / .28))]; })]; c.shape(M, col, 12, 'Turban', 'A tall, wrapped shape that covers the top of the ears.', { w: .7 }); [-1, 1].forEach(s => range(6).forEach(i => { const P = spline([rim((s < 0 ? aL : aR) * .97, 14 - i * 4 + 2), rim(s * (62 - i * 3), 18 - i * 7), rim(s * (20 - i * 4), 19 - i * 9), rim(-s * (12 + i * 2), 22 - i * 7)], 9); c.paint(taper(P, 8), al(dk, .3), 12.1 + (s > 0 ? .05 : 0)); c.paint(taper(P.map(q => [q[0], q[1] - 4]), 4), al(lt, .32), 12.11); c.line(P, 12.2, i || s > 0 ? undefined : 'Wraps of cloth', 'Curved bands that cross at the front.', .5); })); },
  beanie: c => { const { rim, p } = c, col = p.scarfC, dk = mix(col, '#0b0c14', .5), HLf = hairline(c, { top: -56, burn: -30, wide: 88, flat: 1 }), e0 = HLf(-1), e1 = HLf(1), aL = Math.atan2(e0[0] - c.C[0], c.C[1] - e0[1]) / DEG, aR = Math.atan2(e1[0] - c.C[0], c.C[1] - e1[1]) / DEG, t = range(61).map(i => { const a = lerp(aL, aR, i / 60); return rim(a, 16 + 6 * Math.exp(-sq(a / 34))); }), b = range(61).map(i => HLf(1 - i / 30)); c.shape([...t, ...b], col, 12, 'Woolly hat', 'A soft dome, pulled down over the forehead.', { w: .7 }); const e = range(41).map(i => { const u = -1 + i / 20, q = HLf(u), k = rim(u < 0 ? aL : aR, 17), f = Math.pow(Math.abs(u), 6); return [lerp(q[0], k[0], f), lerp(q[1], k[1], f)]; }), up = e.map(q => { const x = q[0] - c.C[0], y = q[1] - 23 - c.C[1], a = Math.atan2(x, -y) / DEG, m = c.h.rad(a) + 17, l = Math.hypot(x, y), k = Math.min(1, m / l); return [c.C[0] + x * k, c.C[1] + y * k]; }); c.shape([...e, ...up.slice().reverse()], mix(col, '#ffffff', .1), 13, 'Folded edge', 'A wide band.', { w: .65 }); range(25).forEach(i => { const u = i / 24, a = along(e, u), q = along(up, u); c.paint(taper([a, [(a[0] + q[0]) / 2, (a[1] + q[1]) / 2], q], 2.6), al(dk, .4), 13.1); if (i % 2) c.line([a, [(a[0] + q[0]) / 2, (a[1] + q[1]) / 2], q], 13.2, i > 1 ? undefined : 'Ribs of the wool', 'Short lines on the band, long ones on the dome.', .4); }); range(11).forEach(i => { const u = .06 + .088 * i, a = along(up, u), T = rim(0, 17), P = spline([a, [lerp(a[0], T[0], .3) + (u - .5) * 30, lerp(a[1], T[1], .55)], T], 7); c.paint(taper(P, 5), al(dk, .3), 12.1); c.line(P, 12.2, undefined, '', .38); }); },
  hat: c => { const { rim, p, C } = c, col = p.scarfC, dk = mix(col, '#0b0c14', .55), y0 = c.skull(0, -56, 3)[1], x0 = C[0], tp = rim(0)[1] - 26, w = 89 * p.wide, dome1 = spline([[x0 - w, y0 + 2], [x0 - w * .95, y0 - 38], [x0 - w * .72, tp + 8], [x0 - w * .3, tp], [x0, tp + 7], [x0 + w * .3, tp], [x0 + w * .72, tp + 8], [x0 + w * .95, y0 - 38], [x0 + w, y0 + 2]], 8); c.shape([...dome1, ...ell(x0, y0 + 2, w, 9, 0, 90, 180)], col, 12, 'Crown of the hat', 'It must be wider than the head, with a dent on top.', { w: .7, line: dome1 }); const B = spline([[x0 - w * 1.62, y0 - 6], [x0 - w * .9, y0 + 12], [x0, y0 + 18], [x0 + w * .9, y0 + 12], [x0 + w * 1.62, y0 - 6], [x0 + w * .98, y0 - 6], [x0, y0 + 1], [x0 - w * .98, y0 - 6], [x0 - w * 1.62, y0 - 6]], 9); c.shape(B, mix(col, '#ffffff', .1), 14, 'Brim', 'A long flat oval. It dips over the forehead.', { w: .75 }); const bd = [...ell(x0, y0 - 6, w * .985, 8, 0, 90, 180), ...ell(x0, y0 - 24, w * .97, 8, 0, 270, -180)]; c.shape(bd, dk, 13, 'Ribbon', 'A band around the crown.', { w: .5 }); { const hf = p.light < 0 ? dome1.slice(40) : dome1.slice(0, 25); [26, 18, 11, 5].forEach(v => c.paint([...hf, ...hf.slice().reverse().map(q => [q[0] + p.light * v, q[1] + 1])], al(dk, .15), 12.1)); } range(5).forEach(i => { c.paint([...range(31).map(k => c.rim(-72 + 144 * k / 30, -24 - i * 3.5)), ...range(31).map(k => c.rim(72 - 144 * k / 30, -2))], al(p.shade, .13), .75); }); c.line(spline([[x0 - w * .3, tp + 3], [x0 - w * .08, tp + 20], [x0, tp + 34]], 6), 12.3, 'Dent', '', .45); },
};

/* ---------- the people ---------- */
const COUNTS = [34,33,30,30,37,31,31,34,32,37,34,36,33,32,37,34,35,37,33,34,30,36,33,31,33,33,33,34,36,35,34,33,33,35,33,37,35,34,35,33,29,30,34,39,38,37,34,33,33,30,36,32,33,32,35,39,32,37,36,34,31,34,28,32,32,35,31,35,36,27,35,34,34,36,36,40,32,35,33,34,33,33,32,32,30,36,37,34,36,37,34,37,34,35,32,34,37,35,36,36,32,34,30,35,35,37,33,37,36,36,32,35,36,36,36,34,34,34,39,28,36,31,34,33,34,36,37,32,40,32,37,36,34,37,33,35,35,33,34,36,34,35,32,38,32,32,32,37,36,39,35,31,35,32,35,35,34,33,31,34,32,35,33,35,36,32,32,31,38,28,31,30,36,36,35,35,31,35,35,38,38,31,34,34,34,34,32,39,32,40,33,33,33,32,32,34,36,33,35,37,35,31,34,31,31,32,37,35,37,35,33,37,31,34,34,36,36,39,33,36,33,34,35,31,36,38,31,32,34,37,36,36,37,34,38,33,35,31,33,36,36,33,31,37,34,37,29,35,32,34,36,33,35,31,36,36,37,35,37,32,30,33,30,32,38,33,32,32,37,35,32,34,34,34,34,31,40,36,34,34,32,32,35,32,39,35,34,35,33,36,33,35,37,34,34,35,34,35,31,34,38,34,37,37,31,38,31,34,33,39,39,37,32,35,31,35,31,36,37,40,38,34,34,37,35,41,41,37,36,32,39,34,35,40,36,40,38,35,35,40,37,34,33,33,35,35,37,36,35,33,38,38,35,39,33,36,33,35,32,34,36,34,35,40,31,34,34,33,39,34,33,32,40,32,35,33,32,33,40,37,33,31,34,40,35,36,37,35,40,39,37,36,32,33,35,36,32,35,35,33,36,39,33,37,31,29,29,30,34,33,36,31,36,34,35,34,35,31,32,31,33,27,31,33,33,30,33,32,31,31,30,29,31,30,31,28,28,33,29,31,35,25,38,36,40,37,30,27,39,37,40,37,38,38,41,40,36,29,36,37,37,33,43,38,39,38,39,40,36,35,32,38,39,34,37,41,39,36,34,35,42,40,37,40,26,44,36,31,28,39,41,35,34,39,41,40,35,39,39,36];
/* [skin, shadow, highlight, blush, lips, shadow strength, light eyes possible] */
const SKIN = [
  ['#f3cfb8', '#9a5646', '#fff8f0', '#dd6f66', '#c0605e', .080, 1], ['#eec1a0', '#8f4c3a', '#fff5e8', '#d9685a', '#b9544f', .082, 1], ['#e6b48f', '#874634', '#fff1de', '#d0604e', '#b04e48', .085, 1],
  ['#dba679', '#78402a', '#ffedd2', '#c45a42', '#a84a42', .088, .3], ['#c98f62', '#653320', '#ffe4c2', '#b54f38', '#9c4540', .092, .1], ['#a86f48', '#4d2417', '#ffd9b0', '#a4442f', '#8f3f3a', .098, 0], ['#905b3d', '#40200f', '#ffd3a6', '#9c3f30', '#8a3e3a', .088, 0], ['#774a34', '#2c140c', '#ffc697', '#8c382f', '#7f3838', .084, 0]];
const HAIRC = { black: ['#1d1718', '#7a7078', '#171213'], 'dark brown': ['#3a251c', '#a07352', '#2c1c16'], brown: ['#5c3b26', '#c99663', '#43291b'], auburn: ['#6b2c1b', '#d98a55', '#4d2418'], red: ['#a3461f', '#f0a765', '#7d3a1e'], blonde: ['#c0935a', '#fbe6b2', '#8a6538'], 'light brown': ['#84603f', '#e0b883', '#5e4129'], grey: ['#8f8c8a', '#eceae6', '#6f6b69'], white: ['#cfccc6', '#ffffff', '#99948d'], silver: ['#aaa8a8', '#f8f8f6', '#7e7a79'] };
const IRIS = ['#5b3a22', '#4a2e1c', '#3c2517', '#6b4a28'], LIGHTI = ['#4d7fa6', '#5f8a6a', '#7a8a96', '#7d6b3a', '#5d93a8'];
const BACK = ['#c9d6d8', '#d9d0c3', '#cfd8c6', '#d8cad0', '#c8cfe0', '#e2d3b8', '#cdc7bd', '#bfd0d2'], CLOTH = ['#4a6b86', '#7c3b3f', '#3f5d4c', '#c7a25a', '#5a4d72', '#34404f', '#b36a4d', '#8b9a7b', '#d9d3c6', '#2f3136', '#93607a', '#4f8586', '#b9b4c4', '#a8483f'], SCARF = ['#a8403a', '#3d6480', '#4f7358', '#c49240', '#6d5486', '#b56a7b', '#2f4858', '#8c6a4f', '#c9b79a', '#3f7f80'];
const pickr = (r, a) => a[Math.floor(r() * a.length)], rr = (r, a, b) => a + (b - a) * r();
const LONG = { straight: 'long straight', wavy: 'long wavy', longcurls: 'long curly', locs: 'long', bangs: 'long', ponytail: '', braids: '' };
const WSTY = [['straight', 5], ['wavy', 6], ['bob', 5], ['bangs', 4], ['longcurls', 4], ['topbun', 3], ['lowbun', 3], ['ponytail', 4], ['braids', 3], ['pixie', 3], ['afro', 3], ['locs', 2], ['coils', 1]], MSTY = [['crop', 5], ['sidepart', 5], ['quiff', 5], ['slick', 3], ['fringe', 4], ['messy', 4], ['buzz', 3], ['curlytop', 4], ['coils', 4], ['afro', 2], ['bald', 2], ['locs', 2]];
const OW = [['bob', 5], ['pixie', 4], ['wavy', 3], ['lowbun', 4], ['topbun', 2], ['curlytop', 3], ['bangs', 2], ['straight', 1], ['coils', 1]], OM = [['horseshoe', 6], ['sidepart', 4], ['slick', 3], ['bald', 2], ['crop', 3], ['buzz', 2], ['messy', 1], ['coils', 1]], GI = [['straight', 3], ['bangs', 4], ['braids', 4], ['ponytail', 4], ['wavy', 2], ['longcurls', 3], ['topbun', 2], ['bob', 3], ['afro', 2]], BO = [['fringe', 5], ['messy', 5], ['curlytop', 4], ['crop', 3], ['sidepart', 2], ['coils', 3], ['buzz', 1], ['afro', 1]];
const wpick = (r, L) => { let t = r() * L.reduce((a, b) => a + b[1], 0); for (const [k, w] of L) if ((t -= w) < 0) return k; return L[0][0]; };
const hairWords = (st, c, len) => ({ straight: `long straight ${c} hair`, wavy: `long wavy ${c} hair`, longcurls: `long curly ${c} hair`, bob: `a ${c} bob`, bangs: len < 330 ? `a ${c} bob and a fringe` : `long ${c} hair and a fringe`, topbun: `a high ${c} bun`, lowbun: `a low ${c} bun`, ponytail: `a ${c} ponytail`, braids: `two ${c} braids`, pixie: `a ${c} pixie cut`, afro: `a ${c} afro`, locs: `long ${c} locs`, coils: `short ${c} coils`, crop: `short ${c} hair`, sidepart: `${c} side-parted hair`, quiff: `a ${c} quiff`, slick: `slicked-back ${c} hair`, fringe: `a ${c} fringe`, messy: `messy ${c} hair`, buzz: `a ${c} buzz cut`, curlytop: `short curly ${c} hair`, bald: 'a bald head', horseshoe: `${c} hair at the sides`, headscarf: 'a headscarf', turban: 'a turban', beanie: 'a woolly hat', hat: 'a brimmed hat' })[st].replace(/\ba (auburn)/, 'an $1');
const TIPS = ['Halve the head to find the eyes. Almost everyone draws them too high.', 'Get the big shapes right first. Details cannot rescue a wrong outline.', 'Squint at the picture. Draw the shadows you still see.', 'One eye-width fits between the eyes.', 'Draw what you see, not what you know. Turn the page upside down to check.', 'The corners of the mouth line up with the inner edges of the irises.', 'The ears sit between the eyebrows and the bottom of the nose.', 'Keep skin lines light. Save your darkest marks for the eyes, nostrils and the line between the lips.', 'Hair is a big shape with light and dark areas, not hundreds of single hairs.', 'Do not outline the nose. Let the shading build it.'];
const names = new Set(); let serial = 0;
function person(kind, group, who, r, styles) {
  const old = kind === 'ow' || kind === 'om', kid = kind === 'g' || kind === 'b', fem = kind === 'w' || kind === 'ow' || kind === 'g', cover = group === 'Hats and head coverings';
  const sk = SKIN[Math.floor(r() * SKIN.length)], tone = SKIN.indexOf(sk), st = wpick(r, styles), textured = st === 'afro' || st === 'locs' || st === 'coils';
  if (textured && tone < 4) return null; if (tone > 5 && ['quiff', 'slick', 'fringe', 'messy', 'sidepart'].includes(st)) return null; if (st === 'braids' && fem && kid === false && tone < 3 && r() < .5) return null;
  const col = old ? pickr(r, ['grey', 'white', 'silver', 'silver', 'grey']) : tone < 3 ? pickr(r, ['black', 'dark brown', 'brown', 'brown', 'light brown', 'blonde', 'blonde', 'auburn', 'red']) : tone < 5 ? pickr(r, ['black', 'black', 'dark brown', 'brown']) : pickr(r, ['black', 'black', 'black', 'dark brown']), hc = HAIRC[col];
  const yaw = pickr(r, [0, 0, 1, 1, 1, -1, -1, -1]) * rr(r, 9, 25), x = [];
  const p = {
    seed: ++serial * 7 + Math.floor(r() * 9000), yaw, pitch: rr(r, -3, 5), roll: rr(r, -4, 4), light: r() < .6 ? -1 : 1, age: kid ? 'kid' : old ? 'old' : 'adult',
    jaw: fem || kid ? rr(r, -.1, .35) : rr(r, .55, 1.25), wide: rr(r, .95, 1.045), low: fem ? rr(r, .92, 1) : rr(r, .97, 1.05), bone: kid ? 0 : rr(r, .15, .9),
    noseW: (fem ? rr(r, .88, 1.06) : rr(r, 1.02, 1.25)) + (tone > 4 ? .14 : 0), noseP: rr(r, .82, 1.15), noseL: rr(r, .95, 1.06), eyeGap: rr(r, 31.8, 34), eyeW: fem ? rr(r, 31.5, 34) : rr(r, 29.5, 32), eyeUp: fem ? rr(r, 7.6, 9.2) : rr(r, 6.2, 7.8), eyeLo: rr(r, 3.7, 4.8), tilt: rr(r, .4, 3), gaze: r() < .3 ? rr(r, -2.4, 2.4) : 0, crease: r() < .18 ? .8 : rr(r, 3.4, 5.8), lash: fem ? rr(r, .85, 1.15) : .35, lidc: sk[1], lidA: fem ? rr(r, .16, .32) : .1,
    iris: r() < sk[6] * .55 ? pickr(r, LIGHTI) : pickr(r, IRIS), fold: 0, bags: 0, crow: 0, fore: 0, skin: sk[0], shade: sk[1], lite: sk[2], blush: sk[3], sa: sk[5] * rr(r, .92, 1.1), rosy: fem || kid ? rr(r, .16, .28) : rr(r, .1, .18), hair: hc[0], shine: hc[1], browC: old && r() < .5 ? hc[2] : hc[2], back: pickr(r, BACK),
    brow: fem ? rr(r, 4, 5.8) : rr(r, 6.4, 9), browUp: fem ? rr(r, 1.2, 3.6) : rr(r, -1.2, .8), arch: fem ? rr(r, .6, 2.6) : rr(r, -.3, 1), mouth: fem ? rr(r, 23, 26.5) : rr(r, 24.5, 28), smile: rr(r, .2, .95), teeth: 0, lipU: (fem ? rr(r, 5.4, 7) : rr(r, 3.8, 5.2)) + (tone > 4 ? 1.3 : 0), lipL: (fem ? rr(r, 8, 10) : rr(r, 6.2, 8)) + (tone > 4 ? 1.4 : 0), lip: fem && !kid && r() < .5 ? pickr(r, ['#b0353c', '#b8505c', '#a34a44', '#c25a5a']) : sk[4], lipA: fem ? rr(r, .55, .8) : .36,
    neck: fem ? rr(r, 37, 41) : rr(r, 48, 55), shW: fem ? rr(r, 136, 150) : rr(r, 162, 180), shY: rr(r, -4, 5), cloth: pickr(r, CLOTH), under: pickr(r, ['#f4f1ea', '#f4f1ea', '#dfe7f0', '#2f3136']), scarfC: pickr(r, SCARF), beardC: hc[2], rec: !fem && !kid ? rr(r, 0, .7) : 0, pd: r() < .5 ? -1 : 1, part: pickr(r, [0, -.25, .25, -.4, .4]), len: rr(r, 385, 440), bobL: rr(r, -8, 32), big: rr(r, 34, 56), style: st,
    wear: fem ? pickr(r, ['tee', 'scoop', 'vneck', 'shirt', 'blazer', 'roll', 'scoop', 'vneck']) : pickr(r, ['tee', 'shirt', 'shirt', 'blazer', 'hoodie', 'roll', 'tee'])
  };
  if (tone > 5) p.lidA *= .6;
  if (st === 'bangs' && r() < .45) p.len = rr(r, 298, 326);
  if (['straight', 'wavy', 'longcurls', 'bob', 'bangs', 'afro', 'locs', 'headscarf', 'turban', 'beanie'].includes(st)) p.coverEar = 1;
  if (old) Object.assign(p, { fold: rr(r, .6, 1), bags: rr(r, .6, 1), crow: 1, fore: st === 'bangs' || st === 'hat' || st === 'beanie' || st === 'pixie' ? 0 : 1 + Math.floor(r() * 3), eyeUp: p.eyeUp - 1.1, lipU: p.lipU - 1.1, lipL: p.lipL - 1.1, lash: fem ? .6 : .25, noseW: p.noseW * 1.05, crease: rr(r, 2.6, 4), rosy: .2 });
  if (kid) Object.assign(p, { low: rr(r, .84, .89), wide: rr(r, 1, 1.05), eyeGap: 34, eyeW: rr(r, 34, 36), eyeUp: rr(r, 9.2, 10.4), eyeLo: 5.2, noseW: p.noseW * .84, noseP: .62, noseL: .92, mouth: rr(r, 20, 23), lipA: .5, lipU: 4.8, lipL: 7.4, neck: rr(r, 30, 33), shW: rr(r, 108, 118), shY: -19, brow: rr(r, 3.6, 4.8), browUp: 3, arch: .8, lash: fem ? .72 : .4, jaw: -.1, lidA: .08, lip: sk[4], rosy: .3, rec: 0, smile: rr(r, .5, 1), wear: pickr(r, ['tee', 'tee', 'hoodie', 'shirt', 'scoop']), len: Math.min(p.len, 400) });
  let under = ''; if (st === 'hat' || st === 'beanie') { p.below = fem ? pickr(r, ['wavy', 'straight', 'bob', 'lowbun', 'wavy']) : tone > 4 ? 'coils' : pickr(r, ['crop', 'crop', 'sidepart']); if (fem && p.below !== 'lowbun') p.coverEar = 1; if (fem) under = hairWords(p.below, col, 400); }
  p.hideEar = ['straight', 'wavy', 'longcurls', 'bob', 'bangs', 'locs', 'headscarf'].includes(p.below || st);
  if (cover) { p.wear = pickr(r, ['tee', 'roll', 'shirt', 'blazer']); if (st === 'hat' || st === 'beanie') p.under2 = 1; }
  /* what makes this one different */
  if (!fem && !kid) { const b = r(), only = textured || tone > 4; if (b < .15) { p.beard = 'stubble'; x.push('stubble'); } else if (b < .38) { p.beard = 'full'; p.tache = 'slim'; x.push('a beard'); } else if (b < .46) { p.beard = 'long'; p.tache = 'big'; x.push('a long beard'); } else if (b < .54) { p.beard = 'goatee'; p.tache = 'slim'; x.push('a goatee'); } else if (b < .63) { p.tache = 'big'; x.push('a moustache'); } if (st === 'turban' && !p.beard) { p.beard = 'full'; p.tache = 'big'; x.splice(0, 9, 'a beard'); } }
  const q = r(); if (q < (old ? .42 : .24)) { p.glasses = pickr(r, fem ? ['round', 'cat', 'soft'] : ['square', 'soft', 'round']); x.push(p.glasses === 'round' ? 'round glasses' : p.glasses === 'cat' ? 'cat-eye glasses' : 'glasses'); } else if (q < .42 && fem && !p.coverEar && !kid) { p.earring = pickr(r, ['hoop', 'stud']); x.push(p.earring === 'hoop' ? 'hoop earrings' : 'stud earrings'); } else if (q < .52 && tone < 4 && !old) { p.freckles = 1; x.push('freckles'); }
  if (x.length < 2 && !p.beard && r() < .3) { p.teeth = 1; p.smile = rr(r, .75, 1); x.push('a big smile'); }
  if (x.length < 2 && r() < .16 && st !== 'headscarf' && !['straight', 'wavy', 'longcurls', 'locs', 'braids'].includes(st) && p.beard !== 'long') { p.scarf = 1; p.wear = 'tee'; if (p.scarfC === p.cloth) p.cloth = '#34404f'; x.push('a scarf'); } else if (x.length < 2 && fem && !kid && r() < .16 && p.wear === 'scoop') { p.chain = 1; x.push('a necklace'); }
  if (under) x.unshift(under); const parts = [hairWords(st, col, p.len), ...x], name = `${who} with ${parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1] : parts[0]}`.replace('hair and a fringe,', 'hair, a fringe,').replace('bob and a fringe,', 'bob, a fringe,').replace(/ and a fringe and /, ', a fringe and ');
  if (names.has(name)) return null; names.add(name);
  const tall = Math.abs(yaw) < 9;
  return { id: 'face-' + name.toLowerCase().replace(/[^a-z]+/g, '-'), name, latin: tall ? 'Facing you' : `Turned to the ${yaw > 0 ? 'right' : 'left'}`, group, tip: TIPS[(serial * 7) % TIPS.length], p };
}
const cast = (n, kind, group, who, styles) => { const r = mkr(group + who); let k = 0, t = 0; while (k < n) { if (++t > 20000) throw new Error('ran out: ' + who + ' ' + group); const f = person(kind, group, who, r, styles); if (f) { OUT.push(f); k++; } } };
cast(150, 'w', 'Women', 'Woman', WSTY);
cast(150, 'm', 'Men', 'Man', MSTY);
cast(45, 'ow', 'Older people', 'Older woman', OW);
cast(45, 'om', 'Older people', 'Older man', OM);
cast(27, 'g', 'Children', 'Girl', GI);
cast(23, 'b', 'Children', 'Boy', BO);
const HG = 'Hats and head coverings';
cast(20, 'w', HG, 'Woman', [['headscarf', 6], ['hat', 3], ['beanie', 3]]);
cast(20, 'm', HG, 'Man', [['turban', 3], ['hat', 4], ['beanie', 4]]);
cast(10, 'ow', HG, 'Older woman', [['headscarf', 3], ['hat', 3]]);
cast(10, 'om', HG, 'Older man', [['hat', 4], ['turban', 2], ['beanie', 1]]);
/* The app asks every drawing for its number of lines when it filters by difficulty.
   The answer is stored above, so a portrait is only worked out when it is about to be seen. */
OUT.forEach((f, i) => {
  const p = f.p; delete f.p;
  const full = () => { const S = new Sketch(f.id); portrait(S, p); return S.finish(); };
  f.draw = S => { S.finish = () => {
    if (!COUNTS) return full(); let d = null; const T = [], get = () => { if (!d) { d = full(); T.push(...d.steps); } return d; };
    const steps = new Proxy(T, { get(t, k) { if (k === 'length' && !d) return COUNTS[i]; get(); return Reflect.get(t, k); }, has(t, k) { get(); return Reflect.has(t, k); } });
    return { steps, get fills() { return get().fills; }, get grads() { return get().grads; } };
  }; };
});
globalThis.PORTRAITS = OUT.slice();
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...OUT);

}

;return FLOWERS; });
