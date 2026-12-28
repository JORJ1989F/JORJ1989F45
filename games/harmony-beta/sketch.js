/* Sketch engine.
   A flower is a list of shapes in drawing order. Shapes drawn first sit in front;
   later lines stop where they meet them, the way you would draw with a pen.
   Angles are in degrees: 0 points up, positive turns clockwise. */
const DEG = Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t;
const polar = (x, y, ang, r) => [x + Math.sin(ang * DEG) * r, y - Math.cos(ang * DEG) * r];
const range = n => Array.from({ length: n }, (_, i) => i);

/* smooth curve through points */
function spline(P, n = 16) {
  if (P.length === 2) return range(n + 1).map(i => [lerp(P[0][0], P[1][0], i / n), lerp(P[0][1], P[1][1], i / n)]);
  const out = [];
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c;
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3)));
    }
  }
  out.push(P[P.length - 1]);
  return out;
}
/* closed smooth curve */
function loop(P, n = 12) {
  const L = P.length, out = [];
  for (let i = 0; i < L; i++) {
    const a = P[(i - 1 + L) % L], b = P[i], c = P[(i + 1) % L], d = P[(i + 2) % L];
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3)));
    }
  }
  out.push(out[0].slice());
  return out;
}
/* ellipse or arc */
function ell(x, y, rx, ry = rx, rot = 0, from = 0, sweep = 360) {
  const n = Math.max(12, Math.round(Math.max(rx, ry) * Math.abs(sweep) / 360 * 2)), c = Math.cos(rot * DEG), s = Math.sin(rot * DEG);
  return range(n + 1).map(i => {
    const a = (from + sweep * i / n) * DEG, u = Math.sin(a) * rx, v = -Math.cos(a) * ry;
    return [x + u * c - v * s, y + u * s + v * c];
  });
}
/* point on a petal's axis, which may bend by `bend` degrees over its length */
function axisAt(x, y, ang, L, bend, t, off = 0) {
  let px, py, a = ang;
  if (Math.abs(bend) < .5) [px, py] = polar(x, y, ang, L * t);
  else {
    const n = 12; px = x; py = y;
    for (let i = 0; i < n; i++) { const aa = ang + bend * t * (i + .5) / n; [px, py] = polar(px, py, aa, L * t / n); }
    a = ang + bend * t;
  }
  return [px + Math.cos(a * DEG) * off, py + Math.sin(a * DEG) * off];
}
/* Petal or leaf outline from base, round the tip, back to base.
   a: how pinched the base is, b: how pointed the tip is (.3 blunt, .5 round, .9 sharp) */
function petal(x, y, ang, L, W, o = {}) {
  const { a = .8, b = .5, notch = 0, teeth = 0, td = .07, bend = 0, ruf = 0, rf = 9, ser = 0, sd = .12, skew = 0, ph = 0 } = o;
  const n = teeth || ruf || ser ? 80 : 30, m = a / (a + b), peak = Math.pow(m, a) * Math.pow(1 - m, b), out = [];
  for (let i = 0; i <= 2 * n; i++) {
    const side = i <= n ? -1 : 1, q = i <= n ? i / n : (2 * n - i) / n;
    let t = (1 - Math.cos(Math.PI * q)) / 2;
    let h = Math.pow(t, a) * Math.pow(1 - t, b) / peak;
    if (ser) h *= 1 - sd * ((t * ser) % 1) * (t > .08 && t < .97 ? 1 : 0);
    const v = side * h;
    let off = v * W / 2 + skew * W * t * t;
    let k = t;
    if (t > .5 || b < .4) {
      const f = Math.min(1, Math.max(0, (t - .55) / .25));
      if (notch) k -= notch * f * Math.exp(-(v * v) / .1);
      if (teeth) k -= td * f * Math.abs(Math.cos(Math.PI * teeth * (v + 1) / 2 )) ** 2.2;
    }
    if (ruf) {
      const s = i / (2 * n), g = Math.min(1, t * 1.6), wv = Math.sin(s * Math.PI * 2 * rf + ph);
      k += ruf * wv * g * (.35 + .65 * t); off += side * ruf * .5 * W * wv * g * h * .6;
    }
    out.push(axisAt(x, y, ang, L, bend, k, off));
  }
  return out;
}
/* a whole small flower as one line */
function flo(x, y, r, n = 5, o = {}) {
  const { d = .5, p = .6, rot = 0, k = 1, notch = 0, tilt = 0 } = o, N = n * 18;
  const c = Math.cos(tilt * DEG), s = Math.sin(tilt * DEG);
  return range(N + 1).map(i => {
    const th = i / N * 360, w = Math.abs(Math.cos(n * th / 2 * DEG));
    let q = r * (1 - d + d * Math.pow(w, p));
    if (notch) q -= r * notch * Math.pow(w, 22);
    const u = Math.sin((th + rot) * DEG) * q, v = -Math.cos((th + rot) * DEG) * q * k;
    return [x + u * c - v * s, y + u * s + v * c];
  });
}
/* scalloped ring */
function scallop(x, y, r, n, h, o = {}) {
  const { k = 1, rot = 0 } = o, N = n * 12;
  return range(N + 1).map(i => {
    const th = i / N * 360, w = Math.abs(Math.sin(n * th / 2 * DEG)), q = r + h * Math.pow(w, .6);
    return [x + Math.sin((th + rot) * DEG) * q, y - Math.cos((th + rot) * DEG) * q * k];
  });
}
/* zigzag ring */
function fringe(x, y, r1, r2, n, o = {}) {
  const { k = 1, rot = 0, from = 0, sweep = 360, j = .12, rnd = () => .5, flat = .28 } = o, out = [], st = sweep / n;
  for (let i = 0; i < n; i++) {
    const a = from + i * st, R = r2 * (1 + (rnd() - .5) * 2 * j);
    for (const [f, q] of [[0, r1], [.5 - flat, R * .97], [.5, R * (flat > .15 ? .92 : 1)], [.5 + flat, R * .97]]) {
      const th = a + f * st; out.push([x + Math.sin((th + rot) * DEG) * q, y - Math.cos((th + rot) * DEG) * q * k]);
    }
  }
  const e = from + sweep; out.push([x + Math.sin((e + rot) * DEG) * r1, y - Math.cos((e + rot) * DEG) * r1 * k]);
  return out;
}
/* bell: neck at x,y, mouth in direction ang */
function bell(x, y, ang, L, W, o = {}) {
  const { neck = .3, p = 1, flare = .15, lobes = 3, ld = .16, sharp = false, dome = .16 } = o, out = [];
  const hw = t => W / 2 * (neck + (1 - neck - flare) * Math.pow(t, p) + flare * Math.pow(t, 6)) * Math.sqrt(Math.min(1, t / dome));
  const P = (t, off) => axisAt(x, y, ang, L, 0, t, off);
  for (let i = 0; i <= 24; i++) { const t = (i / 24) ** 1.6; out.push(P(t, -hw(t))); }
  const M = lobes * 12;
  for (let i = 1; i < M; i++) {
    const u = i / M, w = sharp ? 1 - Math.abs(((u * lobes) % 1) * 2 - 1) : Math.sin(((u * lobes) % 1) * Math.PI);
    out.push(P(1 + ld * w ** (sharp ? 1.2 : .8), -hw(1) + 2 * hw(1) * u));
  }
  for (let i = 24; i >= 0; i--) { const t = (i / 24) ** 1.6; out.push(P(t, hw(t))); }
  return out;
}

function inside(P, x, y) {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const a = P[i], b = P[j];
    if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}
const within = (L, x, y) => { let c = false; for (const l of L) if (inside(l, x, y)) c = !c; return c; };
const bbox = P => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of P) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; } return [a, b, c, d]; };

const GREEN = '#8dbb74', STEM = '#7dac68';

/* limb: smooth the chain of [x, y, radius] */
function chain(P, n = 6) {
  if (P.length < 3) return P;
  const out = [];
  for (let i = 0; i < P.length - 1; i++) { const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c; for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t; out.push([0, 1, 2].map(k => k === 2 ? lerp(b[2], c[2], t * t * (3 - 2 * t)) : .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3))); } }
  out.push(P[P.length - 1]); return out;
}
/* outline of a distance field (marching squares) */
function trace(f, [x0, y0, x1, y1], c) {
  const W = Math.ceil((x1 - x0) / c) + 1, H = Math.ceil((y1 - y0) / c) + 1, V = new Float32Array(W * H), pt = new Map(), nb = new Map();
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) V[j * W + i] = f(x0 + i * c, y0 + j * c);
  const edge = (i, j, v) => { const id = 2 * (j * W + i) + v; if (!pt.has(id)) { const a = V[j * W + i], b = v ? V[(j + 1) * W + i] : V[j * W + i + 1], t = a / (a - b); pt.set(id, [x0 + (i + (v ? 0 : t)) * c, y0 + (j + (v ? t : 0)) * c]); } return id; };
  const link = (a, b) => { (nb.get(a) || nb.set(a, []).get(a)).push(b); (nb.get(b) || nb.set(b, []).get(b)).push(a); };
  for (let j = 0; j < H - 1; j++) for (let i = 0; i < W - 1; i++) {
    const a = V[j * W + i] < 0, b = V[j * W + i + 1] < 0, d = V[(j + 1) * W + i] < 0, e = V[(j + 1) * W + i + 1] < 0; if (a === b && b === d && d === e) continue;
    const E = []; if (a !== b) E.push(edge(i, j, 0)); if (b !== e) E.push(edge(i + 1, j, 1)); if (d !== e) E.push(edge(i, j + 1, 0)); if (a !== d) E.push(edge(i, j, 1));
    if (E.length === 2) link(E[0], E[1]); else if (a) { link(E[0], E[3]); link(E[1], E[2]); } else { link(E[0], E[1]); link(E[2], E[3]); }
  }
  const seen = new Set(), out = [];
  for (const s of nb.keys()) { if (seen.has(s)) continue; const l = []; let p = s; while (p !== undefined && !seen.has(p)) { seen.add(p); l.push(pt.get(p)); p = nb.get(p).find(q => !seen.has(q)); } out.push(l); }
  return out;
}

class Sketch {
  constructor(seed) {
    this.items = []; this.steps = []; this.grads = []; this.n = 0; this.det = 0;
    let s = 7; for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
    this.r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    this.ph = this.r() * 6;
  }
  /* core: add a shape. say starts a new step; without it the shape joins the current step */
  add(pts, o = {}) {
    const on = o.on, line = o.line || (on && !o.solid);
    const it = {
      pts, mask: line ? null : (o.mask || pts), z: o.z ?? (on ? on.z + (++this.det) * .003 : -(this.n++) * 10),
      fill: line ? null : (o.fill || '#ffffff'), loops: line ? null : (o.loops || [o.mask || pts]), mk: line ? null : (o.mask || pts), clip: on && o.clip !== false ? on.loops : null, par: on && o.clip !== false ? on : null, w: o.w || 1, dot: !!o.dot, guide: !!o.guide, ghost: !!o.ghost, bg: !!o.bg
    };
    if (o.say || !this.steps.length) this.steps.push({ say: o.say || 'Line', hint: o.hint || '', items: [], guide: !!o.guide });
    this.steps[this.steps.length - 1].items.push(it);
    this.items.push(it);
    return it;
  }
  _mask(loops, o = {}) {
    const it = { pts: [], mask: loops[0], loops, raw: o.raw, z: o.z ?? (o.on ? o.on.z + (++this.det) * .003 : -(this.n++) * 10), fill: o.fill || '#ffffff', clip: null, par: o.on || null, w: 1, bg: !!o.bg };
    this.items.push(it); return it;
  }
  /* colour only, no line, kept inside another shape */
  tint(on, pts, fill) { return this._mask([pts], { on, fill, bg: true }); }
  /* Body made of limbs that melt into one another. Each part is a chain of [x, y, radius].
     The outline comes out as one smooth edge and is handed over part by part. */
  blob(parts, o = {}) {
    parts = parts.filter(Boolean);
    const k = o.k ?? 10, Q = parts.map(p => { const C = chain(p.P), xs = C.map(c => c[0]), ys = C.map(c => c[1]), R = Math.max(...C.map(c => c[2])) + k + 4; return { C, k: p.k ?? k, b: [Math.min(...xs) - R, Math.min(...ys) - R, Math.max(...xs) + R, Math.max(...ys) + R] }; });
    const G = o.ground ?? 1e9, RT = o.right ?? 1e9, one = (q, x, y) => {
      if (x < q.b[0] || x > q.b[2] || y < q.b[1] || y > q.b[3]) return 99;
      let m = 99; const C = q.C;
      if (C.length === 1) return Math.hypot(x - C[0][0], y - C[0][1]) - C[0][2];
      for (let i = 1; i < C.length; i++) { const a = C[i - 1], b = C[i], dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / l)), d = Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy) - a[2] - t * (b[2] - a[2]); if (d < m) m = d; }
      return m;
    };
    const f = (x, y) => { let v = 99; for (const q of Q) { const d = one(q, x, y); if (d < 99) { const h = Math.max(q.k - Math.abs(v - d), 0) / (q.k || 1); v = Math.min(v, d) - h * h * q.k / 4; } } return Math.max(v, y - G, x - RT); };
    const bb = [Math.min(...Q.map(q => q.b[0])), Math.min(...Q.map(q => q.b[1])), Math.max(...Q.map(q => q.b[2])), Math.max(...Q.map(q => q.b[3]))];
    const loops = trace(f, bb, o.cell ?? 3).filter(l => l.length > 8), h = this._mask(loops, { raw: true, fill: o.fill, z: o.z, on: o.on });
    const near = p => { let m = 1e9, w = 0; Q.forEach((q, i) => { const d = one(q, p[0], p[1]); if (d < m) { m = d; w = i; } }); return w; };
    const runs = parts.map(() => []);
    for (const l of loops) {
      const id = l.map(p => (p[1] > G - 1.2 && o.open) || p[0] > RT - 1.2 || p[1] < (o.cut ?? -1e9) ? -1 : near(p)), n = l.length; let R = [];
      for (let i = 0; i < n; i++) { const r = R[R.length - 1]; if (r && r.id === id[i]) r.n++; else R.push({ id: id[i], s: i, n: 1 }); }
      if (R.length > 1 && R[0].id === R[R.length - 1].id) { const z = R.pop(); R[0] = { id: z.id, s: z.s, n: z.n + R[0].n }; }
      while (R.length > 1) { const i = R.findIndex(r => r.n < 7 && r.id !== -1); if (i < 0) break; const r = R[i], j = (i - 1 + R.length) % R.length; if (i === 0) { R[1].s = r.s; R[1].n += r.n; R.shift(); } else { R[j].n += r.n; R.splice(i, 1); } R = R.reduce((a, q) => { const t = a[a.length - 1]; if (t && t.id === q.id) t.n += q.n; else a.push(q); return a; }, []); }
      for (const r of R) if (r.id >= 0) runs[r.id].push(range(r.n + 1).map(i => l[(r.s + i) % n]));
    }
    h.C = {}; parts.forEach((p, i) => { h.C[p.id || i] = Q[i].C; });
    /* a point on a limb: t runs along it, v from one edge (-1) to the other (1) */
    h.at = (id, t, v = 0) => { const C = h.C[id]; if (!C) return [-9999, -9999]; const q = t * (C.length - 1), i = Math.max(0, Math.min(C.length - 2, Math.floor(q))), u = q - i, a = C[i], b = C[i + 1] || a, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, R = lerp(a[2], b[2], Math.max(0, Math.min(1, u))); let nx = -dy / l, ny = dx / l; if (ny < -.01 || (Math.abs(ny) <= .01 && nx < 0)) { nx = -nx; ny = -ny; } return [lerp(a[0], b[0], u) + nx * R * v, lerp(a[1], b[1], u) + ny * R * v]; };
    parts.forEach((p, i) => {
      const L = runs[i].sort((a, b) => len(b) - len(a)); let first = true;
      L.forEach(run => { const big = first || len(run) > 46, m = run.reduce((s, q) => s + q[1], 0) / run.length, mid = Q[i].C[Math.floor(Q[i].C.length / 2)][1]; let say; if (big) say = p.split ? (m < mid ? p.split[0] : p.split[1]) : first ? p.say : p.say && p.say + ', the other side'; this.ln(run, { z: h.z, say: o.quiet ? undefined : say, hint: p.hint }); first = false; });
      p.then?.(h);
    });
    return h;
  }
  ln(pts, o = {}) { return this.add(pts, { ...o, line: true }); }
  dots(P, o = {}) { P.forEach((p, i) => this.add([p, [p[0] + .3, p[1] + .3]], { z: 900, ...o, say: i ? undefined : o.say, line: true, dot: true, w: o.w || 1.7 })); }
  gr(x, y, r, ...c) { this.grads.push({ x, y, r, c }); return '@' + (this.grads.length - 1); }

  guide(x, y, r, ry = r, what = 'the flower') { this.ln(ell(x, y, r, ry), { guide: true, say: 'Light guide shape', hint: `Press softly. It sets the size of ${what} and gets rubbed out at the end.` }); }
  guideLine(P, hint = 'Press softly. The stem will follow this curve.') { this.ln(spline(P), { guide: true, say: 'Light guide line', hint }); }

  disc(x, y, r, o = {}) {
    const k = o.k ?? 1, ry = r * k;
    const it = this.add(ell(x, y, r, ry, o.rot || 0), { say: o.say || 'Centre', hint: o.hint || 'A small circle. It does not have to be perfect.', fill: o.fill || '#f5bf34' });
    if (o.tex === 'dots') this.dots(range(o.n || 22).map(i => { const q = Math.sqrt((i + .6) / (o.n || 22)) * r * .84; return [x + Math.sin(i * 2.4) * q, y - Math.cos(i * 2.4) * q * k]; }), { say: 'Dots in the centre', hint: 'Tap them in loosely, closer together near the edge.' });
    if (o.tex === 'grid') for (const s of [1, -1]) for (const i of range(9)) {
      const a = i * 40;
      this.ln(range(14).map(j => { const q = r * j / 13, th = a + s * j * 9; return [x + Math.sin(th * DEG) * q, y - Math.cos(th * DEG) * q * k]; }), { on: it, w: .7, say: i ? undefined : s > 0 ? 'Curved lines across the centre' : 'The same curves the other way', hint: s > 0 ? 'Each one swirls out from the middle.' : 'They cross to make little diamonds: the seeds.' });
    }
    return it;
  }
  ring(x, y, o) {
    const { n = 5, L, W, r0 = 0, off = 0, k = 1, rot = 0, jit = .05, fill = '#f3a6bd' } = o;
    let list = o.angs || range(n).map(i => [off + i * 360 / n, 1]);
    if (o.alt) list = [...list.filter((_, i) => i % 2 === 0), ...list.filter((_, i) => i % 2)];
    const c = Math.cos(rot * DEG), s = Math.sin(rot * DEG), name = o.name || 'Petal';
    const T = p => { const u = p[0] - x, v = (p[1] - y) * k; return [x + u * c - v * s, y + u * s + v * c]; };
    const its = list.map(([a, ls = 1, bd], i) => {
      const [bx, by] = polar(x, y, a, r0), l = L * ls * (1 + (this.r() - .5) * 2 * jit), w = W * (1 + (this.r() - .5) * jit);
      const po = { ...o, bend: bd ?? o.bend ?? 0, ph: this.r() * 6 }, ang = a + (this.r() - .5) * jit * 40 * (list.length > 8 ? .6 : 1);
      const it = this.add(petal(bx, by, ang, l, w, po).map(T), {
        say: o.one && i ? undefined : o.one ? o.one : `${name} ${i + 1} of ${list.length}`,
        hint: i ? (i === 1 && o.hint2) || o.hint : o.hint, fill
      });
      it.vein = (t0, t1, sp = 0) => range(13).map(j => { const t = lerp(t0, t1, j / 12); return T(axisAt(bx, by, ang, l, po.bend, t, sp * w * Math.sin(Math.min(1, t * 1.1) * Math.PI / 2) + (o.skew || 0) * w * t * t)); });
      return it;
    });
    if (o.crease) {
      const cr = o.crease;
      its.forEach((it, i) => (cr.sp || [0]).forEach((sp, j) => this.ln(it.vein(cr.from ?? .2, (cr.to ?? .6) * (j % 2 ? .85 : 1), sp), { on: it, w: .75, say: i || j ? undefined : cr.say || 'A crease in each petal', hint: cr.hint || 'Quick, light flicks from the centre outwards.' })));
    }
    return its;
  }
  stamens(x, y, n, r1, r2, o = {}) {
    const k = o.k ?? 1, tips = [];
    range(n).forEach(i => {
      const a = i * 360 / n + (this.r() - .5) * 10, q = lerp(r1, r2, .72 + this.r() * .28), P = r => [x + Math.sin(a * DEG) * r, y - Math.cos(a * DEG) * r * k];
      tips.push(P(q)); this.ln([P(r1), P(q)], { z: 899, w: .8, say: i ? undefined : 'Stamens', hint: 'Short lines, a little uneven, all pointing out from the middle.' });
    });
    this.dots(tips, { say: 'A dot on every stamen', w: o.w || 2.3 });
  }
  /* stem runs from the flower down */
  stem(P, w = 6, o = {}) {
    const c = spline(P); this.st = c;
    const side = s => c.map((p, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, h = w / 2 * lerp(1, o.grow || 1.25, i / c.length); return [p[0] - dy / l * h * s, p[1] + dx / l * h * s]; });
    const A = side(1), B = side(-1), poly = [...A, ...B.slice().reverse()], nm = o.name || 'stem', fill = o.fill || STEM;
    if (w < 5) { const it = this.add(A, { mask: poly, fill, say: o.join ? undefined : o.say || `Draw the ${nm}`, hint: o.hint || 'One long, relaxed stroke.' }); it.pts = c; it.free = true; return it; }
    const it = this.add(A, { mask: poly, fill, say: `One side of the ${nm}`, hint: o.hint || 'One long, relaxed stroke from the flower down.' });
    this.ln(B, { z: it.z, say: `Other side of the ${nm}`, hint: 'Follow the first line, keeping the gap even.' });
    return it;
  }
  /* move everything drawn since item n */
  turn(n, f) { const seen = new Map(), g = l => { if (!seen.has(l)) seen.set(l, l.map(f)); return seen.get(l); }; this.items.slice(n).forEach(it => { it.pts = it.pts.length ? g(it.pts) : it.pts; if (it.loops) { it.loops = it.loops.map(g); it.mask = it.loops[0]; } }); this.grads.forEach(q => { if (!q.t && this.items.slice(n).some(i => i.fill === '@' + this.grads.indexOf(q))) { [q.x, q.y] = f([q.x, q.y]); q.t = 1; } }); }
  /* thin limb in one line: out, round the end and back */
  limb(P, w, fill, say, hint, o = {}) {
    const c = P.length > 2 && !o.sharp ? spline(P, 8) : P.flatMap((p, i) => i ? range(6).map(j => [lerp(P[i - 1][0], p[0], (j + 1) / 6), lerp(P[i - 1][1], p[1], (j + 1) / 6)]) : [p]);
    const side = s => c.map((p, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, h = w / 2 * lerp(1, o.end ?? 1, i / (c.length - 1)); return [p[0] - dy / l * h * s, p[1] + dx / l * h * s]; });
    return this.add([...side(1), ...side(-1).reverse()], { fill, say, hint: hint || 'Out along one side and back along the other.', ...o });
  }
  at(t) {
    const c = this.st, i = Math.min(c.length - 2, Math.max(1, Math.round(t * (c.length - 1)))), a = c[i - 1], b = c[i + 1];
    return [c[i][0], c[i][1], Math.atan2(a[0] - b[0], b[1] - a[1]) / DEG];
  }
  leafAt(x, y, ang, L, W, o = {}) {
    const po = { a: .7, b: .85, ...o }, it = this.add(petal(x, y, ang, L, W, po), { say: o.say || 'Leaf outline', hint: o.hint || 'Out along one edge to the tip, back along the other.', fill: o.fill || GREEN });
    const ax = (t, off = 0) => axisAt(x, y, ang, L, po.bend || 0, t, off);
    if (o.vein !== false) this.ln(range(14).map(i => ax(.02 + .86 * i / 13)), { on: it, w: .8, say: 'Vein down the middle', hint: 'Stop just short of the tip.' });
    if (o.sv) range(o.sv).forEach(i => [-1, 1].forEach(s => { const t = .16 + .58 * i / o.sv; this.ln(range(7).map(j => ax(t + .17 * j / 6, s * W * .4 * j / 6)), { on: it, w: .65, say: i || s > 0 ? undefined : 'Side veins', hint: 'Pairs of short lines, angled towards the tip.' }); }));
    return it;
  }
  leaf(t, side, L, W, o = {}) {
    const [x, y, a] = this.at(t);
    return this.leafAt(x, y, a + side * (o.d ?? 48), L, W, { ...o, bend: side * (o.bend ?? 18), });
  }
  blade(x, y, ang, L, W, bend = 0, o = {}) { return this.leafAt(x, y, ang, L, W, { a: .22, b: .75, bend, say: 'Long leaf', hint: 'A tall blade that narrows to a point.', ...o }); }
  /* thread-like leaf */
  fern(t, side, L, o = {}) {
    const [x, y, a] = o.p || this.at(t), ang = a + side * (o.d ?? 45), bend = side * (o.bend ?? 20), n = o.n || 5, q = o.q || .36;
    this.ln(range(14).map(i => axisAt(x, y, ang, L, bend, i / 13)), { say: 'Feathery leaf: the middle line', hint: 'A single curved line.' });
    range(n).forEach(i => [-1, 1].forEach(s => { const u = .22 + .66 * i / n, p = axisAt(x, y, ang, L, bend, u), l = L * q * (1 - u * .55); this.ln(range(7).map(j => axisAt(p[0], p[1], ang + bend * u + s * 38, l, -s * 22, j / 6)), { say: i || s > 0 ? undefined : 'Feathery leaf: the side threads', hint: 'Pairs of little curves, shorter near the tip.' }); }));
  }
  /* row of leaflets */
  pinnate(t, side, L, o = {}) {
    const [x, y, a] = o.p || this.at(t), ang = a + side * (o.d ?? 50), bend = side * (o.bend ?? 25), n = o.n || 3, l = o.l || L * .36, w = o.w || l * .5;
    const ax = u => axisAt(x, y, ang, L, bend, u);
    const say = (s, h) => ({ say: s, hint: h });
    this.ln(range(14).map(i => ax(i / 13)), say('Leaf stalk', 'A single curved line.'));
    const tip = ax(1); this.add(petal(tip[0], tip[1], ang + bend, l, w, { a: .7, b: .8 }), { fill: GREEN, ...say('Leaflet at the tip', 'A small pointed oval.') });
    range(n).forEach(i => [-1, 1].forEach(s => { const u = .88 - .64 * i / n, p = ax(u); this.add(petal(p[0], p[1], ang + bend * u + s * 58, l * .92, w * .92, { a: .7, b: .8 }), { fill: GREEN, say: s < 0 ? `Pair of leaflets ${i + 1} of ${n}` : undefined, hint: 'One on each side of the stalk.' }); }));
  }

  /* turn shapes into visible lines and fit them to the sheet */
  finish(W = 400, H = 500, pad = 26) {
    const ph = this.ph, wb = this.wob ?? 1 /* 1: a relaxed hand, 0: ruler straight */, warp = ([x, y]) => [x + wb * (1.7 * Math.sin(y * .041 + ph) + .7 * Math.sin(y * .13 + x * .05 + ph)), y + wb * (1.7 * Math.sin(x * .045 + ph * 2) + .7 * Math.sin(x * .12 - y * .04))];
    const dense = P => { if (!P.length) return []; const out = [P[0]]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], m = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.4); for (let j = 1; j <= m; j++) out.push([lerp(a[0], b[0], j / m), lerp(a[1], b[1], j / m)]); } return out; };
    const off = it => it.pts.some(q => !(q[0] > -5000)) || (it.loops && it.loops[0].some(q => !(q[0] > -5000)));
    const gone = new Set(this.items.filter(off)); if (gone.size) { this.items = this.items.filter(i => !gone.has(i)); this.steps.forEach(s => { s.items = s.items.filter(i => !gone.has(i)); }); }
    const cache = new Map(), W2 = P => { if (!cache.has(P)) cache.set(P, dense(P).map(warp)); return cache.get(P); };
    /* a drawing may also set its own cut-off edge for a line */
    for (const it of this.items) if (it.clip && typeof it.clip[0][0] === 'number') it.par = { z: null, m: [W2(it.clip)] };
    for (const it of this.items) { it.p = it.dot ? it.pts.map(warp) : W2(it.pts); if (it.mask) { if (!it.loops || (it.mk && it.mk !== it.mask)) it.loops = [it.mask]; /* a drawing may swap in its own shape */ it.m = it.loops.map(l => it.raw ? l.map(warp) : W2(l)); it.bb = bbox(it.m.flat()); } }
    for (const it of this.items) if (it.par) it.c = it.par.m;
    const painted = this.items.filter(i => i.m && !i.ghost), solids = painted.filter(i => !i.bg);
    const all = [];
    for (const it of this.items) {
      if (it.p.length < 2) { it.segs = []; continue; }
      const bb = bbox(it.p), over = it.guide ? [] : solids.filter(s => s.z > it.z && !(s.par && s.par.z === it.z) && s.bb[0] < bb[2] + 1 && s.bb[2] > bb[0] - 1 && s.bb[1] < bb[3] + 1 && s.bb[3] > bb[1] - 1);
      const vis = p => !(it.c && !within(it.c, p[0], p[1])) && !over.some(s => p[0] > s.bb[0] && p[0] < s.bb[2] && p[1] > s.bb[1] && p[1] < s.bb[3] && within(s.m, p[0], p[1]) && !(s.c && !within(s.c, p[0], p[1])));
      const cut = (a, b) => { for (let i = 0; i < 5; i++) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (vis(m)) a = m; else b = m; } return a; };
      const segs = []; let cur = null, prev = null, pv = false;
      for (const p of it.p) {
        const v = vis(p);
        if (v) { if (!cur) { cur = prev ? [cut(p, prev)] : []; segs.push(cur); } cur.push(p); }
        else if (pv) { cur.push(cut(prev, p)); cur = null; }
        prev = p; pv = v;
      }
      /* a closed outline that is only cut once should be one line, not two */
      if (segs.length > 1) { const f = segs[0], l = segs[segs.length - 1], a = f[0], b = l[l.length - 1]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < .6 && vis(a)) { segs.pop(); segs[0] = [...l, ...f.slice(1)]; } }
      it.segs = segs.filter(s => it.dot || len(s) > (this.full ? Math.min(12, len(it.p) * .5) : 4));
      if (!it.guide) it.segs.forEach(s => all.push(...s));
    }
    const b = bbox(all), s = Math.min((W - 2 * pad) / (b[2] - b[0]), (H - 2 * pad) / (b[3] - b[1]), W > H ? 2.5 : 1.45);
    const f = this.full ? p => p : p => [p[0] * s + tx, p[1] * s + ty], tx = W / 2 - s * (b[0] + b[2]) / 2, ty = H / 2 - s * (b[1] + b[3]) / 2;
    const steps = this.steps.map(st => ({
      say: st.say, hint: st.hint, guide: st.guide,
      lines: st.items.flatMap(it => it.segs.filter(g => !this.full || g.some(q => q[0] > 2 && q[0] < W - 2 && q[1] > 2 && q[1] < H - 2)).map(g => ({ d: toPath(g.map(f)), l: it.dot ? 3 : len(g) * (this.full ? 1 : s), w: it.w, dot: it.dot })))
    })).filter(st => st.lines.length);
    const ring = it => it.m.map(l => 'M' + l.map(p => f(p).map(r1).join(' ')).join('L') + 'Z').join(''), clips = [], ck = new Map();
    const clipOf = p => { if (!ck.has(p)) { ck.set(p, clips.length); clips.push(ring(p)); } return ck.get(p); };
    const fills = painted.slice().sort((a, b) => a.z - b.z).map(it => ({ d: ring(it), c: it.fill, e: it.m.length > 1, k: it.par ? clipOf(it.par) : -1 }));
    const grads = this.grads.map(g => { const p = f([g.x, g.y]); return { x: r1(p[0]), y: r1(p[1]), r: r1(g.r * s), c: g.c }; });
    if (this.full) {
      /* a landscape fills the page, and each stroke is a step of its own */
      fills.unshift({ d: `M0 0H${W}V${H}H0Z`, c: this.full, e: false, k: -1 });
      return { steps: steps.flatMap(st => st.lines.map((l, i) => ({ ...st, say: i ? st.say + ', carried on' : st.say, hint: i ? 'Lift your pencil and carry on with the same shape.' : st.hint, lines: [l] }))), fills, grads, clips, W, H };
    }
    return { steps, fills, grads, clips, W, H };
  }
}
const r1 = v => Math.round(v * 10) / 10;
function len(P) { let l = 0; for (let i = 1; i < P.length; i++) l += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return l; }
function toPath(P) {
  let d = 'M' + r1(P[0][0]) + ' ' + r1(P[0][1]);
  if (P.length < 3) return d + 'L' + r1(P[P.length - 1][0]) + ' ' + r1(P[P.length - 1][1]);
  for (let i = 1; i < P.length - 1; i++) { const m = i === P.length - 2 ? P[i + 1] : [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2]; d += `Q${r1(P[i][0])} ${r1(P[i][1])} ${r1(m[0])} ${r1(m[1])}`; }
  return d;
}
