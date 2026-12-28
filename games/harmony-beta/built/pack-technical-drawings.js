/* made by build.js; change the original file instead */
PACK("technical-drawings", () => {
const FLOWERS = [];
/* 5,000 technical drawings: 50 machine parts, each in 100 sizes.
   Every sheet is a proper working drawing: two projected views, section hatching, centre and hidden lines,
   dimensions taken from the same numbers that draw the part, notes, a data table and a title block.
   The lines are exact, so the drawing hands its own finished lines to the page (S.finish).
   Produced by Jack Orville Rose Jr */
{
const PI = Math.PI, TAU = PI * 2, rnd = v => Math.round(v * 10) / 10, seq = n => Array.from({ length: n }, (_, i) => i);
const num = v => String(Math.round(v * 10) / 10), D = v => 'Ø' + num(v);

/* ---------- single-line lettering on a 4 x 6 grid ---------- */
const G = {
  A: '06,02,20,42,46;04,44', B: '06,00,30,41,42,33,03;33,44,45,36,06', C: '41,30,10,01,05,16,36,45', D: '00,06,26,44,42,20,00', E: '40,00,06,46;03,33', F: '40,00,06;03,33', G: '41,30,10,01,05,16,36,45,43,23', H: '00,06;40,46;03,43', I: '10,30;20,26;16,36', J: '40,45,36,16,05', K: '00,06;40,03,46', L: '00,06,46', M: '06,00,23,40,46', N: '06,00,46,40', O: '10,30,41,45,36,16,05,01,10', P: '06,00,30,41,42,33,03', Q: '10,30,41,45,36,16,05,01,10;24,46', R: '06,00,30,41,42,33,03;23,46', S: '41,30,10,01,02,13,33,44,45,36,16,05', T: '00,40;20,26', U: '00,05,16,36,45,40', V: '00,26,40', W: '00,16,23,36,40', X: '00,46;40,06', Y: '00,23,40;23,26', Z: '00,40,06,46',
  0: '10,30,41,45,36,16,05,01,10;14,32', 1: '11,20,26;16,36', 2: '01,10,30,41,42,06,46', 3: '01,10,30,41,42,33,13;33,44,45,36,16,05', 4: '36,30,04,44', 5: '40,00,02,32,43,45,36,16,05', 6: '40,20,02,05,16,36,45,44,33,03', 7: '00,40,16', 8: '10,30,41,42,33,13,02,01,10;13,04,05,16,36,45,44,33', 9: '43,13,02,01,10,30,41,44,26,06',
  '.': '25,26', ',': '25,17', '-': '13,33', '+': '13,33;22,24', '/': '06,40', ':': '22,22.4;24,24.4', '(': '30,21,25,36', ')': '10,21,25,16', '=': '12,32;14,34', 'x': '12,34;32,14', 'Ø': '11,31,42,44,35,15,04,02,11;06,40', '±': '12,32;21,23;15,35', '°': '10,20,21,11,10', ' ': ''
};
const GLYPH = {}; for (const k in G) GLYPH[k] = G[k].split(';').filter(Boolean).map(s => s.split(',').map(p => [+p[0], +p.slice(1)]));
/* text in page units, centred on x (a: 0 left, .5 middle, 1 right); turned 90 degrees when up */
function words(t, x, y, h, a = .5, up = false) {
  t = String(t); const u = h / 6, adv = 5.4 * u, W = t.length * adv - 1.4 * u, out = [];
  [...t].forEach((ch, i) => { const g = GLYPH[ch] || GLYPH[ch.toUpperCase()]; if (!g) return; for (const l of g) out.push(l.map(([gx, gy]) => { const px = i * adv + gx * u - W * a, py = gy * u - h / 2; return up ? [x + py, y - px] : [x + px, y + py]; })); });
  return out;
}

/* ---------- a view in millimetres ---------- */
class View {
  constructor(title) { this.title = title; this.L = []; this.fills = []; this.hatch = []; this.dims = []; }
  line(P, c = 'o') { this.L.push({ P, c }); }
  seg(x1, y1, x2, y2, c) { this.line([[x1, y1], [x2, y2]], c); }
  arc(x, y, r, a0 = 0, a1 = TAU, c = 'o') { this.line(arcP(x, y, r, a0, a1), c); }
  rect(x1, y1, x2, y2, c) { this.line([[x1, y1], [x2, y1], [x2, y2], [x1, y2], [x1, y1]], c); }
  loop(P, c) { this.line([...P, P[0]], c); }
  axis(x1, y1, x2, y2) { this.seg(x1, y1, x2, y2, 'c'); }
  cross(x, y, r) { this.axis(x - r * 1.25, y, x + r * 1.25, y); this.axis(x, y - r * 1.25, x, y + r * 1.25); }
  hole(x, y, r, mark = true) { this.arc(x, y, r); if (mark) this.cross(x, y, r); }
  body(loops, colour) { this.fills.push({ loops, colour }); }
  cut(loops) { this.hatch.push(loops); }
  H(x1, x2, y, side, lv, text) { this.dims.push({ t: 'H', a: x1, b: x2, at: y, side, lv, text: text ?? num(Math.abs(x2 - x1)) }); }
  V(y1, y2, x, side, lv, text) { this.dims.push({ t: 'V', a: y1, b: y2, at: x, side, lv, text: text ?? num(Math.abs(y2 - y1)) }); }
  R(x, y, r, ang, text) { this.dims.push({ t: 'R', x, y, r, ang, text }); }
  box() { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const l of this.L) if (l.c !== 'c') for (const [x, y] of l.P) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c, d]; }
  /* the same view turned over its diagonal, for stacking it under the first view */
  swapped() {
    const v = new View(this.title), s = ([x, y]) => [y, x];
    v.L = this.L.map(l => ({ c: l.c, P: l.P.map(s) })); v.fills = this.fills.map(f => ({ colour: f.colour, loops: f.loops.map(l => l.map(s)) })); v.hatch = this.hatch.map(h => h.map(l => l.map(s)));
    v.dims = this.dims.map(d => d.t === 'R' ? { ...d, x: d.y, y: d.x, ang: PI / 2 - d.ang } : { ...d, t: d.t === 'H' ? 'V' : 'H', side: { top: 'left', bot: 'right', left: 'top', right: 'bot' }[d.side] });
    return v;
  }
}
function arcP(x, y, r, a0 = 0, a1 = TAU) { const n = Math.max(6, Math.ceil(Math.abs(a1 - a0) / TAU * 72)); return seq(n + 1).map(i => { const a = a0 + (a1 - a0) * i / n; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }); }
const circle = (x, y, r) => arcP(x, y, r).slice(0, -1);
const box = (x1, y1, x2, y2) => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
const polarP = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
function inPoly(P, x, y) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }

/* ---------- the sheet ---------- */
const SHADE = { 'MILD STEEL': '#d5dee9', 'STAINLESS 304': '#e3e7ea', 'ALUMINIUM 6061': '#dde6ee', 'BRASS CZ121': '#f0dfa4', 'BRONZE PB1': '#e4c496', 'CAST IRON': '#c3cbd4', 'EN8 STEEL': '#c9d6e6', 'NYLON 66': '#eef0e4', 'COPPER C101': '#efc0a4', 'SPRING STEEL': '#cdd5ea' };
const dash = (P, on, off) => { const out = []; let cur = [P[0]], drawing = true, k = 0, left = on[0]; for (let i = 1; i < P.length; i++) { let a = P[i - 1]; const b = P[i]; let l = Math.hypot(b[0] - a[0], b[1] - a[1]); while (l > left) { const t = left / l, m = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; if (drawing) { cur.push(m); out.push(cur); } l -= left; a = m; drawing = !drawing; k = drawing ? (k + 1) % on.length : k; left = drawing ? on[k] : off; cur = [m]; } left -= l; cur.push(b); } if (drawing && cur.length > 1) out.push(cur); return out; };
function hatching(loops, step, ang) {
  const c = Math.cos(ang), s = Math.sin(ang), R = loops.map(l => l.map(([x, y]) => [x * c + y * s, -x * s + y * c])), ys = R.flat().map(p => p[1]), out = [];
  for (let y = Math.min(...ys) + step / 2; y < Math.max(...ys); y += step) {
    const X = []; for (const l of R) for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const a = l[i], b = l[j]; if ((a[1] > y) !== (b[1] > y)) X.push(a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1])); }
    X.sort((p, q) => p - q); for (let i = 0; i + 1 < X.length; i += 2) if (X[i + 1] - X[i] > .8) out.push([[X[i] * c - y * s, X[i] * s + y * c], [X[i + 1] * c - y * s, X[i + 1] * s + y * c]]);
  }
  return out;
}

function sheet(part, no) {
  const steps = new Map(), fills = [];
  const put = (key, say, hint, P, w = 1) => { let st = steps.get(key); if (!st) steps.set(key, st = { say, hint, guide: false, lines: [] }); let l = 0; for (let i = 1; i < P.length; i++) l += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (l > .05) st.lines.push({ d: 'M' + P.map(p => rnd(p[0]) + ' ' + rnd(p[1])).join('L'), l, w, dot: false }); };
  const ring = loops => loops.map(l => 'M' + l.map(p => rnd(p[0]) + ' ' + rnd(p[1])).join('L') + 'Z').join('');
  const fill = (loops, c) => fills.push({ d: ring(loops), c, e: loops.length > 1, k: -1 });
  const text = (key, say, t, x, y, h, a, up, w = .32) => words(t, x, y, h, a, up).forEach(l => put(key, say, 'Small upright capitals, all the same height.', l, w));
  fill([box(6, 6, 394, 494)], '#fbfdff');

  /* frame, zone marks and title block */
  const F = (P, w) => put('frame', 'Sheet border and title block', 'Rule these with a straight edge.', P, w);
  F([...box(8, 8, 392, 492), [8, 8]], .75); F([...box(14, 14, 386, 486), [14, 14]], .3);
  for (let i = 1; i < 6; i++) { const x = 14 + i * 62; F([[x, 8], [x, 14]], .3); F([[x, 486], [x, 492]], .3); }
  for (let i = 1; i < 8; i++) { const y = 14 + i * 59; F([[8, y], [14, y]], .3); F([[386, y], [392, y]], .3); }
  const TY = 428; F([[14, TY], [386, TY]], .7); F([[200, TY], [200, 486]], .5); F([[200, 447], [386, 447]], .3); F([[200, 466], [386, 466]], .3); F([[293, 447], [293, 486]], .3);
  fill([box(200, TY, 386, 447)], '#dbe7f6');
  const tk = 'title', ts = 'Lettering in the title block';
  text(tk, ts, part.title.toUpperCase(), 293, 437.5, Math.min(7.5, 180 / (part.title.length * .9)), .5, false, .45);
  text(tk, ts, 'DRG NO ' + no, 204, 456.5, 5.4, 0); text(tk, ts, 'UNITS: MM', 297, 456.5, 5.4, 0); text(tk, ts, part.mat, 204, 476, 5.4, 0);
  /* third angle projection symbol */
  F([[303, 470], [320, 473], [320, 479], [303, 482], [303, 470]], .35); F(arcP(335, 476, 6), .35); F(arcP(335, 476, 3), .35); F([[299, 476], [345, 476]], .2);
  text(tk, ts, 'SHEET 1/1', 382, 476, 4.6, 1);

  /* notes and data table */
  const notes = ['NOTES', '1. BREAK SHARP EDGES ' + part.chamfer, '2. GENERAL TOL ±' + part.tol, '3. FINISH: ' + part.finish, '4. DO NOT SCALE DRAWING'];
  notes.forEach((t, i) => text('notes', 'Workshop notes', t, 20, 437 + i * 10.6, i ? 4.6 : 5.6, 0, false, i ? .3 : .45));
  const data = part.data.slice(0, 5), dx = 140;
  data.forEach(([k, v], i) => { const y = 433 + i * 10.4; put('data', 'Data table', 'Boxes first, then the figures.', [...box(dx - 6, y, 198, y + 10.4), [dx - 6, y]], .25); text('data', 'Data table', k, dx - 3, y + 5.2, 3.9, 0, false, .28); text('data', 'Data table', v, 195, y + 5.2, 4.2, 1, false, .34); });

  /* place the two views: side by side or one above the other, whichever comes out bigger */
  const [A, B0] = part.views, AREA = { x: 18, y: 18, w: 364, h: 404 }, M = 33, a = A.box(), b0 = B0.box();
  const size = q => [q[2] - q[0], q[3] - q[1]], [aw, ah] = size(a), [bw, bh] = size(b0);
  const ymin = Math.min(a[1], b0[1]), ymax = Math.max(a[3], b0[3]), side = Math.min((AREA.w - 4 * M) / (aw + bw), (AREA.h - 2 * M - 16) / (ymax - ymin));
  const B1 = B0.swapped(), b1 = B1.box(), xmin = Math.min(a[0], b1[0]), xmax = Math.max(a[2], b1[2]), stack = Math.min((AREA.w - 2 * M) / (xmax - xmin), (AREA.h - 4 * M - 24) / (ah + b1[3] - b1[1]));
  const across = A.beside || side >= stack, B = across ? B0 : B1, b = across ? b0 : b1, s = across ? side : stack;
  let off;
  if (across) { const free = (AREA.w - s * (aw + bw) - 4 * M) / 3, y = AREA.y + (AREA.h - 16) / 2 - s * (ymin + ymax) / 2, x1 = AREA.x + free + M, x2 = x1 + s * aw + 2 * M + free; off = [[x1 - s * a[0], y], [x2 - s * b[0], y]]; }
  else { const hb = b[3] - b[1], free = (AREA.h - s * (ah + hb) - 4 * M - 24) / 3, x = AREA.x + AREA.w / 2 - s * (xmin + xmax) / 2, y1 = AREA.y + free + M, y2 = y1 + s * ah + 2 * M + 12 + free; off = [[x, y1 - s * a[1]], [x, y2 - s * b[1]]]; }

  [A, B].forEach((v, i) => {
    const [ox, oy] = off[i], T = ([x, y]) => [ox + x * s, oy + y * s], q = v.box(), bx = [...T([q[0], q[1]]), ...T([q[2], q[3]])], nm = v.title, k = n => n + i;
    for (const f of v.fills) fill(f.loops.map(l => l.map(T)), f.colour || SHADE[part.mat]);
    for (const l of v.L) if (l.c === 'c') { const P = l.P.map(T), d = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]); if (P.length === 2) { const ux = (P[1][0] - P[0][0]) / d, uy = (P[1][1] - P[0][1]) / d; P[0] = [P[0][0] - ux * 4, P[0][1] - uy * 4]; P[1] = [P[1][0] + ux * 4, P[1][1] + uy * 4]; } dash(P, [11, 1.6], 2.4).forEach(g => put(k('c'), `${nm}: centre lines`, 'Thin chain lines: long, short, long. Draw them first.', g, .3)); }
    for (const l of v.L) if (l.c === 'o') put(k('o'), `${nm}: outline`, 'Firm, even lines for every edge you can see.', l.P.map(T), .8);
    for (const l of v.L) if (l.c === 't') put(k('t'), `${nm}: fine detail`, 'A lighter line.', l.P.map(T), .4);
    for (const l of v.L) if (l.c === 'h') dash(l.P.map(T), [4], 2.2).forEach(g => put(k('h'), `${nm}: hidden detail`, 'Short even dashes for edges behind the surface.', g, .4));
    v.hatch.forEach((h, j) => hatching(h.map(l => l.map(T)), 4.2, j % 2 ? -PI / 4 : PI / 4).forEach(g => put(k('x'), `${nm}: section hatching`, 'Thin lines at 45 degrees, evenly spaced.', g, .28)));
    /* dimensions */
    const dk = k('d'), ds = `${nm}: dimensions`, th = (P, w = .28) => put(dk, ds, 'Thin lines, slim arrowheads, figures just above the line.', P, w);
    const head = (p, ux, uy) => th([[p[0] + ux * 5 - uy * 1.3, p[1] + uy * 5 + ux * 1.3], p, [p[0] + ux * 5 + uy * 1.3, p[1] + uy * 5 - ux * 1.3], [p[0] + ux * 5 - uy * 1.3, p[1] + uy * 5 + ux * 1.3]], .3);
    for (const d of v.dims) {
      if (d.t === 'R') {
        const p = T([d.x + Math.cos(d.ang) * d.r, d.y + Math.sin(d.ang) * d.r]), c = Math.cos(d.ang), sn = Math.sin(d.ang), w = d.text.length * 5.4 * .9, right = c >= 0;
        const tx = c > 1e-6 ? (bx[2] - p[0]) / c : c < -1e-6 ? (bx[0] - p[0]) / c : 1e9, ty = sn > 1e-6 ? (bx[3] - p[1]) / sn : sn < -1e-6 ? (bx[1] - p[1]) / sn : 1e9, reach = Math.max(16, Math.min(115, Math.min(tx, ty) + 7));
        let ex = p[0] + c * reach, ey = p[1] + sn * reach; ey = Math.max(24, Math.min(418, ey)); ex = right ? Math.min(ex, 378 - w) : Math.max(ex, 22 + w);
        const end = ex + (right ? w + 2 : -w - 2); th([p, [ex, ey], [end, ey]]); const L = Math.hypot(ex - p[0], ey - p[1]) || 1; head(p, (ex - p[0]) / L, (ey - p[1]) / L);
        text(dk, ds, d.text, (ex + end) / 2, ey - 4.2, 5.4, .5);
        continue;
      }
      const hz = d.t === 'H', low = d.side === 'bot' || d.side === 'right', gap = 9 + 11.5 * d.lv;
      const line = hz ? (low ? bx[3] + gap : bx[1] - gap) : (low ? bx[2] + gap : bx[0] - gap);
      let p = T(hz ? [d.a, d.at] : [d.at, d.a]), r = T(hz ? [d.b, d.at] : [d.at, d.b]);
      if ((hz && p[0] > r[0]) || (!hz && p[1] > r[1])) [p, r] = [r, p];
      const e = hz ? [[p[0], line], [r[0], line]] : [[line, p[1]], [line, r[1]]];
      [p, r].forEach((f, n) => { const to = e[n], L = Math.hypot(to[0] - f[0], to[1] - f[1]) || 1, ux = (to[0] - f[0]) / L, uy = (to[1] - f[1]) / L; th([[f[0] + ux * 2, f[1] + uy * 2], [to[0] + ux * 3, to[1] + uy * 3]], .22); });
      const span = hz ? e[1][0] - e[0][0] : e[1][1] - e[0][1], inside = span > 13, u = hz ? [1, 0] : [0, 1];
      th(inside ? e : [[e[0][0] - u[0] * 9, e[0][1] - u[1] * 9], [e[1][0] + u[0] * 9, e[1][1] + u[1] * 9]]);
      head(e[0], u[0] * (inside ? 1 : -1), u[1] * (inside ? 1 : -1)); head(e[1], -u[0] * (inside ? 1 : -1), -u[1] * (inside ? 1 : -1));
      if (hz) text(dk, ds, d.text, (e[0][0] + e[1][0]) / 2, line - 4.2, 5.4, .5); else text(dk, ds, d.text, line - 4.2, (e[0][1] + e[1][1]) / 2, 5.4, .5, true);
    }
  });
  const la = across ? [(T0 => T0)(off[0][0] + s * (a[0] + a[2]) / 2), AREA.y + AREA.h - 4] : null;
  [A, B].forEach((v, i) => { const q = i ? b : a, cx = off[i][0] + s * (q[0] + q[2]) / 2, y = across ? la[1] : i ? AREA.y + AREA.h - 2 : off[1][1] + s * b[1] - M - 7; text('names', 'Name each view', v.title, cx, y, 6, .5, false, .45); put('names', 'Name each view', 'A ruled line under each name.', [[cx - v.title.length * 2.7, y + 5.5], [cx + v.title.length * 2.7, y + 5.5]], .3); });

  const order = ['frame', 'c0', 'o0', 't0', 'h0', 'c1', 'o1', 't1', 'h1', 'x0', 'x1', 'd0', 'd1', 'names', 'data', 'notes', 'title'];
  return { steps: order.map(k => steps.get(k)).filter(s => s && s.lines.length), fills, grads: [], clips: [], W: 400, H: 500 };
}

/* ---------- turned parts: a half profile [along the axis, radius] spun round ---------- */
/* o: poly (outer and bore in one closed outline, radius always 0 or more), pcd holes, keyway, extra(front, section) */
function turned(o) {
  const A = new View('FRONT VIEW'), B = new View('SECTION A-A'), P = o.poly, zs = P.map(p => p[0]), z0 = Math.min(...zs), z1 = Math.max(...zs), R = Math.max(...P.map(p => p[1])), ri = o.bore || 0;
  const top = P.map(([z, r]) => [z, -r]), bot = P.map(([z, r]) => [z, r]);
  const holes = [];
  if (o.holes) for (const y of [-o.holes.pcd / 2, o.holes.pcd / 2]) { const h = o.holes.d / 2, X = []; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j], r = Math.abs(y); if ((a[1] > r) !== (b[1] > r)) X.push(a[0] + (b[0] - a[0]) * (r - a[1]) / (b[1] - a[1])); } X.sort((p, q) => p - q); if (X.length > 1) holes.push(box(X[0], y - h, X[1], y + h)); }
  const solid = ri > 0;
  B.body([top, ...holes], null); B.body([bot], null); if (holes.length) { B.fills = []; const inH = holes.filter(h => h[0][1] > 0), upH = holes.filter(h => h[0][1] < 0); B.body([top, ...upH], null); B.body([bot, ...inH], null); }
  const hat = [solid ? [top, bot, ...holes] : [[...top.filter(p => p[1] < 0), ...bot.filter(p => p[1] > 0).reverse()], ...holes]];
  if (!o.noHatch) B.cut(hat[0]);
  if (solid) { B.loop(top); B.loop(bot); P.forEach(([z, r], i) => { const n = P[(i + 1) % P.length]; if (r === ri && n[1] !== ri) B.seg(z, -ri, z, ri, 'o'); }); }
  else { const half = P.filter(p => p[1] > 0); B.loop([...half.map(([z, r]) => [z, -r]), ...half.slice().reverse()]); }
  holes.forEach(h => { B.seg(h[0][0], h[0][1], h[1][0], h[1][1]); B.seg(h[3][0], h[3][1], h[2][0], h[2][1]); B.axis(h[0][0], (h[0][1] + h[3][1]) / 2, h[1][0], (h[0][1] + h[3][1]) / 2); });
  B.axis(z0, 0, z1, 0);
  /* front view: a circle for every edge, dashed when metal stands in front of it */
  const seen = new Set();
  if (!o.noRings) for (const [z, r] of P) { if (r <= 0 || seen.has(r) || (o.skip && o.skip(r))) continue; seen.add(r); let hid = false; for (let t = z0 + .05; t < Math.min(...P.filter(p => p[1] === r).map(p => p[0])) - .05 && !hid; t += (z1 - z0) / 60) hid = inPoly(P, t, r + .01) && inPoly(P, t, r - .01); A.arc(0, 0, r, 0, TAU, hid ? 'h' : 'o'); }
  if (!o.noRings) A.body([circle(0, 0, o.face || R), ...(ri ? [circle(0, 0, ri)] : [])], null);
  A.cross(0, 0, o.cr || R * .92);
  if (o.holes) { const { n, d, pcd } = o.holes; A.arc(0, 0, pcd / 2, 0, TAU, 't'); seq(n).forEach(i => { const [x, y] = polarP(pcd / 2, -PI / 2 + i * TAU / n); A.hole(x, y, d / 2); }); A.R(...polarP(pcd / 2, -PI / 2 + TAU / n), d / 2, -.6, `${n} HOLES ${D(d)}`); A.R(0, 0, pcd / 2, PI * .78, 'PCD ' + num(pcd)); }
  if (o.key) { const [w, t] = o.key, a = Math.asin(w / 2 / ri); A.fills.push({ colour: '#fbfdff', loops: [box(-w / 2, -ri - t, w / 2, -ri * Math.cos(a))] }); A.line([[-w / 2, -ri * Math.cos(a)], [-w / 2, -ri - t], [w / 2, -ri - t], [w / 2, -ri * Math.cos(a)]]); B.seg(z0, -ri - t, z1, -ri - t); A.R(w / 2, -ri - t, 0, -1.05, `KEY ${num(w)} x ${num(t)}`); }
  o.extra?.(A, B, { R, z0, z1, ri });
  A.R(0, 0, R, PI * .22, D(2 * R)); if (ri) B.V(-ri, ri, z0, 'left', 0, D(2 * ri));
  B.V(-R, R, z1, 'right', 0, D(2 * R)); B.H(z0, z1, R, 'bot', 0);
  return [A, B];
}

/* ---------- flat parts: an outline with holes, and a given thickness ---------- */
function plate(o) {
  const A = new View(o.name || 'FRONT VIEW'), B = new View('SECTION A-A'), out = o.outline, T = o.t, hs = o.holes || [], inner = [...hs.map(h => circle(h[0], h[1], h[2])), ...(o.cuts || [])];
  A.body([out, ...inner], null); A.loop(out); (o.cuts || []).forEach(c => A.loop(c)); hs.forEach(h => A.hole(h[0], h[1], h[2]));
  const xs = out.map(p => p[0]), ys = out.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), cx = o.cut ?? 0;
  const crossings = loop => { const X = []; for (let i = 0, j = loop.length - 1; i < loop.length; j = i++) { const a = loop[i], b = loop[j]; if ((a[0] > cx + .013) !== (b[0] > cx + .013)) X.push(a[1] + (b[1] - a[1]) * (cx + .013 - a[0]) / (b[0] - a[0])); } return X; };
  const Y = [out, ...inner].flatMap(crossings).sort((p, q) => p - q);
  for (let i = 0; i + 1 < Y.length; i += 2) if (Y[i + 1] - Y[i] > .2) { const r = box(-T / 2, Y[i], T / 2, Y[i + 1]); B.body([r], null); B.cut([r]); B.loop(r); }
  B.seg(-T / 2, y0, T / 2, y0); B.seg(-T / 2, y1, T / 2, y1); B.seg(-T / 2, y0, -T / 2, y1, 't'); B.seg(T / 2, y0, T / 2, y1, 't');
  hs.forEach(h => { if (Math.abs(h[0] - cx) >= h[2]) { B.seg(-T / 2, h[1] - h[2], T / 2, h[1] - h[2], 'h'); B.seg(-T / 2, h[1] + h[2], T / 2, h[1] + h[2], 'h'); } B.axis(-T / 2, h[1], T / 2, h[1]); });
  /* the cutting plane */
  const e = (y1 - y0) * .07; A.axis(cx, y0 - e, cx, y1 + e); for (const [y, t] of [[y0 - e, 'A'], [y1 + e, 'A']]) { A.seg(cx, y, cx + e, y); A.line([[cx + e * .55, y - e * .3], [cx + e, y], [cx + e * .55, y + e * .3]]); words(t, cx + e * 1.6, y, e * .75).forEach(l => A.line(l, 't')); }
  A.H(x0, x1, y1, 'bot', 0); A.V(y0, y1, x0, 'left', 0); B.H(-T / 2, T / 2, y1, 'bot', 0);
  const done = new Set(); hs.forEach(h => { if (done.has(h[2]) || done.size > 2) return; const same = hs.filter(q => q[2] === h[2]).length; A.R(h[0], h[1], h[2], done.size === 1 ? -2.5 : -.65 - done.size * .5, `${same > 1 ? same + ' x ' : ''}${D(2 * h[2])}`); done.add(h[2]); });
  o.extra?.(A, B, { x0, x1, y0, y1, T });
  A.beside = true;
  return [A, B];
}
/* outline shared by two round ends joined by straight sides */
function tangent(x1, y1, r1, x2, y2, r2) { const a = Math.atan2(y2 - y1, x2 - x1), d = Math.hypot(x2 - x1, y2 - y1), t = Math.acos((r1 - r2) / d); return [...arcP(x1, y1, r1, a + t, a + TAU - t), ...arcP(x2, y2, r2, a - t, a + t)]; }
function gear(z, m, a0 = 0) { const rp = z * m / 2, ra = rp + m, rf = rp - 1.25 * m, P = []; for (let i = 0; i < z; i++) { const c = a0 + i * TAU / z, p = TAU / z; for (const [f, r] of [[-.37, rf], [-.27, rp - .4 * m], [-.21, rp + .3 * m], [-.13, ra], [.13, ra], [.21, rp + .3 * m], [.27, rp - .4 * m], [.37, rf]]) P.push(polarP(r, c + f * p)); } return P; }
const hex = (s, a0 = 0) => seq(6).map(i => polarP(s / Math.sqrt(3), a0 + i * PI / 3));
function threadSide(v, x0, x1, r, p) { for (const s of [-1, 1]) v.seg(x0, s * r * .84, x1, s * r * .84, 't'); for (let x = x0; x <= x1 - p / 2; x += p) v.seg(x + p / 2, -r, x, r, 't'); v.seg(x0, -r, x0, r); }

/* ---------- the 50 parts. a runs 0 to 9 along the sizes, b runs 0 to 9 along the variations ---------- */
const PARTS = [];
const part = (title, mat, make) => PARTS.push({ title, mat, make });
const P = 'Power transmission', Bg = 'Bearings and bushes', Fl = 'Flanges and pipework', Fa = 'Fasteners and springs', En = 'Engine and rotating parts', Br = 'Brackets and plates', Lk = 'Levers, cams and linkages';
let GROUP = P; const group = g => GROUP = g;

group(P);
part('Spur gear', 'EN8 STEEL', (a, b) => {
  const z = 16 + a * 3, m = 2 + b * .25, rp = z * m / 2, ra = rp + m, rf = rp - 1.25 * m, t = 8 * m, ri = rnd(rp * .28), hub = rnd(rp * .52), ext = rnd(t * .5);
  return { spec: `${z} teeth, module ${num(m)}`, data: [['TEETH', String(z)], ['MODULE', num(m)], ['PCD', num(2 * rp)], ['PRESS ANGLE', '20°'], ['FACE WIDTH', num(t)]], views: turned({
    poly: [[0, ri], [0, ra], [t, ra], [t, hub], [t + ext, hub], [t + ext, ri]], bore: ri, key: [rnd(ri * .5), rnd(ri * .22)], noRings: true, cr: ra,
    extra: (A, B) => { A.loop(gear(z, m, -PI / 2)); A.body([gear(z, m, -PI / 2), circle(0, 0, ri)], null); A.arc(0, 0, rp, 0, TAU, 'c'); A.arc(0, 0, hub, 0, TAU, 'h'); A.arc(0, 0, ri); for (const s of [-1, 1]) { B.seg(0, s * rf, t, s * rf); B.seg(-2, s * rp, t + 2, s * rp, 'c'); } B.H(0, t, ra, 'bot', 1); B.V(-hub, hub, t + ext, 'right', 1, D(2 * hub)); }
  }) };
});
part('Internal ring gear', 'EN8 STEEL', (a, b) => {
  const z = 30 + a * 3, m = 2 + b * .2, rp = z * m / 2, rin = rp - m, rfoot = rp + 1.25 * m, ro = rnd(rfoot + 4 * m), t = 7 * m;
  return { spec: `${z} teeth, module ${num(m)}`, data: [['TEETH', String(z)], ['MODULE', num(m)], ['PCD', num(2 * rp)], ['OUTSIDE', D(2 * ro)], ['FACE WIDTH', num(t)]], views: turned({
    poly: [[0, rin], [0, ro], [t, ro], [t, rin]], bore: rin, noRings: true, holes: { n: 6 + (b % 3) * 2, d: rnd(2 * m), pcd: rnd(ro + rfoot) },
    extra: (A, B) => { const T = []; for (let i = 0; i < z; i++) { const c = i * TAU / z, p = TAU / z; for (const [f, r] of [[-.35, rfoot], [-.14, rin], [.14, rin], [.35, rfoot]]) T.push(polarP(r, c + f * p)); } A.loop(T); A.arc(0, 0, ro); A.body([circle(0, 0, ro), T], null); A.arc(0, 0, rp, 0, TAU, 'c'); for (const s of [-1, 1]) B.seg(0, s * rfoot, t, s * rfoot, 't'); }
  }) };
});
part('Chain sprocket', 'MILD STEEL', (a, b) => {
  const z = 12 + a * 2, p = [9.525, 12.7, 15.875, 19.05, 25.4][b % 5] * (b > 4 ? 1.4 : 1), rp = p / (2 * Math.sin(PI / z)), rr = p * .31, t = rnd(p * .55), ri = rnd(rp * .22), hub = rnd(rp * .5), T = [];
  for (let i = 0; i < z; i++) { const c = -PI / 2 + i * TAU / z, [sx, sy] = polarP(rp, c); for (const q of arcP(sx, sy, rr, c + PI + 1.35, c + PI - 1.35)) T.push(q); T.push(polarP(rp + p * .3, c + TAU / z * .42), polarP(rp + p * .3, c + TAU / z * .58)); }
  return { spec: `${z} teeth, pitch ${num(p)}`, data: [['TEETH', String(z)], ['PITCH', num(p)], ['PCD', num(2 * rp)], ['ROLLER', D(2 * rr)], ['WIDTH', num(t)]], views: turned({
    poly: [[0, ri], [0, rp + p * .3], [t, rp + p * .3], [t, hub], [t * 2.6, hub], [t * 2.6, ri]], bore: ri, key: [rnd(ri * .5), rnd(ri * .22)], noRings: true,
    extra: (A, B) => { A.loop(T); A.body([T, circle(0, 0, ri)], null); A.arc(0, 0, ri); A.arc(0, 0, hub, 0, TAU, 'h'); A.arc(0, 0, rp, 0, TAU, 'c'); B.H(0, t, rp + p * .3, 'bot', 1); }
  }) };
});
part('Ratchet wheel', 'EN8 STEEL', (a, b) => {
  const z = 10 + a * 2, ro = 40 + b * 7, rf = ro * .82, ri = rnd(ro * .18), t = rnd(8 + b + a * .3), T = [];
  for (let i = 0; i < z; i++) T.push(polarP(rf, i * TAU / z), polarP(ro, i * TAU / z), polarP(rf, (i + .96) * TAU / z));
  return { spec: `${z} teeth, ${D(2 * ro)}`, data: [['TEETH', String(z)], ['OUTSIDE', D(2 * ro)], ['ROOT', D(2 * rf)], ['BORE', D(2 * ri)], ['THICK', num(t)]], views: turned({
    poly: [[0, ri], [0, ro], [t, ro], [t, ri]], bore: ri, noRings: true, key: [rnd(ri * .5), rnd(ri * .25)],
    extra: A => { A.loop(T); A.body([T, circle(0, 0, ri)], null); A.arc(0, 0, ri); A.arc(0, 0, rf, 0, TAU, 'c'); }
  }) };
});
part('V-belt pulley', 'CAST IRON', (a, b) => {
  const ro = 45 + a * 9, g = 1 + (b % 3), top = 11 + (b % 4) * 2, dp = top * .85, pitch = top * 1.35, w = rnd(g * pitch + 6 + b), ri = rnd(ro * .2), hub = rnd(ro * .42), web = w * .32, rim = ro - dp - 6, poly = [[0, ri], [0, ro]];
  for (let i = 0; i < g; i++) { const c = w / 2 + (i - (g - 1) / 2) * pitch; poly.push([c - top / 2, ro], [c - top * .18, ro - dp], [c + top * .18, ro - dp], [c + top / 2, ro]); }
  poly.push([w, ro], [w, rim], [(w + web) / 2, rim], [(w + web) / 2, hub], [w + 6, hub], [w + 6, ri]);
  return { spec: `${D(2 * ro)}, ${g} groove${g > 1 ? 's' : ''}`, data: [['OUTSIDE', D(2 * ro)], ['GROOVES', String(g)], ['GROOVE TOP', num(top)], ['ANGLE', '38°'], ['WIDTH', num(w)]], views: turned({ poly, bore: ri, key: [rnd(ri * .45), rnd(ri * .2)], skip: r => r > ro - 1 && r < ro, extra: (A, B) => { const n = 4 + (a % 3); seq(n).forEach(i => { const [x, y] = polarP((rim + hub) / 2, i * TAU / n + .4); A.hole(x, y, Math.min((rim - hub) * .36, (rim + hub) / n * 1.1), false); }); } }) };
});
part('Step pulley', 'ALUMINIUM 6061', (a, b) => {
  const r = 26 + a * 4, d = 8 + b * 1.6, w = 16 + b + a * .5, ri = rnd(r * .38), n = 3 + (b % 2), poly = [[0, ri], [0, r + d * (n - 1)]];
  for (let i = 0; i < n; i++) { const q = r + d * (n - 1 - i); poly.push([w * i, q], [w * (i + 1), q]); }
  poly.push([w * n, ri]);
  return { spec: `${n} steps, ${D(2 * (r + d * (n - 1)))} to ${D(2 * r)}`, data: [['STEPS', String(n)], ['LARGEST', D(2 * (r + d * (n - 1)))], ['SMALLEST', D(2 * r)], ['STEP WIDTH', num(w)], ['BORE', D(2 * ri)]], views: turned({ poly: poly.filter((q, i) => !i || q[0] !== poly[i - 1][0] || q[1] !== poly[i - 1][1]), bore: ri, key: [rnd(ri * .45), rnd(ri * .2)], extra: (A, B) => { seq(n).forEach(i => B.H(w * i, w * (i + 1), r + d * (n - 1), 'top', 0)); } }) };
});
const spoked = (A, rin, hub, n, wd, a0) => { const loops = []; for (let i = 0; i < n; i++) { const c = a0 + i * TAU / n, dO = Math.asin(wd / 2 / rin), dI = Math.asin(Math.min(.9, wd / 2 / hub)), s = c + TAU / n; const W = [...arcP(0, 0, rin, c + dO, s - dO), ...arcP(0, 0, hub, s - dI, c + dI)]; A.loop(W); loops.push(W); } return loops; };
const wheel = (title, mat, size, rimT, label) => part(title, mat, (a, b) => {
  const ro = size[0] + a * size[1], n = 3 + (b % 6), rin = ro - rimT(ro, b), ri = rnd(ro * .09 + b * .3), hub = rnd(ro * .24), w = rnd(ro * (.18 + b * .012)), th = w * .3;
  return { spec: `${D(2 * ro)}, ${n} spokes`, data: [['OUTSIDE', D(2 * ro)], ['SPOKES', String(n)], ['RIM WIDTH', num(w)], ['HUB', D(2 * hub)], ['BORE', D(2 * ri)]], views: turned({
    poly: [[0, ri], [0, hub], [(w - th) / 2, hub], [(w - th) / 2, rin], [0, rin], [0, ro], [w, ro], [w, rin], [(w + th) / 2, rin], [(w + th) / 2, hub], [w * 1.25, hub], [w * 1.25, ri]], bore: ri, key: [rnd(ri * .5), rnd(ri * .24)], noRings: true,
    extra: A => { A.arc(0, 0, ro); A.arc(0, 0, rin); A.arc(0, 0, hub); A.arc(0, 0, ri); const L = spoked(A, rin * .965, hub * 1.1, n, ro * (label ? .11 : .15), -PI / 2 + PI / n); A.body([circle(0, 0, ro), circle(0, 0, ri), ...L], null); }
  }) };
});
wheel('Flywheel', 'CAST IRON', [90, 14], ro => ro * .17, 0);
wheel('Handwheel', 'ALUMINIUM 6061', [55, 8], ro => ro * .11, 1);
wheel('Flat belt pulley', 'CAST IRON', [70, 11], (ro, b) => ro * (.08 + b * .004), 0);

part('Stepped shaft', 'EN8 STEEL', (a, b) => {
  const r = 12 + a * 1.8, L = [28 + b * 3, 46 + a * 4, 34 + b * 2, 26 + a * 2], R = [r, r * 1.35, r * (1.6 + b * .02), r * 1.2], x = [0]; L.forEach(l => x.push(x[x.length - 1] + l));
  const A = new View('SIDE ELEVATION'), B = new View('END VIEW'), top = []; L.forEach((l, i) => top.push([x[i], -R[i]], [x[i + 1], -R[i]])); const poly = [[0, 0], ...top, [x[4], 0]], outline = [...top, ...top.slice().reverse().map(([u, v]) => [u, -v])];
  A.loop(outline); A.body([outline], null); x.slice(1, 4).forEach((u, i) => A.seg(u, -Math.min(R[i], R[i + 1]), u, Math.min(R[i], R[i + 1]))); A.axis(0, 0, x[4], 0);
  const kw = r * .5, k0 = x[1] + L[1] * .14, k1 = x[2] - L[1] * .14; const slot = [...arcP(k0 + kw / 2, 0, kw / 2, PI / 2, PI * 1.5), ...arcP(k1 - kw / 2, 0, kw / 2, -PI / 2, PI / 2)]; A.loop(slot); A.body([slot], '#fbfdff'); threadSide(A, x[4] - L[3] * .7, x[4], R[3], 2.5 + b * .2);
  L.forEach((l, i) => A.H(x[i], x[i + 1], R[2], 'bot', 0)); A.H(0, x[4], R[2], 'bot', 1); A.V(-R[0], R[0], 0, 'left', 0, D(2 * R[0])); A.V(-R[3], R[3], x[4], 'right', 0, `M${num(2 * R[3])}`); A.R(x[2] + L[2] / 2, -R[2], 0, -1.1, D(2 * R[2])); A.R(x[1] + L[1] * .7, -R[1], 0, -2, D(2 * R[1])); A.R(k1, -kw / 2, 0, -.7, `KEYWAY ${num(kw)} x ${num(k1 - k0)}`);
  [...new Set(R)].forEach(q => B.arc(0, 0, q)); B.body([circle(0, 0, R[2])], null); B.cross(0, 0, R[2]); B.rect(-R[1] - .01, -kw / 2, -R[1] + kw * .5, kw / 2, 'h'); A.beside = true;
  return { spec: `${D(2 * R[2])} x ${num(x[4])} long`, data: [['LENGTH', num(x[4])], ['MAIN DIA', D(2 * R[2])], ['THREAD', 'M' + num(2 * R[3])], ['KEY WIDTH', num(kw)], ['RUNOUT', '0.03']], views: [A, B] };
});

part('Timing belt pulley', 'ALUMINIUM 6061', (a, b) => {
  const z = 14 + a * 3, p = [3, 5, 8, 10, 14][b % 5], rp = z * p / TAU, ro = rp - p * .08, root = ro - p * .28, w = rnd(12 + p * 1.2 + b * 2), fl = ro + p * .3, ri = rnd(ro * .24), hub = rnd(ro * .6), T = [];
  for (let i = 0; i < z; i++) { const c = i * TAU / z, s = TAU / z; T.push(polarP(root, c), polarP(root, c + s * .28), polarP(ro, c + s * .42), polarP(ro, c + s * .86)); }
  return { spec: `${z} teeth, ${p} pitch`, data: [['TEETH', String(z)], ['PITCH', num(p)], ['PCD', num(2 * rp)], ['FLANGE', D(2 * fl)], ['BELT WIDTH', num(w - 2)]], views: turned({
    poly: [[0, ri], [0, fl], [2, fl], [2, ro], [w + 2, ro], [w + 2, fl], [w + 4, fl], [w + 4, hub], [w + 16, hub], [w + 16, ri]], bore: ri, key: [rnd(ri * .5), rnd(ri * .24)], noRings: true,
    extra: (A, B) => { A.arc(0, 0, fl); A.loop(T); A.body([circle(0, 0, fl), circle(0, 0, ri)], null); A.arc(0, 0, ri); A.arc(0, 0, rp, 0, TAU, 'c'); A.arc(0, 0, hub, 0, TAU, 'h'); for (const s of [-1, 1]) B.seg(2, s * root, w + 2, s * root, 't'); B.H(2, w + 2, fl, 'top', 0); }
  }) };
});
part('Bevel gear', 'EN8 STEEL', (a, b) => {
  const z = 18 + a * 3, m = 2.5 + b * .25, rp = z * m / 2, face = rnd(rp * .3), ri = rnd(rp * .24), hub = rnd(rp * .5), back = rnd(rp * .14 + b);
  const tipIn = rp - face * .7 + m * .7, tipOut = rp + m * .7, poly = [[0, ri], [0, tipIn], [face * .7, tipOut], [face * .7 + m * 1.6, rp - m * 1.1], [face * .7 + m * 1.6, hub], [face * .7 + m * 1.6 + back, hub], [face * .7 + m * 1.6 + back, ri]];
  return { spec: `${z} teeth, module ${num(m)}`, data: [['TEETH', String(z)], ['MODULE', num(m)], ['PCD', num(2 * rp)], ['PITCH ANGLE', '45°'], ['FACE', num(face)]], views: turned({ poly, bore: ri, key: [rnd(ri * .5), rnd(ri * .24)], noRings: true,
    extra: (A, B) => { for (const r of [tipOut, tipIn]) A.arc(0, 0, r); A.arc(0, 0, hub, 0, TAU, 'h'); A.arc(0, 0, ri); A.arc(0, 0, rp, 0, TAU, 'c'); A.body([circle(0, 0, tipOut), circle(0, 0, ri)], null); seq(z).forEach(i => { const c = i * TAU / z, s = TAU / z; for (const [i0, o0] of [[.18, .2], [.82, .8]]) A.line([polarP(tipIn, c + s * (.5 + (i0 - .5) * .7)), polarP(tipOut, c + s * o0)], 't'); A.line([polarP(tipOut, c + s * .2), polarP(tipOut + .01, c + s * .8)], 't'); }); for (const s of [-1, 1]) B.seg(-face * .25, s * (rp - face * .95), face * .95, s * (rp + face * .25), 'c'); B.H(0, face * .7, tipOut, 'top', 0); }
  }) };
});

group(Bg);
const race = (title, roller) => part(title, 'EN8 STEEL', (a, b) => {
  const ri = 10 + a * 4, sec = 9 + b * 2.2, ro = ri + sec * 1.9, w = rnd(sec * (roller ? 1.25 : 1.05) + b * .4), rm = (ri + ro) / 2, rb = sec * .42, n = Math.max(6, Math.floor(PI * rm / rb / 1.12));
  const A = new View('FRONT VIEW'), B = new View('SECTION A-A'), t1 = ri + sec * .6, t2 = ro - sec * .6;
  for (const s of [-1, 1]) {
    const inner = box(0, s * ri, w, s * t1), outer = box(0, s * t2, w, s * ro), el = roller ? box(w * .18, s * (rm - rb), w * .82, s * (rm + rb)) : circle(w / 2, s * rm, rb);
    for (const q of [inner, outer]) { B.body([q, el], null); B.cut([q, el]); B.loop(q); }
    B.loop(el); B.body([el], '#f2f5f9'); B.cross(w / 2, s * rm, rb * .9);
  }
  B.seg(0, -ri, 0, ri); B.seg(w, -ri, w, ri); B.axis(0, 0, w, 0);
  for (const q of [ri, t1, t2, ro]) A.arc(0, 0, q); A.body([circle(0, 0, ro), circle(0, 0, t2)], null); A.body([circle(0, 0, t1), circle(0, 0, ri)], null); A.arc(0, 0, rm, 0, TAU, 'c'); A.cross(0, 0, ro);
  seq(n).forEach(i => { const [x, y] = polarP(rm, i * TAU / n); A.arc(x, y, rb); });
  A.R(0, 0, ro, PI * .22, D(2 * ro)); A.R(0, 0, ri, PI * .8, D(2 * ri)); B.H(0, w, ro, 'bot', 0); B.V(-ro, ro, w, 'right', 0, D(2 * ro)); B.V(-ri, ri, 0, 'left', 0, D(2 * ri));
  return { spec: `${num(2 * ri)} x ${num(2 * ro)} x ${num(w)}`, data: [['BORE', D(2 * ri)], ['OUTSIDE', D(2 * ro)], ['WIDTH', num(w)], [roller ? 'ROLLERS' : 'BALLS', String(n)], [roller ? 'ROLLER' : 'BALL', D(2 * rb)]], views: [A, B] };
});
race('Deep groove ball bearing', false); race('Cylindrical roller bearing', true);
part('Plain bush', 'BRONZE PB1', (a, b) => {
  const ri = 8 + a * 3.5, ro = rnd(ri + 4 + b * .8), l = rnd(ri * (1.6 + b * .18)), c = rnd((ro - ri) * .25);
  return { spec: `${num(2 * ri)} x ${num(2 * ro)} x ${num(l)}`, data: [['BORE', D(2 * ri)], ['OUTSIDE', D(2 * ro)], ['LENGTH', num(l)], ['CHAMFER', `${num(c)} x 45°`], ['FIT', 'H7']], views: turned({ poly: [[0, ri + c], [0, ro - c], [c, ro], [l - c, ro], [l, ro - c], [l, ri + c], [l - c, ri], [c, ri]], bore: ri, extra: (A, B) => { B.seg(l / 2 - 2, -ro, l / 2 - 2, -ri, 'h'); B.seg(l / 2 + 2, -ro, l / 2 + 2, -ri, 'h'); A.seg(-2, -ro, -2, -ri, 'h'); A.seg(2, -ro, 2, -ri, 'h'); A.R(0, -ro, 0, -1.2, 'OIL HOLE Ø4'); } }) };
});
part('Flanged bush', 'BRONZE PB1', (a, b) => {
  const ri = 9 + a * 3, ro = rnd(ri + 5 + b * .5), rf = rnd(ro + 8 + b * 1.4), l = rnd(ri * 2 + b * 3), f = rnd(4 + b * .5 + a * .3);
  return { spec: `bore ${num(2 * ri)}, flange ${num(2 * rf)}, ${num(l)} long`, data: [['BORE', D(2 * ri)], ['BODY', D(2 * ro)], ['FLANGE', D(2 * rf)], ['LENGTH', num(l)], ['FLANGE THK', num(f)]], views: turned({ poly: [[0, ri], [0, rf], [f, rf], [f, ro], [l, ro], [l, ri]], bore: ri, extra: (A, B) => { B.H(0, f, rf, 'top', 0); B.V(-ro, ro, l, 'right', 1, D(2 * ro)); } }) };
});
part('Shaft collar', 'MILD STEEL', (a, b) => {
  const ri = 8 + a * 3, ro = rnd(ri * 1.6 + 5 + b), w = rnd(10 + a + b * 1.2), s = rnd(3 + ri * .12);
  return { spec: `${D(2 * ri)} bore, ${num(w)} wide, ${D(2 * ro)}`, data: [['BORE', D(2 * ri)], ['OUTSIDE', D(2 * ro)], ['WIDTH', num(w)], ['SET SCREW', 'M' + num(2 * s)], ['HARDNESS', 'HRC 40']], views: turned({ poly: [[0, ri], [0, ro - 1.5], [1.5, ro], [w - 1.5, ro], [w, ro - 1.5], [w, ri]], bore: ri, extra: (A, B) => { for (const d of [-s, s]) { A.seg(d, -ro, d, -ri, 'h'); B.seg(w / 2 + d, -ro, w / 2 + d, -ri); } for (const d of [-s * .8, s * .8]) B.seg(w / 2 + d, -ro, w / 2 + d, -ri, 't'); A.axis(0, -ro - 3, 0, -ri + 3); A.R(0, -ro, 0, -1, 'TAP M' + num(2 * s)); } }) };
});
part('Cylinder liner', 'CAST IRON', (a, b) => {
  const ri = 28 + a * 4, t = 4 + b * .5, l = rnd(ri * (2.2 + b * .12)), lip = rnd(t + 3);
  return { spec: `bore ${num(2 * ri)}, ${num(l)} long`, data: [['BORE', D(2 * ri)], ['WALL', num(t)], ['LENGTH', num(l)], ['COLLAR', D(2 * (ri + t + 4))], ['HONE', 'Ra 0.4']], views: turned({ poly: [[0, ri], [0, ri + t + 4], [lip, ri + t + 4], [lip, ri + t], [l * .62, ri + t], [l * .62, ri + t - 1.5], [l * .68, ri + t - 1.5], [l * .68, ri + t], [l, ri + t], [l, ri + 1.5], [l - 3, ri]], bore: ri, extra: (A, B) => { B.H(0, lip, ri + t + 4, 'top', 0); B.H(l * .62, l * .68, ri + t + 4, 'top', 0); } }) };
});

group(Fl);
const BOLTS = [4, 4, 6, 6, 8, 8, 8, 12, 12, 12];
const flange = (title, kind) => part(title, kind === 2 ? 'MILD STEEL' : 'STAINLESS 304', (a, b) => {
  const nb = 20 + a * 10, rb = nb / 2 + 2, ro = rnd(rb * 1.9 + 30 + b * 2), t = rnd(10 + a * 1.4 + b * .8), n = BOLTS[a], pcd = rnd((ro + rb + 8) * 1.04), d = rnd(Math.max(7, (ro - rb) * .2)), rf = rnd(pcd / 2 - d * .75), hub = rnd(rb + 7 + a);
  const ri = kind === 2 ? 0 : kind === 1 ? nb / 2 : rb;
  const poly = kind === 2 ? [[0, 0], [0, rf], [2, rf], [2, ro], [t + 2, ro], [t + 2, 0]]
    : kind === 1 ? [[0, ri], [0, rf], [2, rf], [2, ro], [t + 2, ro], [t + 2, hub + 5], [t * 2.6, rb], [t * 3.1, rb], [t * 3.1, ri]]
      : kind === 3 ? [[0, ri], [0, rf], [2, rf], [2, ro], [t + 2, ro], [t + 2, hub], [t * 1.8, hub], [t * 1.8, ri]]
        : [[0, ri], [0, ro], [t, ro], [t, ri]];
  return { spec: `NB ${nb}, ${D(2 * ro)} x ${num(t)}`, data: [['NOMINAL BORE', String(nb)], ['OUTSIDE', D(2 * ro)], ['PCD', num(pcd)], ['BOLTS', `${n} x M${num(Math.floor(d - 1))}`], ['THICK', num(t)]], views: turned({ poly, bore: ri, holes: { n, d, pcd }, extra: (A, B) => { if (kind !== 0) B.H(2, t + 2, ro, 'top', 0); if (kind === 1) B.R(t * 3.1, -rb, 0, -.8, '30° BEVEL'); if (kind === 2) B.seg(t + 2, -ro, t + 2, ro); } }) };
});
flange('Plate flange', 0); flange('Weld neck flange', 1); flange('Blind flange', 2); flange('Slip-on flange', 3);
part('Concentric pipe reducer', 'STAINLESS 304', (a, b) => {
  const r1 = 30 + a * 6, r2 = rnd(r1 * (.45 + b * .04)), t = rnd(3 + a * .35), l = rnd(r1 * 2.1 + b * 4), s = rnd(l * .22);
  return { spec: `${D(2 * r1)} to ${D(2 * r2)}`, data: [['LARGE END', D(2 * r1)], ['SMALL END', D(2 * r2)], ['WALL', num(t)], ['LENGTH', num(l)], ['TEST', '16 BAR']], views: turned({ poly: [[0, r1 - t], [0, r1], [s, r1], [l - s, r2], [l, r2], [l, r2 - t], [l - s, r2 - t], [s, r1 - t]], extra: (A, B) => { B.H(0, s, r1, 'top', 0); B.H(l - s, l, r1, 'top', 0); B.V(-r2, r2, l, 'right', 1, D(2 * r2)); } , bore: r2 - t, skip: () => false }) };
});
part('Spray nozzle', 'BRASS CZ121', (a, b) => {
  const r = 14 + a * 2.4, l = rnd(r * (2.6 + b * .14)), tip = rnd(r * (.3 + b * .025)), bore = rnd(tip * .45), th = l * .3;
  return { spec: `${D(2 * r)} body, ${D(2 * bore)} jet`, data: [['BODY', D(2 * r)], ['THREAD', 'M' + num(2 * r - 3)], ['JET', D(2 * bore)], ['LENGTH', num(l)], ['ENTRY', D(1.3 * r)]], views: turned({ poly: [[0, r * .65], [0, r - 1.5], [th, r - 1.5], [th, r * 1.35], [th + l * .2, r * 1.35], [l * .9, tip], [l, tip], [l, bore], [l * .82, bore], [l * .5, r * .65]], bore, extra: (A, B) => { for (const s of [-1, 1]) B.seg(0, s * (r - 3), th, s * (r - 3), 't'); A.loop(hex(2 * r * 1.35)); B.H(0, th, r * 1.35, 'top', 0); } }) };
});
part('Pipe flange gasket', 'COPPER C101', (a, b) => {
  const n = 3 + (b % 2), R = 46 + a * 7, r = rnd(12 + a + b * .4), ri = rnd(R * (.42 + b * .012)), out = [];
  for (let i = 0; i < n; i++) { const c = -PI / 2 + i * TAU / n, h = Math.acos((R * .72 - r) / R); out.push(...arcP(...polarP(R, c), r, c - h, c + h), ...arcP(0, 0, R * .72, c + PI / n * .75, c + TAU / n - PI / n * .75)); }
  const holes = seq(n).map(i => [...polarP(R, -PI / 2 + i * TAU / n), rnd(r * .48)]);
  return { spec: `${n} bolt, ${num(R * 2)} PCD, bore ${num(2 * ri)}`, data: [['BOLTS', String(n)], ['PCD', num(2 * R)], ['BORE', D(2 * ri)], ['THICK', num(1.5 + (b % 4) * .5)], ['RATING', 'PN16']], views: plate({ outline: out, t: rnd(1.5 + (b % 4) * .5) + 2, holes: [[0, 0, ri], ...holes], extra: A => A.arc(0, 0, R, 0, TAU, 'c') }) };
});

group(Fa);
const screw = (title, head) => part(title, 'EN8 STEEL', (a, b) => {
  const d = [5, 6, 8, 10, 12, 14, 16, 20, 24, 30][a], l = rnd(d * (2.2 + b * .42)), k = head === 1 ? d : d * .65, s = head === 1 ? d * 1.5 : d * 1.6, tl = Math.min(l, d * 2 + 5), p = d * .16;
  const A = new View('END VIEW'), B = new View('SIDE ELEVATION');
  const hr = head === 0 ? s / Math.sqrt(3) : s / 2;
  const H = head === 2 ? [[-k, -s / 2], [-k + 1, -s / 2], [0, -d / 2], [0, d / 2], [-k + 1, s / 2], [-k, s / 2]] : box(-k, -hr, 0, hr);
  B.loop(H); B.body([H], null); const sh = box(0, -d / 2, l, d / 2); B.rect(0, -d / 2, l, d / 2); B.body([sh], null); threadSide(B, l - tl, l, d / 2, p); B.axis(-k, 0, l, 0);
  if (head === 0) { for (const y of [-hr / 2, hr / 2]) B.seg(-k, y, 0, y); A.loop(hex(s)); A.body([hex(s)], null); A.arc(0, 0, s / 2 * .95, 0, TAU, 't'); }
  else { A.hole(0, 0, hr, false); A.body([circle(0, 0, hr)], null); const sk = hex(d * .8); A.loop(sk); for (const y of [-d * .4, d * .4]) B.seg(-k, y, -k * .45, y, 'h'); B.line([[-k * .45, -d * .4], [-k * .25, 0], [-k * .45, d * .4]], 'h'); }
  A.arc(0, 0, d / 2, 0, TAU, 'h'); A.cross(0, 0, hr);
  if (head === 0) A.V(-s / 2, s / 2, -hr * .5, 'left', 0, num(s) + ' A/F'); else A.R(0, 0, hr, -.7, D(s));
  B.H(0, l, hr, 'bot', 0); B.H(-k, 0, hr, 'bot', 0); B.H(l - tl, l, -hr, 'top', 0); B.V(-d / 2, d / 2, l, 'right', 0, 'M' + d);
  return { spec: `M${d} x ${num(l)}`, data: [['THREAD', 'M' + d], ['LENGTH', num(l)], ['PITCH', num(p)], ['HEAD', num(s)], ['GRADE', head === 2 ? '10.9' : '8.8']], views: [A, B] };
});
screw('Hexagon head bolt', 0); screw('Socket head cap screw', 1); screw('Countersunk socket screw', 2);
part('Hexagon nut', 'MILD STEEL', (a, b) => {
  const d = [6, 8, 10, 12, 16, 20, 24, 30, 36, 42][a], m = rnd(d * (.5 + b * .08)), s = rnd(d * 1.6), r = s / Math.sqrt(3), A = new View('FRONT VIEW'), B = new View('SIDE ELEVATION');
  A.loop(hex(s)); A.body([hex(s), circle(0, 0, d / 2 * .84)], null); A.arc(0, 0, s / 2 * .95, 0, TAU, 't'); A.arc(0, 0, d / 2 * .84); A.arc(0, 0, d / 2, -.3, PI * 1.55, 't'); A.cross(0, 0, r);
  const o = [[0, -r * .93], [m * .12, -r], [m * .88, -r], [m, -r * .93], [m, r * .93], [m * .88, r], [m * .12, r], [0, r * .93]]; B.loop(o); B.body([o], null); for (const y of [-r / 2, r / 2]) B.seg(0, y, m, y); for (const y of [-d / 2, d / 2]) B.seg(0, y, m, y, 'h'); B.axis(0, 0, m, 0);
  A.H(-r * .5, r * .5, r * .87, 'bot', 0, num(r)); A.V(-s / 2, s / 2, -r * .5, 'left', 0, num(s) + ' A/F'); A.R(0, 0, d / 2, -.8, 'M' + d); B.H(0, m, r, 'bot', 0); B.V(-r, r, m, 'right', 0);
  return { spec: `M${d} x ${num(m)} thick`, data: [['THREAD', 'M' + d], ['FLATS', num(s)], ['CORNERS', num(2 * r)], ['THICK', num(m)], ['CLASS', '8']], views: [A, B] };
});
const spring = (title, kind) => part(title, 'SPRING STEEL', (a, b) => {
  const R = 10 + a * 2.6, w = rnd(1.6 + a * .25 + b * .18), n = 5 + (b % 6), p = rnd(w * (2.1 + b * .14)), L = n * p, A = new View('END VIEW'), B = new View('SIDE ELEVATION');
  const Rat = t => kind === 1 ? R * (1 - .5 * t) : R, y = (t, off) => Math.sin(t * n * TAU) * (Rat(t) + off);
  for (const off of [-w / 2, w / 2]) B.line(seq(n * 40 + 1).map(i => { const t = i / (n * 40); return [t * L + Math.cos(t * n * TAU) * off * .25, y(t, off)]; }), 'o');
  for (const t of [0, 1]) { B.arc(t * L, 0, w / 2); }
  seq(n * 2).forEach(i => { const t = (i + .5) / (n * 2); B.arc(t * L, y(t, 0), w / 2, 0, TAU, 't'); });
  B.axis(-w, 0, L + w, 0);
  if (kind === 2) for (const [x, s] of [[0, -1], [L, 1]]) { B.line([[x, -w / 2], [x + s * R * .35, -w / 2], ...arcP(x + s * R * .9, 0, R * .55, -PI / 2, PI / 2).map(([u, v]) => [x + s * Math.abs(u - x), v])]); }
  A.arc(0, 0, R + w / 2); A.arc(0, 0, R - w / 2); A.body([circle(0, 0, R + w / 2), circle(0, 0, R - w / 2)], null); if (kind === 1) { A.arc(0, 0, R / 2 + w / 2, 0, TAU, 'h'); A.arc(0, 0, R / 2 - w / 2, 0, TAU, 'h'); } A.cross(0, 0, R + w / 2);
  A.R(0, 0, R + w / 2, -.7, D(2 * R + w)); A.R(0, 0, R - w / 2, PI * .75, D(2 * R - w)); B.H(0, L, R + w, 'bot', 0, num(L) + ' FREE'); B.H(0, p, -R - w, 'top', 0, num(p)); B.V(-R, R, 0, 'left', 0, D(2 * R));
  return { spec: `${D(2 * R + w)}, wire ${num(w)}, ${n} coils`, data: [['WIRE', D(w)], ['MEAN DIA', D(2 * R)], ['COILS', String(n)], ['PITCH', num(p)], ['FREE LEN', num(L)]], views: [A, B] };
});
spring('Compression spring', 0); spring('Conical spring', 1); spring('Extension spring', 2);

group(En);
part('Piston', 'ALUMINIUM 6061', (a, b) => {
  const R = 30 + a * 3, h = rnd(R * (1.6 + b * .07)), t = rnd(R * .13), crown = rnd(R * (.18 + b * .008)), n = 2 + (b % 2), pin = rnd(R * .25), poly = [[0, 0], [0, R - 1], [1, R]], g = R * .07;
  for (let i = 0; i < n; i++) { const z = crown * .6 + i * g * 2.3; poly.push([z, R], [z, R - g], [z + g * (i === n - 1 ? 1.6 : 1), R - g], [z + g * (i === n - 1 ? 1.6 : 1), R]); }
  poly.push([h, R], [h, R - t * .6], [h * .75, R - t * .7], [h * .75, R - t * 1.4], [crown + g * 6, R - t * 2], [crown + g * 6, 0]);
  return { spec: `${D(2 * R)}, ${n} rings`, data: [['BORE', D(2 * R)], ['HEIGHT', num(h)], ['RINGS', String(n)], ['GUDGEON PIN', D(2 * pin)], ['CLEARANCE', '0.05']], views: turned({ poly, skip: r => r < R - t * 2.1 && r > 0, extra: (A, B) => { const z = h * .68; B.hole(z, 0, pin); B.body([circle(z, 0, pin)], '#fbfdff'); A.arc(0, 0, R * .6, 0, TAU, 't'); A.rect(-R, -pin, -R * .55, pin, 'h'); A.rect(R * .55, -pin, R, pin, 'h'); B.H(0, z, R, 'top', 0); B.R(z, 0, pin, -2.2, D(2 * pin)); } }) };
});
part('Connecting rod', 'EN8 STEEL', (a, b) => {
  const l = 90 + a * 12, R = 22 + a * 1.2 + b, r = rnd(R * (.55 + b * .012)), t = rnd(14 + a + b * .5), w = R * .32, y1 = l / 2, y0 = -l / 2;
  const slot = [...arcP(0, y0 + r + w * 1.6, w * .7, PI, TAU), ...arcP(0, y1 - R - w * 1.6, w * .95, 0, PI)];
  return { spec: `${num(l)} centres, big end ${num(1.3 * R)}`, data: [['CENTRES', num(l)], ['BIG END', D(1.3 * R)], ['SMALL END', D(1.2 * r)], ['THICK', num(t)], ['FORGING', 'CLASS 1']], views: plate({ outline: tangent(0, y1, R, 0, y0, r), t, holes: [[0, y1, rnd(R * .65)], [0, y0, rnd(r * .6)]], cuts: [slot], extra: (A, B) => { A.V(y0, y1, R, 'right', 0, num(l)); for (const s of [-1, 1]) A.hole(s * R * .8, y1, R * .09, false); A.seg(-R, y1, R, y1, 't'); } }) };
});
part('Crankshaft', 'EN8 STEEL', (a, b) => {
  const r = 10 + a * 1.5, th = rnd(14 + a * 1.4 + b * 3), j = 22 + a + b, p = 20 + b * 1.4, web = 9 + a * .7, cw = th * .8 + r * 1.6, x = [0, j, j + web, j + web + p, j + web * 2 + p, j * 2 + web * 2 + p];
  const A = new View('SIDE ELEVATION'), B = new View('END VIEW'), boxes = [box(x[0], -r, x[1], r), box(x[1], -th - r, x[2], cw), box(x[2], -th - r * .9, x[3], -th + r * .9), box(x[3], -th - r, x[4], cw), box(x[4], -r, x[5], r)];
  boxes.forEach(q => { A.loop(q); A.body([q], null); });
  A.axis(x[0], 0, x[5], 0); A.axis(x[2], -th, x[3], -th); for (const q of [x[1], x[3]]) A.seg(q, r, q + web, r, 'h'); A.axis(x[0] + j / 2, -th * .2, x[0] + j / 2, th * .2); A.seg(x[0] + 4, -r + 3, x[1], -th + 3, 'h'); A.seg(x[1], -th + 3, x[2] + p / 2, -th, 'h');
  A.H(x[0], x[1], cw, 'bot', 0); A.H(x[1], x[2], cw, 'bot', 0); A.H(x[2], x[3], cw, 'bot', 0); A.H(x[0], x[5], cw, 'bot', 1); A.V(-th, 0, x[0], 'left', 0, num(th)); A.V(-r, r, x[5], 'right', 0, D(2 * r)); A.R(x[2] + p / 2, -th - r * .9, 0, -1.2, D(1.8 * r));
  const webP = [...arcP(0, -th, r, PI, TAU), ...arcP(0, 0, cw, PI * .14, PI * .86)]; B.loop(webP); B.body([webP], null); B.hole(0, 0, r); B.hole(0, -th, r * .9); B.R(0, 0, cw, PI * .3, 'R' + num(cw)); A.beside = true;
  return { spec: `throw ${num(th)}, journal ${num(2 * r)}`, data: [['THROW', num(th)], ['STROKE', num(2 * th)], ['MAIN DIA', D(2 * r)], ['PIN DIA', D(1.8 * r)], ['BALANCE', 'G6.3']], views: [A, B] };
});
part('Brake disc', 'CAST IRON', (a, b) => {
  const R = 100 + a * 10, t = rnd(14 + b * 1.6), ri = rnd(R * .18), hub = rnd(R * .42), off = rnd(R * .2 + b), n = 4 + (b % 3), pcd = rnd((ri + hub) * 1.02), m = 18 + b * 2;
  return { spec: `${D(2 * R)} vented, ${n} stud`, data: [['OUTSIDE', D(2 * R)], ['THICKNESS', num(t)], ['STUDS', String(n)], ['PCD', num(pcd)], ['VANES', String(m)]], views: turned({ poly: [[0, ri], [0, hub], [off, hub], [off, R], [off + t, R], [off + t, hub - 6], [6, hub - 6], [6, ri]], bore: ri, holes: { n, d: rnd(R * .1), pcd }, extra: (A, B) => { seq(m).forEach(i => { const c = i * TAU / m; A.line([polarP(hub * 1.18, c), polarP(R * .9, c + .2)], 't'); A.arc(...polarP(R * .77, c + PI / m), R * .025); }); for (const s of [-1, 1]) B.rect(off + t * .35, s * hub * 1.1, off + t * .65, s * R, 't'); } }) };
});
part('Pump impeller', 'BRONZE PB1', (a, b) => {
  const R = 50 + a * 8, n = 5 + (b % 5), w = rnd(R * (.2 + b * .012)), ri = rnd(R * .12), hub = rnd(R * .28), back = rnd(R * .08);
  return { spec: `${D(2 * R)}, ${n} vanes`, data: [['OUTSIDE', D(2 * R)], ['VANES', String(n)], ['EYE', D(R * 1.1)], ['BORE', D(2 * ri)], ['SPEED', '2900 RPM']], views: turned({ poly: [[0, ri], [0, hub], [w, hub], [w * 1.4, R], [w * 1.4 + back, R], [w * 1.4 + back, hub], [w * 1.4 + back + 8, hub], [w * 1.4 + back + 8, ri]], bore: ri, key: [rnd(ri * .5), rnd(ri * .25)], extra: A => { seq(n).forEach(i => { const c = i * TAU / n, V = o => seq(13).map(k => { const t = k / 12; return polarP(hub + (R - hub) * t, c + o + t * (1.1 + b * .03) - t * t * .15); }); const u = V(0), v = V(.09); A.line(u); A.line(v); A.line([u[12], v[12]]); }); A.arc(0, 0, R * .55, 0, TAU, 'c'); } }) };
});
part('Axial fan rotor', 'ALUMINIUM 6061', (a, b) => {
  const R = 60 + a * 9, n = 4 + (b % 6), hub = rnd(R * (.24 + b * .008)), ri = rnd(hub * .3), w = rnd(hub * .8), sw = .55 + b * .03, loops = [];
  return { spec: `${D(2 * R)}, ${n} blades`, data: [['DIAMETER', D(2 * R)], ['BLADES', String(n)], ['HUB', D(2 * hub)], ['PITCH', '28°'], ['BALANCE', 'G2.5']], views: turned({ poly: [[0, ri], [0, hub * .8], [w * .25, hub], [w, hub], [w, ri]], bore: ri, cr: R, extra: (A, B) => { seq(n).forEach(i => { const c = i * TAU / n, s = TAU / n * sw; const bl = [...seq(13).map(k => polarP(hub + (R - hub) * k / 12, c + Math.sin(k / 12 * PI) * .18)), ...arcP(0, 0, R, c, c + s), ...seq(13).map(k => polarP(R - (R - hub) * k / 12, c + s - Math.sin(k / 12 * PI) * .06 - k / 12 * s * .45))]; A.loop(bl); A.body([bl], null); }); A.arc(0, 0, R, 0, TAU, 'c'); const q = [[w * .2, -hub], [w * .42, -R], [w * .6, -R], [w * .8, -hub]]; B.line(q); B.body([q], null); B.line(q.map(([z, y]) => [z, -y])); B.V(-R, hub, w, 'right', 1, num(R + hub)); } }) };
});
part('Wheel hub', 'CAST IRON', (a, b) => {
  const R = 45 + a * 6, n = 4 + (b % 4), f = rnd(9 + b * .9), ri = rnd(R * .26), neck = rnd(R * .5), l = rnd(R * (.9 + b * .05)), pcd = rnd(R * 1.5);
  return { spec: `${D(2 * R)} flange, ${n} stud`, data: [['FLANGE', D(2 * R)], ['STUDS', String(n)], ['PCD', num(pcd)], ['BORE', D(2 * ri)], ['LENGTH', num(l)]], views: turned({ poly: [[0, ri], [0, neck * .8], [-0 + 3, neck * .8], [3, R], [3 + f, R], [3 + f, neck + 4], [3 + f + 4, neck], [l, neck * .86], [l, ri + 4], [l - 6, ri + 4], [l - 6, ri]], bore: ri, holes: { n, d: rnd(R * .15), pcd }, extra: (A, B) => { B.H(3, 3 + f, R, 'top', 0); } }) };
});

group(Br);
part('Angle bracket', 'MILD STEEL', (a, b) => {
  const w = 60 + a * 9, h = 70 + b * 11, t = rnd(10 + a * .8 + b * .4), leg = rnd(w * .36), r = rnd(5 + a * .5), x0 = -w / 2, y0 = -h / 2;
  const out = [[x0, y0], [x0 + leg, y0], [x0 + leg, h / 2 - leg - r * 2], ...arcP(x0 + leg + r * 2, h / 2 - leg - r * 2, r * 2, PI, PI / 2), [w / 2, h / 2 - leg], [w / 2, h / 2], [x0, h / 2]];
  const holes = [[x0 + leg / 2, y0 + leg * .6, r], [x0 + leg / 2, y0 + h * .42, r], [w / 2 - leg * .6, h / 2 - leg / 2, r]];
  return { spec: `${num(w)} x ${num(h)} x ${num(t)}`, data: [['WIDTH', num(w)], ['HEIGHT', num(h)], ['LEG', num(leg)], ['THICK', num(t)], ['BEND RAD', num(2 * r)]], views: plate({ outline: out, t, holes, cut: x0 + leg / 2, extra: (A, B) => { A.V(y0, y0 + leg * .6, x0 + leg, 'right', 0); A.H(x0, x0 + leg / 2, y0, 'top', 0); A.H(x0, x0 + leg, y0, 'top', 1); A.R(x0 + leg + r * 2, h / 2 - leg - r * 2, r * 2, PI * .75, 'R' + num(2 * r)); } }) };
});
part('Gusset plate', 'MILD STEEL', (a, b) => {
  const w = 80 + a * 12, h = 70 + b * 10, c = rnd(16 + a + b), t = rnd(6 + b * .7 + a * .2), r = rnd(c * .24), x0 = -w / 2, y0 = -h / 2;
  const out = [[x0, y0], [x0 + c, y0], [w / 2, h / 2 - c], [w / 2, h / 2], [x0, h / 2]];
  const holes = [[x0 + c / 2, y0 + c / 2 + 2, r], [x0 + c / 2, 0, r], [x0 + c / 2, h / 2 - c / 2, r], [0, h / 2 - c / 2, r], [w / 2 - c / 2, h / 2 - c / 2, r], [x0 + w * .32, h / 2 - h * .34, rnd(r * 2)]];
  return { spec: `${num(w)} x ${num(h)} x ${num(t)}`, data: [['WIDTH', num(w)], ['HEIGHT', num(h)], ['THICK', num(t)], ['HOLES', String(holes.length)], ['WELD', '6 FILLET']], views: plate({ outline: out, t, holes, cut: x0 + c / 2, extra: A => { A.H(x0, x0 + c / 2, y0, 'top', 0); A.H(x0, 0, y0, 'top', 1); A.V(h / 2 - c / 2, h / 2, w / 2, 'right', 0); } }) };
});
part('Mounting plate', 'ALUMINIUM 6061', (a, b) => {
  const w = 90 + a * 14, h = 90 + b * 9, c = rnd(8 + a * .6), m = rnd(14 + b * .5), r = rnd(3 + a * .4 + b * .1), t = rnd(6 + b * .6), x = w / 2, y = h / 2, bore = rnd(Math.min(w, h) * .18);
  const out = [...arcP(x - c, -y + c, c, -PI / 2, 0), ...arcP(x - c, y - c, c, 0, PI / 2), ...arcP(-x + c, y - c, c, PI / 2, PI), ...arcP(-x + c, -y + c, c, PI, PI * 1.5)];
  const slot = s => [...arcP(s * (x - m * 1.3), -h * .16, r * 1.2, PI, TAU), ...arcP(s * (x - m * 1.3), h * .16, r * 1.2, 0, PI)];
  return { spec: `${num(w)} x ${num(h)} x ${num(t)}`, data: [['SIZE', `${num(w)} x ${num(h)}`], ['THICK', num(t)], ['CORNER RAD', num(c)], ['BORE', D(2 * bore)], ['ANODISE', 'CLEAR']], views: plate({ outline: out, t, holes: [[0, 0, bore], [-x + m, -y + m, r], [x - m, -y + m, r], [-x + m, y - m, r], [x - m, y - m, r], [0, -y + m, rnd(r * .7)], [0, y - m, rnd(r * .7)]], cuts: [slot(1), slot(-1)], extra: A => { A.H(-x + m, x - m, -y, 'top', 0); A.V(-y + m, y - m, x, 'right', 0); A.R(x - c, y - c, c, .75, 'R' + num(c)); } }) };
});
part('Pillow block', 'CAST IRON', (a, b) => {
  const ri = 12 + a * 3, R = rnd(ri + 12 + b * 1.2), h = rnd(R + 6 + b), W = rnd(R * 2 + 50 + a * 5), base = rnd(10 + a * .9), t = rnd(ri * 1.4 + 8 + b), d = rnd(6 + a * .6), x = W / 2;
  const out = [...arcP(0, 0, R, PI, TAU), [R, h - base], [x, h - base], [x, h], [-x, h], [-x, h - base], [-R, h - base]];
  return { spec: `${D(2 * ri)} bore, ${num(W)} base`, data: [['BORE', D(2 * ri)], ['CENTRE HT', num(h)], ['BASE', num(W)], ['DEPTH', num(t)], ['FIXINGS', `2 x M${num(Math.floor(d))}`]], views: plate({ outline: out, t, holes: [[0, 0, ri]], extra: (A, B) => { A.arc(0, 0, ri + 4, 0, TAU, 't'); const xb = (x + R) / 2; for (const s of [-1, 1]) { A.axis(s * xb, h - base - 4, s * xb, h + 4); for (const q of [-d / 2 - 1, d / 2 + 1]) A.seg(s * xb + q, h - base, s * xb + q, h, 'h'); } A.H(-xb, xb, h, 'bot', 1); A.V(0, h, x, 'right', 0); A.R(0, 0, R, -2.3, 'R' + num(R)); B.seg(-2, -R, -2, -ri, 'h'); B.seg(2, -R, 2, -ri, 'h'); } }) };
});
part('Clevis fork', 'EN8 STEEL', (a, b) => {
  const w = 30 + a * 4, h = rnd(w * (2 + b * .14)), g = rnd(w * (.34 + b * .016)), t = rnd(w * .7), r = rnd(w * .17), x = w / 2, y = h / 2;
  const out = [[-x, -y + x], ...arcP(-x + (x - g / 2) / 2, -y + x, (x - g / 2) / 2, PI, TAU), [-g / 2, y * .1], ...arcP(0, y * .1, g / 2, PI, 0), [g / 2, -y + x], ...arcP(x - (x - g / 2) / 2, -y + x, (x - g / 2) / 2, PI, TAU), [x, y * .55], [x * .55, y * .75], [x * .55, y], [-x * .55, y], [-x * .55, y * .75], [-x, y * .55]];
  return { spec: `${num(w)} wide, gap ${num(g)}, ${num(h)} long`, data: [['WIDTH', num(w)], ['GAP', num(g)], ['LENGTH', num(h)], ['DEPTH', num(t)], ['PIN', D(2 * r)]], views: plate({ outline: out, t, holes: [], extra: (A, B) => { for (const s of [-1, 1]) { A.axis(s * (x + 4), -y + x, s * (g / 2 - 3), -y + x); for (const q of [-r, r]) A.seg(s * x, -y + x + q, s * g / 2, -y + x + q, 'h'); } B.hole(0, -y + x, r); B.body([circle(0, -y + x, r)], '#fbfdff'); A.H(-g / 2, g / 2, -y, 'top', 0); A.V(-y + x, y, x, 'right', 0); for (const q of [-x * .4, x * .4]) A.seg(q, y * .75, q, y, 'h'); A.R(x * .4, y * .86, 0, .5, `TAP M${num(Math.round(x * .8))}`); B.R(0, -y + x, r, -.6, D(2 * r)); } }) };
});

group(Lk);
part('Crank lever', 'MILD STEEL', (a, b) => {
  const l = 70 + a * 12, R = rnd(20 + a * 1.5 + b * .6), r = rnd(R * (.45 + b * .02)), t = rnd(10 + b + a * .4);
  return { spec: `${num(l)} centres, ${D(2 * R)} boss`, data: [['CENTRES', num(l)], ['LARGE BOSS', D(2 * R)], ['SMALL BOSS', D(2 * r)], ['THICK', num(t)], ['BORE FIT', 'H8']], views: plate({ outline: tangent(0, l / 2, R, 0, -l / 2, r), t, holes: [[0, l / 2, rnd(R * .5)], [0, -l / 2, rnd(r * .5)]], extra: A => { A.V(-l / 2, l / 2, R, 'right', 0, num(l)); A.arc(0, l / 2, R * .75, 0, TAU, 't'); A.R(0, l / 2, R, 2.5, 'R' + num(R)); A.R(0, -l / 2, r, -2.5, 'R' + num(r)); } }) };
});
part('Chain link plate', 'EN8 STEEL', (a, b) => {
  const p = 20 + a * 5, R = rnd(p * (.3 + b * .012)), waist = R * (.66 + b * .02), r = rnd(R * .48), t = rnd(2 + a * .5 + b * .2);
  const out = [...arcP(p / 2, 0, R, -PI * .66, PI * .66), [0, waist], ...arcP(-p / 2, 0, R, PI * .34, PI * 1.66), [0, -waist]];
  return { spec: `pitch ${num(p)}, ${num(2 * R)} high`, data: [['PITCH', num(p)], ['HEIGHT', num(2 * R)], ['WAIST', num(2 * waist)], ['PIN HOLE', D(2 * r)], ['THICK', num(t)]], views: plate({ outline: out, t: t + 1, holes: [[-p / 2, 0, r], [p / 2, 0, r]], cut: p / 2, extra: A => { A.H(-p / 2, p / 2, -R, 'top', 0, num(p)); A.V(-waist, waist, 0, 'left', 1); A.R(p / 2, 0, R, .7, 'R' + num(R)); } }) };
});
part('Disc cam', 'EN8 STEEL', (a, b) => {
  const base = 24 + a * 4, lift = rnd(8 + b * 2 + a * .5), rise = 60 + b * 8, ri = rnd(base * .34), t = rnd(10 + a * .7 + b * .3);
  const rad = d => { const q = ((d % 360) + 360) % 360, e = x => (1 - Math.cos(PI * x)) / 2; return q < rise ? base + lift * e(q / rise) : q < rise + 60 ? base + lift : q < 2 * rise + 60 ? base + lift * (1 - e((q - rise - 60) / rise)) : base; };
  const out = seq(120).map(i => polarP(rad(i * 3), i * 3 * PI / 180 - PI / 2 - (rise + 30) * PI / 180));
  return { spec: `base ${num(2 * base)}, lift ${num(lift)}`, data: [['BASE CIRCLE', D(2 * base)], ['LIFT', num(lift)], ['RISE', rise + '°'], ['DWELL', '60°'], ['FALL', rise + '°']], views: plate({ outline: out, t, holes: [[0, 0, ri]], extra: A => { A.arc(0, 0, base, 0, TAU, 'c'); A.arc(0, 0, base + lift, 0, TAU, 'c'); seq(12).forEach(i => A.line([polarP(ri * 1.3, i * PI / 6), polarP(base, i * PI / 6)], 't')); A.rect(-ri * .25, -ri * 1.3, ri * .25, -ri * .9); A.R(0, 0, base, PI * .8, 'R' + num(base)); } }) };
});
part('Geneva wheel', 'BRASS CZ121', (a, b) => {
  const R = 40 + a * 7, n = 4 + (b % 5), t = rnd(6 + b * .9), sw = R * (.1 + b * .004), deep = R * (.4 + (b % 3) * .03), ri = rnd(R * .12), out = [];
  for (let i = 0; i < n; i++) { const c = -PI / 2 + i * TAU / n, ux = Math.cos(c), uy = Math.sin(c), h = Math.asin(sw / 2 / R), pt = (d, s) => [ux * d - uy * s, uy * d + ux * s]; out.push(polarP(R, c - h), pt(deep, -sw / 2), ...arcP(ux * deep, uy * deep, sw / 2, c + PI * 1.5, c + PI / 2), pt(deep, sw / 2), polarP(R, c + h)); const m = c + PI / n, k = R * 1.22, rr = R * .44, g = Math.min(PI / n - h - .06, Math.acos((R * R + k * k - rr * rr) / (2 * R * k))); out.push(...arcP(0, 0, R, c + h, m - g).slice(1)); const q = polarP(k, m), e0 = polarP(R, m - g), e1 = polarP(R, m + g); let s0 = Math.atan2(e0[1] - q[1], e0[0] - q[0]), s1 = Math.atan2(e1[1] - q[1], e1[0] - q[0]); while (s1 > s0) s1 -= TAU; out.push(...arcP(q[0], q[1], Math.hypot(e0[0] - q[0], e0[1] - q[1]), s0, s1), ...arcP(0, 0, R, m + g, c + TAU / n - h).slice(1, -1)); }
  return { spec: `${n} station, ${D(2 * R)}`, data: [['STATIONS', String(n)], ['OUTSIDE', D(2 * R)], ['SLOT', num(sw)], ['INDEX', num(360 / n) + '°'], ['THICK', num(t)]], views: plate({ outline: out, t, holes: [[0, 0, ri]], extra: A => { A.arc(0, 0, R, 0, TAU, 'c'); A.arc(0, 0, deep, 0, TAU, 't'); A.R(0, 0, R, PI * .2, D(2 * R)); A.R(0, -deep, sw / 2, -2.4, 'SLOT ' + num(sw)); } }) };
});
part('Clock escape wheel', 'BRASS CZ121', (a, b) => {
  const z = 15 + a * 3, R = 35 + b * 5 + a, rim = R * .72, n = 4 + (b % 3), t = rnd(2 + b * .3 + a * .1), out = [];
  for (let i = 0; i < z; i++) { const c = i * TAU / z, p = TAU / z; out.push(polarP(R * .82, c), polarP(R, c + p * .62), polarP(R * .985, c + p * .72), polarP(R * .84, c + p * .5), polarP(R * .82, c + p * .9)); }
  const cuts = seq(n).map(i => { const c = i * TAU / n, d = .13, e = .34; return [...arcP(0, 0, rim * .92, c + d, c + TAU / n - d), ...arcP(0, 0, R * .24, c + TAU / n - e, c + e)]; });
  return { spec: `${z} teeth, ${D(2 * R)}`, data: [['TEETH', String(z)], ['OUTSIDE', D(2 * R)], ['ARMS', String(n)], ['ARBOR', D(R * .14)], ['THICK', num(t)]], views: plate({ outline: out, t: t + 1.5, holes: [[0, 0, rnd(R * .07)]], cuts, extra: A => { A.arc(0, 0, R, 0, TAU, 'c'); A.arc(0, 0, R * .16, 0, TAU, 't'); A.R(0, 0, R, -PI * .25, D(2 * R)); } }) };
});

part('Rocker arm', 'EN8 STEEL', (a, b) => {
  const l1 = 34 + a * 5, l2 = 46 + b * 7, R = rnd(16 + a * .9 + b * .5), r = rnd(R * .5), t = rnd(9 + a * .5 + b * .6), up = rnd(8 + b);
  const out = [...arcP(-l1, up, r, PI * .5, PI * 1.5), [-R * .4, -R], ...arcP(0, 0, R, -PI * .62, -PI * .38), ...arcP(l2, up, r * .85, -PI / 2, PI / 2), ...arcP(0, 0, R, PI * .3, PI * .72)];
  return { spec: `${num(l1)} and ${num(l2)} arms`, data: [['ARM 1', num(l1)], ['ARM 2', num(l2)], ['PIVOT', D(R)], ['THICK', num(t)], ['HARDEN', 'TIPS']], views: plate({ outline: out, t, holes: [[0, 0, rnd(R * .5)], [-l1, up, rnd(r * .45)], [l2, up, rnd(r * .4)]], extra: A => { A.H(-l1, 0, up + r, 'bot', 1); A.H(0, l2, up + r, 'bot', 1); A.arc(0, 0, R * .75, 0, TAU, 't'); A.R(0, 0, R, -2.1, 'R' + num(R)); } }) };
});

/* ---------- build the list ---------- */
const FINISH = ['AS MACHINED', 'ZINC PLATE', 'BLACK OXIDE', 'PAINT RAL 5015', 'GRIND Ra 0.8'], TOL = ['0.1', '0.2', '0.05', '0.25'], EDGE = ['0.3', '0.5', '1.0'];
/* which subject group each part belongs to */
const GROUPS = [[P, 12], [Bg, 6], [Fl, 7], [Fa, 7], [En, 7], [Br, 5], [Lk, 6]];
if (PARTS.length !== 50) throw Error('technical drawings: expected 50 parts, found ' + PARTS.length);
let k = 0;
const ORDERED = GROUPS.flatMap(([g, n]) => PARTS.slice(k, k += n).map(p => ({ ...p, group: g })));
ORDERED.forEach((p, pi) => {
  const slug = p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  for (let i = 0; i < 100; i++) {
    const a = i % 10, b = Math.floor(i / 10), no = `JR-${String(pi + 1).padStart(2, '0')}-${String(i + 1).padStart(3, '0')}`;
    FLOWERS.push({ id: `draft-${slug}-${i + 1}`, name: `${p.title} ${no}`, latin: '', group: p.group, size: 30, tip: 'Draw the centre lines first, then the outline, and add the dimensions last.',
      draw: S => { S.finish = () => sheet({ title: p.title, mat: p.mat, chamfer: EDGE[(a + b) % 3], tol: TOL[(a + 2 * b) % 4], finish: FINISH[(2 * a + b) % 5], ...p.make(a, b) }, no); } });
  }
});
}

;return FLOWERS; });
