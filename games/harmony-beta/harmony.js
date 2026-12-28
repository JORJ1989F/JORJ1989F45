/* The page: the lesson player, its colours and notes, and the gallery.
   The drawings themselves are worked out by engine.js in the background, one at a time, when they are needed.
   A drawing's key is its id, like 'sunflower'. An animal has five versions, so its keys are 'lion-1' to 'lion-5'. */
{
const $ = id => document.getElementById(id), NS = 'http://www.w3.org/2000/svg', calm = matchMedia('(prefers-reduced-motion:reduce)');
/* The Beta keeps its own saves. The first time it opens it copies the original's, and never writes to them. */
try { if (!localStorage.getItem('harmonybeta:copied')) { for (const k of Object.keys(localStorage)) if (k.startsWith('flowers-') && localStorage.getItem('harmonybeta-' + k.slice(8)) === null) localStorage.setItem('harmonybeta-' + k.slice(8), localStorage.getItem(k)); localStorage.setItem('harmonybeta:copied', '1'); } } catch { }
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('harmonybeta-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('harmonybeta-' + k, JSON.stringify(v)); } catch { } } };
const LEVEL = ['Very easy', 'Easy', 'Medium', 'Detailed'], ONE = { flower: 'drawing', animal: 'animal', scene: 'landscape', symbol: 'symbol' };
const isTech = f => /^(tech|contour|circulism|comic|mix|mine|pic)-/.test(f.id), unit = f => f.k === 'animal' || isTech(f) ? 'Step' : 'Line';
const keyOf = (f, v = 0) => f.k === 'animal' ? `${f.id}-${v + 1}` : f.id, keysOf = f => f.k === 'animal' ? [0, 1, 2, 3, 4].map(v => keyOf(f, v)) : [f.id];
$('total').textContent = TOTAL.toLocaleString();

/* ---------- asking the engine ---------- */
const crew = (() => {
  const jobs = [], hands = []; let n = 0, own = null;
  const alone = () => own || (own = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'engine.js'; s.onload = () => ok(ENGINE); s.onerror = e => { own = null; no(e); }; document.head.append(s); }));
  const next = h => {
    if (h.busy) return; let j = null;
    if (h.first) { const i = jobs.findIndex(j => j.first); if (i >= 0) j = jobs.splice(i, 1)[0]; }
    if (!j && jobs.length) { let b = -1; jobs.forEach((q, i) => { if (q.first && hands.some(o => o !== h && o.first && !o.busy)) return; if (b < 0 || q.rank() < jobs[b].rank()) b = i; }); if (b >= 0) j = jobs.splice(b, 1)[0]; }
    if (!j) return; h.busy = j; h.run(j);
  };
  const kick = () => hands.forEach(next), done = (h, j, v, e) => { clearTimeout(h.t); h.busy = null; e ? j.no(Error(e)) : j.ok(v); if (h.old) retire(h); else { next(h); if (h.used?.size > 30 && !h.renewed) { h.renewed = true; hire(h.first, h); } } };
  /* a browser never quite forgets a script it has run, so a helper that has opened many files of drawings hands over to a fresh one */
  const retire = h => { const i = hands.indexOf(h); if (i >= 0) hands.splice(i, 1); clearTimeout(h.t); h.w.terminate(); };
  const inPage = () => { if (hands.some(h => h.page)) return; hands.push({ page: 1, first: 1, busy: null, run(j) { setTimeout(async () => { try { const E = await alone(); done(this, j, await E[j.m.job](j.m)); } catch (e) { done(this, j, null, String(e)); } }, 4); } }); kick(); };
  const lose = h => { const i = hands.indexOf(h); if (i < 0) return; clearTimeout(h.t); hands.splice(i, 1); if (h.busy) { if (h.busy.tried) h.busy.no(Error('this one stops the engine')); else { h.busy.tried = 1; jobs.unshift(h.busy); } h.busy = null; } h.w.terminate(); if (!hands.length) inPage(); else { hands[0].first = 1; kick(); } };
  let spare = 8;   /* how many helpers may be replaced before giving up on helpers */
  const hire = (first, instead) => {
    let w; try { w = new Worker('engine.js'); } catch { return false; }
    const h = { w, first, busy: true, used: new Set(), run(j) { j.m.n = ++n; if (j.m.r) { h.used.add(j.m.r.p); j.m.r.mix?.cast?.forEach(c => h.used.add(c.p)); } if (j.limit) h.t = setTimeout(() => { h.busy = null; j.no(Error('took too long')); if (spare-- > 0) hire(0); lose(h); }, j.limit); w.postMessage(j.m); } }; hands.push(h);
    w.onmessage = ({ data: d }) => { if ('ready' in d) { h.busy = null; if (!d.ready) lose(h); else { if (instead && hands.includes(instead)) { if (instead.busy) instead.old = true; else retire(instead); } next(h); } return; } const j = h.busy; done(h, j, d.v, d.error); };
    w.onerror = e => { e.preventDefault?.(); if (h.busy === true) h.busy = null; else if (spare-- > 0) hire(0); lose(h); }; return true;
  };
  if (!hire(1)) inPage(); else if ((navigator.hardwareConcurrency || 2) > 2) { hire(0); if (navigator.hardwareConcurrency > 5) hire(0); }
  return { ask(m, rank = () => 0, first = false, limit = 0) { let j; const p = new Promise((ok, no) => { j = { m, ok, no, rank, first, limit }; jobs.push(j); }); kick(); p.drop = () => { const i = jobs.indexOf(j); if (i >= 0) jobs.splice(i, 1); return i >= 0; }; return p; } };
})();
/* pictures that will never be shown again give their memory back at once */
const free = im => { if (im && im.close) im.close(); };
const refOf = (f, v = 0) => ({ p: f.p, id: f.id, k: f.k, v, mix: f.mix, d: f.data });

/* ---------- notes: every colour has its own key, and every line plays the next note of its scale ---------- */
const music = { on: store.get('sound', true), at: 0, c: null };
const wake = () => { if (!music.on) return; try { if (!music.c) { const A = window.AudioContext || window.webkitAudioContext, c = music.c = new A(), out = music.out = c.createGain(), echo = c.createDelay(1), back = c.createGain(), soft = c.createBiquadFilter(); out.gain.value = .3; soft.type = 'lowpass'; soft.frequency.value = 2600; echo.delayTime.value = .27; back.gain.value = .24; out.connect(soft); soft.connect(c.destination); soft.connect(echo); echo.connect(back); back.connect(echo); back.connect(c.destination); } if (music.c.state === 'suspended') music.c.resume(); } catch { music.on = false; } };
const root = () => 50 + Math.round(hue / 30) % 12;
/* the sound engine costs power even when it is silent, so it sleeps after a while and wakes with the next note */
const doze = () => { clearTimeout(music.nap); music.nap = setTimeout(() => { if (music.c?.state === 'running') music.c.suspend().catch(() => { }); }, 12000); };
const pluck = (m, when = 0, vol = .5, len = .9) => { const c = music.c; if (!music.on || !c || document.hidden) return; doze(); if (c.state !== 'running') { if (c.state === 'suspended' && navigator.userActivation?.hasBeenActive) c.resume().catch(() => { }); return; } const t = c.currentTime + when, g = c.createGain(), f = 440 * 2 ** ((m - 69) / 12); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len); g.connect(music.out); for (const [type, k, v] of [['triangle', 1, 1], ['sine', 2, .3]]) { const o = c.createOscillator(), q = c.createGain(); o.type = type; o.frequency.value = f * k; q.gain.value = v; o.connect(q); q.connect(g); o.start(t); o.stop(t + len + .05); } };
const lineNote = () => { const now = performance.now(); if (now - music.at < 95) return; music.at = now; const i = music.i = (music.i ?? -1) + 1, k = Math.floor(step / last() * 8) + [0, 2, 1, 3, 2, 4, 1, 2][i % 8]; pluck(root() + 12 * Math.floor(k / 5) + [0, 2, 4, 7, 9][k % 5], 0, .42); };
const chord = () => [0, 7, 12, 16, 19, 24].forEach((d, i) => pluck(root() + d, i * .1, .4, 2.6));
addEventListener('pointerdown', wake, true); addEventListener('keydown', wake, true);
const soundLabel = () => { $('sound').textContent = music.on ? 'Notes on' : 'Notes off'; $('sound').setAttribute('aria-pressed', music.on); };
$('sound').onclick = () => { music.on = !music.on; store.set('sound', music.on); soundLabel(); if (music.on) { wake(); setTimeout(() => pluck(root() + 12), 80); } }; soundLabel();

/* ---------- the colour of the sheet, and the wire ---------- */
let hue = 40;
const hueDeg = (c, id) => { if (c && c !== 'x') return parseInt(c, 36) * 10 + 5; let h = 0; for (const x of id) h = (h * 31 + x.charCodeAt(0)) % 36; return h * 10 + 5; };
const setHue = h => { hue = h; document.documentElement.style.setProperty('--h', h); };
const r1 = v => Math.round(v * 10) / 10;
/* the wire of the pad is the timeline: a hole for every step, and a loop of wire through each one that is drawn. Long drawings share a loop between a few steps */
function scrub() {
  const s = $('scrub').firstElementChild, w = $('scrub').clientWidth; if (!draw || !w) return; const n = last(), m = Math.min(n, Math.floor((w - 24) / 13)), at = Math.min(m - 1, Math.floor((step - 1) / Math.max(1, n - 1) * (m - 1) + 1e-6)), gap = (w - 24) / m, k = Math.min(1.35, Math.max(1, gap / 16)); let d = '';
  for (let i = 0; i < m; i++) { const x = r1(12 + gap * (i + .5)); d += `<rect class="hole" x="${r1(x - 3 * k)}" y="${27 - 3.5 * k}" width="${6 * k}" height="${7 * k}" rx="1"/>`; if (i <= at) for (const o of [-1.7 * k, 1.7 * k]) d += `<path class="loop${i === at ? ' here' : ''}" d="M${r1(x + o)} 27C${r1(x + o - 7 * k)} 18 ${r1(x + o - 6 * k)} -9 ${r1(x + o + .5)} -9S${r1(x + o + 5 * k)} 4 ${r1(x + o + 3 * k)} 9"/>`; }
  s.innerHTML = d;
}
new ResizeObserver(() => { scrub(); lay(); }).observe($('top'));

/* ---------- player ---------- */
let live = null, item = null, view = 0, draw = null, step = 1, playing = false, raf = 0, timer = 0, mine = [], done = new Set([].concat(store.get('done', [])).filter(k => typeof k === 'string')), turn = 0;
const opt = { colour: false, guides: true, trace: false, only: false }, last = () => draw.steps.length + 1;   /* the extra step is the finished, coloured drawing */
const ICON = { play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1v14l11-7z"/></svg>', pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1h4v14H3zM9 1h4v14H9z"/></svg>' };
const paint = c => c[0] === '@' ? `url(#s${c.slice(1)})` : c, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* a word on the paper while a drawing is on its way, or when it did not arrive */
const waiting = (s, again) => { const w = $('wait'); w.hidden = !s; w.textContent = s; $('stage').style.opacity = s ? .15 : ''; if (again) { const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Try again'; b.onclick = again; w.append(document.createElement('br'), b); } };
let tied = [];   /* work asked for by the drawing on the page. The next drawing cancels what has not started */
const tie = p => { tied.push(p); return p; };
async function load(f, v = 0, at = 1, go = false) {
  const my = ++turn; stop(); live = null; tied.splice(0).forEach(p => p.drop()); const slow = setTimeout(() => my === turn && waiting('Getting the drawing…'), 500); let d; try { if (f.own) { if (!f.data) f.now = true; await lines(f); } d = await tie(crew.ask({ job: 'drawing', r: refOf(f, v) }, () => -1e9, true)); } catch (e) { console.error(e); clearTimeout(slow); if (my !== turn) return; if (f.own) { waiting(''); told(SORRY); } else waiting(`“${f.n}” did not load. Check your internet connection.`, () => load(f, v, at, go)); return false; } clearTimeout(slow); if (my !== turn) return; waiting('');
  const other = !item || item.id !== f.id; item = f; view = v; draw = d; mine = []; music.i = -1; setHue(hueDeg(f.c, f.id));
  const wide = d.W > d.H; $('stage').setAttribute('viewBox', `0 0 ${d.W} ${d.H}`); $('paper').classList.toggle('wide', wide); $('paper').style.aspectRatio = d.W * 4 === d.H * 5 || d.W * 5 === d.H * 4 ? '' : `${d.W}/${d.H}`; $('paper').classList.toggle('scene', f.k === 'scene' || /^(city|nature|mix|sunrise|sunset|ocean|winter|spring|summer|fall|campfire|camping|christian)-/.test(f.id));
  $('defs').innerHTML = d.grads.map((g, i) => `<radialGradient id="s${i}" gradientUnits="userSpaceOnUse" cx="${g.x}" cy="${g.y}" r="${g.r}">${g.c.map((c, k) => `<stop offset="${k / (g.c.length - 1)}" stop-color="${c}"/>`).join('')}</radialGradient>`).join('') + d.clips.map((c, i) => `<clipPath id="sc${i}"><path d="${c}"/></clipPath>`).join('');
  $('fills').innerHTML = d.fills.map((q, i) => `<path d="${q.d}"${q.e ? ' fill-rule="evenodd"' : ''}${q.k >= 0 ? ` clip-path="url(#sc${q.k})"` : ''} style="fill:${paint(q.c)};--d:${r1(i / d.fills.length * 1.1)}s"/>`).join('');
  $('lines').innerHTML = d.steps.map(s => `<g class="${s.guide ? 'guide' : ''}">${s.lines.map(l => `<path d="${l.d}"${l.w === 1 ? '' : ` style="stroke-width:${(2.6 * l.w).toFixed(2)}"`}/>`).join('')}</g>`).join('');
  const N = $('name'); N.textContent = f.n; N.className = f.n.length > 34 ? 'xl' : f.n.length > 17 ? 'long' : ''; $('latin').textContent = f.l || ''; $('tip').textContent = d.tip; $('guides').hidden = !d.steps.some(s => s.guide); $('mixer').hidden = !f.mix; $('mineOpts').hidden = !f.own; if (f.own) { $('detail').value = f.detail; $('drop').hidden = f.url; } if (f.mix) $('theme').value = f.mix.wish || '';
  $('bar').max = last(); $('stage').setAttribute('aria-label', `Line drawing: ${f.n}${d.views ? ', ' + d.views[v] : ''}`);
  step = Math.max(1, Math.min(at > 0 && at < 1 ? Math.ceil(d.steps.length * at) : at, last())); versions(other); reel(my); drawMine(); show(); store.set('last', keyOf(f, v)); store.set('lastref', f.own ? null : { ...f, v });
  document.querySelectorAll('#wall .open').forEach(b => b.classList.remove('open')); wall.live.get(f.id)?.classList.add('open'); if (go) play(); return true;
}
/* paint the page as it should look at the current step */
function show(animate = false) {
  cancelAnimationFrame(raf); const end = step === last(); if (!animate || end) tool.away(); const G = $('lines').children;
  for (let i = 0; i < G.length; i++) { const g = G[i], hide = i >= step || (g.classList.contains('guide') && (end || !opt.guides)); g.style.display = hide ? 'none' : ''; g.classList.toggle('now', i === step - 1); if (g.live) { g.live = 0; for (const p of g.children) { p.style.strokeDasharray = p.style.strokeDashoffset = p.style.visibility = ''; } } }
  const was = $('top').classList.contains('done'); $('top').classList.toggle('done', end); $('fills').classList.toggle('on', end || opt.colour); $('stage').classList.toggle('trace', opt.trace); $('stage').classList.toggle('mine', opt.trace && opt.only);
  const s = draw.steps[step - 1], word = unit(item);
  $('count').textContent = end ? `All ${last() - 1} ${word.toLowerCase()}s done` : `${word} ${step} of ${last() - 1}`;
  $('say').textContent = end ? 'Color it in' : s.say; $('say').className = !end && s.say.length > 30 ? 'long' : '';
  $('hint').textContent = end ? item.k === 'animal' ? 'Finished! Now try another version.' : `Your ${ONE[item.k]} is finished! Try it again from memory.` : s.hint;
  $('bar').value = step; $('bar').setAttribute('aria-valuetext', end ? 'Finished' : `${word} ${step}: ${s.say}`); scrub(); $('prev').disabled = step <= 1; $('next').disabled = end; playLabel(); frame();
  if (end) { const key = keyOf(item, view); if (!done.has(key)) { done.add(key); store.set('done', [...done]); ticks(); } if (animate && !was) party(); }
  return animate && !end ? trail(G[step - 1], s) : 0;
}
/* the pencil or pen. Its tip follows the line; between lines it lifts off the paper and glides over */
const tool = {
  x: 200, y: 200,
  put(x, y, lift = 0, wob = 0) { this.x = x; this.y = y; const a = 34 + (x / (draw ? draw.W : 400) - .5) * 14 + wob; $('held').setAttribute('transform', `translate(${r1(x)} ${r1(y - lift)}) rotate(${r1(a)})`); $('shade').setAttribute('transform', `translate(${r1(x + lift * .7)} ${r1(y + lift * .2)}) rotate(${r1(a + 15)})`); },
  here() { return !$('pencil').classList.contains('off'); }, come() { $('pencil').classList.remove('off'); }, away() { $('pencil').classList.add('off'); },
  pick(k) { $('stage').classList.toggle('pen', k === 'pen'); $('stage').classList.toggle('none', k === 'none'); $('tool').value = k; }
};
tool.pick(store.get('tool', 'pencil')); $('tool').onchange = e => { store.set('tool', e.target.value); tool.pick(e.target.value); };
/* draw the new line stroke by stroke; returns how long it takes */
function trail(g, s) {
  const speed = +$('speed').value, L = s.lines.reduce((a, l) => a + l.l, 0) || 1, P = [...g.children], n = P.length, ms = Math.min(isTech(item) ? 8000 : n > 40 ? 5000 : 2400, Math.max(260, L * 2.1)) / speed;
  if (g.style.display === 'none') { tool.away(); lineNote(); return calm.matches ? 500 / speed : 0; }
  const len = P.map(p => p.getTotalLength() || .1), spot = (i, q) => P[i].getPointAtLength(len[i] * q), guide = !opt.trace; if (!guide) tool.away();
  if (calm.matches) { if (guide) { const e = spot(n - 1, 1); tool.put(e.x, e.y); tool.come(); } lineNote(); return 500 / speed; }
  /* when each stroke starts, and the hop through the air before it */
  let end = 0, from = guide && tool.here() ? [tool.x, tool.y] : null; const begin = [], hop = [], took = [];
  P.forEach((p, i) => { const a = spot(i, 0), gap = from ? Math.hypot(a.x - from[0], a.y - from[1]) : 0; hop[i] = !from ? 220 / speed : gap > 5 && (n <= 14 || !i) ? Math.min(420, 110 + gap * 1.1) / Math.max(1, speed) : 0; begin[i] = end; took[i] = s.lines[i].l / L * ms; end += hop[i] + took[i]; const z = n <= 14 ? spot(i, 1) : a; from = [z.x, z.y]; });
  g.live = 1; P.forEach((p, i) => { if (!s.lines[i].dot) { p.style.strokeDasharray = `${len[i]} ${len[i] + 9}`; p.style.strokeDashoffset = len[i]; } p.style.visibility = 'hidden'; });
  const t0 = performance.now(), first = spot(0, 0); let on = 0, was = [tool.x, tool.y], off = [0, 0], since = 0;
  if (guide && !tool.here()) { tool.put(first.x, first.y); was = [first.x, first.y]; tool.come(); } lineNote();
  const tick = now => {
    const t = now - t0, old = on; while (on < n - 1 && t >= begin[on + 1]) { P[on].style.strokeDasharray = P[on].style.visibility = ''; on++; if (n <= 60 || on % 6 === 0) lineNote(); }
    if (on !== old) was = [tool.x, tool.y];
    const p = P[on], u = t - begin[on], q = Math.max(0, Math.min(1, (u - hop[on]) / (took[on] || 1)));
    if (u < hop[on]) { const a = spot(on, 0), e = u / hop[on], k = e * e * (3 - 2 * e); if (guide) tool.put(was[0] + (a.x - was[0]) * k, was[1] + (a.y - was[1]) * k, Math.sin(Math.PI * e) * Math.min(22, Math.hypot(a.x - was[0], a.y - was[1]) * .16)); }
    else {
      p.style.visibility = ''; if (!s.lines[on].dot) p.style.strokeDashoffset = len[on] * (1 - q);
      if (guide) { const c = spot(on, q); if (on !== old && !hop[on]) { off = [was[0] - c.x, was[1] - c.y]; since = now; } const k = Math.exp((since - now) / 45), w = Math.min(1, len[on] / 40); tool.put(c.x + off[0] * k, c.y + off[1] * k, 0, Math.sin(now / 95) * 1.6 * w); }
    }
    if (t < end) raf = requestAnimationFrame(tick); else { P.forEach(p => { p.style.strokeDasharray = p.style.strokeDashoffset = p.style.visibility = ''; }); if (guide) { const c = spot(n - 1, 1); tool.put(c.x, c.y, playing ? 0 : 7); } }
  };
  raf = requestAnimationFrame(tick); return end;
}
/* the finish: the chord, and pencil strokes flying out in the drawing's colours (the colour flood is in the style sheet) */
let bang = 0;
function party() {
  chord(); if (calm.matches) return; const c = $('burst'), b = c.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1); c.width = b.width * k; c.height = b.height * k; const x = c.getContext('2d'), X = c.width / 2, Y = c.height / 2, R = Math.min(X, Y), my = ++bang, at = turn, t0 = performance.now();
  const S = Array.from({ length: 46 }, (_, i) => ({ a: i / 46 * 6.283 + Math.random() * .1, r: .5 + Math.random() * .1, go: .14 + Math.random() * .22, len: .05 + Math.random() * .07, h: hue + [0, 180, 40, -40, 150][i % 5], w: (3 + Math.random() * 5) * k }));
  const tick = now => { if (my !== bang) return; const t = (now - t0) / 1000; x.clearRect(0, 0, c.width, c.height); if (t > 1 || at !== turn) { c.width = c.height = 1; return; } const e = 1 - (1 - t) ** 3; for (const s of S) { const r = R * (s.r + s.go * e), l = R * s.len * Math.sin(Math.PI * Math.min(1, t * 1.02)); x.strokeStyle = `oklch(.68 .19 ${s.h})`; x.lineWidth = s.w; x.lineCap = 'round'; x.beginPath(); x.moveTo(X + Math.cos(s.a) * r, Y + Math.sin(s.a) * r); x.lineTo(X + Math.cos(s.a) * (r + l), Y + Math.sin(s.a) * (r + l)); x.stroke(); } requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
function playLabel() { $('play').innerHTML = playing ? ICON.pause + 'Pause' : ICON.play + (draw && step === last() ? 'Watch again' : 'Play'); }
function stop() { playing = false; clearTimeout(timer); cancelAnimationFrame(raf); if (draw) playLabel(); }
/* a page nobody can see does not draw or play notes. It carries on when it is looked at again */
let away = false; document.addEventListener('visibilitychange', () => { if (document.hidden) { if (playing) { stop(); away = true; } if (music.c?.state === 'running') music.c.suspend().catch(() => { }); } else if (away) { away = false; if (draw) play(); } });
function play() { if (document.hidden) { away = true; return; } away = false; if (step === last()) step = 1; playing = true; music.i = -1; const run = () => { const ms = show(true); if (step === last()) return stop(); timer = setTimeout(() => { step++; run(); }, ms + 260 / +$('speed').value); }; run(); }
function go(n, animate = true) { if (!draw) return; const fwd = n > step; stop(); away = false; step = Math.max(1, Math.min(last(), n)); show(animate && fwd); }

$('prev').onclick = () => go(step - 1); $('next').onclick = () => go(step + 1); $('play').onclick = () => { if (!draw) return; if (playing) { stop(); show(); } else play(); }; $('bar').oninput = e => go(+e.target.value, false);
for (const k of ['colour', 'guides', 'trace', 'only']) $(k).onclick = () => { opt[k] = !opt[k]; $(k).setAttribute('aria-pressed', opt[k]); if (k === 'trace') { $('traceOpts').hidden = !opt.trace; if (opt.trace) { stop(); tool.away(); } } if (!draw) return; if (!playing) show(); else $('fills').classList.toggle('on', opt.colour); };
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); go(step + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); go(step - 1); } else if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); $('play').click(); }
});

/* every stage as a small picture, painted as one long sheet */
const GAP = 9;
async function reel(my) {
  const wide = draw.W > draw.H, w = wide ? 116 : 88, h = wide ? 93 : 110, n = last(), R = $('reel'), k = Math.min(2, devicePixelRatio || 1, 15500 / ((w + GAP) * n)), W = Math.round(w * k), H = Math.round(h * k), G = Math.round(GAP * k);
  R.style.cssText = `width:${(w + GAP) * n - GAP}px;--fw:${w}px;--fh:${h}px`; R.innerHTML = draw.steps.map((s, i) => `<button data-n="${i + 1}" style="left:${i * (w + GAP)}px" aria-label="${unit(item)} ${i + 1}: ${esc(s.say)}">${i + 1}</button>`).join('') + `<button data-n="${n}" style="left:${(n - 1) * (w + GAP)}px" aria-label="Finished"></button>`; $('strip').scrollLeft = 0;
  let b; try { b = await tie(crew.ask({ job: 'strip', r: refOf(item, view), w: W, h: H, top: Math.round(11 * k), gap: G, now: getComputedStyle($('held').querySelector('.body')).fill || '#ef3e6d' }, () => -1e8, true)); } catch { return; } if (my !== turn) return free(b);
  const c = canvas(b); c.style.width = `${(W + G) * n / k}px`; R.prepend(c);
}
function frame() { const B = $('reel').querySelectorAll('button'), was = $('reel').querySelector('[aria-current]'), b = B[step - 1]; if (was && was !== b) was.removeAttribute('aria-current'); if (!b) return; b.setAttribute('aria-current', true); const S = $('strip'); S.scrollTo({ left: b.offsetLeft - S.clientWidth / 2 + b.offsetWidth / 2, behavior: calm.matches ? 'auto' : 'smooth' }); }
$('reel').onclick = e => { const b = e.target.closest('button'); if (b) go(+b.dataset.n); };
const canvas = b => { if (b instanceof HTMLCanvasElement) return b; if (b.transferToImageBitmap) b = b.transferToImageBitmap(); const c = document.createElement('canvas'); c.width = b.width; c.height = b.height; const x = c.getContext('bitmaprenderer'); if (x) x.transferFromImageBitmap(b); else c.getContext('2d').drawImage(b, 0, 0); return c; };

/* the five versions of an animal */
let views = [];
function versions(fresh) {
  if (fresh) views.splice(0).forEach(p => p.drop());
  $('versions').hidden = !draw.views; if (!draw.views) return;
  if (fresh) { $('vlist').innerHTML = draw.views.map((w, v) => `<button data-v="${v}"><canvas width="10" height="8"></canvas>${esc(w)}</button>`).join(''); [...$('vlist').children].forEach((b, v) => { const p = crew.ask({ job: 'thumb', r: refOf(item, v), w: 220, h: 176 }, () => -1e7); views.push(p); p.then(im => b.isConnected ? b.firstChild.replaceWith(canvas(im)) : free(im), () => { }); }); }
  ticks();
}
$('vlist').onclick = e => { const b = e.target.closest('button'); if (b) open(item, +b.dataset.v, false); };
function ticks() { if (item?.k === 'animal') [...$('vlist').children].forEach((b, v) => { b.setAttribute('aria-pressed', v === view); b.classList.toggle('ok', done.has(keyOf(item, v))); }); wall.live.forEach((b, id) => b.classList.toggle('ok', keysOf(b.f).every(k => done.has(k)))); }

/* ---------- drawing on top ---------- */
const pathOf = P => 'M' + P.map(p => p.join(' ')).join('L') + (P.length === 1 ? 'l.1 .1' : '');
function drawMine() { live = null; $('mine').innerHTML = mine.map(P => `<path d="${pathOf(P)}"/>`).join(''); }
const spot = e => { const b = $('stage').getBoundingClientRect(); return [r1((e.clientX - b.left) / b.width * draw.W), r1((e.clientY - b.top) / b.height * draw.H)]; };
$('stage').addEventListener('pointerdown', e => { if (!opt.trace || e.button || !draw || live) return; e.preventDefault(); stop(); const P = [spot(e)]; mine.push(P); try { $('stage').setPointerCapture(e.pointerId); } catch { } const p = document.createElementNS(NS, 'path'); p.setAttribute('d', pathOf(P)); $('mine').append(p); live = { P, p, id: e.pointerId, d: 'M' + P[0].join(' '), due: 0 }; });
$('stage').addEventListener('pointermove', e => { const L = live; if (!L || e.pointerId !== L.id) return; const all = e.getCoalescedEvents?.() || []; for (const q of all.length ? all : [e]) { const a = spot(q), b = L.P[L.P.length - 1]; if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) < .8) continue; L.P.push(a); L.d += 'L' + a.join(' '); } if (!L.due) L.due = requestAnimationFrame(() => { L.due = 0; if (L.P.length > 1) L.p.setAttribute('d', L.d); }); });
for (const n of ['pointerup', 'pointercancel']) $('stage').addEventListener(n, e => { if (live && e.pointerId === live.id) live = null; });
$('undo').onclick = () => { mine.pop(); drawMine(); }; $('clear').onclick = () => { mine = []; drawMine(); };

/* ---------- gallery: tiles on the front, then one pack at a time. Only the cards on screen exist ---------- */
let G = [], ITEMS = [], byId = new Map(), pack = -1, group = '';
const wall = { L: [], live: new Map(), kept: new Map(), cols: 1, w: 0, h: 0, th: 0 };
/* the index: every category under a heading. A category that is not named here goes under the last one */
const INDEX = [
  ['Animals', 'Animals|Showpiece animals|Dogs|Cats|Cat line drawings|Horses|Farm animals|Baby animals|Birds|Birds in flight|Butterflies and moths|Bugs and spiders|Fish|Coral reef fish|Reptiles and frogs|Goofy sea friends|Dinosaurs|Animal eyes|Animal tracks|Animal skeletons|Plush animals|Plush toys'],
  ['Just for fun', 'Funny|Funnier|Fun drawings|Surreal ink|Cartoon skulls|Fun things to draw|Stick comics|Illusions and mazes'],
  ['People and stories', 'People|Portraits|Realistic face guide|Facial expressions|Human eyes|Noses, mouths and ears|Hairstyles|Hands|Feet and shoes|Body poses|Dancers|Athletes|Christian|Mermaids and fairies|Dragons and unicorns|Monsters|Robots|Pirates'],
  ['Flowers and trees', 'Flowers|Showpiece flowers|Wildflowers|Leaves|Trees|Forest|Garden|Mushrooms|Houseplants|Cacti and succulents|Herbs and vegetables'],
  ['Outdoors', 'Landscapes|Mountains|Waterfalls|Deserts|Naturescapes|Nature scenes|Nature line drawings|River scenes|Ocean drawings|Camping|Sunrises|Sunsets|Spring|Summer|Fall|Winter|Weather|Sun and moon|Space'],
  ['Places and machines', 'Cityscapes|City skylines|Famous landmarks|Houses|Buildings|Castles|Barns|Lighthouses|Bridges|Doors and windows|Vehicles|Technical drawings|Pipes and valves'],
  ['Food', 'Food|Showpiece food|Sweets|Fruit and veg|Plush fruit and veg'],
  ['Things', 'Around the house|Showpiece household|Toys|Clothes|Jewelry|Instruments|Sports gear|Tools'],
  ['Holidays and hearts', 'Christmas|Halloween|Holidays|Greeting cards|Hearts|Stars'],
  ['Slow and relaxing', 'Relaxing drawings|Hippy drawings|Psychedelic|Mandalas|Stained glass|Two lines|Three lines|Five lines'],
  ['The world', 'Countries and flags|US states|Geography'],
  ['Science and school', 'Biology|Chemistry|Physics|Astronomy|Educational diagrams|Visual tools'],
  ['Art through history', 'Ancient art|Medieval and world art|Renaissance to Rococo|Nineteenth century art|Modern art|Tribal symbols|Art styles'],
  ['Letters and signs', 'Alphabets|Graffiti|Everyday signs|Arrows and shapes|Maths and numbers|Games and faces'],
  ['Learn a technique', '2D shapes|3D|Showpiece shapes|Perspective']
];
{
  const spot = new Map(INDEX.flatMap(([, L], i) => L.split('|').map((n, j) => [n, [i, j]]))), rows = INDEX.map(() => []); SHELF.forEach((t, i) => { const [a, j] = spot.get(t.name) || [INDEX.length - 1, 99 + i]; rows[a].push([j, i, t]); });
  const entry = (k, n, c, img) => `<button data-t="${k}"><img src="${img}" alt="" loading="lazy" decoding="async"><b>${n}</b><small>${c}</small></button>`, drawer = (n, L) => `<section class="drawer"><h3>${n}</h3><div class="row">${L}</div></section>`;
  $('tiles').innerHTML = drawer('Make your own', entry('mix', 'Make a scene', 'A new one every time', 'scene-cover.svg') + entry('mine', 'My pictures', 'Import your own', 'mine-cover.svg') + entry('any', 'Surprise me', 'Any one of them', 'built/cover-dragons-and-unicorns.svg')) + rows.map((L, a) => drawer(INDEX[a][0], L.sort((p, q) => p[0] - q[0]).map(([, i, t]) => entry(i, t.name, t.n.toLocaleString(), 'built/' + t.cover)).join(''))).join('');
}
/* the last tile is the visitor's own: imported pictures and the ones in the folder my-pictures */
const MINE = SHELF.push({ name: 'My pictures', n: 0 }) - 1;
function lay() {
  const W = $('wall').clientWidth; if (!W) return; const gap = W < 700 ? 16 : 28, min = W < 700 ? 148 : 160, cols = Math.max(2, Math.floor((W + gap) / (min + gap))), w = (W - gap * (cols - 1)) / cols, th = Math.round(w), h = th + 72;
  if (w !== wall.w || cols !== wall.cols) { Object.assign(wall, { w, cols, th, h, gap }); wall.live.forEach(b => { b.job?.drop(); b.remove(); }); wall.live.clear(); } look();
}
let due = 0; const look = () => { if (!due) due = requestAnimationFrame(() => { due = 0; cards(); }); };
addEventListener('scroll', look, { passive: true }); addEventListener('resize', look);
function cards() {
  const { L, cols, w, h, gap, th } = wall, el = $('wall'); if (!w || !L.length) { wall.live.forEach(b => { b.job?.drop(); b.remove(); }); wall.live.clear(); el.style.height = 0; return; }
  const H = h + gap; el.style.height = `${Math.ceil(L.length / cols) * H - gap}px`; const top = -el.getBoundingClientRect().top, V = innerHeight, a = Math.max(0, Math.floor((top - V * .7) / H)) * cols, z = Math.min(L.length, Math.ceil((top + V * 1.8) / H) * cols), want = new Set(); wall.mid = (top + V / 2) / H;
  for (let i = a; i < z; i++) want.add(L[i].id); wall.live.forEach((b, id) => { if (!want.has(id) && b !== document.activeElement) { b.job?.drop(); b.remove(); wall.live.delete(id); } });
  const add = document.createDocumentFragment(); for (let i = a; i < z; i++) { const f = L[i]; let b = wall.live.get(f.id); if (!b) { b = card(f); wall.live.set(f.id, b); add.append(b); } b.row = Math.floor(i / cols); b.style.cssText = `width:${w}px;height:${h}px;transform:translate(${(i % cols) * (w + gap)}px,${b.row * H}px);`; b.firstChild.style.height = `${th}px`; } el.append(add);
}
/* a picture of your own has to be turned into lines first, which takes about a second. It waits until the scrolling has settled, takes its turn with the other cards, and is dropped when it is scrolled away */
function slowly(f, ask, rank) {
  let gone = false, t; const p = new Promise((ok, no) => { t = setTimeout(() => { f.rank = rank; lines(f).then(() => gone ? new Promise(() => { }) : ask()).then(ok, no); }, f.data ? 0 : 180); });
  p.drop = () => { gone = true; clearTimeout(t); if (f.rank === rank) f.rank = null; if (!f.now && f.trace?.drop()) f.busy = f.trace = null; }; return p;
}
function card(f) {
  const b = document.createElement('button'), n = f.s.split(','); b.f = f; b.innerHTML = `<span class="cv"></span><b>${esc(f.n)}</b><small>${f.own ? f.url ? 'From the folder' : 'Imported by you' : f.k === 'animal' ? 'Five versions' : `${n[0]} ${unit(f).toLowerCase()}${n[0] === '1' ? '' : 's'}, ${LEVEL[f.d[0]].toLowerCase()}`}</small>`; b.className = (keysOf(f).every(k => done.has(k)) ? 'ok ' : '') + (item && item.id === f.id ? 'open' : '');
  const had = wall.kept.get(f.id); if (had) { wall.kept.delete(f.id); wall.kept.set(f.id, had); b.firstChild.append(had); return b; }
  const k = Math.min(2, devicePixelRatio || 1), ask = () => crew.ask({ job: 'thumb', r: refOf(f), w: Math.round(wall.w * k), h: Math.round(wall.th * k) }, () => Math.abs((b.row ?? 0) - wall.mid + .5)), job = b.job = f.own ? slowly(f, ask, () => Math.abs((b.row ?? 0) - wall.mid + .5)) : ask();
  job.then(p => { b.job = null; const c = canvas(p); b.firstChild.append(c); wall.kept.set(f.id, c); if (wall.kept.size > (Math.min(screen.width, screen.height) < 700 ? 60 : 140)) wall.kept.delete(wall.kept.keys().next().value); }, () => { b.job = null; }); return b;
}
/* best matches first: the exact name or sign, then names that start with it, then whole words, then anything */
const words = f => f.q || (f.q = `${f.n}  ${f.l}  ${G[f.g].s} ${SHELF[f.t].name}`.toLowerCase());
const score = (f, q) => { const w = words(f), i = w.indexOf(q); if (i < 0) return 9; const n = f.n.toLowerCase(); if (n === q || f.l.split(/\s+/)[0].toLowerCase() === q) return 0; if ((' ' + n + ' ').includes(` ${q} `)) return 1; if (n.startsWith(q)) return 3; return n.includes(q) ? (n.includes(' ' + q) ? 4 : 5) : 6; };
function filter() {
  const q = $('q').value.trim().toLowerCase(), lv = $('level').value, front = pack < 0 && !q && !lv; $('level').classList.toggle('set', !!lv); $('tiles').hidden = !front; $('back').hidden = pack < 0 && !q && !lv;
  let L = []; if (!front) { L = ITEMS.filter(f => (pack < 0 || f.t === pack) && (!group || G[f.g].g === group) && (!lv || f.d.includes(lv))); if (q) { L.forEach(f => f.z = score(f, q)); L = L.filter(f => f.z < 9).sort((a, b) => a.z - b.z || a.n.length - b.n.length); } }
  wall.L = L; wall.live.forEach(b => { b.job?.drop(); b.remove(); }); wall.live.clear(); empty(!front && !L.length && !!ITEMS.length, q, lv); const n = L.reduce((a, f) => a + (f.k === 'animal' ? 5 : 1), 0);
  $('pick').textContent = pack >= 0 ? SHELF[pack].name : q ? `Found for “${$('q').value.trim()}”` : lv ? `${LEVEL[lv]} drawings` : 'All the drawings';
  const ok = L.reduce((a, f) => a + keysOf(f).filter(k => done.has(k)).length, 0); $('prog').textContent = front ? '' : `${n.toLocaleString()} drawing${n === 1 ? '' : 's'}${ok ? `, ${ok} finished` : ''}`; lay();
}
/* nothing to show: say why, and offer the way out */
function empty(on, q, lv) {
  const N = $('none'); N.hidden = !on; if (!on) return; const typed = $('q').value.trim(), at = pack >= 0 ? SHELF[pack].name : ''; N.innerHTML = '<p></p>'; const add = (s, f) => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = s; b.onclick = f; N.append(b); };
  N.firstChild.textContent = !q && pack === MINE ? 'No pictures here yet. Import one and Harmony works out how to draw it, line by line.' : `${lv ? `No “${LEVEL[lv].toLowerCase()}” drawings` : 'No drawings'}${q ? ` called “${typed}”` : ''}${at ? ` in ${at}` : ''}. ${q ? 'Try one short word, like “cat”.' : ''}`;
  if (q && pack >= 0) add('Search every category instead', () => { pack = -1; group = ''; $('groups').innerHTML = ''; filter(); }); if (lv) add('Show any difficulty', () => { $('level').value = ''; filter(); }); if (q) add('Clear the search', () => { $('q').value = ''; filter(); $('q').focus(); });
}
function enter(t) {
  clearTimeout(typing);
  pack = t; group = ''; $('q').value = ''; $('q').placeholder = t < 0 ? 'Search, like lion or tulip' : `Search ${SHELF[t].name.toLowerCase()}`; const L = t < 0 ? [] : G.filter(g => g.t === t);
  $('groups').innerHTML = t === MINE ? '<button class="btn main" data-g="+">Import image</button>' : L.length > 1 ? [['', 'All'], ...L.map(g => [g.g, g.s])].map(([g, s]) => `<button class="btn" data-g="${esc(g)}" aria-pressed="${!g}">${esc(s)}</button>`).join('') : ''; filter(); $('gallery').scrollIntoView({ behavior: 'auto' }); $('pick').focus({ preventScroll: true });
}
$('tiles').onclick = e => { const b = e.target.closest('button'); if (!b) return; b.dataset.t === 'any' ? surprise() : b.dataset.t === 'mix' ? scenery() : b.dataset.t === 'mine' ? enter(MINE) : enter(+b.dataset.t); };
$('groups').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.g === '+') return $('file').click(); group = b.dataset.g; [...$('groups').children].forEach(x => x.setAttribute('aria-pressed', x === b)); filter(); };
$('back').onclick = () => { $('level').value = ''; enter(-1); }; let typing = 0; const sift = () => { clearTimeout(typing); filter(); const g = $('find').getBoundingClientRect().top; if (g < 4) $('gallery').scrollIntoView(); }; $('level').onchange = sift; $('q').oninput = () => { clearTimeout(typing); typing = setTimeout(sift, 120); };
$('wall').onclick = e => { const b = e.target.closest('button'); if (b) { const K = keysOf(b.f), v = K.findIndex(k => !done.has(k)); open(b.f, Math.max(0, v)); } };
const surprise = () => { const L = (wall.L.length > 1 && !$('wall').hidden && scrollY > $('top').offsetHeight * .7 ? wall.L : ITEMS).filter(f => f !== item && !f.own); if (!L.length) return; /* pick a pack first, so the big alphabets do not take over */ const T = [...new Set(L.map(f => f.t))], t = T[Math.floor(Math.random() * T.length)], P = L.filter(f => f.t === t), f = P[Math.floor(Math.random() * P.length)]; open(f, f.k === 'animal' ? Math.floor(Math.random() * 5) : 0); };
$('lucky').onclick = surprise; document.querySelector('.browse').onclick = e => { e.preventDefault(); if (pack >= 0 || $('q').value) enter(-1); $('gallery').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }); };

/* ---------- scenes: things that belong together, on a background that suits them ---------- */
const mixer = (() => { let p; return () => p || (p = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'scene.js'; s.onload = () => { $('theme').innerHTML = '<option value="">Any theme</option>' + SCENE.themes.map(t => `<option value="${t.id}">${t.name}</option>`).join(''); ok(SCENE); }; s.onerror = () => { p = null; s.remove(); no(Error('scene.js did not load')); }; document.head.append(s); })); })();
const mixed = (id, seed, wish) => { const m = SCENE.pick(id, seed, ITEMS); return m && Object.assign(m, { wish }) && { n: `${m.name} scene`, l: '', s: '', d: '2', c: m.back.own ? { sea: 'm', space: 's', spooky: 't', kitchen: 'f', room: '5', party: '0', stage: 'v', shop: '6', xmas: '2' }[m.back.own] : byId.get(m.back.id)?.c || 'c', id: `mix-${id}-${seed}`, p: 'mix', k: 'flower', mix: m }; };
async function scenery(wish = '') { const b = $('scene'); b.disabled = true; try { const S = await mixer(); await listed; const L = S.themes.filter(t => t.id !== item?.mix?.theme), id = wish || L[Math.floor(Math.random() * L.length)].id, f = mixed(id, 1 + Math.floor(Math.random() * 99999), wish); if (f) open(f); } catch (e) { console.warn(e); told(OFFLINE); } finally { b.disabled = false; } }
$('scene').onclick = () => scenery(); $('again').onclick = () => scenery($('theme').value); $('theme').onchange = e => scenery(e.target.value);

/* ---------- the flipbook at the top. The moving picture shows a page of every kind; this flips through every single drawing, live ---------- */
const FLIPSAY = `Every one of the ${TOTAL.toLocaleString()} drawings, or just one category.`; $('flipSay').textContent = FLIPSAY;
const flip = (() => {
  let P = [], at = 0, on = false, held = false, desk = null, X = null, born = 0, raf = 0, air = [], shown = null, opening = false, dirty = true, seen = true, bin = []; const pics = new Map();
  /* old pages give their memory back as soon as they are neither on the book nor in the air */
  const sweep = () => { bin = bin.filter(im => { if (im === shown || air.some(a => a.im === im)) return true; free(im); return false; }); }, toss = q => { q.gone = true; if (q.im === null) q.job.drop?.(); else if (q.im) bin.push(q.im); }, tossAll = () => { pics.forEach(toss); pics.clear(); };
  const label = i => { const [f, v] = P[i]; return f.n; };
  const get = i => { let q = pics.get(i); if (q) return q; const [f, v] = P[i], wide = f.k === 'animal' || f.k === 'scene'; q = { im: null }; q.job = crew.ask({ job: 'thumb', r: refOf(f, v), w: wide ? 500 : 400, h: wide ? 400 : 500 }, () => -5e6 + Math.max(0, i - at)); q.job.then(im => { if (q.gone) free(im); else q.im = im; }, () => q.im = false); pics.set(i, q); return q; };
  const ahead = () => { for (let i = at; i < Math.min(P.length, at + 14); i++) get(i); for (const [i, q] of pics) if (i < at - 4 || i > at + 16) { toss(q); pics.delete(i); } sweep(); };
  const paintBook = now => { X.setTransform(1.5, 0, 0, 1.5, 0, 0); X.drawImage(desk, 0, 0, FLIP.W, FLIP.H); FLIP.book(X, shown, air.map(a => [a.im, Math.min(1, (now - a.t) / a.d)]), at / Math.max(1, P.length - 1)); };
  const tell = () => { $('flipName').textContent = label(at); $('flipSay').textContent = `Page ${(at + 1).toLocaleString()} of ${P.length.toLocaleString()}${$('flipCat').value === '' ? '' : `, ${SHELF[+$('flipCat').value].name}`}`; $('flipAt').value = at; $('flipAt').setAttribute('aria-valuetext', label(at)); };
  /* the book is painted only when something on it moves, and never while it is off the screen. When nothing can change the loop stops */
  const run = () => { if (on && seen && !raf) raf = requestAnimationFrame(tick); }, stir = () => { dirty = true; run(); };
  const tick = now => {
    raf = 0; if (!on || !seen) return; const gap = +$('flipSpeed').value, flying = air.length; air = air.filter(a => now - a.t < a.d); if (air.length !== flying) dirty = true;
    if (!held && !document.hidden && now - born >= gap) { const n = shown === null ? at : at + 1, q = P[n] && get(n); if (!q) { held = true; $('flipPause').textContent = 'Play'; } else if (q.im !== null) { if (shown) air.push({ im: shown, t: now, d: Math.max(230, gap * 1.7) }); at = n; shown = q.im || null; born = now; dirty = true; tell(); ahead(); } }
    if (dirty || air.length) { dirty = false; paintBook(now); } if (!held || air.length) run();
  };
  if ('IntersectionObserver' in window) new IntersectionObserver(L => { seen = L[L.length - 1].isIntersecting; if (seen) stir(); }).observe($('flipLive'));
  const jump = async i => { at = Math.max(0, Math.min(P.length - 1, i)); air = []; tell(); ahead(); const me = at, q = get(at); await q.job.catch(() => { }); if (me === at && on && !q.gone) { shown = q.im || null; born = performance.now(); sweep(); stir(); } };
  /* the pages of the book: everything, one category, or one sub-category */
  const fill = () => { const c = $('flipCat').value, s = $('flipSub').value; P = ITEMS.filter(f => !f.own && (c === '' || f.t === +c) && (c === '' || s === '' || f.g === +s)).map((f, i) => [f, i]).sort((a, b) => a[0].t - b[0].t || a[1] - b[1]).flatMap(([f]) => f.k === 'animal' ? [0, 1, 2, 3, 4].map(v => [f, v]) : [[f, 0]]); at = Math.min(at, P.length - 1); $('flipAt').max = P.length - 1; };
  return {
    async pick() { await listed; at = 0; if (!on) return this.open(); tossAll(); shown = null; air = []; sweep(); fill(); this.hold(false); await jump(0); },
    async open() {
      if (on || opening) return; opening = true; const b = $('flipGo'); b.disabled = true; try { await Promise.all([listed, extra('flipbook.js')]); } catch (e) { console.warn(e); told(OFFLINE); return; } finally { b.disabled = false; opening = false; }
      /* in the order of the gallery, every version of every drawing */
      fill();
      if (!desk) { desk = document.createElement('canvas'); desk.width = FLIP.W * 1.5; desk.height = FLIP.H * 1.5; const d = desk.getContext('2d'); d.scale(1.5, 1.5); FLIP.desk(d); const c = $('flipLive'); c.width = desk.width; c.height = desk.height; X = c.getContext('2d'); }
      $('flipGif').parentElement.hidden = true; $('flipLive').hidden = false; $('flipBtns').hidden = true; $('flipCtl').hidden = false; on = true; held = calm.matches; $('flipPause').textContent = held ? 'Play' : 'Pause'; shown = null; paintBook(0); seen = true; $('flipPause').focus({ preventScroll: true }); stir(); jump(at);
    },
    shut() { on = false; cancelAnimationFrame(raf); raf = 0; tossAll(); air = []; shown = null; sweep(); $('flipGif').parentElement.hidden = false; $('flipLive').hidden = true; $('flipBtns').hidden = false; $('flipCtl').hidden = true; $('flipName').textContent = 'The flipbook'; $('flipSay').textContent = FLIPSAY; $('flipGo').focus({ preventScroll: true }); },
    hold(v = !held) { held = v; $('flipPause').textContent = held ? 'Play' : 'Pause'; born = 0; stir(); }, jump, here: () => P[at]
  };
})();
SHELF.forEach((t, i) => { if (i !== MINE) $('flipCat').add(new Option(`${t.name} (${t.n.toLocaleString()})`, i)); });
$('flipCat').onchange = async e => { await listed; const c = e.target.value, S = $('flipSub'), L = c === '' ? [] : G.map((g, i) => [g, i]).filter(([g]) => g.t === +c); S.innerHTML = ''; S.add(new Option('All of them', '')); L.forEach(([g, i]) => S.add(new Option(g.s, i))); S.hidden = L.length < 2; flip.pick(); }; $('flipSub').onchange = () => flip.pick();
$('flipGo').onclick = $('flipGif').onclick = () => flip.open(); $('flipShut').onclick = () => flip.shut(); $('flipPause').onclick = () => flip.hold(); $('flipLive').onclick = () => flip.hold(); $('flipAt').oninput = e => flip.jump(+e.target.value);
$('flipDraw').onclick = () => { const [f, v] = flip.here(); flip.hold(true); open(f, v, false); $('lesson').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }); };

const find = key => { const mx = /^mix-([a-z]+)-(\d{1,6})$/.exec(key || ''); if (mx && typeof SCENE === 'object') { const f = mixed(mx[1], +mx[2], ''); return f && [f, 0]; } let f = byId.get(key); if (f) return [f, 0]; const m = /^(.+)-([1-5])$/.exec(key || ''); f = m && byId.get(m[1]); return f && f.k === 'animal' ? [f, m[2] - 1] : null; };
const setHash = key => { try { if (location.hash !== '#' + key) history.replaceState(null, '', '#' + key); } catch { } };   /* Safari refuses more than 100 changes in 30 seconds */
function open(f, v = 0, top = true) { setHash(keyOf(f, v)); if (top) $('lesson').scrollIntoView(); load(f, v, 1, true); }
addEventListener('hashchange', async () => { if (/^#mix-/.test(location.hash)) { try { await mixer(); } catch { return told(OFFLINE); } await listed; } const r = find(location.hash.slice(1)); if (r && item && keyOf(...r) !== keyOf(item, view)) load(...r, 1, true); });

/* ---------- your own pictures: turned into lines on this device, and never sent anywhere ---------- */
const OFFLINE = 'That part did not load. Check your internet connection and try again.', SORRY = 'That file could not be opened. Try saving it as a JPG or PNG.', myOwn = [], told = s => { $('told').textContent = s; $('told').hidden = !s; clearTimeout(told.t); if (s && !/…$/.test(s)) told.t = setTimeout(() => told(''), 8000); };
const TYPE = /\.(jpe?g|jfif|png|webp|gif|bmp|svg|avif|ico|tiff?|tga|psd|p[pgb]m|qoi|pcx|hei[cf])$/i, title = s => { const t = s.replace(/\.[a-z0-9]+$/i, '').replace(/[-_+.]+/g, ' ').trim(); return /^(img|dsc|image|photo|screenshot|pxl|untitled|\d|[0-9a-f ]{12})/i.test(t) || !t ? 'My picture' : (t[0].toUpperCase() + t.slice(1)).slice(0, 60); };
const shelve = f => { if (!G.length || byId.has(f.id)) return; f.g = G.findIndex(g => g.t === MINE); f.q = (f.n + ' my pictures').toLowerCase(); ITEMS.unshift(f); byId.set(f.id, f); if (pack === MINE) filter(); };
const ownItem = o => ({ l: '', s: '', d: '2', c: 'x', p: 'mine', k: 'flower', t: MINE, own: true, detail: 1, ...o });
/* a small box in this browser keeps them. Where that is not allowed they last until the page is closed */
const boxOf = (name, mode, fn) => new Promise(ok => { try { const q = indexedDB.open(name, 1); q.onupgradeneeded = () => q.result.createObjectStore('p', { keyPath: 'id' }); q.onerror = q.onblocked = () => ok(null); q.onsuccess = () => { try { const t = q.result.transaction('p', mode), v = fn(t.objectStore('p')); t.oncomplete = () => { ok(v && v.result); q.result.close(); }; t.onerror = t.onabort = () => ok(null); } catch { ok(null); } }; } catch { ok(null); } });
/* pictures brought into the original come along once, as copies */
const brought = (async () => { try { if (localStorage.getItem('harmonybeta:pictures')) return; const old = await boxOf('harmony-pictures', 'readonly', s => s.getAll()); if (old && old.length) await boxOf('harmony-beta-pictures', 'readwrite', s => { old.forEach(o => s.put(o)); }); localStorage.setItem('harmonybeta:pictures', '1'); } catch { } })();
const box = async (mode, fn) => { await brought; return boxOf('harmony-beta-pictures', mode, fn); };
const save = f => box('readwrite', s => s.put({ id: f.id, n: f.n, detail: f.detail, blob: f.blob }));
const fetched = {}, extra = src => fetched[src] || (fetched[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete fetched[src]; s.remove(); no(Error(src + ' did not load')); }; document.head.append(s); }));
/* any picture file to a canvas of 640 at most */
async function openPicture(blob, name) {
  if (blob.size > 2e8) throw Error('too big');
  let w, h, from; const url = URL.createObjectURL(/\.svg$/i.test(name) && blob.type !== 'image/svg+xml' ? new Blob([blob], { type: 'image/svg+xml' }) : blob);
  try { const i = new Image(); i.src = url; await i.decode(); w = i.naturalWidth; h = i.naturalHeight; from = i; if (/svg/.test(blob.type) || /\.svg$/i.test(name)) { const t = await blob.text(), m = /viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(t); if (m) { w = +m[1]; h = +m[2]; } else { w = w || 300; h = h || 150; } const k = 640 / Math.max(w, h); w *= k; h *= k; } if (!w || !h) throw 0; }
  catch { /* in the background, with a time limit: a damaged file can never freeze the page */ let d; try { d = await crew.ask({ job: 'decode', b: new Uint8Array(await blob.arrayBuffer()), name }, () => -1e9, false, 20000); } catch (e) { URL.revokeObjectURL(url); throw e; } from = document.createElement('canvas'); from.width = w = d.w; from.height = h = d.h; from.getContext('2d').putImageData(new ImageData(d.px, w, h), 0, 0); }
  /* halve it step by step, so that thin lines do not break up */
  let c = from, cw = w, ch = h; const k = Math.min(1, 640 / Math.max(w, h)), W = Math.max(2, Math.round(w * k)), H = Math.max(2, Math.round(h * k)), put = (a, b) => { const q = document.createElement('canvas'); q.width = a; q.height = b; const x = q.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, a, b); c = q; cw = a; ch = b; }; { const m = Math.max(cw, ch); if (m > 2560) put(Math.max(1, Math.round(cw * 2560 / m)), Math.max(1, Math.round(ch * 2560 / m))); } while (cw > 2 * W && ch > 2 * H) put(Math.ceil(cw / 2), Math.ceil(ch / 2)); put(W, H); URL.revokeObjectURL(url); return c;
}
/* the drawing of one of these pictures. It is worked out once, when it is first needed */
const lines = f => f.busy || (f.busy = (async () => {
  if (!f.blob) { const r = await fetch(f.url); if (!r.ok) throw Error(r.status); f.blob = await r.blob(); }
  const c = await openPicture(f.blob, f.file || ''), px = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; if (!f.url && !f.small) { f.small = await new Promise(ok => c.toBlob(ok, 'image/png')); if (f.small) { f.blob = f.small; f.file = 'a.png'; } }
  f.trace = crew.ask({ job: 'trace', px, w: c.width, h: c.height, detail: f.detail }, () => f.now ? -1e9 : f.rank ? f.rank() + .25 : 1e6, !!f.now, 60000); const d = await f.trace; f.trace = null; f.now = false; if (!d) throw Error('nothing to draw'); f.data = d; f.s = String(d.steps.length); f.c = d.c; return d;
})().catch(e => { f.busy = null; throw e; }));
async function bring(files) {
  const L = [...files].filter(f => /^image\//.test(f.type) || TYPE.test(f.name)); if (!L.length) return told(files.length ? SORRY : ''); told('Working out how to draw it…'); let first = null, bad = 0;
  for (const file of L.slice(0, 30)) { const f = ownItem({ id: 'mine-' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), n: title(file.name), file: file.name, blob: file, now: true }); try { await lines(f); } catch (e) { bad++; continue; } myOwn.push(f); await listed; shelve(f); save(f); first = first || f; }
  told([bad ? bad === 1 && !first ? SORRY : `${bad} of them could not be opened.` : '', L.length > 30 ? 'Only the first 30 were imported. Import the rest in a second go.' : ''].filter(Boolean).join(' ')); if (first) open(first); }
$('import').onclick = () => $('file').click(); $('file').onchange = async e => { const L = [...e.target.files]; e.target.value = ''; if (L.length) bring(L); };
$('detail').onchange = e => { item.detail = +e.target.value; item.busy = item.data = null; wall.kept.delete(item.id); if (!item.url) save(item); load(item, 0, 1, true); wall.live.get(item.id)?.remove(); wall.live.delete(item.id); look(); };
$('drop').onclick = () => { const f = item; myOwn.splice(myOwn.indexOf(f), 1); ITEMS.splice(ITEMS.indexOf(f), 1); byId.delete(f.id); box('readwrite', s => s.delete(f.id)); if (pack >= 0 || $('q').value) filter(); const n = ITEMS.find(x => x.own); n ? open(n) : open(byId.get(FIRST.id) || ITEMS[0], FIRST.v || 0); };
addEventListener('dragover', e => { if ([...e.dataTransfer.types].includes('Files')) e.preventDefault(); }); addEventListener('drop', e => { if (e.dataTransfer.files.length) { e.preventDefault(); bring(e.dataTransfer.files); } });
addEventListener('paste', e => { const L = [...(e.clipboardData?.files || [])]; if (L.length) { e.preventDefault(); bring(L); } });
const mineReady = (async () => {
  const add = f => { if (!myOwn.some(o => o.id === f.id)) { myOwn.push(f); shelve(f); } }, slugOf = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), pic = n => add(ownItem({ id: 'pic-' + slugOf(n), n: title(n), file: n, url: 'my-pictures/' + encodeURIComponent(n) }));
  PICTURES.forEach(pic); const kept = await box('readonly', s => s.getAll()); (kept || []).forEach(o => add(ownItem({ ...o, file: 'a.png', small: o.blob })));
  /* on GitHub Pages, ask GitHub what is in the folder now, so that a new picture shows up without building anything */
  const m = /^([a-z0-9-]+)\.github\.io$/i.exec(location.hostname); if (m) { const P = location.pathname.split('/').filter(Boolean); if (P.length && /\.html$/.test(P[P.length - 1])) P.pop(); const repo = P.shift() || location.hostname; try { const r = await fetch(`https://api.github.com/repos/${m[1]}/${repo}/contents/${[...P, 'my-pictures'].join('/')}`); if (r.ok) (await r.json()).forEach(q => q.type === 'file' && TYPE.test(q.name) && pic(q.name)); } catch { } }
})();

/* the list of every drawing arrives after the first picture is already on its way */
let ready; const listed = new Promise(ok => ready = ok);
window.CATALOG = groups => {
  G = groups; groups.forEach((g, gi) => g.r.split('\n').forEach(row => { const [n, l = '', s = '1', d = '0', c = 'x', id, p] = row.split('\t'), f = { n, l, s, d, c, id: id || g.pre + n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), p: p || g.p, k: g.k, g: gi, t: g.t }; ITEMS.push(f); byId.set(f.id, f); })); groups.forEach(g => delete g.r); G.push({ g: 'My pictures', s: 'My pictures', t: MINE, k: 'flower' }); myOwn.forEach(shelve);
  if (pack >= 0 || $('q').value) filter(); ready();
};

/* the list is a separate file. If it does not arrive, ask again a few times before saying so */
let asked = 0; window.NOCATALOG = () => { if (++asked > 3) return told('The list of drawings did not load. Check your internet connection and reload the page.'); setTimeout(() => { const s = document.createElement('script'); s.src = 'built/catalog.js'; s.onerror = NOCATALOG; document.head.append(s); }, 1500 * asked ** 2); };

/* ---------- start, or pick up where a page update left off ---------- */
const start = async d => {
  const saved = d && d.key, want = saved || location.hash.slice(1), ref = store.get('lastref', null), known = r => r && [r.p, r.id, r.n].every(x => x && typeof x === 'string') && r.k in ONE && typeof (r.s ?? '') === 'string', ver = r => r.k === 'animal' && r.v >= 0 && r.v < 5 ? Math.floor(r.v) : 0;
  const begin = async (f, v) => { if (saved) { await load(f, v, d.step || 1); mine = d.mine || []; Object.assign(opt, d.opt || {}); for (const k in opt) $(k)?.setAttribute('aria-pressed', opt[k]); $('traceOpts').hidden = !opt.trace; drawMine(); show(); return; } const my = turn + 1, ok = await load(f, v, calm.matches ? 1e9 : .5, !calm.matches);
    /* the drawing from last time may be gone since an update */
    if (ok === false && my === turn && f.id !== FIRST.id) { await listed; if (my === turn && (f.mix || !byId.has(f.id))) load(FIRST, FIRST.v || 0, .5, !calm.matches); } };
  if (ref?.mix) mixer().catch(() => { }); if (known(ref) && (!want || want === keyOf(ref, ver(ref)))) return begin(ref, ver(ref));
  if (!want && !store.get('last', '')) return begin(FIRST, FIRST.v || 0);
  if (/^mix-/.test(want)) await mixer().catch(() => { }); if (/^(mine|pic)-/.test(want || store.get('last', ''))) await mineReady; await listed; const r = find(want) || find(store.get('last', '')); r ? begin(...r) : begin(FIRST, FIRST.v || 0);
};
const hot = window.claude?.hot; hot?.snapshot?.(() => item && { key: keyOf(item, view), step, mine, opt }); if (hot?.ready) hot.ready(start); else start(hot?.data);
}
