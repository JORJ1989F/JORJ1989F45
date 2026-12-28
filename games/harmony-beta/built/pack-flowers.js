/* made by build.js; change the original file instead */
PACK("flowers", () => {
/* The 100 flowers. fl(id, name, botanical name, group, what makes it recognisable, drawing) */
const FLOWERS = [];
const fl = (id, name, latin, group, tip, draw) => FLOWERS.push({ id, name, latin, group, tip, draw });
const DAISY = 'Daisy family', OPEN = 'Open blooms', LAYER = 'Layered blooms', BULB = 'Bulbs and lilies', SPIKE = 'Spikes and clusters', EXOTIC = 'Exotics';

/* ---------- Daisy family ---------- */
fl('daisy', 'Daisy', 'Bellis perennis', DAISY, 'Leave tiny gaps between the petals. Real daisies are never perfectly even.', S => {
  S.guide(200, 140, 102); S.disc(200, 140, 26, { tex: 'dots' });
  S.ring(200, 140, { n: 13, r0: 18, L: 82, W: 31, a: .45, b: .33, fill: S.gr(200, 140, 105, '#cfd8f3', '#ffffff'), hint: 'A long loop that starts and ends at the centre.' });
  S.stem([[200, 165], [206, 300], [194, 450]], 6); S.leaf(.86, -1, 110, 36, { a: 1.3, b: .5 }); S.leaf(.9, 1, 95, 34, { a: 1.3, b: .5 });
});
fl('sunflower', 'Sunflower', 'Helianthus annuus', DAISY, 'The centre is huge, almost half the width of the flower.', S => {
  S.guide(200, 140, 108); S.disc(200, 140, 50, { fill: '#8a5a33', tex: 'grid', hint: 'A big circle. Sunflowers are mostly centre.' });
  const g = S.gr(200, 140, 115, '#f39a1d', '#ffd23f');
  S.ring(200, 140, { n: 13, r0: 44, L: 62, W: 37, a: .7, b: .8, fill: g, hint: 'A plump petal with a pointed tip.' });
  S.ring(200, 140, { n: 13, r0: 44, L: 66, W: 32, a: .6, b: .8, off: 14, fill: '#f0a01f', name: 'Back petal', hint: 'Only the tip shows. Stop your line where it meets a front petal.' });
  S.stem([[200, 190], [206, 320], [198, 470]], 12);
  S.leaf(.45, -1, 118, 78, { a: .35, b: .95, sv: 3, d: 62 }); S.leaf(.6, 1, 112, 74, { a: .35, b: .95, sv: 3, d: 60 });
});
fl('gerbera', 'Gerbera', 'Gerbera jamesonii', DAISY, 'A tidy frill of tiny petals sits between the centre and the long ones.', S => {
  S.guide(200, 145, 108); S.disc(200, 145, 15, { fill: '#5b3a2a', tex: 'dots', n: 12 });
  S.add(fringe(200, 145, 19, 33, 20, { rnd: S.r, flat: .1 }), { say: 'Inner frill', hint: 'One zigzag line all the way round.', fill: '#ffb27d' });
  const g = S.gr(200, 145, 110, '#f0502f', '#ff8a5c');
  S.ring(200, 145, { n: 15, r0: 20, L: 88, W: 30, a: .4, b: .33, fill: g, hint: 'A long strap with a rounded end.' });
  S.ring(200, 145, { n: 15, off: 12, r0: 20, L: 90, W: 27, a: .4, b: .35, fill: '#dd4527', name: 'Back petal', hint: 'Just the rounded tip, peeking through the gap.' });
  S.stem([[200, 230], [207, 340], [197, 475]], 11);
});
fl('black-eyed-susan', 'Black-eyed Susan', 'Rudbeckia hirta', DAISY, 'The dark centre is a raised dome, so draw it taller than it is wide.', S => {
  S.guide(200, 150, 108, 84); S.add([...ell(200, 142, 25, 27, 0, -95, 190), ...ell(200, 146, 25, 17, 0, 95, 170)], { say: 'Domed centre', hint: 'Like a little gumdrop.', fill: '#4a2c20' });
  S.dots(range(15).map(i => { const q = Math.sqrt((i + .6) / 15) * 18; return [200 + Math.sin(i * 2.4) * q, 138 - Math.cos(i * 2.4) * q * .9]; }), { say: 'Dots on the dome', hint: 'Scatter them; keep them small.' });
  S.ring(200, 150, { n: 12, r0: 16, L: 92, W: 36, a: .5, b: .55, k: .8, fill: S.gr(200, 150, 108, '#ee8a12', '#ffcb2e'), crease: { sp: [-.13, .13], to: .8, from: .25, say: 'Two creases in each petal' }, hint: 'Long and slightly pointed.' });
  S.stem([[200, 180], [194, 310], [204, 465]], 6); S.leaf(.5, 1, 92, 28, { d: 40 }); S.leaf(.7, -1, 100, 32, { d: 42 });
});
fl('coneflower', 'Coneflower', 'Echinacea purpurea', DAISY, 'The petals droop like a skirt under a spiky cone.', S => {
  S.guide(200, 128, 52, 42, 'the cone');
  const c = S.add([...fringe(200, 130, 48, 58, 17, { k: .85, from: -95, sweep: 190, flat: .02, rnd: S.r }), ...ell(200, 135, 48, 16, 0, 95, 170)], { say: 'Spiky cone', hint: 'A dome with a zigzag edge.', fill: '#c8612a' });
  for (const r of [0, 1, 2]) S.ln(ell(200, 132, 38 - r * 9, 30 - r * 9, 0, -80, 160), { on: c, w: .8, say: r ? undefined : 'Curves over the cone', hint: 'Three rainbow lines, one inside another.' });
  S.ring(200, 138, { angs: [[180, 1], [158, 1.02, 8], [202, 1.02, -8], [136, 1, 22], [224, 1, -22], [115, .92, 38], [245, .92, -38]], r0: 22, L: 118, W: 38, a: .4, b: .33, teeth: 2, td: .04, fill: S.gr(200, 130, 150, '#c24a94', '#f29ac7'), crease: { from: .25, to: .8, sp: [-.15, .15], say: 'Creases down the petals' }, hint: 'Start under the cone and let it hang.' });
  S.stem([[200, 200], [205, 330], [195, 470]], 7); S.leaf(.55, 1, 95, 30, { d: 40 }); S.leaf(.72, -1, 95, 30, { d: 40 });
});
fl('cosmos', 'Cosmos', 'Cosmos bipinnatus', DAISY, 'Eight wide petals with nibbled ends, on threadlike leaves.', S => {
  S.guide(200, 140, 106); S.disc(200, 140, 15, { tex: 'dots', n: 14 });
  S.ring(200, 140, { n: 8, alt: true, r0: 10, L: 96, W: 66, a: .9, b: .28, teeth: 3, td: .07, fill: S.gr(200, 140, 108, '#d8559a', '#f8b9d6'), crease: { sp: [-.2, .2], from: .2, to: .82, say: 'Pleats in each petal' }, hint: 'Narrow at the centre, wide at the end, with three soft teeth.' });
  S.stem([[200, 165], [210, 320], [196, 470]], 4); S.fern(.55, -1, 88); S.fern(.7, 1, 92);
});
fl('zinnia', 'Zinnia', 'Zinnia elegans', DAISY, 'Work in rings. Each ring peeks out from behind the last.', S => {
  S.guide(200, 145, 102); S.disc(200, 145, 14, { fill: '#7b2c3b' });
  S.add(fringe(200, 145, 13, 21, 8, { flat: .1 }), { say: 'Ring of tiny stars', hint: 'A bumpy yellow collar.', fill: '#ffd34d' });
  const g = S.gr(200, 145, 104, '#c9203f', '#ff6f6f'), o = { a: .5, b: .32, fill: g };
  S.ring(200, 145, { n: 9, r0: 14, L: 34, W: 25, ...o, name: 'Inner petal', hint: 'Short and round.' });
  S.ring(200, 145, { n: 11, r0: 22, L: 52, W: 32, off: 16, ...o, name: 'Middle petal', hint: 'Place each one in the gap between two inner petals.' });
  S.ring(200, 145, { n: 13, r0: 32, L: 70, W: 36, off: 5, ...o, name: 'Outer petal', hint: 'The widest ring. Keep the ends blunt.' });
  S.stem([[200, 230], [204, 340], [196, 472]], 8); S.leaf(.4, -1, 82, 40, { a: .4, sv: 2 }); S.leaf(.4, 1, 82, 40, { a: .4, sv: 2 });
});
fl('aster', 'Aster', 'Symphyotrichum novi-belgii', DAISY, 'Lots of very thin petals. Let a few cross over each other.', S => {
  S.guide(200, 138, 100); S.disc(200, 138, 20, { tex: 'dots', n: 18, fill: '#f2a81d' });
  S.ring(200, 138, { n: 24, r0: 16, L: 82, W: 16, a: .4, b: .4, jit: .09, fill: S.gr(200, 138, 104, '#6d56c9', '#b3a2f2'), hint: 'A thin finger. Vary the lengths a little.' });
  S.stem([[200, 215], [194, 320], [204, 465]], 6); S.leaf(.35, 1, 78, 17, { d: 42 }); S.leaf(.52, -1, 84, 18, { d: 42 }); S.leaf(.7, 1, 84, 19, { d: 42 });
});
fl('chamomile', 'Chamomile', 'Matricaria chamomilla', DAISY, 'A tall yellow button with white petals that fall backwards.', S => {
  const head = (x, y, s, w) => {
    S.add([...ell(x, y, 21 * s, 24 * s, 0, -95, 190), ...ell(x, y + 2, 21 * s, 14 * s, 0, 95, 170)], { say: `${w} flower: button`, hint: 'A dome like a thimble.', fill: '#f5bf34' });
    S.dots(range(12).map(i => { const q = Math.sqrt((i + .6) / 12) * 15 * s; return [x + Math.sin(i * 2.4) * q, y - 5 * s - Math.cos(i * 2.4) * q * .9]; }), { say: 'Dots on the button' });
    S.ring(x, y + 4, { angs: [[180, .8], [150, .85, 6], [210, .85, -6], [120, .98, 16], [240, .98, -16], [93, 1, 24], [267, 1, -24], [68, .85, 34], [292, .85, -34]], r0: 13 * s, L: 56 * s, W: 24 * s, a: .45, b: .33, fill: S.gr(x, y, 70 * s, '#ccd6ee', '#fff'), hint: 'A soft loop that hangs down a little.' });
  };
  S.guide(170, 130, 72, 60); head(170, 125, 1.05, 'Big'); S.stem([[171, 180], [184, 310], [200, 470]], 4.5, { hint: 'One long curve down to the ground.' });
  const [x, y] = S.at(.62); head(290, 215, .72, 'Small'); S.stem([[290, 258], [262, 318], [x, y]], 4, { name: 'side stem', grow: 1 });
  S.st = spline([[171, 180], [184, 310], [200, 470]]); S.fern(.45, -1, 74, { d: 50 }); S.fern(.82, 1, 74); S.fern(.86, -1, 74, { d: 55 });
});
fl('marigold', 'Marigold', 'Tagetes erecta', DAISY, 'A pompom of ruffles: one wavy ring inside another.', S => {
  S.guide(200, 140, 102);
  [[10, 6, 6], [24, 8, 9], [40, 10, 11], [57, 12, 12], [74, 13, 13], [88, 15, 14]].forEach(([r, n, h], i) => {
    S.add(scallop(200, 140 - (5 - i) * 1.5, r, n, h, { rot: i * 17 + S.r() * 10 }), { say: `Ruffled ring ${i + 1} of 6`, hint: i ? 'Go right round in little bumps, a bit bigger each time.' : 'Start with a tiny cloud in the middle.', fill: ['#e0620f', '#ee7412', '#f58719', '#fa9a25', '#ffad33', '#ffbf47'][i] });
  });
  S.stem([[200, 235], [205, 340], [196, 470]], 8); S.pinnate(.5, -1, 82, { n: 4, l: 34, w: 11 }); S.pinnate(.62, 1, 82, { n: 4, l: 34, w: 11 });
});
fl('calendula', 'Calendula', 'Calendula officinalis', DAISY, 'Two layers of straight, narrow petals with squared tips.', S => {
  S.guide(200, 142, 100); S.disc(200, 142, 20, { fill: '#8f4318', tex: 'dots', n: 16 });
  const g = S.gr(200, 142, 102, '#f27a14', '#ffb43c');
  S.ring(200, 142, { n: 14, r0: 15, L: 62, W: 23, a: .3, b: .26, teeth: 3, td: .05, fill: g, name: 'Front petal', hint: 'A flat strap with a squared-off end.' });
  S.ring(200, 142, { n: 14, off: 13, r0: 15, L: 84, W: 25, a: .3, b: .26, teeth: 3, td: .04, fill: '#ef8a1f', name: 'Back petal', hint: 'Same shape, a bit longer, showing in the gaps.' });
  S.stem([[200, 225], [194, 330], [202, 465]], 8); S.leaf(.45, -1, 95, 32, { a: 1, b: .5 }); S.leaf(.6, 1, 92, 32, { a: 1, b: .5 });
});
fl('dahlia', 'Dahlia', 'Dahlia pinnata', DAISY, 'Everything spirals out from the middle, getting bigger as it goes.', S => {
  S.guide(200, 145, 108); const g = S.gr(200, 145, 112, '#8e1f5e', '#d9488f', '#ffa9c9');
  S.disc(200, 145, 9, { fill: '#7a184f', say: 'Tight bud in the centre' });
  [[6, 5, 26, 21, 0], [9, 12, 40, 27, 20], [11, 22, 54, 34, 5], [13, 36, 72, 42, 12]].forEach(([n, r0, L, W, off], i) => S.ring(200, 145, { n, r0, L, W, off, a: .6, b: .75, jit: .03, fill: g, name: `Ring ${i + 1}, petal`, hint: i ? 'Point the tip into the gap between two petals of the ring before.' : 'A small pointed scoop.' }));
  S.stem([[200, 250], [206, 350], [198, 472]], 9); S.leaf(.4, 1, 88, 46, { a: .45, sv: 3, ser: 6, sd: .15 }); S.leaf(.52, -1, 92, 48, { a: .45, sv: 3, ser: 6, sd: .15 });
});
fl('chrysanthemum', 'Chrysanthemum', 'Chrysanthemum morifolium', DAISY, 'The petals curl inwards, so bend each one towards the centre.', S => {
  S.guide(200, 145, 104); const g = S.gr(200, 145, 108, '#d99a12', '#ffe07a');
  S.disc(200, 145, 8, { fill: '#c98a10', say: 'Tiny centre' });
  [[6, 3, 28, 13, 0], [9, 10, 44, 16, 18], [12, 22, 58, 18, 4], [16, 38, 68, 20, 10]].forEach(([n, r0, L, W, off], i) => S.ring(200, 145, { n, r0, L, W, off, a: .45, b: .35, bend: 34, jit: .06, fill: g, name: `Ring ${i + 1}, petal`, hint: i ? 'All the petals curl the same way, like a slow swirl.' : 'A short finger with a curve in it.' }));
  S.stem([[200, 245], [195, 350], [203, 472]], 8); S.leaf(.4, -1, 88, 56, { a: .5, b: .5, ser: 4, sd: .35 }); S.leaf(.55, 1, 88, 56, { a: .5, b: .5, ser: 4, sd: .35 });
});
fl('blanket-flower', 'Blanket flower', 'Gaillardia pulchella', DAISY, 'Red petals dipped in yellow, each ending in three teeth.', S => {
  S.guide(200, 142, 102); S.disc(200, 142, 30, { fill: '#7c2f22', tex: 'dots', n: 30 });
  S.ring(200, 142, { n: 11, r0: 22, L: 76, W: 45, a: .8, b: .27, teeth: 3, td: .16, fill: S.gr(200, 142, 100, '#c4301f', '#d9402a', '#ffc62e'), hint: 'A wedge that ends in three clear teeth.' });
  S.stem([[200, 170], [206, 310], [197, 465]], 6); S.leaf(.55, -1, 95, 26, { a: .9, b: .7, d: 42 }); S.leaf(.7, 1, 95, 26, { a: .9, b: .7, d: 42 });
});
fl('coreopsis', 'Coreopsis', 'Coreopsis grandiflora', DAISY, 'Broad fan petals, frilly as if cut with pinking shears.', S => {
  S.guide(185, 138, 98); S.disc(185, 138, 17, { fill: '#e08a16', tex: 'dots', n: 16 });
  S.ring(185, 138, { n: 8, alt: true, r0: 11, L: 86, W: 62, a: 1.1, b: .26, teeth: 5, td: .13, fill: S.gr(185, 138, 100, '#f7a81b', '#ffe04a'), crease: { from: .25, to: .75, sp: [-.17, .17] }, hint: 'Start narrow, open like a fan, then zigzag the edge.' });
  S.stem([[185, 160], [196, 310], [204, 470]], 4); const [x, y] = S.at(.62);
  S.add(ell(290, 230, 17, 19), { say: 'Round bud', hint: 'A little ball on its own stalk.', fill: '#e9c33a' }); S.stem([[289, 248], [262, 320], [x, y]], 4, { name: 'bud stalk', grow: 1 });
  S.st = spline([[185, 160], [196, 310], [204, 470]]); S.leaf(.82, -1, 100, 15, { d: 32 }); S.leaf(.88, 1, 92, 15, { d: 32 });
});
fl('african-daisy', 'African daisy', 'Osteospermum ecklonis', DAISY, 'Spoon petals: pinched in the middle, round at the end.', S => {
  S.guide(200, 140, 104); S.disc(200, 140, 19, { fill: '#3d57a8', tex: 'dots', n: 18 });
  range(12).forEach(i => {
    const a = i * 30, [bx, by] = polar(200, 140, a, 14), ax = (t, off) => axisAt(bx, by, a, 88, 0, t, off);
    const P = spline([ax(0, -7), ax(.3, -12), ax(.52, -9), ax(.66, -10), ax(.84, -18), ax(.96, -12), ax(1, 0), ax(.96, 12), ax(.84, 18), ax(.66, 10), ax(.52, 9), ax(.3, 12), ax(0, 7)], 5);
    S.add(P, { say: `Spoon petal ${i + 1} of 12`, hint: 'Down the handle, round the bowl of the spoon, and back.', fill: i % 2 ? '#c89be8' : '#d9b4f2' });
  });
  S.stem([[200, 160], [194, 310], [204, 465]], 6); S.leaf(.55, 1, 78, 26, { a: 1, b: .6, ser: 4 }); S.leaf(.7, -1, 82, 28, { a: 1, b: .6, ser: 4 });
});
fl('gazania', 'Gazania', 'Gazania rigens', DAISY, 'Every petal carries a bold stripe down its middle.', S => {
  S.guide(200, 142, 104); S.disc(200, 142, 21, { fill: '#e79318', tex: 'dots', n: 18 });
  const P = S.ring(200, 142, { n: 12, r0: 16, L: 88, W: 42, a: .7, b: .62, fill: S.gr(200, 142, 106, '#f2701c', '#ffd23d'), hint: 'Leaf-shaped, with a gentle point.' });
  P.forEach((it, i) => S.add(petal(...polar(200, 142, i * 30, 18), i * 30, 62, 13, { a: .3, b: .8 }), { on: it, solid: true, say: i ? undefined : 'A stripe on every petal', hint: 'A thin flame shape running up the middle.', fill: '#a8301e' }));
  S.stem([[200, 235], [205, 340], [198, 465]], 7); S.leaf(.8, -1, 112, 24, { a: .9, b: .6, d: 34 }); S.leaf(.86, 1, 112, 24, { a: .9, b: .6, d: 34 });
});
fl('dandelion', 'Dandelion', 'Taraxacum officinale', DAISY, 'Zigzag rings make the fluff. The leaves look like saw blades.', S => {
  S.guide(200, 130, 82); const cs = ['#f5a800', '#fbb90e', '#ffc928', '#ffd84a'];
  [[8, 24, 9], [22, 44, 14], [38, 64, 19], [54, 84, 24]].forEach(([a, b, n], i) => S.add(fringe(200, 130 - (3 - i) * 2, a, b, n, { rnd: S.r, flat: .2, rot: i * 9 }), { say: `Fringe ${i + 1} of 4`, hint: i ? 'Another zigzag ring behind the last one.' : 'A small spiky circle to start.', fill: cs[i] }));
  S.stem([[200, 205], [207, 320], [200, 455]], 9);
  const jag = (side, L) => { const ang = side * 62, ax = (t, o) => axisAt(200, 452, ang, L, -side * 24, t, o), A = [], B = []; range(5).forEach(i => { const t = .12 + i * .16, w = 9 + i * 3.4; A.push(ax(t, -5), ax(t + .02, -w)); B.push(ax(t, 5), ax(t + .02, w)); }); A.push(ax(.84, -10)); B.push(ax(.84, 10)); const it = S.add([ax(0, -4), ...A, ax(1, 0), ...B.reverse(), ax(0, 4)], { say: 'Jagged leaf', hint: 'Big triangular teeth that point back to the base.', fill: GREEN }); S.ln(range(12).map(i => ax(.05 + .8 * i / 11)), { on: it, w: .8, say: 'Vein down the middle' }); };
  jag(-1, 150); jag(1, 146);
});
fl('dandelion-clock', 'Dandelion clock', 'Taraxacum officinale', DAISY, 'Think of each seed as a tiny umbrella on a stick.', S => {
  S.guide(200, 150, 104); S.disc(200, 150, 13, { fill: '#c9a77a', tex: 'dots', n: 9 });
  const seed = (x, y, a, L, say, hint) => {
    const [ex, ey] = polar(x, y, a, L); S.ln([[x, y], [ex, ey]], { say, hint, w: .9 });
    [-62, -36, -12, 12, 36, 62].forEach(d => S.ln([[ex, ey], polar(ex, ey, a + d, 21 - Math.abs(d) * .08)], { w: .7 }));
  };
  S.add(ell(200, 150, 107, 107), { say: 'x', fill: '#e6eefc' }).segsHide = true; S.steps.pop(); S.items[S.items.length - 1].z = -9000; S.items[S.items.length - 1].bg = true;
  range(16).forEach(i => { const a = i * 22.5; seed(...polar(200, 150, a, 14), a, 66, `Seed ${i + 1} of 16`, 'A straight line, then a little fan at the end.'); });
  S.stem([[200, 163], [206, 320], [196, 470]], 6);
  seed(336, 78, 40, 34, 'A seed floating away', 'The same umbrella, tilted by the wind.'); seed(362, 160, 62, 32, 'One more, further off');
});
fl('edelweiss', 'Edelweiss', 'Leontopodium nivale', DAISY, 'A woolly star with a cluster of little buttons in the middle.', S => {
  S.guide(200, 145, 104); S.disc(200, 145, 13, { fill: '#e8c75a', say: 'Middle button', hint: 'One small circle.' });
  range(6).forEach(i => S.add(ell(...polar(200, 145, i * 60 + 20, 23), 11), { say: `Button ${i + 1} of 6`, hint: 'Little circles crowded round the first.', fill: '#efd77e' }));
  const g = S.gr(200, 145, 108, '#cfd9cf', '#ffffff');
  S.ring(200, 145, { n: 7, r0: 18, L: 86, W: 34, a: .5, b: .7, jit: .1, fill: g, hint: 'Long and soft-tipped. Uneven lengths look right.' });
  S.ring(200, 145, { n: 7, off: 26, r0: 18, L: 66, W: 30, a: .5, b: .7, jit: .1, fill: '#dfe7df', name: 'Back petal', hint: 'Shorter ones filling the gaps.' });
  S.stem([[200, 215], [194, 330], [203, 460]], 7); S.leaf(.45, 1, 70, 17, { d: 36 }); S.leaf(.6, -1, 76, 18, { d: 36 }); S.leaf(.8, 1, 80, 18, { d: 40 });
});
fl('cornflower', 'Cornflower', 'Centaurea cyanus', DAISY, 'A ring of tiny trumpets, each with a jagged mouth.', S => {
  S.guide(200, 130, 92); S.add(fringe(200, 130, 12, 30, 12, { rnd: S.r, flat: .06 }), { say: 'Spiky centre', hint: 'A messy little star.', fill: '#5b3fa3' });
  S.ring(200, 130, { n: 10, r0: 15, L: 80, W: 48, a: 1.7, b: .25, teeth: 4, td: .26, jit: .09, fill: S.gr(200, 130, 98, '#2c49b8', '#6f97f5'), name: 'Trumpet', hint: 'Thin at the start, then it flares into sharp points.' });
  S.stem([[200, 195], [206, 320], [196, 470]], 5); S.leaf(.4, 1, 100, 13, { d: 30, vein: false }); S.leaf(.55, -1, 108, 14, { d: 30, vein: false }); S.leaf(.75, 1, 100, 14, { d: 32, vein: false });
});
fl('chicory', 'Chicory', 'Cichorium intybus', DAISY, 'Flat, ribbon petals with squared, toothy ends.', S => {
  S.guide(190, 140, 94); S.stamens(190, 140, 10, 6, 26, { w: 2.6 }); S.disc(190, 140, 8, { fill: '#3f5fc4', say: 'Tiny centre' });
  S.ring(190, 140, { n: 16, r0: 6, L: 88, W: 27, a: .55, b: .2, teeth: 5, td: .06, fill: S.gr(190, 140, 96, '#6f93ea', '#b5ccff'), hint: 'A ribbon with a zigzag snipped into the end.' });
  S.stem([[190, 225], [204, 330], [196, 472]], 6); const [x, y] = S.at(.4);
  S.add(ell(268, 268, 12, 19, 25), { say: 'Closed bud', hint: 'An egg on a short stalk.', fill: GREEN }); S.stem([[262, 285], [240, 305], [x, y]], 4, { name: 'bud stalk', grow: 1 });
  S.st = spline([[190, 225], [204, 330], [196, 472]]); S.leaf(.7, -1, 95, 28, { a: .5, ser: 5, sd: .3 });
});
fl('thistle', 'Thistle', 'Cirsium vulgare', DAISY, 'A prickly egg with a purple shaving brush on top.', S => {
  S.guide(200, 185, 50, 52, 'the prickly base');
  const b = S.add(loop([[166, 150], [200, 143], [234, 150], [251, 190], [232, 232], [200, 242], [168, 232], [149, 190]]), { say: 'Egg-shaped base', hint: 'Slightly flat on top.', fill: '#9fc07f' });
  for (const s of [1, -1]) range(7).forEach(i => S.ln(range(12).map(j => [200 + s * (-90 + i * 26 + j * 7.5), 140 + j * 9.6]), { on: b, w: .8, say: i ? undefined : s > 0 ? 'Slanting lines on the base' : 'Slanting lines the other way', hint: 'Together they make a net of scales.' }));
  S.add([...fringe(200, 160, 52, 110, 9, { from: -50, sweep: 100, flat: .1, j: .08, rnd: S.r }), [200, 165]], { say: 'Tufted top', hint: 'A fan of spikes, like a shaving brush.', fill: S.gr(200, 150, 112, '#8a2fa0', '#d977dd') });
  range(9).forEach(i => S.ln([polar(200, 170, -36 + i * 9, 40), polar(200, 170, -40 + i * 10, 76 + (i % 2) * 14)], { z: 800, w: .75, say: i ? undefined : 'Hairs in the tuft', hint: 'Quick strokes fanning upwards.' }));
  S.add(fringe(200, 160, 52, 88, 8, { from: -70, sweep: 140, flat: .1, rnd: S.r }), { say: 'Side hairs', hint: 'A few more spikes poking out behind.', fill: '#a746b5' });
  S.stem([[200, 240], [206, 350], [198, 478]], 8); S.leaf(.35, -1, 105, 52, { a: .5, ser: 5, sd: .6, d: 55 }); S.leaf(.55, 1, 108, 54, { a: .5, ser: 5, sd: .6, d: 55 });
});

/* ---------- Open blooms ---------- */
fl('buttercup', 'Buttercup', 'Ranunculus acris', OPEN, 'Five glossy round petals. A curved shine line makes them look wet.', S => {
  S.guide(185, 140, 88, 80); S.disc(185, 140, 11, { fill: '#b9c63a', say: 'Small centre' }); S.stamens(185, 140, 16, 13, 28, { k: .9 });
  const P = S.ring(185, 140, { n: 5, r0: 6, L: 82, W: 82, a: .75, b: .4, k: .92, fill: S.gr(185, 140, 90, '#f2b400', '#ffe23a'), hint: 'Wide and round, like a cupped hand.' });
  P.forEach((it, i) => S.ln(it.vein(.55, .85, .28), { on: it, w: .8, say: i ? undefined : 'A shine line on each petal', hint: 'A short curve near one edge.' }));
  S.stem([[185, 215], [198, 330], [203, 470]], 4); const [x, y] = S.at(.5);
  S.add(ell(292, 222, 19, 18), { say: 'Round bud', fill: '#f5cf2e', hint: 'A small ball.' }); S.stem([[290, 240], [262, 300], [x, y]], 4, { name: 'bud stalk', grow: 1 });
  S.st = spline([[185, 215], [198, 330], [203, 470]]); for (const s of [-1, 1]) for (const d of [30, 62, 94]) S.leafAt(...S.at(.78).slice(0, 2), s * d, 66, 17, { say: d === 30 ? 'Split leaf: first finger' : 'Next finger', hint: 'Three thin fingers from one point.', vein: false, bend: s * 8 });
});
fl('forget-me-not', 'Forget-me-not', 'Myosotis sylvatica', OPEN, 'Tiny round-petalled flowers with a yellow eye, in a loose bunch.', S => {
  const C = [[190, 150], [252, 132], [232, 200], [148, 104], [212, 84], [128, 172], [168, 222]];
  C.forEach(([x, y], i) => {
    const r = 37 - (i > 2 ? 3 : 0); S.add(ell(x, y, 6), { say: `Flower ${i + 1} of 7: eye`, hint: 'A tiny circle.', fill: '#ffd23f' });
    S.ln(flo(x, y, 13, 5, { d: .35, rot: i * 20 }), { z: 500, w: .7, say: 'Little star round the eye', hint: 'Five small bumps.' });
    S.add(flo(x, y, r, 5, { d: .42, p: .45, rot: i * 20 }), { say: 'Five round petals in one line', hint: 'In at the centre, out and round, five times.', fill: ['#79aaf0', '#8fbcf7', '#6b9ce8'][i % 3] });
  });
  S.stem([[192, 215], [204, 330], [198, 465]], 5); S.leaf(.45, 1, 84, 24, { a: .5 }); S.leaf(.6, -1, 90, 26, { a: .5 });
});
fl('periwinkle', 'Periwinkle', 'Vinca minor', OPEN, 'Five petals that lean one way, like a pinwheel.', S => {
  S.guide(200, 160, 100); S.add(flo(200, 160, 17, 5, { d: .3 }), { say: 'Star at the centre', hint: 'A small five-sided shape.', fill: '#fff6d8' }); S.disc(200, 160, 5, { z: 400, fill: '#f0c63b', say: 'Dot inside it' });
  S.ring(200, 160, { n: 5, r0: 8, L: 88, W: 74, a: 1.1, b: .28, skew: .16, fill: S.gr(200, 160, 100, '#4b3fb5', '#9a92f0'), crease: { from: .22, to: .5 }, hint: 'Narrow start, then a slanted, blunt end.' });
  S.stem([[200, 235], [186, 320], [206, 460]], 5); [[.35, 1], [.35, -1], [.68, 1], [.68, -1]].forEach(([t, s]) => S.leaf(t, s, 84, 38, { d: 62 }));
});
fl('primrose', 'Primrose', 'Primula vulgaris', OPEN, 'Heart-shaped petals above a rosette of crinkly leaves.', S => {
  S.guide(200, 135, 92); S.disc(200, 135, 6, { fill: '#c98f12', say: 'Tiny centre' }); S.add(flo(200, 135, 28, 5, { d: .35 }), { say: 'Star round the centre', hint: 'Five gentle bumps.', fill: '#f7a928' });
  S.ring(200, 135, { n: 5, r0: 10, L: 82, W: 82, a: .85, b: .38, notch: .15, fill: S.gr(200, 135, 92, '#ffe98a', '#fff6c2'), hint: 'A heart with its point at the centre.' });
  S.stem([[200, 200], [205, 300], [200, 420]], 6);
  [[-35, 128], [38, 124], [-78, 132], [80, 130], [2, 92]].forEach(([a, L], i) => S.leafAt(200, 425, a, L, 50, { a: .9, b: .45, sv: 4, ser: i > 3 ? 0 : 9, sd: .06, say: `Crinkly leaf ${i + 1} of 5`, hint: 'Long paddles spreading from the base.' }));
});
fl('wild-rose', 'Wild rose', 'Rosa canina', OPEN, 'Five wide heart petals round a sunburst of stamens.', S => {
  S.guide(200, 145, 104); S.disc(200, 145, 11, { fill: '#c7cf52', say: 'Small centre' }); S.stamens(200, 145, 22, 13, 40);
  S.ring(200, 145, { n: 5, r0: 5, L: 100, W: 108, a: .72, b: .36, notch: .1, fill: S.gr(200, 145, 104, '#ffeef2', '#f8a3bd'), hint: 'Very wide, with a small dip in the edge.' });
  S.stem([[200, 235], [208, 340], [196, 475]], 7); [[.3, 1], [.5, -1], [.68, 1]].forEach(([t, s], i) => { const [x, y, a] = S.at(t); S.add([axisAt(x, y, a, 1, 0, 0, s * 3), axisAt(x, y, a, 11, 0, 1, s * 14).map((v, k) => v + (k ? 12 : 0)), axisAt(x, y, a, -9, 0, 1, s * 3)], { z: -5000, say: i ? undefined : 'Thorns', hint: 'Small hooked triangles.', fill: '#b5644a' }); });
  S.pinnate(.42, 1, 88, { n: 2, l: 42, w: 25 }); S.pinnate(.6, -1, 88, { n: 2, l: 42, w: 25 });
});
fl('anemone', 'Anemone', 'Anemone coronaria', OPEN, 'A dark button circled by dots. That contrast is the whole flower.', S => {
  S.guide(200, 145, 104); S.disc(200, 145, 19, { fill: '#2d2440', tex: 'dots', n: 12 }); S.stamens(200, 145, 26, 22, 38, { w: 3 });
  const g = S.gr(200, 145, 106, '#ffffff', '#7b58c9', '#a487e8');
  S.ring(200, 145, { n: 5, r0: 12, L: 92, W: 84, a: .6, b: .42, fill: g, name: 'Front petal', hint: 'Big, round and overlapping.' });
  S.ring(200, 145, { n: 4, off: 36, angs: [[36, 1], [108, 1], [252, 1], [324, 1]], r0: 12, L: 98, W: 80, a: .6, b: .42, fill: '#8b69d6', name: 'Back petal', hint: 'Fills the space behind.' });
  S.stem([[200, 235], [205, 340], [197, 472]], 7);
  [-100, -62, -24, 24, 62, 100].forEach((a, i) => S.add(petal(...S.at(.42).slice(0, 2), a, 54, 26, { a: .8, b: .7, ser: 3, sd: .5 }), { say: `Ruff leaf ${i + 1} of 6`, hint: 'Ragged little leaves, all from one point on the stem.', fill: GREEN }));
});
fl('poppy', 'Poppy', 'Papaver rhoeas', OPEN, 'Four big, crumpled petals. Keep your line loose and wobbly.', S => {
  S.guide(190, 145, 106, 98); const c = S.disc(190, 145, 16, { fill: '#93a85a', say: 'Round seed pod' });
  range(6).forEach(i => S.ln([[190, 145], polar(190, 145, i * 60, 14)], { on: c, w: .8, say: i ? undefined : 'Star on the pod', hint: 'Six spokes, like a wheel.' })); S.stamens(190, 145, 26, 19, 38, { w: 3 });
  const g = S.gr(190, 145, 108, '#4a1220', '#e2321f', '#ff5a3c');
  S.ring(190, 145, { angs: [[180, .95], [0, .95]], r0: 0, L: 98, W: 150, a: .5, b: .42, ruf: .03, rf: 7, fill: g, name: 'Front petal', hint: 'As wide as a fan, with a wavy rim.' });
  S.ring(190, 145, { angs: [[90, 1.05], [270, 1.05]], r0: 0, L: 100, W: 140, a: .5, b: .42, ruf: .03, rf: 7, fill: '#d42a1a', name: 'Back petal', hint: 'Tuck it behind the first two.' });
  S.stem([[190, 235], [204, 350], [200, 478]], 5); const [x, y] = S.at(.6);
  S.add(ell(312, 268, 15, 22, 12), { say: 'Nodding bud', hint: 'An egg that hangs upside down.', fill: GREEN }); S.stem([[309, 247], [298, 220], [276, 236], [250, 320], [x, y]], 4, { name: 'hooked bud stalk', grow: 1, hint: 'Up, over, and down to the main stem.' });
  S.st = spline([[190, 235], [204, 350], [200, 478]]); S.leaf(.8, -1, 108, 48, { a: .6, ser: 5, sd: .55, d: 50 });
});
fl('california-poppy', 'California poppy', 'Eschscholzia californica', OPEN, 'A silky cup seen from the side, sitting on a little rim.', S => {
  S.guide(200, 135, 88, 78);
  const g = S.gr(200, 205, 150, '#ee6a10', '#ffb01f');
  S.add(petal(200, 212, -14, 138, 134, { a: .62, b: .34, ruf: .012, rf: 5 }), { say: 'Front petal', hint: 'A wide fan rising from one point.', fill: g });
  S.add(petal(200, 212, 34, 140, 118, { a: .62, b: .34, ruf: .012, rf: 5 }), { say: 'Right petal', hint: 'It leans out from behind the front one.', fill: '#f58a14' });
  S.add(petal(200, 212, -52, 138, 100, { a: .62, b: .34, ruf: .012, rf: 5 }), { say: 'Left petal', fill: '#f58a14' });
  S.add(petal(200, 212, 6, 152, 120, { a: .62, b: .34 }), { say: 'Back petal', hint: 'Just a sliver of rim between the others.', fill: '#e0720c' });
  range(5).forEach(i => S.ln(range(9).map(j => axisAt(200, 212, -46 + i * 16, 98, 0, .14 + j * .09)), { on: S.items[1], w: .7, say: i ? undefined : 'Fine creases', hint: 'Light lines fanning up from the base.' }));
  S.add([...ell(200, 214, 21, 6, 0)], { say: 'Rim under the petals', hint: 'A flat little saucer.', fill: '#e58d7a', z: 50 });
  S.stem([[200, 219], [206, 330], [196, 472]], 5); S.fern(.45, 1, 86, { n: 4 }); S.fern(.62, -1, 94, { n: 4 }); S.fern(.8, 1, 86, { n: 4 });
});
fl('hellebore', 'Hellebore', 'Helleborus orientalis', OPEN, 'Five broad petals with a slight point, freckled near the middle.', S => {
  S.guide(200, 145, 102); S.disc(200, 145, 9, { fill: '#c7d07a', say: 'Small centre' }); S.stamens(200, 145, 22, 11, 32);
  S.add(scallop(200, 145, 34, 12, 7), { say: 'Collar of tiny cups', hint: 'A bumpy ring round the stamens.', fill: '#cdd98a' });
  const P = S.ring(200, 145, { n: 5, off: 0, r0: 10, L: 96, W: 98, a: .7, b: .55, fill: S.gr(200, 145, 106, '#e9efc9', '#c58aa5', '#8f4a6c'), hint: 'Broad, with just a hint of a point.' });
  P.forEach((it, i) => S.dots(range(8).map(j => it.vein(.45 + (j % 4) * .07, .5, ((j * 5) % 8 - 3.5) * .05)[0]), { z: it.z + 1, say: i ? undefined : 'Freckles', hint: 'Dots gathered near the centre.' }));
  S.stem([[200, 235], [195, 340], [203, 470]], 8); for (const s of [-1, 1]) [35, 70, 105].forEach((d, i) => S.leafAt(...S.at(.55).slice(0, 2), s * d, 92, 27, { ser: 8, sd: .1, say: i ? 'Next leaf finger' : 'Leaf, first finger', hint: 'Long fingers from one point, like a hand.' }));
});
fl('cranesbill', 'Cranesbill', 'Geranium pratense', OPEN, 'Fine veins run up every petal like a map of rivers.', S => {
  S.guide(200, 140, 96); S.disc(200, 140, 6, { fill: '#e8a5c8', say: 'Tiny centre' }); S.stamens(200, 140, 10, 7, 24);
  S.ring(200, 140, { n: 5, r0: 6, L: 90, W: 84, a: .9, b: .36, notch: .05, fill: S.gr(200, 140, 96, '#e9e4ff', '#6f74d9'), crease: { sp: [-.3, -.15, 0, .15, .3], from: .15, to: .85, say: 'Veins in the petals', hint: 'Five light lines, spreading as they go.' }, hint: 'Like a wide, rounded wedge.' });
  S.stem([[200, 220], [206, 330], [197, 470]], 5);
  for (const s of [-1, 1]) { const [x, y, a] = S.at(s > 0 ? .4 : .55), [ex, ey] = polar(x, y, a + s * 62, 44); [0, 40, -40, 80, -80].forEach((d, i) => S.add(petal(ex, ey, a + s * 62 + d, 52, 25, { a: .8, b: .6, ser: 3, sd: .35 }), { say: i ? `Leaf finger ${i + 1} of 5` : 'Leaf finger 1 of 5', hint: 'Five notched fingers from one point.', fill: GREEN })); S.stem([[ex, ey], [lerp(ex, x, .5), lerp(ey, y, .5) + 4], [x, y]], 3.5, { name: 'leaf stalk', grow: 1 }); S.st = spline([[200, 220], [206, 330], [197, 470]]); }
});
fl('jasmine', 'Jasmine', 'Jasminum officinale', OPEN, 'Slim white stars on long tubes, with buds like matchsticks.', S => {
  const star = (x, y, r, rot, w) => { S.add(ell(x, y, 4), { say: `${w} flower: centre`, hint: 'A dot-sized circle.', fill: '#e8d98a' }); S.ring(x, y, { n: 5, off: rot, r0: 3, L: r, W: r * .5, a: .7, b: .65, fill: S.gr(x, y, r, '#dfe6f5', '#ffffff'), hint: 'Slim and pointed.' }); };
  star(170, 120, 62, 10, 'First'); star(275, 180, 54, 40, 'Second'); star(120, 230, 50, 25, 'Third');
  const bud = (x, y, a) => S.add(petal(x, y, a, 54, 15, { a: .25, b: .6 }), { say: 'Long bud', hint: 'A matchstick with a fat tip.', fill: '#f7dfe6' });
  bud(207, 306, 62); bud(203, 262, -40);
  S.stem([[172, 130], [205, 285], [212, 370], [196, 478]], 5); S.stem([[272, 190], [238, 268], [207, 300]], 4, { name: 'side stalk', grow: 1 }); S.stem([[125, 238], [168, 290], [209, 330]], 4, { name: 'other side stalk', grow: 1 });
  S.st = spline([[172, 130], [205, 285], [212, 370], [196, 478]]); S.pinnate(.74, 1, 90, { n: 3, l: 34, w: 15 }); S.pinnate(.82, -1, 90, { n: 3, l: 34, w: 15 });
});
fl('plumeria', 'Plumeria', 'Plumeria rubra', OPEN, 'Each petal overlaps the next, like a camera shutter.', S => {
  const bloom = (x, y, r, rot, w) => { const g = S.gr(x, y, r * 1.02, '#f7a81c', '#ffe07d', '#fff4f2', '#ffd0dc'); S.ring(x, y, { n: 5, off: rot, r0: 0, L: r, W: r * .68, a: .75, b: .45, skew: .13, jit: .02, fill: g, name: `${w} flower, petal`, hint: 'A smooth teardrop that leans to one side.' }); };
  S.guide(180, 150, 104); bloom(180, 150, 106, 0, 'Big'); bloom(306, 262, 66, 30, 'Small');
  S.leafAt(222, 236, 190, 200, 60, { sv: 5, a: .6, b: .6 }); S.leafAt(200, 210, 228, 180, 56, { sv: 5, a: .6, b: .6 }); S.leafAt(262, 280, 162, 170, 56, { sv: 5, a: .6, b: .6 });
});
fl('hibiscus', 'Hibiscus', 'Hibiscus rosa-sinensis', OPEN, 'The long, dotted column in the middle gives it away.', S => {
  S.guide(200, 170, 122); const c = petal(200, 176, 42, 112, 13, { a: .1, b: .3 });
  S.add(c, { say: 'Long central column', hint: 'Start in the middle and reach up to the right.', fill: '#ffd9a0' }); const P = [], tips = [];
  range(9).forEach(i => { const [x, y] = polar(200, 176, 42, 58 + i * 5.6), s = i % 2 ? 1 : -1, e = polar(x, y, 42 + s * 72, 14); P.push([[x, y], e]); tips.push(e); }); P.forEach((p, i) => S.ln([polar(p[0][0], p[0][1], i % 2 ? 114 : -30, 5), p[1]], { z: 890, w: .8, say: i ? undefined : 'Tiny stalks on the column', hint: 'Short ticks on both sides.' }));
  S.dots([...tips, ...[-26, -9, 9, 26].map(d => polar(200, 176, 42 + d * .5, 122))], { say: 'Pollen dots', w: 3 });
  S.ring(200, 176, { n: 5, off: 6, r0: 2, L: 124, W: 122, a: .75, b: .36, ruf: .022, rf: 9, fill: S.gr(200, 176, 128, '#7d0f34', '#e8325f', '#ff7d96'), crease: { from: .15, to: .72, sp: [-.2, 0, .2], say: 'Creases in the petals' }, hint: 'Wide and rippled, like crepe paper.' });
  S.stem([[200, 285], [206, 380], [198, 478]], 7); S.leaf(.4, -1, 104, 62, { a: .45, b: .8, ser: 8, sd: .14, sv: 3 }); S.leaf(.55, 1, 100, 60, { a: .45, b: .8, ser: 8, sd: .14, sv: 3 });
});
fl('petunia', 'Petunia', 'Petunia × atkinsiana', OPEN, 'One ruffled circle with a deep throat and star-shaped folds.', S => {
  S.guide(200, 145, 104, 96); const t = S.add(ell(200, 145, 17, 15), { say: 'Throat', hint: 'A small dark oval.', fill: '#43185f' });
  const f = S.add(flo(200, 145, 106, 5, { d: .13, p: .7, k: .93 }).map((p, i) => { const w = 3 * Math.sin(i * .62); return [p[0] + (p[0] - 200) / 100 * w, p[1] + (p[1] - 145) / 100 * w]; }), { say: 'Frilly edge in one line', hint: 'Five wide waves with little ripples on top.', fill: S.gr(200, 145, 108, '#5a1f7d', '#9a45c0', '#d08bea') });
  range(5).forEach(i => S.ln(range(9).map(j => { const p = polar(200, 145, i * 72 + 36, 20 + j * 8); return [p[0], 145 + (p[1] - 145) * .93]; }), { on: f, say: `Fold ${i + 1} of 5`, hint: 'From the throat out to a dip in the edge.' }));
  range(10).forEach(i => S.ln([polar(200, 145, i * 36 + 12, 24), polar(200, 145, i * 36 + (i % 2 ? 9 : 15), 66)], { on: f, w: .7, say: i ? undefined : 'Veins between the folds', hint: 'Two light lines in each section.' }));
  S.stem([[200, 235], [193, 345], [204, 470]], 7); S.leaf(.4, 1, 84, 46, { a: .5, b: .6 }); S.leaf(.52, -1, 88, 48, { a: .5, b: .6 });
  S.add(petal(...S.at(.72).slice(0, 2), 62, 76, 20, { a: .25, b: .5 }), { say: 'Furled bud', hint: 'A long, closed umbrella.', fill: '#a75cc9' });
});
fl('morning-glory', 'Morning glory', 'Ipomoea purpurea', OPEN, 'A round trumpet with a five-pointed star inside, on a curling vine.', S => {
  S.guide(190, 150, 102); S.add(ell(190, 150, 11), { say: 'Glowing throat', hint: 'A small circle.', fill: '#ffe98c' });
  const f = S.add(flo(190, 150, 104, 5, { d: .07, p: .8 }), { say: 'Almost a circle', hint: 'Give the edge five very soft dips.', fill: S.gr(190, 150, 104, '#ffffff', '#a9b9ff', '#3f57d6', '#4c43c4') });
  range(5).forEach(i => S.add(petal(...polar(190, 150, i * 72, 12), i * 72, 88, 26, { a: .35, b: 1 }), { on: f, solid: true, say: `Star ray ${i + 1} of 5`, hint: 'A thin flame from the throat to the edge.', fill: '#b9c4ff' }));
  S.stem([[190, 250], [210, 330], [186, 400], [205, 478]], 5); S.leaf(.4, 1, 96, 82, { a: .28, b: .95, d: 70, sv: 2 }); S.leaf(.62, -1, 92, 78, { a: .28, b: .95, d: 70, sv: 2 });
  const [x, y] = S.at(.78); S.ln(range(50).map(i => { const a = i * 16, r = 26 - i * .48; return [x + 58 + Math.sin((a - 90) * DEG) * r + 0, y - 6 - Math.cos((a - 90) * DEG) * r]; }).concat([]).reverse().concat([[x + 16, y - 2], [x, y]]), { say: 'Curly tendril', hint: 'A spring that uncoils from the vine.' });
});
const branch = (S, P, w, o) => S.stem(P, w, { name: 'branch', fill: '#9a7560', grow: 1.8, hint: 'Let it wobble. Branches are never straight.', ...o });
fl('cherry-blossom', 'Cherry blossom', 'Prunus serrulata', OPEN, 'Look for the small nick at the tip of each petal.', S => {
  const b = (x, y, r, rot, w) => { S.disc(x, y, 5, { say: `${w} blossom: centre`, fill: '#c93f6b', hint: 'A dot-sized circle.' }); S.stamens(x, y, 9, 6, r * .5); S.ring(x, y, { n: 5, off: rot, r0: 3, L: r, W: r * .84, a: .8, b: .4, notch: .15, fill: S.gr(x, y, r, '#f28bb0', '#ffdbe7'), hint: 'A rounded petal with a nick in the end.' }); };
  b(165, 170, 72, 0, 'Big'); b(285, 235, 60, 30, 'Second'); b(262, 105, 50, 15, 'Third');
  [[112, 300, 200], [160, 318, 175]].forEach(([x, y, a], i) => { S.add(petal(x, y, a, 36, 26, { a: .5, b: .55 }), { say: i ? 'Another bud' : 'Hanging bud', hint: 'A small teardrop.', fill: '#f07ba5' }); S.ln(spline([[x, y], [x + 16, y - 24], [150 + i * 24, 262]]), { say: 'Bud stalk' }); });
  branch(S, [[318, 40], [300, 130], [215, 230], [120, 270], [50, 350]], 10);
});
fl('dogwood', 'Dogwood', 'Cornus florida', OPEN, 'Four broad petals in a cross, each with a pinched, notched tip.', S => {
  S.guide(200, 165, 112); S.disc(200, 165, 9, { fill: '#c9d15c', say: 'Middle bead', hint: 'One small circle.' });
  range(7).forEach(i => S.add(ell(...polar(200, 165, i * 51.4, 15), 7.5), { say: i ? undefined : 'Ring of beads', hint: 'Seven more, packed round the first.', fill: '#dbe07c' }));
  S.ring(200, 165, { n: 4, alt: true, r0: 10, L: 104, W: 106, a: .75, b: .5, notch: .12, fill: S.gr(200, 165, 116, '#fff3f5', '#ffffff', '#f5b5c6'), crease: { sp: [-.24, 0, .24], from: .15, to: .85, say: 'Curved veins', hint: 'Three per petal, bowing outwards.' }, hint: 'Wide and wavy, with a dent in the tip.' });
  S.leafAt(275, 320, 118, 105, 52, { sv: 3 }); S.leafAt(162, 390, 292, 100, 50, { sv: 3 });
  branch(S, [[205, 265], [225, 330], [170, 370], [140, 440], [90, 478]], 9); S.stem([[290, 318], [250, 328], [215, 338]], 5, { fill: '#9a7560', name: 'twig' });
});
fl('magnolia', 'Magnolia', 'Magnolia × soulangeana', OPEN, 'A goblet of thick petals sitting straight on a bare branch.', S => {
  S.guide(200, 150, 84, 100); const g = S.gr(200, 260, 215, '#b8327a', '#f1a3c6', '#fff3f7');
  S.add(petal(200, 262, -4, 182, 92, { a: .6, b: .6 }), { say: 'Tall front petal', hint: 'Like a wide candle flame.', fill: g });
  S.add(petal(200, 262, 24, 178, 88, { a: .6, b: .6, bend: 10 }), { say: 'Right petal', hint: 'It leans out behind the first.', fill: g });
  S.add(petal(200, 262, -32, 176, 86, { a: .6, b: .6, bend: -10 }), { say: 'Left petal', fill: g });
  S.add(petal(200, 262, 50, 158, 70, { a: .7, b: .6, bend: 34 }), { say: 'Right petal falling open', hint: 'Let the tip roll outwards.', fill: '#f6c4da' });
  S.add(petal(200, 262, -56, 152, 68, { a: .7, b: .6, bend: -34 }), { say: 'Left petal falling open', fill: '#f6c4da' });
  S.add(petal(200, 262, 10, 192, 84, { a: .6, b: .6 }), { say: 'Back petal', hint: 'Only a peak shows between the others.', fill: '#ffe6ef' });
  S.add(petal(182, 266, -40, 34, 22, { a: .4, b: .7 }), { z: 60, say: 'Little cap at the base', hint: 'A small furry scale.', fill: '#8c7b5a' }); S.add(petal(218, 266, 40, 34, 22, { a: .4, b: .7 }), { z: 60, say: 'And one on the other side', fill: '#8c7b5a' });
  S.add(petal(318, 330, 26, 62, 26, { a: .4, b: .7 }), { say: 'Fuzzy bud', hint: 'A pointed teardrop.', fill: '#a8977a' });
  branch(S, [[200, 262], [206, 330], [160, 400], [90, 470]], 10, { grow: 1.5 }); S.stem([[318, 330], [280, 352], [192, 368]], 7, { name: 'side twig', fill: '#9a7560' });
});
fl('clematis', 'Clematis', 'Clematis viticella', OPEN, 'Pointed petals with three clear ribs down each one.', S => {
  S.guide(200, 150, 112); S.disc(200, 150, 10, { fill: '#f3e6b0', say: 'Small centre' }); S.stamens(200, 150, 24, 12, 38, { w: 2.6 });
  S.ring(200, 150, { n: 8, alt: true, r0: 8, L: 104, W: 58, a: .65, b: .68, ruf: .008, rf: 7, fill: S.gr(200, 150, 112, '#e6a6e8', '#7a3fb8', '#9b6be0'), crease: { sp: [-.13, 0, .13], from: .2, to: .9, say: 'Three ribs on each petal' }, hint: 'Broad in the middle with a sharp tip.' });
  S.stem([[200, 245], [186, 330], [212, 400], [196, 478]], 5); S.leaf(.4, 1, 90, 40, { d: 64, a: .5 }); S.leaf(.58, -1, 92, 42, { d: 64, a: .5 }); S.leaf(.78, 1, 82, 38, { d: 64, a: .5 });
});
fl('columbine', 'Columbine', 'Aquilegia vulgaris', OPEN, 'Two flowers in one: a round cup on a star, with hooked spurs behind.', S => {
  S.guide(200, 170, 110); S.disc(200, 170, 7, { say: 'Tiny centre' }); S.stamens(200, 170, 18, 8, 30, { w: 2.8 });
  S.ring(200, 170, { n: 5, r0: 6, L: 58, W: 52, a: .55, b: .28, fill: S.gr(200, 170, 66, '#fff8d8', '#ffffff'), name: 'Cup petal', hint: 'Short, square and pale.' });
  S.ring(200, 170, { n: 5, off: 36, r0: 6, L: 108, W: 56, a: .8, b: .75, fill: S.gr(200, 170, 116, '#4f5fd0', '#9a9cf2'), name: 'Star petal', hint: 'Long and pointed, in the gaps.' });
  range(5).forEach(i => { const a = i * 72, s = i % 2 ? 1 : -1; const [x, y] = polar(200, 170, a, 48); S.add(petal(x, y, a + s * 4, 74, 17, { a: .2, b: .5, bend: s * 58 }), { say: `Hooked spur ${i + 1} of 5`, hint: 'A thin tail that curls at the end.', fill: '#7d6fd8' }); });
  S.stem([[200, 262], [208, 360], [196, 478]], 5); for (const s of [-1, 1]) [28, 68, 108].forEach((d, i) => S.add(petal(...S.at(s > 0 ? .5 : .66).slice(0, 2), s * d, 58, 40, { a: 1, b: .3, teeth: 3, td: .16 }), { say: `Lobed leaf, part ${i + 1} of 3`, hint: 'Rounded fans, a bit like clover.', fill: GREEN }));
});
fl('love-in-a-mist', 'Love-in-a-mist', 'Nigella damascena', OPEN, 'The mist is a halo of fine, forked threads.', S => {
  S.guide(200, 160, 112); S.add(ell(200, 160, 14, 16), { say: 'Seed pod', hint: 'A small egg.', fill: '#a9c46a' });
  range(5).forEach(i => S.ln(range(9).map(j => axisAt(...polar(200, 160, i * 72, 12), i * 72, 26, 50, j / 8)), { z: 850, say: i ? undefined : 'Curling horns', hint: 'Five little hooks from the pod.' })); S.stamens(200, 160, 14, 17, 38, { w: 2.8 });
  S.ring(200, 160, { n: 5, r0: 12, L: 80, W: 52, a: .9, b: .5, teeth: 3, td: .12, fill: S.gr(200, 160, 96, '#dbe8ff', '#6fa0ef'), name: 'Front petal', hint: 'Narrow at the base, wide near the end.' });
  S.ring(200, 160, { n: 5, off: 36, r0: 12, L: 82, W: 52, a: .9, b: .5, teeth: 3, td: .12, fill: '#86b0f2', name: 'Back petal', hint: 'Fill the gaps with a second layer.' });
  range(12).forEach(i => { const a = i * 30 + 15, p = polar(200, 160, a, 60); S.ln([p, polar(200, 160, a, 122)], { say: `Misty thread ${i + 1} of 12`, hint: 'A stalk that splits into three hairs.' }); [-1, 1].forEach(s => { const q = polar(200, 160, a, 90); S.ln([q, polar(q[0], q[1], a + s * 34, 26)]); }); });
  S.stem([[200, 262], [207, 360], [196, 478]], 5); S.fern(.45, 1, 78, { n: 4 }); S.fern(.62, -1, 84, { n: 4 });
});
fl('passionflower', 'Passionflower', 'Passiflora caerulea', OPEN, 'A fringe of fine lines like a sundial, with a propeller on top.', S => {
  S.guide(200, 155, 114);
  range(3).forEach(i => { const a = i * 120 + 10, [x, y] = polar(200, 155, a, 30); S.add(ell(x, y, 7, 5, a), { say: `Propeller knob ${i + 1} of 3`, hint: 'A small bean.', fill: '#7b2f6b' }); S.ln([polar(200, 155, a, 6), polar(200, 155, a, 24)], { z: 860 }); });
  S.disc(200, 155, 8, { fill: '#dfe08a', say: 'Hub in the middle' });
  range(5).forEach(i => { const a = i * 72 + 36, [x, y] = polar(200, 155, a, 30); S.add(ell(x, y, 11, 5, a), { say: i ? undefined : 'Five yellow pads', hint: 'Flat ovals between the knobs.', fill: '#f0cf4a' }); S.ln([polar(200, 155, a, 9), polar(200, 155, a, 26)], { z: -200 }); });
  const d = S.add(ell(200, 155, 66), { z: -3000, fill: S.gr(200, 155, 66, '#5a2a70', '#ffffff', '#5b62d2'), say: 'x' }); d.bg = true; S.steps.pop();
  range(44).forEach(i => S.ln([polar(200, 155, i * 360 / 44, 40), polar(200, 155, i * 360 / 44 + 1.5, 64 + (i % 2) * 5)], { z: -2900, w: .75, say: i % 11 ? undefined : `Fringe, quarter ${i / 11 + 1} of 4`, hint: 'Quick lines, close together, all the same length.' }));
  S.ring(200, 155, { n: 5, r0: 30, L: 84, W: 46, a: .45, b: .5, z: -3100, fill: S.gr(200, 155, 116, '#d8dcff', '#ffffff'), name: 'Front petal', hint: 'It comes out from under the fringe.' }).forEach((it, i) => it.z = -3100 - i);
  S.ring(200, 155, { n: 5, off: 36, r0: 30, L: 86, W: 46, a: .45, b: .5, fill: '#dfe9cf', name: 'Back petal', hint: 'Between the front ones.' }).forEach((it, i) => it.z = -3200 - i);
  S.stem([[200, 262], [190, 350], [206, 478]], 5).z = -3400; S.items[S.items.length - 1].z = -3400;
  for (const s of [-1, 1]) { const [x, y] = S.at(s > 0 ? .45 : .6); [90, 55, 125].forEach((q, i) => { S.leafAt(x + s * 1, y, s * q, 82 - (i ? 12 : 0), 25, { say: i ? 'Side finger' : 'Three-part leaf: middle finger', hint: 'Three slim fingers from one point.', b: .6 }); }); }
});
fl('pansy', 'Pansy', 'Viola × wittrockiana', OPEN, 'It has a face: whiskers, dark cheeks and a wide chin.', S => {
  S.guide(200, 160, 108); S.disc(200, 162, 6, { say: 'Tiny yellow nose', fill: '#ffd53d' });
  const y = '#f7c12f', o = { a: .55, b: .36, ruf: .012, rf: 5 };
  const chin = S.add(petal(200, 156, 180, 108, 142, o), { say: 'Wide bottom petal', hint: 'The chin. Make it the biggest and widest.', fill: S.gr(200, 160, 115, '#ffd53d', '#ffc02a', '#ffe58a') });
  const lc = S.add(petal(206, 160, 264, 104, 98, o), { say: 'Left cheek petal', hint: 'Round, reaching out to the side.', fill: y }), rc = S.add(petal(194, 160, 96, 104, 98, o), { say: 'Right cheek petal', hint: 'A mirror of the left one.', fill: y });
  S.add(petal(210, 168, -33, 126, 104, o), { say: 'Top left petal', hint: 'A big round ear behind the cheeks.', fill: '#6b2fa0' }); S.add(petal(190, 168, 35, 124, 104, o), { say: 'Top right petal', hint: 'The other ear, tucked behind.', fill: '#5a2590' });
  [[chin, 180, 66, 76], [lc, 262, 62, 58], [rc, 98, 62, 58]].forEach(([it, a, L, W], i) => S.add(petal(200, 161, a, L, W, { a: .7, b: .33, teeth: 5, td: .14 }), { on: it, solid: true, say: ['Dark patch on the chin', 'Patch on the left cheek', 'Patch on the right cheek'][i], hint: 'A blot with a feathery edge.', fill: '#43185f' }));
  [[chin, 180], [lc, 262], [rc, 98]].forEach(([it, a], i) => range(5).forEach(j => S.ln([polar(200, 161, a + (j - 2) * 11, 14), polar(200, 161, a + (j - 2) * 13, 82)], { on: it, w: .7, say: i || j ? undefined : 'Whiskers', hint: 'Thin lines fanning out from the nose.' })));
  S.stem([[200, 262], [207, 360], [197, 475]], 6); S.leaf(.4, 1, 84, 42, { a: .6, b: .55, ser: 5, sd: .12 }); S.leaf(.58, -1, 86, 42, { a: .6, b: .55, ser: 5, sd: .12 });
});
fl('violet', 'Violet', 'Viola odorata', OPEN, 'A shy flower: it hangs its head from a hooked stem.', S => {
  S.guide(190, 160, 84); S.disc(190, 160, 5, { fill: '#ffb52e', say: 'Orange dot' }); const g = S.gr(190, 160, 92, '#ffffff', '#6a3fc0', '#8d68dc');
  const c = S.add(petal(190, 156, 180, 88, 64, { a: .6, b: .4, notch: .06 }), { say: 'Bottom petal', hint: 'A rounded tongue.', fill: g });
  S.add(petal(192, 160, 246, 80, 46, { a: .7, b: .42, bend: -12 }), { say: 'Lower left petal', hint: 'Narrow, reaching sideways.', fill: g }); S.add(petal(188, 160, 114, 80, 46, { a: .7, b: .42, bend: 12 }), { say: 'Lower right petal', fill: g });
  S.add(petal(194, 164, -26, 90, 54, { a: .7, b: .42 }), { say: 'Top left petal', hint: 'Two rabbit ears on top.', fill: '#7a52d0' }); S.add(petal(186, 164, 26, 90, 54, { a: .7, b: .42 }), { say: 'Top right petal', fill: '#7a52d0' });
  range(5).forEach(j => S.ln([polar(190, 160, 180 + (j - 2) * 10, 12), polar(190, 160, 180 + (j - 2) * 12, 56)], { on: c, w: .75, say: j ? undefined : 'Fine lines on the bottom petal', hint: 'Landing lights for bees.' }));
  S.stem([[192, 100], [212, 52], [248, 74], [240, 220], [214, 440]], 5, { name: 'hooked stem', hint: 'Up behind the flower, over, and all the way down.' });
  [[-64, 122, 88], [62, 118, 84]].forEach(([a, L, W]) => S.leafAt(214, 442, a, L, W, { a: .3, b: .85, sv: 3, say: 'Heart-shaped leaf', hint: 'A big, round heart with a soft point.' }));
});

/* ---------- Layered blooms ---------- */
const whorls = (S, x, y, defs, g, o = {}) => defs.forEach(([n, R, w, off, b = .42], i) => S.ring(x, y, { n, off, r0: 0, L: R, W: R * w, a: .5, b, jit: .04, fill: g, ...o, name: `${o.nm || 'Layer'} ${i + 1}, petal`, hint: i ? o.h2 || 'You only see the outer rim of each petal. The rest is hidden.' : o.h1 || 'A small curved rim hugging the centre.' }));
const swirl = (S, x, y, r, o = {}) => { const d = S.add(ell(x, y, r, r * .95), { say: o.say || 'Tight centre', hint: 'A small circle.', fill: o.fill }); S.ln(range(46).map(i => { const a = i * 15, q = r * (.12 + .82 * i / 45); return [x + Math.sin(a * DEG) * q, y - Math.cos(a * DEG) * q * .95]; }), { on: d, say: 'Swirl inside it', hint: 'Start in the middle and spiral out.' }); };
const roseLeaves = S => { S.pinnate(.4, -1, 92, { n: 2, l: 42, w: 26, d: 58 }); S.pinnate(.55, 1, 92, { n: 2, l: 42, w: 26, d: 58 }); };
fl('rose', 'Rose', 'Rosa × hybrida', LAYER, 'Start with a swirl, then wrap petals round it like a scarf.', S => {
  S.guide(200, 150, 106); swirl(S, 200, 148, 17, { fill: '#a3122e' });
  whorls(S, 200, 150, [[3, 36, 1.75, 10], [3, 56, 1.6, 62], [4, 80, 1.45, 24], [5, 106, 1.2, 0]], S.gr(200, 150, 110, '#a3122e', '#d92b4b', '#ff7d8d'));
  S.stem([[200, 240], [207, 350], [196, 480]], 8); roseLeaves(S);
});
fl('rosebud', 'Rosebud', 'Rosa × hybrida', LAYER, 'Side on, a rose is an egg with wraps crossing over the front.', S => {
  S.guide(200, 145, 66, 84); const g = S.gr(200, 230, 180, '#e2557a', '#ffb3c4');
  S.add(loop([[178, 78], [200, 70], [222, 78], [214, 92], [188, 92]]), { say: 'Curl at the top', hint: 'A small tilted oval: the opening of the bud.', fill: '#c33a60' }); S.ln(spline([[186, 83], [200, 78], [212, 84], [203, 88], [196, 85]]), { z: 700, say: 'Swirl inside it' });
  S.add(spline([[222, 78], [262, 118], [262, 185], [228, 226], [200, 232], [168, 205], [158, 172], [184, 128], [222, 78]]), { say: 'Front petal wrapping across', hint: 'From the top right, round the side, and back up in a long diagonal.', fill: g });
  S.add(spline([[178, 78], [142, 112], [134, 170], [156, 216], [200, 234], [230, 200], [216, 90], [178, 78]]), { say: 'Left petal behind it', hint: 'The other side of the egg.', fill: '#f07f9c' });
  S.add(petal(196, 236, 76, 104, 82, { a: .6, b: .4, bend: -62 }), { say: 'Outer petal opening right', hint: 'It peels away from the bud.', fill: '#f59ab0' }); S.add(petal(204, 236, -76, 104, 82, { a: .6, b: .4, bend: 62 }), { say: 'Outer petal opening left', fill: '#f59ab0' });
  S.add(ell(200, 240, 17, 12), { z: 80, say: 'Green cup', hint: 'A small bump under the bud.', fill: STEM }); [[-52, 58, 24], [52, 58, -24], [-100, 46, 30], [100, 46, -30], [4, 46, 0]].forEach(([a, L, b], i) => S.add(petal(200, 236, a, L, 17, { a: .4, b: .9, bend: b }), { z: 70 - i, say: `Pointed sepal ${i + 1} of 5`, hint: 'Thin green tongues from the cup.', fill: GREEN }));
  S.stem([[200, 250], [206, 360], [197, 482]], 8); roseLeaves(S);
});
fl('peony', 'Peony', 'Paeonia lactiflora', LAYER, 'Ruffles packed into a bowl of big, smooth outer petals.', S => {
  S.guide(200, 150, 114); const g = S.gr(200, 150, 118, '#c8356f', '#f27da6', '#ffd0df'); swirl(S, 200, 144, 11, { fill: '#b92a63' });
  whorls(S, 200, 146, [[4, 32, 1.3, 15], [5, 52, 1.15, 45], [7, 74, .95, 8]], g, { ruf: .05, rf: 6, nm: 'Ruffled layer', h1: 'A small frilly rim.', h2: 'Let the edges wobble. Peonies are messy.' });
  S.ring(200, 150, { n: 7, off: 26, r0: 0, L: 114, W: 104, a: .55, b: .38, fill: '#ffc3d6', name: 'Outer petal', hint: 'Big and smooth: the bowl that holds the ruffles.' });
  S.stem([[200, 255], [206, 360], [198, 482]], 8); S.leaf(.4, -1, 100, 34, { d: 50 }); S.leaf(.4, 1, 100, 34, { d: 50 }); S.leaf(.66, -1, 90, 30, { d: 64 });
});
fl('ranunculus', 'Ranunculus', 'Ranunculus asiaticus', LAYER, 'Paper-thin circles nested like the inside of an onion.', S => {
  S.guide(200, 145, 100); S.disc(200, 145, 11, { fill: '#a6bd4b', say: 'Green eye', hint: 'A small circle in the middle.' });
  whorls(S, 200, 145, [[3, 24, 2, 0], [3, 40, 1.9, 55], [4, 57, 1.65, 12], [4, 76, 1.6, 58], [5, 100, 1.35, 20]], S.gr(200, 145, 104, '#e8590c', '#ff9d5c', '#ffd8b8'), { nm: 'Ring', h2: 'A long, thin crescent, close to the last ring.' });
  S.stem([[200, 235], [194, 345], [203, 475]], 8); S.leaf(.55, 1, 92, 50, { a: .7, b: .6, ser: 4, sd: .45 }); S.leaf(.72, -1, 90, 48, { a: .7, b: .6, ser: 4, sd: .45 });
});
fl('camellia', 'Camellia', 'Camellia japonica', LAYER, 'Neat as folded paper: each petal sits exactly between two others.', S => {
  S.guide(200, 150, 106); S.disc(200, 150, 8, { fill: '#e2607f', say: 'Closed bud in the centre' });
  whorls(S, 200, 150, [[6, 32, .95, 0, .5], [6, 55, .95, 30, .48], [6, 80, .95, 0, .46], [6, 106, .98, 30, .44]], S.gr(200, 150, 108, '#e2607f', '#f9a5b7', '#ffe0e6'), { jit: .01, h1: 'Six small rounded petals.', h2: 'Centre each one on the gap in the layer before.' });
  S.leafAt(145, 215, 222, 130, 62, { sv: 4, ser: 12, sd: .05 }); S.leafAt(255, 215, 138, 130, 62, { sv: 4, ser: 12, sd: .05 }); S.stem([[200, 250], [205, 350], [196, 450]], 9, { fill: '#9a7560', name: 'woody stem' });
});
fl('carnation', 'Carnation', 'Dianthus caryophyllus', LAYER, 'A frilly fan bursting out of a long green tube.', S => {
  S.guide(200, 135, 108, 78); const g = S.gr(200, 215, 185, '#d32d55', '#ff8aa3');
  const f = (a, L, W, i, n) => S.add(petal(200, 222, a, L, W, { a: .95, b: .22, teeth: 7, td: .1, ph: i }), { say: `Frilly petal ${i} of ${n}`, hint: i === 1 ? 'A fan with a zigzag top.' : 'Another fan behind, higher or further out.', fill: i % 2 ? g : '#ee5f7f' });
  [[0, 96, 84], [-32, 104, 80], [33, 102, 80], [-60, 116, 78], [62, 114, 78], [-14, 132, 84], [18, 134, 84], [-41, 142, 80], [44, 140, 80], [2, 160, 88], [-24, 162, 76], [28, 162, 76]].forEach((q, i) => f(...q, i + 1, 12));
  S.add([[184, 212], [180, 268], [190, 290], [210, 290], [220, 268], [216, 212], [208, 222], [200, 210], [192, 222], [184, 212]], { z: 90, say: 'Green tube', hint: 'A slim cup with a zigzag rim.', fill: STEM });
  S.stem([[200, 288], [205, 380], [197, 482]], 7); S.leaf(.4, 1, 105, 13, { d: 28, vein: false, bend: 45 }); S.leaf(.4, -1, 105, 13, { d: 28, vein: false, bend: 45 }); S.leaf(.75, 1, 90, 12, { d: 30, vein: false, bend: 45 });
});
fl('gardenia', 'Gardenia', 'Gardenia jasminoides', LAYER, 'Creamy white with gently pointed petals and very shiny leaves.', S => {
  S.guide(200, 155, 106); swirl(S, 200, 155, 13, { fill: '#f0e4b8' });
  whorls(S, 200, 155, [[3, 36, 1.45, 20, .55], [5, 64, 1.1, 0, .55], [6, 106, .82, 28, .6]], S.gr(200, 155, 110, '#efe0a8', '#fffbe9', '#ffffff'), { skew: .06 });
  S.leafAt(146, 200, 238, 138, 60, { sv: 4 }); S.leafAt(254, 200, 122, 138, 60, { sv: 4 }); S.leafAt(178, 230, 196, 142, 58, { sv: 4 }); S.leafAt(230, 228, 160, 142, 58, { sv: 4 });
});
fl('lotus', 'Lotus', 'Nelumbo nucifera', LAYER, 'Build it like cupped hands, from the front petal outwards.', S => {
  S.guide(200, 170, 140, 88); const g = S.gr(200, 275, 210, '#fff4f0', '#ffd5e2', '#ec6fa0'), o = { a: .6, b: .75 };
  const p = (a, L, W, say, hint, b = 0) => S.add(petal(200, 262, a, L, W, { ...o, bend: b }), { say, hint, fill: g });
  p(0, 122, 72, 'Front petal', 'A wide flame with a sharp tip.'); p(32, 134, 66, 'Right petal', 'It leans out from behind the front one.', 6); p(-32, 134, 66, 'Left petal', 'Mirror the right side.', -6);
  p(62, 146, 56, 'Low right petal', 'Almost lying down, tip turned up.', -14); p(-62, 146, 56, 'Low left petal', 'Mirror it.', 14);
  p(15, 164, 62, 'Tall petal, right'); p(-15, 164, 62, 'Tall petal, left', 'These stand up behind.'); p(46, 164, 56, 'Outer petal, right', '', -4); p(-46, 164, 56, 'Outer petal, left', '', 4); p(0, 180, 62, 'Back petal', 'Only the tip shows.'); p(84, 132, 42, 'Lowest petal, right', 'Nearly flat.', -26); p(-84, 132, 42, 'Lowest petal, left', '', 26);
  S.stem([[200, 262], [205, 330], [200, 395]], 8); const pad = S.add(ell(200, 408, 158, 34), { say: 'Lily pad', hint: 'A wide, flat oval on the water.', fill: GREEN, z: -900 }); range(8).forEach(i => S.ln([[200, 400], [200 + Math.sin(i * 45 * DEG + .3) * 142, 408 - Math.cos(i * 45 * DEG + .3) * 30]], { on: pad, w: .75, say: i ? undefined : 'Lines on the pad', hint: 'Spokes from the stem to the edge.' }));
  [[90, 456, 220], [150, 474, 130]].forEach(([x, y, w], i) => S.ln(range(20).map(j => [x + w * j / 19, y + 3 * Math.sin(j * .9)]), { say: i ? undefined : 'Ripples', hint: 'Two wavy lines for water.' }));
});
fl('water-lily', 'Water lily', 'Nymphaea alba', LAYER, 'A spiky crown floating on a pad with one slice missing.', S => {
  S.guide(200, 190, 130, 78); S.add([...fringe(200, 208, 20, 40, 9, { from: -85, sweep: 170, flat: .1, k: 1 }), [200, 220]], { say: 'Golden tuft', hint: 'A little crown of stamens.', fill: '#ffc83a' });
  const g = S.gr(200, 260, 180, '#ffe9f0', '#ffffff', '#f7bcd0');
  const row = (L, W, y, As, nm) => As.forEach(([a, l = 1, b = 0], i) => S.add(petal(200, y, a, L * l, W, { a: .5, b: .72, bend: b }), { say: `${nm} ${i + 1} of ${As.length}`, hint: 'Slim and pointed, curving up from the water.', fill: g }));
  row(66, 34, 268, [[0], [-32, 1.08], [32, 1.08], [-60, 1.3, 12], [60, 1.3, -12]], 'Front petal'); row(116, 38, 262, [[-46, 1.02], [46, 1.02], [-68, 1.1, 14], [68, 1.1, -14]], 'Side petal'); row(136, 38, 262, [[-11], [11], [-30], [30], [-52, 1.03], [52, 1.03]], 'Back petal'); row(130, 30, 262, [[-82, 1, 26], [82, 1, -26]], 'Low petal');
  const pad = S.add([[210, 262], ...ell(200, 285, 178, 58, 0, 70, 326), [210, 262]], { say: 'Lily pad with a slice cut out', hint: 'A big flat oval, then a V-shaped notch.', fill: GREEN }); range(7).forEach(i => { const a = (112 + i * 32) * DEG; S.ln([[205, 275], [200 + Math.sin(a) * 164, 285 - Math.cos(a) * 52]], { on: pad, w: .75, say: i ? undefined : 'Lines on the pad' }); });
  [[60, 366, 180], [190, 382, 150], [110, 398, 120]].forEach(([x, y, w], i) => S.ln(range(20).map(j => [x + w * j / 19, y + 3 * Math.sin(j * .9)]), { say: i ? undefined : 'Ripples', hint: 'Short wavy lines around the pad.' }));
});

/* ---------- Bulbs and lilies ---------- */
fl('tulip', 'Tulip', 'Tulipa gesneriana', BULB, 'An egg shape with three peaks. That is really all it is.', S => {
  S.guide(200, 140, 66, 82); const g = S.gr(200, 225, 175, '#d5263b', '#ff7a5c');
  S.add(petal(200, 226, 0, 156, 90, { a: .5, b: .6 }), { say: 'Front petal', hint: 'A tall, plump flame.', fill: g }); S.add(petal(204, 226, 15, 164, 88, { a: .5, b: .6, bend: -8 }), { say: 'Right petal', hint: 'Starts at the same point and leans out.', fill: '#e23c40' }); S.add(petal(196, 226, -15, 164, 88, { a: .5, b: .6, bend: 8 }), { say: 'Left petal', hint: 'Mirror the right one.', fill: '#e23c40' });
  S.ln(spline([[200, 200], [202, 150], [200, 100]]), { on: S.items[1], w: .8, say: 'Crease in the front petal' });
  S.stem([[200, 225], [207, 340], [198, 475]], 9); S.blade(200, 475, -22, 215, 48, 34); S.blade(202, 475, 24, 190, 44, -28);
});
fl('crocus', 'Crocus', 'Crocus vernus', BULB, 'A little wine glass coming straight out of the ground.', S => {
  S.guide(200, 165, 70, 90); const g = S.gr(200, 270, 210, '#efe3ff', '#8a5bd0', '#a884ea');
  S.add(petal(200, 268, 0, 170, 78, { a: .85, b: .5 }), { say: 'Front petal', hint: 'Narrow at the bottom, rounded at the top.', fill: g }); S.add(petal(200, 268, 21, 180, 78, { a: .85, b: .5 }), { say: 'Right petal', fill: g, hint: 'It opens outwards.' }); S.add(petal(200, 268, -21, 180, 78, { a: .85, b: .5 }), { say: 'Left petal', fill: g });
  range(3).forEach(i => S.add(petal(200, 180, -14 + i * 14, 98, 14, { a: .4, b: .4 }), { say: i ? undefined : 'Orange stigma peeking out', hint: 'Three small tongues in the opening.', fill: '#f58a14' }));
  S.add(petal(200, 268, 9, 192, 76, { a: .85, b: .5 }), { say: 'Back petal, right', hint: 'Just the tip shows.', fill: '#7346ba' }); S.add(petal(200, 268, -9, 192, 76, { a: .85, b: .5 }), { say: 'Back petal, left', fill: '#7346ba' });
  range(3).forEach(i => S.ln(axisLine(200, 268, (i - 1) * 5, 128, .15, 1), { on: S.items[1], w: .75, say: i ? undefined : 'Pencil stripes', hint: 'Fine lines from base to tip.' }));
  S.stem([[200, 255], [201, 330], [200, 420]], 15, { fill: '#e9ddf5', grow: 1 }); [[-24, 190, 20], [24, 186, -20], [-46, 160, -16], [46, 158, 16]].forEach(([a, L, b]) => S.blade(200, 424, a, L, 13, b, { say: 'Grassy leaf', hint: 'Thin as a ribbon.' }));
});
const axisLine = (x, y, a, L, t0, t1, bend = 0) => range(13).map(i => axisAt(x, y, a, L, bend, lerp(t0, t1, i / 12)));
fl('daffodil', 'Daffodil', 'Narcissus pseudonarcissus', BULB, 'A ruffled teacup glued to a six-pointed star.', S => {
  S.guide(200, 145, 104); const inn = S.add(ell(200, 145, 25, 24), { say: 'Inside of the trumpet', hint: 'A circle in the middle.', fill: '#e27a10' }); S.stamens(200, 145, 6, 2, 13, { w: 3 });
  S.add(scallop(200, 145, 38, 13, 7), { say: 'Frilly rim of the trumpet', hint: 'A wavy ring round the circle.', fill: '#ffa51f' }); range(13).forEach(i => S.ln([polar(200, 145, i * 27.7, 27), polar(200, 145, i * 27.7, 36)], { z: 600, w: .75, say: i ? undefined : 'Pleats in the trumpet', hint: 'Short lines from the circle to the dips.' }));
  S.ring(200, 145, { n: 3, r0: 20, L: 88, W: 72, a: .55, b: .62, fill: S.gr(200, 145, 108, '#ffd021', '#fff08a'), name: 'Front petal', hint: 'Broad with a pointed tip. Space three evenly.' }); S.ring(200, 145, { n: 3, off: 60, r0: 20, L: 88, W: 70, a: .55, b: .62, fill: '#ffe052', name: 'Back petal', hint: 'One in each gap.' });
  S.stem([[200, 225], [208, 345], [198, 478]], 8); S.blade(196, 478, -14, 215, 21, 16); S.blade(202, 478, 18, 190, 20, -14); S.blade(204, 478, 34, 150, 18, 18);
});
fl('hyacinth', 'Hyacinth', 'Hyacinthus orientalis', BULB, 'A fat column of curly stars. Pack them tight.', S => {
  S.guide(200, 170, 74, 132); const cs = ['#f493b8', '#f7a9c7', '#ee7fab'];
  const P = []; range(7).forEach(r => { const n = r === 0 ? 1 : r % 2 ? 2 : 3; range(n).forEach(i => P.push([200 + (i - (n - 1) / 2) * (r === 0 ? 34 : r === 6 ? 40 : 46), 62 + r * 36, r])); }); P.sort((a, b) => (a[1] - b[1]) || Math.abs(a[0] - 200) - Math.abs(b[0] - 200));
  P.forEach(([x, y, r], i) => S.add(flo(x, y, r ? 31 : 24, 6, { d: .5, p: 1.1, rot: i * 23 }), { say: `Star flower ${i + 1} of ${P.length}`, hint: i ? 'Tuck it behind the ones you have drawn.' : 'Six curly points in one line.', fill: cs[i % 3] })); S.dots(P.map(p => [p[0], p[1]]), { say: 'A dot in the middle of each', w: 3.2 });
  S.stem([[200, 285], [203, 370], [199, 470]], 14); S.blade(192, 474, -20, 210, 38, 18); S.blade(208, 474, 22, 200, 38, -18); S.blade(186, 474, -46, 150, 32, -10); S.blade(214, 474, 48, 146, 32, 10);
});
fl('grape-hyacinth', 'Grape hyacinth', 'Muscari armeniacum', BULB, 'Upside-down grapes, each with a tiny white rim.', S => {
  S.guide(200, 150, 48, 112); const rows = [[1, 48, 12], [2, 66, 14], [3, 88, 16], [3, 112, 18], [4, 137, 18], [3, 163, 19], [4, 188, 18], [3, 213, 18]];
  rows.slice().reverse().forEach(([n, y, r], k) => { range(n).forEach(i => { const x = 200 + (i - (n - 1) / 2) * r * 1.75; S.add(ell(x, y, r * .95, r * 1.08), { say: i ? undefined : `Row ${k + 1} of 8, from the bottom`, hint: k ? 'A row of beads resting on the row below.' : 'Round beads, side by side.', fill: ['#3b4fc4', '#5167dc', '#6b82ee'][(k + i) % 3] }); if (y > 80) S.ln(ell(x, y + r * .72, r * .38, r * .2), { z: 500 - k, w: .7, on: S.items[S.items.length - 1] }); }); });
  S.stem([[200, 60], [204, 340], [198, 472]], 9); S.blade(196, 474, -22, 215, 15, 20, { vein: false }); S.blade(204, 474, 22, 200, 15, -20, { vein: false }); S.blade(206, 474, 40, 160, 14, 26, { vein: false });
});
fl('snowdrop', 'Snowdrop', 'Galanthus nivalis', BULB, 'Three white drops hanging from a stem as thin as thread.', S => {
  S.guide(170, 175, 58, 74); const g = S.gr(170, 120, 135, '#dfe8f2', '#ffffff');
  S.add(petal(170, 122, 180, 118, 54, { a: .75, b: .5 }), { say: 'Middle petal', hint: 'A long drop hanging down.', fill: g }); S.add(petal(166, 122, 212, 118, 50, { a: .75, b: .5, bend: -18 }), { say: 'Left petal', hint: 'It swings out to the side.', fill: g }); S.add(petal(174, 122, 148, 118, 50, { a: .75, b: .5, bend: 18 }), { say: 'Right petal', hint: 'Mirror the left one.', fill: g });
  S.add(petal(170, 132, 196, 78, 40, { a: .5, b: .35, notch: .1 }), { say: 'Inner petal, left', hint: 'Short, tucked in the gap.', fill: '#a9cf86' }); S.add(petal(170, 132, 164, 78, 40, { a: .5, b: .35, notch: .1 }), { say: 'Inner petal, right', fill: '#a9cf86' });
  S.add(ell(170, 114, 10, 15), { z: 60, say: 'Green cap', hint: 'A small egg on top.', fill: STEM }); S.stem([[170, 100], [178, 66], [205, 60], [222, 100], [214, 280], [204, 470]], 4.5, { name: 'arching stem', hint: 'Up from the cap, over in a hook, then down to the ground.' });
  S.add(petal(205, 62, 28, 62, 13, { a: .3, b: .8, bend: 30 }), { say: 'Little sheath at the bend', fill: GREEN, hint: 'A small pointed leaf.' }); S.blade(198, 474, -20, 210, 20, 10); S.blade(210, 474, 22, 200, 20, -8);
});
fl('bluebell', 'Bluebell', 'Hyacinthoides non-scripta', BULB, 'All the bells hang from one side of a bowing stem.', S => {
  S.guideLine([[120, 118], [165, 62], [232, 90], [240, 260], [206, 470]]); const st = spline([[108, 128], [150, 66], [222, 80], [242, 220], [208, 474]], 24); S.st = st;
  const cs = ['#5a63d8', '#6f78e6', '#4b53c6']; [[.02, 200, 34], [.12, 190, 44], [.22, 186, 52], [.32, 192, 56], [.41, 200, 58], [.5, 204, 58]].forEach(([t, a, L], i) => { const p = st[Math.round(t * (st.length - 1))], q = polar(p[0], p[1], a + 26, 16 + i * 2.4); S.add(bell(q[0], q[1], a, L, L * .72, { neck: .55, p: .8, flare: .22, lobes: 3, ld: .2, sharp: false }), { say: `Bell ${i + 1} of 6`, hint: 'A narrow bell with curled lips.', fill: cs[i % 3] }); S.ln([p, q], { z: -900 }); });
  S.stem([[108, 128], [150, 66], [222, 80], [242, 220], [208, 474]], 5, { name: 'bowing stem' }); S.blade(202, 476, -26, 210, 20, 22); S.blade(212, 476, 20, 205, 20, 16); S.blade(214, 476, 42, 160, 18, 20);
});
fl('lily', 'Lily', 'Lilium candidum', BULB, 'Six long petals that curl back, and very long stamens.', S => {
  S.guide(200, 155, 116); range(6).forEach(i => { const a = i * 60 + 24, P = axisLine(200, 155, a, 62, .12, 1, 16); S.ln(P, { z: 880, say: `Long stamen ${i + 1} of 6`, hint: 'A curved line with a bean on the end.' }); const e = P[12]; S.add(ell(e[0], e[1], 4, 8.5, a + 100), { z: 885, fill: '#b5541c' }); });
  const g = S.gr(200, 155, 122, '#d5e59a', '#ffffff', '#ffe3ee'); S.ring(200, 155, { n: 3, r0: 4, L: 116, W: 72, a: .7, b: .72, bend: 6, fill: g, name: 'Wide petal', hint: 'Broad in the middle with a pointed tip.', crease: { from: .1, to: .85, say: 'Line down each wide petal' } }); S.ring(200, 155, { n: 3, off: 60, r0: 4, L: 116, W: 50, a: .7, b: .72, bend: -6, fill: g, name: 'Narrow petal', hint: 'Slimmer, one in each gap.' });
  S.stem([[200, 250], [206, 360], [197, 482]], 8); [[.35, -1], [.42, 1], [.55, -1], [.62, 1], [.76, -1], [.8, 1]].forEach(([t, s]) => S.leaf(t, s, 82, 19, { d: 56, vein: false, say: 'Slim leaf', hint: 'Lily leaves climb the whole stem.' }));
});
fl('tiger-lily', 'Tiger lily', 'Lilium lancifolium', BULB, 'It hangs upside down with its petals rolled right back.', S => {
  S.guide(200, 170, 112, 84); const g = S.gr(200, 170, 135, '#f0560f', '#ff9a3d'); range(6).forEach(i => { const a = 180 + (i - 2.5) * 19, P = axisLine(200, 178, a, 118, .1, 1, (i - 2.5) * -5); S.ln(P, { z: 880, say: `Hanging stamen ${i + 1} of 6`, hint: 'Let them dangle and spread.' }); S.add(ell(P[12][0], P[12][1], 4, 9, a + 90), { z: 885, fill: '#7a2d14' }); });
  const P = []; [[180, 74, 58, 0, 'Front petal'], [122, 160, 56, -120, 'Right petal curling up'], [238, 160, 56, 120, 'Left petal curling up'], [72, 146, 48, -86, 'Upper right petal'], [288, 146, 48, 86, 'Upper left petal']].forEach(([a, L, W, b, say], i) => P.push([S.add(petal(200, 160, a, L, W, { a: .6, b: .7, bend: b }), { say, hint: i ? 'Out from the middle, then sweep back over the top.' : 'Short, because it points at you.', fill: g }), a, L, b]));
  P.forEach(([it, a, L, b], i) => S.dots(range(9).map(j => axisAt(200, 160, a, L, b, .24 + j * .055, ((j * 7) % 5 - 2) * 5)), { z: it.z + 2, w: 2.6, say: i ? undefined : 'Tiger spots', hint: 'Lots of dots, thickest near the middle.' }));
  S.stem([[200, 162], [212, 76], [262, 58], [296, 110], [280, 290], [262, 478]], 6, { name: 'arching stem', hint: 'Up from behind the flower, over, and down.' }); [[.62, 1], [.68, -1], [.78, 1], [.85, -1]].forEach(([t, s]) => S.leaf(t, s, 80, 19, { d: 54, vein: false, say: 'Slim leaf' }));
});
fl('calla-lily', 'Calla lily', 'Zantedeschia aethiopica', BULB, 'One single petal, rolled like an ice cream cone.', S => {
  S.guide(200, 150, 76, 112);
  S.add(petal(196, 212, 8, 118, 21, { a: .15, b: .35 }), { say: 'Yellow finger', hint: 'A long rounded stick in the middle.', fill: '#ffc528' });
  const front = S.add(spline([[126, 150], [142, 196], [178, 250], [198, 300], [212, 252], [246, 196], [268, 128], [240, 176], [200, 204], [156, 190], [126, 150]]), { z: 200, say: 'Front of the cone', hint: 'A deep V with a curved top edge. One side wraps over the other.', fill: S.gr(200, 290, 180, '#d8e6b8', '#ffffff') });
  S.add(spline([[126, 150], [124, 104], [156, 66], [204, 44], [236, 14], [246, 58], [272, 92], [268, 128], [240, 190], [190, 215], [140, 190], [126, 150]]), { say: 'Big sweeping rim', hint: 'Round the back and up to one curled point.', fill: S.gr(200, 200, 190, '#e9efe0', '#ffffff') });
  S.ln(spline([[204, 292], [226, 240], [256, 170]]), { on: front, w: .8, say: 'Overlap line', hint: 'Shows where the petal wraps round itself.' });
  S.stem([[198, 292], [203, 390], [197, 482]], 11); S.leaf(.75, 1, 175, 82, { a: .3, b: .9, d: 34, bend: 16, sv: 4 });
});
fl('lily-of-the-valley', 'Lily of the valley', 'Convallaria majalis', BULB, 'A string of round bells between two broad leaves.', S => {
  S.guideLine([[118, 130], [178, 60], [232, 130], [220, 440]]); const st = spline([[112, 128], [156, 62], [214, 90], [232, 230], [214, 470]], 24); S.st = st;
  [[.02, 13], [.11, 15], [.2, 18], [.29, 20], [.38, 21], [.47, 22], [.56, 22]].forEach(([t, r], i) => { const p = st[Math.round(t * (st.length - 1))], q = [p[0] - 14 - i * 2.2, p[1] + 13 + i]; S.add(bell(q[0], q[1], 180, r * 1.75, r * 2, { neck: .7, p: .5, flare: .02, lobes: 3, ld: .16, dome: .42 }), { say: `Bell ${i + 1} of 7`, hint: 'Round like a bonnet, with a scalloped hem.', fill: S.gr(q[0], q[1], r * 2.2, '#dfe8f0', '#ffffff') }); S.ln(spline([p, [(p[0] + q[0]) / 2, p[1] + 2], q]), { z: -900 }); });
  S.stem([[112, 128], [156, 62], [214, 90], [232, 230], [214, 470]], 4.5, { name: 'arching stem' }); S.leafAt(212, 474, 20, 330, 92, { a: .55, b: .75, bend: 14, say: 'Broad leaf, right', hint: 'As tall as the flowers.' }); S.leafAt(210, 474, -28, 260, 84, { a: .55, b: .75, bend: -10, say: 'Broad leaf, left' });
  S.ln(axisLine(212, 474, 14, 300, .1, .8, 14), { on: S.items[S.items.length - 4], w: .7, say: 'Long veins', hint: 'They follow the edge of the leaf.' }); S.ln(axisLine(212, 474, 26, 300, .1, .8, 14), { on: S.items[S.items.length - 5], w: .7 });
});
fl('amaryllis', 'Amaryllis', 'Hippeastrum hybridum', BULB, 'Two huge trumpets back to back on a thick, leafless stem.', S => {
  const trump = (x, y, s, w) => { range(5).forEach(i => S.ln(axisLine(x, y, s * 60 + (i - 2) * 13, 50, .15, 1, s * -26), { z: 880 - (s > 0 ? 0 : 20), say: i ? undefined : `${w} flower: stamens`, hint: 'Five curved lines reaching out.' })); S.dots(range(5).map(i => axisAt(x, y, s * 60 + (i - 2) * 13, 50, s * -26, 1.05)), { say: 'Tips on the stamens', w: 3.6 }); const g = S.gr(x, y, 104, '#7d0f1e', '#e0263a', '#ff6a62'); S.ring(x, y, { angs: [[0, 1], [120, 1], [240, 1]], r0: 2, L: 90, W: 62, a: .65, b: .6, off: 0, fill: g, name: `${w} flower, front petal`, hint: 'Broad and pointed.' }); S.ring(x, y, { angs: [[60, 1], [180, .92], [300, 1]], r0: 2, L: 90, W: 56, a: .65, b: .6, fill: '#c91f33', name: `${w} flower, back petal`, hint: 'One in each gap.' }); };
  S.guide(128, 145, 92); trump(128, 145, -1, 'Left'); trump(276, 165, 1, 'Right');
  S.add(petal(202, 262, 0, 74, 22, { a: .3, b: .8 }), { say: 'Papery sheath', hint: 'A thin leaf where the flowers meet the stem.', fill: '#cfd9a4' }); S.stem([[202, 235], [206, 360], [200, 480]], 19, { grow: 1.1 }); S.blade(206, 480, 24, 190, 32, 24);
});
fl('iris', 'Iris', 'Iris germanica', BULB, 'Three petals stand up, three fall down, each with a fuzzy beard.', S => {
  S.guide(200, 170, 104, 124); const up = S.gr(200, 170, 150, '#7c56cf', '#c3abf5'), dn = S.gr(200, 180, 150, '#f2e6ff', '#5a2fa8', '#7a4cc7'), o = { ruf: .018, rf: 6 };
  const f0 = S.add(petal(200, 172, 180, 128, 86, { a: .7, b: .36, ...o }), { say: 'Middle fall', hint: 'A big tongue hanging down.', fill: dn }), f1 = S.add(petal(196, 172, 262, 122, 74, { a: .8, b: .36, bend: -58, ...o }), { say: 'Left fall', hint: 'Out to the side, then droop.', fill: dn }), f2 = S.add(petal(204, 172, 98, 122, 74, { a: .8, b: .36, bend: 58, ...o }), { say: 'Right fall', hint: 'Mirror the left one.', fill: dn });
  S.add(petal(200, 178, 0, 128, 82, { a: .6, b: .42, ...o }), { say: 'Middle standard', hint: 'A rounded petal standing straight up.', fill: up }); S.add(petal(196, 178, -32, 140, 78, { a: .6, b: .42, bend: 34, ...o }), { say: 'Left standard', hint: 'It curves in at the top.', fill: '#a184e6' }); S.add(petal(204, 178, 32, 140, 78, { a: .6, b: .42, bend: -34, ...o }), { say: 'Right standard', fill: '#a184e6' });
  [[f0, 180, 0], [f1, 262, -58], [f2, 98, 58]].forEach(([it, a, b], i) => S.add([...axisLine(200, 172, a, 62, .1, 1, b * .5).map((p, j) => polar(p[0], p[1], a - 90, j % 2 ? 7 : 3)), ...axisLine(200, 172, a, 62, .1, 1, b * .5).reverse().map((p, j) => polar(p[0], p[1], a + 90, j % 2 ? 7 : 3))], { on: it, solid: true, say: i ? undefined : 'Fuzzy beards', hint: 'A small zigzag caterpillar on each fall.', fill: '#ffb728' }));
  [[f0, 180, 0]].forEach(([it, a]) => range(6).forEach(j => { const s = j % 2 ? 1 : -1, t = .5 + (j >> 1) * .13; S.ln([axisAt(200, 172, a, 128, 0, t, s * 4), axisAt(200, 172, a, 128, 0, t + .12, s * 27)], { on: it, w: .75, say: j ? undefined : 'Veins on the middle fall', hint: 'Lines that branch out to the edge.' }); }));
  S.stem([[200, 290], [205, 380], [198, 484]], 8); S.blade(194, 484, -16, 200, 28, 6); S.blade(206, 484, 18, 185, 28, -4);
});
fl('freesia', 'Freesia', 'Freesia refracta', BULB, 'The flowers line up along the top of a bent stem, biggest first.', S => {
  const st = [[338, 116], [262, 100], [196, 128], [186, 250], [204, 478]]; S.guideLine(st); const c = spline(st, 24); S.st = c;
  const g = ['#f7b52a', '#ffc94a', '#ffd873'];[[.44, -34, 92], [.32, -16, 84], [.215, 2, 72]].forEach(([t, a, L], i) => { const p = c[Math.round(t * (c.length - 1))], T = S.add([...bell(p[0], p[1], a, L * .62, L * .5, { neck: .22, p: 1.7, flare: .1, lobes: 1, ld: 0 })], { say: `Flower ${i + 1}: tube`, hint: 'A funnel that widens as it rises.', fill: g[i] }); const e = polar(p[0], p[1], a, L * .56); S.ring(e[0], e[1], { angs: [[a, 1], [a - 52, 1], [a + 52, 1], [a - 98, .8], [a + 98, .8]], L: L * .58, W: L * .46, a: .6, b: .4, fill: g[(i + 1) % 3], name: `Flower ${i + 1}, petal`, hint: 'Rounded petals opening from the funnel.' }); });
  [[.14, 12, 46], [.075, 24, 36], [.01, 40, 27]].forEach(([t, a, L], i) => { const p = c[Math.round(t * (c.length - 1))]; S.add(petal(p[0], p[1], a, L, L * .42, { a: .4, b: .5 }), { say: `Bud ${i + 1} of 3`, hint: 'Smaller and greener towards the tip.', fill: ['#ffd873', '#e5d777', '#b9cc78'][i] }); });
  S.stem(st, 5, { name: 'bent stem' }); S.blade(200, 480, -18, 230, 20, 8); S.blade(208, 480, 18, 210, 20, 10);
});
fl('gladiolus', 'Gladiolus', 'Gladiolus × gandavensis', BULB, 'A tall sword: open flowers at the bottom, tight buds on top.', S => {
  S.guideLine([[206, 30], [198, 250], [202, 480]]); const g = (x, y) => S.gr(x, y, 62, '#fff0c9', '#ff9d7d', '#f2604d');
  [[232, 330, 56, 20], [168, 272, 53, -20], [230, 218, 48, 24], [174, 168, 42, -22]].forEach(([x, y, r, rot], i) => { const q = g(x, y); S.stamens(x, y, 3, 3, r * .42, { w: 3 }); S.ring(x, y, { n: 3, off: rot, L: r, W: r * .95, a: .65, b: .42, ruf: .02, rf: 5, fill: q, name: `Flower ${i + 1}, front petal`, hint: 'Ruffled and wide.' }); S.ring(x, y, { n: 3, off: rot + 60, L: r * 1.02, W: r * .85, a: .65, b: .42, ruf: .02, rf: 5, fill: '#f4705c', name: `Flower ${i + 1}, back petal`, hint: 'One in each gap.' }); });
  [[214, 142, 26, 50], [192, 108, -24, 44], [212, 82, 20, 38], [198, 56, -14, 32]].forEach(([x, y, a, L], i) => { S.add(petal(x, y, a, L, L * .42, { a: .4, b: .6 }), { say: `Bud ${i + 1} of 4`, hint: 'Pointed buds, smaller towards the top.', fill: i < 2 ? '#f48a72' : '#c5cf83' }); });
  S.stem([[204, 34], [198, 250], [203, 482]], 9, { grow: 1.6 }); S.blade(196, 482, -14, 260, 24, 0); S.blade(208, 482, 16, 235, 24, 4);
});
fl('allium', 'Allium', 'Allium giganteum', BULB, 'A firework: little stars packed into a perfect ball.', S => {
  S.guide(200, 150, 112); const P = [[200, 150]]; range(6).forEach(i => P.push(polar(200, 150, i * 60 + 12, 44))); range(12).forEach(i => P.push(polar(200, 150, i * 30, 84)));
  P.forEach(([x, y], i) => S.add(flo(x, y, i > 6 ? 27 : 28, 6, { d: .7, p: 1.4, rot: i * 17 }), { say: `Star ${i + 1} of ${P.length}`, hint: i ? 'Work outwards from the middle.' : 'Six points in a single line.', fill: ['#a96bd8', '#bf88e6', '#9556c8'][i % 3] })); S.dots(P, { say: 'A dot in every star', w: 3.4 });
  range(16).forEach(i => S.ln([[200, 150], polar(200, 150, i * 22.5 + 8, 104)], { say: i ? undefined : 'Spokes between the stars', hint: 'Lines from the middle, only where there is a gap.', w: .8, z: -5000 }));
  S.stem([[200, 240], [204, 360], [198, 482]], 9).z = -5200; S.items[S.items.length - 1].z = -5200; S.blade(196, 484, -42, 170, 30, -30); S.blade(204, 484, 44, 165, 30, 30);
});
fl('agapanthus', 'Agapanthus', 'Agapanthus africanus', BULB, 'Trumpets shoot out from one point like sparks.', S => {
  S.guide(200, 160, 124, 112); [0, -34, 34, -68, 68, -100, 100, -17, 17, -51, 51, -84, 84].forEach((a, i) => { const back = i > 6, r0 = back ? 66 : 48, L = back ? 60 : 64, [x, y] = polar(200, 205, a, r0); S.add(bell(x, y, a, L, 46, { neck: .16, p: 1.5, flare: .25, lobes: 3, ld: .3, sharp: true, dome: .06 }), { say: `Trumpet ${i + 1} of 13`, hint: i ? 'Point it straight away from the centre.' : 'A thin tube that opens into three points.', fill: back ? '#5767cf' : S.gr(x, y, 80, '#5468d6', '#a5b4fb') }); S.ln([[200, 205], [x, y]], { z: back ? -5000 : -4900 }); });
  S.stem([[200, 205], [205, 345], [198, 484]], 9).z = -5100; S.items[S.items.length - 1].z = -5100; S.blade(196, 484, -30, 200, 22, -34); S.blade(204, 484, 32, 195, 22, 34); S.blade(192, 484, -58, 140, 20, -30);
});
fl('fritillary', "Snake's head fritillary", 'Fritillaria meleagris', BULB, 'A hanging lantern covered in checks.', S => {
  S.guide(160, 190, 62, 74); const b = S.add(petal(160, 118, 180, 146, 76, { a: .38, b: .62 }), { say: 'Middle petal of the lantern', hint: 'A long shield hanging down.', fill: '#a8487c' }), l = S.add(petal(154, 118, 202, 148, 78, { a: .38, b: .6, bend: -26 }), { say: 'Left petal', hint: 'It bulges out, then comes back in.', fill: '#93386a' }), r = S.add(petal(166, 118, 158, 148, 78, { a: .38, b: .6, bend: 26 }), { say: 'Right petal', fill: '#93386a' });
  [b, l, r].forEach((it, k) => { range(8).forEach(i => S.ln(range(14).map(j => [70 + j * 14, 136 + i * 17 + Math.sin(j * .5) * 4]), { on: it, w: .75, say: k || i ? undefined : 'Checks: lines across', hint: 'Curved lines, evenly spaced.' })); }); [b, l, r].forEach((it, k) => range(9).forEach(i => S.ln([[80 + i * 20, 118], [80 + i * 20 + (i - 4) * 3, 275]], { on: it, w: .75, say: k || i ? undefined : 'Checks: lines down', hint: 'Now you have a chessboard.' })));
  S.stem([[160, 120], [166, 72], [204, 58], [230, 110], [222, 300], [208, 480]], 5, { name: 'hooked stem', hint: 'Up from the lantern, over, and down.' }); S.leaf(.5, 1, 110, 13, { d: 24, vein: false, bend: 30 }); S.leaf(.66, -1, 110, 13, { d: 26, vein: false, bend: 30 }); S.leaf(.78, 1, 105, 13, { d: 30, vein: false, bend: 34 });
});
fl('cyclamen', 'Cyclamen', 'Cyclamen persicum', BULB, 'Petals swept straight up, as if caught in a gust of wind.', S => {
  const f = (x, y, s, w) => { S.add(ell(x, y, 17 * s, 8 * s), { say: `${w} flower: the mouth`, hint: 'A small flat oval, facing down.', fill: '#a3174f' }); const g = S.gr(x, y, 115 * s, '#c41f64', '#ff7fae', '#ffc0d7'); [[-6, 104, 44, 8], [28, 100, 42, 14], [-38, 100, 42, -14], [58, 90, 36, -14], [-66, 90, 36, 14]].forEach(([a, L, W, b], i) => S.add(petal(x, y - 2 * s, a, L * s, W * s, { a: .55, b: .55, bend: b }), { say: `${w} flower, petal ${i + 1} of 5`, hint: 'Upwards from the mouth, with a slight twist.', fill: g })); };
  S.guide(170, 118, 84, 74); f(170, 170, 1, 'Big'); f(288, 210, .72, 'Small');
  S.stem([[170, 176], [182, 194], [204, 260], [200, 430]], 5, { name: 'stem', hint: 'A small hook under the flower, then down.' }); S.stem([[288, 216], [276, 236], [238, 300], [204, 430]], 5, { name: 'second stem' });
  [[-62, 132, 122], [58, 128, 118], [-4, 100, 110]].forEach(([a, L, W], i) => { const y = i === 2 ? 440 : 428, it = S.leafAt(202, y, a, L, W, { a: .3, b: .65, say: 'Heart-shaped leaf', hint: 'A wide heart.', z: i === 2 ? 40 : undefined }); S.ln(petal(...axisAt(202, y, a, L, 0, .2), a, L * .6, W * .58, { a: .4, b: .6 }), { on: it, w: .75, say: 'Marbled pattern inside', hint: 'A smaller heart inside the first.' }); });
});

/* ---------- Spikes and clusters ---------- */
fl('lavender', 'Lavender', 'Lavandula angustifolia', SPIKE, 'Stacks of little loops, with gaps showing the stem.', S => {
  const spike = (x, y, s, w, rows, P) => { S.add(petal(x, y, 0, 24 * s, 13 * s, { a: .5, b: .6 }), { say: `${w} sprig: top bud`, hint: 'One small loop.', fill: '#8c6fd6' }); range(rows).forEach(r => { const yy = y + (14 + r * 21) * s; [[-1, 58], [1, 58], [0, 0], [-1, 100], [1, 100]].slice(0, r ? 5 : 3).forEach(([q, a], i) => S.add(petal(x + q * 3 * s, yy, q * a, 25 * s, 14 * s, { a: .5, b: .5 }), { say: i ? undefined : `${w} sprig: ring ${r + 1} of ${rows}`, hint: 'Five loops fanning from the stem.', fill: ['#7a5cc9', '#9b80e2', '#b39cf0'][(r + i) % 3] })); }); S.stem(P, 4, { name: 'stem', grow: 1 }); };
  spike(200, 66, 1.15, 'Middle', 7, [[200, 66], [203, 280], [200, 474]]); spike(118, 130, .95, 'Left', 6, [[118, 130], [130, 290], [190, 474]]); spike(286, 118, .95, 'Right', 6, [[286, 118], [272, 290], [210, 474]]);
  S.st = spline([[200, 66], [203, 280], [200, 474]]); S.leaf(.82, -1, 78, 10, { d: 28, vein: false }); S.leaf(.86, 1, 78, 10, { d: 28, vein: false });
});
fl('foxglove', 'Foxglove', 'Digitalis purpurea', SPIKE, 'Hanging thimbles, big at the bottom, with freckles inside.', S => {
  S.guideLine([[206, 24], [198, 250], [202, 480]]); const row = [[62, 20, 0], [84, 26, 1], [110, 33, 0], [138, 40, 1], [170, 48, 0], [205, 56, 1], [244, 62, 0], [284, 66, 1], [326, 70, 0]].reverse(); const M = [];
  row.forEach(([y, L, s], i) => { const q = s ? 1 : -1, x = 200 + q * 5; [q, ...(L > 30 ? [-q] : [])].forEach((d, k) => { if (k && i % 2) return; const a = 180 - d * (k ? 26 : 40), xx = 200 + d * 6, l = L * (k ? .9 : 1); S.add(bell(xx, y, a, l, l * .66, { neck: .42, p: .7, flare: .14, lobes: 2, ld: .1, dome: .2 }), { say: k ? `Thimble next to it` : `Thimble ${i + 1} of 9`, hint: 'A drooping bell. Start low and work up.', fill: i > 6 ? '#e6b6d6' : S.gr(xx, y, l * 1.2, '#f0b3da', '#c04e9e') }); if (i < 6) { const [mx, my] = polar(xx, y, a, l * .92); S.add(ell(mx, my, l * .25, l * .1, a + 180), { on: S.items[S.items.length - 1], solid: true, clip: false, fill: '#fbe3f2' }); M.push([mx - 3, my], [mx + 4, my + 1]); } }); });
  S.dots(M, { say: 'Freckles in the mouths', w: 2.4 }); S.stem([[205, 34], [199, 250], [202, 482]], 9, { grow: 1.5 }); S.leaf(.86, -1, 120, 46, { d: 56, sv: 3 }); S.leaf(.9, 1, 118, 46, { d: 56, sv: 3 });
});
fl('lupin', 'Lupin', 'Lupinus polyphyllus', SPIKE, 'A neat tower of pea flowers over leaves like spread fingers.', S => {
  S.guide(200, 150, 48, 122); range(10).forEach(k => { const r = 9 - k, y = 48 + r * 24, w = 8 + r * 4.4, n = r < 2 ? 2 : r < 5 ? 3 : 4; range(n).forEach(i => { const u = n === 1 ? 0 : (i / (n - 1)) * 2 - 1; S.add(petal(200 + u * w * .55, y + 10, u * 62, 17 + r * 1.5, 13 + r * 1.1, { a: .4, b: .45, bend: -u * 20 }), { say: i ? undefined : `Row ${k + 1} of 10`, hint: k ? 'Slightly smaller each time.' : 'Start with the widest row, at the bottom.', fill: r < 3 ? '#cbb7ee' : ['#7d56c8', '#a07ee0', '#e39ac9'][(i + k) % 3] }); }); });
  S.add(petal(200, 60, 0, 34, 15, { a: .5, b: .7 }), { say: 'Tip', fill: '#d8cdf0', hint: 'A small point on top.' }); S.stem([[200, 70], [203, 350], [199, 482]], 7);
  for (const s of [-1, 1]) { const [x, y] = S.at(s > 0 ? .74 : .84), e = [x + s * 66, y - 22]; range(7).forEach(i => S.add(petal(e[0], e[1], s * 20 + i * 51.4, 46, 15, { a: .8, b: .6 }), { say: i ? undefined : 'Star of seven leaflets', hint: 'Slim fingers all round one point.', fill: GREEN })); S.ln([e, [x, y]], { say: 'Its stalk' }); }
});
fl('delphinium', 'Delphinium', 'Delphinium elatum', SPIKE, 'A steeple of open flowers, each with a white bee in the middle.', S => {
  S.guide(200, 165, 62, 142); const P = []; [[1, 74, 20], [2, 104, 25], [2, 142, 30], [3, 180, 31], [2, 218, 34], [3, 256, 34]].forEach(([n, y, r], k) => range(n).forEach(i => P.push([200 + (i - (n - 1) / 2) * r * 1.42, y + (n === 3 && i === 1 ? 6 : 0), r]))); P.reverse();
  P.forEach(([x, y, r], i) => { S.add(flo(x, y, r * .32, 4, { d: .5, rot: i * 20 }), { say: `Flower ${i + 1} of ${P.length}: the bee`, hint: 'A tiny four-part blob.', fill: '#ffffff' }); S.add(flo(x, y, r, 5, { d: .36, p: .5, rot: i * 31 }), { say: 'Five petals round it, in one line', hint: 'Wide, soft bumps.', fill: ['#3f5fd0', '#5f7fe6', '#6d6be0'][i % 3] }); });
  [[190, 48, -20], [210, 40, 16], [200, 22, 0]].forEach(([x, y, a], i) => S.add(ell(x, y, 8 - i, 10 - i, a), { say: i ? undefined : 'Buds at the tip', hint: 'Three little beads.', fill: '#9fb0e8' })); S.stem([[200, 28], [203, 340], [198, 482]], 7, { grow: 1.8 }); S.leaf(.8, 1, 96, 78, { a: .6, b: .5, ser: 3, sd: .6, d: 62 }); S.leaf(.88, -1, 96, 78, { a: .6, b: .5, ser: 3, sd: .6, d: 62 });
});
fl('snapdragon', 'Snapdragon', 'Antirrhinum majus', SPIKE, 'Each flower has two lips. Squeeze it and it talks.', S => {
  S.guideLine([[204, 26], [199, 250], [202, 480]]); const fl2 = (x, y, r, s, i) => { S.add(flo(x + s * r * .15, y + r * .5, r * .72, 3, { d: .35, p: .5, rot: 180, k: .75 }), { say: `Flower ${i} of 8: lower lip`, hint: 'Three round bumps.', fill: '#ffd35c' }); S.add(petal(x + s * r * .1, y + r * .35, s * 26, r * 1.15, r * 1.25, { a: .5, b: .38, notch: .16 }), { say: 'Upper lip', hint: 'A wide heart standing up behind it.', fill: i % 2 ? '#ff7d6e' : '#f9655c' }); S.add(petal(x + s * r * .1, y + r * .45, -s * 118, r * .9, r * .62, { a: .6, b: .35 }), { fill: '#f7988a', say: 'Tube back to the stem' }); };
  [[232, 322, 38, 1], [168, 296, 37, -1], [230, 252, 35, 1], [170, 226, 33, -1], [226, 184, 30, 1], [175, 162, 27, -1], [221, 126, 24, 1], [182, 108, 21, -1]].forEach((q, i) => fl2(...q, i + 1)); [[210, 84, 18], [192, 70, -16], [207, 52, 12], [199, 36, 0]].forEach(([x, y, a], i) => S.add(petal(x, y + 8, a, 24 - i * 2, 15 - i, { a: .4, b: .5 }), { say: `Bud ${i + 1} of 4`, hint: 'Closed buds up to the tip.', fill: i < 2 ? '#f9a89c' : '#c7d78f' }));
  S.stem([[202, 40], [199, 250], [203, 482]], 7, { grow: 1.6 }); [[.84, -1], [.87, 1], [.94, -1]].forEach(([t, s]) => S.leaf(t, s, 78, 18, { d: 52, vein: false, say: 'Slim leaf' }));
});
fl('hollyhock', 'Hollyhock', 'Alcea rosea', SPIKE, 'Dinner-plate flowers stacked up a stem taller than you.', S => {
  S.guideLine([[204, 26], [199, 250], [202, 480]]); [[214, 308, 58], [180, 218, 50], [220, 144, 41]].forEach(([x, y, r], i) => { S.disc(x, y, r * .14, { say: `Flower ${i + 1} of 3: centre`, fill: '#ffe27a' }); S.ring(x, y, { n: 5, off: i * 25, r0: 0, L: r, W: r * 1.16, a: .6, b: .33, ruf: .02, rf: 5, fill: S.gr(x, y, r, '#5b0f38', '#c8387c', '#f28ab8'), crease: { from: .25, to: .75, sp: [-.2, .2] }, name: `Flower ${i + 1}, petal`, hint: 'Wide, wavy and overlapping.' }); });
  [[184, 122, 17], [212, 92, 15], [192, 70, 13], [206, 50, 10], [199, 32, 8]].forEach(([x, y, r], i) => { S.add(ell(x, y, r, r * 1.05), { say: `Bud ${i + 1} of 5`, hint: 'Round buds, smaller as you climb.', fill: '#a9c98b' }); if (i < 4) S.ln(petal(x, y + r * .6, 0, r * 1.5, r * .8, { a: .5, b: .6 }), { on: S.items[S.items.length - 1], w: .75 }); });
  S.stem([[201, 34], [199, 250], [203, 482]], 9, { grow: 1.6 }); for (const s of [-1, 1]) { const [x, y] = S.at(s < 0 ? .72 : .9), q = flo(x + s * 44, y - 8, 50, 5, { d: .3, p: .6, rot: s * 90 + 180 }); const it = S.add(q, { say: 'Round, lobed leaf', hint: 'Like a maple leaf with soft corners.', fill: GREEN }); range(5).forEach(i => S.ln([[x + s * 12, y - 8], polar(x + s * 44, y - 8, s * 90 + (i - 2) * 50, 38)], { on: it, w: .75, say: i ? undefined : 'Veins in the leaf' })); }
});
fl('red-hot-poker', 'Red hot poker', 'Kniphofia uvaria', SPIKE, 'A torch of drooping tubes that fades from red to yellow.', S => {
  S.guide(200, 140, 46, 108); const cs = ['#ffd44a', '#ffc13a', '#ffa52e', '#ff8a28', '#fb6e24', '#f25522', '#e64122', '#d83224']; range(8).forEach(k => { const y = 226 - k * 24, w = 34 - Math.max(0, k - 2) * 4.2, n = k > 5 ? 3 : 5, L = 56 - k * 3; range(n).forEach(j => { const i = [2, 1, 3, 0, 4][n === 5 ? j : j + 0], u = n === 5 ? (i - 2) / 2 : [0, -1, 1][j]; S.add(petal(200 + u * w * .6, y - 18, 180 - u * 30, L, 14, { a: .25, b: .38, bend: u * 14 }), { z: k * 10 - Math.abs(u), say: j ? undefined : `Row ${k + 1} of 8`, hint: k ? 'The next row hangs over the one below.' : 'A fringe of hanging fingers, starting at the bottom.', fill: cs[k] }); }); });
  S.add(petal(200, 56, 0, 30, 28, { a: .4, b: .55 }), { say: 'Pointed tip', z: 60, fill: '#c62a20', hint: 'Cap it off.' }); S.stem([[200, 190], [204, 350], [199, 482]], 9); S.blade(194, 484, -20, 230, 15, -26, { vein: false }); S.blade(204, 484, 22, 220, 15, 30, { vein: false }); S.blade(208, 484, 44, 170, 14, 34, { vein: false }); S.blade(190, 484, -44, 170, 14, -34, { vein: false });
});
fl('salvia', 'Salvia', 'Salvia nemorosa', SPIKE, 'Little open beaks in pairs, climbing in steps.', S => {
  S.guideLine([[203, 28], [199, 250], [202, 480]]); range(7).forEach(k => { const y = 292 - k * 36, s = 1.15 - k * .1; [-1, 1].forEach(d => { S.add(petal(200 + d * 4, y, d * 48, 48 * s, 21 * s, { a: .4, b: .5, bend: d * 48 }), { say: d < 0 ? `Step ${k + 1} of 7: upper beaks` : undefined, hint: 'A hooked hood on each side.', fill: '#4a43c0' }); }); [-1, 1].forEach(d => S.add(petal(200 + d * 8, y + 2, d * 96, 38 * s, 20 * s, { a: .6, b: .34, bend: d * 44, notch: .1 }), { say: d < 0 ? 'Lower lips' : undefined, hint: 'A drooping tongue under each hood.', fill: '#8780f0' })); S.add(petal(200, y + 13 * s, 0, 26 * s, 20 * s, { a: .5, b: .7 }), { z: 300, say: 'Small green cup', fill: '#7a5a9a', hint: 'Where the pair meets the stem.' }); });
  S.add(petal(200, 62, 0, 38, 17, { a: .45, b: .7 }), { say: 'Tip bud', fill: '#5a52cc', hint: 'One pointed bud on top.' }); S.stem([[200, 50], [199, 250], [203, 482]], 6); S.leaf(.78, -1, 96, 36, { d: 58, sv: 3, a: .5 }); S.leaf(.78, 1, 96, 36, { d: 58, sv: 3, a: .5 });
});
fl('wisteria', 'Wisteria', 'Wisteria sinensis', SPIKE, 'A bunch that hangs like grapes and thins out to a point.', S => {
  S.guide(205, 270, 72, 170); const rows = [[4, 130, 58], [5, 162, 66], [4, 194, 60], [5, 226, 62], [4, 258, 52], [3, 290, 42], [3, 322, 34], [2, 354, 20], [2, 384, 13], [1, 412, 0]];
  rows.slice().reverse().forEach(([n, y, w], k) => range(n).forEach(i => { const u = n === 1 ? 0 : i / (n - 1) * 2 - 1, r = 13 + Math.min(k, 7) * 1.4, x = 205 + u * w; S.add(flo(x, y, r, 2, { d: .42, p: .5, rot: 90 + u * 20 }), { say: i ? undefined : `Row ${k + 1} of 10, from the tip`, hint: k ? 'A little wider, overlapping the row below.' : 'One tiny butterfly shape at the bottom.', fill: k < 3 ? '#8a63cf' : ['#a987e6', '#c4a9f2', '#9a74dc'][(i + k) % 3], z: 200 + k * 10 + i }); S.ln(spline([[x - r * .3, y - r * .1], [x, y + r * .4], [x + r * .3, y - r * .1]], 6), { on: S.items[S.items.length - 1], w: .75 }); }));
  S.stem([[205, 120], [208, 92], [196, 62]], 5, { name: 'hanging stalk', z: -10 }); S.pinnate(0, 1, 150, { p: [214, 74, 90], d: 20, bend: 45, n: 4, l: 50, w: 20 }); S.pinnate(0, -1, 140, { p: [184, 74, -90], d: 20, bend: 45, n: 4, l: 48, w: 20 }); branch(S, [[370, 34], [260, 66], [150, 60], [40, 84]], 10, { grow: 1.2 });
});
fl('hydrangea', 'Hydrangea', 'Hydrangea macrophylla', SPIKE, 'A cloud of four-petalled flowers. Draw the front ones whole.', S => {
  S.guide(200, 150, 128, 106); const P = [[200, 150], [150, 122], [246, 118], [252, 182], [152, 190], [200, 78], [104, 160], [298, 152], [202, 220], [118, 92], [286, 86], [110, 218], [292, 214], [158, 62], [244, 60]];
  P.forEach(([x, y], i) => { S.add(ell(x, y, 4.5), { say: `Flower ${i + 1} of 15: centre`, hint: 'A dot-sized circle.', fill: '#fff2b8' }); S.add(flo(x, y, i < 5 ? 38 : 34, 4, { d: .42, p: .55, rot: i * 29 }), { say: 'Four petals in one line', hint: i ? 'Stop when you bump into another flower.' : 'Four round corners, like a clover.', fill: ['#7fa6ee', '#a9b6f5', '#8fc0f5', '#b9a5ee'][i % 4] }); });
  S.stem([[200, 235], [204, 350], [198, 480]], 9); S.leaf(.4, -1, 128, 86, { a: .45, b: .75, sv: 4, ser: 9, sd: .08, d: 66 }); S.leaf(.46, 1, 126, 84, { a: .45, b: .75, sv: 4, ser: 9, sd: .08, d: 66 });
});
fl('lilac', 'Lilac', 'Syringa vulgaris', SPIKE, 'A leaning cone of tiny crosses, with heart-shaped leaves.', S => {
  S.guide(200, 160, 78, 128); const rows = [[1, 48, 0], [2, 72, 20], [3, 102, 38], [4, 134, 56], [4, 168, 66], [5, 202, 74], [4, 236, 58], [3, 264, 34]], P = []; rows.forEach(([n, y, w]) => range(n).forEach(i => P.push([200 + (n === 1 ? 0 : i / (n - 1) * 2 - 1) * w + (S.r() - .5) * 8, y + (S.r() - .5) * 8])));
  P.forEach(([x, y], i) => S.add(flo(x, y, 21, 4, { d: .52, p: .7, rot: i * 37 }), { say: `Little cross ${i + 1} of ${P.length}`, hint: i ? 'Keep them close, each turned a different way.' : 'Four petals in one line.', fill: ['#b98be0', '#cfa8ee', '#a474d2', '#dcc0f4'][i % 4] })); S.dots(P, { say: 'A dot in each one', w: 3.4 });
  S.leafAt(168, 292, 232, 128, 88, { a: .3, b: .9, sv: 3 }); S.leafAt(234, 292, 128, 128, 88, { a: .3, b: .9, sv: 3 }); S.stem([[200, 270], [206, 370], [194, 480]], 8, { fill: '#9a7560', name: 'woody stem' });
});
fl('queen-annes-lace', "Queen Anne's lace", 'Daucus carota', SPIKE, 'An umbrella frame first, then a lacy top.', S => {
  S.guide(200, 145, 128, 52); const T = [[0, 122], [-46, 126], [46, 126], [-86, 142], [86, 142], [-120, 168], [120, 168], [-24, 158], [24, 158], [-66, 170], [66, 170]]; T.forEach(([dx, y], i) => S.add(scallop(200 + dx, y, i > 6 ? 20 : 22, 9, 6, { k: .72, rot: i * 15 }), { say: `Lace tuft ${i + 1} of 11`, hint: 'A flat little cloud.', fill: i % 2 ? '#f4f6ff' : '#e6ecfa', z: i > 6 ? 100 - i : undefined })); S.dots(T.flatMap(([dx, y]) => [[-9, -3], [0, 3], [9, -2], [-2, -8]].map(([a, b]) => [200 + dx + a, y + b])), { say: 'Dots in the lace', hint: 'Four in each tuft.' });
  T.slice(0, 7).forEach(([dx, y], i) => S.ln(spline([[200 + dx, y + 8], [200 + dx * .62, 206], [200, 262]]), { say: `Umbrella rib ${i + 1} of 7`, hint: 'All the ribs meet at one point.' }));
  range(6).forEach(i => S.ln(axisLine(200, 262, 110 + i * 28, 30, 0, 1, 20), { say: i ? undefined : 'Threads under the ribs', hint: 'A tiny skirt of hairs.' })); S.stem([[200, 262], [205, 370], [197, 482]], 5); S.fern(.42, 1, 92, { n: 6 }); S.fern(.62, -1, 98, { n: 6 });
});
fl('yarrow', 'Yarrow', 'Achillea millefolium', SPIKE, 'A flat table of buttons on branching stalks.', S => {
  S.guide(200, 130, 126, 42); const T = [[-28, 150], [28, 150], [0, 124], [-74, 146], [74, 146], [-48, 118], [48, 118], [-110, 134], [110, 134], [-88, 112], [88, 112], [-22, 98], [24, 98]];
  T.forEach(([dx, y], i) => { S.add(ell(200 + dx, y, 7, 5), { say: `Button ${i + 1} of 13: centre`, hint: 'A small oval.', fill: '#fff0a8' }); S.add(flo(200 + dx, y, 25, 5, { d: .25, p: .5, rot: i * 20, k: .74 }), { say: 'Petals round it, in one line', hint: 'Five shallow bumps.', fill: ['#f7c948', '#ffd968', '#efb52d'][i % 3] }); });
  T.slice(0, 11).forEach(([dx, y], i) => S.ln(spline([[200 + dx, y], [200 + dx * .7, 208], [200 + dx * .16, 250], [200, 280]]), { say: i ? undefined : 'Branching stalks', hint: 'They spread from one point like a candelabra.' })); S.stem([[200, 262], [205, 370], [197, 482]], 6); S.fern(.3, -1, 90, { n: 8, q: .22 }); S.fern(.5, 1, 100, { n: 8, q: .22 }); S.fern(.74, -1, 98, { n: 8, q: .22 });
});
fl('clover', 'Clover', 'Trifolium pratense', SPIKE, 'A pompom of tiny flames above three-part leaves.', S => {
  S.guide(200, 140, 82, 78); const g = S.gr(200, 165, 105, '#ffe3ee', '#e36fa3', '#c84a88'); [[0, 0, 5], [1, 14, 7], [2, 26, 9], [3, 38, 11]].forEach(([k, r0, n]) => range(n).forEach(i => { const a = (i / (n - 1) - .5) * (150 + k * 26); S.add(petal(...polar(200, 158, a, r0), a, 40, 17, { a: .4, b: .6 }), { say: `Layer ${k + 1}, floret ${i + 1} of ${n}`, hint: k ? 'Fan them out behind the layer in front.' : 'A small flame. Start at the front.', fill: g }); }));
  S.add([...ell(200, 172, 40, 26, 0, 90, 180)], { z: 120, say: 'x', fill: '#e79abf' }).bg = true; S.steps.pop(); S.items.pop();
  for (const s of [-1, 1]) S.add(petal(200, 178, s * 72, 66, 34, { a: .4, b: .7, bend: -s * 20 }), { z: 60, say: 'Leaf cupping the flower', hint: 'A pointed leaf right under the bloom.', fill: GREEN }); S.stem([[200, 176], [206, 330], [197, 480]], 6);
  for (const s of [-1, 1]) { const [x, y] = S.at(s > 0 ? .5 : .68), e = [x + s * 50, y - 26]; [0, 100, -100].forEach((d, i) => { const it = S.add(petal(e[0], e[1], s * 40 + d, 56, 44, { a: .6, b: .4 }), { say: `Clover leaf, part ${i + 1} of 3`, hint: 'A rounded oval.', fill: GREEN }); S.ln(axisLine(e[0], e[1], s * 40 + d - 34, 40, .3, 1, 68).map(p => p), { on: it, w: .75, say: 'Pale mark on it', hint: 'A soft V or curve.' }); }); S.ln(spline([e, [x + s * 26, y - 6], [x, y]]), { say: 'Leaf stalk' }); }
});
fl('lantana', 'Lantana', 'Lantana camara', SPIKE, 'Two colours in one head: yellow in the middle, pink outside.', S => {
  S.guide(200, 145, 100, 92); const P = [[200, 145]]; range(6).forEach(i => P.push(polar(200, 145, i * 60 + 30, 36))); range(11).forEach(i => P.push(polar(200, 145, i * 32.7, 71)));
  P.forEach(([x, y], i) => { S.add(ell(x, y, 3.6), { say: i === 0 ? 'Middle floret: centre' : `Floret ${i + 1} of ${P.length}: centre`, hint: 'A pin-sized circle.', fill: '#e8590c' }); S.add(flo(x, y, i > 6 ? 25 : 23, 4, { d: .28, p: .5, rot: i * 33 }), { say: 'Four soft petals, one line', hint: 'Keep them small and crowded.', fill: i > 6 ? (i % 2 ? '#f0629a' : '#f887b0') : i ? '#ff9d3a' : '#ffd23f' }); });
  S.stem([[200, 215], [194, 340], [203, 478]], 7); S.leaf(.38, -1, 108, 62, { a: .45, b: .8, sv: 4, ser: 9, sd: .1, d: 62 }); S.leaf(.38, 1, 108, 62, { a: .45, b: .8, sv: 4, ser: 9, sd: .1, d: 62 });
});
fl('bougainvillea', 'Bougainvillea', 'Bougainvillea spectabilis', SPIKE, 'The colour comes from papery leaves. The flower is the tiny tube inside.', S => {
  const b = (x, y, r, rot, n) => { S.add(flo(x, y, 9, 5, { d: .5, rot }), { say: `Group ${n} of 4: tiny flower`, hint: 'A small star in the middle.', fill: '#fff6cf' }); S.ring(x, y, { n: 3, off: rot, r0: 0, L: r, W: r * .92, a: .5, b: .62, sv: 1, fill: S.gr(x, y, r, '#f7a3d2', '#d6247f'), crease: { sp: [0, -.2, .2], from: .2, to: .8, say: 'Papery veins' }, name: `Group ${n}, bract`, hint: 'Leaf-shaped, with a crisp point.' }); };
  b(160, 130, 70, 10, 1); b(268, 178, 66, 50, 2); b(150, 262, 62, 80, 3); b(262, 300, 58, 20, 4); S.leafAt(210, 90, 40, 80, 48, { a: .4 }); S.leafAt(202, 352, 238, 92, 46, { a: .4 }); S.leafAt(194, 400, 112, 88, 48, { a: .4 }); branch(S, [[210, 60], [216, 200], [204, 330], [180, 480]], 7);
});

/* ---------- Exotics ---------- */
fl('moth-orchid', 'Moth orchid', 'Phalaenopsis amabilis', EXOTIC, 'Two wide wings, three slimmer petals, and a small lip in front.', S => {
  const o = (x, y, r, w) => { S.add(ell(x, y - r * .06, r * .1, r * .13), { say: `${w}: nose`, hint: 'A tiny oval.', fill: '#fff3c2' }); S.add(petal(x, y, 180, r * .52, r * .34, { a: .5, b: .8 }), { say: `${w}: lip`, hint: 'A small pointed tongue.', fill: '#c92f7c' }); for (const s of [-1, 1]) S.add(petal(x, y + r * .04, s * 118, r * .34, r * .26, { a: .6, b: .4, bend: -s * 70 }), { say: s < 0 ? 'Side curls on the lip' : undefined, hint: 'One each side, curving up.', fill: '#e25a9a' }); const g = S.gr(x, y, r, '#e79cc6', '#fff5fa', '#ffffff'); for (const s of [-1, 1]) S.add(petal(x - s * r * .04, y, s * 82, r, r * 1.02, { a: .55, b: .33 }), { say: `${w}: ${s < 0 ? 'left' : 'right'} wing`, hint: 'Very wide and round.', fill: g }); [[0, 'top petal'], [146, 'lower right petal'], [214, 'lower left petal']].forEach(([a, n]) => S.add(petal(x, y, a, r * .98, r * .56, { a: .6, b: .5 }), { say: `${w}: ${n}`, hint: 'Slimmer, peeking from behind.', fill: '#f8dcea' })); };
  o(140, 150, 84, 'Big flower'); o(272, 206, 66, 'Middle flower'); S.add(ell(330, 118, 15, 18, 30), { say: 'Fat bud', fill: '#e9c9d9', hint: 'A rounded egg.' }); S.add(ell(356, 88, 10, 13, 30), { say: 'Smaller bud', fill: '#d9d3b0' });
  S.stem([[362, 74], [330, 100], [230, 110], [170, 210], [176, 430]], 5, { name: 'arching stem' }); S.leafAt(178, 440, -72, 140, 48, { a: .4, b: .45, bend: -30 }); S.leafAt(178, 440, 72, 140, 48, { a: .4, b: .45, bend: 30 });
});
fl('bird-of-paradise', 'Bird of paradise', 'Strelitzia reginae', EXOTIC, 'A beak pointing sideways with a crest of orange flames.', S => {
  S.guideLine([[352, 218], [230, 226], [190, 262], [202, 480]], 'Press softly. This is the line of the beak and neck.');
  S.add(petal(176, 262, 74, 196, 44, { a: .4, b: 1.1, bend: 12 }), { say: 'Long beak', hint: 'A slim boat with a sharp end.', fill: S.gr(180, 250, 200, '#5f9c6b', '#8fb07a', '#c94f5a') }); S.ln(axisLine(180, 256, 74, 176, .06, 1, 12), { on: S.items[1], w: .8, say: 'Line along the beak' });
  S.add(petal(222, 238, 58, 128, 24, { a: .3, b: 1.3 }), { say: 'Blue arrow', hint: 'A thin spear above the beak.', fill: '#3a4fc9' }); S.add(petal(214, 238, 34, 106, 17, { a: .3, b: 1.2 }), { say: 'Second blue arrow', fill: '#4d64dd' });
  [[8, 186], [-16, 180], [42, 178], [-40, 160], [24, 196]].forEach(([a, L], i) => S.add(petal(206, 244, a, L, 40, { a: .55, b: .9 }), { say: `Orange flame ${i + 1} of 5`, hint: 'Long and sharp, fanned like a crest.', fill: S.gr(206, 244, 200, '#f0650f', '#ffb52b') }));
  S.stem([[178, 262], [180, 300], [200, 390], [202, 484]], 13, { name: 'neck' }); S.leaf(.72, -1, 170, 62, { d: 30, bend: 14, sv: 5, a: .5 }); S.leaf(.82, 1, 160, 60, { d: 34, bend: 14, sv: 5, a: .5 });
});
fl('anthurium', 'Anthurium', 'Anthurium andraeanum', EXOTIC, 'A glossy heart with a bumpy candle in the middle.', S => {
  S.guide(200, 170, 108); const c = S.add(petal(196, 158, 28, 112, 23, { a: .15, b: .32 }), { say: 'Candle', hint: 'A rounded stick, tilted to the right.', fill: S.gr(196, 158, 112, '#fff0b0', '#f5b63a') }); S.dots(range(18).map(i => axisAt(196, 158, 28, 112, 0, .1 + i * .045, (i % 3 - 1) * 5)), { say: 'Bumps on the candle', w: 1.8 });
  const h = S.add(loop([[196, 132], [160, 74], [98, 84], [84, 152], [124, 226], [200, 290], [272, 226], [306, 150], [288, 84], [232, 78]]), { say: 'Big heart', hint: 'Start at the dip on top. Go round to the point and back up.', fill: S.gr(180, 130, 190, '#ff5a55', '#d6162f') });
  [[[190, 146], [150, 120], [118, 128]], [[192, 160], [150, 176], [124, 192]], [[212, 146], [250, 122], [278, 128]], [[210, 162], [246, 178], [262, 200]], [[200, 170], [204, 220], [201, 272]]].forEach((P, i) => S.ln(spline(P), { on: h, w: .8, say: i ? undefined : 'Veins in the heart', hint: 'They spread from the base of the candle.' })); S.ln(spline([[108, 104], [98, 130], [104, 160]]), { on: h, w: .8, say: 'Shine mark', hint: 'A small curve near the edge.' });
  S.stem([[200, 280], [206, 380], [198, 482]], 7); S.leaf(.72, 1, 135, 92, { a: .28, b: .95, d: 52, sv: 3 });
});
fl('protea', 'Protea', 'Protea cynaroides', EXOTIC, 'An artichoke in bloom: a soft dome in a crown of pointed bracts.', S => {
  S.guide(200, 160, 116, 108); const d = S.add([...ell(200, 158, 48, 66, 0, -110, 220)], { say: 'Tall dome', hint: 'Like an egg standing up.', fill: S.gr(200, 130, 90, '#fff2ea', '#f0a9a9') }); range(9).forEach(i => S.ln(spline([[200 + (i - 4) * 9, 196], [200 + (i - 4) * 10.5, 140], [200 + (i - 4) * 3, 94]]), { on: d, w: .75, say: i ? undefined : 'Fine lines on the dome', hint: 'They all curve up to the top.' }));
  const g = S.gr(200, 230, 200, '#fbe0d0', '#f07a90', '#cf3f66'), o = { a: .45, b: .8 }; const row = (L, W, y, As, n, z) => As.forEach(([a, b = 0], i) => S.add(petal(200 + a * .28, y, a, L, W, { ...o, bend: b }), { say: `${n} ${i + 1} of ${As.length}`, hint: 'A pointed scale, like a spearhead.', fill: g, z: z && z - i }));
  row(66, 38, 252, [[0], [-24], [24], [-50, 14], [50, -14]], 'Front bract', 95); row(108, 38, 250, [[-14], [14], [-40, 10], [40, -10], [-66, 18], [66, -18]], 'Middle bract', 80); row(150, 36, 248, [[-52, 14], [52, -14], [-78, 24], [78, -24], [-32, 6], [32, -6]], 'Outer bract');
  S.stem([[200, 248], [206, 360], [198, 482]], 11, { fill: '#a5846a' }); [[.4, -1], [.44, 1], [.68, -1], [.72, 1]].forEach(([t, s]) => S.leaf(t, s, 92, 40, { a: .8, b: .45, d: 58 }));
});
fl('bleeding-heart', 'Bleeding heart', 'Lamprocapnos spectabilis', EXOTIC, 'A washing line of hearts, each with a drip at the bottom.', S => {
  const st = [[60, 150], [120, 84], [220, 66], [300, 130], [316, 300], [290, 480]]; S.guideLine(st); const c = spline(st, 24); S.st = c;
  [[.49, 30], [.4, 29], [.31, 27], [.22, 24], [.13, 20], [.04, 15]].forEach(([t, r], i) => { const p = c[Math.round(t * (c.length - 1))], x = p[0], y = p[1] + 24; S.add(petal(x, y + r * 1.5, 180, r * .85, r * .5, { a: .4, b: .6 }), { say: `Heart ${i + 1} of 6: the drip`, hint: 'A small drop at the bottom.', fill: '#ffffff' }); S.add(loop([[x, y + r * .16], [x - r * .5, y - r * .08], [x - r, y + r * .42], [x - r * .72, y + r * 1.14], [x - r * .5, y + r * 1.8], [x, y + r * 1.62], [x + r * .5, y + r * 1.8], [x + r * .72, y + r * 1.14], [x + r, y + r * .42], [x + r * .5, y - r * .08]]), { say: 'The heart', hint: 'Let the bottom corners flick outwards.', fill: S.gr(x, y, r * 2, '#ff86ad', '#dd2f6b') }); S.ln([[x, y + r * .16], [x, y + r * 1.6]], { on: S.items[S.items.length - 1], w: .8 }); S.ln([p, [x, y + r * .2]], { z: -900 }); });
  S.stem(st, 5, { name: 'arching stem' }); S.fern(.62, 1, 1, { n: 0 }); S.steps.pop(); S.items.pop(); for (const [t, s] of [[.72, -1], [.86, -1]]) [40, 78, 116].forEach((d, i) => S.leafAt(...S.at(t).slice(0, 2), s * d, 92 - i * 6, 42, { a: .8, b: .5, ser: 3, sd: .45, say: i ? 'Next leaf part' : 'Divided leaf, first part', hint: 'Notched fingers from one point.' }));
});
fl('fuchsia', 'Fuchsia', 'Fuchsia magellanica', EXOTIC, 'A ballerina: arms out, full skirt, long legs.', S => {
  S.guide(200, 210, 110, 120); range(7).forEach(i => S.ln(axisLine(200, 270, 180 + (i - 3) * 6, i === 3 ? 124 : 88 + (i % 2) * 10, 0, 1, (3 - i) * 3), { say: i ? undefined : 'Long legs', hint: 'Seven thin lines hanging down; the middle one is longest.', z: 20 })); S.dots(range(7).map(i => axisAt(200, 270, 180 + (i - 3) * 6, i === 3 ? 126 : 90 + (i % 2) * 10, (3 - i) * 3, 1)), { say: 'Dots for the feet', w: 4 });
  const g = S.gr(200, 170, 145, '#7a2fa8', '#5b2496'); S.add(petal(200, 172, 180, 128, 86, { a: .5, b: .3, ruf: .014, rf: 4 }), { z: 100, say: 'Front of the skirt', hint: 'A rounded bell, open at the bottom.', fill: g }); S.add(petal(196, 172, 206, 122, 78, { a: .5, b: .33 }), { z: 90, say: 'Left side of the skirt', fill: '#6a2aa4' }); S.add(petal(204, 172, 154, 122, 78, { a: .5, b: .33 }), { z: 89, say: 'Right side of the skirt', fill: '#6a2aa4' });
  const p = S.gr(200, 160, 150, '#e0245e', '#ff6f91'); [[118, -62, 128], [242, 62, 128], [150, -76, 112], [210, 76, 112]].forEach(([a, b, L], i) => S.add(petal(200, 156, a, L, 38, { a: .5, b: .85, bend: b }), { z: i < 2 ? 130 - i : 125 - i, say: `Arm ${i + 1} of 4`, hint: 'A pointed petal that swings out and lifts.', fill: p }));
  S.add(petal(200, 172, 0, 78, 31, { a: .28, b: .3 }), { z: 160, say: 'Slim body', hint: 'A tube above the arms.', fill: '#e8396b' }); S.add(ell(200, 92, 11, 14), { z: 165, say: 'Green bead', fill: STEM, hint: 'A small oval on top.' }); S.stem([[200, 80], [206, 50], [236, 26], [300, 22]], 4, { name: 'hanging stalk', hint: 'Curves up and away.' }); S.leafAt(262, 26, 128, 104, 48, { sv: 3 }); S.leafAt(240, 28, -76, 104, 46, { sv: 3, z: -900 });
});
fl('poinsettia', 'Poinsettia', 'Euphorbia pulcherrima', EXOTIC, 'The red parts are leaves, so give them veins.', S => {
  S.guide(200, 200, 150); [[0, 0], [-15, -9], [14, -10], [-9, 14], [13, 12]].forEach(([x, y], i) => S.add(ell(200 + x, 200 + y, 8.5), { say: `Yellow bead ${i + 1} of 5`, hint: 'A cluster of little circles.', fill: i % 2 ? '#f5c52e' : '#c9d14a' }));
  const g = S.gr(200, 200, 155, '#b3122b', '#ee3b3f'), o = { a: .75, b: .8, fill: g, crease: { from: .08, to: .9, say: 'Vein down each leaf', hint: 'One line from the centre to the tip.' } }; S.ring(200, 200, { n: 5, off: 10, r0: 10, L: 92, W: 50, ...o, name: 'Small red leaf', hint: 'Pointed at both ends.' }); S.ring(200, 200, { n: 7, off: 34, r0: 12, L: 142, W: 66, ...o, name: 'Big red leaf', hint: 'Longer, filling the gaps behind.' }); S.ring(200, 200, { n: 6, off: 8, r0: 40, L: 138, W: 66, a: .7, b: .8, fill: GREEN, name: 'Green leaf', hint: 'Only the tips show.' });
});
fl('sweet-pea', 'Sweet pea', 'Lathyrus odoratus', EXOTIC, 'A butterfly: a wide back sail with two wings folded in front.', S => {
  const f = (x, y, r, a, w, c) => { S.add(petal(x, y, 180 + a, r * .55, r * .42, { a: .5, b: .45 }), { say: `${w} flower: keel`, hint: 'A small pocket in the middle.', fill: '#fff3f7' }); for (const s of [-1, 1]) S.add(petal(x, y - r * .1, a + s * 142, r * .78, r * .58, { a: .6, b: .38, bend: -s * 30 }), { say: s < 0 ? 'Left wing' : 'Right wing', hint: 'Rounded, folded round the pocket.', fill: c[0] }); S.add(petal(x, y + r * .22, a, r * 1.18, r * 2.05, { a: .5, b: .34, notch: .13, ruf: .018, rf: 5 }), { say: 'Big back sail', hint: 'Very wide and wavy, with a dip on top.', fill: c[1] }); };
  S.guide(150, 130, 84, 72); f(150, 138, 72, -8, 'First', ['#f9a8cc', S.gr(150, 140, 95, '#e0559a', '#ffc2dc')]); f(262, 196, 62, 12, 'Second', ['#d9b8f5', S.gr(262, 196, 82, '#9a62d6', '#dcc3f8')]); f(164, 284, 54, -10, 'Third', ['#ffc0b0', S.gr(152, 282, 72, '#f0705a', '#ffc9ba')]);
  S.stem([[172, 120], [212, 190], [204, 330], [214, 482]], 5); S.leaf(.82, 1, 88, 36, { d: 52 }); S.leaf(.82, -1, 88, 36, { d: 60 }); const [x, y] = S.at(.62); S.ln([[x, y], [x + 40, y - 18], ...range(40).map(i => { const a = 200 + i * 20, q = 22 - i * .5; return [x + 78 + Math.sin(a * DEG) * q, y - 34 - Math.cos(a * DEG) * q]; })], { say: 'Curly tendril', hint: 'It would grab anything nearby.' });
});
fl('bee-balm', 'Bee balm', 'Monarda didyma', EXOTIC, 'A shaggy firework of curved tubes with split ends.', S => {
  S.guide(200, 150, 112); const c = S.add(scallop(200, 150, 17, 9, 6), { say: 'Bumpy centre', hint: 'A small cloud.', fill: '#7a1f33' }); S.dots([[196, 146], [204, 152], [198, 156], [205, 143]], { say: 'Dots in the centre' });
  S.ring(200, 150, { n: 9, r0: 13, L: 74, W: 17, a: .35, b: .45, bend: 40, jit: .1, fill: '#e8333f', name: 'Front tube', hint: 'A curved finger, thicker near the end.' }); S.ring(200, 150, { n: 11, off: 16, r0: 13, L: 100, W: 20, a: .35, b: .45, bend: 40, jit: .12, fill: S.gr(200, 150, 112, '#b3172c', '#ff5b50'), name: 'Back tube', hint: 'Longer, all bending the same way.' });
  range(11).forEach(i => { const a = i * 360 / 11 + 16, p = axisAt(...polar(200, 150, a, 13), a, 100, 40, 1); [-16, 10].forEach((d, j) => S.ln([p, polar(p[0], p[1], a + 40 + d, 15)], { say: i || j ? undefined : 'Whiskers on the tips', hint: 'Two short hairs at the end of each tube.', w: .8, z: -4000 })); });
  S.ring(200, 150, { angs: [[125, 1], [235, 1], [165, .95], [195, .95]], r0: 40, L: 88, W: 38, a: .5, b: .8, fill: '#a9b06a', name: 'Leafy collar', hint: 'Pointed leaves under the bloom.' }); S.stem([[200, 235], [206, 350], [197, 482]], 7); S.leaf(.5, -1, 98, 40, { a: .45, sv: 3, ser: 8, sd: .1 }); S.leaf(.5, 1, 98, 40, { a: .45, sv: 3, ser: 8, sd: .1 });
});

;return FLOWERS; });
