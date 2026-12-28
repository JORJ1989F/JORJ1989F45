/* made by build.js; change the original file instead */
PACK("three-line-drawings", () => {
const FLOWERS = [];
/* 500 pictures that each take exactly three pencil strokes.
   Load this after simple.js and before app.js. It uses the tools in sketch.js and adds to the FLOWERS list.
   Produced by Jack Orville Rose Jr. */
{
/* One picture per line:  Name|What to draw:shape:Colour|What to draw:shape:Colour|What to draw:shape:Colour
   Every picture is exactly three strokes. The sheet is about 100 wide and 100 tall.
   -  smooth line through points (x,y! is a sharp corner, a final z joins it up)     =  the same with straight lines
   m  smooth mirrored shape: right half only, top to bottom                         M  the same with straight lines
   o  oval   a  arc   r  rounded box   p  petal, leaf or drop   h  heart   t  star   f  one-line flower
   c  cloudy ring   z  spiky ring   s  spiral   w  wave   v  zigzag   T  tapering tube   U  even tube   @  dot
   +  carries on into the next shape without lifting the pencil                    <  tucks a line behind earlier shapes */
const K = 4;
const INK = { R: '#f2645a', O: '#ff9f4a', Y: '#ffd84d', G: '#8fcb7a', B: '#7fb2f0', P: '#ffa9c6', V: '#bd9cf0', N: '#b98457', W: '#ffffff', K: '#4a4f5c', C: '#ffe6c2', S: '#cfe8fb', T: '#74ccc0', E: '#c3cad3', D: '#4f9a5e' };
const smooth = (raw, shut, straight) => {
  const P = raw.map(t => { const c = straight || t.endsWith('!'), [x, y] = t.replace('!', '').split(',').map(Number); return { p: [x * K, y * K], c }; });
  if (shut && !P.some(q => q.c)) return loop(P.map(q => q.p));
  let L = P;
  if (shut) { const i = P.findIndex(q => q.c); L = [...P.slice(i), ...P.slice(0, i), P[i]]; }
  const out = []; let run = [L[0].p];
  for (let i = 1; i < L.length; i++) { run.push(L[i].p); if (L[i].c || i === L.length - 1) { const s = run.length > 2 ? spline(run) : run; out.push(...(out.length ? s.slice(1) : s)); run = [L[i].p]; } }
  return out;
};
const flipX = t => { const [x, y] = t.replace('!', '').split(','); return `${100 - x},${y}${t.endsWith('!') ? '!' : ''}`; };
const tube = (pts, w, taper) => {
  const c = spline(pts.map(t => t.split(',').map(v => v * K))), n = c.length, h = i => w * K / 2 * (taper ? Math.max(.04, 1 - (i / (n - 1)) ** 1.6) : 1);
  const nor = i => { const a = c[Math.max(0, i - 1)], b = c[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const side = s => c.map((p, i) => { const [dx, dy] = nor(i); return [p[0] - dy * h(i) * s, p[1] + dx * h(i) * s]; });
  const cap = (i, s) => { const [dx, dy] = nor(i), r = h(i); return range(9).map(j => { const a = Math.PI * j / 8, u = Math.cos(a), v = Math.sin(a); return [c[i][0] + s * (-dy * r * u + dx * r * v), c[i][1] + s * (dx * r * u + dy * r * v)]; }); };
  const A = side(1), B = side(-1).reverse(), P = [...A, ...(taper ? [] : cap(n - 1, 1)), ...B, ...cap(0, -1)];
  P.push(P[0].slice()); return P;
};
const heartP = (x, y, r, a) => { const c = Math.cos(a * DEG), s = Math.sin(a * DEG); return range(61).map(i => { const t = i * 6 * DEG, u = Math.sin(t) ** 3 * .98, v = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17; return [x + (u * c - v * s) * r, y + (u * s + v * c) * r]; }); };
const along = (x1, y1, x2, y2, f, n) => { const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy); return range(n + 1).map(i => { const t = i / n, h = f(t); return [x1 + dx * t + dy / l * h, y1 + dy * t - dx / l * h]; }); };
/* returns [points, closed] */
const shape = (src) => {
  let shut = true, out = [];
  for (const part of src.split('+')) {
    const [k, ...q] = part.trim().split(/\s+/), n = q.map(Number), z = q[q.length - 1] === 'z'; let P, open = false;
    if (k === '-' || k === '=') { P = smooth(z ? q.slice(0, -1) : q, z, k === '='); open = !z; }
    else if (k === 'm' || k === 'M') P = smooth([...q, ...q.slice().reverse().map(flipX).filter(t => +t.split(',')[0] !== 50)], true, k === 'M');
    else if (k === 'o') P = ell(n[0] * K, n[1] * K, n[2] * K, (n[3] ?? n[2]) * K, n[4] || 0);
    else if (k === 'a') { P = ell(n[0] * K, n[1] * K, n[2] * K, n[3] * K, n[6] || 0, n[4], n[5]); open = true; }
    else if (k === 'r') { const [x, y, w, h, r = 0] = n.map(v => v * K), m = Math.max(r, .5); P = [...ell(x + w - m, y + m, m, m, 0, 0, 90), ...ell(x + w - m, y + h - m, m, m, 0, 90, 90), ...ell(x + m, y + h - m, m, m, 0, 180, 90), ...ell(x + m, y + m, m, m, 0, 270, 90)]; P.push(P[0].slice()); }
    else if (k === 'p') P = petal(n[0] * K, n[1] * K, n[2], n[3] * K, n[4] * K, { a: n[5] || .7, b: n[6] || .7, bend: n[7] || 0 });
    else if (k === 'h') P = heartP(n[0] * K, n[1] * K, n[2] * K, n[3] || 0);
    else if (k === 't') P = range(2 * n[4] + 1).map(i => polar(n[0] * K, n[1] * K, (n[5] || 0) + i * 180 / n[4], (i % 2 ? n[2] : n[3]) * K));
    else if (k === 'f') P = flo(n[0] * K, n[1] * K, n[2] * K, n[3], { d: n[4] ?? .5, p: n[5] || .5, rot: n[6] || 0 });
    else if (k === 'c') P = scallop(n[0] * K, n[1] * K, n[2] * K, n[3], n[4] * K, { k: n[5] || 1 });
    else if (k === 'z') { P = fringe(n[0] * K, n[1] * K, n[2] * K, n[3] * K, n[4], { j: 0, flat: .02, from: n[5] || 0, sweep: n[6] || 360 }); open = (n[6] || 360) < 360; }
    else if (k === 's') { P = range(90).map(i => polar(n[0] * K, n[1] * K, (n[4] || 0) + i / 89 * 360 * n[3], n[2] * K * (.04 + .96 * i / 89))); open = true; }
    else if (k === 'w') { P = along(...n.slice(0, 4).map(v => v * K), t => Math.sin(t * n[4] * 2 * Math.PI) * n[5] * K, Math.ceil(n[4] * 16)); open = true; }
    else if (k === 'v') { P = along(...n.slice(0, 4).map(v => v * K), t => (Math.round(t * 2 * n[4]) % 2) * n[5] * K, 2 * n[4]); open = true; }
    else if (k === 'T' || k === 'U') P = tube(q.slice(1), n[0], k === 'T');
    else throw Error('unknown shape ' + part);
    if (open) shut = false; out.push(...P);
  }
  if (src.includes('+')) { const a = out[0], b = out[out.length - 1]; shut = Math.hypot(a[0] - b[0], a[1] - b[1]) < 6; }
  return [out, shut];
};
/* Where a shape tucks in behind an earlier one, keep the part you can see as one unbroken stroke. */
const near = (Q, x, y, d) => { for (let i = 1; i < Q.length; i++) { const [ax, ay] = Q[i - 1], dx = Q[i][0] - ax, dy = Q[i][1] - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))); if (Math.hypot(ax + dx * t - x, ay + dy * t - y) < d) return true; } return false; };
const fine = P => { const D = [P[0]]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], m = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.5)); for (let j = 1; j <= m; j++) D.push([lerp(a[0], b[0], j / m), lerp(a[1], b[1], j / m)]); } return D; };
const seen = (P, fronts, shut) => {
  const D = fine(P), F = fronts.map(f => ({ m: f.mask, b: bbox(f.mask) }));
  const out = ([x, y]) => !F.some(({ m, b }) => x > b[0] - 3 && x < b[2] + 3 && y > b[1] - 3 && y < b[3] + 3 && (inside(m, x, y) || near(m, x, y, 2.2)));
  const runs = []; let cur = null;
  for (const p of D) if (out(p)) { if (!cur) runs.push(cur = []); cur.push(p); } else cur = null;
  if (!runs.length || runs[0].length === D.length) return P;
  if (shut && runs.length > 1 && out(D[0]) && out(D[D.length - 1])) runs[0] = [...runs.pop(), ...runs[0].slice(1)];
  runs.sort((a, b) => len(b) - len(a));
  return runs[1] && len(runs[1]) > len(runs[0]) * .22 ? P : runs[0];
};
const HOW = {
  dot: ['Press once and give it a tiny turn.', 'One firm dot.'],
  shut: ['One line, all the way round, back to where you started.', 'Go slowly and join the end to the start.', 'One loop. Wobbly is fine.'],
  open: ['One stroke. Do not lift the pencil.', 'One smooth line from end to end.', 'Look at where it ends, then go for it.']
};
const threeLines = (row) => {
  const [name, ...S3] = row.split('|'), parts = S3.map(s => { const [say, d, c] = s.split(':'); return { say, d: d.trim(), c: INK[(c || '').trim()] }; });
  const low = s => s[0].toLowerCase() + s.slice(1);
  return {
    id: 'three-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), name, latin: '',
    tip: `Just three lines: ${low(parts[0].say)}, ${low(parts[1].say)}, ${low(parts[2].say)}.`,
    draw: S => {
      const front = [];
      parts.forEach(({ say, d, c }, i) => {
        if (d[0] === '@') { const [x, y] = d.slice(1).trim().split(/\s+/).map(v => v * K); S.add([[x, y], [x + .3, y + .3]], { say, hint: HOW.dot[i % 2], line: true, dot: true, z: 950, w: 4.4 }); return; }
        const under = d[0] === '<', [P, shut] = shape(under ? d.slice(1) : d), hint = HOW[shut ? 'shut' : 'open'][i];
        if (!c) { S.ln(under ? seen(P, front, shut) : P, { say, hint, z: under ? undefined : 900 }); return; }
        /* a shape that sits inside an earlier one goes on top of it, otherwise it tucks in behind */
        const D = fine(P), home = under ? null : front.filter(f => D.filter(p => inside(f.mask, p[0], p[1])).length > D.length * .93).sort((a, b) => b.z - a.z)[0];
        front.push(S.add(home ? P : seen(P, front, shut), { mask: P, say, hint, fill: c, ...(home ? { on: home, solid: true, clip: false } : {}) }));
      });
    }
  };
};

/* A line starting with # names the gallery group for the pictures under it. */
const PICTURES = `
#3-line animals
Cat face|Head with two ears:m 50,30 60,29 76,12! 82,48 72,70 50,76:O|One eye:@ 37 48|The other eye:@ 63 48
Sitting cat|Head and ears:m 50,20 56,20 65,6! 69,28 62,41 50,44:E|Body from behind:m 50,38 62,44 74,75 68,100 50,102:E|Tail:- 70,96 90,98 96,80 84,70 78,82
Sleeping cat|Head:- 14,50! 16,30! 27,40 37,40! 47,30! 50,54 34,68 18,64 z:O|Curled-up body:o 58 58 38 25:O|Tail:- 94,66 74,82 52,80 42,72
Peeking cat|Top of the head:- 20,70! 20,40 26,18! 40,31 60,31 74,18! 80,40 80,70!:O|Sleepy eyes and nose:- 30,46 38,53 46,47 50,58! 54,47 62,53 70,46|Wall:- 0,70! 100,70!
Walking cat|Body and head:- 14,34! 14,14! 23,24! 31,14! 36,36 46,46 80,44 90,56 88,92! 80,92! 77,68 46,70 43,92! 35,92! 31,60 16,48 z:E|Tail:- 88,50 99,36 90,20 97,8|Eye:@ 22 34
Dog|Head and nose:- 26,92! 28,44 46,20 64,32 68,44! 88,47 91,59 76,68 60,68! 62,92!:C|Floppy ear:p 45 29 184 36 18 .8 .4:N|Eye:@ 62 41
Sausage dog|Long body:- 2,46! 10,32 24,28 32,42 60,45 88,43 93,60 92,80! 83,80! 79,63 60,65 42,63 39,80! 30,80! 27,60 18,51 z:N|Ear:p 21 32 184 15 9 .8 .4:O|Tail:- 91,47 101,36 99,24
Bunny face|Head and long ears:m 50,44 54,40 55,12 65,5 73,16 69,44 80,62 70,82 50,87:W|Sleepy eyes and nose:- 30,58 38,64 46,58 50,68! 54,58 62,64 70,58|Smile:a 50 70 9 7 105 150
Hopping bunny|Body and ears:- 18,78 20,54 44,43 62,45 70,34 65,8 76,9 82,32 95,44 90,58 80,62 80,86! 30,87 z:C|Fluffy tail:o 13 68 8 8:W|Eye:@ 83 45
Bunny from behind|Head and ears:m 50,34 54,31 54,6 62,3 67,16 63,34 66,48 50,54:P|Round body:m 50,46 68,56 78,84 66,102 50,104:P|Tail:c 50 88 7 7 3:W
Mouse|Round ear:o 36 42 13 13:P|Body:- 2,72! 24,48 58,36 86,56 88,82! 40,84 z:E|Long tail:- 88,78 104,80 106,60 120,58
Bear face|Head and round ears:m 50,24 60,22 68,10 84,14 84,34 86,56 72,77 50,81:N|Sleepy eyes and nose:- 30,45 38,51 46,45 50,57! 54,45 62,51 70,45|Smile:a 50 60 10 8 105 150
Koala|Head and big ears:m 50,26 62,24 74,12 95,20 95,42 80,50 74,73 50,81:E|Long nose:o 50 53 8 13:K|Smile:a 50 64 13 9 110 140
Panda|Head and ears:m 50,22 60,20 68,8 84,12 84,32 87,54 73,76 50,80:W|Eye patch:o 34 46 8 11 25:K|The other patch:o 66 46 8 11 -25:K
Fox|Pointy face:- 50,30 63,26 84,6! 90,44 50,88! 10,44 16,6! 37,26 z:O|Cheeks in one line:- 11,46! 34,48 50,64! 66,48 89,46!|Nose:o 50 76 5.5 4:K
Pig from behind|Round bottom:o 50 60 36 33:P|Curly tail:s 50 48 9 1.8 90|Two ears in one line:- 26,48! 22,12! 44,24 56,24 78,12! 74,48!:P
Pig|Body and snout:- 4,50! 4,63! 18,64 25,74 28,92! 37,92! 40,80 64,80 67,92! 76,92! 80,76 87,56 74,36 46,34 34,36 28,22! 22,38 16,48 z:P|Curly tail:- 87,54 96,48 94,40 88,46 98,52 104,42|Eye:@ 24 50
Cow|Big muzzle:o 50 74 23 15:P|Head, ears and horns:m 50,22 58,22 64,4! 70,22 86,20 100,32 75,44 71,66 50,84:W|Sleepy eyes:- 32,42 39,49 46,43 54,43 61,49 68,42
Sheep|Face:o 18 48 11 15 -12:K|Woolly body:c 58 46 25 10 9:W|Legs in one line:= 42,68 42,100 50,100 50,84 66,84 66,100 74,100 74,68:K
Horse|Head and neck:- 28,100! 25,62 34,34 52,20 56,4! 64,23 84,54 90,67 80,77 66,65 60,68 68,100!:N|Mane:- 53,12! 30,24 14,48 10,76 24,100!|Eye:@ 65 40
Unicorn|Head and neck:- 28,100! 25,62 34,34 50,18 48,2! 62,16 82,50 90,66 80,77 66,65 60,68 68,100!:W|Twisty horn:= 58,26 88,-14 74,40:Y|Curly mane:- 48,12 30,16 34,32 16,36 24,54 8,62 20,78 8,92 22,100
Giraffe|Long neck and head:- 38,112! 41,60 37,26! 42,6! 48,18 68,24 84,33 81,44 60,45 58,112!:Y|Bristly mane:v 38 28 38 110 9 -7|Eye:@ 57 28
Elephant|Body and trunk:- 12,92! 3,92! 5,60 16,36 40,27 72,28 92,42 94,64 92,94! 78,94! 75,73 56,73 54,94! 41,94! 38,70 25,62 18,72 z:E|Big ear:o 43 48 12 16:E|Eye:@ 21 47
Elephant face|Head and long trunk:m 50,16 67,22 70,46 59,62 57,92 50,97:E|Left ear:o 20 40 21 25:E|Right ear:o 80 40 21 25:E
Rhino|Body and horns:- 0,66! 3,38! 13,52 20,40! 27,42 46,34 82,34 96,52 94,92! 83,92! 79,75 48,75 46,92! 35,92! 33,72 12,76 z:E|Ear:p 36 38 -12 16 9 .6 .8:E|Eye:@ 24 53
Hippo|Wide head:m 50,26 58,26 62,14 72,16 71,33 74,46 91,60 83,84 50,88:V|One nostril:@ 34 66|The other nostril:@ 66 66
Lion|Face:o 50 50 23:Y|Fluffy mane:c 50 50 31 11 13:O|Eyes and nose:- 34,44 40,49 46,44 50,56! 54,44 60,49 66,44
Monkey|Head and ears:m 50,16 70,22 77,38 92,36 95,54 79,58 69,78 50,83:N|Heart-shaped face:m 50,38 60,30 70,40 68,56 64,70 50,74:C|Sleepy eyes and nose:- 34,46 40,51 46,46 50,58! 54,46 60,51 66,46
Hedgehog|Spiky back:z 56 72 30 41 11 -90 180:N|Face and tummy:- 26,72! 20,60 0,74! 10,82 86,82 86,72!:C|Eye:@ 17 70
Squirrel|Body:- 28,42 38,24! 45,38 54,52 58,72 62,92! 28,92! 32,72 28,58 14,52 z:O|Big curly tail:- 60,90 86,88 96,52 84,20 62,22 64,38 76,44 64,62 56,72 z:N|Eye:@ 31 45
Bat|Wings and body:m 50,36 54,34 58,22! 61,38 78,28 100,38! 91,64! 79,56! 68,70! 58,62! 50,76!:V|One eye:@ 46 44|The other eye:@ 54 44
Frog|Head with bumpy eyes:m 50,34 60,31 66,18 80,18 85,32 94,52 82,74 50,80:G|One eye:@ 27 32|The other eye:@ 73 32
Grinning frog|Head:m 50,24 60,22 66,10 80,10 84,24 93,40 82,58 50,64:G|Very big smile:a 50 38 36 18 100 160|Body:- 26,60! 10,88 30,94 70,94 90,88 74,60!:G
Snake|Wiggly body:T 14 12,28 34,20 48,40 34,62 54,82 84,70 104,84:G|Forked tongue:= 5,30 -6,33 -13,28 -6,33 -11,40|Eye:@ 15 26
Cobra|Wide hood:m 50,10 64,16 76,38 60,62 60,92 50,96:G|Coiled tail:o 50 92 36 12:G|Forked tongue:= 50,28 50,40 45,47 50,40 55,47
Crocodile|Long body:- -2,60! 28,50 34,40 42,50 72,46 104,64! 82,67 80,82! 70,82! 67,70 42,70 39,82! 29,82! 27,68 0,68 z:D|Zigzag teeth:v 2 63 26 60 5 4|Eye:@ 35 48
Turtle|Domed shell:- 18,62! 25,34 50,23 75,34 82,62! z:G|Head:o 92 54 10 8.5 -15:Y|Feet in one line:= 26,60 26,76 40,76 40,66 60,66 60,76 74,76 74,60:Y
Camel|Body with two humps:- 2,30 12,20 24,25 26,48 36,50 45,24 54,26 61,46 69,24 80,28 90,56 88,94! 80,94! 78,70 46,70 43,94! 35,94! 33,68 19,60 17,38 4,38 z:Y|Tail:- 89,54 98,62 97,74|Eye:@ 13 28
Kangaroo|Body and long tail:- 46,2! 54,14 71,20 74,27 61,33 62,50 73,66 67,90 88,99! 48,100 38,84 18,102 -4,102 26,70 44,44 46,20 z:N|Arm:- 62,45 74,50 74,60|Eye:@ 59 22
Deer|Head and ears:- 50,36 58,38 82,30! 67,50 58,78 50,82 42,78 33,50 18,30! 42,38 z:N|Antlers in one line:- 18,2! 24,24 34,8! 33,28 46,37! 54,37! 67,28 66,8! 76,24 82,2!|Nose:o 50 76 6 4.5:K
Moose|Long face:m 50,28 62,32 60,60 71,84 50,96:N|Wide antlers in one line:- 40,42! 22,40 0,24! 8,6! 17,17! 25,2! 33,18! 42,24 58,24 67,18! 75,2! 83,17! 92,6! 100,24! 78,40 60,42!:Y|Smile:a 50 80 12 6 105 150
Long-necked dinosaur|Body, neck and tail:- 6,20 18,8 31,16 31,40 44,54 68,54 106,86! 80,75 78,96! 67,96! 62,80 50,80 47,96! 36,96! 31,72 20,52 20,28 8,28 z:T|Eye:@ 21 17|Toothy smile:- 7,24 14,25 20,22
Big-jaw dinosaur|Body and open mouth:- 6,24! 10,8 38,4 50,22 52,44 72,60 108,60! 82,80 72,86 74,104! 54,104! 52,86 35,68 33,42 10,42! 24,31! z:G|Tiny arm:- 44,52 32,56 34,64|Eye:@ 32 16
Spiky-back dinosaur|Body:- 0,76! 16,62 50,46 82,64 110,80! 84,80 80,96! 69,96! 66,82 40,82 37,96! 26,96! 23,80 z:G|Row of plates:= 16,68 18,40 31,49 38,26 50,41 62,26 70,50 83,42 88,72:O|Eye:@ 13 71
Llama|Body and long neck:- 20,4! 27,20 33,26 36,54 80,52 91,62 88,98! 78,98! 75,78 43,78 41,98! 31,98! 24,64 21,40 4,36 6,25 17,22 z:C|Fluffy tail:c 94 56 6 6 3:W|Eye:@ 19 29
Polar bear|Body:- -2,58! 12,44 20,36! 30,38 60,30 92,42 97,92! 80,92! 77,72 46,74 44,92! 28,92! 27,66 8,66 z:W|Eye:@ 14 51|Ice:- -8,92 30,96 70,92 108,96
#3-line sea life
Fish|Body and tail:- 6,50! 28,30 56,32 73,48 94,28! 90,50 94,72! 73,52 56,68 28,70 z:O|Eye:@ 24 46|Fin:- 46,42 58,50 46,58
Fat fish|Round body:o 42 50 34 30:Y|Tail:= 70,50 98,26 98,74 z:O|Eye:@ 24 44
Ribbon fish|Fish in one loop:- 96,24! 66,50 34,70 8,50 34,30 66,50 96,76!|Eye:@ 24 46|Bubble:o 2 24 6
Angelfish|Tall body:- 8,50! 36,32 60,0! 60,34 68,50 60,66 60,100! 36,68 z:Y|Tail:- 66,50! 90,30! 84,50 90,70! z:O|Eye:@ 25 48
Goldfish|Little body:- 4,46 16,30 40,30 56,46 40,64 16,62 z:O|Flowing tail:- 52,46! 74,20 104,16! 90,36 98,50! 86,60 96,84! 70,74 z:R|Eye:@ 18 43
Puffer fish|Spiky round body:z 46 50 30 38 20:Y|Tail:- 80,50! 100,36! 96,50 100,64! z:O|Eye:@ 32 42
Swordfish|Long pointed body:- -12,50! 26,45 44,37 50,18! 62,38 84,46 104,24! 96,50 104,76! 82,54 54,64 26,56 z:B|Eye:@ 32 48|Gill:- 44,44 49,51 44,58
Shark|Body and fins:- 0,54! 22,42 42,37 56,12! 66,40 86,48 106,24! 98,54 104,74! 84,58 64,66 56,84! 46,67 18,66 z:E|Eye:@ 22 50|Zigzag teeth:v 9 61 30 61 4 4
Shark fin|Fin:- 30,62! 46,30 76,10! 66,36 74,62!:E|Wave:w 2 64 98 64 3 4|Second wave:w 10 78 90 78 3 4
Whale|Big body and tail:- 4,62 10,38 40,28 66,44 82,48 78,28! 91,37 106,26! 102,54 80,74 44,82 14,78 z:B|Water spout:- 16,8! 22,0 29,10 32,26! 35,10 43,0 48,8!|Eye:@ 22 58
Whale tail|Tail:- 40,84! 42,52 18,36 -2,12! 16,8 40,18 50,36! 60,18 84,8 102,12! 82,36 58,52 60,84!:B|Wave:w 4 84 96 84 3 4|Second wave:w 18 97 82 97 2 4
Dolphin|Leaping body:- 0,68! 14,54 32,36 48,30 52,10! 66,32 86,50 108,50! 96,60 98,78! 84,64 62,50 48,56 52,74! 38,62 14,68 z:B|Eye:@ 25 50|Splash:w 0 96 100 96 4 5
Narwhal|Long tusk:= 8,46 -28,10 16,38 z:Y|Body and tail:- 2,62 10,38 40,28 66,44 82,48 78,28! 91,37 106,26! 102,54 80,74 44,82 14,78 z:S|Eye:@ 22 54
Orca|Black body:- 0,58 14,40 42,36 52,8! 64,38 84,46 104,32! 98,52 106,70! 82,60 50,74 14,72 z:K|White eye patch:o 26 50 9 5 -12:W|White tummy:- 8,65 30,62 50,64 44,71 20,70 z:W
Octopus|Head and legs:m 50,4 72,12 77,42 84,62 102,62 98,76 76,76 80,96 66,98 62,80 57,98 50,82:V|One eye:@ 41 38|The other eye:@ 59 38
Squid|Pointy head and tentacles:m 50,-4! 74,24 62,30 64,56 74,92 64,96 58,72 56,100 50,76:P|One eye:@ 44 50|The other eye:@ 56 50
Jellyfish|Dome with a wavy hem:a 50 46 34 38 -90 180 + w 84 46 16 46 4 4:P|Wiggly tentacle:w 36 54 36 102 2.5 5|The other tentacle:w 64 54 64 102 2.5 5
Starfish|Five arms in one line:f 50 50 46 5 .62 1.1:O|One eye:@ 43 47|The other eye:@ 57 47
Crab|Shell:- 16,60 28,42 50,38 72,42 84,60 68,78 32,78 z:R|Left claw:- 20,50 4,42 2,14! 12,28! 24,12! 24,34 18,44|Right claw:- 80,50 96,42 98,14! 88,28! 76,12! 76,34 82,44
Seahorse|Body with a curly tail:- 22,24! 42,20 48,4! 60,8 68,24 60,40 72,60 64,86 46,100 34,90 42,80 51,86 55,70 46,52 48,38 40,31 22,32! z:O|Back fin:- 70,54 86,52 82,68 70,70|Eye:@ 53 20
Sea turtle|Head, shell and flippers:m 50,2 59,8 58,22 72,30 100,22 96,38 78,46 78,66 92,90 78,90 64,80 50,86:G|Shell pattern:- 50,30! 65,40! 65,60! 50,70! 35,60! 35,40! z:D|Smile:a 50 8 5 4 105 150
Seal|Body:- 2,26! 14,10 34,12 44,34 66,60 92,80 112,70! 108,96! 60,96 26,94 18,66 18,38 z:E|Flipper:- 34,64 40,84 54,90 48,72|Eye:@ 20 23
Walrus|Head:m 50,10 72,20 79,50 92,92 50,96:N|Fluffy mustache:m 50,38! 60,32 74,40 70,54 56,55 50,50!:C|Two tusks in one line:- 37,61! 41,86! 48,60! 52,60! 59,86! 63,61!:W
Manta ray|Wide wings:m 50,18! 58,12 62,22 104,46! 70,60 54,74 50,78:B|Long tail:- 50,78 56,98 46,118|Smile:a 50 28 10 6 105 150
Scallop shell|Bumpy fan:- 41,86! 8,48! 2,32 15,27! 16,10 32,14! 40,0 50,10! 60,0 68,14! 84,10 85,27! 98,32 92,48! 59,86! z:P|Fan lines in one zigzag:= 45,83 22,33 50,82 50,20 50,82 78,33 55,83|Base:r 36 86 28 9 2:O
Pointed shell|Tall shell:- 50,-2! 70,50 72,80 50,96 28,80 30,50 z:C|Swirling stripe:- 45,18! 57,24 38,40 65,46 32,62 69,68!|Opening:o 52 81 12 7 -15:P
Coral|Branches:- 42,98! 43,72 24,60 14,34 22,28 32,48 43,54 40,16 50,10 55,46 68,40 70,18 80,18 80,46 58,66 58,98!:R|Sandy floor:- 8,98 40,97 92,98|Bubble:o 92 6 6:S
Seaweed|Middle ribbon:w 50 100 50 4 2.5 7|Left ribbon:w 28 100 28 34 1.5 6|Right ribbon:w 72 100 72 24 2 6
Bubbles|Big bubble:o 40 62 28:S|Middle bubble:o 78 28 15:S|Little bubble:o 40 14 9:S
Sea urchin|Long spikes:z 50 50 19 44 18:V|One eye:@ 44 48|The other eye:@ 56 48
Fish bones|Head:- 4,50! 22,32 34,50 22,68 z:W|Backbone and tail:= 34,50 84,50 100,34 100,66 84,50|Ribs in one zigzag:= 42,36 42,64 53,34 53,66 64,36 64,64 74,40 74,60
Message in a bottle|Bottle on its side:- 4,34! 54,32 66,43! 86,43! 86,57! 66,57! 54,68 4,66! z:S|Cork:= 86,44 97,42 97,58 86,56:N|Rolled letter:r 16 42 32 15 3:C
Anchor|Ring at the top:o 50 10 8|Bar and shaft:= 50,18 50,30 32,30 68,30 50,30 50,94|Curved hook:- 4,64! 12,58! 20,82 50,94 80,82 88,58! 96,64!
Fish bowl|Bowl:- 30,14! 28,22 4,48 16,86 50,94 84,86 96,48 72,22 70,14!:S|Water line:w 8 42 92 42 3 2.5|Fish in one loop:- 72,52! 52,66 34,74 22,64 34,54 52,62 72,76!
#3-line birds
Chick|Round body:o 50 50 33 31:Y|Beak:= 81,44 98,51 81,57:O|Eye:@ 68 41
Duck|Beak:- 20,26! 2,28 4,36 20,36!:O|Body and head:- 18,30 24,12 42,14 44,34 40,46 66,52 96,40! 92,70 66,84 34,82 20,64 26,44 z:Y|Wing:- 44,60 58,74 78,58
Duckling|Head:o 34 30 20:Y|Fluffy body:- 26,46! 18,70 36,88 68,86 92,62! 70,60 50,46!:Y|Beak:- 15,26! -2,28 1,37 17,37!:O
Swan|Curved neck and body:- 8,26! 14,14 30,12 34,28 24,50 30,62 60,50 100,40! 90,76 60,88 26,82 12,62 20,40 22,26 z:W|Beak:= 13,17 -4,30 10,30:O|Water:w -4 94 104 94 4 3
Flamingo|Neck and body:- 26,16 34,4 46,10 42,28 34,42 46,48 72,38 98,48! 78,62 48,64 26,52 28,34 34,22 z:P|One long leg:= 58,64 60,84 58,106 48,108|Beak:- 27,8! 14,14 18,30! 27,22!:K
Owl|Body and ear tufts:m 50,18 64,16 78,4! 80,50 72,86 50,94:N|Eyes and beak in one line:- 50,36! 38,24 24,38 36,52 50,38! 64,52 76,38 62,24 50,36! 46,48! 50,60! 54,48! 50,36!:W|Tummy feathers:- 32,68! 38,75 44,68! 50,75 56,68! 62,75 68,68!
Penguin|Body:m 50,4 68,14 72,44 80,76 66,94 50,96:K|White tummy:m 50,22 58,16 63,28 66,66 58,84 50,87:W|Beak:= 45,30 55,30 50,40 z:O
Parrot|Body and long tail:- 30,16 46,2 64,12 68,36 60,62 54,104! 42,104! 42,66 30,44 z:R|Hooked beak:- 33,12! 16,14 14,30 22,36! 24,26 32,28!:Y|Wing:- 60,24 44,42 54,64 62,48
Toucan|Huge beak:- 38,16! 8,8 -14,24 -14,38! 6,30 38,34!:O|Body:- 36,24 48,8 66,14 72,40 66,64 78,94! 62,94! 48,68 38,48 z:K|Branch:- 20,72 60,76 104,70
Peacock|Body:m 50,30 58,38 56,52 64,72 50,88:B|Fan of feathers:- 40,80! 8,72 6,56 12,50! -2,34 10,26! 14,8 28,14! 38,-6 50,6! 62,-6 72,14! 86,8 90,26! 102,34 88,50! 94,56 92,72 60,80!:T|Beak:= 47,41 53,41 50,47 z:Y
Robin|Round body:- 10,40 24,18 50,18 72,40 104,34! 84,56 60,80 30,80 14,62 z:N|Red breast:- 14,50 30,40 46,56 40,76 26,74 z:R|Beak:= 11,34 -4,41 10,45:O
Little bird|Body and tail:- 4,40! 16,34 26,18 44,20 58,38 100,30! 78,56 54,72 28,68 16,46 z:B|Wing:- 38,44 52,60 74,46|Eye:@ 27 33
Three gulls|Big gull:- 6,54! 18,38 32,42 40,56! 48,42 62,38 74,54!|Middle gull:- 60,28! 68,18 77,20 82,28! 87,20 96,18 104,28!|Small gull:- 14,22! 20,15 26,16 30,22! 34,16 40,15 46,22!
Dove|Body and raised wing:- 0,46! 14,34 28,38 38,44 44,4! 62,16 68,42 104,50! 84,62 52,72 22,64 10,52 z:W|Olive twig:- 1,48 -8,58 -4,70|Eye:@ 16 43
Hummingbird|Needle beak and body:- -8,34! 26,30 36,18 50,24 56,42 70,66 90,92! 66,82 42,62 34,40 z:T|Fast wing:p 48 40 40 50 20 .7 .7 20:S|Eye:@ 38 29
Eagle head|Hooked beak:- 40,26! 14,24 4,44 10,58! 20,46 42,48!:Y|Feathered head:- 38,30 48,8 78,8 94,30 98,64! 84,58! 76,74! 64,60! 52,70! 42,46 z:W|Fierce eye:- 48,26! 64,32! 54,38
Rooster|Red comb:- 26,20! 20,4 32,8! 34,-6 44,4! 54,-4 54,18!:R|Body and tail:- 22,28 38,12 54,22 56,44 72,50 78,14 104,18! 104,52 82,82 48,86 28,66 z:N|Beak:- 30,24! 0,34! 30,42!:Y
Hen|Plump body:- 14,30 26,16 40,22 46,42 66,44 98,18! 96,60 72,84 36,82 16,56 z:C|Wing:- 44,56 54,72 76,60|Beak:= 15,24 0,31 15,36:O
Turkey|Body and head:m 50,24 59,32 57,48 74,66 66,90 50,94:N|Feather fan:c 50 50 38 9 10:O|Beak:= 46,36 54,36 50,46 z:Y
Ostrich|Fluffy body and neck:- 18,8 28,2 36,10 34,40 44,48 70,38 92,48 98,64 80,76 50,76 34,64 26,44 26,18 z:K|Two running legs:= 84,112 74,92 62,74 48,92 40,112 28,112|Beak:= 19,4 2,12 18,15:O
Pelican|Giant beak pouch:- 34,20! -12,28! 4,48 24,46 36,34!:O|Body:- 34,26 38,8 54,10 54,36 72,46 104,50! 88,78 58,84 40,66 42,44 z:W|Eye:@ 45 19
Heron|Long neck and body:- -12,14! 22,8 32,4 40,14 34,34 40,46 66,46 98,66! 64,68 38,62 26,44 30,24 22,16 z:B|Long legs:= 50,64 48,108 40,108 48,108 56,66|Water:w 10 108 92 108 3 3
Woodpecker|Head and body:- 20,28! 36,24 40,6! 54,18 56,44 64,74 60,100! 48,84 40,56 40,36 z:R|Tree trunk:= 18,-4 18,108 2,108 2,-4:N|Eye:@ 44 26
Bird on a wire|Round bird:- 28,38 36,20 58,20 68,38 90,60! 64,64 38,60 z:B|Beak:= 30,28 16,35 28,40:Y|Wire:- -4,60 50,66 104,60
Bird's nest|Egg:o 38 36 13 17 -8:S|Another egg:o 62 36 13 17 8:S|Twiggy nest:- 6,42! 20,50 80,50 94,42! 86,78 50,88 14,78 z:N
Hatching egg|Cracked shell:- 14,58! 26,46! 36,58! 48,46! 60,58! 72,46! 86,58! 80,90 50,102 20,90 z:W|Chick's head:- 26,50! 28,20 50,10 72,20 74,50!:Y|Beak:= 44,30 56,30 50,40 z:O
Feather|Feather shape:p 24 98 34 112 34 .6 .8 14:S|Quill:- 10,112 34,80 62,48 92,16|Notch:- 62,64 52,60 48,68
Birdhouse|House with a pointed roof:M 50,6! 88,40! 76,40! 76,90!:Y|Round door:o 50 52 12:K|Perch:- 50,72 50,78 60,82
#3-line bugs
Butterfly|Body and feelers:- 30,2! 44,10 50,28! 56,10 70,2! 50,28 54,56 50,86 46,56 50,28!:K|Left wings:- 48,36! 30,10 2,14 8,46 28,54! 10,66 20,92 40,82 49,60!:P|Right wings:- 52,36! 70,10 98,14 92,46 72,54! 90,66 80,92 60,82 51,60!:P
Side-on butterfly|Folded wings:- 40,74! 30,40 48,8 78,4 84,36 66,54! 84,62 78,82 58,86 z:B|Body:U 8 24,60 40,74 54,92:K|Feeler:- 22,58 8,46 10,32
Bee|Stripy body:o 50 58 32 22:Y|Three stripes in one line:- 38,38! 34,58 38,77! 52,80! 55,58 52,36! 66,39! 70,58 66,76!|Wings:- 46,38! 26,20 32,2 48,10 52,34! 60,6 78,6 78,22 56,38!:S
Ladybug|Head:- 34,24! 36,8 50,4 64,8 66,24!:K|Round shell:o 50 52 34:R|Line down the middle:- 50,18 50,86
Snail|Round shell:o 58 44 28:O|Swirl:s 58 44 20 2.2 180|Body and horns:- 104,78! 60,80 20,80 6,62 10,40 2,24! 12,38 20,22! 20,42 32,58!:C
Caterpillar|Head:o 18 46 15:R|Bumpy body:- 30,38! 38,28 48,40! 58,30 66,42! 76,32 84,46! 100,46 100,64! 82,74 70,68! 58,76 48,68! 38,74 28,58!:G|Feelers:- 4,18! 12,32! 24,31! 30,16!
Worm|Wiggly worm:U 11 6,62 24,44 44,60 64,44 84,58 98,34:P|Smile:- 97,37 101,39 104,35|Ground:- -6,80 50,84 112,80
Ant|Body in three bumps:- 0,44 14,34 26,44 40,40 50,46 66,34 92,40 96,58 72,66 50,54 40,60 26,52 12,58 z:K|Front legs:= 28,82 40,58 50,82|Back leg:= 46,56 64,72 62,86
Spider|Thread:- 50,-10! 50,34!|Round body:o 50 54 20:K|Legs in one zigzag:= 6,30 24,48 2,62 26,60 12,84 34,72 66,72 88,84 74,60 98,62 76,48 94,30
Dragonfly|Long body:T 13 50,14 50,50 50,104:T|Top wings:- 50,28! 14,8 -10,20 10,32 50,34! 90,32 110,20 86,8 50,28!|Lower wings:- 50,38! 12,42 -2,58 16,60 50,46! 84,60 102,58 88,42 50,38!
Beetle|Shell:- 50,24! 78,30 84,62 66,90 50,94 34,90 16,62 22,30 z:D|Line down the back:- 50,24! 50,94!|Horns:- 28,28 24,4 42,12! 50,22! 58,12! 76,4 72,28
Grasshopper|Body:- 0,40 10,26 26,32 70,50 108,66! 60,68 20,60 z:G|Big back leg:= 50,58 78,22 92,86 100,86|Long feelers:- 40,2 18,8 8,28! 26,-4
Fly|Body:m 50,10 62,18 60,34 66,58 50,78:K|Left wing:p 42 34 222 50 26 .9 .4:S|Right wing:p 58 34 138 50 26 .9 .4:S
Centipede|Long body:U 14 6,40 30,32 54,42 78,32 100,40:O|Lots of legs:v 6 48 100 48 9 -12|Eye:@ 8 39
Beehive|Bumpy hive:m 50,4 66,10 70,24! 84,32 80,46! 94,56 86,70! 92,84 78,92 50,92:Y|Doorway:- 40,92! 40,74 50,68 60,74 60,92!:K|Bee trail:- 82,6 96,14 92,2 86,14 104,26
Honeycomb|First cell:= 50,6 72,18 72,44 50,56 28,44 28,18 z:Y|Second cell:= 28,44 50,56 50,82 28,94 6,82 6,56 z:O|Third cell:= 72,44 94,56 94,82 72,94 50,82 50,56 z:O
Inchworm|Arched body:U 13 6,78 22,74 32,42 52,26 72,44 80,74 98,78:G|Leaf edge:- -6,88 50,94 110,86|Eye:@ 97 77
#3-line plants
Tulip|Flower:- 26,8! 38,24! 50,4! 62,24! 74,8! 78,40 50,56 22,40 z:R|Stem:- 50,54 52,80 50,112|Leaf:- 50,110! 70,92 78,62! 58,78 z:G
Daisy|Petals in one line:f 50 34 32 8 .4:W|Middle:o 50 34 10:Y|Stem:<- 50,60 54,84 48,112
One-swirl rose|Swirl petals:s 50 30 27 3|Stem:- 50,57 53,82 50,112|Leaf:p 52 84 60 28 13:G
Sunflower|Big middle:o 50 34 17:N|Pointed petals:z 50 34 21 36 14:Y|Stem:<- 50,60 52,86 48,114
Bell flower|Bell:- 50,28! 62,32 66,52 82,66! 72,64! 60,74! 50,64! 40,74! 28,64! 18,66! 34,52 38,32 z:V|Curved stem:- 50,28 46,8 24,12 14,40 16,112|Leaf:p 16 86 50 34 12:G
Heart flower|Heart bloom:h 50 30 26:P|Stem:- 50,57 48,84 52,112|Leaf:h 66 86 10 60:G
Lily|Trumpet:- 14,2! 30,14 50,4! 70,14 86,2! 70,40 56,62 44,62 30,40 z:W|Stem:<- 50,60 52,86 48,114|Long leaf:p 49 110 40 48 11:G
Poppy|Floppy petals:- 50,14 72,2 94,18 86,42 72,50 50,58 28,50 14,42 6,18 28,2 z:R|Dark middle:o 50 34 10:K|Wobbly stem:- 50,58 56,80 46,96 50,114
Lotus|Middle petal:p 50 76 0 66 34 .6 .8:P|Side petals in one line:- 36,40! 12,24! 14,56 -6,48! 8,76 50,84 92,76 106,48! 86,56 88,24! 64,40!:P|Water:w -4 90 104 90 4 3
Crocus|Closed bloom:m 50,4! 60,16 72,14! 70,44 58,60 50,62:V|Stem:- 50,62 50,104|Grassy leaves:- 18,46! 36,74 50,104! 64,74 82,46!
Dandelion puff|Fluffy ball:z 50 32 22 32 26:W|Seed head:o 50 32 6:N|Stem:- 50,56 54,84 48,114
Thistle|Spiky tuft:- 34,36! 22,4! 36,16! 40,-4! 50,14! 60,-4! 64,16! 78,4! 66,36!:V|Round base:o 50 48 20 16:G|Stem:<- 50,60 48,84 52,114
Snowdrop|Drooping petals:- 34,34! 24,54 26,74! 34,62! 38,78! 44,62! 52,72! 50,50 40,34! z:W|Arching stem:- 37,34! 42,14 60,12 70,40 70,112|Leaf:p 70 110 28 50 10:G
Forget-me-not|Round petals:f 50 34 32 5 .4 .4:B|Middle:o 50 34 7:Y|Leafy stem:- 50,63 52,84! 74,72! 52,92! 50,112!
Leaf|Leaf shape:p 24 92 38 104 48 .7 .8:G|Middle line:- 12,106 40,72 80,22|Ladybug on the leaf:o 40 46 6:R
Maple leaf|Pointed leaf:M 50,0! 58,18! 70,12! 66,40! 80,28! 84,36! 98,36! 88,52! 92,60! 66,74! 68,82! 50,80!:R|Stem:- 50,80 50,106|Veins in one line:= 78,44 50,72 50,24 50,72 22,44
Oak leaf|Wavy leaf:m 50,0 62,8 58,20 76,26 66,40 82,50 66,60 74,74 58,80 50,92:O|Middle vein:- 50,16 50,112|Side veins:= 36,34 50,46 64,34 50,46 50,66 36,56 50,66 64,56
Fern|Curved stem:- 44,110 42,60 66,10|Left fronds in one zigzag:= 44,92 14,78 43,78 16,60 43,64 24,42 47,48 36,26 54,32|Right fronds in one zigzag:= 45,92 78,84 43,76 80,64 44,60 82,46 49,44 80,30 57,28
Three-leaf clover|Three leaves in one line:- 50,56! 28,50 22,30 36,24! 34,6 50,8! 66,6 64,24! 78,30 72,50 z:G|Stem:- 50,56 48,80 56,106|Leaf lines:= 32,38 50,54 50,22 50,54 68,38
Four-leaf clover|Four leaves in one line:- 50,46! 34,48 14,40 22,26! 24,12 44,22 50,46! 56,22 76,12 78,26! 86,40 66,48 50,46! 66,50 82,66 68,72! 60,86 48,68 50,46! 38,74 18,74 20,60! 12,52 34,46 50,46!:G|Stem:- 50,48 58,82 70,104|Lucky sparkle:t 96 10 3 10 4:Y
Ivy leaf|Pointy leaf:m 50,30! 62,18 84,18! 76,40 96,58! 66,62 50,98!:D|Stem:- 50,30 46,12 56,-4|Veins:= 74,32 50,42 50,80 50,42 26,32
Sprout|Left leaf:p 50 60 -58 46 26:G|Right leaf:p 50 60 52 46 26:G|Stem:- 50,60 48,82 50,104
Plant in a pot|Pot:= 26,62 74,62 66,100 34,100 z:O|Left leaves in one line:- 50,62! 30,56 12,30! 38,38 50,62! 40,30 48,0! 58,30 50,62!:G|Right leaf:- 50,62! 62,38 88,30! 70,56 z:G
Potted cactus|Prickly cactus:- 34,64! 30,30 50,10 70,30 66,64!:G|Pot:= 26,64 74,64 68,100 32,100 z:O|Flower on top:f 50 6 9 5 .4:P
Desert cactus|Tall cactus with arms:- 40,106! 40,78 18,72 14,44 24,42 28,60 40,62 40,16 50,4 60,16 60,52 72,50 76,32 86,34 84,60 60,68 60,106!:D|Sand:- -4,106 50,107 106,106|Sun:o 94 8 11:Y
Round cactus|Round body:o 50 52 36 34:G|Ribs in one line:- 50,18! 26,52 50,86! 50,18! 74,52 50,86!|Flower:f 50 14 12 6 .4:P
Aloe|Spiky leaves:- 34,72! 4,46! 24,52! 18,16! 38,40! 50,2! 62,40! 82,16! 76,52! 96,46! 66,72!:G|Pot:- 26,72! 74,72! 70,98 50,104 30,98 z:O|Pot stripe:- 28,82 50,88 72,82
Palm tree|Leaves in one line:- 50,34! 30,28 8,48! 14,22 36,20! 22,8 4,10! 30,-6 50,14! 70,-6 96,10! 78,8 64,20! 86,22 92,48! 70,28 z:G|Trunk:- 46,30! 50,60 42,106! 58,106! 60,60 54,30!:N|Sand:- 4,106 50,104 96,106
Round tree|Leafy ball:o 50 36 36:G|Trunk:= 43,68 41,106 59,106 57,68:N|Ground:- 10,106 50,107 90,106
Pine tree|Zigzag tree:M 50,-4! 66,24! 58,24! 76,52! 64,52! 88,84!:D|Trunk:= 43,84 43,104 57,104 57,84:N|Star:t 50 -8 4 10 5:Y
Weeping willow|Drooping leaves in one line:- 50,64! 42,40 38,90! 28,44 20,94! 14,44 4,86! 4,26 50,0 96,26 96,86! 86,44 80,94! 72,44 62,90! 58,40 50,64!:G|Trunk:- 46,60! 44,108! 58,108! 54,60!:N|Water:w 0 112 100 112 3 2
Cloud tree|Bumpy treetop:c 50 34 28 8 10:G|Trunk:- 44,68! 42,90 36,108! 64,108! 58,90 56,68!:N|Bird above:- 82,-4! 88,-10 93,-6 96,0! 99,-6 106,-10 112,-4!
Bonsai|Leafy pads in one line:- 20,34 8,28 16,14 32,14 44,-2 66,0 76,16 94,22 94,36 72,38 44,34 z:D|Bent trunk:- 52,36! 44,54 56,66 48,86! 62,86! 68,62 60,48 62,37!:N|Tray:- 14,86! 90,86! 82,100! 22,100! z:B
Bush|Bumpy bush:a 18 66 18 18 180 165 + a 50 44 28 26 -75 150 + a 82 64 18 18 5 175 + = 82,82 18,82:G|Berry:o 38 54 5:R|Another berry:o 66 60 5:R
Acorn|Cap:- 12,42! 18,18 50,10 82,18 88,42! z:N|Nut:- 20,42! 24,72 50,98! 76,72 80,42!:O|Stem:- 50,10 52,2 60,-6
Mushroom|Cap:- 6,50! 14,16 50,2 86,16 94,50! z:R|Stem:- 38,50! 40,76 32,96 68,96 60,76 62,50!:C|Spot:o 46 28 11 9:W
Cattail|Brown top:U 14 46,16 46,48:N|Stem:- 46,8! 46,-8! 46,8! + - 46,56 50,86 46,112|Long leaf:- 46,112! 62,76 80,28! 72,78 z:G
Wheat|Stem:- 50,112 50,60 56,0|Left grains in one zigzag:- 50,64! 32,54 34,42! 50,52! 34,40 36,28! 51,38! 38,26 42,14! 53,24!|Right grains in one zigzag:- 50,64! 70,56 68,44! 52,52! 70,42 70,30! 53,38! 70,28 70,14! 55,24!
Bamboo|Stem:= 40,108 40,-4 56,-4 56,108 z:G|Joints in one line:= 40,28 56,28 56,64 40,64|Leaf:- 56,28! 80,10 104,16! 80,30 z:G
Tree stump|Rings on top:o 50 40 34 13:C|Trunk:- 16,40! 14,72 4,94! 50,100 96,94! 86,72 84,40!:N|Inner ring:o 50 40 16 6
Lily pad|Pad with a notch:- 50,56! 86,30 96,58 74,82 26,82 4,58 18,32 48,26 z:G|Flower:t 32 50 7 15 6:P|Ripple:- -6,84 20,98 80,98 106,84
Big holey leaf|Heart leaf with notches:- 50,14! 66,2 90,14 96,34! 76,38! 96,46 90,64! 70,58! 80,76 68,88! 60,74! 50,104! 40,74! 32,88! 20,76 30,58! 10,64! 4,46 24,38! 4,34! 10,14 34,2 z:D|Middle vein:- 50,14 50,90|Stem:- 50,14 44,-4 28,-12
#3-line food and drink
Apple|Round apple:m 50,28! 62,18 86,26 86,58 66,86 50,81:R|Stem:- 50,28 51,16 58,6|Leaf:p 54 16 72 26 13:G
Pear|Pear shape:m 50,20 62,24 66,46 84,68 72,96 50,98:G|Stem:- 50,20 52,8 60,2|Leaf:p 53 11 -70 24 12:G
Banana|Curved banana:- 14,10! 22,6! 32,40 62,62 96,58! 98,68! 60,86 22,62 z:Y|Line along the side:- 20,16 28,50 58,74 92,66|Stem end:= 14,10 10,-2 20,-4 22,6:N
Orange|Round orange:o 50 54 36:O|Little star on top:t 50 26 2 6 5:G|Leaf:p 52 20 60 26 14:G
Lemon|Lemon with two tips:- -2,50! 12,44 34,22 66,22 88,44 102,50! 88,58 66,80 34,80 12,58 z:Y|Shine:- 26,46 34,36 46,32|Leaf:p 92 40 -30 28 14:G
Lime slice|Half circle:- 4,36! 96,36! 88,68 50,84 12,68 z:G|Inner rind:- 14,42! 86,42! 76,64 50,75 24,64 z:Y|Segments in one zigzag:= 22,60 50,42 38,72 50,42 62,72 50,42 78,60
Cherries|One cherry:o 24 74 19:R|The other cherry:o 72 78 19:R|Stems in one line:- 26,55 38,26 62,2! 66,30 72,59
Strawberry|Leafy top:= 22,18 38,24 40,6 50,20 60,6 62,24 78,18 68,36 32,36 z:G|Berry:m 50,28 74,24 86,42 70,76 50,94:R|Shine:- 26,48 32,62 40,72
Grapes|Bunch in one bumpy line:c 50 58 28 10 9 1.12:V|Stem:- 50,20 50,8 58,-4|Leaf:- 48,19! 40,2 22,0! 22,12! 12,20! 26,30 z:G
Pineapple|Spiky leaves:- 32,38! 8,20! 28,22! 22,-2! 40,14! 50,-14! 60,14! 78,-2! 72,22! 92,20! 68,38!:G|Oval fruit:o 50 70 27 34:Y|Criss-cross in one line:= 32,48 72,86 62,98 24,66 28,52 50,38 74,62 34,96 28,82 66,44
Watermelon slice|Red wedge:= 50,2 88,74 12,74 z:R|Green rind:- 12,74! 88,74! 92,84! 50,92 8,84! z:G|Seed:p 50 38 180 16 8 1 .4:K
Whole watermelon|Big oval:o 50 52 44 32:G|Wavy stripe:w 30 26 30 78 2 4|Another stripe:w 66 24 66 80 2 4
Avocado|Skin:m 50,2 64,10 70,36 86,62 74,92 50,98:D|Pale inside:m 50,14 58,18 62,40 74,62 66,82 50,86:Y|Round stone:o 50 62 13:N
Peach|Round peach:m 50,26! 62,16 90,28 88,60 68,86 50,90:O|Curved crease:- 50,26 36,50 48,78|Leaf:p 50 24 50 34 16:G
Kiwi fruit|Furry outside:c 50 50 38 26 2:N|Green inside:o 50 50 33:G|Seeds and middle:z 50 50 8 20 12:W
Coconut|Shell half:- 4,46! 12,84 50,98 88,84 96,46! z:N|White inside:o 50 46 46 13:W|Straw:- 60,46! 72,4! 90,-2!
Blueberry|Round berry:o 50 54 34:B|Little crown:t 50 42 7 15 5:B|Shine:- 26,62 32,74 44,80
Pomegranate|Fruit with a crown:- 38,20! 32,2! 42,8! 50,-2! 58,8! 68,2! 62,20! 90,40 86,76 50,92 14,76 10,40 z:R|Cut opening:- 34,46 52,36 70,48 60,72 40,70 z:P|Seeds in one line:- 40,56 46,48 50,56 56,48 62,54 58,64 50,62 46,66
Pumpkin|Whole outline:- 50,28! 70,18 98,34 96,70 72,88 50,82! 28,88 4,70 2,34 30,18 z:O|Two ribs in one line:- 50,28! 28,54 50,82! 72,54 50,28!|Stem:- 44,26! 44,12 34,4! 46,0! 56,12 56,26!:D
Carrot|Long root:- 34,28! 50,22 66,28! 60,64 50,106! 40,64 z:O|Leafy top in one line:- 44,24! 20,10 26,-6 40,4! 42,-18 50,-20 58,-18 60,4! 74,-6 80,10 56,24!:G|Three marks in one line:- 38,44 50,48! 62,58! 52,62!
Beet|Round root with a tail:m 50,34 72,36 82,56 64,78 52,92 50,112!:V|Left leaf:p 48 35 -24 48 20 .9 .5:G|Right leaf:p 52 35 24 48 20 .9 .5:G
Radish|Round radish:- 50,40 74,46 76,70 56,86 50,110! 44,86 24,70 26,46 z:R|Leaves in one line:- 48,40! 24,26 22,4 42,8 50,40! 58,8 78,4 76,26 52,40!:G|Shine:- 32,60 36,70 42,76
Onion|Onion shape:m 50,2! 54,24 82,42 84,70 62,90 50,92:N|Curved lines in one loop:- 50,16! 30,56 50,90! 70,56 50,16!|Roots:= 40,92 42,102 46,93 50,104 54,93 58,102 60,92
Garlic|Bulb:- 44,0! 46,24 16,48 14,76 50,92 86,76 84,48 54,24 56,0! z:W|Cloves in one line:- 50,28! 34,60 46,90! 54,90! 66,60 50,28!|Roots:v 40 92 60 92 3 -7
Potato|Lumpy potato:- 10,44 26,20 56,24 86,30 94,58 72,80 42,76 16,74 z:C|Potato eye:- 34,46 40,50 46,46|Another eye:- 62,58 68,62 74,58
Corn on the cob|Corn cob:m 50,0 64,12 66,50 50,78:Y|Two husks in one line:- 50,104! 24,80 20,34! 40,60 50,84! 60,60 80,34! 76,80 z:G|Kernels in one line:= 37,18 63,18 63,30 36,30 36,42 64,42 62,54 38,54
Chili pepper|Curved chilli:- 22,20! 38,14 54,22! 56,50 70,76 100,88! 58,92 28,62 z:R|Green cap:- 18,20! 26,8 46,6 58,20! 38,16 z:G|Stem:- 36,8 32,-4 38,-14
Bell pepper|Three bumps:- 50,24! 66,14 88,22 88,56 76,88 62,84! 50,92 38,84! 24,88 12,56 12,22 34,14 z:R|Stem:- 44,24! 46,10 38,0! 52,-2! 56,24!:G|Crease lines in one stroke:- 38,34 34,62 38,82! 50,60! 62,82! 66,62 62,34
Tomato|Round tomato:- 50,24 78,22 94,48 80,78 50,86 20,78 6,48 22,22 z:R|Leafy star:t 50 28 6 22 5 36:G|Shine:- 20,50 24,62 34,70
Eggplant|Green cap:- 46,34! 48,16 62,6! 76,14! 90,24! 80,42! 70,34! 60,44! z:G|Long plump body:- 56,26 74,34 78,62 60,92 28,96 12,78 24,58 42,46 z:V|Stem:- 69,9 74,0 86,-2
Broccoli|Bumpy top:- 20,54! 0,46 8,28! 10,8 32,12! 48,-6 64,10! 90,6 90,28! 102,44 80,54!:D|Thick stem:- 32,54! 40,74 38,98! 62,98! 60,74 68,54!:G|Branching line:- 40,72! 50,60! 60,72!
Egg|Egg shape:m 50,4 70,20 82,58 70,90 50,96:C|Shine:- 30,46 34,32 42,22|Shadow:- 24,100 50,104 78,100
Fried egg|Wobbly white:- 20,20 46,10 66,20 92,24 94,52 78,72 60,90 36,78 10,76 6,46 z:W|Round yolk:o 48 46 17:Y|Shine:- 38,46 41,38 48,35
Boiled egg in a cup|Egg:m 50,2 66,12 74,38 72,52 50,56:C|Egg cup:- 18,46! 82,46! 76,68 58,76 58,90 74,98! 26,98! 42,90 42,76 24,68 z:B|Crack:= 30,24 38,30 44,22 52,30 60,22 70,28
Bread loaf|Loaf:- 12,86! 14,50 2,40 10,16 50,10 90,16 98,40 86,50 88,86! z:C|One cut:- 32,24 38,34 40,46|Another cut:- 60,24 64,34 66,46
Toast|Slice of toast:- 14,92! 16,48 4,36 14,10 50,6 86,10 96,36 84,48 86,92! z:N|Melting butter:- 34,40! 62,34! 68,58! 58,60 56,72 50,62 40,66! z:Y|Steam:- 50,-2 44,-12 54,-20 48,-30
Baguette|Long bread:U 24 10,86 50,48 90,10:O|Cuts in one zigzag:= 20,60 36,72 36,46 54,58 54,30 70,42 70,14 86,26|Steam:- 26,40 18,32 28,24 20,14
Croissant|Crescent:- 2,74! 6,36 30,12 70,12 94,36 98,74! 78,62 68,46 50,42 32,46 22,62 z:O|Left folds in one line:- 14,26! 28,54! 34,46! 34,11!|Right folds in one line:- 86,26! 72,54! 66,46! 66,11!
Donut|Outside:o 50 50 42:C|Wavy icing:c 50 50 30 9 6:P|Hole:o 50 50 12:W
Cupcake|Swirly icing:- 14,56! 4,44 16,34! 14,22 30,20! 32,4 50,-6 68,4 70,20! 86,22 84,34! 96,44 86,56! z:P|Paper case:= 18,56 82,56 72,98 28,98 z:Y|Case folds in one zigzag:= 32,57 38,97 44,57 50,97 56,57 62,97 68,57
Slice of cake|Top:= 2,40 70,14 98,40 z:P|Side:= 2,40 98,40 98,86 2,86 z:C|Cream layer:w 2 62 98 62 5 2.5
Birthday cake|Dripping icing:- 6,40! 94,40! 92,60 80,54 70,66 58,54 48,68 36,54 24,64 12,54 z:P|Cake:= 6,46 6,94 94,94 94,46:Y|Candle and flame:- 45,44! 45,16! 50,16! 41,4 50,-14! 59,4 50,16! 55,16! 55,44!:B
Pie|Pie crust:c 50 50 38 18 5:O|Filling:o 50 50 32:R|Lattice in one line:= 36,22 36,78 50,82 50,18 64,22 64,78 78,64 22,64 18,50 82,50 78,36 22,36
Cookie|Round cookie with a bite:- 50,8 70,14! 66,28 80,32! 80,46 94,48! 88,78 50,94 10,78 4,46 18,16 z:C|Chocolate chip:o 34 38 7:N|Another chip:o 50 66 7:N
Muffin|Puffy top:- 20,48! 2,44 8,18 34,8 66,6 94,20 98,44 80,48! z:N|Paper case:= 18,48 82,48 74,92 26,92 z:C|Berry:o 46 28 7:B
Ice cream cone|Scoop:- 24,48! 14,40 18,14 50,-2 82,14 86,40 76,48! 68,54 60,46! 50,56 40,46! 32,54 z:P|Cone:= 24,50 76,50 50,112 z:C|Criss-cross in one line:= 36,50 60,88 42,92 66,50
Ice pop|Lolly:- 26,76! 26,24 50,0 74,24 74,76! z:B|Stick:= 44,76 44,104 56,104 56,76:C|Bite line:- 40,64! 40,28 41,24
Soft serve|Swirl top:- 24,56! 16,44 30,36! 24,24 38,18! 40,0 56,-12! 58,6 64,18! 78,24 70,36! 84,44 76,56! z:W|Cone:= 26,56 74,56 60,108 40,108 z:O|Chocolate stick:= 66,16 84,-14 92,-10 74,23:N
Lollipop|Round candy:o 50 34 32:R|Swirl:s 50 34 25 2.4|Stick:- 50,66 50,114
Wrapped candy|Round middle:o 50 50 22:R|Left wrapper:= 30,50 4,30 10,50 4,70 z:R|Right wrapper:= 70,50 96,30 90,50 96,70 z:R
Candy cane|Hooked cane:U 14 28,40 30,16 50,6 70,18 70,50 70,106:W|Stripes in one zigzag:= 64,96 77,88 63,76 77,68 63,56 77,46 64,34|Star:t 36 82 7 18 5:Y
Chocolate bar|Bar:r 20 4 60 60 4:N|Wrapper:= 14,46 26,54 38,46 50,54 62,46 74,54 86,46 86,104 14,104 z:R|Squares in one line:= 50,4 50,44 50,24 20,24 80,24
Pizza slice|Crust:U 13 6,20 50,12 94,20:O|Cheesy triangle:= 9,18 91,18 50,104 z:Y|Round topping:o 48 46 12:R
Hot dog|Sausage:U 15 0,46 50,54 100,46:R|Bun:- 8,50! 4,74 50,84 96,74 92,50!:C|Mustard squiggle:w 8 46 92 46 5 4
Burger|Top bun:- 6,40! 10,8 50,0 90,8 94,40! z:O|Wavy lettuce:- 0,44! 100,44! 96,56 84,50 72,62 60,50 48,62 36,50 24,62 12,50 z:G|Bottom bun:- 8,60! 92,60! 88,84 50,88 12,84 z:O
Taco|Shell:- 2,84! 8,48 50,22 92,48 98,84! z:Y|Bumpy filling:- 6,60! 0,30 21,26! 24,4 46,12! 58,-6 73,16! 94,14 90,36! 106,44 94,62!:G|Fold line:- 12,82 20,56 50,38
Sandwich|Top slice:= 4,44 60,14 98,36 40,66 z:C|Filling:- 4,46! 40,68! 98,38! 98,48 84,50 78,60 64,60 56,70 40,80! 26,70 18,64 4,56! z:G|Bottom slice:= 4,60 40,82 98,50 98,62 40,96 4,72 z:C
Cheese|Wedge top:= 4,46 76,10 96,46 z:Y|Front side:= 4,46 96,46 96,84 4,84 z:Y|Hole:o 40 64 10:O
Sushi|Rice on top:o 50 30 40 17:W|Salmon middle:o 50 30 15 7:O|Seaweed roll:- 10,30! 10,74 50,90 90,74 90,30!:K
Noodles|Bowl:- 4,44! 96,44! 84,80 66,94! 34,94! 16,80 z:R|Noodles in one loopy line:- 12,44! 18,26 30,40 36,24 48,40 54,22 66,40 72,26 82,36 88,44!|Chopsticks:= 52,38 88,-12 64,38
Bowl of rice|Bowl:- 8,46! 92,46! 80,80 62,92! 38,92! 20,80 z:B|Mound of rice:- 14,46! 26,20 50,12 74,20 86,46!:W|Steam:- 50,4 44,-6 56,-14 50,-24
Dumpling|Folded dumpling:- 2,74! 8,42 50,22 92,42 98,74! 50,86 z:C|Pleats in one line:- 14,46! 26,56! 30,34! 42,50! 48,26! 58,48! 66,30! 74,54! 84,42!|Steam:- 50,14 44,4 56,-4 50,-14
Chicken leg|Meat:- 60,56 38,60 12,48 8,20 34,4 60,14 70,38 z:O|Bone:- 62,54! 84,74 82,84 90,90 94,80 104,78 98,68 90,68 70,46!:W|Shine:- 20,34 26,22 38,16
Bacon|Wavy strip:w 4 20 104 20 2.5 6 + w 104 56 4 56 2.5 6 + = 4,20 4,20:R|Fat stripe:w 4 32 104 32 2.5 6|Another stripe:w 4 46 104 46 2.5 6
Pancakes|Syrup with a drip:- 24,32 50,22 76,32 74,41 60,43 58,62 49,62 47,44 28,41 z:N|Top pancake:o 50 34 42 14:Y|Rest of the stack:- 8,36! 4,46 10,52! 4,62 10,68! 4,80 50,92 96,80 90,68! 96,62 90,52! 96,46 92,36!:C
Waffle|Waffle:r 10 10 80 80 14:O|Upright lines:= 30,10 30,90 50,90 50,10 70,10 70,90|Cross lines:= 10,30 90,30 90,50 10,50 10,70 90,70
Honey jar|Jar:- 20,28! 6,42 6,84 22,96! 78,96! 94,84 94,42 80,28! z:Y|Lid:r 16 12 68 16 4:O|Label:h 50 60 20:W
Popcorn|Fluffy top:= 16,44 11,36 + a 24 26 16 16 -130 140 + a 50 12 19 17 -80 160 + a 76 26 16 16 -10 140 + = 89,36 84,44:W|Striped box:= 14,44 86,44 74,104 26,104 z:R|Stripes in one line:= 32,44 38,104 50,104 50,44 68,44 62,104
French fries|Box:- 10,44! 50,60 90,44! 80,102! 20,102! z:R|Fries in one line:= 18,60 12,14 24,12 28,50 28,-2 40,-2 42,54 46,4 58,6 58,54 66,-4 78,0 74,48 80,16 92,20 82,60:Y|Smile on the box:a 50 74 16 10 105 150
Cup of tea|Cup:- 10,34! 80,34! 76,66 62,78! 28,78! 14,66 z:B|Handle:- 79,40 100,40 98,62 76,62|Steam:- 45,24 38,12 52,2 45,-10
Mug|Mug:r 12 24 60 68 7:R|Handle:- 72,38 96,36 98,72 72,74|Heart:h 42 58 14:W
Glass of juice|Glass:= 18,20 82,20 72,98 28,98 z:O|Juice line:- 21,40 50,46 79,40|Straw:= 54,42 66,2 88,-6
Milkshake|Tall glass:- 24,40! 76,40! 64,96 78,104! 22,104! 36,96 z:P|Whipped cream:- 22,40! 12,26 30,24! 34,6 50,2 66,6 70,24! 88,26 78,40! z:W|Cherry on top:o 50 -5 8:R
Lemonade|Glass:= 20,22 80,22 72,96 28,96 z:S|Lemon slice:o 82 22 18:Y|Ice cube:= 38,48 58,42 64,62 44,68 z:W
Milk carton|Front:= 16,36 84,36 84,102 16,102 z:W|Folded top:= 16,36 30,12 70,12 84,36:B|Top fold:= 30,12 30,0 70,0 70,12:B
Water bottle|Bottle:m 50,16! 62,16! 62,26! 78,42 74,58! 78,70 76,102! 50,102!:S|Cap:r 38 2 24 14 2:B|Water line:w 23 58 77 58 2 2
Teapot|Round pot:o 50 56 34 28:T|Spout and lid in one line:- 22,72! 2,58 -8,28! 4,28! 14,44! 31,28! 46,24! 44,14 56,14 54,24! 69,28! 74,44!:T|Handle:- 82,42 104,34 108,66 80,72
#3-line things at home
Candle|Candle:r 34 40 32 62 2:C|Flame:p 50 34 0 38 18 1.1 .6 -8:Y|Dripping wax:- 34,48 40,62 46,50 54,72 60,50 66,56
Table lamp|Shade:= 32,4 68,4 90,48 10,48 z:Y|Stand:- 45,48! 40,76 28,100! 72,100! 60,76 55,48!:B|Pull cord:- 72,48 72,62
Light bulb|Bulb:- 38,72! 32,54 14,40 24,10 50,0 76,10 86,40 68,54 62,72! z:Y|Glowing wire:- 42,70 40,40 47,48 50,38 53,48 60,40 58,70|Screw cap:= 38,72 62,72 60,92 50,98 40,92 z:E
Lantern|Glass body:- 26,32! 18,60 26,88! 74,88! 82,60 74,32! z:Y|Handle:- 28,32! 30,2 50,-6 70,2 72,32!|Flame:p 50 80 0 36 17 1.1 .6:O
Flashlight|Torch body:= 4,36 24,30 24,70 4,64 z:Y|Handle:r 24 40 62 20 4:K|Beam:= 4,32 -30,12 -30,88 4,68:W
Wall clock|Clock:o 50 50 44:W|Hands:= 50,20 50,50 72,62|Pin:@ 50 50
Alarm clock|Face:o 50 58 34:W|Two bells in one line:- 24,34! 8,24 16,4 36,8 40,24! 60,24! 64,8 84,4 92,24 76,34!:R|Hands:= 50,36 50,58 66,66
Hourglass|Glass:- 20,10! 24,34 46,52 24,70 20,94! 80,94! 76,70 54,52 76,34 80,10! z:S|Sand:- 26,92! 36,78 50,72 64,78 74,92! z:Y|Falling sand:- 50,34 50,72
Key|Round handle:o 24 50 20:Y|Hole:o 20 50 7:W|Shaft and teeth:= 44,50 100,50 100,66 100,50 84,50 84,64
Padlock|Lock:r 14 42 72 54 8:Y|Loop:- 28,42! 28,10 50,-2 72,10 72,42!|Keyhole:- 46,82! 48,68 42,60 50,54 58,60 52,68 54,82! z:K
Door|Door:r 22 2 56 100 1:N|Little window:- 36,42! 36,22 50,12 64,22 64,42! z:S|Handle:@ 70 58
Window|Frame:r 10 6 80 88 2:S|Cross bars:= 50,6 50,94 50,50 10,50 90,50|Window sill:= 0,94 100,94 100,102 0,102 z:N
Chair|Back and back legs:= 24,104 24,0 34,0 34,46|Seat:= 24,48 82,48 82,58 24,58 z:N|Front leg:= 76,58 76,104
Armchair|Back:- 22,56! 20,16 50,4 80,16 78,56!:R|Seat:- 24,56! 50,50 76,56! 76,76! 24,76! z:P|Arms and base in one line:- 24,76! 24,54 2,42 0,60 8,92! 92,92! 100,60 98,42 76,54 76,76!:R
Stool|Round seat:o 50 24 34 11:R|Outer legs:= 24,32 14,102 24,60 76,60 86,102 76,32|Middle leg:= 50,36 50,108
Bed|Mattress and frame:= 2,30 2,96 2,82 104,82 104,96 104,58|Pillow:- 6,54 8,44 28,44 32,54 z:W|Blanket:- 28,54! 36,42 70,46 104,54! 104,82! 4,82! 4,56! z:B
Sofa|Back:- 14,50! 14,16 50,12 86,16 86,50!:T|Seat:- 14,50! 50,47 86,50! 86,68! 14,68! z:S|Arms and base in one line:- 14,68! 14,44 -4,42 -4,86! 104,86! 104,42 86,44 86,68!:T
Pillow|Soft square:- 4,14! 50,22 96,14! 90,50 96,86! 50,78 4,86! 10,50 z:P|Button:o 50 50 5:R|Crease:- 14,24 24,32 34,34
Hand mirror|Glass:o 50 34 24 28:S|Frame and handle:- 44,72! 18,58 14,22 50,-4 86,22 82,58 56,72! 58,108 42,108 z:V|Shine:- 36,38 40,24 50,16
Picture frame|Frame:r 6 10 88 80 1:N|Picture:r 18 22 64 56 1:S|Hills and sun in one line:- 18,68! 36,44 50,62! 62,48 82,68!
Vase|Curvy vase:m 50,4! 64,4! 58,22 82,52 74,82 62,98! 50,98!:B|Zigzag band:v 22 58 78 58 5 8|Base line:- 27,82 50,86 73,82
Curtains|Rail:- 0,8! 100,8!|Left curtain:- 6,8! 48,8! 40,44 14,60 18,98! 4,98! z:R|Right curtain:- 94,8! 52,8! 60,44 86,60 82,98! 96,98! z:R
Bathtub|Tub:- -2,44! 102,44! 94,80 76,88! 24,88! 6,80 z:W|Bubbles in one line:= 12,48 10,40 + a 24 32 14 14 -120 140 + a 50 22 17 15 -80 160 + a 76 32 14 14 -20 140 + = 90,40 88,48:S|Feet in one line:- 22,86! 16,100 28,98! 72,98! 84,100 78,86!
Toilet|Tank:r 54 0 40 40 3:W|Bowl:- 4,46! 94,40! 90,62 66,76 74,102! 32,102! 34,78 10,66 z:W|Lid:- 6,44! 10,38 56,36
Faucet|Tap:- 78,44! 44,40 16,46 12,72! 28,72! 34,60 78,64! z:E|Handle:= 54,42 54,22 36,22 72,22|Drop:p 20 78 180 24 13 1.2 .4:B
Bar of soap|Soap:r 8 44 84 40 14:P|Bubble:o 32 26 13:S|Little bubble:o 62 20 8:S
Toothbrush|Handle:U 9 0,72 50,64 102,56:B|Bristles:= 4,66 2,44 34,40 36,62:W|Toothpaste squiggle:- 4,42 10,30 18,38 24,28 34,36
Comb|Back of the comb:- 2,40! 6,24 94,24 98,40! z:V|Teeth in one line:= 6,40 6,78 14,78 14,40 22,40 22,78 30,78 30,40 38,40 38,78 46,78 46,40 54,40 54,78 62,78 62,40 70,40 70,78 78,78 78,40 86,40 86,78 94,78 94,40|Shine:- 14,32 40,30 60,30
Scissors|Left blade and handle:- 62,-2! 48,50 34,64 14,68 14,94 34,96 42,76 50,52!|Right blade and handle:- 38,-2! 52,50 66,64 86,68 86,94 66,96 58,76 50,52!|Screw:@ 50 48
Pencil|Long body:= 4,84 72,16 88,32 20,100 z:Y|Sharpened tip:= 4,84 -8,112 20,100:C|Eraser:- 72,16! 80,2 102,20 88,32!:P
Paintbrush|Handle:- 44,56! 96,-4! 104,4! 54,66! z:N|Bristles:- 40,54! 56,70! 36,96 2,104! 14,72 z:K|Paint swoosh:w 10 116 100 116 2 5
Crayon|Crayon body:r 32 32 36 72 2:R|Tip:= 34,32 44,4 56,4 66,32:R|Wavy label line:- 32,48 44,54 56,46 68,52
Paint palette|Palette with a thumb hole:- 40,8 84,14 100,46 78,60 80,82 50,94 10,74 4,34 z:C|Blob of paint:o 36 32 10:R|Another blob:o 66 32 10:B
Ruler|Ruler:r -4 36 108 30 1:Y|Marks in one line:= 6,36 6,50 6,36 20,36 20,44 20,36 34,36 34,50 34,36 48,36 48,44 48,36 62,36 62,50 62,36 76,36 76,44 76,36 90,36 90,50|Pencil line:- -4,30 104,30
Notebook|Cover:r 18 4 70 94 4:T|Spiral binding:- 20,14! 8,14 14,22 22,22! 20,34! 8,34 14,42 22,42! 20,54! 8,54 14,62 22,62! 20,74! 8,74 14,82 22,82!|Label:r 38 22 36 18 2:W
Open book|Left page:- 50,24! 28,12 2,18! 2,78! 28,74 50,86! z:W|Right page:- 50,24! 72,12 98,18! 98,78! 72,74 50,86! z:W|Lines of writing:- 60,36! 74,30 90,32! 90,44! 74,44 60,50! 60,62! 74,56 90,56!
Pile of books|Top book:r 20 16 58 20 3:R|Middle book:r 6 36 84 22 3:Y|Bottom book:r 14 58 80 24 3:B
Envelope|Envelope:r 2 20 96 62 1:C|Flap:= 2,20 50,56 98,20|Wax seal:o 50 56 9:R
Spool of thread|Top:o 50 16 34 11:N|Thread and base:- 26,24! 24,80! 12,86 50,102 88,86 76,80! 74,24!:R|Wound thread:- 26,36! 74,42! 26,50! 74,56! 26,64! 74,70! 90,72 100,60
Hammer|Handle:= 43,34 57,34 59,108 41,108 z:N|Head:- 28,10! 74,10! 88,14 100,34! 78,34 28,36! z:E|Flat face:r 14 6 14 34 2:E
Saw|Blade:= 30,24 108,48 106,56 100,50 98,58 92,52 90,60 84,54 82,62 76,56 74,64 68,58 66,66 60,60 58,68 52,62 34,70 z:E|Handle:- 34,18! 6,26 0,62 12,80 38,76! z:N|Hand hole:o 18 50 7 13 10:W
Screwdriver|Handle:- 6,96 0,84 32,50! 52,68! 20,102 z:R|Metal shaft:= 42,56 90,2 96,8 47,62:E|Handle groove:- 12,88 26,76 40,62
Screw|Round head:- 24,24! 28,6 72,6 76,24! z:E|Screw body:= 40,24 40,80 50,104 60,80 60,24:E|Thread in one zigzag:= 36,34 64,42 36,50 64,58 36,66 64,74 40,82 58,88
Ladder|Left rail:- 22,106! 34,-4!|Right rail:- 78,106! 66,-4!|Rungs in one zigzag:= 33,8 67,8 69,26 31,26 28,46 71,46 73,66 26,66 24,88 76,88
Bucket|Bucket:= 14,34 86,34 74,98 26,98 z:B|Rim:o 50 34 36 9:S|Handle:- 14,34 24,2 50,-8 76,2 86,34
Broom|Handle:- 50,-10! 50,50!|Brush:- 34,52! 66,52! 74,76 84,104! 16,104! 26,76 z:Y|Bristles in one zigzag:= 30,104 38,66 44,104 50,66 58,104 62,66 70,104
Shovel|Blade:- 28,58! 72,58! 74,88 50,110! 26,88 z:E|Shaft:- 50,58! 50,8!|Handle:- 50,8! 34,8 34,-8 66,-8 66,8 z:N
Watering can|Can:- 34,40! 82,40! 88,92! 28,92! z:G|Long spout:- 31,72! 14,40! -8,36! 0,24! 24,30! 33,52!:G|Handle:- 46,40 56,14 100,22 98,66 86,74
Fork|Outer prongs in one line:- 34,0! 34,34 50,50 66,34 66,0!|Inner prongs in one line:- 44,0! 44,34! 56,34! 56,0!|Handle:- 48,48! 45,104 50,110 55,104 52,48!
Spoon|Round bowl:o 50 24 18 24:E|Handle:- 47,48! 44,104 50,110 56,104 53,48!:E|Shine:- 40,28 41,16 48,8
Whisk|Outer wires:- 46,50! 22,24 30,-6 50,-12 70,-6 78,24 54,50!|Inner wires:- 48,50! 38,18 50,-12! 62,18 52,50!|Handle:r 43 50 14 58 6:N
Frying pan|Pan:o 36 46 36 34:K|Inside:o 36 46 28 26:E|Handle:= 72,40 116,38 116,54 72,52:N
Saucepan|Pan:- 8,36! 72,36! 70,84! 10,84! z:R|Long handle:= 72,42 118,38 118,48 72,52:K|Lid:- 6,36! 14,18 36,16! 36,6 44,6 44,16! 66,18 74,36!:R
Rolling pin|Roller:= 24,28 76,28 76,60 24,60 z:C|Left handle:- 24,38! 2,36 2,52 24,50!:N|Right handle:- 76,38! 98,36 98,52 76,50!:N
Kettle|Kettle body:- 26,34! 74,34! 90,90! 10,90! z:R|Spout:- 82,64! 100,52 104,30! 92,34 78,46!:R|Handle and lid:- 24,40! 14,4 50,-6 86,4 76,40!
Oven mitt|Glove:- 34,102! 30,60 26,20 48,0 70,18 72,50 88,36 98,46 76,80 74,102! z:R|Cuff:r 28 90 52 16 3:W|Heart:h 50 40 13:W
Phone|Phone:r 26 0 48 100 8:K|Screen:r 31 12 38 70 1:S|Button:o 50 91 4:W
Old telephone|Handset:- 2,34 2,14 50,2 98,14 98,34 78,36 72,24! 28,24! 22,36 z:R|Base:- 30,26! 70,26! 92,90! 8,90! z:R|Dial:o 50 58 17:W
Television|Set:r 4 26 92 64 8:N|Screen:r 14 36 58 44 8:S|Antenna in one line:= 24,0 50,26 78,-4
Camera|Camera:- 2,26! 28,26! 34,12! 66,12! 72,26! 98,26! 98,84! 2,84! z:K|Lens:o 50 54 21:S|Inner lens:o 50 54 11:B
Laptop|Screen:r 16 14 68 52 3:S|Keyboard:= 16,66 84,66 104,84 -4,84 z:E|Cursor arrow:= 42,28 58,42 49,43 42,52 z:W
Computer mouse|Mouse:- 26,48! 26,24 50,18 74,24 74,48 74,84 50,98 26,84 z:W|Buttons line:= 26,50 74,50 50,50 50,19|Cable:- 50,18 46,0 66,-10 54,-26
Headphones|Band:- 14,54 10,16 50,-6 90,16 86,54|Left pad:r 4 50 20 36 8:K|Right pad:r 76 50 20 36 8:K
Battery|Battery:r 8 30 80 40 3:Y|Tip:= 88,42 96,42 96,58 88,58:E|Lightning:= 52,34 36,52 48,52 42,66 60,48 48,48 z:W
Plug|Plug body:- 24,40! 76,40! 76,66 58,82! 42,82! 24,66 z:W|Two prongs in one line:= 34,40 34,14 42,14 42,40 58,40 58,14 66,14 66,40|Cable:- 50,82 50,98 30,104 34,118
Magnet|Horseshoe:- 8,90! 8,30 50,-2 92,30 92,90! 66,90! 66,38 50,26 34,38 34,90! z:R|Line across one end:- 8,72! 34,72!|Line across the other end:- 66,72! 92,72!
Magnifying glass|Lens:o 40 38 32:S|Handle:U 11 68,66 96,96:N|Shine:- 20,38 26,24 38,17
Gift|Box:= 8,40 92,40 92,98 8,98 z:P|Ribbon:= 50,40 50,98 50,68 8,68 92,68|Bow in one line:- 50,36! 22,34 20,6 50,36! 80,6 78,34 z:R
Shopping bag|Bag:= 14,34 86,34 92,100 8,100 z:Y|Handles:- 32,46! 34,8 50,2 66,8 68,46!|Heart:h 50 70 14:R
Basket|Basket:- 4,50! 96,50! 82,96! 18,96! z:N|Tall handle:- 12,50 20,8 50,-4 80,8 88,50|Weave in one zigzag:= 16,50 26,96 36,50 46,96 54,50 64,96 74,50 80,80
Suitcase|Case:r 4 26 92 62 7:N|Handle:- 36,26! 36,10 64,10 64,26!|Straps:= 24,26 24,88 76,88 76,26
Backpack|Bag:- 16,96! 14,34 50,6 86,34 84,96! z:B|Pocket:r 28 58 44 30 5:Y|Top loop:- 40,10 42,-6 58,-6 60,10
Coin|Coin:o 50 50 40:Y|Inner rim:o 50 50 31:Y|Star:t 50 50 8 20 5:W
Money bag|Tied sack:- 36,24! 24,2! 40,8! 50,0! 60,8! 76,2! 64,24! 96,62 84,94 50,100 16,94 4,62 z:C|String:- 34,24 50,29 66,24|Coin sign:o 50 64 15:Y
Umbrella|Canopy with scallops:- 2,50! 12,14 50,-4 88,14 98,50! 82,42 66,50! 50,42 34,50! 18,42 z:R|Hooked handle:- 50,46! 50,92 60,104 72,92!|Ribs in one line:- 34,50! 40,18 50,-4! 60,18 66,50!
Hand fan|Fan:- 50,92! -4,44! 12,14 50,0 88,14 104,44! z:P|Folds in one zigzag:= 50,92 16,14 50,92 38,4 50,92 62,4 50,92 84,14|Tassel:- 50,92 54,104 46,112
Coat hanger|Hook:- 50,42! 50,30 62,22 58,6 44,6 40,16|Hanger:- 50,42! 98,76 94,84 50,82 6,84 2,76 z:N|Clip:- 40,60 50,56 60,60
Bell|Bell:- 8,80! 24,64 24,26 50,8 76,26 76,64 92,80! z:Y|Clapper:- 40,80! 42,94 58,94 60,80!:O|Loop:- 44,10 42,-4 58,-4 56,10
Trophy|Cup:- 24,6! 76,6! 74,40 50,60 26,40 z:Y|Handles in one line:- 24,14! 0,10 6,38 30,42! 50,56! 70,42! 94,38 100,10 76,14!|Stand:- 46,58! 46,78! 28,82! 28,98! 72,98! 72,82! 54,78! 54,58!:N
Medal|Medal:o 50 72 26:Y|Ribbon:= 38,50 16,0 38,0 50,24 62,0 84,0 62,50:R|Number one:= 44,64 51,58 51,86
Globe|World:o 46 42 34:B|Land in one line:- 24,36 36,18 52,26 48,40 60,48 48,66 38,52 z:G|Stand:- 74,4! 94,30 88,64 60,84 48,84! 48,98! 26,100! 72,100!
Trash can|Bin:= 14,28 86,28 78,102 22,102 z:E|Lid:- 6,28! 10,16 40,14! 42,4 58,4 60,14! 90,16 94,28! z:E|Lines in one stroke:= 34,40 37,90 50,90 50,40 66,40 63,90
Dog bowl|Bowl:- 12,48! 88,48! 100,90! 0,90! z:R|Food:- 14,48! 20,30 34,34! 46,22 56,32! 72,24 86,48!:N|Bone:- 38,66 32,60 28,68 34,72 30,80 38,78 62,78 70,80 66,72 72,68 68,60 62,66 z:W
#3-line clothes
T-shirt|T-shirt:- 34,10! 50,22 66,10! 82,16 104,40! 84,54! 78,46! 78,98! 22,98! 22,46! 16,54! -4,40! 18,16 z:B|Neckline:- 28,13 50,34 72,13|Star:t 50 62 7 17 5:Y
Woolly sweater|Jumper:- 36,8! 64,8! 84,18 104,84! 86,90! 78,52! 78,98! 22,98! 22,52! 14,90! -4,84! 16,18 z:R|Collar:r 34 2 32 11 5:C|Zigzag pattern:v 23 62 77 62 5 8
Dress|Dress:- 34,4! 42,18 58,18 66,4! 66,40! 92,100! 50,106 8,100! 34,40! z:P|Belt:- 34,40 50,45 66,40|Wavy hem:w 13 90 87 90 5 3
Skirt|Waistband:r 26 16 48 12 2:V|Skirt:- 26,28! 74,28! 98,88! 82,96 66,88! 50,96 34,88! 18,96 2,88! z:V|Pleats in one line:= 40,28 33,86 50,28 50,90 60,28 67,86
Pants|Trousers:= 24,4 76,4 86,106 60,106 50,40 40,106 14,106 z:B|Waistband:= 23,16 77,16|Pocket:- 64,18! 66,32 79,34!
Sock|Sock:- 34,2! 70,2! 70,54 60,76 30,98 6,94 8,76 34,56! z:R|Cuff line:- 34,16 52,19 70,16|Toe line:- 14,70 26,78 30,97
Mitten|Mitten:- 28,78! 24,30 46,2 70,16 72,46! 90,36 98,50 72,78! z:T|Cuff:r 24 78 52 18 4:W|Snowflake:= 48,24 48,60 48,42 32,32 64,52 48,42 64,32 32,52
Glove|Five fingers in one line:- 30,98! 28,62! 4,44 10,34 28,46! 24,10 34,8 40,38! 42,-2 54,-2 54,38! 62,4 72,6 68,42! 80,22 90,26 74,72! 72,98! z:R|Cuff line:= 29,82 73,82|Button:o 52 90 4:Y
Pom-pom hat|Turned-up brim:r 8 64 84 20 8:W|Hat:- 16,70! 18,30 50,14 82,30 84,70!:B|Pom-pom:c 50 6 9 9 4:W
Baseball cap|Cap:- 10,64! 10,24 44,8 78,24 80,64! z:R|Brim:- 74,56! 104,58 116,74! 78,66! z:R|Button and seam:- 44,8! 44,2! 44,8! 56,34 54,64!
Top hat|Hat:- 24,72! 20,4! 80,4! 76,72! 104,72 104,84 50,90 -4,84 -4,72 z:K|Ribbon:= 24,56 76,56|Shine:- 32,14 34,30 34,46
Sun hat|Crown:- 24,54! 26,20 50,10 74,20 76,54! z:Y|Wide brim:- 24,48! -8,60 0,80 50,88 100,80 108,60 76,48!:Y|Flower:f 50 36 11 5 .4:P
Cowboy hat|Crown:- 26,58! 26,12 40,14 50,22 60,14 74,12 74,58! z:N|Curled brim:- 26,54! 6,44 -8,28! -6,68 50,80 106,68 108,28! 94,44 74,54!:N|Star:t 50 46 4 10 5:Y
Party hat|Pom-pom:z 50 2 5 12 10:Y|Pointed hat:- 50,12! 86,92! 50,98 14,92! z:P|Stripes in one zigzag:- 43,28! 62,38! 34,48! 73,62! 23,72! 82,84!
Witch's hat|Bent hat:- 24,76! 40,36 44,16 66,0! 62,22 64,40 76,76!:V|Wide brim:- 24,72! -6,78 4,94 50,98 96,94 106,78 76,72!:V|Buckle:r 42 58 16 14 1:Y
Chef's hat|Puffy top:- 22,58! 0,44 10,18 28,20! 32,0 68,0 72,20! 90,18 100,44 78,58!:W|Band:= 22,58 78,58 76,88 24,88 z:W|Fold:- 40,56 42,42 40,32
Crown|Pointed crown:= 8,84 2,24 28,50 50,10 72,50 98,24 92,84 z:Y|Band line:- 7,70 50,75 93,70|Jewel:o 50 46 6:R
Sneaker|Shoe:- 8,20! 36,22! 58,44 92,52 100,72! 6,72! z:B|Sole:r 2 72 102 14 6:W|Laces in one zigzag:= 34,34 48,28 42,44 56,37 52,52 66,44
Rain boot|Boot:- 28,4! 64,4! 64,54 94,68 98,92! 26,92! z:Y|Sole:r 22 92 80 10 3:K|Top band:= 28,18 64,18
Flip-flop|Sole:- 50,4 74,14 74,46 68,86 50,102 32,86 26,46 26,14 z:T|Straps in one line:- 28,58! 34,34 50,24! 66,34 72,58!|Little flower:f 50 24 8 5 .4:Y
Glasses|Left lens:r 0 34 40 34 12:S|Right lens:r 60 34 40 34 12:S|Bridge:- 40,46 50,40 60,46
Sunglasses|Lenses and bridge:- 0,34! 100,34! 96,64 66,68 56,46! 44,46! 34,68 4,64 z:K|Left arm:- 0,36! -10,24 -4,14|Right arm:- 100,36! 110,24 104,14
Ring|Sparkly gem:= 32,4 68,4 82,22 50,48 18,22 z:S|Gem lines:= 18,22 82,22 62,22 50,48 38,22|Band:<o 50 74 30
Necklace|String:- 8,8 16,50 50,72 84,50 92,8|Heart pendant:h 50 86 14:R|Shine:- 43,82 44,78 48,78
Bow tie|Knot:r 41 38 18 24 5:R|Left side:- 42,42! 4,18 6,50 4,82 42,58!:R|Right side:- 58,42! 96,18 94,50 96,82 58,58!:R
Tie|Knot:= 38,4 62,4 58,22 42,22 z:B|Long tie:= 42,20 58,20 68,88 50,110 32,88 z:B|Stripes in one zigzag:= 43,34 57,30 40,58 60,50 37,82 63,72
Purse|Bag:- 16,44! 84,44! 98,88 86,96 14,96 2,88 z:P|Handle:- 28,44 30,10 50,4 70,10 72,44|Clasp:o 50 56 8:Y
#3-line things that go
Car|Car body:- 2,66! 4,48 22,44! 34,22! 68,22! 82,44! 98,48 100,66! 86,66! 84,54 70,54 68,66! 34,66! 32,54 18,54 16,66! z:R|Back wheel:o 25 67 9:K|Front wheel:o 77 67 9:K
Van|Van body:- 0,72! 0,14! 66,14 78,18 90,44 100,48 100,72! z:T|Wheels in one line:- 11,66! 8,81 14,92 27,92 34,81 31,73.6! 67,73.6! 64,81 70,92 83,92 90,81 87,66!:K|Window:- 62,22! 74,24 84,44! 62,44! z:S
Bus|Bus:r -2 14 104 64 7:R|Windows in one line:= 6,44 6,24 28,24 28,44 28,24 50,24 50,44 50,24 72,24 72,44 72,24 94,24 94,44 6,44|Wheels in one line:- 13,72! 10,87 16,98 29,98 36,87 33,79.6! 69,79.6! 66,87 72,98 85,98 92,87 89,72!:K
Truck|Big box:r 0 6 64 64 1:Y|Cab:- 64,24! 84,24! 98,46! 98,70! 64,70! z:R|Wheels in one line:- 11,64! 8,79 14,90 27,90 34,79 31,71.6! 69,71.6! 66,79 72,90 85,90 92,79 89,64!:K
Tractor|Big wheel:o 26 64 24:K|Small wheel:o 86 76 12:K|Cab and engine:- 14,46! 14,10! 48,10! 52,40! 98,40! 98,74! 40,74! z:G
Bicycle|Back wheel:o 20 72 22|Front wheel:o 82 72 22|Frame in one line:= 34,34 26,34 30,34 38,50 20,72 50,72 70,42 38,50 50,72 70,42 82,72 66,30 78,24
Scooter|Pole and deck:- 58,2! 74,2! 66,2! 80,80! 24,80!|Back wheel:o 18 88 9:K|Front wheel:o 82 88 9:K
Skateboard|Deck:- -4,34! 14,48! 86,48! 104,34! 90,58! 10,58! z:P|Back wheel:o 24 66 8:Y|Front wheel:o 76 66 8:Y
Roller skate|Boot:- 18,2! 54,2! 52,34 84,46 90,68! 14,68! z:P|Wheels in one bumpy line:- 14,70! 12,88 32,88 32,72! 40,88 56,88 56,72! 64,88 86,88 90,70! z:Y|Laces in one zigzag:= 50,12 36,16 50,22 36,26 52,32 38,38 60,40
Steam train|Engine:= 4,8 40,8 40,34 74,34 74,14 86,14 86,34 96,34 96,72 4,72 z:R|Wheels in one looping line:- 4,80! 14,92 28,84 14,72 6,82! 40,92 58,84 46,72 36,82! 74,92 92,84 78,72 68,82!|Puff of smoke:c 92 -8 11 7 5:W
Sailboat|Hull:- 2,72! 98,72! 82,94 18,94 z:R|Big sail:- 46,-6! 46,64! 2,64! 28,36 z:W|Little sail:- 54,6! 54,64! 92,64! 76,34 z:Y
Paper boat|Boat:= 0,52 32,52 50,20 68,52 100,52 78,84 22,84 z:W|Fold line:= 32,52 50,60 68,52|Water:w -8 88 108 88 4 3
Rowboat|Boat:- -4,46! 50,58 104,46! 88,80 12,80 z:N|Oar:- 30,24! 74,92!|Water:w -10 90 110 90 4 3
Ship|Hull:= -4,58 104,58 88,90 14,90 z:K|Cabin:= 18,58 18,34 40,34 40,14 60,14 60,34 84,34 84,58:W|Portholes in one looping line:- 22,72! 30,66 36,74 26,80 24,70 46,72! 54,66 60,74 50,80 48,70 70,72! 78,66 82,74 72,80 70,72!
Submarine|Submarine body:- 0,60 16,38 60,36 92,48 104,36! 104,82! 92,70 60,84 16,82 z:Y|Tower and periscope:- 38,37! 38,20! 48,20! 48,2! 62,2! 62,8! 54,8! 54,20! 64,20! 64,37!:Y|Round window:o 32 60 10:S
Airplane|Body and tail:- 0,54 18,40 74,40 92,14! 104,14! 100,48 84,62 16,64 z:W|Wing:= 40,54 64,54 86,92 72,92 z:B|Windows in one zigzag:v 22 50 40 50 4 -4
Paper plane|Outline:= -4,42 104,4 62,86 38,58 z:W|Fold:= 104,4 38,58 34,88 48,68|Loopy trail:- -4,64 -14,84 6,96 14,84 0,82 -8,104 14,116
Helicopter|Body and tail:- 6,60 18,34 46,30 62,46! 108,42! 108,52! 66,60 54,80 18,80 z:O|Rotor:= -6,14 82,14 38,14 38,31|Landing skid:- 24,80! 24,92! 6,92! 70,92! 52,92! 52,79!
Rocket|Body:m 50,-8! 72,24 70,74 64,86! 50,86!:W|Fins and flame in one line:- 30,56! 8,74 10,98! 36,86! 42,98! 50,116! 58,98! 64,86! 90,98! 92,74 70,56!:R|Window:o 50 36 9:S
Hot-air balloon|Balloon:m 50,-6 78,2 90,34 74,62 58,78! 50,78!:R|Stripes in one line:- 44,78! 28,40 50,-6! 72,40 56,78!|Basket:= 44,78 40,92 40,108 60,108 60,92 56,78:N
Flying saucer|Glass dome:- 28,42! 32,14 50,8 68,14 72,42!:S|Saucer:- 28,40! -4,54 10,68 50,74 90,68 104,54 72,40!:E|Beam of light:= 32,72 14,112 86,112 68,72:Y
Cable car|Cabin:r 14 40 72 56 10:R|Window line:= 14,64 86,64 50,64 50,42|Cable and hook:= -4,24 104,0 50,12 50,40
Parachute|Canopy with scallops:- -2,42! 10,6 50,-10 90,6 102,42! 84,34 67,42! 50,34 33,42! 16,34 z:O|Strings in one zigzag:= -2,42 46,88 33,42 50,88 67,42 54,88 102,42|Parcel:r 38 88 24 20 2:N
Kite|Kite:= 60,-6 92,30 54,78 28,26 z:R|Cross sticks:= 60,-6 57,29 28,26 92,30 57,29 54,78|Tail with a bow:- 54,78 44,88 58,98! 44,106 44,92 58,98! 72,106 72,92 58,98! 48,112 62,122
Traffic light|Box:r 28 0 44 90 8:K|Red light:o 50 20 12:R|Green light:o 50 68 12:G
Stop sign|Eight sides:= 32,0 68,0 94,26 94,62 68,88 32,88 6,62 6,26 z:R|Inner line:= 35,8 65,8 86,29 86,59 65,80 35,80 14,59 14,29 z:R|Post:- 50,88! 50,120!
Signpost|Arrow sign:= 14,12 76,12 100,28 76,44 14,44 z:N|Post:<= 42,0 42,112 56,112 56,0:N|Ground:- 14,112 50,114 88,112
Wheelbarrow|Barrow:= 8,24 84,24 66,66 26,66 z:G|Handle and leg:= 66,66 104,34 116,34 104,34 74,60 82,92|Wheel:o 24 82 13:K
#3-line places
House|House in one line:= 40,98 14,98 14,42 2,42 50,2 98,42 86,42 86,98 60,98:C|Door:- 40,98! 40,68! 60,68! 60,98!:B|Round window:o 50 40 10:S
House in one zigzag|House with a cross:= 14,98 86,98 86,42 14,42 86,98 14,98 14,42 86,98 86,42 14,98 14,42 50,4 86,42|Curl of smoke:- 72,26 78,10 68,2 80,-14|Ground:- -4,102 50,104 104,102
Apartment building|Tall block:= 18,0 82,0 82,106 18,106 z:E|Windows in one line:= 30,14 44,14 44,34 30,34 30,14 30,46 44,46 44,66 30,66 30,46 56,46 70,46 70,66 56,66 56,14 70,14 70,34 56,34|Door:- 42,106! 42,84 50,78 58,84 58,106!:B
City skyline|Buildings in one line:= -4,96 -4,50 14,50 14,24 34,24 34,60 46,60 46,2 54,-10 62,2 62,40 80,40 80,64 104,64 104,96:V|Moon:o 90 12 11:Y|Star:t 12 4 3 10 4:Y
Castle|Towers and wall:= 0,98 0,20 9,20 9,28 18,28 18,20 27,20 27,48 36,48 36,40 46,40 46,48 54,48 54,40 64,40 64,48 73,48 73,20 82,20 82,28 91,28 91,20 100,20 100,98 z:E|Gate:- 36,98! 36,76 50,64 64,76 64,98!:N|Flag:= 50,40 50,8 74,16 50,24:R
Lighthouse|Tower:= 34,34 66,34 76,104 24,104 z:W|Lamp room and roof:= 36,34 36,14 28,14 50,-6 72,14 64,14 64,34:Y|Stripes in one zigzag:= 32,50 68,56 30,66 71,74 27,84 74,94
Windmill|Four sails in one line:= 50,34 38,-8 54,-12 50,34 96,22 100,38 50,34 62,76 46,80 50,34 4,46 0,30 50,34:W|Tower:= 36,30 64,30 76,106 24,106 z:R|Hill:- -4,110 50,104 104,110
Barn|Barn:= 6,98 6,44 22,16 50,0 78,16 94,44 94,98 z:R|Doors with a cross:= 32,98 32,58 68,58 68,98 32,58 32,98 68,58|Loft window:o 50 34 9:Y
Igloo|Dome:- 2,88! 8,38 50,12 92,38 98,88! z:S|Doorway:- 34,88! 34,64 50,54 66,64 66,88!:B|Ice block lines:= 8,52 34,52 34,22 34,38 76,38 76,60 95,60
Tent|Tent:= 50,4 98,92 2,92 z:O|Open flap:= 50,26 64,89 36,89 z:Y|Flag:- 50,4! 50,-14! 68,-8! 50,-2!
Pyramid|Sunny side:= 46,8 66,90 -6,90 z:Y|Shady side:= 46,8 104,82 66,90 z:N|Sun:o 90 8 11:O
Arched bridge|Bridge:- -8,40! 50,18 108,40! 108,78! 90,78! 84,50 58,50 56,78! 44,78! 42,50 16,50 10,78! -8,78! z:E|River:w -8 84 108 84 4 3|Another ripple:w 10 94 90 94 3 3
Wishing well|Roof:= 0,26 50,-6 100,26 z:R|Posts and rope:= 16,26 16,62 16,26 50,26 50,50 50,26 84,26 84,62|Stone wall:- 6,62! 94,62! 90,102! 10,102! z:E
Fence|Pickets in one line:= 0,96 0,24 10,10 20,24 20,96 27,96 27,24 37,10 47,24 47,96 54,96 54,24 64,10 74,24 74,96 81,96 81,24 91,10 101,24 101,96|Top rail:= -6,42 106,42|Bottom rail:= -6,76 106,76
Beach hut|Hut in one line:= 34,98 12,98 12,34 50,2 88,34 88,98 66,98:B|Door:- 34,98! 34,50! 66,50! 66,98!:Y|Row of flags:- 16,38! 26,46! 32,37! 42,46! 50,37! 58,46! 68,37! 76,46! 84,38!
Dog house|House in one line:= 32,96 16,96 16,42 4,42 50,2 96,42 84,42 84,96 68,96:R|Doorway:- 32,96! 32,64 50,50 68,64 68,96!:K|Bone sign:- 40,34 36,28 42,26 58,26 64,28 60,34 64,40 58,40 42,40 36,40 z:W
Temple|Pointed roof:= -2,30 50,0 102,30 z:Y|Columns in one line:= 10,30 10,84 24,84 24,30 38,30 38,84 52,84 52,30 64,30 64,84 78,84 78,30 90,30 90,84|Steps:= 2,84 98,84 98,92 106,92 106,100 -6,100 -6,92 2,92 z:C
Desert island|Island:- -4,86! 24,66 70,64 104,86! z:Y|Palm tree in one line:- 44,68! 54,40 48,12! 30,4 18,20! 34,-6 48,12! 40,-10 26,-14! 56,-16 48,12! 64,-6 82,10! 66,4 48,12!|Sea:w -10 92 110 92 4 3
Sandcastle|Castle:= 10,90 10,46 20,46 20,54 30,54 30,46 40,46 40,30 50,30 50,38 60,38 60,30 70,30 70,54 90,54 90,90 z:Y|Flag:= 55,38 55,2 78,10 55,18:R|Beach:- -6,92 50,94 106,92
#3-line sky and weather
Sun|Round sun:o 50 50 22:Y|Pointed rays:z 50 50 28 46 14:O|Smile:a 50 48 12 11 105 150
Sunrise|Half sun:- 18,64! 20,36 50,22 80,36 82,64!:Y|Rays in one zigzag:- 6,64! -8,44! 12,38! 6,14! 30,20! 36,-6! 50,12! 64,-6! 70,20! 94,14! 88,38! 108,44! 94,64!|Sea:w -8 68 108 68 4 3
Moon|Crescent:- 62,2! 10,10 6,74 66,94 92,70! 60,72 36,44 z:Y|Star:t 78 28 5 13 5:Y|Little star:t 100 52 3 8 5:Y
Sleepy moon|Crescent with a nose:- 62,0! 8,8 4,76 64,98 88,76! 62,74 54,62! 62,54! 50,48! 46,24 z:Y|Closed eye:- 28,40 35,46 42,40|Smile:- 34,68 42,74 52,72
Full moon|Round moon:o 50 50 42:C|Big crater:o 38 38 12 10:E|Little crater:o 64 64 8 7:E
Star|Five points:t 50 52 21 50 5:Y|One eye:@ 43 48|The other eye:@ 57 48
One-line star|Star without lifting:= 20,96 50,2 80,96 4,38 96,38 20,96|Sparkle:t 102 8 3 11 4:Y|Another sparkle:t -4 78 3 9 4:Y
Shooting star|Star:t 24 70 10 24 5 12:Y|Curved tail:- 34,48! 56,18 100,-4! 74,28 48,70!:S|Middle line:- 46,52 66,28 88,10
Ringed planet|Planet:o 50 50 27:O|Tilted ring:- 25,38! -2,56 -8,74 28,70 74,46 106,20 94,14 70,28!|Stripe:- 34,72 52,66 68,70
Planet Earth|Round planet:o 50 50 42:B|Land:- 30,18 50,14 60,28 44,36 48,50 34,62 22,46 z:G|More land:- 64,46 82,44 84,62 66,80 58,64 z:G
Comet|Icy ball:o 24 74 17:S|Long tail:- 14,56! 46,28 104,-8! 74,28! 96,28! 66,52! 78,58! 42,84!:Y|Streak:- 42,60 58,44 74,30
Cloud|Fluffy cloud:a 22 54 20 18 180 165 + a 50 36 27 26 -78 156 + a 80 52 20 20 5 175 + = 80,72 22,72:W|Two sleepy eyes in one line:- 34,48 40,53 46,48 56,48 62,53 68,48|Smile:a 51 56 8 6 105 150
Rain cloud|Cloud:a 22 36 20 18 180 165 + a 50 18 27 26 -78 156 + a 80 34 20 20 5 175 + = 80,54 22,54:E|One raindrop:p 32 62 180 28 14 1.2 .4:B|Another raindrop:p 68 66 180 28 14 1.2 .4:B
Thunder cloud|Cloud:a 22 36 20 18 180 165 + a 50 18 27 26 -78 156 + a 80 34 20 20 5 175 + = 80,54 22,54:V|Lightning bolt:= 56,50 34,78 48,78 38,106 72,70 56,70 68,50:Y|Rain line:- 24,62! 16,82!
Rainbow|Outer arch:- -4,80! 2,18 50,-6 98,18 104,80! 88,80! 84,30 50,12 16,30 12,80! z:R|Middle arch:- 12,80! 16,30 50,12 84,30 88,80! 72,80! 68,42 50,30 32,42 28,80! z:Y|Inner arch:- 28,80! 32,42 50,30 68,42 72,80! 58,80! 56,56 50,48 44,56 42,80! z:B
Raindrop|Big drop:p 50 -4 180 104 62 1.2 .4:B|Shine:- 32,62 34,78 46,88|Smile:a 54 58 11 9 105 150
Snowflake|First arm with tips:= 38,2 50,14 62,2 50,14 50,86 38,98 50,86 62,98|Second arm with tips:= 6,36 20,32 16,18 20,32 80,68 84,82 80,68 94,64|Third arm with tips:= 94,36 80,32 84,18 80,32 20,68 16,82 20,68 6,64
Snowman|Top hat:= 26,14 26,8 36,8 36,-14 64,-14 64,8 74,8 74,14 z:K|Two snowballs in one line:m 50,10 68,18 70,34 62,44! 82,56 86,84 68,104 50,106:W|Smile:a 50 24 10 9 105 150
Lightning|Big bolt:= 56,-4 18,54 44,54 28,104 84,38 56,38 78,-4 z:Y|Spark on the left:= 8,20 16,32|Spark on the right:= 86,62 96,74
Wind|Top gust:- 0,30 50,30 74,24 72,6 56,6 58,18|Middle gust:- -8,48 60,48 100,46 104,24 86,22 88,36|Bottom gust:- 6,66 56,66 80,72 76,90 60,88 64,76
Mountain|Snowy top:= 50,0 70,34 60,30 52,42 42,30 30,38 z:W|Mountain:= 50,2 104,92 -4,92 z:E|Path:- 50,92 66,80 44,70 56,58
Mountains and sun|Front mountain:= 34,24 78,90 -10,90 z:B|Back mountain:= 74,40 112,90 40,90 z:V|Sun:o 60 14 13:Y
Volcano|Dripping lava:- 32,42! 50,32 68,42! 70,62 61,60 54,78 48,60 42,70 34,60 z:R|Volcano:- 34,40! 66,40! 76,72 104,100! -4,100! 24,72 z:N|Cloud of smoke:- 42,32! 22,24 26,6! 34,-12 50,-4! 70,-16 76,6! 86,22 58,32!:E
Campfire|Flame:- 50,66! 20,60 22,34 36,18! 40,30 50,-6! 58,20 66,28! 80,40 76,62 z:O|Inner flame:- 50,64! 38,58 40,46 52,30! 62,46 62,58 z:Y|Crossed logs in one line:= 8,72 16,64 50,76 84,64 92,72 60,84 92,96 84,104 50,90 16,104 8,96 40,84 z:N
Iceberg|Tip above the water:= 26,40 38,12 52,22 64,2 82,40 z:W|Ice below:= 26,42 82,42 96,66 74,100 48,108 20,88 8,62 z:S|Water line:w -10 41 112 41 5 2
Crystals|Tall crystal:= 38,96 38,20 50,0 62,20 62,96 z:V|Left crystal:= 38,96 14,56 14,40 28,38 38,54 z:P|Right crystal:= 62,96 88,60 90,44 76,40 62,58 z:S
Galaxy|Big swirl:s 50 50 46 2.2|Star:t 92 8 4 11 4:Y|Another star:t 6 92 4 9 4:Y
Balancing stones|Top stone:o 48 16 16 10 -6:E|Middle stone:o 52 42 28 16 4:S|Bottom stone:o 48 78 44 20:E
#3-line faces and friends
Happy face|One eye:- 18,40 28,28 38,40|The other eye:- 62,40 72,28 82,40|Big smile:- 10,56! 50,68 90,56! 74,92 26,92 z:R
Sad face|One eye:@ 30 34|The other eye:@ 70 34|Sad mouth:- 26,82 50,64 74,82
Surprised face|One eye:o 28 34 10 13:S|The other eye:o 72 34 10 13:S|Round mouth:o 50 78 12 16:R
Winking face|Open eye:o 28 36 8 11:K|Winking eye:- 60,38 71,30 82,38|Smile:- 16,62! 34,84 66,84 84,62!
Cheeky face|Eyebrows and eyes in one line:- 14,34 26,22 38,34! 62,34! 74,22 86,34|Smile:- 12,56! 34,70 66,70 88,56!|Tongue:- 50,72! 50,92 62,102 74,92 72,67!:P
In-love face|Heart eye:h 26 34 18:R|The other heart eye:h 74 34 18:R|Smile:- 20,68! 38,86 62,86 80,68!
Dizzy face|Swirly eye:s 26 36 17 2.2|The other swirly eye:s 74 36 17 2.2|Wobbly mouth:w 22 80 78 80 2.5 5
Grumpy face|Frowning eye:- 14,24! 42,38! 34,50 18,46 z:K|The other frowning eye:- 86,24! 58,38! 66,50 82,46 z:K|Zigzag mouth:v 24 78 76 78 4 8
Ghost|Floaty ghost:- 12,96! 14,24 50,-2 86,24 88,96! 75,82! 62,96! 50,82! 38,96! 25,82! z:W|One eye:o 38 38 6 9:K|The other eye:o 62 38 6 9:K
One-eyed monster|Fuzzy body:c 50 54 36 16 7:G|Big eye:o 50 46 17:W|Toothy smile:- 30,72! 40,78 44,70! 50,80 56,70! 60,78 70,72!
Friendly alien|Head with feelers:- 50,92 20,66 10,32 26,14! 16,-10! 34,8! 50,4 66,8! 84,-10! 74,14! 90,32 80,66 z:G|Slanted eye:o 32 42 8 15 -28:K|The other eye:o 68 42 8 15 28:K
Robot|Head with an antenna:= 12,24 46,24 46,8 40,8 40,-4 60,-4 60,8 54,8 54,24 88,24 88,92 12,92 z:E|Eyes in one line:= 24,40 40,40 40,56 24,56 24,40 60,40 76,40 76,56 60,56 60,40:Y|Grid mouth:= 28,80 28,70 72,70 72,80 28,80 40,80 40,70 50,70 50,80 60,80 60,70
Face with long hair|Face and fringe:- 26,36! 44,34 60,20! 68,34 74,36! 74,66 50,84 26,66 z:C|Long hair:- 24,96! 4,90 10,24 50,0 90,24 96,90 76,96!:N|Smile:a 50 56 11 9 105 150
Curly-haired face|Face:o 50 58 26 28:C|Curls in one line:c 50 46 33 12 10:N|Smile:a 50 62 11 9 105 150
Bearded face|Nose:- 44,36 40,50 54,52|Woolly hat:- 14,30! 20,2 50,-14 80,2 86,30! z:R|Big bushy beard:- 14,34! 4,60! 12,80! 30,98! 50,108! 70,98! 88,80! 96,60! 86,34! 74,56 50,60 26,56 z:W
Mustache|Curly mustache:m 50,46! 62,34 80,44 98,36! 100,62 72,66 50,54!:N|Nose:- 42,8 38,30 62,30 58,8|Smile:a 50 64 16 11 110 140
Eye|Almond shape:- 0,50! 26,26 74,26 100,50! 74,74 26,74 z:W|Round middle:o 50 50 16:B|Lashes in one zigzag:- 8,38! 6,20! 24,24! 30,4! 42,18! 50,-2! 58,18! 70,4! 76,24! 94,20! 92,38!
Hand|Five fingers in one line:- 26,104! 24,72! -2,50 4,38 24,50! 20,6 32,4 38,38! 40,-8 54,-8 54,38! 64,0 76,4 70,42! 84,20 94,26 78,76! 74,104!:C|Line on the palm:- 34,78 50,70 68,76|Bracelet:- 26,94 50,99 75,94
Stick person|Head:o 50 12 14|Arms:- 14,56! 50,40! 86,24!|Body and legs:= 50,26 50,68 28,106 50,68 72,106
Dancing person|Head:o 58 8 13|Arms:- 14,16! 30,36 52,34! 74,46 94,26!|Body and kicking legs:- 56,21! 48,60! 60,82 44,104! 60,82 48,60! 76,64 100,80!
Mermaid's tail|Curvy tail:- 30,-4! 70,-4! 76,34 52,66 54,80! 84,78 100,104! 60,98 48,88! 26,110 2,100! 20,78 40,78! 30,50 22,30 z:T|Belt:- 30,8 50,15 71,8|Scales in one line:- 32,32! 40,40 48,32! 56,40 64,32! 58,50! 50,56 42,48!
#3-line toys, music and parties
Balloon|Balloon:- 50,72 16,44 20,6 50,-6 80,6 84,44 z:R|Knot:= 50,72 58,82 42,82 z:R|String:- 50,82 40,94 58,104 48,120
Heart balloon|Heart:h 50 30 38:P|Shine:- 22,28 24,14 34,8|Curly string:- 50,70 38,84 60,88 62,76 48,82 50,108
Teddy bear|Head and ears:m 50,8 60,8 64,-2 78,-2 80,14 74,20 72,40 50,50:N|Body, arms and legs:m 50,46 64,48 88,40 92,54 72,64 74,78 92,84 90,102 66,100 50,92:N|Muzzle:o 50 32 11 9:C
Spinning top|Top:- 6,36! 94,36! 82,62 54,92! 46,92! 18,62 z:R|Handle:r 45 8 10 28 3:Y|Wavy stripe:w 14 52 86 52 5 3
Yo-yo|Yo-yo:o 50 76 28:R|Star:t 50 76 7 17 5:Y|String:- 50,48! 50,4! 38,-4 42,-16 56,-14 50,4!
Soccer ball|Ball:o 50 50 44:W|Middle patch:= 50,34 66,46 60,64 40,64 34,46 z:K|Lines out to the edge:= 50,6 50,34 66,46 92,38 66,46 60,64 74,87 60,64 40,64 26,87 40,64 34,46 8,38
Basketball|Ball:o 50 50 44:O|Cross lines:= 50,6 50,94 50,50 6,50 94,50|Curved lines in one stroke:- 20,18! 36,50 20,82! 80,82! 64,50 80,18!
Tennis ball|Ball:o 50 50 44:Y|Left curve:- 22,16 38,50 22,84|Right curve:- 78,16 62,50 78,84
Beach ball|Ball:o 50 50 44:W|Middle stripe:- 40,18! 26,54 46,92! 74,86! 66,50 54,14! z:B|Little cap:o 46 16 10 6 -12:R
Football|Pointed oval:- -2,74! 14,32 62,10 102,26! 88,68 38,90 z:N|Seam:- 18,68 50,44 84,32|Laces:v 38 44 66 34 3 9
Bowling pin and ball|Pin:m 50,-6 62,4 60,28 72,62 62,98! 50,98!:W|Neck stripe:- 41,20 50,24 59,20|Ball:o 94 78 21:B
Tennis racket|Head:o 38 34 28 36 -28|Strings in one line:= 18,24 46,10 50,24 16,40 24,54 56,38 58,54 40,66|Handle:U 8 56,66 84,114:B
Golf flag|Flag:= 50,-4 90,12 50,28 z:R|Pole:- 50,-4! 50,92!|Green with a hole:- 40,92 60,92 98,98 50,110 2,98 z:G
Chess pawn|Round top:o 50 16 16:C|Body:- 38,28! 62,28! 58,40! 70,78 78,84! 22,84! 30,78 42,40! z:C|Base:r 14 84 72 14 4:C
Playing card|Card:r 16 0 68 100 6:W|Heart:h 50 50 20:R|Corner mark:= 24,24 30,8 36,24 33,18 27,18
Puzzle piece|Piece:- 10,24! 38,24! 30,6 50,-6 70,6 62,24! 90,24! 90,50! 72,42 62,60 72,78 90,70! 90,98! 10,98! z:B|One eye:@ 34 52|Smile:- 26,68 38,78 50,70
Rubber duck|Orange beak:- 20,24! 0,22 2,36 22,36!:O|Duck:- 18,28 34,2 60,12 58,42 72,52 98,38! 98,72 76,94 28,92 12,68 26,48 z:Y|Wing:- 44,62 58,80 78,62
Rocking horse|Horse:- 4,24! 18,4! 32,8 42,32 78,34 88,76! 74,76! 66,58 42,58 32,76! 18,76! 24,40 10,38 z:C|Curved rocker:- -6,66! 14,84 50,92 86,84 106,66!|Tail:- 82,38 100,40 98,62
Swing|Frame:= 2,104 20,0 80,0 98,104|Ropes:= 36,0 32,70 68,70 64,0|Seat:r 28 70 44 8 2:R
Seesaw|Plank:= -4,66 102,24 106,32 0,74 z:R|Stand:= 50,49 68,92 32,92 z:Y|Ball:o 12 50 9:B
Bow and arrow|Bow:- 20,0! 70,12 92,50 70,88 20,100!|String:= 20,0 14,50 20,100|Arrow:= -6,50 112,50 102,42 112,50 102,58
Target|Outer ring:o 50 50 46:R|Middle ring:o 50 50 29:W|Bullseye:o 50 50 12:R
Music note|Note head:o 32 82 17 13 -20:K|Tall stem and flag:- 47,78! 47,4! 56,26 82,34 74,62!|Curved line below:- 14,106 40,112 66,104
Two joined notes|Left note:o 20 84 15 11 -18:K|Right note:o 76 74 15 11 -18:K|Beam and stems:= 33,82 33,14 89,4 89,72 89,20 33,30
Guitar|Curvy body:- 50,40 68,46 64,62 80,82 66,108 50,110 34,108 20,82 36,62 32,46 z:O|Sound hole:o 50 76 9:K|Neck and headstock:= 45,41 45,-4 40,-20 60,-20 55,-4 55,41:N
Drum|Drum skin:o 50 34 42 14:W|Sides:- 8,38! 8,80! 24,92 50,96 76,92 92,80! 92,38!:R|Zigzag cords:- 9,44! 22,90! 36,50! 50,95! 64,50! 78,90! 91,44!
Triangle|Bent metal bar:= 58,86 96,86 50,8 4,86 46,86|Beater:- 60,48! 108,28!|Loop to hold:- 50,8 42,-8 58,-8 50,8
Trumpet|Bell and tube:- -4,20! 14,40 40,42! 100,42! 100,54! 40,54! 14,56 -4,78! z:Y|Looped pipe:r 40 54 44 24 11|Three valves in one line:= 48,42 48,26 54,26 54,42 60,42 60,26 66,26 66,42 72,42 72,26 78,26 78,42
Piano keys|Outside:r 0 14 100 74 2:W|White key lines:= 25,14 25,88 50,88 50,14 75,14 75,88|Black keys in one line:= 18,15.6 18,58 32,58 32,15.6 43,15.6 43,58 57,58 57,15.6 68,15.6 68,58 82,58 82,15.6:K
Maracas|Left maraca:- 40,96! 24,48 6,34 8,8 34,4 42,28 34,46 48,92! z:R|Right maraca:- 56,96! 72,48 92,38 94,12 70,4 58,26 64,46 48,94! z:Y|Stripe:- 8,24 22,30 40,18
Microphone|Round top:o 50 26 24:E|Handle:= 34,46 66,46 58,106 42,106 z:K|Criss-cross in one line:= 34,12 64,42 48,48 28,26 40,6 72,34 66,10 34,42
Record|Disc:o 50 50 46:K|Label:o 50 50 16:R|Groove:s 50 50 38 1 90
Christmas ornament|Shiny ball:o 50 60 38:R|Cap and hook:- 42,23! 42,12! 50,12! 46,0 56,0 52,12! 58,12! 58,23!:Y|Zigzag band:v 14 60 86 60 6 9
Christmas stocking|Fluffy cuff:r 30 0 48 20 9:W|Stocking:- 34,20! 74,20! 72,60 60,84 24,98 6,86 14,70 34,58 z:R|Toe line:- 22,65 34,78 30,96
Party flags|String:- -6,14 50,30 106,14|Flags in one line:= 0,16 14,50 26,23 40,58 50,30 62,58 76,24 88,50 100,16:R|Second string:- -6,60 50,76 106,60
Magic wand|Star:t 72 24 12 28 5 14:Y|Stick:U 5 58,44 6,108:K|Sparkle:t 28 30 3 11 4:P
Jack-o'-lantern|Pumpkin with a stem:- 44,22! 42,4! 56,2! 56,22! 78,16 102,40 94,82 66,94 34,94 6,82 -2,40 22,16 z:O|Eyes in one line:= 18,50 30,34 42,50 18,50 30,34 42,50 58,50 70,34 82,50 58,50:Y|Toothy grin:= 16,62 30,68 36,62 44,70 56,70 64,62 70,68 84,62 70,84 58,78 50,86 42,78 30,84 z:Y
Heart|Big heart:h 50 48 46:R|Shine:- 16,46 18,26 32,18|Little heart:h 96 90 13:P
Heart with an arrow|Heart:h 50 48 38:P|Arrow tip:= 84,28 112,12 104,6 112,12 110,22|Arrow tail:= 22,68 -8,86 -14,80 -8,86 -8,96
Broken heart|Left half:- 50,24! 30,2 4,16 6,46 44,88! 38,68! 52,54! 38,42! z:R|Right half:- 58,24! 78,2 104,16 102,46 54,90! 48,70! 62,56! 48,42! z:R|Plaster:r 30 -14 40 12 6:C
Two hearts|Front heart:h 34 58 32:R|Back heart:h 72 34 28:P|Sparkle:t 86 84 3 11 4:Y
Flag|Pole:- 12,-6! 12,108!|Wavy flag:- 12,0! 40,-8 64,8 98,0! 98,54! 64,62 40,46 12,54! z:T|Heart:h 54 28 15:W
Treasure chest|Lock:r 40 34 20 24 3:Y|Curved lid:- 2,44! 4,14 20,4 80,4 96,14 98,44! z:N|Box:r 2 44 96 48 2:N
Treasure map|Old paper:- 4,8! 28,14 50,4 76,12 98,4! 92,46 100,90! 72,84 48,94 24,86 0,92! 8,50 z:C|Wiggly path:- 16,74 32,56 44,68 54,50 44,34 62,28|X marks the spot:= 68,20 84,38 76,29 84,20 68,38
Shield|Shield:- 50,8! 70,18 92,16! 92,58 50,102! 8,58 8,16! 30,18 z:B|Cross on the shield:- 50,8! 50,102! 50,48! 8,46! 92,46!|Star:t 71 32 4 9 5:Y
Bubbling cauldron|Pot:- 12,38! 88,38! 104,70 80,100 20,100 -4,70 z:K|Bubbles in one line:- 14,38! 8,26 26,22! 26,4 44,14! 54,-4 68,14! 88,10 86,38!:G|Drip:- 30,38! 30,54 38,54 40,46 46,46 48,64 56,64 58,38!:G
Magic potion|Bottle:- 40,10! 40,34 10,68 14,98! 86,98! 90,68 60,34 60,10! z:S|Potion:- 14,72! 32,66 50,74 68,66 86,72! 82,94! 18,94! z:V|Cork:= 38,10 40,-6 60,-6 62,10 z:N
Magician's hat|Rabbit ears in one line:- 34,38! 24,2 34,-14 46,34! 56,-14 68,2 64,38!:W|Hat:- 6,40 50,30 94,40 80,50! 74,100! 26,100! 20,50! z:K|Ribbon:- 22,64 50,70 78,64
Arrow|Curvy arrow:- 0,80! 30,86 64,70 72,34! 56,38! 80,4! 104,32! 88,32! 80,82 36,104 0,96! z:O|Little dash:- 6,56! 26,56!|Another dash:- 2,38! 18,38!
Infinity loop|Loop without lifting:- 50,50 74,26 98,50 74,74 50,50 26,26 2,50 26,74 z|Heart on one side:h 74 50 9:R|Heart on the other side:h 26 50 9:P
`;
let group = '';
for (const row of PICTURES.trim().split('\n')) {
  if (row[0] === '#') group = row.slice(1); else FLOWERS.push({ ...threeLines(row), group });
}
}

;return FLOWERS; });
