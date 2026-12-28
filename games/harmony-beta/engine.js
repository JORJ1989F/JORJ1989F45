/* Works the drawings out and paints the small pictures. It runs in the background so the page never has to wait.
   Where a browser does not allow that, the page runs this same file itself. Files of drawings are fetched only when first needed. */
const ENGINE = (() => {
  const page = typeof document !== 'undefined', packs = {}, coming = {}, made = new Map();
  self.PACK = (name, make) => { const L = make(); packs[name] = new Map(L.map(f => [f.id, f])); };
  const script = src => page ? new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(Error('could not load ' + src)); document.head.append(s); }) : new Promise(ok => { importScripts(src); ok(); });
  const file = src => coming[src] || (coming[src] = script(src).catch(e => { delete coming[src]; throw e; }));
  const need = async name => { if (packs[name]) return; await file('sketch.js'); await file(`built/pack-${name}.js`); };
  const find = r => packs[r.p].get(r.id) || packs[r.p].get(r.id.replace(/-drawing$/, ''));

  const keep = (key, d) => { made.set(key, d); if (made.size > 24) made.delete(made.keys().next().value); };
  /* r = { p: pack, id, v: version, k: kind } */
  async function drawing(r) {
    const key = r.id + '/' + (r.v || 0); if (made.has(key)) return made.get(key);
    if (r.d) return r.d;   /* somebody's own picture, already turned into lines */
    if (r.mix) { await file('scene.js'); const d = await SCENE.compose(r.mix, drawing, sheet); keep(key, d); return d; }   /* a scene: several drawings on one page */
    await need(r.p); const f = find(r), wide = r.k === 'animal' || r.k === 'scene', s = new Sketch(f.views ? f.id + (r.v || 0) : f.id);
    (f.views ? f.views[r.v || 0] : f).draw(s); const d = { W: 400, H: 500, clips: [], ...(wide ? s.finish(500, 400) : s.finish()) };
    d.steps = Array.from(d.steps, t => ({ say: t.say, hint: t.hint, guide: t.guide, lines: Array.from(t.lines, l => ({ ...l })) }));   /* plain copies: the portraits hand back a list that cannot leave a worker */
    d.tip = f.tip || ''; d.views = f.views ? f.views.map(v => v.name) : null; keep(key, d); return d;
  }
  const sheet = (w, h) => { if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(w, h); const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const fit = (c, d, x, y, w, h, m = .04) => { const s = Math.min(w * (1 - 2 * m) / d.W, h * (1 - 2 * m) / d.H); c.translate(x + (w - d.W * s) / 2, y + (h - d.H * s) / 2); c.scale(s, s); };
  function colours(c, d) {
    const G = d.grads.map(g => { const q = c.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r); g.c.forEach((k, i) => q.addColorStop(i / (g.c.length - 1), k)); return q; }), K = d.clips.map(p => new Path2D(p));
    for (const f of d.fills) { c.fillStyle = f.c[0] === '@' ? G[+f.c.slice(1)] : f.c; const p = new Path2D(f.d), rule = f.e ? 'evenodd' : 'nonzero'; if (f.k >= 0) { c.save(); c.clip(K[f.k]); c.fill(p, rule); c.restore(); } else c.fill(p, rule); }
  }
  const pen = (c, L, w) => { for (const l of L) { c.lineWidth = w * l.w; c.stroke(new Path2D(l.d)); } };
  const ink = c => { c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#2b2e31'; };

  /* one finished picture */
  async function thumb({ r, w, h }) { const d = await drawing(r), s = sheet(w, h), c = s.getContext('2d'); fit(c, d, 0, 0, w, h); ink(c); colours(c, d); for (const t of d.steps) if (!t.guide) pen(c, t.lines, 3.3); return s; }
  /* every stage side by side on one long sheet: earlier lines in ink, the newest in colour */
  async function strip({ r, w, h, top, gap, now }) {
    const d = await drawing(r), n = d.steps.length, s = sheet((w + gap) * (n + 1), h), c = s.getContext('2d'), base = sheet(w, h), b = base.getContext('2d'); fit(b, d, 0, top, w, h - top, .05); ink(b);
    d.steps.forEach((t, i) => { const x = i * (w + gap); c.drawImage(base, x, 0); c.save(); c.beginPath(); c.rect(x, 0, w, h); c.clip(); fit(c, d, x, top, w, h - top, .05); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = t.guide ? '#6fb1dc' : now; pen(c, t.lines, t.guide ? 5 : 9); c.restore(); if (t.guide) b.strokeStyle = '#a9d0ea'; pen(b, t.lines, t.guide ? 4 : 5.5); b.strokeStyle = '#2b2e31'; });
    const x = n * (w + gap); c.save(); fit(c, d, x, top, w, h - top, .05); ink(c); colours(c, d); for (const t of d.steps) if (!t.guide) pen(c, t.lines, 5); c.restore(); return s;
  }
  /* turn a photo or picture into lines */
  async function trace(m) { await file('trace.js'); return TRACE(m); }
  return { drawing: m => drawing(m.r), trace, thumb, strip, warm: m => need(m.r.p) };
})();
if (typeof document === 'undefined') {
  onmessage = async ({ data: m }) => {
    try { const v = await ENGINE[m.job](m); if (v && v.transferToImageBitmap) { const b = v.transferToImageBitmap(); postMessage({ n: m.n, v: b }, [b]); } else postMessage({ n: m.n, v }); }
    catch (e) { postMessage({ n: m.n, error: String(e && e.message || e) }); }
  };
  postMessage({ ready: typeof OffscreenCanvas !== 'undefined' && !!new OffscreenCanvas(1, 1).getContext('2d') });
}
