/* made by build.js; change the original file instead */
PACK("stick-house", () => {
const FLOWERS = [];
/* 100 stick figure comics for "Learn to draw flowers": each drawing has four panels, one under the other.
   Put this file in the folder of the app and run: node build.js
   Produced by Jack Orville Rose Jr. */
{
/* ---------- stick figure comics: helpers ---------- */
const cmR = d => d * Math.PI / 180;
/* a person's size: the head top stays inside the panel */
const CM_K = 1.3, CM_SEAT = 18 * CM_K;
/* the first stroke after a step starts it; later strokes join it */
const cmTake = Q => { const o = Q.pend ? { say: Q.pend[0], hint: Q.pend[1] } : {}; Q.pend = null; return o; };
const cmLine = (Q, P, w) => Q.S.ln(P, { ...cmTake(Q), w: w || 1.1 });
const cmDot = (Q, p) => Q.S.dots([p], cmTake(Q));
const cmCircle = (Q, x, y, r, ry) => cmLine(Q, ell(x, y, r, ry ?? r));
const cmBox = (Q, x0, y0, x1, y1) => cmLine(Q, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]);

/* angles from straight down: plus turns toward the way the person faces */
const CM_POSE = {
  stand: [12, -12, -3, 3, 0], wave: [150, -12, -3, 3, 0], point: [100, -12, -3, 3, 0], pointUp: [140, -12, -3, 3, 0],
  think: [35, -12, -3, 3, 0], run: [-40, 50, 35, -30, 3], jump: [155, -155, -24, 24, 0], fall: [-120, 130, 110, 80, -7],
  sit: [8, -8, 90, 80, 0], cheer: [170, -170, -6, 6, 0], hold: [80, -12, -3, 3, 0], kick: [-30, 30, 60, -4, 0],
  carry: [70, 60, -3, 3, 1], clap: [62, 62, -3, 3, 0], oops: [150, -150, -3, 3, -3], cold: [30, -30, -3, 3, 0],
  stir: [78, -12, -3, 3, 0], read: [70, 70, 90, 80, 0], swing: [150, 100, -3, 3, 0], ride: [60, 60, 70, 30, 4]
};

/* a stick person. (x, gy): the middle of the feet on the ground. d: 1 faces right, -1 faces left.
   p: [arm, arm, leg, leg, lean]. Returns functions that give the hand and foot positions, so props can meet them. */
const cmMan = (Q, x, gy, p, o = {}) => {
  const k = o.k ?? CM_K, d = o.d ?? 1, [a1, a2, l1, l2, lean = 0] = p;
  const hip = [x, gy - 18 * k], sh = [x + lean * k * d, gy - 33 * k], hc = [sh[0] + .4 * k * d, gy - 40 * k];
  /* a raised arm bends out at the elbow, so it goes round the head and not across it */
  const up = a => Math.abs(a) > 115, side = a => Math.sign(a) * d;
  const hand = a => up(a) ? [sh[0] + side(a) * 10.5 * k, sh[1] - 12.5 * k] : [sh[0] + Math.sin(cmR(a)) * d * 13 * k, sh[1] + Math.cos(cmR(a)) * 13 * k];
  const arm = a => up(a) ? [sh, [sh[0] + side(a) * 9 * k, sh[1] + .5 * k], hand(a)] : [sh, hand(a)];
  const foot = a => [hip[0] + Math.sin(cmR(a)) * d * 18 * k, hip[1] + Math.cos(cmR(a)) * 18 * k];
  cmLine(Q, [hip, sh], 1.7);
  cmLine(Q, arm(a1), 1.5);
  cmLine(Q, arm(a2), 1.5);
  cmLine(Q, [hip, foot(l1)], 1.5);
  cmLine(Q, [hip, foot(l2)], 1.5);
  cmCircle(Q, hc[0], hc[1], 6 * k, 6 * k);
  cmDot(Q, [hc[0] + d * 2.4 * k, hc[1] - k]);
  if (o.hat) {
    cmLine(Q, [[hc[0] - 8 * k, hc[1] - 5.5 * k], [hc[0] + 8 * k, hc[1] - 5.5 * k]], 2.4);
    cmLine(Q, [[hc[0] - 4.5 * k, hc[1] - 5.5 * k], [hc[0] - 4.5 * k, hc[1] - 12 * k], [hc[0] + 4.5 * k, hc[1] - 12 * k], [hc[0] + 4.5 * k, hc[1] - 5.5 * k]], 2.4);
  }
  return { hand, foot, sh, hip, hc };
};

/* props */
const cmSun = (Q, x, y, r) => { cmCircle(Q, x, y, r); for (let i = 0; i < 8; i++) { const a = cmR(i * 45); cmLine(Q, [[x + Math.cos(a) * (r + 3), y + Math.sin(a) * (r + 3)], [x + Math.cos(a) * (r + 9), y + Math.sin(a) * (r + 9)]]); } };
const cmCloud = (Q, x, y) => { cmCircle(Q, x - 7, y, 6, 4.5); cmCircle(Q, x, y - 3, 7, 6); cmCircle(Q, x + 7, y, 6, 4.5); };
const cmRain = (Q, x0, x1, y0, y1, n) => { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * ((i * 37) % n) / n, y = y0 + (y1 - y0) * ((i * 53) % n) / n; cmLine(Q, [[x, y], [x - 2, y + 6]]); } };
const cmBubble = (Q, x, y, rx, ry, tx, ty) => { cmCircle(Q, x, y, rx, ry); cmLine(Q, [[x - rx * .35, y + ry * .85], [tx, ty], [x + rx * .15, y + ry * .9]]); };
const cmBurst = (Q, x, y) => { for (let i = 0; i < 6; i++) { const a = cmR(i * 60 + 15); cmLine(Q, [[x + Math.cos(a) * 3, y + Math.sin(a) * 3], [x + Math.cos(a) * 9, y + Math.sin(a) * 9]]); } };
const cmFlake = (Q, x, y) => { cmLine(Q, [[x - 3, y], [x + 3, y]]); cmLine(Q, [[x, y - 3], [x, y + 3]]); };
const cmChair = (Q, x, seatY, gy) => { cmLine(Q, [[x - 9, seatY], [x + 9, seatY]]); cmLine(Q, [[x - 9, seatY], [x - 9, seatY - 16]]); cmLine(Q, [[x - 8, seatY], [x - 8, gy]]); cmLine(Q, [[x + 8, seatY], [x + 8, gy]]); };
const cmTable = (Q, x0, x1, y, gy) => { cmLine(Q, [[x0, y], [x1, y]]); cmLine(Q, [[x0 + 4, y], [x0 + 4, gy]]); cmLine(Q, [[x1 - 4, y], [x1 - 4, gy]]); };
const cmPlate = (Q, x, y) => cmCircle(Q, x, y, 8, 2.5);
const cmCup = (Q, x, base, s) => cmLine(Q, [[x - s, base - 2.2 * s], [x - .8 * s, base], [x + .8 * s, base], [x + s, base - 2.2 * s]]);
const cmCake = (Q, x, gy) => { cmLine(Q, [[x - 14, gy], [x - 14, gy - 10], [x + 14, gy - 10], [x + 14, gy]]); for (const dx of [-7, 0, 7]) { cmLine(Q, [[x + dx, gy - 10], [x + dx, gy - 16]]); cmDot(Q, [x + dx, gy - 18]); } };
const cmPot = (Q, x, gy) => { cmLine(Q, [[x - 14, gy - 14], [x + 14, gy - 14]]); cmLine(Q, [[x - 12, gy - 14], [x - 10, gy], [x + 10, gy], [x + 12, gy - 14]]); cmLine(Q, [[x - 4, gy - 18], [x - 2, gy - 23], [x - 5, gy - 28]]); cmLine(Q, [[x + 4, gy - 18], [x + 6, gy - 23], [x + 3, gy - 28]]); };
const cmDog = (Q, x, gy, d) => { cmCircle(Q, x, gy - 9, 10, 5); cmCircle(Q, x + 11 * d, gy - 15, 5); cmLine(Q, [[x - 6, gy - 5], [x - 6, gy]]); cmLine(Q, [[x + 5, gy - 5], [x + 5, gy]]); cmLine(Q, [[x - 10 * d, gy - 12], [x - 16 * d, gy - 19]]); cmLine(Q, [[x + 13 * d, gy - 19], [x + 15 * d, gy - 23]]); cmDot(Q, [x + 13 * d, gy - 16]); };
const cmCat = (Q, x, by, d) => { cmCircle(Q, x, by - 6, 8, 4.5); cmCircle(Q, x + 8 * d, by - 11, 4); cmLine(Q, [[x + 6 * d, by - 15], [x + 7 * d, by - 20], [x + 9 * d, by - 15]]); cmLine(Q, [[x - 7 * d, by - 7], [x - 13 * d, by - 14], [x - 11 * d, by - 19]]); cmLine(Q, [[x - 4, by - 2], [x - 4, by]]); cmLine(Q, [[x + 4, by - 2], [x + 4, by]]); cmDot(Q, [x + 9 * d, by - 12]); };
const cmBird = (Q, x, y, s) => cmLine(Q, [[x - 6 * s, y - 2 * s], [x - 3 * s, y - 4 * s], [x, y], [x + 3 * s, y - 4 * s], [x + 6 * s, y - 2 * s]]);
const cmTree = (Q, x, gy, h) => { cmLine(Q, [[x, gy], [x, gy - h * .4]]); cmCircle(Q, x, gy - h * .6, h * .24, h * .22); };
const cmMountain = (Q, x, gy, h) => { cmLine(Q, [[x - h, gy], [x, gy - h], [x + h, gy]]); cmLine(Q, [[x - h * .2, gy - h * .8], [x, gy - h], [x + h * .2, gy - h * .8]]); };
const cmFlag = (Q, x, y, s) => { cmLine(Q, [[x, y], [x, y - 12 * s]]); cmLine(Q, [[x, y - 12 * s], [x + 9 * s, y - 9 * s], [x, y - 6 * s]]); };
const cmBoat = (Q, x, gy) => { cmLine(Q, [[x - 30, gy - 10], [x + 30, gy - 10], [x + 22, gy], [x - 22, gy], [x - 30, gy - 10]]); cmLine(Q, [[x + 4, gy - 10], [x + 4, gy - 50]]); cmLine(Q, [[x + 4, gy - 48], [x + 4, gy - 14], [x + 22, gy - 14], [x + 4, gy - 48]]); };
const cmTent = (Q, x, gy) => { cmLine(Q, [[x - 30, gy], [x, gy - 44], [x + 30, gy], [x - 30, gy]]); cmLine(Q, [[x - 6, gy], [x, gy - 20], [x + 6, gy]]); };
const cmFire = (Q, x, gy) => { cmLine(Q, [[x - 10, gy - 2], [x + 10, gy - 5]]); cmLine(Q, [[x - 8, gy - 5], [x + 8, gy - 1]]); cmLine(Q, [[x - 4, gy - 8], [x, gy - 18], [x + 4, gy - 8]]); };
const cmCar = (Q, x, gy, w) => { cmLine(Q, [[x - w / 2, gy - 6], [x - w / 2, gy - 12], [x - w * .2, gy - 14], [x + w * .2, gy - 14], [x + w / 2, gy - 12], [x + w / 2, gy - 6]]); cmCircle(Q, x - w * .28, gy - 4, 4); cmCircle(Q, x + w * .28, gy - 4, 4); };
const cmBus = (Q, x, gy, w) => { cmBox(Q, x - w / 2, gy - 30, x + w / 2, gy - 4); for (let i = 0; i < 3; i++) { const x0 = x - w / 2 + 6 + i * (w - 12) / 3; cmBox(Q, x0, gy - 25, x0 + (w - 12) / 3 - 4, gy - 17); } cmCircle(Q, x - w * .3, gy - 3, 3); cmCircle(Q, x + w * .3, gy - 3, 3); };
const cmMap = (Q, x, y, w, h) => { cmBox(Q, x, y, x + w, y + h); cmLine(Q, [[x + 8, y + h - 8], [x + 18, y + h - 20], [x + 30, y + h - 12], [x + 40, y + 8]]); cmLine(Q, [[x + 36, y + 4], [x + 44, y + 12]]); cmLine(Q, [[x + 44, y + 4], [x + 36, y + 12]]); };
const cmBed = (Q, L, R, gy) => { cmLine(Q, [[L, gy - 12], [R, gy - 12]]); cmLine(Q, [[L, gy - 22], [L, gy]]); cmLine(Q, [[R, gy - 12], [R, gy]]); };
const cmLying = (Q, x, gy) => { cmCircle(Q, x + 6, gy - 17, 5); cmLine(Q, [[x + 12, gy - 14], [x + 44, gy - 14]]); cmLine(Q, [[x + 44, gy - 14], [x + 60, gy - 12]]); };
const cmZ = (Q, x, y) => cmLine(Q, [[x, y], [x + 5, y], [x, y + 5], [x + 5, y + 5]]);
/* new props */
const cmBalloon = (Q, x, y, r) => { cmCircle(Q, x, y, r, r * 1.2); cmLine(Q, [[x, y + r * 1.2], [x - 2, y + r * 1.2 + 10]]); };
const cmBike = (Q, x, gy) => { cmCircle(Q, x - 18, gy - 9, 9); cmCircle(Q, x + 18, gy - 9, 9); cmLine(Q, [[x - 18, gy - 9], [x, gy - 22], [x + 18, gy - 9]]); cmLine(Q, [[x, gy - 22], [x - 2, gy - 9]]); cmLine(Q, [[x - 5, gy - 27], [x + 1, gy - 27]]); cmLine(Q, [[x + 16, gy - 22], [x + 14, gy - 27]]); };
const cmLadder = (Q, x, y0, y1, w) => { cmLine(Q, [[x, y0], [x, y1]]); cmLine(Q, [[x + w, y0], [x + w, y1]]); for (let y = y0 + 8; y < y1; y += 8) cmLine(Q, [[x, y], [x + w, y]]); };
const cmGuitar = (Q, x, gy) => { cmCircle(Q, x, gy - 16, 8, 6); cmLine(Q, [[x + 6, gy - 20], [x + 22, gy - 40]]); cmLine(Q, [[x + 20, gy - 42], [x + 26, gy - 36]]); };
const cmGoal = (Q, x, gy, w, h) => { cmLine(Q, [[x, gy], [x, gy - h], [x + w, gy - h], [x + w, gy]]); for (let i = 1; i < 4; i++) { cmLine(Q, [[x + i * w / 4, gy - h], [x + i * w / 4, gy]]); } cmLine(Q, [[x, gy - h / 2], [x + w, gy - h / 2]]); };
const cmHeart = (Q, x, y, s) => { const P = []; for (let i = 0; i <= 24; i++) { const t = i / 24 * Math.PI * 2; P.push([x + 16 * Math.sin(t) ** 3 * s / 16, y - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s / 16]); } cmLine(Q, P); };
const cmBench = (Q, x, gy, w) => { cmLine(Q, [[x - w / 2, gy - 14], [x + w / 2, gy - 14]]); cmLine(Q, [[x - w / 2, gy - 22], [x + w / 2, gy - 22]]); cmLine(Q, [[x - w / 2 + 3, gy - 14], [x - w / 2 + 3, gy]]); cmLine(Q, [[x + w / 2 - 3, gy - 14], [x + w / 2 - 3, gy]]); };
const cmFlower = (Q, x, gy, h) => { cmLine(Q, [[x, gy], [x, gy - h]]); cmCircle(Q, x - 3, gy - h, 2.5); cmCircle(Q, x + 3, gy - h, 2.5); cmCircle(Q, x, gy - h - 3, 2.5); };
const cmGrass = (Q, x, gy) => cmLine(Q, [[x, gy], [x - 1.5, gy - 6], [x + 1, gy - 9]]);

/* the scenes. Each one draws a panel: B.L and B.R are the inside edges, B.cx the middle, B.gy the ground, B.top the top */
const CM_BEAT = {
  stand: { t: 'Stands tall', h: 'A circle head, one body line, two arms and two legs.', f(Q, B) { cmMan(Q, B.cx, B.gy, CM_POSE.stand); } },
  wave: { t: 'Waves hello', h: 'One arm high. The other person faces back the other way.', f(Q, B) { cmMan(Q, B.cx - 30, B.gy, CM_POSE.wave); cmMan(Q, B.cx + 30, B.gy, CM_POSE.stand, { d: -1 }); } },
  point: { t: 'Points', h: 'One arm straight out. Draw the thing it points at.', f(Q, B) { cmMan(Q, B.cx - 40, B.gy, CM_POSE.point); cmSun(Q, B.R - 22, B.top + 20, 7); } },
  think: { t: 'Thinks', h: 'Hand near the chin. Add a thought bubble of small circles.', f(Q, B) { cmMan(Q, B.cx - 10, B.gy, CM_POSE.think); cmCircle(Q, B.cx + 36, B.top + 14, 9, 6); cmCircle(Q, B.cx + 24, B.top + 28, 2); cmCircle(Q, B.cx + 19, B.top + 34, 1.5); } },
  talk: { t: 'Talks', h: 'A speech bubble with a tail that points to the other person.', f(Q, B) { cmBubble(Q, B.cx + 1, B.top + 13, 15, 8, B.cx - 22, B.top + 21); for (const u of [-6, 0, 6]) cmDot(Q, [B.cx + 1 + u, B.top + 13]); cmMan(Q, B.cx - 34, B.gy, CM_POSE.point); cmMan(Q, B.cx + 34, B.gy, CM_POSE.stand, { d: -1 }); } },
  cheer: { t: 'Cheers', h: 'Both arms up. Add a burst on each side.', f(Q, B) { cmMan(Q, B.cx, B.gy, CM_POSE.cheer); cmBurst(Q, B.cx - 40, B.top + 22); cmBurst(Q, B.cx + 40, B.top + 22); } },
  run: { t: 'Runs', h: 'Long legs apart. Three short lines show the speed.', f(Q, B) { cmMan(Q, B.cx + 6, B.gy, CM_POSE.run); for (let i = 0; i < 3; i++) cmLine(Q, [[B.cx - 16, B.gy - 30 + i * 7], [B.cx - 30 - i * 2, B.gy - 30 + i * 7]]); } },
  jump: { t: 'Jumps', h: 'Feet off the ground and arms up. Keep the ground line where it is.', f(Q, B) { cmMan(Q, B.cx, B.gy - 4, CM_POSE.jump); cmLine(Q, [[B.cx - 16, B.gy], [B.cx - 8, B.gy]]); cmLine(Q, [[B.cx + 8, B.gy], [B.cx + 16, B.gy]]); } },
  fall: { t: 'Falls over', h: 'Leaning back with arms and legs flying. Add stars.', f(Q, B) { cmMan(Q, B.cx, B.gy - 2, CM_POSE.fall); cmBurst(Q, B.cx + 40, B.top + 18); } },
  chair: { t: 'Sits on a chair', h: 'Draw the chair first, then the person with legs straight out.', f(Q, B) { cmChair(Q, B.cx - 6, B.gy - CM_SEAT, B.gy); cmMan(Q, B.cx - 6, B.gy, CM_POSE.sit); } },
  carry: { t: 'Carries a box', h: 'Arms out in front. Draw the box where the hands are.', f(Q, B) { const m = cmMan(Q, B.cx - 10, B.gy, CM_POSE.carry); const h = m.hand(70); cmBox(Q, h[0] - 2, h[1] - 6, h[0] + 10, h[1] + 6); } },
  hold: { t: 'Holds a ball', h: 'One arm out with a small circle in the hand.', f(Q, B) { const m = cmMan(Q, B.cx - 12, B.gy, CM_POSE.hold); const h = m.hand(80); cmCircle(Q, h[0] + 6, h[1], 4.5); } },
  kick: { t: 'Kicks the ball', h: 'One leg swings forward. The ball sits near the foot.', f(Q, B) { const m = cmMan(Q, B.cx - 30, B.gy, CM_POSE.kick); const f = m.foot(60); cmCircle(Q, f[0] + 12, B.gy - 5, 5); } },
  eats: { t: 'Eats dinner', h: 'Chair, then the table, then the plate and cup on top.', f(Q, B) { cmChair(Q, B.cx - 44, B.gy - CM_SEAT, B.gy); cmMan(Q, B.cx - 44, B.gy, CM_POSE.sit); cmTable(Q, B.cx - 12, B.cx + 40, B.gy - CM_SEAT, B.gy); cmPlate(Q, B.cx + 14, B.gy - CM_SEAT - 1); cmCup(Q, B.cx + 32, B.gy - CM_SEAT, 4); } },
  cook: { t: 'Cooks soup', h: 'A pot on the stove. The cook stirs with a long spoon.', f(Q, B) { cmPot(Q, B.cx - 14, B.gy); const m = cmMan(Q, B.cx + 44, B.gy, CM_POSE.stir, { d: -1 }); const h = m.hand(78); cmLine(Q, [h, [B.cx - 11, B.gy - 16]]); } },
  cake: { t: 'Birthday cake', h: 'A cake with three candles. The person claps.', f(Q, B) { cmCake(Q, B.cx - 14, B.gy); cmMan(Q, B.cx + 44, B.gy, CM_POSE.clap, { d: -1 }); } },
  spill: { t: 'Spills a cup', h: 'A tipped cup with drops falling. The other person throws up their arms.', f(Q, B) { cmCup(Q, B.cx + 18, B.gy, 6); for (const [dx, dy] of [[10, 14], [5, 11], [0, 8]]) cmLine(Q, [[B.cx + dx, B.gy - dy], [B.cx + dx, B.gy - dy + 5]]); cmMan(Q, B.cx - 40, B.gy, CM_POSE.oops); } },
  car: { t: 'Car ride', h: 'A simple car with two wheels. A person waves at it.', f(Q, B) { cmCar(Q, B.cx + 30, B.gy, 62); cmMan(Q, B.cx - 44, B.gy, CM_POSE.wave); } },
  bus: { t: 'Waits for the bus', h: 'A bus with three windows and a sign on a pole.', f(Q, B) { cmBus(Q, B.cx + 36, B.gy, 62); cmLine(Q, [[B.cx - 40, B.gy], [B.cx - 40, B.gy - 44]]); cmBox(Q, B.cx - 48, B.gy - 44, B.cx - 32, B.gy - 36); cmMan(Q, B.cx - 14, B.gy, CM_POSE.stand); } },
  mountain: { t: 'Climbs a mountain', h: 'A triangle mountain with a flag on top. The climber points up.', f(Q, B) { cmMountain(Q, B.cx + 30, B.gy, 46); cmFlag(Q, B.cx + 30, B.gy - 46, 1); cmMan(Q, B.cx - 30, B.gy, CM_POSE.pointUp); } },
  boat: { t: 'Rows a boat', h: 'Draw the boat, then the mast and sail, then the person standing in it.', f(Q, B) { cmBoat(Q, B.cx, B.gy); cmMan(Q, B.cx - 8, B.gy - 10, CM_POSE.stand); } },
  tent: { t: 'Camps', h: 'A tent with a door and a small campfire beside it.', f(Q, B) { cmTent(Q, B.cx - 28, B.gy); cmFire(Q, B.cx + 36, B.gy); cmMan(Q, B.cx + 70, B.gy, CM_POSE.point, { d: -1 }); } },
  map: { t: 'Reads a map', h: 'A square map with a wiggly path and an X. The reader points at it.', f(Q, B) { cmMap(Q, B.cx - 44, B.gy - 44, 58, 38); cmMan(Q, B.cx + 46, B.gy, CM_POSE.point, { d: -1 }); } },
  sleep: { t: 'Sleeps', h: 'A bed, then the sleeper lying on it, then small zzz marks.', f(Q, B) { cmBed(Q, B.L, B.R, B.gy); cmLying(Q, B.L + 4, B.gy); cmZ(Q, B.R - 30, B.top + 14); cmZ(Q, B.R - 20, B.top + 6); } },
  rain: { t: 'Caught in the rain', h: 'A cloud at the top, slanted rain lines on each side, and a person getting wet.', f(Q, B) { cmCloud(Q, B.cx, B.top + 10); cmRain(Q, B.L, B.L + 46, B.top + 18, B.gy - 8, 8); cmRain(Q, B.R - 46, B.R, B.top + 18, B.gy - 8, 8); cmMan(Q, B.cx, B.gy, CM_POSE.stand); } },
  umbrella: { t: 'Under an umbrella', h: 'A half circle for the canopy, one handle line, and rain on each side.', f(Q, B) { cmLine(Q, ell(B.cx, B.gy - 61, 18, 5, 0, -90, 180)); cmLine(Q, [[B.cx, B.gy - 61], [B.cx + 2, B.gy - 28]]); cmRain(Q, B.L, B.L + 40, B.top + 6, B.gy - 30, 6); cmRain(Q, B.R - 40, B.R, B.top + 6, B.gy - 30, 6); cmMan(Q, B.cx, B.gy, CM_POSE.stand); } },
  snow: { t: 'Snowy day', h: 'Arms in close. Scatter small snowflakes with a cross of two lines.', f(Q, B) { cmMan(Q, B.cx, B.gy, CM_POSE.cold); cmFlake(Q, B.cx - 40, B.top + 18); cmFlake(Q, B.cx + 42, B.top + 26); cmFlake(Q, B.cx + 18, B.top + 10); cmFlake(Q, B.cx - 20, B.top + 30); } },
  sun: { t: 'Sun comes out', h: 'A sun with rays, a cloud, and a person waving at the sky.', f(Q, B) { cmSun(Q, B.R - 26, B.top + 18, 8); cmCloud(Q, B.L + 40, B.top + 14); cmMan(Q, B.cx - 10, B.gy, CM_POSE.wave); } },
  dog: { t: 'Dog fetches', h: 'A dog with an ear and a tail, running back toward the ball.', f(Q, B) { cmMan(Q, B.cx - 50, B.gy, CM_POSE.point); cmCircle(Q, B.cx - 22, B.gy - 36, 4); cmDog(Q, B.cx + 26, B.gy, -1); } },
  cat: { t: 'Cat on a fence', h: 'A fence rail across the panel. The cat sits on top of it.', f(Q, B) { cmLine(Q, [[B.L, B.gy - 20], [B.R, B.gy - 20]]); cmCat(Q, B.cx, B.gy - 20, 1); cmMan(Q, B.cx - 60, B.gy, CM_POSE.stand); } },
  bird: { t: 'Bird in a tree', h: 'A tree with a round top. Two birds drawn as small Vs.', f(Q, B) { cmTree(Q, B.cx + 36, B.gy, 52); cmBird(Q, B.cx - 10, B.gy - 40, 1); cmBird(Q, B.cx + 2, B.gy - 52, .8); cmMan(Q, B.cx - 40, B.gy, CM_POSE.point); } },
  read: { t: 'Reads a book', h: 'A chair, a person reading an open book, and a lamp with a shade.', f(Q, B) { cmChair(Q, B.cx - 6, B.gy - CM_SEAT, B.gy); const m = cmMan(Q, B.cx - 6, B.gy, CM_POSE.read); const h = m.hand(70); cmBox(Q, h[0] - 2, h[1] - 7, h[0] + 12, h[1] + 4); cmLine(Q, [[B.R - 18, B.gy], [B.R - 18, B.gy - 40]]); cmLine(Q, [[B.R - 26, B.gy - 40], [B.R - 10, B.gy - 40], [B.R - 18, B.gy - 50], [B.R - 26, B.gy - 40]]); } },
  balloons: { t: 'Holds balloons', h: 'Two balloons on strings from one hand. Draw the strings last.', f(Q, B) { const m = cmMan(Q, B.cx - 14, B.gy, CM_POSE.wave); const h = m.hand(150); cmBalloon(Q, h[0] - 8, h[1] - 9, 4.5); cmBalloon(Q, h[0] + 8, h[1] - 6, 4.5); cmMan(Q, B.cx + 40, B.gy, CM_POSE.stand, { d: -1 }); } },
  gift: { t: 'Gives a gift', h: 'A small box with a ribbon across it, handed over by a pointing arm.', f(Q, B) { cmMan(Q, B.cx - 34, B.gy, CM_POSE.point); cmBox(Q, B.cx - 6, B.gy - 14, B.cx + 10, B.gy); cmLine(Q, [[B.cx + 2, B.gy - 14], [B.cx + 2, B.gy]]); cmLine(Q, [[B.cx - 6, B.gy - 7], [B.cx + 10, B.gy - 7]]); cmMan(Q, B.cx + 46, B.gy, CM_POSE.cheer, { d: -1 }); } },
  phone: { t: 'Takes a call', h: 'A phone held up to the ear, with two signal arcs beside it.', f(Q, B) { const m = cmMan(Q, B.cx - 12, B.gy, CM_POSE.think); const h = m.hand(35); cmBox(Q, h[0] - 4, h[1] - 7, h[0] + 4, h[1] + 7); cmLine(Q, ell(h[0] + 10, h[1], 4, 4, 0, -45, 90)); cmLine(Q, ell(h[0] + 10, h[1], 8, 8, 0, -45, 90)); cmMan(Q, B.cx + 40, B.gy, CM_POSE.stand, { d: -1 }); } },
  guitar: { t: 'Plays guitar', h: 'A guitar with a round body and a long neck, next to the player.', f(Q, B) { cmMan(Q, B.cx - 12, B.gy, CM_POSE.stand); cmGuitar(Q, B.cx + 12, B.gy); } },
  stars: { t: 'Watches the stars', h: 'A crescent moon, three stars, and a person looking up.', f(Q, B) { cmLine(Q, ell(B.R - 22, B.top + 16, 8, 8, 0, 40, 280)); cmBurst(Q, B.L + 20, B.top + 14); cmFlake(Q, B.L + 44, B.top + 26); cmBurst(Q, B.cx + 6, B.top + 10); cmMan(Q, B.cx - 10, B.gy, CM_POSE.pointUp); } },
  hearts: { t: 'Hearts float', h: 'Two people, one waving, with two hearts drawn in between.', f(Q, B) { cmMan(Q, B.cx - 22, B.gy, CM_POSE.wave); cmMan(Q, B.cx + 26, B.gy, CM_POSE.stand, { d: -1 }); cmHeart(Q, B.cx + 2, B.top + 24, 7); cmHeart(Q, B.cx + 16, B.top + 14, 5); } },
  bench: { t: 'Sits on a bench', h: 'A bench with a back, then the person sitting on it.', f(Q, B) { cmBench(Q, B.cx + 10, B.gy, 60); cmMan(Q, B.cx - 4, B.gy - 14 + CM_SEAT, CM_POSE.sit); } },
  bat: { t: 'Swings a bat', h: 'Arms high and a bat held out. A ball comes in from the right.', f(Q, B) { const m = cmMan(Q, B.cx - 30, B.gy, CM_POSE.swing); const h = m.hand(100); cmLine(Q, [h, [h[0] + 22, h[1] - 4]], 2.4); cmCircle(Q, h[0] + 36, h[1] - 6, 3.5); } },
  goal: { t: 'Scores a goal', h: 'A goal with posts, a net, and a kick sending the ball in.', f(Q, B) { cmGoal(Q, B.R - 40, B.gy, 36, 26); const m = cmMan(Q, B.cx - 30, B.gy, CM_POSE.kick); const f = m.foot(60); cmCircle(Q, B.R - 46, B.gy - 6, 5); cmLine(Q, [[f[0] + 12, B.gy - 5], [B.R - 52, B.gy - 8]]); } },
  hoop: { t: 'Shoots a hoop', h: 'A backboard with a rim below it, and a ball leaving the hands.', f(Q, B) { cmBox(Q, B.R - 22, B.gy - 46, B.R - 12, B.gy - 34); cmLine(Q, ell(B.R - 14, B.gy - 30, 6, 2)); cmMan(Q, B.cx - 14, B.gy, CM_POSE.hold); cmCircle(Q, B.cx + 8, B.gy - 50, 5); } },
  bike: { t: 'Rides a bike', h: 'Two wheels, the frame, and a rider leaning forward.', f(Q, B) { cmBike(Q, B.cx, B.gy); cmMan(Q, B.cx - 2, B.gy - 6, CM_POSE.ride); } },
  apple: { t: 'Picks apples', h: 'A round tree with three apples as small dots. The picker points at it.', f(Q, B) { cmTree(Q, B.cx + 40, B.gy, 60); cmDot(Q, [B.cx + 34, B.gy - 38]); cmDot(Q, [B.cx + 46, B.gy - 32]); cmDot(Q, [B.cx + 40, B.gy - 46]); cmMan(Q, B.cx - 20, B.gy, CM_POSE.point); } },
  flowers: { t: 'Picks flowers', h: 'Three flowers on stems, each a ring of three small circles.', f(Q, B) { cmMan(Q, B.cx - 26, B.gy, CM_POSE.point); cmFlower(Q, B.cx + 10, B.gy, 20); cmFlower(Q, B.cx + 30, B.gy, 26); cmFlower(Q, B.cx + 50, B.gy, 16); } },
  ladder: { t: 'Climbs a ladder', h: 'A ladder with rungs, and a person pointing up at the top.', f(Q, B) { cmLadder(Q, B.cx - 30, B.gy - 52, B.gy, 12); cmMan(Q, B.cx + 14, B.gy, CM_POSE.pointUp); } },
  picnic: { t: 'Picnic lunch', h: 'A blanket with check lines, a basket, and a person standing by.', f(Q, B) { cmLine(Q, [[B.cx - 34, B.gy], [B.cx + 34, B.gy]]); cmLine(Q, [[B.cx - 10, B.gy], [B.cx - 10, B.gy - 2]]); cmBox(Q, B.cx + 14, B.gy - 12, B.cx + 26, B.gy); cmLine(Q, [[B.cx + 14, B.gy - 8], [B.cx + 26, B.gy - 8]]); cmMan(Q, B.cx - 20, B.gy, CM_POSE.stand); } }
};

/* one drawing: four panels from top to bottom, one scene in each */
const cmComic = (row, n, key, label, group) => {
  const beats = row.split(',').map(id => CM_BEAT[id]);
  return {
    id: `comic-${key}-${String(n + 1).padStart(3, '0')}`,
    name: `${label} comic: ${beats.map(b => b.t).join(', ')}`,
    latin: '', group,
    tip: 'Four panels, one after another. Draw each frame, then its stick people, then the things around them.',
    draw: S => {
      const Q = { S, pend: null };
      beats.forEach((b, i) => {
        const x = 10, y = 10 + i * 82, w = 220, h = 74, gy = y + h - 8;
        const B = { L: x + 12, R: x + w - 12, cx: x + w / 2, gy, top: y };
        Q.pend = [`Panel ${i + 1}: frame and ground`, 'Draw the box with straight strokes, then the ground line and grass ticks.'];
        cmBox(Q, x, y, x + w, y + h);
        cmLine(Q, [[x + 8, gy], [x + w - 8, gy]]);
        for (const gx of [x + 22, x + w - 26]) cmGrass(Q, gx, gy);
        Q.pend = [`Panel ${i + 1}: ${b.t}`, b.h];
        b.f(Q, B);
      });
    }
  };
};

const CM_ROWS = [
 "phone,guitar,sleep,carry",
 "chair,cheer,wave,stars",
 "guitar,phone,eats,balloons",
 "stand,cook,phone,fall",
 "carry,spill,flowers,stars",
 "spill,phone,flowers,stand",
 "stand,eats,talk,think",
 "eats,fall,sleep,cook",
 "talk,balloons,cheer,phone",
 "cake,sleep,balloons,spill",
 "cake,wave,cook,gift",
 "wave,cake,stars,cheer",
 "read,wave,spill,gift",
 "eats,stand,fall,flowers",
 "stand,gift,cook,talk",
 "stand,fall,eats,guitar",
 "balloons,sleep,cook,carry",
 "fall,talk,cheer,gift",
 "wave,gift,flowers,balloons",
 "read,balloons,cake,flowers",
 "carry,phone,guitar,stand",
 "gift,think,chair,cake",
 "carry,phone,talk,think",
 "read,talk,eats,fall",
 "fall,balloons,cook,talk",
 "stand,read,phone,cake",
 "flowers,think,read,cheer",
 "stand,cook,wave,cake",
 "spill,cheer,carry,chair",
 "spill,flowers,cheer,chair",
 "sleep,read,carry,wave",
 "sleep,balloons,stand,cook",
 "wave,talk,gift,balloons",
 "balloons,cheer,guitar,think",
 "chair,fall,balloons,read",
 "carry,spill,read,fall",
 "balloons,cheer,cook,talk",
 "cheer,guitar,spill,cook",
 "spill,talk,cheer,cake",
 "gift,cake,stand,stars",
 "cheer,gift,read,think",
 "stars,carry,flowers,cook",
 "gift,chair,cheer,spill",
 "guitar,phone,eats,cake",
 "guitar,balloons,talk,spill",
 "eats,talk,flowers,guitar",
 "wave,stars,cook,stand",
 "cake,think,wave,fall",
 "balloons,sleep,carry,phone",
 "read,spill,fall,flowers",
 "balloons,talk,stars,guitar",
 "fall,balloons,cook,wave",
 "sleep,cake,eats,stars",
 "cake,flowers,think,chair",
 "sleep,stars,guitar,fall",
 "spill,talk,wave,sleep",
 "think,read,flowers,carry",
 "chair,stars,gift,eats",
 "chair,spill,gift,talk",
 "phone,stand,wave,guitar",
 "think,chair,sleep,stars",
 "wave,eats,carry,read",
 "chair,read,sleep,cheer",
 "talk,guitar,balloons,chair",
 "phone,fall,sleep,wave",
 "think,stand,chair,spill",
 "cheer,gift,fall,guitar",
 "guitar,flowers,chair,cook",
 "carry,cheer,eats,balloons",
 "cook,eats,guitar,cheer",
 "cake,cheer,talk,flowers",
 "carry,fall,think,sleep",
 "stars,guitar,spill,stand",
 "think,carry,cake,gift",
 "fall,guitar,stars,stand",
 "sleep,fall,stars,cheer",
 "balloons,read,stand,sleep",
 "stand,eats,phone,stars",
 "eats,flowers,phone,spill",
 "think,gift,read,phone",
 "balloons,stars,flowers,carry",
 "flowers,cake,balloons,sleep",
 "flowers,cook,guitar,balloons",
 "sleep,cheer,stand,cook",
 "eats,think,read,phone",
 "flowers,guitar,cook,fall",
 "wave,stars,flowers,talk",
 "gift,fall,cake,read",
 "cheer,stand,chair,cook",
 "stars,gift,cake,fall",
 "cake,cheer,fall,think",
 "read,carry,chair,fall",
 "spill,read,cake,eats",
 "gift,spill,carry,balloons",
 "fall,gift,guitar,sleep",
 "balloons,sleep,spill,fall",
 "cheer,eats,flowers,phone",
 "fall,think,phone,cook",
 "spill,fall,chair,wave",
 "balloons,cake,spill,gift"
];
CM_ROWS.forEach((row, i) => FLOWERS.push(cmComic(row, i, "house", "House", "Stick comics: House")));
}

;return FLOWERS; });
