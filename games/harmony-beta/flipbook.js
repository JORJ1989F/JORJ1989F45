/* A small flipbook lying on a desk. FLIP.desk paints what never moves, FLIP.book paints one moment of the flipping.
   The picture at the top of the page (flipbook.gif) is made with this file, and the page uses it to flip through every drawing live.
   Produced by Jack Orville Rose Jr */
const FLIP = (() => {
  const W = 640, H = 350, P = 262, X = 320, Y = 62, PAPER = '#fffdf6';   /* the page is P wide and P high, bound along its left side at X */
  const pseudo = i => { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s); };
  function desk(c) {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#b98a5c'); g.addColorStop(1, '#a4764a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    /* wood: three boards with long wavy grain */
    for (let i = 0; i < 74; i++) { const y = pseudo(i) * H, a = 1 + pseudo(i + 90) * 4, l = 120 + pseudo(i + 40) * 160; c.strokeStyle = pseudo(i + 7) > .5 ? 'rgba(92,56,28,.16)' : 'rgba(236,196,148,.15)'; c.lineWidth = .6 + pseudo(i + 3) * 1.8; c.beginPath(); for (let x = 0; x <= W; x += 16) { const q = y + Math.sin(x / l + i) * a; x ? c.lineTo(x, q) : c.moveTo(x, q); } c.stroke(); }
    c.fillStyle = 'rgba(70,40,18,.42)'; c.fillRect(0, 116, W, 1.6); c.fillRect(0, 236, W, 1.6); c.fillStyle = 'rgba(255,226,184,.22)'; c.fillRect(0, 118, W, 1); c.fillRect(0, 238, W, 1);
    /* soft shadows under both halves of the book */
    c.save(); c.filter = 'blur(9px)'; c.fillStyle = 'rgba(48,26,10,.5)'; c.fillRect(X - P + 10, Y + 12, 2 * P + 6, P + 8); c.restore();
  }
  /* a pile of paper seen from the front and a little from the side */
  function pile(c, x, dir, thick) {
    for (let i = Math.round(thick); i >= 0; i--) { const o = i * .9; c.fillStyle = i ? (i % 3 === 0 ? '#d3cbbb' : i % 3 === 1 ? '#efe9dc' : '#e2dbcd') : PAPER; c.fillRect(dir > 0 ? x : x - P - o * .8 - (i % 2) * .7, Y + o, P + o * .8 + (i % 2) * .7, P); }
    c.strokeStyle = 'rgba(88,74,54,.35)'; c.lineWidth = .8; c.strokeRect(dir > 0 ? x : x - P, Y, P, P);
  }
  const sheet = (() => { let m = null; return () => m || (m = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(P, P) : Object.assign(document.createElement('canvas'), { width: P, height: P })); })();
  /* a picture on its page, as large as it fits */
  const print = (c, im, x, y, s = P) => { if (!im) return; const k = Math.min((s - 16) / im.width, (s - 16) / im.height); c.drawImage(im, x + (s - im.width * k) / 2, y + (s - im.height * k) / 2, im.width * k, im.height * k); };
  /* one sheet on its way over. t goes from 0 (lying on the right) to 1 (lying on the left). It bends: the free edge trails behind */
  function turn(c, im, t) {
    if (t <= .01 || t >= .99) return; const s = sheet(), d = s.getContext('2d'); d.setTransform(1, 0, 0, 1, 0, 0); d.fillStyle = PAPER; d.fillRect(0, 0, P, P); print(d, im, 0, 0); const n = 87, w = P / n, A = Math.PI * t; let x = 0, z = 0; const S = [];
    for (let i = 0; i < n; i++) { const a = A - Math.sin(Math.PI * t) * .95 * (i / n - .3), dx = Math.cos(a) * w, dz = Math.sin(a) * w; S.push([x, z, x + dx, z + dz, a]); x += dx; z += dz; }
    /* the shadow it throws on the page below */
    c.save(); c.globalAlpha = .2 * Math.sin(Math.PI * t); c.fillStyle = '#3a2a18'; const far = S[n - 1][2]; c.fillRect(X + Math.min(0, far) + (far > 0 ? 0 : -6), Y + 3, Math.abs(far) + 14, P - 2); c.restore();
    const lift = 1 / 1350, order = S.map((q, i) => i).sort((a, b) => S[a][1] - S[b][1]);
    for (const i of order) { const [x0, z0, x1, z1, a] = S[i], back = Math.cos(a) < 0, f0 = 1 + z0 * lift, f1 = 1 + z1 * lift, L = Math.round(X + Math.min(x0 * f0, x1 * f1)), R = Math.max(L + 1, Math.round(X + Math.max(x0 * f0, x1 * f1))), f = (f0 + f1) / 2, h = P * f, top = Y + P / 2 - h / 2 - (z0 + z1) / 2 * .085, wide = R - L; if (Math.abs(x1 * f1 - x0 * f0) < .02 && i < n - 1) continue;
      if (back) { c.fillStyle = '#f6f1e6'; c.fillRect(L, top, wide, h); c.globalAlpha = .1; c.drawImage(s, i * w, 0, w, P, L, top, wide, h); c.globalAlpha = 1; } else c.drawImage(s, i * w, 0, w, P, L, top, wide, h);
      const dark = back ? .05 + .2 * Math.abs(Math.sin(a)) : .3 * Math.abs(Math.sin(a)); c.fillStyle = `rgba(66,48,26,${dark.toFixed(3)})`; c.fillRect(L, top, wide, h); if (i === n - 1) { c.fillStyle = 'rgba(80,62,40,.55)'; c.fillRect(x1 * f1 + X - .6, top, 1.2, h); } }
  }
  /* pictures: now is on top on the right, air is a list of [picture, t], done says how far through the book we are */
  function book(c, now, air, done) {
    pile(c, X, 1, 15 - 11 * done); pile(c, X, -1, 4 + 11 * done);
    c.fillStyle = 'rgba(96,76,48,.05)'; c.fillRect(X - P, Y, P, P); print(c, now, X, Y);
    /* the gutter: paper dips towards the binding */
    let g = c.createLinearGradient(X, 0, X + 40, 0); g.addColorStop(0, 'rgba(70,50,26,.34)'); g.addColorStop(.35, 'rgba(70,50,26,.1)'); g.addColorStop(1, 'rgba(70,50,26,0)'); c.fillStyle = g; c.fillRect(X, Y, 40, P); g = c.createLinearGradient(X, 0, X - 40, 0); g.addColorStop(0, 'rgba(70,50,26,.34)'); g.addColorStop(.35, 'rgba(70,50,26,.1)'); g.addColorStop(1, 'rgba(70,50,26,0)'); c.fillStyle = g; c.fillRect(X - 40, Y, 40, P);
    /* two staples */
    for (const y of [Y + 62, Y + P - 88]) { c.fillStyle = 'rgba(40,30,20,.4)'; c.fillRect(X - 1.6, y + 1.4, 4, 27); c.fillStyle = '#c3c8ce'; c.fillRect(X - 1.8, y, 3.4, 26); c.fillStyle = '#eef1f4'; c.fillRect(X - 1.1, y + 1, 1.1, 24); }
    for (const [im, t] of air.slice().sort((a, b) => b[1] - a[1])) turn(c, im, t);
  }
  return { W, H, P, X, Y, desk, book };
})();
