/* Turns a picture (JPG, PNG...) into a drawing with steps. Everything happens on the visitor's own device.
   TRACE({ px, w, h, detail }) takes the pixels and gives back the same kind of drawing that sketch.js makes.
   1. smooth the texture away but keep the edges          2. find dark pen lines and take their middle line
   3. find the edges between colours                      4. join the pieces into long strokes and keep the ones that matter
   5. find the areas of colour                            6. put the strokes in order, big shapes first, and describe them
   Produced by Jack Orville Rose Jr */
const TRACE = ({ px, w, h, detail = 1 }) => {
  const N = w * h, big = Math.max(w, h), D = [0, 1, 2][detail], clamp = (v, a, b) => v < a ? a : v > b ? b : v, r1 = v => Math.round(v * 10) / 10;
  const CH = [0, 1, 2].map(k => { const a = new Float32Array(N); for (let i = 0; i < N; i++) { const t = px[i * 4 + 3] / 255; a[i] = px[i * 4 + k] * t + 255 * (1 - t); } return a; });

  /* ---------- 1. smoothing: each pixel takes the calmest of the four squares round it ---------- */
  const calm = (C, r) => {
    const W1 = w + 1, sum = C.map(a => { const s = new Float64Array(W1 * (h + 1)); for (let y = 0; y < h; y++) { let q = 0; for (let x = 0; x < w; x++) { q += a[y * w + x]; s[(y + 1) * W1 + x + 1] = s[y * W1 + x + 1] + q; } } return s; });
    const sq = new Float64Array(W1 * (h + 1)); for (let y = 0; y < h; y++) { let q = 0; for (let x = 0; x < w; x++) { const i = y * w + x; q += C[0][i] ** 2 + C[1][i] ** 2 + C[2][i] ** 2; sq[(y + 1) * W1 + x + 1] = sq[y * W1 + x + 1] + q; } }
    const out = C.map(() => new Float32Array(N));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let best = 1e18, B = null;
      for (let k = 0; k < 4; k++) {
        const x0 = Math.max(0, k & 1 ? x : x - r), x1 = Math.min(w, (k & 1 ? x + r : x) + 1), y0 = Math.max(0, k & 2 ? y : y - r), y1 = Math.min(h, (k & 2 ? y + r : y) + 1), n = (x1 - x0) * (y1 - y0), box = s => s[y1 * W1 + x1] - s[y0 * W1 + x1] - s[y1 * W1 + x0] + s[y0 * W1 + x0];
        const m = sum.map(s => box(s) / n), v = box(sq) / n - m[0] * m[0] - m[1] * m[1] - m[2] * m[2]; if (v < best) { best = v; B = m; }
      }
      const i = y * w + x; out[0][i] = B[0]; out[1][i] = B[1]; out[2][i] = B[2];
    }
    return out;
  };
  const blur = (a, s) => { const r = Math.ceil(s * 2.5), K = []; let t = 0; for (let i = -r; i <= r; i++) { const v = Math.exp(-i * i / 2 / s / s); K.push(v); t += v; } const b = new Float32Array(N), c = new Float32Array(N); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = 0; for (let i = -r; i <= r; i++) v += K[i + r] * a[y * w + clamp(x + i, 0, w - 1)]; b[y * w + x] = v / t; } for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = 0; for (let i = -r; i <= r; i++) v += K[i + r] * b[clamp(y + i, 0, h - 1) * w + x]; c[y * w + x] = v / t; } return c; };
  /* largest (or smallest) value in a square of side 2r+1 */
  const reach = (a, r, up) => { const pass = (src, n, m, at) => { const o = new Float32Array(N), Q = new Int32Array(n); for (let j = 0; j < m; j++) { let s = 0, e = 0; for (let i = 0; i < n + r; i++) { if (i < n) { const v = src[at(i, j)]; while (e > s && (up ? src[at(Q[e - 1], j)] <= v : src[at(Q[e - 1], j)] >= v)) e--; Q[e++] = i; } const c = i - r; if (c >= 0) { while (Q[s] < c - r) s++; o[at(c, j)] = src[at(Q[s], j)]; } } } return o; }; return pass(pass(a, w, h, (i, j) => j * w + i), h, w, (i, j) => i * w + j); };

  const lum = (C, i) => .3 * C[0][i] + .59 * C[1][i] + .11 * C[2][i];
  const L = blur(Float32Array.from({ length: N }, (_, i) => lum(CH, i)), .7);

  /* ---------- 2. pen lines: dark and thin. Their middle line is what the hand drew ---------- */
  /* a fat marker line is only a line when nearly everything dark is a line; otherwise it may be a leg or a branch */
  let flat = 0; for (let y = 2; y < h - 2; y += 2) for (let x = 2; x < w - 2; x += 2) { const i = y * w + x; if (Math.abs(L[i] - L[i + 2]) < 1.6 && Math.abs(L[i] - L[i + 2 * w]) < 1.6) flat++; } const drawn = flat / (N / 4) > .5;   /* a drawing has flat areas, a photo does not */
  const faint = drawn ? 13 : 24, sure = drawn ? 30 : 46;
  let R = Math.max(3, Math.round(big * .0062)), shut, pen; const penOf = r => { shut = reach(reach(L, r, true), r, false); const m = new Uint8Array(N); let n = 0, dark = 0; for (let i = 0; i < N; i++) { if (L[i] < 110) dark++; if (shut[i] - L[i] > 46 && L[i] < 150) n++; m[i] = shut[i] - L[i] > faint && L[i] < shut[i] * .86 ? shut[i] - L[i] > sure ? 2 : 1 : 0; } return [m, dark ? n / dark : 1]; };
  { const wide = Math.round(big * .015), [m, share] = penOf(wide); if (share > .8) { R = wide; pen = m; } else pen = penOf(R)[0]; }
  /* specks are texture, not lines */
  const pieces = (M, fn) => { const seen = new Uint8Array(N), st = new Int32Array(N); for (let i = 0; i < N; i++) if (M[i] && !seen[i]) { let a = 0, b = 0; st[b++] = i; seen[i] = 1; while (a < b) { const p = st[a++], x = p % w, y = (p - x) / w; for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { const X = x + dx, Y = y + dy, q = Y * w + X; if (X >= 0 && Y >= 0 && X < w && Y < h && M[q] && !seen[q]) { seen[q] = 1; st[b++] = q; } } } fn(st.subarray(0, b)); } };
  const spots = []; let kept = 0;
  pieces(pen, P => { if (!P.some(p => pen[p] === 2)) { for (const p of P) pen[p] = 0; return; } for (const p of P) pen[p] = 1; let x0 = w, x1 = 0, y0 = h, y1 = 0; for (const p of P) { const x = p % w, y = (p - x) / w; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } const s = Math.max(x1 - x0, y1 - y0) + 1; if (s < big * .022) { if (P.length > 10 && P.length > .5 * (x1 - x0 + 1) * (y1 - y0 + 1)) spots.push([(x0 + x1) / 2, (y0 + y1) / 2, Math.sqrt(P.length / Math.PI), P[0]]); for (const p of P) pen[p] = 0; } else kept += P.length; });

  const thin = M => {
    const m = Uint8Array.from(M); for (let x = 0; x < w; x++) m[x] = m[(h - 1) * w + x] = 0; for (let y = 0; y < h; y++) m[y * w] = m[y * w + w - 1] = 0;
    let L0 = []; for (let i = 0; i < N; i++) if (m[i]) L0.push(i); let going = true;
    while (going) { going = false; for (let s = 0; s < 2; s++) { const del = [], next = []; for (const i of L0) { if (!m[i]) continue; const a = m[i - w], b = m[i - w + 1], c = m[i + 1], d = m[i + w + 1], e = m[i + w], f = m[i + w - 1], g = m[i - 1], k = m[i - w - 1], n = a + b + c + d + e + f + g + k; if (n > 1 && n < 7) { const t = (!a && b) + (!b && c) + (!c && d) + (!d && e) + (!e && f) + (!f && g) + (!g && k) + (!k && a); if (t === 1 && (s ? !(a && c && g) && !(a && e && g) : !(a && c && e) && !(c && e && g))) { del.push(i); continue; } } next.push(i); } for (const i of del) m[i] = 0; if (del.length) going = true; L0 = next; } }
    /* corners that are two pixels thick would look like crossings */
    for (let i = w + 1; i < N - w - 1; i++) if (m[i]) { const a = m[i - w], c = m[i + 1], e = m[i + w], g = m[i - 1]; if ((a && c && !m[i + w - 1]) || (c && e && !m[i - w - 1]) || (e && g && !m[i - w + 1]) || (g && a && !m[i + w + 1])) if (!(a && e) && !(c && g)) m[i] = 0; }
    return m;
  };

  /* ---------- 3. edges between colours ---------- */
  let C = CH; if (!drawn) { C = calm(C, Math.round(big * (.0075 - .0018 * D))); C = calm(C, 2); } else C = calm(C, 1);
  if (kept) { /* paint the pen lines over with the colour beside them, so that they do not count twice */ const Q = []; const hole = Uint8Array.from(pen); { const fat = reach(Float32Array.from(pen), 1, true); for (let i = 0; i < N; i++) hole[i] = fat[i] ? 1 : 0; } C = C.map(a => Float32Array.from(a)); for (let i = 0; i < N; i++) if (!hole[i]) { const x = i % w; if ((x && hole[i - 1]) || (x < w - 1 && hole[i + 1]) || (i >= w && hole[i - w]) || (i < N - w && hole[i + w])) Q.push(i); } for (let a = 0; a < Q.length; a++) { const i = Q[a], x = i % w; for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < N && hole[j]) { hole[j] = 0; for (const c of C) c[j] = c[i]; Q.push(j); } } }
  const S = C.map(a => blur(a, drawn ? 1 : 1.5 - .15 * D)), mag = new Float32Array(N), dir = new Uint8Array(N);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; let xx = 0, yy = 0, xy = 0; for (const a of S) { const gx = a[i + 1] - a[i - 1] + .5 * (a[i + 1 - w] - a[i - 1 - w] + a[i + 1 + w] - a[i - 1 + w]), gy = a[i + w] - a[i - w] + .5 * (a[i + w - 1] - a[i - w - 1] + a[i + w + 1] - a[i - w + 1]); xx += gx * gx; yy += gy * gy; xy += gx * gy; } const t = .5 * Math.atan2(2 * xy, xx - yy); mag[i] = Math.sqrt(Math.max(0, .5 * (xx + yy + Math.sqrt((xx - yy) ** 2 + 4 * xy * xy)))); dir[i] = (Math.round(t / (Math.PI / 4)) + 4) % 4; }
  const near = kept ? reach(Float32Array.from(pen), Math.max(2, Math.round(R * .55)), true) : null, edge = new Uint8Array(N), step = [1, w + 1, w, w - 1], hist = [];
  for (let i = w; i < N - w; i++) { if (mag[i] < 9 || (near && near[i])) continue; const o = step[dir[i]]; if (mag[i] >= mag[i - o] && mag[i] > mag[i + o]) { edge[i] = 1; hist.push(mag[i]); } }
  hist.sort((a, b) => a - b); const want = big * [5, 9, 15][D], hi = Math.max([44, 34, 24][D], hist[Math.max(0, hist.length - Math.round(want))] || 0), lo = hi * .4, line = new Uint8Array(N);
  { const Q = []; for (let i = 0; i < N; i++) if (edge[i] && mag[i] >= hi) { line[i] = 1; Q.push(i); } while (Q.length) { const i = Q.pop(); for (const o of [-1, 1, -w, w, -w - 1, -w + 1, w - 1, w + 1]) if (edge[i + o] && !line[i + o] && mag[i + o] >= lo) { line[i + o] = 1; Q.push(i + o); } } }

  /* ---------- 4. from pixels to strokes ---------- */
  const strokes = (M, spur) => {
    const m = thin(M), O = [-1, 1, -w, w, -w - 1, -w + 1, w - 1, w + 1], nb = i => O.filter(o => m[i + o]).map(o => i + o), used = new Set(), out = [];
    /* a slanting step next to a straight one is the same way round */
    const links = i => { const B = nb(i); return B.filter(j => { const o = j - i; if (o === 1 || o === -1 || o === w || o === -w) return true; const dx = ((o + w + 1) % w) - 1, dy = Math.round((o - dx) / w); return !(m[i + dx] || m[i + dy * w]); }); };
    const all = []; for (let i = w; i < N - w; i++) if (m[i]) all.push(i); const deg = new Map(all.map(i => [i, links(i).length])), k2 = (a, b) => a < b ? a * N + b : b * N + a;
    const walk = (a, b) => { const P = [a, b]; used.add(k2(a, b)); let p = a, c = b; while (deg.get(c) === 2) { const n = links(c).find(j => j !== p); if (n === undefined || used.has(k2(c, n))) break; used.add(k2(c, n)); P.push(n); p = c; c = n; } return P; };
    for (const i of all) if (deg.get(i) !== 2) for (const j of links(i)) if (!used.has(k2(i, j))) out.push(walk(i, j));
    for (const i of all) if (deg.get(i) === 2) for (const j of links(i)) if (!used.has(k2(i, j))) { out.push(walk(i, j)); }
    return out.filter(P => !(P.length < spur && (deg.get(P[0]) === 1) !== (deg.get(P[P.length - 1]) === 1))).map(P => P.map(i => [i % w, Math.floor(i / w)]));
  };
  const leng = P => { let s = 0; for (let i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return s; };
  /* join pieces end to end where the pencil would simply carry on */
  const weave = (A, gap) => {
    let L0 = A.map(P => ({ P })); const cell = gap + 1, tan = (P, end) => { const n = P.length, k = Math.min(9, n - 1), a = end ? P[n - 1] : P[0], b = end ? P[n - 1 - k] : P[k], d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; return [(a[0] - b[0]) / d, (a[1] - b[1]) / d]; };
    for (let turn = 0; turn < 6; turn++) {
      const G = new Map(), put = (p, v) => { const k = Math.floor(p[0] / cell) + ',' + Math.floor(p[1] / cell); (G.get(k) || G.set(k, []).get(k)).push(v); }; L0.forEach((s, i) => { put(s.P[0], [i, 0]); put(s.P[s.P.length - 1], [i, 1]); });
      const pairs = []; L0.forEach((s, i) => [0, 1].forEach(e => { const a = e ? s.P[s.P.length - 1] : s.P[0], ta = tan(s.P, e), X = Math.floor(a[0] / cell), Y = Math.floor(a[1] / cell); for (let y = Y - 1; y <= Y + 1; y++) for (let x = X - 1; x <= X + 1; x++) for (const [j, f] of G.get(x + ',' + y) || []) { if (j < i || (j === i && f <= e)) continue; const Pj = L0[j].P, b = f ? Pj[Pj.length - 1] : Pj[0], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d > gap || (j === i && s.P.length < 12)) continue; const tb = tan(Pj, f), dot = -(ta[0] * tb[0] + ta[1] * tb[1]); let ok = dot; if (d > 2.5) { const u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; ok = Math.min(dot, ta[0] * u[0] + ta[1] * u[1] + .25, -(tb[0] * u[0] + tb[1] * u[1]) + .25); } if (ok > (d < 2.5 ? .35 : .6)) pairs.push([ok - d / gap * .5, i, e, j, f]); } }));
      if (!pairs.length) break; pairs.sort((a, b) => b[0] - a[0]); const hit = new Set(), gone = new Set(), add = [];
      for (const [, i, e, j, f] of pairs) { if (hit.has(i) || hit.has(j)) continue; hit.add(i); hit.add(j); if (i === j) { L0[i].P.push(L0[i].P[0]); L0[i].shut = 1; continue; } const A1 = e ? L0[i].P : L0[i].P.slice().reverse(), B1 = f ? L0[j].P.slice().reverse() : L0[j].P; add.push({ P: [...A1, ...B1] }); gone.add(i); gone.add(j); }
      if (!add.length) break; L0 = [...L0.filter((s, i) => !gone.has(i) && !s.shut), ...add, ...L0.filter((s, i) => !gone.has(i) && s.shut)]; if (L0.some(s => s.shut)) { const c = L0.filter(s => s.shut); weave.closed.push(...c.map(s => s.P)); L0 = L0.filter(s => !s.shut); }
    }
    return L0.map(s => s.P);
  };
  const joined = (A, gap) => { weave.closed = []; const o = weave(A, gap); return [...o, ...weave.closed]; };
  /* take the pixel stairs out of a line, then keep only the points that matter */
  const ease = (P, s) => { const shut = Math.hypot(P[0][0] - P[P.length - 1][0], P[0][1] - P[P.length - 1][1]) < 1.6 && P.length > 8, n = P.length, r = Math.ceil(s * 2); if (n < 4) return P; return P.map((p, i) => { if (!shut && (i === 0 || i === n - 1)) return p; let x = 0, y = 0, t = 0; const q = shut ? r : Math.min(r, i, n - 1 - i); for (let k = -q; k <= q; k++) { const v = Math.exp(-k * k / 2 / s / s), a = P[shut ? (i + k + n - 1) % (n - 1) : i + k]; x += a[0] * v; y += a[1] * v; t += v; } return [x / t, y / t]; }); };
  const rdp = (P, e) => { const keep = new Uint8Array(P.length); keep[0] = keep[P.length - 1] = 1; const st = [[0, P.length - 1]]; while (st.length) { const [a, b] = st.pop(), [ax, ay] = P[a], dx = P[b][0] - ax, dy = P[b][1] - ay, l = Math.hypot(dx, dy); let m = 0, k = -1; for (let i = a + 1; i < b; i++) { const d = l < 1e-6 ? Math.hypot(P[i][0] - ax, P[i][1] - ay) : Math.abs((P[i][0] - ax) * dy - (P[i][1] - ay) * dx) / l; if (d > m) { m = d; k = i; } } if (m > e) { keep[k] = 1; st.push([a, k], [k, b]); } } return P.filter((_, i) => keep[i]); };

  const minL = big * [.045, .024, .014][D], back = Math.max(3, Math.round(big * .012));
  let LN = [
    ...joined(strokes(pen, R + 2), back).map(P => { let v = 0, n = 0; for (let i = 0; i < P.length; i += 3) { const q = P[i][1] * w + P[i][0]; v += shut[q] - L[q]; n++; } return { P, v: v / n * 1.6, pen: 1 }; }),
    ...joined(strokes(line, 5), back).map(P => { let v = 0; for (const p of P) v += mag[p[1] * w + p[0]]; return { P, v: Math.min(160, v / P.length) }; })
  ].map(s => ({ ...s, len: leng(s.P) })).filter(s => s.len > (s.pen ? minL * .6 : minL));
  LN.forEach(s => { /* what is in the middle of a picture matters more than what is at its edge */ const m = s.P[s.P.length >> 1], q = Math.hypot(m[0] / w - .5, m[1] / h - .5); s.score = s.len * (.35 + s.v / 110) * (drawn ? 1 : 1.45 - 1.1 * q); }); LN.sort((a, b) => b.score - a.score); LN = LN.slice(0, (drawn ? [90, 220, 420] : [60, 150, 340])[D]);

  /* ---------- 5. areas of colour ---------- */
  const lab = i => { const f = v => { v /= 255; v = v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; return v; }, a = f(C[0][i]), b = f(C[1][i]), c = f(C[2][i]), g = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + .1379, x = g((.4124 * a + .3576 * b + .1805 * c) / .9505), y = g(.2126 * a + .7152 * b + .0722 * c), z = g((.0193 * a + .1192 * b + .9505 * c) / 1.089); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
  const T = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const q = lab(i); T[i * 3] = q[0]; T[i * 3 + 1] = q[1]; T[i * 3 + 2] = q[2]; }
  const samp = []; for (let i = 0; i < N; i += Math.max(1, Math.floor(N / 9000))) samp.push(i); const K = [], dist = (i, c) => (T[i * 3] - c[0]) ** 2 + (T[i * 3 + 1] - c[1]) ** 2 + (T[i * 3 + 2] - c[2]) ** 2, best = samp.map(() => 1e9), kn = [10, 14, 20][D];
  { let at = samp[0]; for (let k = 0; k < kn; k++) { K.push([T[at * 3], T[at * 3 + 1], T[at * 3 + 2]]); let t = 0; samp.forEach((i, j) => { best[j] = Math.min(best[j], dist(i, K[k])); t += best[j]; }); if (t / samp.length < 6) break; /* no luck involved: walk to a fixed share of the total */ let q = t * ((k * .618 + .37) % 1); at = samp[samp.length - 1]; for (let j = 0; j < samp.length; j++) { q -= best[j]; if (q <= 0) { at = samp[j]; break; } } } }
  const which = i => { let b = 0, m = 1e9; for (let k = 0; k < K.length; k++) { const d = dist(i, K[k]); if (d < m) { m = d; b = k; } } return b; };
  for (let t = 0; t < 9; t++) { const A = K.map(() => [0, 0, 0, 0]); for (const i of samp) { const a = A[which(i)]; a[0] += T[i * 3]; a[1] += T[i * 3 + 1]; a[2] += T[i * 3 + 2]; a[3]++; } A.forEach((a, k) => { if (a[3]) K[k] = [a[0] / a[3], a[1] / a[3], a[2] / a[3]]; }); }
  for (let a = 0; a < K.length; a++) for (let b = K.length - 1; b > a; b--) if (Math.hypot(K[a][0] - K[b][0], K[a][1] - K[b][1], K[a][2] - K[b][2]) < 6) K.splice(b, 1);
  let A = new Uint8Array(N); for (let i = 0; i < N; i++) A[i] = which(i);
  for (let t = 0; t < 2; t++) { const B = Uint8Array.from(A), c = new Uint8Array(K.length); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; c.fill(0); let m = 0, b = A[i]; for (const o of [0, -1, 1, -w, w, -w - 1, -w + 1, w - 1, w + 1]) { const v = ++c[A[i + o]]; if (v > m) { m = v; b = A[i + o]; } } B[i] = b; } A = B; }
  /* number the areas, then give the small ones to the neighbour they touch most */
  const zone = new Int32Array(N).fill(-1); let Z = []; const Qz = new Int32Array(N);
  const number = () => { zone.fill(-1); Z = []; for (let i = 0; i < N; i++) if (zone[i] < 0) { const id = Z.length, k = A[i]; let a = 0, b = 0, rim = 0, sr = 0, sg = 0, sb = 0, x0 = w, y0 = h, x1 = 0, y1 = 0; Qz[b++] = i; zone[i] = id; while (a < b) { const p = Qz[a++], x = p % w, y = (p - x) / w; sr += C[0][p]; sg += C[1][p]; sb += C[2][p]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (!x || !y || x === w - 1 || y === h - 1) rim++; if (x && zone[p - 1] < 0 && A[p - 1] === k) { zone[p - 1] = id; Qz[b++] = p - 1; } if (x < w - 1 && zone[p + 1] < 0 && A[p + 1] === k) { zone[p + 1] = id; Qz[b++] = p + 1; } if (y && zone[p - w] < 0 && A[p - w] === k) { zone[p - w] = id; Qz[b++] = p - w; } if (y < h - 1 && zone[p + w] < 0 && A[p + w] === k) { zone[p + w] = id; Qz[b++] = p + w; } } Z.push({ id, k, n: b, rim, c: [sr / b, sg / b, sb / b], x0, y0, x1, y1, at: i, px: b < tiny ? Qz.slice(0, b) : null }); } };
  const tiny = N * [.0011, .0006, .00032][D];
  for (let t = 0; t < 4; t++) { number(); let ch = 0; for (const z of Z) if (z.px) { const c = new Map(); for (const p of z.px) { const x = p % w; for (const q of [x ? p - 1 : -1, x < w - 1 ? p + 1 : -1, p - w, p + w]) if (q >= 0 && q < N && zone[q] !== z.id) c.set(A[q], (c.get(A[q]) || 0) + 1); } let m = 0, b = z.k; c.forEach((v, k) => { if (v > m) { m = v; b = k; } }); if (b !== z.k) { for (const p of z.px) A[p] = b; ch++; } } if (!ch) break; }
  number();
  /* a plain background stays paper */
  const edgeN = 2 * (w + h) - 4, plain = Z.filter(z => z.rim > edgeN * .03), main = plain.slice().sort((a, b) => b.rim - a.rim)[0], bare = new Set();
  if (main) { const like = plain.filter(z => Math.hypot(z.c[0] - main.c[0], z.c[1] - main.c[1], z.c[2] - main.c[2]) < 26); if (like.reduce((s, z) => s + z.rim, 0) > edgeN * .72 && like.reduce((s, z) => s + z.n, 0) < N * .985) like.forEach(z => bare.add(z.id)); }

  /* ---------- where it goes on the page: the subject, or the whole picture ---------- */
  const W = w > h * 1.08 ? 500 : 400, H = W === 500 ? 400 : 500; let bx = [0, 0, w, h];
  if (bare.size) { bx = [w, h, 0, 0]; const grow = (a, b, c, d) => { bx[0] = Math.min(bx[0], a); bx[1] = Math.min(bx[1], b); bx[2] = Math.max(bx[2], c); bx[3] = Math.max(bx[3], d); }; for (const s of LN) for (const p of s.P) grow(p[0], p[1], p[0], p[1]); for (const z of Z) if (!bare.has(z.id)) grow(z.x0, z.y0, z.x1, z.y1); if (bx[2] - bx[0] < 8 || bx[3] - bx[1] < 8) bx = [0, 0, w, h]; }
  const pad = bare.size ? 26 : 12, k = Math.min((W - 2 * pad) / (bx[2] - bx[0]), (H - 2 * pad) / (bx[3] - bx[1])), ox = W / 2 - k * (bx[0] + bx[2]) / 2, oy = H / 2 - k * (bx[1] + bx[3]) / 2, to = p => [p[0] * k + ox, p[1] * k + oy];
  /* a smooth path through the points; sharp corners stay sharp */
  const rim = (a, b) => (Math.abs(a[0] - b[0]) < .2 && (Math.abs(a[0] - ox) < .6 || Math.abs(a[0] - ox - w * k) < .6)) || (Math.abs(a[1] - b[1]) < .2 && (Math.abs(a[1] - oy) < .6 || Math.abs(a[1] - oy - h * k) < .6));
  const path = (P, shut) => { const n = P.length; if (n < 2) return ''; let d = 'M' + r1(P[0][0]) + ' ' + r1(P[0][1]); const at = i => shut ? P[(i + n) % n] : P[clamp(i, 0, n - 1)], tg = i => { const a = at(i - 1), b = at(i), c = at(i + 1); if (rim(a, b) || rim(b, c)) return [0, 0]; const u = [b[0] - a[0], b[1] - a[1]], v = [c[0] - b[0], c[1] - b[1]], lu = Math.hypot(...u), lv = Math.hypot(...v); if (!lu || !lv || (u[0] * v[0] + u[1] * v[1]) / lu / lv < .35) return [0, 0]; const x = u[0] / lu + v[0] / lv, y = u[1] / lu + v[1] / lv, l = Math.hypot(x, y); return [x / l, y / l]; }; for (let i = 0; i < (shut ? n : n - 1); i++) { const a = at(i), b = at(i + 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 3, s = tg(i), t = tg(i + 1); if (rim(a, b)) { d += 'L' + r1(b[0]) + ' ' + r1(b[1]); continue; } d += 'C' + [a[0] + s[0] * l, a[1] + s[1] * l, b[0] - t[0] * l, b[1] - t[1] * l, b[0], b[1]].map(r1).join(' '); } return d + (shut ? 'Z' : ''); };
  const hex = c => '#' + c.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');

  /* each area, one pixel fatter so that no paper shows between two of them; the ones inside go on top */
  const fills = [], around = z => { const X = z.x0 - 2, Y = z.y0 - 2, bw = z.x1 - z.x0 + 5, bh = z.y1 - z.y0 + 5, m = new Uint8Array(bw * bh); for (let y = z.y0; y <= z.y1; y++) for (let x = z.x0; x <= z.x1; x++) if (zone[y * w + x] === z.id) { const q = (y - Y) * bw + x - X; m[q] = m[q - 1] = m[q + 1] = m[q - bw] = m[q + bw] = 1; }
    let s = 0; while (!m[s]) s++; const P = [], on = (x, y) => x >= 0 && y >= 0 && x < bw && y < bh && m[y * bw + x]; let x = s % bw, y = Math.floor(s / bw), d = 0; const sx = x, sy = y, V = [[1, 0], [0, 1], [-1, 0], [0, -1]]; let g = 0;
    do { P.push([x + X - .5, y + Y - .5]); /* walk along the cracks with the area on the right hand side */ const F = [[[0, -1], [0, 0]], [[0, 0], [-1, 0]], [[-1, 0], [-1, -1]], [[-1, -1], [0, -1]]]; for (const t of [3, 0, 1, 2]) { const e = (d + t) % 4, [l, r] = F[e]; if (on(x + r[0], y + r[1]) && !on(x + l[0], y + l[1])) { d = e; break; } } x += V[d][0]; y += V[d][1]; } while ((x !== sx || y !== sy) && ++g < 60000); P.push(P[0]); return P; };
  const area = P => { let a = 0; for (let i = 1; i < P.length; i++) a += P[i - 1][0] * P[i][1] - P[i][0] * P[i - 1][1]; return Math.abs(a / 2); };
  const shapes = Z.filter(z => !bare.has(z.id)).map(z => { const P = around(z); return { z, P, a: area(P) }; }).sort((a, b) => b.a - a.a);
  for (const s of shapes) { const P = rdp(ease(s.P, 1.6).map((p, i) => { /* the edge of the picture stays straight */ const o = s.P[i]; return o[0] < 1.2 || o[1] < 1.2 || o[0] > w - 1.8 || o[1] > h - 1.8 ? [clamp(o[0], 0, w), clamp(o[1], 0, h)] : p; }), .55).map(to); if (P.length > 3) fills.push({ d: path(P.slice(0, -1), true), c: hex(s.z.c), e: false, k: -1 }); }
  for (const s of spots.slice(0, 160)) { const [x, y] = to(s), r = Math.max(1, s[2] * k); fills.push({ d: `M${r1(x - r)} ${r1(y)}a${r1(r)} ${r1(r)} 0 1 0 ${r1(2 * r)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(-2 * r)} 0Z`, c: hex(CH.map(a => a[s[3]])), e: false, k: -1 }); }

  /* ---------- 6. the order, and the words ---------- */
  const near0 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  let J = LN.map(s => { let P = ease(s.P, s.pen ? 1.7 : 2.3); const shutL = near0(P[0], P[P.length - 1]) < 2.2 && P.length > 14; P = rdp(P, .6).map(to); const xs = P.map(p => p[0]), ys = P.map(p => p[1]), b = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; return { P, shut: shutL, l: leng(P), b, c: [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], size: Math.hypot(b[2] - b[0], b[3] - b[1]), score: s.score }; }).filter(s => s.P.length > 1 && s.l > 5);
  for (const s of spots.slice(0, [14, 40, 90][D])) { const c = to(s), r = Math.max(1.2, s[2] * k), P = Array.from({ length: 9 }, (_, i) => [c[0] + r * Math.cos(i * Math.PI / 4), c[1] + r * Math.sin(i * Math.PI / 4)]); J.push({ P, shut: true, spot: 1, l: 6.3 * r, b: [c[0] - r, c[1] - r, c[0] + r, c[1] + r], c, size: 2 * r, score: r }); }
  if (!J.length) return null;
  let fb = [1e9, 1e9, -1e9, -1e9]; for (const s of J) fb = [Math.min(fb[0], s.b[0]), Math.min(fb[1], s.b[1]), Math.max(fb[2], s.b[2]), Math.max(fb[3], s.b[3])];
  const fw = fb[2] - fb[0] || 1, fh = fb[3] - fb[1] || 1, place = c => { const x = (c[0] - fb[0]) / fw, y = (c[1] - fb[1]) / fh, v = y < .34 ? 'top' : y > .66 ? 'bottom' : '', q = x < .34 ? 'left' : x > .66 ? 'right' : ''; return v && q ? `at the ${v} ${q}` : v ? `at the ${v}` : q ? `on the ${q}` : 'in the middle'; };
  const share = v => v > .9 ? 'the whole' : v > .7 ? 'three quarters of the' : v > .58 ? 'two thirds of the' : v > .42 ? 'half the' : v > .29 ? 'a third of the' : v > .2 ? 'a quarter of the' : v > .12 ? 'a sixth of the' : 'a tenth of the';
  const say = s => {
    const [bw, bh] = [s.b[2] - s.b[0], s.b[3] - s.b[1]], a = s.P[0], b = s.P[s.P.length - 1], str = near0(a, b) / s.l, at = place(s.c), long = s.size > .55 * Math.hypot(fw, fh) ? 'long ' : s.size < .13 * Math.hypot(fw, fh) ? 'short ' : '';
    const much = bw / fw > bh / fh ? `It is about ${share(bw / fw)} width of the picture.` : `It is about ${share(bh / fh)} height of the picture.`;
    if (s.shut) { const round = 4 * Math.PI * area([...s.P, s.P[0]]) / s.l / s.l, asp = bw / (bh || 1); return [`${round > .72 ? asp > 1.35 ? 'A wide oval' : asp < .74 ? 'A tall oval' : 'A round shape' : 'A closed shape'} ${at}`, `${much} Go all the way round and finish where you began.`]; }
    if (str > .965) return [`${!long && bw <= 3.2 * bh && bh > 3.2 * bw ? 'An' : 'A'} ${long}${bw > 3.2 * bh ? 'flat ' : bh > 3.2 * bw ? 'upright ' : 'slanting '}line ${at}`, `${much} Look at where it ends before you start.`];
    if (str < .45) return [`A ${long}line that winds round ${at}`, `${much} Take it slowly and follow every turn.`];
    let turnL = 0; for (let i = 1; i < s.P.length - 1; i++) { const u = [s.P[i][0] - s.P[i - 1][0], s.P[i][1] - s.P[i - 1][1]], v = [s.P[i + 1][0] - s.P[i][0], s.P[i + 1][1] - s.P[i][1]]; turnL += Math.abs(Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1])); }
    return [turnL > 4.5 ? `A ${long}wavy line ${at}` : `A ${long}curve ${at}`, much];
  };
  const byWalk = (Lx, from) => { const out = []; let at = from; Lx = Lx.slice(); while (Lx.length) { let b = 0, m = 1e9, f = false; Lx.forEach((s, i) => { const d = near0(at, s.P[0]), e = s.shut ? 1e9 : near0(at, s.P[s.P.length - 1]); if (Math.min(d, e) < m) { m = Math.min(d, e); b = i; f = e < d; } }); const s = Lx.splice(b, 1)[0]; if (f) s.P.reverse(); out.push(s); at = s.P[s.P.length - 1]; } return out; };
  J.forEach(s => { /* a line starts at its upper or left end */ if (!s.shut) { const a = s.P[0], b = s.P[s.P.length - 1]; if (a[0] + a[1] * 1.6 > b[0] + b[1] * 1.6) s.P.reverse(); } });
  J.sort((a, b) => b.score - a.score); const solo = [9, 16, 26][D], packs = [4, 9, 16][D], own = J.filter(s => !s.spot).slice(0, solo), rest = J.filter(s => !own.includes(s));
  const wide = l => ({ d: path(l.shut ? l.P.slice(0, -1) : l.P, l.shut), l: l.l, w: l.spot ? .9 : l.size > 90 ? 1.05 : .85, dot: undefined }), steps = [];
  /* light guide lines first: the box it fits in, and its middle */
  const g = (a, b, c, d) => ({ d: `M${r1(a)} ${r1(b)}L${r1(c)} ${r1(d)}`, l: Math.hypot(c - a, d - b), w: 1 }), [x0, y0, x1, y1] = fb;
  steps.push({ say: 'A box to fit it in', hint: `Very lightly. It is ${fw > fh * 1.15 ? 'wider than it is tall' : fh > fw * 1.15 ? 'taller than it is wide' : 'about as wide as it is tall'}.`, guide: true, lines: [g(x0, y0, x1, y0), g(x1, y0, x1, y1), g(x1, y1, x0, y1), g(x0, y1, x0, y0)] });
  steps.push({ say: 'The middle, both ways', hint: 'These two lines tell you where everything goes. Rub them out at the end.', guide: true, lines: [g((x0 + x1) / 2, y0, (x0 + x1) / 2, y1), g(x0, (y0 + y1) / 2, x1, (y0 + y1) / 2)] });
  /* the big lines one at a time: the biggest first, then whichever big one is close by */
  { const pool = own.slice(); let at = null; while (pool.length) { let b = 0; if (at) { let m = -1; pool.forEach((s, i) => { const v = s.score / own[0].score + .32 / (1 + Math.min(near0(at, s.P[0]), near0(at, s.P[s.P.length - 1])) / 40); if (v > m) { m = v; b = i; } }); } const s = pool.splice(b, 1)[0]; const [a, c] = say(s); steps.push({ say: a, hint: c, guide: false, lines: [wide(s)] }); at = s.P[s.P.length - 1]; } }
  /* then the small ones, a corner at a time */
  if (rest.length) {
    const kn2 = Math.min(packs, Math.max(1, Math.ceil(rest.length / 3))), cen = [rest[0].c]; while (cen.length < kn2) { let b = null, m = -1; for (const s of rest) { const d = Math.min(...cen.map(c => near0(c, s.c))); if (d > m) { m = d; b = s; } } cen.push(b.c); }
    let own2; for (let t = 0; t < 8; t++) { own2 = cen.map(() => []); for (const s of rest) { let b = 0, m = 1e9; cen.forEach((c, i) => { const d = near0(c, s.c); if (d < m) { m = d; b = i; } }); own2[b].push(s); } own2.forEach((q, i) => { if (q.length) cen[i] = [q.reduce((a, s) => a + s.c[0], 0) / q.length, q.reduce((a, s) => a + s.c[1], 0) / q.length]; }); }
    own2.map((q, i) => ({ q, c: cen[i], t: q.reduce((a, s) => a + s.score, 0) })).filter(o => o.q.length).sort((a, b) => b.t - a.t).forEach(({ q, c }) => { const n = q.length, dots = q.every(s => s.spot); steps.push({ say: `${dots ? n > 1 ? 'Dots' : 'A dot' : n > 1 ? 'Smaller lines' : 'One more small line'} ${place(c)}`, hint: n > 1 ? `${n} of them. Compare each one with the lines you already have.` : 'Compare it with the lines you already have.', guide: false, lines: byWalk(q, [Math.min(...q.map(s => s.b[0])), Math.min(...q.map(s => s.b[1]))]).map(wide) }); });
  }
  /* the main colour, as one of 36 steps round the colour wheel, for the page to wear */
  const Hc = new Array(36).fill(0); for (const z of Z) if (!bare.has(z.id)) { const [L1, a, b] = lab(z.at), c = Math.hypot(a, b); if (c > 9 && L1 > 12) { const f = v => ((v /= 255) > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92), [r, gg, bl] = z.c.map(f), l = Math.cbrt(.4122 * r + .5363 * gg + .0815 * bl), m = Math.cbrt(.2119 * r + .6807 * gg + .1074 * bl), s = Math.cbrt(.0883 * r + .2817 * gg + .63 * bl); Hc[Math.floor(((Math.atan2(.026 * l + .7828 * m - .8087 * s, 1.978 * l - 2.4286 * m + .4506 * s) * 180 / Math.PI + 360) % 360) / 10) % 36] += z.n ** .8 * c; } }
  const top = Math.max(...Hc);
  return { W, H, steps, fills, grads: [], clips: [], tip: 'Your own picture, turned into lines. Start with the light guide lines, then the big shapes.', views: null, c: top ? Hc.indexOf(top).toString(36) : 'x' };
};
