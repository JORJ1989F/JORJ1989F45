/* made by build.js; change the original file instead */
PACK("plush-toys", () => {
const FLOWERS = [];
/* 1,630 plush toy drawings: 326 characters, each designed as a sitting plush, a bag charm, a pillow, a sock puppet and a gift box surprise.
   Put this file in the folder of the app and run: node build.js   It uses the tools in sketch.js and adds to the FLOWERS list.
   Produced by Jack Orville Rose Jr. */
(() => {
/* ---------- a small painter: later shapes hide the lines behind them ---------- */
const M = (P, x, y, s = 1, a = 0) => { const c = Math.cos(a * DEG), n = Math.sin(a * DEG); return P.map(([u, v]) => [x + (u * c - v * n) * s, y + (u * n + v * c) * s]); };
const close = P => [...P, P[0]];
const circ = (x, y, rx, ry = rx) => ell(x, y, rx, ry);
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];
const smooth = P => spline(P, 8);
const star = (x, y, R, n = 5, q = .45) => range(2 * n + 1).map(i => polar(x, y, i * 180 / n, i % 2 ? R * q : R));
function Page() {
  const items = [], steps = []; let cur;
  const P = {
    step(say, hint) { cur = { say, hint, it: [] }; steps.push(cur); return P; },
    shape(pts, fill, w = .9) { const o = { pts, fill, w, z: items.length }; items.push(o); cur.it.push(o); return P; },
    line(pts, w = .8) { const o = { pts, w, z: items.length }; items.push(o); cur.it.push(o); return P; },
    dot(x, y, w = 2) { const o = { dot: [x, y], w, z: items.length }; items.push(o); cur.it.push(o); return P; },
    /* colour only, no line of its own */
    wash(pts, fill) { items.push({ pts, fill, z: items.length }); return P; },
    /* drawn now, but tucked behind the shape `a` */
    under(a, pts, fill, w = .9) { const o = { pts, fill, w, z: a.z - .5 + items.length * 1e-4 }; items.push(o); cur.it.push(o); return P; },
    last: () => items[items.length - 1],
    /* shrink or grow the whole drawing to fit the page */
    fit() { const all = items.flatMap(o => o.dot ? [o.dot] : o.pts), [x0, y0, x1, y1] = bbox(all), s = Math.min(1.45, 340 / (x1 - x0), 390 / (y1 - y0)), X = x => 200 + (x - (x0 + x1) / 2) * s, Y = y => 250 + (y - (y0 + y1) / 2) * s; items.forEach(o => { if (o.dot) o.dot = [X(o.dot[0]), Y(o.dot[1])]; else o.pts = o.pts.map(([x, y]) => [X(x), Y(y)]); delete o.bb; }); return P; },
    finish() {
      const solids = items.filter(o => o.fill).sort((a, b) => a.z - b.z); solids.forEach(o => o.bb ||= bbox(o.pts));
      const seen = (z, x, y) => !solids.some(o => o.z > z && x > o.bb[0] && x < o.bb[2] && y > o.bb[1] && y < o.bb[3] && inside(o.pts, x, y));
      const draw = o => {
        if (o.dot) return seen(o.z, ...o.dot) ? [{ d: `M${r1(o.dot[0])} ${r1(o.dot[1])}l.1 .1`, l: 3, w: o.w, dot: true }] : [];
        const segs = []; let run = null, prev = o.pts[0];
        o.pts.forEach((b, i) => { const a = prev, n = i ? Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.5)) : 1; for (let j = 1; j <= n; j++) { const q = [lerp(a[0], b[0], j / n), lerp(a[1], b[1], j / n)]; if (seen(o.z, ...q)) { if (!run) segs.push(run = []); run.push(q); } else run = null; } prev = b; });
        return segs.filter(s => s.length > 1 && len(s) > 2).map(s => ({ d: 'M' + s.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L'), l: Math.max(3, len(s)), w: o.w }));
      };
      items.forEach(o => { if (o.fill === null) delete o.fill; }); return { steps: steps.map(s => ({ say: s.say, hint: s.hint, guide: false, lines: s.it.flatMap(draw) })).filter(s => s.lines.length), fills: solids.map(o => ({ d: 'M' + o.pts.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L') + 'Z', c: o.fill })), grads: [] };
    }
  };
  P._items = items;
  return P;
}



const DATA = [
["Lion", "Sir Blowout", "Declared himself king of the jungle, then learned lions live on the savanna. He's been renting a jungle ever since to avoid redoing the paperwork.", "up h=.55 b=.9 leg=.6", "#e8a83a", "#f7dc9a", "mane:#b5651d ear:round tail:pom muzzle nose eye:dot mouth:smirk"],
["Tiger", "Crosswalk", "Fell asleep in the road once and traffic stopped for six hours. The city gave him a whistle, a vest and dental.", "up b=1.35 h=1 leg=.45", "#f28c28", "#fff1dc", "ear:round pat:crooked muzzle nose:#f48fb1 fang tail:long"],
["Cheetah", "Express Denise", "Fastest animal on land, always late. She leaves at the last second because she can, and nobody has explained parking to her.", "up h=.55 b=.7 leg=2 legw=.55", "#f2c14e", "#fff3d0", "ear:round pat:spots tears muzzle nose tail:fat mouth:flat"],
["Snow leopard", "Muffler", "Moved to a mountaintop for the peace and quiet. Complains daily that nobody visits.", "up h=1 b=.8 leg=.6", "#aab2bd", "#e9edf2", "ear:point pat:spots eye:half muzzle nose whisk tail:huge"],
["House cat", "Chairman Biscuit", "Owns a three-bedroom house and employs two humans. Performance reviews are held at 4 a.m., standing on their chests.", "loaf", "#9a9aa8", "#e6e4ee", "ear:point whisk nose:#f48fb1 eye:half mouth:flat tail:long"],
["Sphynx cat", "Grandpa Kyle", "He's two years old. He was born looking like he had opinions about property taxes, and he grew into them.", "up h=1.1 b=.7 leg=.8", "#f4bfa0", "#f8d5c0", "ear:bat wrinkle eye:half nose mouth:frown tail:thin"],
["Pug", "Duke Wheezington", "Says his face got flat in a heroic collision. It was a sliding glass door. It was his fourth one that week.", "up h=1.25 b=1 leg=.5", "#d9b98c", "#f4e3c3", "ear:flop mask:muzzle eye:cross nose wrinkle tail:curl mouth:tongue"],
["Dachshund", "Limo", "His front half and back half haven't spoken since 2019. They communicate through a mediator in the middle named Phil.", "long len=1.6 leg=.35", "#9c5a2e", "#d8995e", "ear:flop nose tail:thin mouth:smile"],
["Golden retriever", "Everybody's Greg", "Worked as a guard dog for one night. The burglars still send him birthday cards.", "up h=1.1 b=1.1 leg=.6", "#f2c65a", "#fbe6ae", "ear:flop muzzle nose tongue:long tail:fat"],
["Chihuahua", "El Terremoto", "Weighs four pounds and has challenged the garbage truck to a fight every Tuesday for six years. The truck now takes a different route.", "up h=1 b=.55 leg=.9 legw=.5", "#d9a066", "#f4dcc0", "ear:huge eye:huge nose tail:thin mouth:oh"],
["Gray wolf", "Acoustic Trent", "Left the pack to go solo. Plays for the moon every night and says it's a tough crowd.", "up h=.9 b=1.4 leg=1.1 legw=.6", "#8d95a3", "#dfe3e9", "ear:point muzzle nose mouth:oh eye:dot tail:fat shag"],
["Red fox", "Alibi", "Was nowhere near the henhouse. He's said so four times, and nobody has asked yet.", "up h=.95 b=.7 leg=.7", "#e8702a", "#fff4e6", "ear:point muzzle:point nose mouth:smirk tail:huge zip eye:half"],
["Fennec fox", "Little Dish", "Can hear a beetle walking under the sand, and also everything you said about her in 2016.", "up h=.85 b=.55 leg=1.1 legw=.45", "#f6e2bd", "#fff6e4", "ear:huge brow:alarm nose tail:fat"],
["Coyote", "Discount Dale", "Runs a used-sunglasses stand in the desert. All sales are final. All sunglasses are yours from earlier.", "up h=.95 b=.85 leg=.9", "#c2a27c", "#eadcc4", "ear:bent muzzle:point nose mouth:grin pat:patches shag tail:fat"],
["Spotted hyena", "Inappropriate Janet", "Nervous laugher. Banned from three libraries, two weddings and a eulogy. She was the one giving the eulogy.", "up b=1.3 h=.9 leg=.7", "#d9b56a", "#f4e2b0", "ear:round pat:spots mouth:laugh muzzle nose tail:thin mohawk"],
["Grizzly bear", "Snooze Button Burl", "Set his alarm for spring and hit snooze. It's August, and he's telling everyone he's \"working from cave.\"", "up b=1.45 h=.9 leg=.45", "#8a5a36", "#c99a6b", "ear:round hump muzzle nose claw prop:salmon"],
["Polar bear", "Drift", "Has been winning the same game of hide-and-seek for nine years. Someone should tell him everybody went home.", "up b=1.6 h=1.1 leg=.5 legw=1.5", "#f7f9fc", "#e3ebf5", "ear:round nose eye:dot muzzle"],
["Giant panda", "Monsieur Thud", "Eats for fourteen hours a day, then falls off things. Somehow this became a career in international diplomacy.", "sit", "#f7f7f7", "#2b2b3a", "ear:round:#2b2b3a mask:patches nose prop:bamboo limbs:#2b2b3a"],
["Red panda", "Tiny Menace Pam", "Stands on her back legs to look terrifying. So far, every single enemy has hugged her.", "up h=1 b=.8 leg=.5", "#c9542c", "#fbe3c8", "ear:point mask:cheeks nose tail:rings arms:up"],
["Raccoon", "Midnight Gerald", "Restaurant critic who only reviews what's behind the restaurant. His rave about a wet bagel is still framed over the dumpster.", "up b=1.1 h=1 leg=.5", "#9095a0", "#dcdfe6", "ear:point mask:bandit nose tail:rings hands"],
["Skunk", "Sorry Susan", "Has cleared more rooms than a fire drill. Works in event planning, specifically the part where everyone has to leave.", "up b=.9 leg=.5", "#2b2b3a", "#f7f7f7", "ear:round stripe:back nose:#f48fb1 face:#f7c6c6 tail:feather mouth:frown"],
["Honey badger", "Consequences", "Got bitten by a cobra, took a nap, woke up, finished the cobra. It's on his résumé under \"time management.\"", "up b=1.5 h=.9 leg=.3", "#3b3b46", "#f2f2f2", "ear:round toupee brow:angry nose mouth:frown claw"],
["Wolverine", "Cupcake", "Picked the name himself and is waiting for someone to laugh.", "up b=1.3 h=1 leg=.35", "#7a5233", "#c99a6b", "ear:round brow:angry nose mouth:frown claw tail:fat"],
["River otter", "Waterslide Wes", "Quit his office job to slide down a muddy bank full time. His coworkers are still finding out he'd already been doing that.", "tube h=1.3", "#8a5a3b", "#d9b38c", "ear:tiny whisk nose eye:happy mouth:grin tail:thick"],
["Sea otter", "Clamuel", "Has a favorite rock and introduces it at parties. The rock has a job interview Thursday and he's very nervous for it.", "tube h=1.1", "#7a5036", "#efe0c8", "ear:tiny whisk nose dandelion prop:clam paw"],
["Weasel", "Technicality Ted", "Sold the same bridge to eleven chickens. His lawyer is also a weasel, and also him.", "tube h=1.55 w=.6", "#a85a2a", "#fbf0d8", "ear:round nose whisk mouth:smirk tail:thin"],
["Ferret", "Keys", "Runs the town lost-and-found. She handles both halves of the process.", "long len=1.3 leg=.4", "#d8c3a0", "#f4e9d2", "ear:round mask:bandit nose pouch prop:keys tail:fat"],
["Meerkat", "Neighborhood Watch Neil", "Has reported 412 suspicious birds this year. All 412 were the same bird. It lives there.", "tube h=1.3 w=.75", "#c8a878", "#ecdcbc", "ear:tiny mask:patches nose arms:cross tail:thin"],
["Sea lion", "Encore", "Balanced a ball on his nose one time in 2008 and still brings the ball to dinner.", "up b=1 h=.8 leg=0 neck=.4", "#6d5a52", "#a8958a", "whisk nose eye:happy flippers"],
["Walrus", "Colonel Blubberton", "Tells long war stories. The war was over a rock. He sat on it first, and then he kept sitting.", "up b=1.6 h=.85 leg=0", "#b98a72", "#d8b09a", "mustache tusk:huge rolls flippers eye:dot"],
["Elephant seal", "Baron von Honk", "Plays tuba professionally. He does not own a tuba.", "up b=1.55 h=.9 leg=0", "#8f8a86", "#b9b3ad", "nose:bagpipe rolls flippers eye:half"],
["African elephant", "Ledger", "Never forgets, particularly the $4 you borrowed at the watering hole. He's calm about it. He's written it down.", "up h=1.1 b=1.2 leg=.6 legw=1.4", "#9fa8b8", "#c8cfdb", "ear:sheet trunk:long toes tail:thin"],
["Manatee", "Couch Carol", "Some sailors mistook her for a mermaid in 1493, and she's been insufferable about it ever since.", "loaf", "#9a9fa6", "#b9bec4", "nose:nostrils eye:dot flippers mouth:flat"],
["Aardvark", "Alphabetical Al", "First in every phone book since 1952. He's never won anything else, and he's never needed to.", "up b=.9 h=.9 leg=.8", "#c49a86", "#e2c4b4", "ear:long snout:pig tail:roo mouth:grin"],
["Rhinoceros", "Fender", "Charges at trees, jeeps and strangers. Never charges his phone.", "up b=1.6 h=1 leg=.45 legw=1.4", "#9a9ea8", "#c3c7d0", "ear:point horn:rhino toes brow:angry nose:nostrils"],
["Tapir", "Rough Draft", "Was going to be an elephant, but the meeting ended early.", "up b=1.3 h=.95 leg=.6", "#2f2f3a", "#f4f4f4", "ear:round trunk:short blockbody eye:cross"],
["Horse", "Thunder, Allegedly", "Weighs 1,200 pounds. Afraid of plastic bags, puddles and one specific mailbox.", "up b=1.3 h=1 leg=1.6 legw=.45", "#a8683a", "#d8a878", "ear:point hair:#4a2a1a muzzle:big nose:nostrils tail:hair"],
["Donkey", "Nope Norman", "Hired in 2011 to carry things up a hill. He's been at the bottom of the hill, negotiating, ever since.", "up b=1.4 h=1 leg=.7", "#9a9494", "#e0dad4", "ear:donkey muzzle:big nose:nostrils brow:one tail:tuft"],
["Zebra", "Barcode Brenda", "Got scanned at a supermarket and rang up as $6.99. She's been arguing with the manager for ten years that she's at least $20.", "up b=1.1 h=1 leg=1", "#f7f7f7", "#2b2b3a", "ear:point pat:zebra mohawk zebra muzzle:big barcode tail:tuft"],
["Cow", "Field Expert Bev", "Has practiced standing in a field for twenty years. She's considered one of the best and now gives workshops.", "up b=1.4 h=1.05 leg=.6", "#f7f7f7", "#2b2b3a", "ear:flop horn:small muzzle:pink pat:cow lashes pockets tail:tuft"],
["Highland cow", "Fringe", "Hasn't seen anything since 2014 and believes she lives in Paris. Nobody on the farm has the heart.", "up b=1.4 h=1.1 leg=.5", "#c97a35", "#e8b06a", "horn:wide shag bangs muzzle:big nose:nostrils tail:tuft"],
["Bison", "Never Leg Day Ray", "Tourists keep trying to pet him. He keeps a scrapbook of how far each one flew.", "up b=1.6 h=1 leg=.9 legw=.55", "#6b4128", "#8a5a3a", "horn:small beard hump shag eye:dot nose:nostrils tail:tuft"],
["Yak", "Auntie Drapes", "Can talk for nine hours about one valley. Yes, that's where the phrase comes from, and yes, she'll tell you about that too.", "up b=1.5 h=.95 leg=.25", "#4a3a34", "#7a6258", "horn:wide muzzle:big nose:nostrils shag"],
["Sheep", "Cardigan", "Hired to jump a fence so people can fall asleep. Keeps nodding off at number six.", "up b=1.3 h=.9 leg=.8 legw=.4", "#2b2b3a", "#fdf8ee", "wool face:#2b2b3a ear:flop eye:big mouth:smile zipper"],
["Goat", "Receipts", "Ate the evidence. Ate the lawyer's notes. Ate the lawyer's briefcase. Case dismissed.", "up b=1 h=.95 leg=.8", "#e6e0d4", "#f7f3ea", "ear:flop horn:goat beard eye:rect prop:bell mouth:smirk tail:short"],
["Llama", "Madame Ptooey", "Former etiquette coach. Let go after the spitting demonstration, which had audience participation.", "up h=.8 b=1 neck=1.6 leg=.8", "#e8d3ae", "#f7ebd4", "ear:long bangs:one mouth:pout muzzle tail:short"],
["Alpaca", "Perm", "Walked into a salon and said \"surprise me.\" Has been surprised ever since.", "up h=.9 b=1.1 neck=1.3 leg=.7", "#f4ead8", "#fbf6ea", "ear:point topiary neckfluff mouth:oh muzzle"],
["Camel", "Two Canteens Craig", "Crossed the Sahara without a sip of water and has brought it up at every brunch since.", "up h=.85 b=1.2 neck=1 leg=1.1 legw=.55", "#cf9a58", "#e8c690", "ear:round humps knees muzzle mouth:tongue tail:tuft eye:half"],
["Giraffe", "Upstairs Doug", "Hears all the gossip three days late because it has to travel. Gasps loudly every Thursday.", "up h=.7 b=.8 neck=3 leg=1.1 legw=.45", "#f2c14e", "#fbe6a8", "ear:flop horn:knobs pat:patchwork scarf2 muzzle tail:tuft"],
["Okapi", "Mismatch Margot", "Borrowed a zebra's pants for one party in 1901 and has been hiding in the forest from that zebra ever since.", "up h=.8 b=1 neck=1.1 leg=1 legw=.5", "#5a3428", "#f4efe6", "ear:huge legstripes muzzle nose eye:side"],
["Moose", "Good Reception", "Gets 400 channels on his antlers. Stands in the middle of the highway because that's where hockey comes in clearest.", "up h=1 b=1.3 leg=1.7 legw=.45", "#6b4a34", "#b08a66", "horn:moose ear:flop muzzle:couch nose:nostrils tail:short"],
["Reindeer", "Seasonal Sheila", "Works one night a year and is still recovering from the last one. Her union rep is terrifying.", "up h=.9 b=1.1 leg=.8", "#9c6b45", "#e6cfae", "horn:antler bells ear:flop muzzle nose:#e8483f scarf feet:wide"],
["White-tailed deer", "High Beams", "Knows exactly what a car is. Has a driver's license. Still freezes every time, out of respect.", "up h=.85 b=.8 leg=1.6 legw=.4", "#c08a52", "#fbf0dc", "ear:long eye:huge nose tail:flag"],
["Hippo", "Yawning Yolanda", "Went to the dentist once. The dentist now works in insurance.", "up h=1.5 b=1 leg=.3 legw=1.4", "#b79ac6", "#e8c6d8", "ear:tiny mouth:gape teeth:two nose:nostrils"],
["Pig", "Truffles LaRue", "Found one truffle, got rich and retired to the French countryside. The place is full of truffles. She's never been so busy.", "round", "#f7a8c0", "#f48fb1", "ear:point snout:outlet tail:spring eye:dot legs"],
["Warthog", "Dreamboat Pete", "Has won \"Best Personality\" eleven years running and is starting to read between the lines.", "up h=1.2 b=1 leg=.6", "#a88a72", "#d2b89c", "ear:point tusk:handle mohawk lumps nose:nostrils tail:antenna"],
["Wildebeest", "Directions Dave", "Led two million friends through a crocodile river. There was a bridge forty feet to the left.", "up h=.95 b=1.2 leg=1", "#6e6660", "#98908a", "horn:small beard mane:#3a332e eye:stare nose:nostrils tail:hair"],
["Blue whale", "Petite", "Eats four tons of krill a day, then asks if you're going to finish that.", "fish shape=big", "#5b8fc9", "#cfe3f4", "eye:tiny belly:pleats tail:fluke mouth:smile"],
["Humpback whale", "B-Side Bertrand", "Writes twenty-minute songs. The label keeps asking for a radio edit. The label doesn't understand the work.", "fish shape=big", "#4a6a86", "#dbe8f0", "flip:long chin tail:fluke mouth:oh button"],
["Sperm whale", "Professor Forehead", "Dives a mile down and wrestles giant squid in the dark, then comes home and says work was \"fine.\"", "fish shape=head", "#77808e", "#b7bec8", "zipmouth eye:tiny tail:fluke"],
["Orca", "Black Tie Bianca", "Overdressed for everything. Wore a dead salmon as a hat in 1987 and insists it's coming back.", "fish shape=big", "#20222c", "#fafafa", "spots:orca eye:tiny2 tail:fluke belly fin:tall"],
["Dolphin", "Clicks", "Speaks entirely in clicks, whistles and passive aggression. The whistle is her own name.", "fish shape=sleek", "#7fa8c9", "#e8f2f8", "bigforehead mouth:wide tail:fluke fin:curve"],
["Narwhal", "Skewer", "Spent years convincing people he's real. It didn't help that his only character witness was a unicorn.", "round", "#a9b2bd", "#d8dde4", "horn:opener cork eye:dot mouth:smile flippers tail:fluke"],
["Beluga whale", "Dumpling", "Known as the canary of the sea. Auditioned for the opera and got cast as the iceberg.", "up b=1.1 h=1.2 leg=0", "#f7fafc", "#e6eef4", "forehead mouth:wide eye:dot flippers tail:flukeB"],
["Fruit bat", "Upside Dawn", "Thinks everyone else is upside down and has been too polite to mention it.", "up h=1 b=.7 leg=.4", "#8a5a44", "#d99a62", "ear:point muzzle:point nose wings:bat feet:hook mouth:smile"],
["Vampire bat", "Count Sipsworth", "Faints at the sight of blood, which makes dinner a whole production.", "up h=1 b=.7 leg=.3", "#4a3a52", "#c9a8b8", "ear:bat nose:crumple fang wings:cape eye:big"],
["Hedgehog", "Introvert Ingrid", "Curls into a ball at the word \"icebreaker.\" Once stayed curled for an entire company retreat and got Most Improved.", "round", "#f4ddc0", "#8a6a4a", "spikes:soft ear:tiny hands eye:dot nose mouth:wobble legs"],
["Star-nosed mole", "Jazz Hands", "Got into Broadway on the strength of his nose. Can't see the audience, so he assumes they're standing.", "round", "#6e5a54", "#8a746c", "nose:crumple eye:tiny claw legs tail:thin"],
["Capybara", "Mayor Bill", "Accidentally elected mayor after sitting quietly through the debate. Approval is at 98 percent. The other two percent are sitting on him.", "loaf", "#a8764a", "#c99a6b", "ear:tiny eye:half nose:nostrils mouth:flat stack legs"],
["Mouse", "Rent-Free Rhoda", "Has lived in your wall since before you signed the lease and considers you the roommate.", "up h=1 b=.6 leg=.4", "#b9b4bc", "#f4d0d8", "ear:giant nose:#f48fb1 whisk tail:lace prop:cheese"],
["Rat", "Uptown Sal", "Dragged a whole pizza slice down two flights of stairs and got famous. Now he can't eat in public without signing something.", "up h=.95 b=.9 leg=.4", "#8a8490", "#d8c8cc", "ear:round hump nose:#f48fb1 whisk tail:satin gloves eye:half"],
["Gray squirrel", "Where'd I Put It Marvin", "Buried 3,000 acorns and lost the map. He is, technically, responsible for the forest.", "up h=.9 b=.6 leg=.4", "#9a9aa4", "#e8e6ea", "ear:point tail:giant cheeks:acorns arms:up nose"],
["Chipmunk", "Carry-On", "Refuses to check a bag. Has been fitting a week's worth of luggage in her face since 2009.", "round", "#c8854a", "#f7e3c0", "ear:tiny cheeks:balloon stripe:back zipper nose tail:fat legs"],
["Prairie dog", "HOA Howard", "President, treasurer and sole enforcer of a 900-burrow homeowners association. Has fined a tumbleweed.", "loaf", "#c9a064", "#ecd6a8", "ear:tiny nose teeth hands burrow mouth:smile"],
["Beaver", "Permit Pending", "Flooded a highway, two golf courses and a wedding. Calls it \"phase one.\"", "up b=1.2 h=1 leg=.4", "#8a5a36", "#c99a6b", "ear:round teeth:orange tail:waffle hat:hard nose"],
["Porcupine", "Hugs", "Voted friendliest in school. They had to yell it to her from across the gym.", "round", "#8a6a52", "#e8d4b8", "spikes:soft ear:tiny eye:happy arms:wide legs nose"],
["Naked mole-rat", "Glamour Shot Gus", "Professional model. Nobody's hired him yet, but he keeps mailing the photos.", "tube h=1.1 w=.8", "#f2b8b4", "#f8d2ce", "wrinkle teeth eye:tiny nose tail:thin"],
["Chinchilla", "Baroness Powder", "Bathes only in dust. Has a fourteen-step skincare routine, and all fourteen steps are dust.", "round", "#b4b0b8", "#dcd9e0", "fluff ear:giant eye:dot nose whisk legs"],
["Guinea pig", "Wheek Wendell", "Not from Guinea. Not a pig. Has a very hard time at airports.", "loaf", "#c9854a", "#f7ecd8", "cowlick ear:flop eye:dot nose mouth:oh pat:patches"],
["Hamster", "Cardio Carl", "Has run 9,000 miles without leaving the bedroom. Posts about it like he saw the Alps.", "round", "#f2b866", "#fff4dc", "ear:tiny cheeks:balloon nose whisk sweatband wheel legs"],
["Rabbit", "Cottonbottom Jones", "Raced a tortoise once. Doesn't want to talk about it. Will bring it up within four minutes.", "up h=1 b=.9 leg=.3", "#e8e2da", "#fbf8f2", "ear:drag feet:baguette nose:#f48fb1 whisk tail:pom"],
["Pika", "Bouquet Bob", "Looks romantic, but he's just meal-prepping hay. Eleven marmots have had to be let down gently.", "round", "#b8976e", "#e6d2b0", "ear:round nose whisk prop:bouquet legs"],
["Chimpanzee", "Middle Manager Mitch", "Shares nearly all his DNA with humans and all of his leadership style. Throws things in meetings.", "up h=1 b=1 leg=.5", "#3f342f", "#d8a884", "ear:jug muzzle:big mouth:pout arms:floor"],
["Gorilla", "Big Whisper", "Could bench-press your car. Asks for help opening jam so everyone feels included.", "up b=1.6 h=1 leg=.4", "#33333d", "#8d8f9a", "ear:tiny face:#5a5a66 brow:heavy nose:nostrils silverback fists"],
["Orangutan", "Uncle Rug", "Invented the umbrella using a leaf, never patented it, and sighs loudly whenever it rains.", "up b=1.2 h=1 leg=.4", "#d9661e", "#f0a050", "cheeks:disc shag arms:wide face:#c99070 nose:nostrils"],
["Proboscis monkey", "Sniffles Beaumont", "Perfume tester. Has smelled every store in the mall without leaving the parking lot.", "up b=1.3 h=1 leg=.6", "#d8883a", "#f2c98a", "nose:eggplant ear:round belly tail:thin"],
["Mandrill", "Kaleidoscope Ken", "Fell face-first into a paint store display. Then, embarrassed, sat down.", "up b=1 h=1.1 leg=.5", "#6a5a48", "#e8c04a", "mandrill beard:gold brow:heavy"],
["Snow monkey", "Spa Day Faye", "Got into a hot spring in 2006. Her relatives bring her the mail.", "up b=1 h=1.1 leg=.5", "#c9c2b8", "#f4a6a0", "fur:hood face:#f4a6a0 towel eye:half nose:nostrils"],
["Golden lion tamarin", "Fabulous Florian", "Has a stunt double for his hair. The double has better health insurance than he does.", "up h=1.2 b=.6 leg=.5", "#f08a1d", "#f7b25a", "mane:#e8741a sweep face:#c99070 nose tail:long"],
["Ring-tailed lemur", "Yoga Yvette", "Sits facing the sun every morning with her arms out and says she's \"charging.\" Currently at 40 percent.", "up h=.9 b=.8 leg=.8", "#9a9aa2", "#f4f4f4", "ear:point mask:patches eye:orange nose tail:ringslong arms:out"],
["Aye-aye", "Captain Affirmative", "Agrees to everything because of his name. Is now on nine committees and somehow a godfather twice.", "up h=1 b=.7 leg=.6", "#3f3a44", "#b9a898", "ear:bat teeth witch eye:huge nose finger"],
["Tarsier", "Espresso", "Had one coffee in 2003.", "up h=1.7 b=.35 leg=.3 legw=.4", "#b8905e", "#e0c49a", "ear:point eye:giant mouth:flat"],
["Slow loris", "Fast Eddie", "Nickname from his friends. He got the joke last week.", "up h=1.2 b=.8 leg=.4", "#b8946a", "#e8d4b0", "ear:tiny mask:patches eye:huge hands nose"],
["Pangolin", "Artie Choke", "Goes to every medieval fair in his own armor. Keeps being asked to check it at the door. Can't.", "up b=1.2 h=.8 leg=.3", "#a8763c", "#d8ae72", "scales ear:tiny snout:long tail:thick eye:dot"],
["Armadillo", "Fumble", "Got drafted by a professional football team before anyone noticed he wasn't equipment.", "round", "#b4977a", "#d9c3a6", "ear:long maze eye:dot nose tail:thin legs"],
["Giant anteater", "Dusty Slurps", "Eats 30,000 ants a day and describes himself as \"more of a grazer.\"", "long len=1.2 leg=.7", "#7a6a62", "#d8ccc0", "snout:hose tail:duster tongue:ribbon stripe eye:tiny"],
["Three-toed sloth", "On My Way Otis", "Left for a party in 2018. Another family owns the house now. He's bringing dip.", "up b=.9 h=1 leg=.4", "#8f9a62", "#d8d4a8", "mask:stripes nose mouth:wide arms:scarf claw"],
["Kangaroo", "Pockets McGee", "Runs a delivery service. Everything arrives, and everything arrives shaken.", "up b=1 h=.8 neck=.3 leg=.5 legw=1.8", "#c48a52", "#ecd0a8", "ear:long gloves pouch:stuff tail:roo nose"],
["Koala", "Drowsy Keith", "Sleeps 20 hours a day and spends the other four telling people how tired he is.", "up h=1.2 b=.9 leg=.4", "#9aa0ac", "#e8eaf0", "ear:cloud nose:spoon eye:dot arms:clamp"],
["Wombat", "Sir Cubes", "The only animal that poops cubes. Has a degree in architecture and refuses to see the connection.", "loaf", "#8a6c54", "#b09478", "ear:tiny nose:nostrils legs eye:dot"],
["Tasmanian devil", "Sweetheart", "Runs a daycare. Zero complaints on file, because nobody's been brave enough to file one.", "up h=1.25 b=.8 leg=.4", "#2f2c36", "#f0eee8", "ear:round:#e8483f mouth:jaws fang brow:angry stripe:chest tail:short shag"],
["Quokka", "Say Cheese Louise", "Has photobombed 4,000 vacations. One family has her framed over the fireplace, and not their son.", "up h=1.2 b=.8 leg=.5", "#b8854e", "#ecd4a8", "ear:round cheeks:huge eye:happy mouth:wide nose prop:selfie"],
["Opossum", "Screamin' Eileen", "Plays dead to escape small talk. Has been pronounced at six barbecues.", "up h=1 b=.8 leg=.4", "#a8a6ae", "#f7f5f2", "ear:round muzzle:point nose:#f48fb1 mouth:scream tail:bare"],
["Platypus", "Committee Decision", "Scientists assumed she was a prank. She mailed them a strongly worded egg.", "long len=1 leg=.3", "#7a5236", "#c99a6b", "bill:duck tail:paddle eye:dot feet:web"],
["Echidna", "Backwards Beatrice", "Her footprints always point the wrong way. She's been wanted in Tasmania for years, and they keep searching where she started.", "round", "#5a4638", "#c9a878", "spikes:sharp snout:straw eye:dot legs:back"],
["Human", "Floor Model Todd", "Invented fire, the wheel and the calendar invite. The other animals agree he peaked at fire.", "up h=.85 b=.7 neck=.3 leg=1.6 legw=.55", "#f1c7a3", "#6a8fd0", "hairpatch ear:round prop:phone mouth:flat eye:half"],
["Ostrich", "Not My Problem Nina", "Doesn't bury her head in the sand to hide. She's just checking on something. It's been six years.", "bird leg=1.9 b=.9 neck=1.2", "#4a4450", "#f4b8b0", "fluff eye:huge beak:short"],
["Emu", "General Feathers", "Beat the Australian army in 1932 and still can't get a table without a reservation.", "bird leg=1.6 b=1 neck=1.3", "#8a6a4a", "#6a8ab0", "shag eye:big beak:short crest:wild"],
["Cassowary", "Bouncer Bernadette", "Looked at your ID. Looked at you. Looked at your ID again. It's not happening tonight.", "bird leg=1.1 b=1.1 neck=.9", "#23232e", "#2f7fe0", "crest:helmet wattle feet:dino brow:angry beak:short"],
["Kiwi", "Wingless Wayne", "Finally saved up for a plane ticket. Asked for the window seat and cried the whole way.", "bird leg=.6 b=1 neck=0", "#8a6440", "#c99a6b", "fluff beak:needle eye:tiny nowings"],
["Emperor penguin", "Maître D' Martin", "Stood in a blizzard for two months holding the egg while his wife \"popped out for fish.\"", "bird leg=.2 b=1.2 neck=0", "#22222c", "#fafafa", "tux glow egg beak:pointed"],
["Rockhopper penguin", "Mosh Pit Millie", "Drummer in a band called Krill Everything. They have one song, and it's mostly screaming.", "bird leg=.3 b=1 neck=0", "#22222c", "#fafafa", "tux eye:red crest:side beak:short"],
["Puffin", "Melancholy Magnus", "Looks devastated. Is having a wonderful time. Gave up correcting people years ago.", "bird leg=.3 b=1.1 neck=0", "#22222c", "#fafafa", "tux beak:puffin eye:sad fishes"],
["Albatross", "Bad Landing Lars", "Can fly around the world without stopping. Stopping is the part he never learned.", "bird leg=.3 b=1 neck=0", "#f7f7f2", "#8d95a3", "wing:huge beak:hook eye:dot"],
["Seagull", "Boardwalk Rita", "Runs a protection racket on Pier 9. That's a nice sandwich you've got there. Shame if something happened to it.", "bird leg=.6 b=1 neck=.2", "#f7f7f7", "#b4bcc8", "eye:yellow beak:short fry"],
["Blue-footed booby", "Suede", "Took one dance class and quit his job. His entire flirting strategy is slowly showing people his feet. It works.", "bird leg=.8 b=.9 neck=.4", "#8a6a52", "#f4efe6", "beak:pointed feet:clown"],
["Frigatebird", "Overinflated Oscar", "Puffed himself up to impress a date and got stuck. He attended her wedding as a balloon.", "bird leg=.4 b=.9 neck=.3", "#23232e", "#e8483f", "wing:sleek pouch:red beak:hook pump"],
["Pelican", "Buffet Burt", "Banned from all-you-can-eat places in four states. Never raised his voice. Just opened his mouth.", "bird leg=.5 b=1 neck=.6", "#f4ecdc", "#f2a13a", "beak:pelican eye:dot"],
["Great blue heron", "Patient Percival", "Has stood in the same pond for so long that he's listed as a feature in the real estate brochure.", "bird leg=2 b=.9 neck=1.8", "#7d94ad", "#dfe8f0", "beak:pointed pony eye:half"],
["Flamingo", "Balance Due", "Turned pink from eating shrimp. Tried a month of nachos to see what would happen and now wears long sleeves.", "bird leg=2 b=.9 neck=1.8", "#ff5fa2", "#ffc1da", "beak:flamingo oneleg knot"],
["Shoebill", "Unblinking Edmund", "Won a staring contest against a portrait.", "bird leg=1.3 b=1.1 neck=.4", "#8c939e", "#c9ced6", "beak:clog eye:stare crest:punk"],
["Stork", "Wrong Address Walter", "Forty years of delivering babies with a 71 percent accuracy rate. If your brother seems off, call the number on the tag.", "bird leg=2 b=.9 neck=1", "#fafafa", "#e8483f", "beak:long blanket"],
["Swan", "Evangeline", "Has been booked for 212 weddings and has bitten someone at every one. The photos are stunning.", "bird leg=.1 b=1.1 neck=2", "#fdfdff", "#f2a13a", "beak:swan brow:angry"],
["Canada goose", "Parking Lot Paul", "The only Canadian who has never apologized. Owns a strip-mall parking lot in New Jersey by right of hissing.", "bird leg=.5 b=1.1 neck=1.6", "#8a6a50", "#22222c", "head:#22222c chinstrap beak:flat brow:angry"],
["Mallard duck", "Dr. Bill, Almost", "Dropped out of medical school. Every time he gave a diagnosis, someone called him a quack.", "bird leg=.4 b=1 neck=.5", "#9a7a5a", "#2f9d62", "head:#2f9d62 beak:flat bread feet:web"],
["Mandarin duck", "Too Much Montgomery", "Was told to wear something simple. This is the simple one.", "bird leg=.4 b=1 neck=.3", "#8a5ab0", "#f28c28", "sails beak:short crest:big"],
["Bald eagle", "Justice", "Hollywood dubs over his voice with a hawk. He found out at the premiere, next to his mother.", "bird leg=.4 b=1.3 neck=.3", "#5a3a26", "#fafafa", "head:#fafafa beak:hookbig brow:angry voice"],
["Turkey vulture", "Early Bird Ethel", "First to every potluck, brings nothing, and keeps asking if everyone's \"feeling okay.\"", "bird leg=.5 b=1 neck=.5", "#2b2630", "#c9303c", "head:#c9303c shawl napkin beak:hook"],
["Harpy eagle", "Principal Hargrove", "Ran a school for thirty years without once raising her voice, or blinking.", "bird leg=.7 b=1.2 neck=.2 legw=2", "#6a7080", "#e8eaee", "crest:double eye:stare beak:hook brow:angry"],
["Secretary bird", "Miss Penbrook", "Types 90 words a minute and kicks snakes on her lunch break. HR agrees it's her own time.", "bird leg=2 b=.9 neck=.8", "#c3c9d4", "#22222c", "quills shorts lashes beak:hook"],
["Peregrine falcon", "Overnight Shipping", "Delivers packages at 200 miles an hour, straight down. Nothing fragile has survived. Rated 4.8 stars for speed.", "bird leg=.3 b=.9 neck=0", "#54708c", "#f0e8d8", "goggles wing:pinned beak:hook"],
["Barn owl", "Attic Agnes", "Shrieks in the night like a haunted kettle. The house isn't haunted. She's on the phone with her sister.", "bird leg=.4 b=.9 neck=0", "#d8a86a", "#fdf4e4", "face:heart beak:short"],
["Snowy owl", "Judge Flurry", "Went to law school for the robe. Sentences everyone to \"think about what you did\" and then stares until they do.", "bird leg=.2 b=1.2 neck=0", "#fbfcff", "#d8dee8", "eye:yellow beak:short slippers flecks"],
["Burrowing owl", "Basement Barry", "The only owl afraid of heights. Rents underground and says it's for the school district.", "bird leg=1.5 b=.8 neck=0", "#a8845c", "#efe0c0", "eye:yellow beak:short brow:one flecks"],
["Turkey", "November Norm", "Goes on vacation the same week every year and won't say why. Sends everyone a postcard that Friday.", "bird leg=.6 b=1.2 neck=.4", "#7a4a30", "#d99a42", "fan:patch wattle beak:short"],
["Chicken", "No Comment Connie", "Crossed a road in 1847 for personal reasons and has been hounded by the press ever since.", "bird leg=.3 b=1.1 neck=0", "#fdf6e8", "#e8483f", "comb:small feet:big pocketegg beak:short"],
["Rooster", "Five A.M. Fernando", "Believes the sun comes up because he tells it to. Overslept once, saw daylight, and had to rethink his whole life.", "bird leg=.5 b=1.3 neck=.4", "#c9542c", "#f2b01e", "comb:big wattle fan:tail beak:short mouth:oh"],
["Peacock", "Reginald Showstopper", "His tail has its own dressing room, its own agent, and a rider demanding only blue snacks.", "bird leg=.5 b=.7 neck=.7", "#2f6fd0", "#2f9d78", "fan:peacock crest:pins beak:short"],
["Pigeon", "Frankie Breadcrumbs", "Decorated wartime messenger. These days he works the park, lives on pretzels and gives tourists wrong directions.", "bird leg=.4 b=1.1 neck=.3", "#9a9fae", "#4fb89a", "neckring beak:short oneoff"],
["Kakapo", "Boom Boom Bartholomew", "World's heaviest parrot. Climbs tree. Forgets he can't fly. Leaves tree.", "bird leg=.3 b=1.3 neck=0", "#7fa046", "#d0d89a", "whisk face:disc beak:short flecks wing:tiny"],
["Scarlet macaw", "Spoiler Alert", "Lived with one couple for forty years and knows everything about both of them. Available for hire by either.", "bird leg=.4 b=.9 neck=.2", "#e8342c", "#2f6fd0", "beak:parrot wing:yellow feathertail voice"],
["Cockatoo", "Headbanger Hugh", "Got pulled on stage at a rock concert for his perfect rhythm. Ate the microphone. They called it a farewell tour.", "bird leg=.4 b=1 neck=.1", "#fdfdfd", "#ffd93b", "crest:mohawk beak:parrot fluff"],
["Budgie", "Lloyd", "Has been in a relationship with his mirror for three years. The mirror is seeing other birds.", "bird leg=.4 b=.7 neck=0", "#a6e22e", "#ffe24a", "beak:parrot mirror feathertail"],
["Kea", "Warranty Void", "Has dismantled 90 rental cars in New Zealand and is one hubcap away from having his own.", "bird leg=.5 b=1 neck=.1", "#6f8a42", "#f28c28", "beak:hookbig wiper feet:screw"],
["Roadrunner", "Jaywalk Jay", "A bird with working wings who runs everywhere. Says flying is cheating. Owns eleven pairs of sneakers and has two feet.", "bird leg=1.6 b=.8 neck=.6", "#9a7a58", "#e8dcc0", "flecks crest:punk sweatband feathertail beak:long"],
["Potoo", "Stump", "Disguises himself as a branch to avoid responsibilities. Two teenagers carved their initials in him, and now he's emotionally invested in the relationship.", "bird leg=.1 b=1.2 neck=0", "#8a7258", "#b8a080", "eye:giant mouth:gape bark"],
["Hummingbird", "Decaf", "Took up meditation to slow down. Finished it in four seconds.", "bird leg=.3 b=.7 neck=0", "#1fae7a", "#e8437a", "beak:needle wing:buzz"],
["Toucan", "Topples", "Walked into a bar. Then a door. Then a second bar.", "bird leg=.4 b=.9 neck=.1", "#22222c", "#f7f2d8", "beak:toucan stand"],
["Rhinoceros hornbill", "Double Decker Delphine", "Sealed herself inside a tree for three months so her husband would have to bring her snacks. He thinks it was his idea.", "bird leg=.4 b=1 neck=.3", "#23232e", "#f2b01e", "beak:hornbill lashes feathertail"],
["Kookaburra", "Laugh Track Lou", "Fired from a sitcom for laughing only at the serious parts.", "bird leg=.3 b=.7 neck=0", "#a8805a", "#f4ead4", "head:big beak:thick"],
["Woodpecker", "Migraine Mike", "Knocks on trees all day. Nobody has ever answered. He's starting to take it personally.", "bird leg=.4 b=.9 neck=.8", "#22222c", "#fafafa", "crest:red beak:pointed helmet spring"],
["Raven", "Nevermind", "Hired to say one word at a poetry reading and went off script for ninety minutes.", "bird leg=.4 b=1.1 neck=.2", "#23232e", "#4a4a62", "beak:thick throat pocketstuff"],
["Northern cardinal", "Holiday Card Carlton", "Makes seven figures in greeting cards. In the off-season he does tissue boxes.", "bird leg=.4 b=1 neck=0", "#e0262e", "#a81c28", "crest:point mask:black beak:short twig"],
["American robin", "Up-and-At-'Em Adam", "The early bird. Went to get the worm, got to talking, and now he's the best man at its wedding.", "bird leg=1.1 b=1.1 neck=0", "#6e5a4a", "#f2762a", "belly beak:short worm"],
["Lyrebird", "Soundboard Stuart", "Has answered your phone eleven times. Your dentist thinks he's you, and he's kept every appointment.", "bird leg=.8 b=.8 neck=.3", "#8a6040", "#e8c48a", "fan:lyre beak:pointed voice"],
["Bird-of-paradise", "Interpretive Dance Vance", "Rehearsed one four-minute routine for nine years. She said \"that's nice\" and ate a berry.", "bird leg=.4 b=.9 neck=0", "#22222c", "#22d8d0", "cape beak:short sold"],
["House sparrow", "Extra #4", "Has appeared in 600 movies, always on a wire, never credited.", "bird leg=.4 b=1 neck=0", "#9a6b45", "#e8dcc8", "beak:short flecks"],
["Crocodile", "Weepy Vince", "Cries at movies, weddings and lunch, especially if he knew lunch personally.", "long len=1.3 leg=.3", "#4f8a42", "#cbd880", "jaws:long pat:checks tears:two tail:croc"],
["Alligator", "Swimming Pool Phil", "Keeps turning up in backyard pools across Florida. Says the listing said \"shared.\"", "up b=1.2 h=1 leg=.4", "#3f6a3c", "#c8d090", "snout:shovel floaties towel tail:croc"],
["Gharial", "Tweezers", "Works in the claw machine at the arcade. He is the claw.", "up b=.9 h=.8 leg=.4", "#8a9a5a", "#d0d8a0", "snout:thin knob tail:croc"],
["Komodo dragon", "Bad Breath Bradley", "Tells everyone he breathes fire. Everyone agrees something is coming out.", "long len=1.2 leg=.45", "#9a8a50", "#c8bc80", "tongue:fork wrinkle drool claw tail:croc"],
["Green iguana", "Timber Tina", "Falls out of the tree whenever it drops below 45 degrees. Calls it her winter getaway.", "long len=1 leg=.5", "#9cc23a", "#d8e070", "dewlap spikes:back tail:long eye:half"],
["Chameleon", "Plaid Thad", "Tried to blend in at a Scottish wedding and had to lie down for a week.", "long len=.9 leg=.55", "#6fb04a", "#e8615a", "plaid eye:cone tongue:blower tail:curlbig"],
["Gecko", "Ceiling Stella", "Dropped her tail to get out of an argument. Grew a new one, along with several points she wishes she'd made.", "up h=1.3 b=.7 leg=.4", "#e8c84a", "#fff0b0", "eye:giant toes:velcro pat:spots tail:thick mouth:smirk"],
["Frilled lizard", "Dramatic Entrance", "Throws open his frill, hisses, charges, then sprints away on two legs. This is also how he quit his last job.", "up h=1 b=.6 leg=.7 legw=.5", "#c07a40", "#f2a14a", "frill:umbrella mouth:oh tail:long"],
["Thorny devil", "Decoy Roy", "Keeps a spare head for meetings.", "long len=.8 leg=.4", "#d89a50", "#f2d090", "spikes:foam secondhead tail:thick"],
["Bearded dragon", "Howdy Harold", "Waves at everybody who walks by the pet store. Nobody waves back, so he's decided the whole town is shy.", "loaf", "#d8a060", "#2b2b33", "chin:black spikes:side arm:wave tail:thick legs"],
["Basilisk lizard", "Wet Socks", "Can run on water as long as he never stops to think about it. Handles his taxes the same way.", "up h=.9 b=.6 leg=.9", "#6cc84a", "#2f6fd0", "feet:flipper eye:panic crest:fin satin tail:long"],
["Horned lizard", "No Surprises Norris", "Squirts blood from his eyes when startled. The office no longer does surprise parties.", "loaf", "#c08a5a", "#8a5a3a", "spikes:side brow:angry yarn legs mouth:frown"],
["Tuatara", "Third Eye Thelma", "Last of a family that goes back 200 million years. Remembers when this was all Pangaea and the parking was better.", "long len=1.1 leg=.45", "#7a8a62", "#c0c8a0", "spikes:back thirdeye tail:thick mouth:flat"],
["Anaconda", "Squeeze", "Describes himself as a hugger. Nobody has ever been the first to let go.", "snake coils=3", "#6f7a30", "#b8b860", "pat:spots eye:happy hug"],
["King cobra", "Jazz Flute Jules", "Season ticket holder at the jazz club. Can't really hear the flute. He's there for the elbows.", "snake coils=2 tall=1", "#8a6a30", "#f2d878", "hood eye:half music tongue:fork"],
["Rattlesnake", "Maraca Monica", "Gives a polite warning before everything, including lane changes, birthday toasts and the word \"actually.\"", "snake coils=3", "#c8a46a", "#6a4a2a", "pat:diamond maraca mouth:wide"],
["Ball python", "Not Home", "Curls into a ball when he's nervous. Got nervous at the factory.", "snake coils=4 nohead=1", "#6a4a2a", "#d8b070", "pat:patches nohead"],
["Sea turtle", "Long Haul Loretta", "Swam 8,000 miles to nest on the exact beach where she was born. It's a hotel now. She used the lobby.", "turtle", "#5a9a62", "#8a7a40", "flip:leaf barnacles eye:tired"],
["Giant tortoise", "Young Timothy", "Just turned 190 and still gets carded.", "turtle", "#9a8a70", "#8a6a3a", "wrinkle blanket mouth:toothless"],
["Snapping turtle", "Grudge", "Bit a broom in 1998 and is still holding on, out of principle.", "turtle", "#6a7a4a", "#5a5030", "beak:hooked spikes:shell tail:saw brow:angry magnet"],
["Bullfrog", "Baritone Barnaby", "Sings all night in the pond. The neighbors signed a petition. He had it framed as a fan letter.", "up h=1.4 b=.8 leg=.4", "#6a9a3a", "#e8e0a0", "mouth:huge frogfeet eye:huge"],
["Red-eyed tree frog", "Up All Night Dwight", "Sleeps through every meeting, then snaps his eyes open and says \"great point.\" He's been promoted twice.", "up h=1.1 b=.7 leg=.6", "#4cdc3c", "#2f7fe0", "eye:redtop toes:orange mouth:wide"],
["Poison dart frog", "Candy", "Wears bright blue as a deadly warning. Everyone says \"cute outfit.\" She's considering a sign.", "up h=1 b=.7 leg=.5", "#1f8cff", "#22222c", "eye:dot pat:spots frogfeet"],
["Cane toad", "Invited Once Irving", "Flown to Australia in 1935 to eat some beetles. Didn't eat the beetles. Stayed, and sent for 200 million relatives.", "up h=1.2 b=1.2 leg=.3", "#9a8a60", "#d8cc98", "eye:bags lumps frogfeet mouth:frown"],
["Glass frog", "Transparent Trisha", "Can't keep a secret because you can see it. Terrible at poker, wonderful in couples counseling.", "up h=1.1 b=.9 leg=.5", "#b8ecb0", "#e8fbe4", "eye:big frogfeet"],
["Axolotl", "Forever Young Felicia", "Never technically grew up. Can regrow an arm, a leg and part of her brain, and is still on her parents' phone plan.", "up h=1.3 b=.7 leg=.4", "#ffb0c4", "#ff6f9c", "gills:headphone mouth:wide eye:dot tail:fin"],
["Fire salamander", "Fireproof Frank", "Read an old legend that salamanders can walk through fire. Believed it for exactly one campfire.", "up h=1 b=.9 leg=.4", "#22222c", "#ffd93b", "pat:patches eye:big tail:thick"],
["Hellbender", "Lenny", "The locals call him \"snot otter,\" \"devil dog\" and \"old lasagna sides.\" He has asked for \"Lenny\" several times.", "long len=1.2 leg=.25", "#7a5a3a", "#9a7a54", "wrinkle frillside eye:tiny tail:paddle"],
["Olm", "Blindfold Blanche", "Sat in the same spot in a cave for seven years. Friends say she's hard to buy for.", "long len=1.4 leg=.45", "#ffd0d4", "#e8483f", "noeyes gills:frill tail:fin mouth:flat"],
["Caecilian", "Which End Gwen", "Not a worm, not a snake, and facing the wrong way in every family photo.", "snake coils=2 tube=1", "#8a7a9a", "#b0a4c0", "rings tag"],
["Great white shark", "Theme Music", "Can't go anywhere without two cellos starting up. He only wanted to swim laps.", "fish shape=sleek", "#8a9aac", "#f4f6f8", "fin:tall teeth:rows eye:tiny tail:shark"],
["Hammerhead shark", "Sledge", "Got hired as a carpenter on looks alone. He's four houses in and it's too late to say anything.", "fish shape=hammer", "#8c9aa8", "#e8ecf0", "fin:tall tail:shark mouth:wobble"],
["Whale shark", "Polka Dot Dot", "Biggest fish in the sea, eats only crumbs. When everyone screams \"SHARK,\" she turns around to look too.", "fish shape=big", "#4a6a8a", "#dce8f0", "pat:dots mouth:huge tail:shark fin:curve eye:dot"],
["Goblin shark", "Awkward Lunge Luther", "His jaw launches out of his face when he eats. He mostly suggests movies.", "fish shape=sleek", "#ff9ec0", "#ffd0e0", "nose:blade jaw:slide tail:shark fin:curve"],
["Greenland shark", "Old Man Gunnar", "Is about 390 years old. Still waiting to see if this \"electricity\" thing catches on.", "fish shape=round", "#8d9296", "#c0c4c8", "eye:cloudy dust tail:shark fin:curve lumps"],
["Manta ray", "Understudy", "Has the cape. Has the entrance. Has been waiting eleven years for a superhero to call in sick.", "ray kind=manta", "#23232e", "#f0f0f4", "scrolls freckles"],
["Stingray", "Flapjack Jill", "Works the petting tank at the aquarium. Eighty thousand children have touched her forehead, and she remembers the sticky ones.", "ray kind=sting", "#b09070", "#e8d8c0", "eye:top barb"],
["Sawfish", "Some Assembly", "Loves helping friends with furniture. Your one table is now a set of nine.", "fish shape=sleek", "#8aa0b0", "#e0e8ee", "nose:saw tail:shark fin:tall"],
["Coelacanth", "Not Dead Fred", "Was declared extinct for 66 million years, then turned up in a fishing net in 1938 asking what he'd missed.", "fish shape=round", "#2f5fa8", "#e8f0ff", "flip:arm blotches label tail:fan fin:curve"],
["Electric eel", "Outlet Otto", "Powers his entire river. Gets no thanks, no pay and no hugs, especially no hugs.", "snake coils=2 tube=1", "#8a8f98", "#c8ccd4", "plug mouth:grin crackle"],
["Moray eel", "Mouthbreather Maureen", "Looks furious but she's only breathing. Strangers keep apologizing to her, and she keeps accepting.", "snake coils=1 tall=1", "#4a9a42", "#8a7a6a", "cave mouth:oh eye:dot"],
["Goldfish", "Hello Again", "Lives in a castle. Finds out every three seconds and is thrilled.", "fish shape=round", "#ff8a1f", "#ffc070", "tail:veil eye:giant mouth:oh fin:curve"],
["Piranha", "Nibbles", "Goes to dinner in a party of 200. They always leave the table, but only the legs of it.", "fish shape=round", "#8a98a4", "#e0342c", "underbite belly fin:spiky tail:fan brow:angry"],
["Catfish", "Totally Vanessa", "Told everyone online she was a swordfish. Finally met her match in person. He was also a catfish. They're very happy.", "fish shape=sleek", "#8a7a66", "#d8ccb4", "mouth:huge whisk:ribbon photo tail:fan fin:curve"],
["Salmon", "Upstream Upton", "Swam 900 miles the wrong way up a river to see his hometown, then remembered why he left.", "fish shape=leap", "#c8b8c0", "#ff8f86", "jaw:hook brow:angry tail:fork fin:curve"],
["Anglerfish", "Night-Light Nora", "Her husband attached himself to her side and stopped doing anything at all. She says it was a gradual change.", "fish shape=round", "#4a3a62", "#8a6aa0", "lamp teeth:rows tail:fan fin:spiky"],
["Seahorse", "Father Figure Finn", "Gave birth to 1,500 kids last spring. Can't remember a single name, so they're all \"champ.\"", "seahorse", "#ffc13a", "#ff8a5a", "crown pouch"],
["Leafy seadragon", "Side Salad Sally", "Her seaweed disguise is so good that she's been served twice.", "seahorse", "#9ac23a", "#d8a02a", "leaves"],
["Lionfish", "Vegas Valentina", "Came to the Caribbean for a two-week residency in the '80s and never left. The locals are furious. The show is incredible.", "fish shape=round", "#c4483a", "#f8e0d0", "pat:stripes fringe spines tail:veil"],
["Pufferfish", "Deep Breaths", "Blows up over small things. Someone said \"we need to talk\" and he had to be cut out of the doorway.", "fish shape=ball", "#f2c94c", "#fff2c0", "spikes:ball mouth:oh tail:fan"],
["Ocean sunfish", "Unfinished Ulysses", "The designer went to lunch and shipping picked him up early. He weighs two tons and feels complete.", "fish shape=sunfish", "#a8b4c0", "#f4a090", "mouth:oh eye:dot sunburn"],
["Clownfish", "Open Mic Morty", "Has done the same five minutes of jokes on the reef for years. The anemone is a tough crowd. It stings.", "fish shape=round", "#ff7a1a", "#ffffff", "pat:bands nose:red tail:fan fin:curve"],
["Swordfish", "En Garde Etienne", "Challenged a submarine to a duel. Both sides claim victory. Only one of them needed a patch.", "fish shape=sleek", "#24407a", "#d8e0ee", "nose:sword hat:feather tail:moon fin:tall"],
["Oarfish", "Omen", "Legend says he appears before a disaster. He's just lost, but every time he asks for directions, people run.", "snake coils=2 tube=1 wide=.8", "#c8d0dc", "#e8342c", "headdress eye:big"],
["Blobfish", "Glorious Steve", "Looks perfectly normal 3,000 feet down. Took one bad photo at the surface, and it's been his picture everywhere since.", "round", "#f2a8b4", "#f8c4cc", "nose:melt mouth:frown eye:dot"],
["Flying fish", "Layover Lance", "Has 40,000 frequent flyer miles and has never been higher than four feet.", "fish shape=sleek", "#a8c0d4", "#e8f0f8", "wing:satin scarf goggles2 tail:fork ticket"],
["Mudskipper", "Gap Year Gabe", "A fish trying out land for a year. His parents are supportive but keep mailing him brochures for water.", "up h=1.1 b=.8 leg=.1", "#8a7a56", "#c8b888", "eye:huge mud tail:fin mouth:wide"],
["Betta fish", "Fight Me Philippe", "Picks fights with his own reflection. His record is 0 wins, 0 losses and 4,112 draws.", "fish shape=round", "#6a2fb0", "#9a5ae0", "tail:gown fin:gown brow:angry mouth:frown"],
["Flounder", "Sideways Cy", "One of his eyes moved across his face when he was a kid. He says it saw something better over there.", "fish shape=flat", "#b8966a", "#d8c09a", "eyes:oneside pat:spots"],
["Honey bee", "Overtime Olive", "Made one-twelfth of a teaspoon of honey in her entire career. They gave her a very small mug.", "bug wings=bee", "#ffc93c", "#22222c", "stripes pollen stinger"],
["Bumblebee", "Turbulence", "Read an article saying bees shouldn't be able to fly. Was flying at the time. Landed and called a lawyer.", "bug wings=tiny", "#d8ee3a", "#22222c", "stripes sweater"],
["Wasp", "Picnic Patricia", "Has never been invited to a picnic and has never missed one.", "bug wings=bee", "#ffd21a", "#22222c", "stripes waist brow:bolt soda stinger:sharp"],
["Leafcutter ant", "Heavy Lift Leif", "Employee of the month, along with all eight million of his coworkers. It's a very long plaque.", "bug wings=none", "#6a3a26", "#5ac84a", "bigleaf"],
["Monarch butterfly", "Snowbird Nadine", "Flies 3,000 miles to Mexico for the winter and makes her great-grandchildren do the drive back.", "bug wings=butterfly", "#ff8a1f", "#22222c", "suitcase"],
["Caterpillar", "Big Changes Chip", "Told everyone he was \"working on himself.\" Got in a sleeping bag, turned into soup, and came out with wings and a podcast.", "many seg=11", "#8ccc3a", "#e8c84a", "x"],
["Luna moth", "Hangry Helena", "Grew up, got gorgeous, and discovered adults don't come with mouths. Has been trying to order lunch for five days.", "bug wings=moth", "#c8f0c0", "#8a6ab0", "nomouth feelers:feather"],
["Ladybug", "Gentleman Leonard", "Has explained that he's a Leonard at every party for nine years.", "bug wings=shell", "#e8342c", "#22222c", "dots"],
["Dung beetle", "Sphere Enthusiast Stan", "Can navigate by the light of the Milky Way. Uses this incredible gift to move poop.", "bug wings=shell", "#2a2a38", "#8a5a36", "pompom"],
["Rhinoceros beetle", "Gym Selfie Jim", "Can lift 850 times his own weight. Has mentioned it 851 times.", "bug wings=shell", "#4a3a2a", "#8a7a50", "horn:opener"],
["Firefly", "Left Blinker Lorraine", "Has been signaling a left turn since June.", "bug wings=bee", "#7a5236", "#d8ff5a", "glow"],
["Housefly", "Scheming Shane", "Rubs his hands together over an evil plan. Lands on the potato salad. That was the plan.", "bug wings=bee", "#4a4a58", "#c9303c", "eye:disco rub"],
["Mosquito", "Whiny Winona", "The blood is just an excuse. She mostly wants someone to talk to, right by the ear, all night.", "bug wings=bee", "#7a7480", "#b0a8b8", "legs:thin nose:straw"],
["Dragonfly", "Chopper Cheryl", "Got her pilot's license after 300 million years of flying without one. Failed the written test twice.", "bug wings=dragon", "#2fb0c8", "#e879b8", "eye:wrap longbody"],
["Cricket", "Awkward Silence", "Comedy clubs hire him to fill the gap after bad jokes. Works every night. Just bought a boat.", "bug wings=none", "#5a4a2a", "#22222c", "legs:jump coat violin"],
["Grasshopper", "Impulse Decision", "Leaps first, looks second. Currently lives in a salad bar in Toledo.", "bug wings=none", "#9ae03a", "#5a9a2a", "legs:jump springs"],
["Praying mantis", "Dinner Date Dolores", "Excellent cook, great conversation. Nobody has ever had a second date with her.", "bug wings=none", "#6cc44a", "#b8e070", "head:triangle longbody"],
["Stick insect", "Branch Manager", "Runs the downtown bank. In nine years, nobody at the bank has seen him.", "stick", "#8a6440", "#6a4a2c", "x"],
["Cockroach", "Everlasting Earl", "Survived the asteroid, the ice age and a shoe in 1994. He only wants to talk about the shoe.", "bug wings=shell", "#8a3a20", "#5a2414", "feelers:long suitcase"],
["Termite", "Open Concept Olga", "Home renovator. Takes out the wall between the kitchen and living room, then the kitchen, then the living room.", "bug wings=none", "#f4e4c4", "#ff8a1f", "jaws block"],
["Cicada", "Seventeen Years Sean", "Spent 17 years underground writing a speech. The speech was \"AAAAAAAAA.\" The other cicadas wept.", "bug wings=moth", "#5a6a42", "#c8e0e8", "eye:red molt"],
["Stink bug", "Eau de Gary", "Launched his own fragrance. Cleared the launch.", "bug wings=shell", "#8a6a46", "#a8885c", "shield"],
["Flea", "Ringmaster Rosalind", "Retired from the circus and moved onto a senior greyhound. Says the neighborhood is quiet and the heating's included.", "bug wings=none", "#8a3a2a", "#b05a3a", "legs:jump brow:angry"],
["Tarantula", "Fuzzy Boots Barbara", "Owns eight boots and can never find the eighth. Has been running late since spring.", "spider", "#6a4a3a", "#f48fb1", "fuzz eyes:eight toes:pink"],
["Black widow", "Madame Inheritance", "Married eleven times. The florist gives her a punch card.", "spider", "#1f1f2a", "#e8342c", "hourglass veil"],
["Jumping spider", "High Five Clive", "Waves when he's happy and waves when he's furious. His apology and his threat are the same dance.", "spider", "#4a4450", "#f7b0c0", "eyes:jump fuzz highfive"],
["Daddy longlegs", "Father Stilts", "Not a spider and not a dad. Gets a card every June and has never corrected anyone.", "spider legs=long", "#6a3a3a", "#8a5a4a", "tiny"],
["Scorpion", "Nightclub Nigel", "Found out he glows under UV light at a laser tag place. Hasn't been home since.", "scorpion", "#5a4a8a", "#4af0c0", "x"],
["Tick", "Clingy Claire", "Said she was just passing through. That was four days and one sock ago.", "bug wings=none", "#8a5a50", "#b08070", "x"],
["Dust mite", "Roommate Randall", "Has shared your pillow for eleven years. Knows you drool. Has never told a soul, except the other two million.", "bug wings=none", "#e0e8c8", "#c8d4a8", "claws"],
["Centipede", "Shoe Budget Sherri", "Never had 100 legs and is tired of the assumption. Buys shoes wholesale and still ends up one short.", "many seg=10", "#d8362c", "#f28c28", "label"],
["Millipede", "Stadium Wave Abe", "Does the wave by himself at baseball games. The crowd hates how good he is.", "coil", "#22222c", "#ff8a5a", "x"],
["Lobster", "Market Price", "Won't tell anyone what he's worth. Just says \"market price\" and winks.", "crab kind=lobster", "#e0342c", "#f2c94c", "bands bigclaw"],
["Crab", "Sidestep Suzanne", "Ran for city council and never gave a straight answer. Won in a landslide, which she then avoided by going around it.", "crab kind=crab", "#f26a3a", "#ffd0a0", "stalks"],
["Hermit crab", "Real Estate Ramona", "Has moved nine times this year. Always says it's the last one. Always takes the light fixtures.", "crab kind=hermit", "#f28c5a", "#8ac8d8", "stalks"],
["Coconut crab", "Repo Ron", "Takes shoes, pots and anything left outside a tent. Says he's holding them for a friend. The friend has not come forward.", "crab kind=crab", "#4a5ab8", "#8a6ac8", "coconut bigclaw"],
["Japanese spider crab", "Legroom", "Books the whole row on every flight. Still reclines.", "crab kind=spider", "#f28a62", "#ffd0b0", "stalks"],
["Mantis shrimp", "Knockout Nellie", "Sees colors you can't imagine and punches so fast the water boils. Was asked to leave a paint-and-sip night for both reasons.", "crab kind=mantis", "#2fb89a", "#e8437a", "stalks"],
["Shrimp", "Big Shot Benny", "Will only answer to \"jumbo.\"", "shrimp", "#ff9a8a", "#ffc8bc", "glass brow:angry"],
["Krill", "One of Many Manny", "Lives with 400 trillion relatives. Would like the bathroom to himself just once.", "shrimp", "#ffc0b4", "#ffe8e0", "clear eye:worried"],
["Barnacle", "Attached Ashley", "Glued her head to a boat as a teenager and has told people she \"travels for work\" ever since.", "barnacle", "#c8b89a", "#e8785a", "x"],
["Pill bug", "Meeting Adjourned", "Rolls into a ball whenever anyone says \"quick question.\" Has not been assigned a task since 2017.", "round", "#8d929c", "#a8aeb8", "rolls eye:dot mouth:frown legs:many"],
["Horseshoe crab", "Vintage Vivian", "Hasn't updated her look in 445 million years. It's come back in style twice.", "horseshoe", "#7a7048", "#9a9060", "x"],
["Octopus", "Escape Room Esther", "Let herself out of her tank, crossed the hall, ate the crabs, went home and put the lid back on. The crabs' family has questions.", "octo", "#e86a8a", "#ffc0d0", "objects hearts bighead"],
["Giant squid", "Camera Shy Clyde", "Dodged every camera on Earth until 2004. Blinked.", "octo", "#d8584a", "#f4a090", "tall eye:giant mouth:oh"],
["Cuttlefish", "Wardrobe Change Chase", "Changes outfits forty times a minute and still says he has nothing to wear.", "octo", "#a88ac8", "#4ac8b8", "skirt eye:w pat:shift"],
["Nautilus", "Retro Rupert", "Still drives the submarine his family bought 500 million years ago. Only goes backward. Won't hear a word against it.", "octo", "#f7e8cc", "#c9542c", "shellspiral squint many"],
["Vampire squid", "Gothic Gwendolyn", "Not a vampire. Not a squid. Eats falling crumbs in total darkness and writes poetry about it.", "octo", "#7a1f38", "#4ac8ff", "cloak eye:glow spikes:fluff"],
["Garden snail", "Rush Hour Randy", "Works from home. Drives to work in home. Got stuck in traffic in home.", "snail", "#c8d870", "#c98a4a", "trail"],
["Banana slug", "Potassium", "Got packed in a school lunch once. Everyone involved grew as a person.", "slug", "#ffe24a", "#8a6a2a", "banana"],
["Giant clam", "Tight-Lipped Tabitha", "Has a secret. Is ready to open up about it sometime in the next 60 to 90 years.", "clam kind=giant", "#c8b890", "#1fa8ff", "x"],
["Oyster", "Irritated Iris", "Got so annoyed at a grain of sand that it turned into jewelry. Her therapist wears it.", "clam kind=oyster", "#8a8a92", "#fbe8f0", "pearl"],
["Scallop", "Eyewitness Irene", "Saw the whole thing with all 200 eyes. When police asked questions, she clapped her way out of the room.", "clam kind=scallop", "#ff9a7a", "#ffd8c8", "manyeyes"],
["Jellyfish", "No Thoughts Nolan", "Has gotten by for 500 million years without a brain. Just got tenure.", "jelly", "#d8ecfa", "#a8c8f0", "noface"],
["Portuguese man o' war", "Group Project", "Is actually a whole colony pretending to be one animal. Only one of them is doing any work.", "jelly", "#7ab0ff", "#ff8ac8", "warning"],
["Sea anemone", "Frenemone", "Stings everyone except one clownfish, who tells her jokes all day. She's reconsidering the arrangement.", "anemone", "#e8689a", "#ffa8c8", "x"],
["Brain coral", "Valedictorian Val", "Shaped like a brain, doesn't have one, got into four universities.", "round", "#f2a8a0", "#d8706a", "maze eye:dot mouth:flat"],
["Starfish", "Gold Star Gladys", "Lost an arm and grew a new one. The arm grew a new Gladys. They share a birthday and a car.", "star", "#ff8a4a", "#ffc080", "x"],
["Sea urchin", "Barefoot Regret", "Has met thousands of tourists, all of them suddenly.", "round", "#8a4ab8", "#a870d0", "spikes:soft mouth:oh"],
["Sand dollar", "Small Change Chet", "Tried to buy a soda with himself.", "round", "#e8d0a0", "#b8985a", "dollar eye:dot mouth:frown"],
["Sea cucumber", "TMI Timmy", "Ejects his internal organs when he's stressed. Has never been asked to stay late.", "slug", "#b86a50", "#e8a080", "lumps guts"],
["Earthworm", "Sidewalk Sue", "Comes out every time it rains, gets stranded on the driveway, and says the same thing: \"It looked shorter.\"", "worm", "#f29aa8", "#ffd93b", "saddle raincoat noeyes"],
["Leech", "Nurse Practitioner Nick", "Practiced medicine for 2,000 years with exactly one treatment. Somehow still in network.", "slug", "#6a7a32", "#a8b860", "suckers"],
["Tapeworm", "Plus One", "Comes to every dinner you go to. Has never once offered to pay.", "worm ribbon=1", "#f4ead4", "#d8c8a8", "hookmouth"],
["Tardigrade", "Indestructible Debbie", "Survived outer space, boiling and thirty years in a freezer. Got a paper cut Monday and won't stop talking about it.", "round", "#b8c8a0", "#d8e0c4", "wrinkle snout:vac legs:eight eye:dot"],
["Sea sponge", "Good Listener", "Has sat in one spot for 2,000 years letting everything pass right through her. Fully booked as a counselor.", "vase", "#a878c8", "#7a4a9a", "noface"],
["Tyrannosaurus rex", "Short-Arms Sheldon", "Ruled the Earth for two million years and never once put on his own sunscreen.", "up h=1.6 b=.9 leg=.6 legw=1.3", "#6a9a4a", "#d8d890", "mouth:jaws arms:tiny tail:croc brow:angry"],
["Triceratops", "Coat Rack Colleen", "Goes to every party, and by nine o'clock she's wearing everyone's jackets.", "up h=1.3 b=.9 leg=.4", "#c8a04a", "#e8d090", "frill:solid horn:triple beak:short eye:dot"],
["Velociraptor", "Actual Size Andre", "Posed for a photo next to his own movie poster and came up to its knee.", "up h=.9 b=.8 leg=.9", "#c87a3a", "#f2d8a0", "fluff claw:toe brow:angry mouth:grin tail:duster"],
["Stegosaurus", "One Thought Theo", "The thought is \"leaf.\" He's been working on it since the Jurassic, and he's close.", "long len=1.1 leg=.5", "#6a9a62", "#e8615a", "plates tail:spike smallhead eye:dot"],
["Brachiosaurus", "Weather Up There Wendy", "Got asked \"how's the weather up there\" once and answered honestly for six hours. She's now on Channel 7.", "up h=.55 b=1.3 neck=3 leg=.6 legw=1.5", "#7aa8b8", "#c8e0e4", "eye:dot mouth:smile tail:long"],
["Spinosaurus", "Redesign Ricardo", "Scientists have changed his entire body at least four times. He finds out what he looks like from magazines.", "up h=1 b=1 leg=.6", "#4a8a7a", "#e8884a", "sail snout:shovel tail:fin goggles2"],
["Ankylosaurus", "Fragile", "Named by the shipping department after he went through the side of the third van.", "long len=1.2 leg=.35", "#a8885a", "#d8c090", "quilt tail:club beak:short brow:angry spikes:side"],
["Pachycephalosaurus", "Headbutt Hubert", "Invented an alternative to the handshake. It didn't catch on, but it did leave a mark.", "up h=1.2 b=.8 leg=.6", "#8a9a52", "#e0c88a", "crest:helmet mouth:smile eye:dot tail:long"],
["Parasaurolophus", "Brass Section Bess", "Sneezed once in a quiet forest and was offered a record deal.", "up h=1 b=1 neck=.4 leg=.6", "#5aa88a", "#f2b04a", "crest:tube eye:big tail:long"],
["Therizinosaurus", "Salad Tongs", "The scariest hands in history. Strict vegetarian. Used them entirely on lunch.", "up h=.7 b=1.5 neck=1 leg=.6", "#8a6a52", "#e8d4b0", "fluff scissor beak:short eye:worried"],
["Carnotaurus", "Runner-Up", "Finally beat T. rex at something: worse arms. T. rex sent a fruit basket. He can't open it.", "up h=1.2 b=1 leg=.7", "#c4503a", "#e8a080", "horn:devil wrinkle arms:tiny nose:nostrils mouth:frown tail:croc"],
["Oviraptor", "Wrongfully Accused Wanda", "Her name means \"egg thief.\" They were her own eggs. The lawsuit is now in its 102nd year.", "bird leg=.8 b=1.1 neck=.4", "#c8b060", "#6a5ad0", "beak:parrot fluff nest sign"],
["Archaeopteryx", "Career Change Corey", "Was a dinosaur, wanted to try being a bird. Jumped off a branch and told everyone the landing was on purpose.", "bird leg=.7 b=.9 neck=.3", "#3a3a4a", "#8aa862", "feathertail teeth:rows crest:wild wing:claw"],
["Pteranodon", "Not a Dinosaur Dinah", "Will correct you immediately. Has ended two birthday parties this way.", "bird leg=.4 b=1 neck=.3", "#b88a62", "#e8c8a0", "wing:huge crest:back beak:long"],
["Quetzalcoatlus", "Spellcheck", "Nobody has ever gotten her name right on a coffee cup. The closest was \"Ketchup Allison.\"", "bird leg=1.8 b=1 neck=1.8", "#d8c8a8", "#8a6a9a", "wing:huge beak:board"],
["Elasmosaurus", "Mis-Assembled Melissa", "The first scientist to put her together stuck the head on the tail. She went along with it to be polite.", "long len=1 leg=.3", "#4a7aa8", "#c0dcec", "neckelbow flippers pebbles"],
["Mosasaurus", "Cannonball Connor", "Banned from the community pool for running. He doesn't have legs. It was the lifeguard thing.", "fish shape=sleek", "#3f7a6a", "#d0e8d0", "teeth:rows flip:arm tail:shark"],
["Titanoboa", "Sectional Cecil", "Swallowed a crocodile whole, unbuttoned his pants, and remembered he doesn't have pants.", "snake coils=4 wide=1.3", "#5a6a3a", "#a89a50", "pat:patches eye:half box"],
["Dimetrodon", "Distant Cousin Vern", "Sick of being called a dinosaur. He's actually from your side of the family, and yes, he's expecting a birthday card.", "long len=1 leg=.45", "#a86a42", "#f2a14a", "sail mouth:grin tail:long"],
["Woolly mammoth", "Overdressed Ingmar", "Wore a fur coat straight through the end of the Ice Age and refused to admit he was warm.", "up b=1.6 h=1.1 leg=.4 legw=1.4", "#6a3f26", "#8a5a3a", "tusk:loop trunk:long ear:tiny shag"],
["Saber-toothed cat", "Soup Only Sabrina", "The most fearsome teeth of the Ice Age. Can't eat a sandwich, can't whistle, can't say \"sassafras.\"", "up h=1.3 b=1 leg=.5", "#d8a860", "#f8e8c0", "ear:point muzzle nose:#f48fb1 fang:saber whisk tail:short fluff"],
["Giant ground sloth", "Avocado Avery", "Swallowed avocados whole and planted the pits by accident. Believes he's owed royalties on all toast.", "sit", "#8a6a48", "#c8a87c", "claw:rake eye:half nose mouth:smile"],
["Glyptodon", "Compact Model Carla", "Same size as a small car, better mileage, same resale value. Still got towed.", "loaf", "#9a8a68", "#d8c49c", "grille legs eye:dot"],
["Irish elk", "Doorway Declan", "Hasn't been indoors since 9000 B.C. Tells people he's \"more of an outdoor guy.\"", "up h=.8 b=1 leg=1.2 legw=.55", "#8a6240", "#d8b88c", "horn:giantantler muzzle nose ear:flop"],
["Gigantopithecus", "Not Bigfoot Boyd", "Keeps getting Bigfoot's mail. Has started answering it.", "sit", "#5a4030", "#b08a6a", "shag face:#b08a6a brow:heavy nose:nostrils ear:tiny"],
["Giant beaver", "Overkill Kyle", "Built a dam so big it's now Ohio.", "up b=1.6 h=1.1 leg=.4", "#7a4a30", "#b88a5c", "ear:round teeth:shovel tail:waffle nose"],
["Terror bird", "Nugget", "Hunted horses for breakfast. Somebody named her Nugget, and nobody will admit who.", "bird leg=1.6 b=1.2 neck=.8", "#a8643a", "#e8b050", "beak:axe brow:angry"],
["Giant moa", "Drumstick Doris", "Put \"N/A\" for arms on a medical form and the doctor just nodded.", "bird leg=1.6 b=1.3 neck=2", "#8a6a4a", "#c8a878", "shag nowings beak:short"],
["Dodo", "Too Nice Bryce", "Walked right up to the first sailors and introduced himself. Wrong crowd.", "bird leg=.4 b=1.3 neck=.2", "#9aa0ac", "#f2d890", "beak:hookbig wing:tiny eye:big feathertail"],
["Great auk", "Trademark Tilda", "She was the first bird ever called a penguin. The ones down south took the name, the look and all the merchandise.", "bird leg=.3 b=1.2 neck=0", "#22222c", "#fafafa", "tux eyepatches beak:thick brow:angry"],
["Passenger pigeon", "Crowd Size Clarence", "Used to go out to eat with three billion friends. It took nine years to split the check.", "bird leg=.4 b=1 neck=.3", "#6a8ab0", "#ffb090", "belly beak:short feathertail"],
["Quagga", "Low Toner", "The printer ran out halfway through, and they shipped him anyway.", "up b=1.2 h=1 leg=.9", "#a8764a", "#f2e8d8", "ear:point halfstripes mohawk muzzle:big tail:tuft"],
["Thylacine", "Part-Time Tiger Tess", "Every few years a man with a blurry camera swears he saw her. She smudges the lens herself.", "up b=1.1 h=1 leg=.8", "#c89a5a", "#ecd4a0", "ear:point hipstripes muzzle nose mouth:jaws tail:roo"],
["Steller's sea cow", "Crosstown Beverly", "Thirty feet long, no teeth, loved everybody. The first review of her was \"delicious,\" and that hurt.", "loaf", "#8a8684", "#b4b0ac", "wrinkle nose:nostrils flippers eye:dot"],
["Megalodon", "Baby Teeth", "Lost 40,000 teeth over his lifetime and put the tooth fairy into bankruptcy.", "fish shape=big", "#6a7a8a", "#e8ecf0", "teeth:rows zipbelly fin:tall tail:shark eye:dot"],
["Dunkleosteus", "Can Opener", "Had no teeth, just a sharpened face. His dentist looks forward to the quiet afternoon.", "fish shape=round", "#7a6a52", "#c8b890", "armorface jaw:staple tail:fork"],
["Helicoprion", "Pizza Cutter", "Born with a pizza cutter in his mouth 270 million years before pizza. Story of his life.", "fish shape=sleek", "#8a9098", "#c8ccd4", "sawjaw tail:shark fin:tall"],
["Trilobite", "Collectible Colin", "Ran the oceans for 270 million years. Now he's $12.99 in the museum gift shop, next to the astronaut ice cream.", "trilobite", "#9a7a4a", "#c8a870", "x"],
["Anomalocaris", "Triple Dip Skip", "Scientists found his arms, mouth and body separately and named three different animals. He collected three paychecks.", "anomalo", "#d8683a", "#f2a870", "x"],
["Hallucigenia", "Right Way Up Ray", "Spent years in textbooks upside down and backward. Found out at his own museum opening.", "halluci", "#c87a9a", "#8a4a6a", "x"],
["Ammonite", "Spiral Sybil", "Has been spiraling since the Devonian. She's fine. It's a look.", "ammonite", "#e8b888", "#c9764a", "x"],
["Meganeura", "Personal Space Stacy", "Hovers four inches from your face and asks if you're going to finish that.", "bug wings=dragon", "#4a8a5a", "#a8d8c8", "longbody crib"],
["Arthropleura", "Carpool Lane Lorna", "Long enough to use the carpool lane alone. Won the court case and everything.", "many seg=9", "#8a5a3a", "#d89a6a", "quilt"],
["Tully monster", "Unsolved Ursula", "Official state fossil of Illinois. Nobody can agree on what she is, so she checks \"other\" on every form.", "tully", "#a8b890", "#d8c8a0", "x"],
];
const INK = '#2b2b3a', WHITE = '#ffffff', PINK = '#f4808c', TOOTH = '#fffdf2', GOLD = '#ffd34d', RED = '#e8342c', BROWN = '#8a5a36';
const lum = c => { const n = parseInt(c.slice(1), 16); return (.3 * (n >> 16) + .59 * (n >> 8 & 255) + .11 * (n & 255)) / 255; };
const blob = (pts, n = 7) => close(spline([...pts, pts[0]], n));
const oval = (x, y, rx, ry = rx, a = 0) => M(ell(0, 0, rx, ry), x, y, 1, a);
const curve = (pts, n = 9) => spline(pts, n);
/* a fat line with a round end, for legs, arms, tails and necks: its half width goes from w0 to w1 */
const tube = (path, w0, w1 = w0) => { const p = spline(path, 10), side = e => p.map((q, j) => { const a = p[Math.max(0, j - 1)], b = p[Math.min(p.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = lerp(w0, w1, j / (p.length - 1)); return [q[0] - e * (b[1] - a[1]) / l * w, q[1] + e * (b[0] - a[0]) / l * w]; }); const end = p[p.length - 1], back = p[p.length - 2], ang = Math.atan2(end[1] - back[1], end[0] - back[0]); return close([...side(1), ...range(9).map(k => { const a = ang + Math.PI / 2 - k / 8 * Math.PI; return [end[0] + Math.cos(a) * w1, end[1] + Math.sin(a) * w1]; }), ...side(-1).reverse()]); };
const zig = (x, y, rx, ry, n, d) => range(2 * n + 1).map(k => { const a = k / (2 * n) * 2 * Math.PI, q = k % 2 ? 1 : 1 + d; return [x + Math.sin(a) * rx * q, y - Math.cos(a) * ry * q]; });
const bumps = (x, y, rx, ry, n, d) => range(n * 8 + 1).map(k => { const a = k / (n * 8) * 2 * Math.PI, q = 1 + d * Math.abs(Math.sin(a * n / 2)); return [x + Math.sin(a) * rx * q, y - Math.cos(a) * ry * q]; });
const HEART = [[0, 9], [-11, -1], [-9, -9], [-3, -9], [0, -4], [3, -9], [9, -9], [11, -1], [0, 9]];

/* Things from the characters' stories. name: what to call it | shapes. Shapes: o oval, q soft box, r box, p points, b soft points, l line, c curve, s star, h heart. The capital letter is the colour. */
const PROP = Object.fromEntries(`scroll|A rolled scroll|qC -20 -26 20 26;oC 0 -27 25 7;oC 0 27 25 7;l -11 -10 11 -10;l -11 0 11 0;l -11 10 4 10
whistle|A whistle|bE -30 -6 6 -12 30 -12 30 0 14 4 6 22 -16 24 -30 10;oK -10 6 7 7;c -28 -4 -38 -20 -26 -32
stopwatch|A stopwatch|rE -5 -34 5 -22;oE 0 4 27 27;oW 0 4 20 20;l 0 4 0 -9;l 0 4 9 9
peak|A mountain with a flag|pE -36 30 -8 -14 6 6 14 -4 36 30;pW -17 0 -8 -14 1 0 -5 5 -10 0;l -8 -14 -8 -36;pR -8 -36 12 -30 -8 -24
clipboard|A clipboard|qN -24 -28 24 32;rW -18 -20 18 26;qE -10 -35 10 -23;l -11 -8 11 -8;l -11 3 11 3;l -11 14 4 14
newspaper|A newspaper|rC -30 -24 30 26;l -22 -15 22 -15;rE -22 -7 -2 14;l 5 -5 22 -5;l 5 4 22 4;l 5 13 22 13
bandage|A big sticking plaster|bC -32 12 -22 28 32 -10 22 -28;pW -12 6 -4 18 12 -6 4 -18;d -20 16 20 -16 -22 22 24 -20
tube|A poster tube|pN -30 14 18 -34 34 -18 -14 30;oC -22 22 13 11 45;l 12 -28 28 -12
card|A birthday card|pP -28 -24 2 -30 2 30 -28 34;pW 2 -30 28 -22 28 28 2 30;hR -13 2 9;l 9 -10 21 -7;l 9 2 21 4;l 9 14 21 15
truck|A toy truck|qG -34 -20 10 16;qY 10 -8 34 16;rB 17 -3 29 6;oK -20 18 9 9;oK 20 18 9 9;l -12 -20 -12 16
guitar|A little guitar|bN -16 -2 0 -8 16 -2 11 10 20 24 0 34 -20 24 -11 10;oK 0 12 6 6;rN -4 -38 4 0;rK -7 -42 7 -32;l -8 26 8 26
egg|A speckled egg|oC 0 2 21 29;oN -8 -8 4 3;oN 8 4 4 3;oN -6 16 4 3;oN 7 -13 3 2.5
dish|A satellite dish|bE -32 -24 10 14 -24 26 -36 4;l -14 4 16 -22;oR 17 -23 5 5;l -14 16 -6 34;l -18 34 8 34
sunglasses|Sunglasses|qK -36 -12 -4 14;qK 4 -12 36 14;c -4 -4 0 -8 4 -4;l -28 -5 -20 5;l 12 -5 20 5
book|A thick book|qR -28 -30 26 30;pW -22 22 26 22 26 30 -22 30;l -19 -30 -19 22;sY 5 -5 11
alarm|An alarm clock|oE -17 -24 11 8 -35;oE 17 -24 11 8 35;l -16 24 -24 34;l 16 24 24 34;oR 0 4 27 27;oW 0 4 20 20;l 0 4 0 -9;l 0 4 -9 9
igloo|A tiny igloo|bW -34 28 -30 -4 0 -26 30 -4 34 28;bK -10 28 -8 8 0 4 8 8 10 28;c -29 2 0 -4 29 2;l -10 -22 -13 -2;l 10 -22 13 -2;l -22 2 -22 26;l 22 2 22 26
briefcase|A briefcase|qN -34 -14 34 28;l -10 -14 -10 -24 10 -24 10 -14;l -34 6 34 6;rY -5 1 5 12
heart|A stuffed heart|hP 0 2 30;l -14 -10 -10 -14;l -8 26 8 26
bagel|A bagel with a bite|oN 0 2 30 28;oC 0 0 9 8;oW 28 -14 10 10;l -18 -8 -14 -12;l -8 -18 -3 -19;l -20 8 -16 11;l 6 20 11 18
peg|A clothes peg|pN -12 -34 -2 -30 0 30 -10 34;pN 12 -34 2 -30 0 30 10 34;oE 0 -2 11 5
medal|A medal|pB -18 -36 -4 -36 6 0 -6 4;pR 18 -36 4 -36 -6 0 6 4;oY 0 14 20 20;sW 0 14 11
cupcake|A cupcake|bP -26 2 -20 -14 -8 -18 0 -32 9 -18 22 -14 26 2;pY -23 2 23 2 16 32 -16 32;l -9 2 -6 32;l 9 2 6 32;oR 0 -32 6 6
ringfloat|A swimming ring|oR 0 0 33 29;oW 0 0 14 12;l -24 -20 -10 -9;l 24 -20 10 -9;l -24 20 -10 9;l 24 20 10 9
rock|A favorite rock with a face|bE -30 18 -26 -10 -4 -24 22 -16 32 10 20 26 -14 27;d -8 0 8 0;c -7 9 0 14 7 9
bridge|A little bridge|bN -36 24 -20 -12 20 -12 36 24 22 24 0 4 -22 24;l -30 -4 0 -26 30 -4;l -14 -15 -14 -8;l 14 -15 14 -8;l 0 -26 0 -10
keys|A ring of keys|oY 0 -16 16 16;oW 0 -16 9 9;l -7 -2 -14 32 -6 32;l -10 22 -4 23;l 7 -2 14 32 22 30;l 12 22 19 20
binoculars|Binoculars|bK -30 28 -26 -22 -8 -22 -4 28;bK 30 28 26 -22 8 -22 4 28;rE -8 -8 8 6;oB -17 26 13 8;oB 17 26 13 8
ball|A beach ball|oW 0 0 30 30;bR 0 -30 14 -10 14 12 0 30 4 0;bB 0 -30 -14 -10 -14 12 0 30 -4 0;oY 0 -26 6 4
spyglass|A spyglass|pY -34 22 -26 32 0 10 -8 -2;pN -8 -2 2 12 22 -4 10 -20;pY 10 -20 24 -2 36 -14 22 -32
tuba|A brass tuba|oY -4 10 22 22;oW -4 10 10 10;pY 6 14 22 14 26 -20 38 -34 -6 -34 6 -18;l -24 4 -34 -10;oY 16 -34 22 5
notebook|A notebook and pencil|rB -26 -28 16 30;l -30 -20 -20 -20;l -30 -6 -20 -6;l -30 8 -20 8;l -30 22 -20 22;l -12 -14 8 -14;l -12 -2 8 -2;pY 20 -28 28 -28 28 20 24 32 20 20
mirror|A hand mirror|oP 0 -11 23 24;oB 0 -11 16 17;pP -5 12 5 12 6 36 -6 36;l -8 -16 2 -24
blocks|Toy blocks|rR -32 4 -2 32;rB 2 4 32 32;rY -15 -26 15 3;l -8 -4 0 -20 8 -4;l -5 -10 5 -10;oW -17 18 8 8;hW 17 18 8
plug|A plug and cord|qE -14 -10 14 18;l -7 -10 -7 -26;l 7 -10 7 -26;c 0 18 0 32 -20 34 -28 20 -36 28
pencil|A giant pencil|pY -26 14 14 -26 26 -14 -14 26;pC -26 14 -14 26 -34 34;pP 14 -26 22 -34 34 -22 26 -14;l -20 20 20 -20
mailbox|A mailbox|rN -5 6 5 38;bB -30 8 -30 -16 -18 -28 26 -28 32 -14 32 8;l -8 8 -8 -16;pR 14 -28 14 -42 26 -42 26 -35 18 -35 18 -28
signpost|A signpost|rN -4 -32 4 38;pC -30 -30 20 -30 30 -21 20 -12 -30 -12;pC 30 -6 -20 -6 -30 3 -20 12 30 12
pricetag|A price tag|pC -14 -20 14 -20 14 30 -14 30;pC -14 -20 0 -34 14 -20;oW 0 -22 4 4;c 0 -26 8 -40 22 -36;l -8 0 -8 20;l -3 0 -3 20;l 2 0 2 20;l 8 0 8 20
rosette|A winner's rosette|pB -14 8 -22 38 -10 32 -2 14;pB 14 8 22 38 10 32 2 14;sB 0 -8 30;oW 0 -8 16 16;sY 0 -8 9
eiffel|A tiny tower|pE 0 -38 5 -14 9 6 26 34 14 34 0 16 -14 34 -26 34 -9 6 -5 -14;l -9 -12 9 -12;l -13 6 13 6;l 0 -38 0 -44
camera|A camera|qE -32 -16 32 26;rE -14 -26 10 -16;oB 0 6 16 16;oW 0 6 8 8;oY 24 -8 4 4
teapot|A teapot|oB 0 8 24 20;bB 20 4 34 -12 38 -10 26 20;c -22 0 -38 -4 -34 20 -20 18;bB -14 -9 0 -18 14 -9;oB 0 -20 5 5;hW 0 8 9
fence|A little fence|rW -30 -14 -20 30;rW -5 -14 5 30;rW 20 -14 30 30;pW -30 -14 -25 -24 -20 -14;pW -5 -14 0 -24 5 -14;pW 20 -14 25 -24 30 -14;rW -36 -4 36 4;rW -36 14 36 22
tincan|An open tin can|qE -20 -14 20 32;oK 0 -15 20 7;oE 16 -28 18 7 30;rR -20 -2 20 18;oY 0 8 7 7
teacup|A cup and saucer|oP 0 26 32 7;bW -22 -12 22 -12 16 18 0 24 -16 18;c 20 -4 34 -4 30 12 16 12;c -8 -20 -4 -27 -8 -34;c 6 -20 10 -27 6 -34
scissors|Scissors|pE -4 6 18 -36 6 8;pE 4 6 -18 -36 -6 8;oR -13 20 10 13 20;oR 13 20 10 13 -20;oW -13 20 5 7 20;oW 13 20 5 7 -20
canteen|A water canteen|oN 0 8 27 25;oC 0 8 18 16;rE -7 -26 7 -16;c -24 0 -34 -30 0 -40 34 -30 24 0
telephone|An old telephone|bR -26 30 -18 -4 18 -4 26 30;oW 0 14 11 11;bR -34 -8 -30 -24 0 -28 30 -24 34 -8 20 -6 16 -14 -16 -14 -20 -6;d 0 7 6 11 6 18 0 21 -6 18 -6 11
trousers|Party trousers|pV -20 -32 20 -32 28 34 7 34 0 -4 -7 34 -28 34;rY -20 -34 20 -26;l -22 -8 -4 -8;l 22 -8 4 -8;l -25 14 -5 14;l 25 14 5 14
tv|A tiny television|qN -32 -16 32 30;qB -26 -10 14 24;oE 23 -2 4 4;oE 23 12 4 4;l 0 -16 -14 -38;l 0 -16 14 -38
bell|A jingle bell|oY 0 6 26 26;l -26 4 26 4;l -26 10 26 10;oK 0 18 5 5;l 0 18 0 32;oY 0 -24 7 7
idcard|A photo ID card|qW -34 -20 34 24;qB -28 -12 -6 16;oC -17 -3 6 6;bC -25 15 -17 5 -9 15;l 2 -8 26 -8;l 2 3 26 3;l 2 14 16 14
toothbrush|A giant toothbrush|bB -6 -36 6 -36 8 0 5 36 -5 36 -8 0;qW 6 -34 22 -8;l 8 -28 22 -28;l 8 -21 22 -21;l 8 -14 22 -14
mushroom|A mushroom|bC -10 4 10 4 14 30 -14 30;bR -32 4 -22 -22 0 -32 22 -22 32 4;oW -13 -12 6 6;oW 9 -18 7 6;oW 18 -3 5 4
trophy|A trophy|c -18 -24 -36 -22 -26 2 -12 4;c 18 -24 36 -22 26 2 12 4;bY -20 -30 20 -30 16 0 0 12 -16 0;rY -4 10 4 24;rN -18 22 18 34;sW 0 -13 9
fork|A knife and fork|pE -20 36 -14 36 -12 -2 -22 -2;pE -24 -34 -24 -10 -16 0 -8 -10 -8 -34 -12 -34 -13 -12 -16 -34 -19 -12;bE 10 -36 24 -24 22 4 10 4;rE 11 4 19 36
vinyl|A record|oK 0 0 33 33;oR 0 0 12 12;oW 0 0 3 3;c -24 -8 -18 -18 -8 -24;c 24 8 18 18 8 24;c -16 -7 -7 -16;c 16 7 7 16
lunchbox|A lunchbox|qR -32 -14 32 28;c -12 -14 -8 -28 8 -28 12 -14;l -32 0 32 0;rY -20 -4 -12 5;rY 12 -4 20 5;sW 0 14 8
tophat|A top hat|oK 0 24 34 8;pK -19 -30 19 -30 17 22 -17 22;rR -18 6 18 16;oK 0 -30 19 5
megaphone|A megaphone|pO -20 -8 26 -30 26 26 -20 8;oW 27 -2 8 28;rE -30 -9 -20 9;l -8 12 -4 30 6 30 6 16
candycane|A candy cane|cane|
mic|A microphone|oE 0 -20 16 17;l -13 -28 13 -12;l -13 -12 13 -28;rK -14 -7 14 1;pK -8 1 8 1 5 38 -5 38
umbrella|A folded umbrella|pV 0 -30 13 16 -13 16;l -6 -8 -5 14;l 6 -8 5 14;l 0 -30 0 -38;c 0 16 0 32 10 38 16 28
goblet|A goblet|bV -18 -32 18 -32 16 -8 0 2 -16 -8;l -17 -18 17 -18;rY -3 0 3 24;oY 0 28 18 6
certificate|A framed award|rN -34 -26 34 26;rC -27 -19 27 19;l -16 -10 16 -10;l -18 -1 18 -1;sR 14 12 9;l -18 10 0 10
cane|A dancing hat and cane|l -30 34 20 -26;oW 20 -26 5 5;oC 2 14 30 8;bC -16 12 -14 -6 14 -6 18 12;rK -15 6 17 12
mug|A big mug|c 18 -6 38 -6 36 18 18 18;qY -24 -16 20 30;hR -2 6 10;c -10 -22 -6 -28 -10 -34;c 4 -22 8 -28 4 -34
cheese|A wedge of cheese|pY -34 20 28 -24 28 20;pY -34 20 28 20 28 30 -34 30;oO 14 0 6 6;oO -4 10 5 5;oO 20 14 4 4
pizza|A slice of pizza|pY -24 -20 24 -20 0 36;bN -28 -18 -26 -30 26 -30 28 -18;oR -8 -8 6 6;oR 8 -2 6 6;oR -1 14 5 5
acorn|An acorn|bN -18 -6 18 -6 14 18 0 34 -14 18;bK -23 -4 -18 -20 0 -26 18 -20 23 -4;l 0 -26 4 -38;l -14 -18 -8 -5;l 0 -24 0 -5;l 14 -18 8 -5
suitcase|A suitcase with stickers|qN -32 -16 32 30;l -10 -16 -10 -28 10 -28 10 -16;l -20 -16 -20 30;l 20 -16 20 30;sY -2 0 9;oB 6 17 7 7
gavel|A judge's hammer|pN -24 -26 2 -36 12 -12 -14 -2;l -20 -18 4 -28;pN -4 -10 4 -13 26 28 18 32;oN -16 30 19 6
shovel|A shovel|rN -4 -34 4 6;rN -12 -40 12 -32;bE -16 4 16 4 14 26 0 38 -14 26;l 0 10 0 30
letter|A letter with a heart seal|rW -34 -20 34 26;l -34 -20 0 8 34 -20;hR 0 6 10;l -34 26 -10 4;l 34 26 10 4
photo|A framed photo|rN -28 -34 28 34;rW -20 -26 20 26;oY 9 -13 6 6;pG -20 26 -6 2 4 14 12 5 20 26
spray|A spray bottle|bB -18 -8 18 -8 21 32 -21 32;rW -7 -20 7 -8;pR -20 -32 12 -32 12 -20 -10 -20;d -30 -30 -36 -24 -34 -36;oW 0 12 10 10
passport|A passport|qB -22 -30 22 30;oY 0 -6 12 12;l -12 -6 12 -6;c 0 -18 -7 -6 0 6;c 0 -18 7 -6 0 6;l -12 18 12 18
dumbbell|A dumbbell|rE -18 -4 18 5;qK -28 -20 -16 20;qK 16 -20 28 20;qK -37 -13 -28 13;qK 28 -13 37 13
carrot|A carrot|bO -13 -14 13 -14 9 8 0 38 -9 8;l -10 -2 0 0;l 9 8 -1 10;l -5 18 2 19;bG -3 -14 -18 -34 -6 -28;bG -4 -14 0 -40 5 -14;bG 3 -14 18 -34 6 -28
bouquet|A bunch of flowers|l -5 14 -18 -12;l 0 14 0 -20;l 5 14 18 -12;sP -18 -14 13;sY 0 -26 13;sV 18 -14 13;oW -18 -14 4 4;oW 0 -26 4 4;oW 18 -14 4 4;pC -17 4 17 4 5 36 -5 36
banana|A half-peeled banana|bY -9 -4 9 -4 12 20 0 36 -12 20;bC -8 -2 -6 -28 4 -34 9 -2;bY -10 -2 -26 -6 -30 14 -18 8;bY 10 -2 26 -6 30 14 18 8
jar|A jam jar|qR -22 -14 22 32;qY -25 -28 25 -14;rW -14 0 14 18;oR 0 9 5 5;l -12 -28 -12 -14;l 0 -28 0 -14;l 12 -28 12 -14
umbrellaopen|An open umbrella|bB -36 0 -24 -26 0 -36 24 -26 36 0 24 -5 12 0 0 -5 -12 0 -24 -5;c 0 -36 -10 -18 -12 -1;c 0 -36 10 -18 12 -1;c 0 -4 0 26 8 34 15 26
perfume|A perfume bottle|qP -22 -8 22 32;rY -7 -20 7 -8;oY 0 -25 10 7;c 9 -26 24 -32 30 -20;oR 31 -14 8 8;hW 0 12 10
palette|A paint palette|bC -34 4 -20 -24 14 -26 34 -4 24 10 12 8 14 26 -14 28;oR -18 -8 6 5;oB -4 -16 6 5;oY 12 -13 6 5;oG -18 10 6 5;oW 0 13 5 5
duck|A rubber duck|bY -32 8 -20 14 0 8 26 8 30 -2 34 14 20 30 -16 30;oY 6 -10 17 16;bO 20 -10 36 -8 22 0;d 10 -13;c -10 18 4 24 14 16
dryer|A hairdryer|bP -14 -28 14 -28 18 -10 -4 0 -20 -8;pE 14 -26 34 -32 34 -4 16 -10;pP -14 -4 0 -4 -4 32 -16 30;c -10 32 -8 40 -24 40
battery|A battery|rG -16 -24 16 34;rE -7 -33 7 -24;l -16 2 16 2;l -16 18 16 18;pY 4 -20 -8 -8 0 -8 -4 0 8 -12 0 -12
checklist|A long checklist|bW -20 -36 20 -36 18 0 22 36 -18 36 -22 0;l -14 -26 -11 -22 -6 -30;l 0 -26 14 -26;l -14 -8 -11 -4 -6 -12;l 0 -8 13 -8;l -13 10 -10 14 -5 6;l 1 10 14 10;l -8 26 14 26
coffee|A coffee cup to go|pW -18 -18 18 -18 13 34 -13 34;qN -22 -28 22 -17;pN -17 -4 17 -4 15 16 -15 16;hW 0 6 7;l 8 -28 12 -40
hourglass|An hourglass|rN -20 -36 20 -29;rN -20 29 20 36;bB -15 -29 15 -29 12 -10 2 0 12 10 15 29 -15 29 -12 10 -2 0 -12 -10;pY -10 29 0 14 10 29;l 0 -10 0 14
shield|A knight's shield|bE -26 -28 0 -34 26 -28 24 4 0 36 -24 4;l 0 -34 0 36;l -26 -6 26 -6;sY -12 -18 7;sY 12 8 7
football|A football|bN -36 0 -18 -19 0 -22 18 -19 36 0 18 19 0 22 -18 19;l -12 0 12 0;l -7 -5 -7 5;l 0 -5 0 5;l 7 -5 7 5;c -26 -12 -22 0 -26 12;c 26 -12 22 0 26 12
anthill|An ant hill|bN -36 30 -18 0 -8 -20 8 -20 18 0 36 30;oK 0 -18 8 4;oK -14 14 4 3;oK -7 14 3 3;oK 10 4 4 3;oK 17 5 3 3;oK 4 22 4 3;oK 11 22 3 3
bowl|A bowl and spoon|bG -20 -2 -14 -16 -2 -12 8 -20 20 -2;bB -32 -2 32 -2 22 24 0 30 -22 24;l -24 10 24 10;l 14 -8 32 -34;oE 33 -36 6 8 30
parcel|A parcel with string|rN -32 -22 32 28;l 0 -22 0 28;l -32 3 32 3;c 0 -22 -14 -36 -16 -24 0 -22;c 0 -22 14 -36 16 -24 0 -22;rW 9 9 27 21
lamp|A bedside lamp|pY -14 -34 14 -34 26 -4 -26 -4;rN -3 -4 3 20;bN -16 32 -8 18 8 18 16 32;l 14 -4 14 8;oY 14 11 3 3
cube|A wooden cube|pN -26 -8 2 6 2 38 -26 22;pC 2 6 30 -8 30 22 2 38;pY -26 -8 2 -22 30 -8 2 6;c -20 6 -12 14 -4 12;c 10 14 16 18 24 6
bottle|A baby bottle|qW -15 -8 15 34;qP -17 -17 17 -7;bC -9 -17 -7 -28 0 -36 7 -28 9 -17;l -15 6 -6 6;l -15 15 -6 15;l -15 24 -6 24
lily|A drooping flower|c 0 36 4 4 -6 -20 -18 -18;bW -14 -26 -32 -14 -36 6 -24 0 -18 8 -12 -4;bG 2 14 20 -6 26 10 6 26;l -26 0 -28 14
compass|A compass|oY 0 4 29 29;oW 0 4 21 21;pR 0 -14 6 4 -6 4;pB 0 22 6 4 -6 4;oY 0 -30 7 6;l -21 4 -15 4;l 21 4 15 4
phone|A phone|qK -18 -34 18 34;rB -13 -25 13 22;oE 0 28 3.5 3.5;hP 0 -5 12;l -4 -29 4 -29
bucket|A bucket and spade|pR -22 -10 22 -10 16 30 -16 30;oC 0 -10 22 7;c -21 -12 0 -42 21 -12;l -19 6 19 6;sY 0 17 7
plane|A paper plane|pW -36 4 36 -28 6 30 -4 12;pE 36 -28 -4 12 -8 32 6 20;l 36 -28 -4 12
drum|A drum|bR -26 -10 -26 22 0 30 26 22 26 -10;oC 0 -10 26 9;l -26 -6 -13 26 0 0 13 26 26 -6;l -34 -30 -4 -10;l 34 -30 4 -10;oY -35 -31 4 4;oY 35 -31 4 4
partyhat|A party hat|pP 0 -28 24 30 -24 30;oY 0 -32 8 8;oW -6 14 4 4;oW 7 4 4 4;oW 10 21 4 4;oW -1 -7 3 3;l -24 30 24 30
map|A folded map|pC -36 -22 -12 -30 -12 22 -36 30;pC -12 -30 12 -22 12 30 -12 22;pC 12 -22 36 -30 36 22 12 30;c -30 16 -18 2 -4 10 8 -6 20 0;l 22 -12 30 -4;l 30 -12 22 -4
fries|A box of fries|pY -16 0 -20 -30 -12 -30 -8 0;pY -7 0 -7 -36 1 -36 2 0;pY 3 0 8 -32 16 -30 10 0;pY 10 0 20 -24 26 -20 17 0;pR -22 -6 22 -6 16 32 -16 32;c -22 -6 0 6 22 -6
shoe|A lace-up shoe|bN -34 24 -34 -14 -14 -16 -4 2 28 8 34 24;rK -36 22 36 31;l -10 -8 0 -14;l -5 -1 5 -7;l 2 4 11 -2
balloon|A balloon|bR 0 -38 20 -26 20 -4 0 14 -20 -4 -20 -26;pR -5 20 5 20 0 12;c 0 20 8 28 -4 34 4 42;c -11 -22 -8 -28 -3 -30
burger|A burger|bN -30 -8 -22 -26 0 -32 22 -26 30 -8;bG -34 -4 -20 2 -8 -4 6 3 18 -4 34 -2 24 -9 -24 -9;qK -30 0 30 11;bN -29 11 29 11 24 26 -24 26;d -10 -22 2 -26 12 -20 -2 -16
rod|A fishing rod|l -26 36 26 -36;c 26 -36 34 -10 30 10;c 30 10 30 20 22 18;oE -17 24 7 7;bB 14 22 28 14 34 24 28 32;d 29 21
cocktail|A drink with a straw|bT -26 -22 26 -22 4 8 -4 8;rE -2 8 2 28;oE 0 31 16 5;l 6 -10 18 -42;oO -22 -22 9 9;l -22 -31 -22 -13
frame|A grand portrait|rY -30 -36 30 36;rC -21 -27 21 27;oC 0 -8 11 13;bK -17 26 -10 9 10 9 17 26;d -4 -10 4 -10;l -4 -1 4 -1
bundle|A baby bundle|bB -30 14 -18 -8 0 -14 18 -8 30 14 0 34;oC 0 6 12 11;d -4 5 4 5;c -3 10 0 12 3 10;bB -6 -14 -16 -34 0 -22 16 -34 6 -14
ring|A diamond ring|oY 0 12 22 22;oW 0 12 15 15;pB -14 -22 -8 -32 8 -32 14 -22 0 -6;l -14 -22 14 -22;l -5 -22 0 -8 5 -22
cone|A traffic cone|pO -7 -36 7 -36 20 24 -20 24;pW -11 -18 11 -18 14 -5 -14 -5;qO -32 22 32 34;l -17 10 17 10
stetho|A stethoscope|c -18 -36 -18 -8 0 4 18 -8 18 -36;c 0 4 0 28 14 32 20 20;oE 21 13 9 9;oW 21 13 5 5;oK -18 -37 4 4;oK 18 -37 4 4
tie|A spotty necktie|pR -9 -36 9 -36 5 -22 -5 -22;pR -5 -22 5 -22 15 20 0 38 -15 20;oW 0 -6 3 3;oW -4 8 3 3;oW 5 14 3 3;oW -1 24 3 3
clapper|A film clapper|rK -32 -8 32 30;pW -32 -14 28 -34 32 -22 -30 -3;l -18 -18 -12 -10;l -2 -23 4 -15;l 14 -28 20 -20;l -22 8 22 8;l -22 19 6 19
pot|A cooking pot|bR -26 -6 26 -6 24 26 0 30 -24 26;qR -30 -13 30 -5;c -20 -13 0 -26 20 -13;oY 0 -26 5 5;l -26 4 -36 2;l 26 4 36 2
board|A small chalkboard|rN -34 -26 34 22;rK -28 -20 28 16;l -18 22 -26 36;l 18 22 26 36;lW -18 -8 -10 -8;lW -14 -12 -14 -4;l 0 -8 8 -8;l 14 -11 22 -11;l 14 -5 22 -5
typewriter|A typewriter|rW -16 -36 16 -8;l -9 -28 9 -28;l -9 -20 9 -20;rK -30 -10 30 0;bT -32 0 32 0 36 30 -36 30;d -18 10 -6 10 6 10 18 10 -22 20 -9 20 4 20 17 20
rocket|A rocket|bE 0 -40 14 -16 14 14 -14 14 -14 -16;oB 0 -12 7 7;pR -14 0 -28 20 -14 16;pR 14 0 28 20 14 16;bY -9 16 9 16 0 38
house|A little house|rC -24 -4 24 32;pR -32 -4 0 -34 32 -4;rN -7 10 7 32;rB 11 4 20 14;rB -20 4 -11 14;rN 14 -32 21 -14
calendar|A calendar|rW -28 -24 28 30;rR -28 -24 28 -10;l -14 -30 -14 -18;l 14 -30 14 -18;l -28 4 28 4;l -28 17 28 17;l -9 -10 -9 30;l 9 -10 9 30
stopsign|A road sign|rE -3 6 3 40;pR -12 -36 12 -36 28 -20 28 0 12 14 -12 14 -28 0 -28 -20;rW -17 -16 17 -6
ticket|Two show tickets|pY -34 -4 18 -26 26 -8 -26 14;pP -26 10 28 4 30 24 -24 30;sW 2 17 7;sR -4 -6 7;l 14 7 16 25
pretzel|A pretzel|bN 0 -14 14 -28 32 -20 32 6 14 28 -14 28 -32 6 -32 -20 -14 -28;oW -16 -10 10 10 20;oW 16 -10 10 10 -20;bW 0 6 9 18 0 21 -9 18;d -26 6 26 6 -14 20 14 20 0 -8 -10 -24 10 -24
pin|A bowling pin|bW -6 -38 6 -38 9 -24 6 -10 16 14 10 36 -10 36 -16 14 -6 -10 -9 -24;l -7 -16 7 -16;l -7 -11 7 -11
cookie|A big cookie|oN 0 2 30 29;oK -12 -8 5 5;oK 10 -13 4 4;oK 14 8 5 5;oK -4 12 5 5;oK -17 12 3 3;oW 27 -17 9 9
wheel|A car wheel|oK 0 0 34 34;oE 0 0 22 22;oW 0 0 7 7;l 0 -7 0 -22;l 7 -2 21 -7;l 4 6 13 18;l -4 6 -13 18;l -7 -2 -21 -7
sneaker|A running shoe|bB -34 20 -34 -8 -18 -14 -6 -2 26 6 34 20;bW -36 20 36 20 34 32 -34 32;l -12 -4 -4 -12;l -6 1 2 -7;c -26 12 -8 14 2 4;l -44 0 -38 0;l -46 10 -39 10
stump|A tree stump|bN -26 -10 -24 20 -36 34 36 34 24 20 26 -10;oC 0 -11 26 9;oC 0 -11 14 5;hR 0 12 10;bG 26 2 40 -10 38 6
flowerpot|A flower in a pot|l 0 2 0 -14;sP 0 -22 17;oY 0 -22 6 6;bG 0 0 16 -12 18 0;pN -20 2 20 2 14 34 -14 34;rN -23 0 23 9
popcorn|A box of popcorn|oC -12 -14 10 9;oC 12 -14 10 9;oC 0 -20 11 10;oC -20 -8 8 7;oC 20 -8 8 7;pR -24 -6 24 -6 18 34 -18 34;l -9 -6 -7 34;l 9 -6 7 34
hammer|A hammer|rN -5 -14 5 38;pE -26 -34 14 -34 28 -22 14 -14 -26 -14;l -14 -34 -14 -14
quill|A quill and ink|bW 6 14 -2 -18 26 -42 28 -14 14 4;l 4 18 22 -32;bK -26 34 -24 16 -8 14 8 16 10 34;rK -14 8 -2 16
wormapple|An apple with a worm|bR 0 -16 18 -20 28 -2 16 28 0 26 -16 28 -28 -2 -18 -20;l 0 -16 3 -30;bG 3 -24 18 -34 14 -22;oK 13 4 6 5;c 13 4 28 0 32 -14;oP 33 -17 6 6
harp|A little harp|bY -24 -30 -14 -34 0 -18 20 -26 30 -34 32 -26 14 -10 -10 -14 -12 24 -24 28;l -12 28 26 -26;l -6 -12 -6 18;l 2 -12 2 8;l 10 -12 10 -2;rY -28 26 0 34
berries|A sprig of berries|c -30 -28 0 -14 24 -24;l -10 -18 -14 2;l 4 -15 4 6;l 14 -18 22 0;oR -14 10 9 9;oR 4 15 10 10;oR 22 8 9 9;bG -30 -28 -32 -8 -18 -16
flag|A flag on a pole|rN -28 -38 -23 38;bR -23 -36 0 -28 32 -36 32 -4 0 4 -23 -4;sW 4 -17 9
tissues|A box of tissues|bW -14 -8 -20 -30 0 -22 10 -38 16 -8;qB -32 -8 32 28;oK 0 -7 17 4;hW 0 11 10
teddy|A smaller teddy|oN -13 -28 7 7;oN 13 -28 7 7;oN 0 16 17 18;oN 0 -14 18 16;oN -18 30 8 7;oN 18 30 8 7;oC 0 -9 8 6;d -7 -17 7 -17;oK 0 -11 3 2
candle|A candle in a holder|rC -8 -14 8 22;bY 0 -40 7 -24 0 -16 -7 -24;bE -28 22 28 22 20 34 -20 34;c 26 24 38 22 34 34 22 32;c -8 -4 -4 4 -2 -14
thermometer|A thermometer|bW -8 14 -8 -34 0 -40 8 -34 8 14;oR 0 24 14 14;rR -3 -8 3 18;l 8 -26 16 -26;l 8 -14 16 -14;l 8 -2 16 -2
roller|A paint roller|qP -32 -34 20 -14;l 20 -24 32 -24 32 -4 0 -4 0 10;qN -5 8 5 38;c -26 -14 -24 0 -20 -14
surfboard|A surfboard|bT 0 -44 12 -20 12 18 0 42 -12 18 -12 -20;l 0 -44 0 42;l -12 -8 12 -8;l -12 0 12 0
globe|A globe|oB 0 -8 24 24;bG -14 -20 0 -24 4 -10 -8 -4 -18 -8;bG 4 0 16 -4 16 8 6 12;c 8 -38 34 -14 20 16 0 22;rN -3 18 3 28;oN 0 31 17 5
flute|A flute|pY -38 24 32 -34 38 -26 -32 32;oK -10 5 2.5 2.5;oK 0 -4 2.5 2.5;oK 10 -12 2.5 2.5;oK 20 -20 2.5 2.5;l -28 14 -20 24
maraca|A maraca|oR 0 -16 19 22;l -18 -20 18 -20;l -18 -11 18 -11;rN -5 5 5 38;oN 0 38 7 4
yarn|A ball of yarn|oV 0 0 28 27;c -24 -12 0 -20 22 -14;c -27 0 0 -8 27 -2;c -16 -22 -4 0 -14 23;c 4 -27 14 0 4 27;c 22 16 36 24 28 36 44 38
cake|A birthday cake|rP -26 2 26 32;rW -18 -16 18 2;c -26 12 -17 18 -8 11 0 18 8 11 17 18 26 12;l -9 -16 -9 -28;l 9 -16 9 -28;oY -9 -32 3 5;oY 9 -32 3 5
broom|A broom|rN -4 -42 4 6;rR -14 4 14 12;pY -14 12 14 12 24 40 -24 40;l -7 14 -11 40;l 0 14 0 40;l 7 14 11 40
sandwich|A sandwich|pC -34 -2 0 -28 34 -2;bG -36 0 -20 6 -4 0 12 7 26 0 36 2 30 -4 -30 -4;rR -32 5 32 11;pC -34 11 34 11 34 22 -34 22;oG 0 -30 5 6;l 0 -24 0 -8
campfire|A campfire|bO -18 14 -14 -14 0 -38 14 -14 18 14;bY -8 14 0 -12 8 14;pN -30 14 26 28 24 36 -32 22;pN 30 14 -26 28 -24 36 32 22
nametag|A name badge|qR -34 -24 34 28;rW -28 -8 28 22;c -20 8 -12 0 -6 12 2 2 10 12 20 4;oW 0 -17 5 4
cello|A cello|l 0 4 0 -40;bN -13 -4 0 -9 13 -4 9 9 18 24 0 34 -18 24 -9 9;l -3 -20 -3 24;l 3 -20 3 24;l 0 34 0 42;l -30 20 32 4;rK -5 -44 5 -34
bulb|A light bulb|bY 0 -36 22 -24 22 -4 9 14 -9 14 -22 -4 -22 -24;qE -9 14 9 30;l -9 20 9 20;l -9 25 9 25;l -7 12 -5 -8 0 -2 5 -8 7 12
mask|A hero mask|bK -36 -10 -16 -20 0 -12 16 -20 36 -10 28 14 12 12 0 2 -12 12 -28 14;oW -15 -3 8 6;oW 15 -3 8 6;c -36 -8 -44 6 -38 16
icecream|An ice cream cone|pN -16 0 16 0 0 40;l -10 14 8 2;l 10 14 -8 2;oP -9 -9 13 13;oC 9 -9 13 13;oN 0 -24 13 13;oR 0 -38 4 4
chair|A small chair|rN -20 -36 -14 34;rN 14 -14 20 34;rN -20 -4 20 4;rN -20 -34 -14 -4;l -14 -30 14 -30 14 -4;l -14 -18 14 -18
castle|A toy castle|rE -30 -16 -12 32;rE 12 -16 30 32;rE -12 -4 12 32;pR -33 -16 -21 -36 -9 -16;pR 9 -16 21 -36 33 -16;bN -7 32 -7 18 0 12 7 18 7 32;l -12 -4 -12 -10 -4 -10 -4 -4 4 -4 4 -10 12 -10 12 -4
lantern|A lantern|c -14 -20 0 -44 14 -20;rK -16 -24 16 -16;qY -18 -16 18 24;rK -20 24 20 32;bO 0 -8 7 8 0 18 -7 8;l -10 -16 -10 24;l 10 -16 10 24
dice|A pair of dice|pW -34 -6 -8 -16 2 10 -24 20;pR 4 -8 30 -2 24 26 -2 20;d -16 2 -24 -4 -9 8 14 9 8 2 20 16
sunscreen|A tube of sunscreen|pO -20 -34 20 -34 14 22 -14 22;rW -9 22 9 34;oY 0 -12 9 9;l 0 -26 0 -23;l -13 -12 -11 -12;l 13 -12 11 -12;l -10 8 10 8
horn|A squeaky horn|oK -26 14 12 11;pY -16 8 -12 18 18 -6 8 -20;bY 6 -20 22 -38 36 -14 20 -4;l -24 4 -18 8
helmet|A crash helmet|bR -30 14 -28 -14 0 -30 28 -14 30 14;rW -5 -29 5 14;c -30 14 0 20 30 14;c -24 16 -10 34 10 34 24 16
honeypot|A pot of honey|bN -20 -14 20 -14 26 10 16 32 -16 32 -26 10;bY -22 -14 22 -14 18 0 10 -4 6 12 -2 -2 -10 4 -18 -2;qN -23 -22 23 -13;l 4 -22 20 -42;oN 6 -24 6 5
soda|A soda can|qR -17 -26 17 32;oE 0 -26 15 5;pW -17 -4 17 -14 17 6 -17 16;l 4 -27 14 -42
spring|A bouncy spring|c -18 34 18 30 18 24 -18 24 -18 18 18 16 18 10 -18 10 -18 4 18 2 18 -4 -18 -4 -18 -10 18 -12 18 -18 -18 -20;oE 0 -24 22 7
moneybag|A bag of money|bG -10 -14 10 -14 28 10 20 32 -20 32 -28 10;bG -14 -32 0 -26 14 -32 9 -16 -9 -16;rY -11 -18 11 -11;oY 0 12 11 11;l 0 5 0 19
tent|A circus tent|pR -34 32 -28 -2 0 -30 28 -2 34 32;pW -10 32 -8 -2 0 -30 8 -2 10 32;c -28 -2 -18 5 -8 -2 0 5 8 -2 18 5 28 -2;l 0 -30 0 -40;pY 0 -42 13 -37 0 -32
boot|A rain boot|bY -14 -34 14 -34 14 6 34 16 34 32 -14 32;rK -16 28 36 35;l -14 -24 14 -24;oW 0 -6 4 4;oW 4 12 4 4
mitten|A knitted mitten|bR -16 20 -20 -14 -4 -34 14 -26 16 20;bR 14 4 30 -10 34 2 16 18;rW -18 18 18 32;l -10 18 -10 32;l -2 18 -2 32;l 6 18 6 32;hW -2 -8 9
flashlight|A flashlight|pY 8 -34 34 -40 40 -14 18 -10;pE -4 -16 8 -34 18 -10 6 0;pK -34 12 -4 -16 6 0 -22 26;oR -12 2 4 3
sock|An odd sock|bB -14 -34 12 -34 12 4 34 14 30 32 6 32 -16 14;rW -16 -36 14 -26;l -14 -16 12 -16;l -14 -8 12 -8;c 18 9 14 20 20 32
cushion|A tiny pillow|bP -32 -22 0 -16 32 -22 26 0 32 22 0 16 -32 22 -26 0;hW 0 0 11;d -24 -15 24 -15 24 15 -24 15
baseball|A baseball and bat|pN -34 28 -28 34 24 -22 34 -36 22 -32;oW 14 20 15 15;c 5 9 11 20 5 31;c 23 9 17 20 23 31
coconut|Half a coconut|oN 0 6 30 27;oW 0 0 23 17;oC 0 -1 15 10;l -20 24 -15 29;l 20 24 15 29;l 0 28 0 33;l 8 -8 24 -36
anchor|An anchor|oE 0 -30 8 8;oW 0 -30 3.5 3.5;rE -4 -22 4 26;rE -18 -16 18 -9;bE -34 6 -28 26 0 38 28 26 34 6 24 12 0 24 -24 12
ruler|A ruler and set square|pY -34 24 26 -36 36 -26 -24 34;l -22 12 -17 17;l -12 2 -7 7;l -2 -8 3 -3;l 8 -18 13 -13;pB 4 34 36 34 36 4
hanger|A coat on a hanger|c 0 -26 8 -32 2 -42 -6 -36;pV -34 -4 -8 -24 8 -24 34 -4 26 6 18 0 18 34 -18 34 -18 0 -26 6;l 0 -22 0 34;oY -5 6 2.5 2.5;oY -5 20 2.5 2.5
shipwheel|A ship's wheel|oN 0 0 25 25;oW 0 0 17 17;oN 0 0 6 6;l 0 -36 0 36;l -36 0 36 0;l -26 -26 26 26;l 26 -26 -26 26
padlock|A padlock|c -14 -4 -16 -32 0 -38 16 -32 14 -4;c -8 -4 -9 -26 0 -30 9 -26 8 -4;qY -25 -6 25 34;oK 0 10 6 6;pK -3 12 3 12 6 25 -6 25
necklace|A string of beads|c -26 -34 -24 8 0 24 24 8 26 -34;oW -26 -18 5 5;oW -23 0 6 6;oW -13 15 7 7;oW 0 22 9 9;oW 13 15 7 7;oW 23 0 6 6;oW 26 -18 5 5
badge|A sheriff's star|sY 0 2 36;oW 0 2 14 14;l -7 -1 7 -1;l -5 6 5 6
gradcap|A graduation cap|pK -36 -10 0 -26 36 -10 0 6;bK -20 -2 0 8 20 -2 20 18 0 26 -20 18;l 0 -10 28 -4 28 18;pY 24 18 32 18 34 32 22 32
comb|A comb|pT -32 -18 32 -18 32 -6 -32 -6;l -28 -6 -28 22;l -20 -6 -20 22;l -12 -6 -12 22;l -4 -6 -4 22;l 4 -6 4 22;l 12 -6 12 22;l 20 -6 20 22;l 28 -6 28 22
jackbox|A surprise on a spring|c -12 6 12 2 12 -4 -12 -6 -12 -12 10 -14;sY 0 -26 14;rR -22 6 22 36;oW 0 21 8 8;l 22 20 32 20 32 10
doctorbag|A doctor's bag|bN -30 -6 -20 -18 20 -18 30 -6 32 28 -32 28;c -12 -18 -10 -32 10 -32 12 -18;pW -5 -4 5 -4 5 3 12 3 12 13 5 13 5 20 -5 20 -5 13 -12 13 -12 3 -5 3
leaf|One big leaf|bG 0 -40 24 -16 22 14 0 30 -22 14 -24 -16;l 0 -30 0 42;l 0 -12 14 -20;l 0 2 17 -6;l 0 -12 -14 -20;l 0 2 -17 -6;l 0 16 12 10;l 0 16 -12 10
cloud|A rain cloud|bE -30 2 -34 -14 -18 -20 -8 -34 12 -30 18 -18 34 -14 30 2;bB -16 10 -11 22 -16 27 -21 22;bB 2 14 7 26 2 31 -3 26;bB 20 10 25 22 20 27 15 22
fruit|A fruit basket|oR -14 -8 12 12;oO 10 -10 12 12;oG 0 -20 11 11;c -28 0 -20 -42 20 -42 28 0;bN -32 0 32 0 22 30 -22 30;l -28 10 28 10;l -25 20 25 20
ladder|A step ladder|pN -8 -36 -2 -36 -18 38 -25 38;pN 8 -36 2 -36 18 38 25 38;l -7 -20 7 -20;l -10 -4 10 -4;l -14 12 14 12;l -18 28 18 28
puzzle|A jigsaw piece|bB -24 -14 -8 -14 -10 -28 10 -28 8 -14 24 -14 24 0 36 -4 36 14 24 10 24 30 -24 30 -24 14 -12 14 -12 0 -24 2
avocado|Half an avocado|bG 0 -38 13 -22 24 8 12 32 -12 32 -24 8 -13 -22;bY 0 -30 9 -17 18 9 9 26 -9 26 -18 9 -9 -17;oN 0 9 10 11
log|A chewed log|pN -26 -16 26 -16 26 16 -26 16;oC 28 0 9 16;oC 28 0 4 8;oN -26 0 9 16;l -16 -6 10 -6;l -8 6 16 6;bG 0 -16 6 -34 16 -28 8 -16
horseshoe|A horseshoe|bE -28 26 -30 -10 0 -36 30 -10 28 26 14 26 16 -6 0 -18 -16 -6 -14 26;oK -22 14 2.5 2.5;oK -23 -2 2.5 2.5;oK 22 14 2.5 2.5;oK 23 -2 2.5 2.5;oK 0 -27 2.5 2.5
tooth|A giant tooth|bW -24 -22 -8 -30 0 -24 8 -30 24 -22 22 6 14 34 6 32 0 12 -6 32 -14 34 -22 6;c -15 -16 -10 -21 -5 -20
lolly|A swirly lollipop|rW -3 10 3 42;oP 0 -12 26 26;spiral|`.split('\n').map(l => { const [k, name, d] = l.split('|'); return [k, [name, d]]; }));
PROP.candycane = ['A candy cane', 'bR -10 38 -10 -18 0 -36 20 -34 28 -16 16 -14 10 -24 2 -14 2 38;l -10 22 2 14;l -10 6 2 -2;l -10 -10 2 -18;l -4 -28 6 -21;l 12 -35 12 -25'];
PROP.cane = ['A dancing hat and cane', 'l -30 34 20 -26;oW 20 -26 5 5;oC 2 14 30 8;bC -16 12 -14 -6 14 -6 18 12;rK -15 6 17 12'];
PROP.lolly = ['A swirly lollipop', 'rW -3 10 3 42;oP 0 -12 26 26;c 0 -12 5 -15 3 -21 -7 -21 -10 -10 -2 -2 11 -4 15 -16 6 -28 -10 -28 -18 -12 -10 6 8 8'];
const OWNS = Object.fromEntries(`Lion scroll,Tiger whistle,Cheetah stopwatch,Snow leopard peak,House cat clipboard,Sphynx cat newspaper,Pug bandage,Dachshund tube,Golden retriever card,Chihuahua truck,Gray wolf guitar,Red fox egg,Fennec fox dish,Coyote sunglasses,Spotted hyena book,Grizzly bear alarm,Polar bear igloo,Giant panda briefcase,Red panda heart,Raccoon bagel,Skunk peg,Honey badger medal,Wolverine cupcake,River otter ringfloat,Sea otter rock,Weasel bridge,Ferret keys,Meerkat binoculars,Sea lion ball,Walrus spyglass,Elephant seal tuba,African elephant notebook,Manatee mirror,Aardvark blocks,Rhinoceros plug,Tapir pencil,Horse mailbox,Donkey log,Zebra pricetag,Cow rosette,Highland cow eiffel,Bison camera,Yak teapot,Sheep fence,Goat tincan,Llama teacup,Alpaca scissors,Camel canteen,Giraffe telephone,Okapi trousers,Moose tv,Reindeer bell,White-tailed deer idcard,Hippo toothbrush,Pig mushroom,Warthog trophy,Wildebeest signpost,Blue whale fork,Humpback whale vinyl,Sperm whale lunchbox,Orca tophat,Dolphin megaphone,Narwhal candycane,Beluga whale mic,Fruit bat umbrella,Vampire bat goblet,Hedgehog certificate,Star-nosed mole cane,Capybara mug,Mouse cheese,Rat pizza,Gray squirrel acorn,Chipmunk suitcase,Prairie dog gavel,Beaver shovel,Porcupine letter,Naked mole-rat photo,Chinchilla spray,Guinea pig passport,Hamster dumbbell,Rabbit carrot,Pika bouquet,Chimpanzee banana,Gorilla jar,Orangutan umbrellaopen,Proboscis monkey perfume,Mandrill palette,Snow monkey duck,Golden lion tamarin dryer,Ring-tailed lemur battery,Aye-aye checklist,Tarsier coffee,Slow loris hourglass,Pangolin shield,Armadillo football,Giant anteater anthill,Three-toed sloth bowl,Kangaroo parcel,Koala lamp,Wombat cube,Tasmanian devil bottle,Quokka frame,Opossum lily,Platypus egg,Echidna compass,Human phone,Ostrich bucket,Emu helmet,Cassowary idcard,Kiwi suitcase,Emperor penguin alarm,Rockhopper penguin drum,Puffin partyhat,Albatross map,Seagull fries,Blue-footed booby shoe,Frigatebird balloon,Pelican burger,Great blue heron rod,Flamingo cocktail,Shoebill frame,Stork bundle,Swan ring,Canada goose cone,Mallard duck stetho,Mandarin duck tie,Bald eagle clapper,Turkey vulture pot,Harpy eagle board,Secretary bird typewriter,Peregrine falcon parcel,Barn owl telephone,Snowy owl gavel,Burrowing owl house,Turkey calendar,Chicken stopsign,Rooster bell,Peacock ticket,Pigeon pretzel,Kakapo pin,Scarlet macaw cookie,Cockatoo mic,Budgie mirror,Kea wheel,Roadrunner sneaker,Potoo stump,Hummingbird flowerpot,Toucan bandage,Rhinoceros hornbill popcorn,Kookaburra tv,Woodpecker hammer,Raven quill,Northern cardinal card,American robin wormapple,Lyrebird harp,Bird-of-paradise berries,House sparrow camera,Crocodile tissues,Alligator ringfloat,Gharial teddy,Komodo dragon campfire,Green iguana thermometer,Chameleon roller,Gecko phone,Frilled lizard umbrellaopen,Thorny devil helmet,Bearded dragon flag,Basilisk lizard surfboard,Horned lizard partyhat,Tuatara globe,Anaconda teddy,King cobra flute,Rattlesnake maraca,Ball python yarn,Sea turtle suitcase,Giant tortoise cake,Snapping turtle broom,Bullfrog mic,Red-eyed tree frog coffee,Poison dart frog stopsign,Cane toad passport,Glass frog sandwich,Axolotl telephone,Fire salamander campfire,Hellbender nametag,Olm candle,Caecilian photo,Great white shark cello,Hammerhead shark hammer,Whale shark cookie,Goblin shark clapper,Greenland shark bulb,Manta ray mask,Stingray icecream,Sawfish chair,Coelacanth newspaper,Electric eel battery,Moray eel teacup,Goldfish castle,Piranha fork,Catfish phone,Salmon map,Anglerfish lantern,Seahorse bundle,Leafy seadragon bowl,Lionfish dice,Pufferfish ball,Ocean sunfish sunscreen,Clownfish horn,Swordfish shield,Oarfish compass,Blobfish camera,Flying fish plane,Mudskipper letter,Betta fish mirror,Flounder sunglasses,Honey bee honeypot,Bumblebee newspaper,Wasp soda,Leafcutter ant trophy,Monarch butterfly suitcase,Caterpillar wormapple,Luna moth sandwich,Ladybug nametag,Dung beetle compass,Rhinoceros beetle dumbbell,Firefly lantern,Housefly bowl,Mosquito cocktail,Dragonfly plane,Cricket cello,Grasshopper spring,Praying mantis pot,Stick insect moneybag,Cockroach shoe,Termite house,Cicada megaphone,Stink bug perfume,Flea tent,Tarantula boot,Black widow bouquet,Jumping spider mitten,Daddy longlegs tie,Scorpion flashlight,Tick sock,Dust mite cushion,Centipede sneaker,Millipede baseball,Lobster pricetag,Crab rosette,Hermit crab teacup,Coconut crab coconut,Japanese spider crab umbrella,Mantis shrimp palette,Shrimp cocktail,Krill toothbrush,Barnacle anchor,Pill bug ball,Horseshoe crab ruler,Octopus puzzle,Giant squid camera,Cuttlefish hanger,Nautilus shipwheel,Vampire squid quill,Garden snail house,Banana slug lunchbox,Giant clam padlock,Oyster necklace,Scallop badge,Jellyfish gradcap,Portuguese man o' war partyhat,Sea anemone comb,Brain coral gradcap,Starfish cake,Sea urchin jackbox,Sand dollar soda,Sea cucumber briefcase,Earthworm umbrellaopen,Leech doctorbag,Tapeworm fork,Tardigrade rocket,Sea sponge bucket,Tyrannosaurus rex sunscreen,Triceratops hanger,Velociraptor popcorn,Stegosaurus leaf,Brachiosaurus cloud,Spinosaurus book,Ankylosaurus truck,Pachycephalosaurus pin,Parasaurolophus vinyl,Therizinosaurus scissors,Carnotaurus fruit,Oviraptor scroll,Archaeopteryx ladder,Pteranodon board,Quetzalcoatlus coffee,Elasmosaurus puzzle,Mosasaurus whistle,Titanoboa parcel,Dimetrodon card,Woolly mammoth icecream,Saber-toothed cat sandwich,Giant ground sloth avocado,Glyptodon wheel,Irish elk tent,Gigantopithecus mailbox,Giant beaver log,Terror bird horseshoe,Giant moa clipboard,Dodo anchor,Great auk pricetag,Passenger pigeon pizza,Quagga roller,Thylacine camera,Steller's sea cow cocktail,Megalodon tooth,Dunkleosteus toothbrush,Helicoprion pizza,Trilobite rocket,Anomalocaris moneybag,Hallucigenia signpost,Ammonite lolly,Meganeura burger,Arthropleura truck,Tully monster checklist`.split(',').map(s => { const i = s.lastIndexOf(' '); return [s.slice(0, i), s.slice(i + 1)]; }));
/* which build each character got, picked so that no two line drawings are alike */
const SALT = {"sit": "87490550604996575620403175086014559164941683718839663609138738177976587938371906048860433175398166509770371808824004014340520063768013447153228689619012923794478404764826740576521421246912054574049174752260038221393025758274954459566774160721788049163113003258451931651806143790111685821525598214412651729940989307515876940840", "keychain": "94093663907999060077170901605677541010337628998080180987106900917283550763351439251089062184573950008080788290727505749039348903020390476790484992591610912058181298262621756103702225905589902348320980007600059418481108333606011078710676205740195850894041822818914538300493944601751191200070337633094669036401470748816205056807", "pillow": "95735230009601038110607774066928979430409935265111642169880050063562728120850112856461043368630097617038205425530407536088100002650162443867321982830160285190208783565311362298058662908756639591225741473546194315000773166910173271001202245311956050013632028190170938581219957362254402990067917448100014275622045989792714816054", "sock": "06464833698240885304820670086789064754609757291014508306754092551800743025070034643622492029808367481234750900787305223238187724572020669953964151164300705503887206126094956170680412962937114476771043068416390262070425615575082174406327565922777310398673383246754794153291083477348906413781548445260206851810729959043674069107", "gift": "87732075086060737018713570760400982741905606930407473040028325330483264205095750000800847450067221330846950028857006151226350303354099189662105956732007203498094402681168567443111356063161723229739578750710877557353804410473704141475250007741250075300015838007053915475208816060785700920901563100610470526583189341134247795453"};
function build(P, row, TOY) {
  const [animal, , , rigs, main, second, toks] = row, [rig, ...ro] = rigs.split(' ');
  const O = Object.fromEntries(ro.map(s => s.split('=')).map(([k, v]) => [k, isNaN(+v) ? v : +v]));
  const T = new Map(toks.split(' ').map(t => { const [k, ...v] = t.split(':'); return [k, v]; }));
  const has = k => T.has(k), val = (k, n = 0) => has(k) ? T.get(k)[n] : undefined, dark = lum(main) < .45;
  const step = (say, hint) => P.step(say, hint);
  const add = (say, hint, pts, col, w) => { step(say, hint).shape(pts, col, w); return P.last(); };
  const behind = (a, say, hint, list, col) => { step(say, hint); list.forEach(p => P.under(a, p, col)); };
  const both = f => [-1, 1].map(f);
  let H, B, hi, bi;

  /* ----- face ----- */
  function eyes(x, y, dx, q) {
    if (has('noface') || has('noeyes')) return;
    const k = val('eye') || 'big';
    step('The eyes', k === 'cross' ? 'Let them look two different ways.' : 'Keep them level with each other.');
    if (has('goggles2')) both(e => P.shape(oval(x + e * dx, y, q * 2, q * 1.8), '#8fd0e8'));
    both(e => { const X = x + e * dx; if (toyEye(e, X, y, q, k)) return;
      if (k === 'happy') return P.line(curve([[X - q, y + q * .3], [X, y - q * .8], [X + q, y + q * .3]]), 1.3);
      const size = { tiny: .45, dot: .7, huge: 1.6, giant: 2.1, redtop: 1.5 }[k] || 1.15, R = q * size;
      if (k === 'dot' || k === 'tiny') { if (dark) P.shape(oval(X, y, R * 1.8), WHITE, .6); P.shape(oval(X, y, R, R * 1.25), INK, .7); return P.wash(oval(X + R * .3, y - R * .4, R * .3), WHITE); }
      P.shape(oval(X, y, R, R * 1.1), k === 'yellow' || k === 'glow' ? '#ffe04a' : k === 'orange' ? '#ffa52a' : k === 'red' || k === 'redtop' ? '#ff5a4a' : k === 'disco' ? '#c9d4f0' : WHITE, .9);
      if (k === 'w') P.line([[-.6, -.3], [-.3, .3], [0, -.2], [.3, .3], [.6, -.3]].map(([a, b]) => [X + a * R, y + b * R]), 1.4);
      else if (k === 'rect') P.shape(rect(X - R * .6, y - R * .22, X + R * .6, y + R * .22), INK, .5);
      else if (k === 'disco') [-.4, .2].forEach(a => { P.line([[X - R * .9, y + a * R], [X + R * .9, y + a * R]], .6); P.line([[X + a * R, y - R], [X + a * R, y + R]], .6); });
      else P.shape(oval(X + (k === 'cross' ? -e * R * .45 : k === 'side' ? R * .4 : 0), y + (k === 'half' || k === 'tired' || k === 'sad' ? R * .35 : k === 'cross' ? e * R * .3 : 0), R * (k === 'stare' || k === 'panic' || k === 'worried' ? .28 : .46)), k === 'cloudy' ? '#b8c4d0' : INK, .5);
      if (k === 'half' || k === 'tired') { P.shape(close(range(13).map(j => { const a = Math.PI + j / 12 * Math.PI; return [X + Math.cos(a) * R, y + Math.sin(a) * R * 1.1]; })), main, .9); if (k === 'tired') P.line(curve([[X - R, y + R * 1.3], [X, y + R * 1.7], [X + R, y + R * 1.3]]), .8); }
      if (k === 'sad' || k === 'worried') P.line([[X - e * R * 1.1, y - R * 1.6], [X + e * R * 1.1, y - R * 1.0]], 1.2);
      if (k === 'bags') { P.line(curve([[X - R, y + R * 1.3], [X, y + R * 1.8], [X + R, y + R * 1.3]]), .9); P.line(curve([[X - R * .7, y + R * 1.8], [X, y + R * 2.2], [X + R * .7, y + R * 1.8]]), .8); }
      if (k === 'cone') P.line(oval(X, y, R * 1.5), 1); });
    if (has('lashes')) { step('Long lashes', 'Three curved flicks on each eye.'); both(e => [0, 1, 2].forEach(j => P.line([[x + e * (dx + q * (.3 + j * .4)), y - q * (1.2 - j * .15)], [x + e * (dx + q * (.6 + j * .65)), y - q * (2.1 - j * .35)]], 1.1))); }
    const br = val('brow') || (k === 'panic' ? 'alarm' : null);
    if (br) { step('The eyebrows', 'Their slant sets the mood.'); both(e => { const X = x + e * dx, Y = y - q * 1.8, s = br === 'angry' ? [e * q, -q * .7, -e * q, q * .4] : br === 'alarm' ? [e * q, q * .2, -e * q * .8, -q * .9] : br === 'one' && e > 0 ? [q, -q * 1.1, -q, -q * .5] : [e * q, 0, -e * q, 0]; if (br === 'bolt') P.line([[X + e * q, Y - q], [X, Y], [X + e * 4, Y + 5], [X - e * q, Y + q * .4]], 2); else P.line([[X + s[0], Y + s[1]], [X + s[2], Y + s[3]]], br === 'heavy' ? 3.4 : 2); }); }
  }
  function mouth(x, y, w) {
    if (has('noface') || has('nomouth') || has('zipmouth') || has('underbite') || val('teeth') === 'rows' && rig === 'fish') return;
    let k = val('mouth') || (has('beak') || has('bill') || has('snout') || has('mustache') ? null : 'smile'); if (!k) return; k = toyMouth(k);
    step('The mouth', 'It sets the mood.');
    const c = (pts, lw = 1.3) => P.line(curve(pts.map(([a, b]) => [x + a * w, y + b * w])), lw), s = pts => close(curve(pts.map(([a, b]) => [x + a * w, y + b * w]), 9));
    if (k === 'smile') c([[-.6, -.1], [0, .35], [.6, -.1]]);
    if (k === 'flat') c([[-.5, .1], [0, .08], [.5, .1]]);
    if (k === 'frown') c([[-.55, .3], [0, -.05], [.55, .3]]);
    if (k === 'smirk') c([[-.4, .15], [.2, .25], [.65, -.2]]);
    if (k === 'wide') c([[-1.5, -.35], [0, .5], [1.5, -.35]], 1.5);
    if (k === 'wobble') P.line(range(25).map(j => [x + (j - 12) * w / 20, y + Math.sin(j * .9) * 3]), 1.2);
    if (k === 'oh' || k === 'pout') P.shape(oval(x, y + w * .15, w * (k === 'pout' ? .32 : .22), w * (k === 'pout' ? .22 : .32)), k === 'pout' ? PINK : '#8c2f3c');
    if (k === 'grin' || k === 'laugh' || k === 'tongue' || k === 'huge') { const q = k === 'huge' ? 1.8 : 1; P.shape(s([[-.75 * q, -.1], [0, .08], [.75 * q, -.1], [.45 * q, .55], [-.45 * q, .55], [-.75 * q, -.1]]), '#8c2f3c'); if (k === 'tongue' || k === 'laugh') P.shape(s([[-.28, .38], [0, .22], [.28, .38], [0, .72], [-.28, .38]]), PINK, .8); }
    if (k === 'scream') P.shape(oval(x, y + w * .3, w * .45, w * .55), '#8c2f3c');
    if (k === 'gape' || k === 'jaws') { const q = k === 'gape' ? 1.25 : 1; P.shape(s([[-1.1 * q, -.25], [0, -.05], [1.1 * q, -.25], [.8 * q, .85 * q], [-.8 * q, .85 * q], [-1.1 * q, -.25]]), '#8c2f3c'); if (k === 'jaws') { step('A row of teeth', 'Little triangles along the top.'); range(6).forEach(j => { const X = x + (j - 2.5) * w * .3; P.shape(close([[X - w * .1, y - w * .03], [X + w * .1, y - w * .03], [X, y + w * .28]]), TOOTH, .7); }); } }
    if (k === 'toothless') { c([[-.8, -.1], [0, .45], [.8, -.1]]); c([[-.95, -.25], [-.78, -.08]], 1); c([[.95, -.25], [.78, -.08]], 1); }
  }
  function muzzle(x, y, u) {
    if (has('noface')) return;
    const mz = val('muzzle');
    if (has('muzzle')) { step('The muzzle', mz === 'couch' ? 'Big and soft, like the arm of a sofa.' : 'A soft oval low on the face.'); if (mz === 'point') P.shape(blob([[x - 34 * u, y + 8 * u], [x, y - 8 * u], [x + 34 * u, y + 8 * u], [x, y + 44 * u]], 8), second); else { const s = mz ? 1.45 : 1; P.shape(oval(x, y + (mz === 'couch' ? 34 : 22) * u, 30 * s * u, (mz === 'couch' ? 34 : 22) * s * u), mz === 'pink' ? '#f7a8b8' : second); } }
    else if (hdark && rig !== 'fish' && !has('beak') && !has('bill') && !has('face') && !has('snout') && !has('mandrill') && (has('mouth') || has('nose') || lum(headCol) < .3)) { step('A pale patch for the mouth', 'So the mouth shows up.'); P.shape(oval(x, y + 24 * u, 34 * u, 22 * u), lum(second) > .6 ? second : '#e8d8c8'); }
    const n = val('nose');
    if (has('nose')) {
      if (n === 'nostrils') { step('Two nostrils', 'A pair of small ovals.'); both(e => P.shape(oval(x + e * 14 * u, y + 12 * u, 6 * u, 9 * u, e * 20), INK, .6)); }
      else if (n === 'bagpipe' || n === 'eggplant' || n === 'melt') { step('A big floppy nose', 'It hangs down over the mouth.'); P.shape(blob([[x - 16 * u, y - 6 * u], [x + 16 * u, y - 6 * u], [x + 20 * u, y + 30 * u], [x + 32 * u, y + 58 * u], [x + 6 * u, y + 72 * u], [x - 16 * u, y + 46 * u]], 9), n === 'eggplant' ? '#b0506a' : second); if (n === 'bagpipe') [14, 30].forEach(d => P.line(curve([[x - 14 * u, y + d * u], [x + 4 * u, y + (d + 6) * u], [x + 20 * u, y + d * u]]), .7)); }
      else if (n === 'spoon') { step('A nose like a spoon', 'A tall oval.'); P.shape(oval(x, y + 6 * u, 15 * u, 26 * u), INK); }
      else if (n === 'blade' || n === 'saw' || n === 'sword' || n === 'red') { /* drawn with the fish */ }
      else if (n === 'straw') { step('A nose like a straw', 'Long, with one bendy part.'); P.shape(tube([[x, y + 8 * u], [x + 30 * u, y + 40 * u], [x + 80 * u, y + 46 * u]], 6 * u, 4 * u), '#8d8794'); }
      else if (n === 'crumple') { step('A crumpled starry nose', 'A little zigzag shape.'); P.shape(close(zig(x, y + 10 * u, 14 * u, 12 * u, 9, .5)), PINK); }
      else { step('The nose', 'A small soft shape.'); P.shape(oval(x, y + 6 * u, 11 * u, 8 * u), n && n[0] === '#' ? n : INK); }
    }
    if (has('whisk') && val('whisk') !== 'ribbon') { step('Whiskers', 'Light flicks on each side.'); both(e => [-8, 4, 16].forEach(d => P.line([[x + e * 22 * u, y + (16 + d / 3) * u], [x + e * 66 * u, y + (12 + d) * u]], .7))); }
    if (val('snout') === 'pig' || val('snout') === 'outlet') { step('The snout', 'A flat oval with two holes.'); P.shape(oval(x, y + 14 * u, 24 * u, 17 * u), '#f7a8b8'); both(e => P.shape(oval(x + e * 9 * u, y + 14 * u, 4.5 * u, 8 * u), '#8c4a5a', .6)); }
    else if (mz === 'pink') { step('Nostrils', 'Two little ovals.'); both(e => P.shape(oval(x + e * 15 * u, y + 16 * u, 5 * u, 8 * u), '#8c4a5a', .6)); }
  }
  function face(x, y, u, o = {}) {
    const ex = o.ex || 25 * u * (val('eye') === 'giant' ? 1.3 : 1), ey = o.ey ?? y - 14 * u;
    if (has('face')) { const c = val('face'); if (c === 'heart') add('A heart shaped face', 'Two bumps at the top, a point below.', blob([[x, ey - 18 * u], [x + 26 * u, ey - 32 * u], [x + 52 * u, ey - 6 * u], [x + 34 * u, y + 28 * u], [x, y + 48 * u], [x - 34 * u, y + 28 * u], [x - 52 * u, ey - 6 * u], [x - 26 * u, ey - 32 * u]], 7), second); else if (c === 'disc') add('A flat round face', 'Like a plate.', oval(x, y + 4 * u, 56 * u, 46 * u), second); else add('The face', 'A rounded shape inside the head.', oval(x, y + 6 * u, 48 * u, 42 * u), c[0] === '#' ? c : second); }
    const s = val('snout');
    if (s && s !== 'pig' && s !== 'outlet') { eyes(x, ey, ex, 11 * u); const len = { long: 62, hose: 120, vac: 44, shovel: 62, thin: 90, straw: 80 }[s] * u, w = { long: 16, hose: 16, vac: 20, shovel: 28, thin: 10, straw: 8 }[s] * u, ex2 = x + (s === 'hose' ? 8 * u : 0); add(s === 'hose' ? 'A nose like a vacuum hose' : s === 'straw' ? 'A face like a drinking straw' : 'A long snout', 'It points down towards the floor.', tube([[x, y], [x + (s === 'hose' ? 26 * u : 0), y + len * .6], [ex2, y + len]], w * 1.3, s === 'shovel' ? w * 1.3 : s === 'vac' ? w : w * .7), second); step('Nostrils', 'Two dots at the end.'); both(e => P.dot(ex2 + e * 5 * u, y + len, 4)); if (val('tongue') === 'ribbon') add('A ribbon tongue', 'Long and wiggly.', tube([[x + 14 * u, y + len], [x + 50 * u, y + len + 16 * u], [x + 30 * u, y + len + 44 * u], [x + 62 * u, y + len + 62 * u]], 6 * u, 4 * u), PINK); return; }
    muzzle(x, y, u);
    eyes(x, ey, ex, 11 * u);
    const my = y + 30 * u + (val('muzzle') === 'couch' ? 30 * u : 0);
    if (has('beak')) beak(x, y, u); else if (has('bill')) { add('A duck bill', 'Wide and flat.', blob([[x - 34 * u, y + 8 * u], [x, y], [x + 34 * u, y + 8 * u], [x + 30 * u, y + 32 * u], [x, y + 40 * u], [x - 30 * u, y + 32 * u]], 8), '#5a5f70'); both(e => P.dot(x + e * 7 * u, y + 10 * u, 3)); } else mouth(x, my, 30 * u);
    if (has('mustache')) { add('A huge mustache', 'Two bushy halves that meet in the middle.', blob([[x, y + 10 * u], [x + 40 * u, y + 6 * u], [x + 82 * u, y + 34 * u], [x + 44 * u, y + 40 * u], [x, y + 30 * u], [x - 44 * u, y + 40 * u], [x - 82 * u, y + 34 * u], [x - 40 * u, y + 6 * u]], 7), '#e8ddc8'); P.shape(oval(x, y + 8 * u, 13 * u, 9 * u), INK); both(e => [30, 46, 62].forEach(a => P.dot(x + e * a * u, y + 24 * u, 3))); }
    const tusk = val('tusk');
    if (tusk) { step('The tusks', 'Curved points on each side.'); both(e => { const p = tusk === 'huge' ? [[16, 36], [22, 100], [14, 170]] : tusk === 'handle' ? [[20, 36], [62, 44], [72, 6]] : [[24, 44], [66, 120], [120, 92], [86, 58]]; P.shape(tube(p.map(([a, b]) => [x + e * a * u, y + b * u]), 9 * u, 2 * u), TOOTH); }); }
    if (has('fang')) { const saber = val('fang') === 'saber'; step(saber ? 'Two enormous fangs' : 'Two little fangs', 'Sharp triangles.'); both(e => P.shape(close([[x + e * 8 * u, my + 4 * u], [x + e * 22 * u, my + 2 * u], [x + e * 14 * u, my + (saber ? 110 : 22) * u]]), TOOTH, .8)); }
    if (has('teeth') && val('teeth') !== 'rows') { const k = val('teeth'); if (k === 'two') { step('Two marshmallow teeth', 'Rounded squares.'); both(e => P.shape(blob([[x + e * 8 * u, my + 4 * u], [x + e * 26 * u, my + 4 * u], [x + e * 25 * u, my + 24 * u], [x + e * 10 * u, my + 24 * u]], 6), TOOTH, .8)); } else { step('Two big front teeth', 'Flat bottoms.'); both(e => P.shape(rect(x + e * 7 * u - 6.5 * u, my + 4 * u, x + e * 7 * u + 6.5 * u, my + (k === 'shovel' ? 40 : 26) * u), k === 'orange' ? '#ff9a2a' : TOOTH, .8)); } }
    const t = val('tongue');
    if (t === 'long') add('A very long tongue', 'It hangs right down.', blob([[x - 12 * u, my + 6 * u], [x + 12 * u, my + 6 * u], [x + 17 * u, my + 46 * u], [x, my + 62 * u], [x - 17 * u, my + 46 * u]], 8), PINK);
    if (t === 'fork') { add('A forked tongue', 'A thin ribbon that splits.', tube([[x, my + 4 * u], [x + 8 * u, my + 30 * u], [x, my + 44 * u]], 4 * u), PINK); P.line([[x - 10 * u, my + 58 * u], [x, my + 44 * u], [x + 12 * u, my + 56 * u]], 2); }
    if (t === 'blower') add('A party blower tongue', 'It curls up at the end.', tube([[x, my + 6 * u], [x + 50 * u, my + 16 * u], [x + 70 * u, my - 4 * u], [x + 52 * u, my - 10 * u]], 7 * u, 5 * u), PINK);
  }
  function beak(x, y, u) {
    const k = val('beak'), O1 = '#f7a83a', p = pts => pts.map(([a, b]) => [x + a * u, y + b * u]), mk = (say, pts, col, round) => add(say, 'Draw the outline first, then where it closes.', round ? blob(p(pts), 8) : close(p(pts)), col);
    if (k === 'needle') return mk('A needle beak', [[-6, 2], [6, 0], [78, 60], [72, 64]], '#4a3a32');
    if (k === 'long') { mk('A long pointed beak', [[-12, 0], [12, -4], [92, 22], [-8, 24]], O1); return P.line(p([[0, 12], [70, 21]]), .7); }
    if (k === 'pointed') { mk('A pointed beak', [[-18, 2], [0, -6], [18, 2], [4, 46], [-4, 46]], O1); return P.line(p([[0, 8], [0, 40]]), .7); }
    if (k === 'thick') { mk('A thick beak', [[-26, 0], [0, -8], [26, 0], [0, 44]], '#6a6a7a'); return P.line(p([[-20, 12], [20, 12]]), .8); }
    if (k === 'flat' || k === 'swan') { mk('A flat rounded beak', [[-24, 4], [0, -6], [24, 4], [18, 26], [0, 34], [-18, 26]], k === 'swan' ? O1 : '#e8b02a', true); if (k === 'swan') P.shape(oval(x, y - 6 * u, 13 * u, 9 * u), INK); return P.line(p([[-18, 18], [18, 18]]), .7); }
    if (k === 'hook' || k === 'hookbig' || k === 'parrot' || k === 'axe' || k === 'hooked') { const s = k === 'hook' ? 1 : k === 'axe' ? 1.7 : 1.4; mk('A hooked beak', [[-22 * s, -2], [0, -10 * s], [22 * s, -2], [12 * s, 24 * s], [1, 40 * s], [-5, 28 * s], [-14 * s, 18 * s]], k === 'axe' ? '#e8a030' : k === 'parrot' ? '#8a8a96' : GOLD, true); return P.line(p([[-12 * s, 14 * s], [0, 20 * s], [12 * s, 14 * s]]), .8); }
    if (k === 'puffin') { mk('A clown beak', [[-28, 0], [0, -10], [28, 0], [0, 46]], '#ff6a2a'); P.line(p([[-20, 10], [20, 10]]), 1); return P.line(p([[-12, 24], [12, 24]]), 1); }
    if (k === 'flamingo') { mk('A bent beak', [[-18, -4], [18, -4], [22, 18], [10, 42], [-2, 28], [-16, 16]], '#ffe0e8', true); return P.shape(close(p([[20, 24], [10, 42], [0, 30]])), INK, .7); }
    if (k === 'clog') { mk('A beak like a wooden shoe', [[-30, -8], [0, -18], [30, -8], [34, 30], [0, 56], [-34, 30]], '#d8b878', true); return P.line(curve(p([[-28, 16], [0, 26], [28, 16]])), 1); }
    if (k === 'pelican') { mk('A huge beak pouch', [[-24, 0], [24, 0], [44, 60], [20, 112], [-20, 112], [-44, 60]], '#f7c04a', true); return add('The top of the beak', 'A long narrow shape over the pouch.', blob(p([[-13, -6], [13, -6], [10, 60], [0, 104], [-10, 60]]), 8), second); }
    if (k === 'toucan') { mk('An enormous beak', [[-20, -14], [46, -30], [116, 4], [126, 44], [88, 30], [30, 28], [-18, 20]], '#ffb02a', true); P.shape(close(p([[96, -4], [116, 4], [126, 44], [100, 30]])), RED, .7); return P.line(curve(p([[-18, 10], [50, 8], [120, 28]])), 1); }
    if (k === 'hornbill') { mk('A long curved beak', [[-20, -4], [30, -6], [86, 22], [108, 56], [70, 40], [20, 30], [-16, 22]], GOLD, true); return add('A second banana on top', 'It curves up over the first.', blob(p([[-8, -10], [26, -44], [88, -52], [60, -28], [28, -8]]), 8), '#ff8a2a'); }
    if (k === 'board') { mk('A very long flat beak', [[-20, -4], [20, -4], [24, 90], [0, 116], [-24, 90]], '#e8b02a', true); return P.line(p([[0, 0], [0, 108]]), .8); }
    mk('A little beak', [[-16, 6], [0, -4], [16, 6], [0, 28]], O1); P.line(p([[-13, 10], [0, 13], [13, 10]]), .8);
  }
  /* ----- things on the head ----- */
  function headBits() {
    const { x, y, rx, ry } = H, u = rx / 70, ear = val('ear'), ec = val('ear', 1) || main, inner = val('ear', 1) || second;
    const earPair = (say, hint, outer, inr) => { step(say, hint); both(e => P.under(hi, outer(e), ec)); if (inr) both(e => P.under({ z: hi.z + .1 }, inr(e), inner)); };
    if (has('mane')) { const c = val('mane'); behind(hi, 'A great big mane', 'Zigzags all the way round the face.', [close(zig(x, y + 4, rx * (TOY === 'pillow' ? 1.2 : 1.4), ry * (TOY === 'pillow' ? 1.25 : 1.4), 18, c === '#e8741a' ? .45 : .22))], c); }
    if (has('fluff') && rig === 'up') behind(hi, 'Fluff all round', 'Lots of little scallops.', [close(bumps(x, y, rx * 1.12, ry * 1.12, 18, .14))], main);
    if (has('fur')) behind(hi, 'A furry hood', 'Scallops right round the head.', [close(bumps(x, y, rx * 1.2, ry * 1.2, 16, .12))], second === '#f4a6a0' ? main : second);
    if (ear === 'round') earPair('Round ears', 'Half circles on top of the head.', e => oval(x + e * rx * .72, y - ry * .72, 24 * u), e => oval(x + e * rx * .76, y - ry * .78, 11 * u));
    if (ear === 'tiny') earPair('Tiny ears', 'Two little bumps.', e => oval(x + e * rx * .7, y - ry * .74, 14 * u));
    if (ear === 'giant') earPair('Enormous round ears', 'Wider than the head itself.', e => oval(x + e * rx * 1.02, y - ry * .7, 52 * u), e => oval(x + e * rx * 1.12, y - ry * .8, 30 * u));
    if (ear === 'point') earPair('Pointed ears', 'Two triangles.', e => close([[x + e * rx * .2, y - ry * .9], [x + e * rx * .82, y - ry * 1.55], [x + e * rx * .97, y - ry * .35]]), e => close([[x + e * rx * .47, y - ry * .98], [x + e * rx * .76, y - ry * 1.3], [x + e * rx * .84, y - ry * .78]]));
    if (ear === 'bent') earPair('One ear up, one folded', 'The right one flops over.', e => e > 0 ? close([[x + rx * .25, y - ry * .9], [x + rx * .85, y - ry * 1.4], [x + rx * 1.35, y - ry * 1.0], [x + rx * .9, y - ry * .45]]) : close([[x - rx * .2, y - ry * .9], [x - rx * .82, y - ry * 1.55], [x - rx * .97, y - ry * .35]]));
    if (ear === 'huge' || ear === 'bat') earPair(ear === 'bat' ? 'Great big bat ears' : 'Two huge ears', 'Each one as big as the face.', e => blob([[x + e * rx * .2, y - ry * .7], [x + e * rx * .9, y - ry * 2.05], [x + e * rx * 1.75, y - ry * 1.75], [x + e * rx * 1.05, y - ry * .15]], 8), e => blob([[x + e * rx * .55, y - ry * .9], [x + e * rx * .98, y - ry * 1.75], [x + e * rx * 1.45, y - ry * 1.58], [x + e * rx, y - ry * .65]], 8));
    if (ear === 'long') earPair('Long ears', 'Tall leaf shapes.', e => oval(x + e * rx * .55, y - ry * 1.35, 19 * u, 56 * u, e * 22), e => oval(x + e * rx * .57, y - ry * 1.38, 9 * u, 40 * u, e * 22));
    if (ear === 'drag') earPair('Ears that reach the floor', 'Very long and floppy.', e => tube(TOY === 'pillow' ? [[x + e * rx * .55, y - ry * .7], [x + e * rx * 1.02, y - ry * .8], [x + e * rx * 1.1, y + ry * .5]] : [[x + e * rx * .45, y - ry * .7], [x + e * rx * 1.15, y - ry * .95], [x + e * rx * 1.3, y + ry * .4], [x + e * rx * 1.38, y + ry * 1.2]], 15 * u, 21 * u));
    if (ear === 'donkey') earPair('Very long ears', 'Longer than you think.', e => oval(x + e * rx * .75, y - ry * 1.55, 20 * u, 78 * u, e * 26), e => oval(x + e * rx * .77, y - ry * 1.58, 9 * u, 56 * u, e * 26));
    if (ear === 'flop') { step('Floppy ears', 'They hang down beside the face.'); both(e => P.shape(blob([[x + e * rx * .72, y - ry * .65], [x + e * rx * 1.22, y - ry * .4], [x + e * rx * 1.28, y + ry * .45], [x + e * rx * 1.02, y + ry * .55], [x + e * rx * .84, y]], 8), dark ? '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(main.slice(i, i + 2), 16), 255, .2)).toString(16).padStart(2, '0')).join('') : lum(second) > .8 ? main : second)); }
    if (ear === 'jug' || ear === 'sheet') { const s = ear === 'sheet' ? (TOY === 'pillow' ? 1.15 : 1.6) : 1; earPair(ear === 'sheet' ? 'Ears like bedsheets' : 'Ears that stick out', 'One on each side.', e => blob([[x + e * rx * .7, y - ry * .5], [x + e * (rx + 36 * u * s), y - ry * .55 * s], [x + e * (rx + 42 * u * s), y + ry * .35 * s], [x + e * rx * .75, y + ry * .45]], 8), e => oval(x + e * (rx + 16 * u * s), y - ry * .06, 15 * u * s, 22 * u * s)); }
    if (ear === 'cloud') earPair('Fluffy ears', 'Little clouds.', e => close(bumps(x + e * rx * .95, y - ry * .55, 32 * u, 32 * u, 9, .16)), e => oval(x + e * rx * 1.02, y - ry * .58, 14 * u));
    if (has('horn')) {
      const k = val('horn'), col = k === 'antler' || k === 'giantantler' || k === 'moose' ? '#c8955a' : '#f2e2b8';
      const pair = (say, path, w0, w1, c = col) => behind(hi, say, 'Match one side to the other.', both(e => tube(path.map(([a, b]) => [x + e * a * rx, y + b * ry]), w0 * u, w1 * u)), c);
      if (k === 'small') pair('Two horns', [[.6, -.7], [1.1, -.9], [1.1, -1.35]], 11, 3);
      if (k === 'wide') pair('Wide horns', [[.7, -.5], [1.5, -.55], [1.75, -1.15]], 14, 4);
      if (k === 'goat') pair('Curved horns', [[.35, -.85], [.55, -1.6], [1.15, -1.5]], 13, 3);
      if (k === 'knobs') { pair('Two knobbly horns', [[.35, -.85], [.42, -1.45]], 7, 7, main); step('Bobbles on the horns', 'A round knob on each.'); both(e => P.shape(oval(x + e * rx * .42, y - ry * 1.55, 13 * u), BROWN)); }
      if (k === 'antler' || k === 'giantantler') { const s = k === 'antler' ? 1 : 1.75; pair('Branching antlers', [[.35, -.85], [.6 * s, -.85 - .7 * s], [s, -.85 - s]], 9, 4); pair('Antler branches', [[.55 * s, -.85 - .6 * s], [1.15 * s, -.85 - .45 * s], [1.45 * s, -.85 - .7 * s]], 6, 3); pair('One more branch', [[.6 * s, -.85 - .75 * s], [.4 * s, -.85 - 1.15 * s]], 5, 3); }
      if (k === 'moose') behind(hi, 'Antlers like satellite dishes', 'Wide flat shapes with points.', both(e => blob([[.3, -.75], [1.0, -1.0], [1.05, -1.75], [1.35, -1.35], [1.6, -1.95], [1.75, -1.35], [2.15, -1.6], [2.0, -1.0], [1.5, -.75], [.8, -.65]].map(([a, b]) => [x + e * a * rx, y + b * ry]), 5)), col);
      if (k === 'rhino') add('A bent felt horn', 'A cone with a little kink.', blob([[x - 16 * u, y + 2 * u], [x - 4 * u, y - 30 * u], [x + 14 * u, y - 52 * u], [x + 10 * u, y - 26 * u], [x + 18 * u, y + 2 * u]], 8), col);
      if (k === 'devil') pair('Devil horns', [[.6, -.7], [1.05, -1.05], [.95, -1.5]], 14, 2);
      if (k === 'triple') { pair('Two long horns', [[.4, -.6], [.65, -1.35], [.55, -1.8]], 13, 2); add('One horn on the nose', 'A short cone.', close([[x - 13 * u, y + 6 * u], [x, y - 36 * u], [x + 13 * u, y + 6 * u]]), col); }
      if (k === 'opener') { const opener = animal === 'Rhinoceros beetle'; if (opener) { behind(hi, 'A bottle opener horn', 'A bar with a ring at the end.', [tube([[x, y - ry * .8], [x, y - ry * 1.5]], 11 * u), oval(x, y - ry * 1.75, 26 * u, 22 * u)], '#c8ced8'); P.shape(oval(x, y - ry * 1.75, 12 * u, 9 * u), '#eef3fb'); } else { behind(hi, 'A candy swirl tusk', 'A very long thin cone.', [close([[x - 13 * u, y - ry * .7], [x, y - ry * 2.9], [x + 13 * u, y - ry * .7]])], '#fff0c8'); [1.2, 1.6, 2.0, 2.4].forEach((d, i) => P.line([[x - 9 * u + i * 2 * u, y - ry * d], [x + 9 * u - i * 2 * u, y - ry * (d + .2)]], 1.4)); } }
    }
    if (has('frill')) { const k = val('frill'); behind({ z: hi.z - 1 }, k === 'solid' ? 'A giant frill' : 'An umbrella collar', 'A huge fan behind the head.', [close(bumps(x, y, rx * 1.6, ry * 1.55, 14, .1))], second); step('Ribs on the frill', 'Lines pointing outwards.'); range(9).forEach(j => { const a = -100 + j * 25; P.under({ z: hi.z - .1 }, tube([1.12, 1.44].map(q => [x + Math.sin(a * DEG) * rx * q, y - Math.cos(a * DEG) * ry * q]), 2), main); }); }
    if (has('gills')) { step(val('gills') === 'headphone' ? 'Feathery headphone gills' : 'Frilly gills', 'Three on each side.'); both(e => [-.55, -.05, .45].forEach(d => P.under(hi, close(bumps(x + e * rx * 1.2, y + d * ry, rx * .32, 11 * u, 7, .3)), second))); }
    if (has('dandelion')) behind(hi, 'A dandelion fluff head', 'Short spikes all round.', [close(zig(x, y, rx * 1.15, ry * 1.15, 30, .2))], '#f4ead4');
    if (has('cheeks')) { const k = val('cheeks'); if (k === 'balloon') behind(hi, 'Two balloon cheeks', 'Big circles on each side.', both(e => oval(x + e * rx * .95, y + ry * .3, rx * .55)), main); else if (k === 'disc') behind(hi, 'Wide flat cheeks', 'Like a satellite dish.', [oval(x, y + ry * .1, rx * 1.55, ry)], '#b0582a'); else if (k === 'huge') behind(hi, 'Giant cheeks', 'So big they reach the ears.', both(e => oval(x + e * rx * .8, y + ry * .15, rx * .5, ry * .7)), main); else if (k === 'acorns') behind(hi, 'Cheeks full of acorns', 'Lumpy on both sides.', both(e => close(bumps(x + e * rx * .9, y + ry * .35, rx * .45, ry * .4, 6, .2))), main); }
    if (has('crest')) { const k = val('crest'), top = y - ry;
      if (k === 'big' || k === 'point') behind(hi, 'A pointed crest', 'It sweeps up and back.', [blob([[x - 30 * u, top + 14 * u], [x + 6 * u, top - (k === 'big' ? 66 : 50) * u], [x + 26 * u, top - 20 * u], [x + 32 * u, top + 14 * u]], 7)], k === 'big' ? second : main);
      else if (k === 'helmet') behind(hi, 'A tall padded dome', 'A rounded ridge on top.', [blob([[x - 30 * u, top + 12 * u], [x - 18 * u, top - 44 * u], [x + 18 * u, top - 50 * u], [x + 32 * u, top + 12 * u]], 8)], '#c8a878');
      else if (k === 'tube') behind(hi, 'A long trombone crest', 'It swoops off the back of the head.', [tube([[x, top + 10 * u], [x + 46 * u, top - 46 * u], [x + 118 * u, top - 38 * u]], 18 * u, 10 * u)], second);
      else if (k === 'back') behind(hi, 'A crest pointing back', 'A long flat point.', [blob([[x - 10 * u, top + 8 * u], [x + 100 * u, top - 46 * u], [x + 36 * u, top + 26 * u]], 7)], RED);
      else if (k === 'side') behind(hi, 'Spiky yellow eyebrows', 'They shoot out sideways.', both(e => close([[x + e * rx * .2, y - ry * .55], [x + e * rx * 1.6, y - ry * 1.05], [x + e * rx * 1.15, y - ry * .7], [x + e * rx * 1.55, y - ry * .5], [x + e * rx * .3, y - ry * .35]])), GOLD);
      else if (k === 'fin') behind(hi, 'A fin on its head', 'A small sail.', [blob([[x - 20 * u, top + 8 * u], [x + 8 * u, top - 40 * u], [x + 34 * u, top + 14 * u]], 7)], second);
      else { const c = k === 'mohawk' ? GOLD : k === 'red' ? RED : k === 'punk' ? BROWN : main, list = k === 'double' ? [-34, -20, 20, 34] : [-30, -15, 0, 15, 30]; behind(hi, k === 'pins' ? 'A little pin crown' : 'A crest of feathers', 'Flick them upwards.', list.map(d => k === 'pins' ? tube([[x + d * u * .6, top + 6 * u], [x + d * u, top - 30 * u]], 2.5 * u, 6 * u) : tube([[x + d * u * .5, top + 14 * u], [x + d * u, top - 22 * u], [x + d * u * 1.7 + 8 * u, top - (46 - Math.abs(d) * .4) * u]], 9 * u, 2 * u)), c); } }
    if (has('quills')) behind(hi, 'Quills behind the ears', 'Thin feathers with dark tips.', [-1, 1].flatMap(e => [0, 1, 2].map(j => tube([[x + e * rx * .6, y - ry * .5], [x + e * (rx * 1.3 + j * 12), y - ry * (1.3 - j * .35)]], 2.5, 7))), INK);
    if (has('crown')) add('A tiny crown', 'Three points.', close([[x - 24 * u, y - ry * .9], [x - 28 * u, y - ry * 1.45], [x - 11 * u, y - ry * 1.18], [x, y - ry * 1.55], [x + 11 * u, y - ry * 1.18], [x + 28 * u, y - ry * 1.45], [x + 24 * u, y - ry * .9]]), GOLD);
    if (has('headdress')) behind(hi, 'A red feather headdress', 'Long wavy plumes.', [-32, -16, 0, 16, 32].map(d => tube([[x + d * u * .5, y - ry * .8], [x + d * u * 1.6, y - ry * 1.7], [x + d * u * 2.6 + 10, y - ry * 1.9]], 4, 8 * u)), RED);
  }
  function headMarks() {
    const { x, y, rx, ry } = H, u = rx / 70, m = val('mask');
    if (m === 'patches') { step('Big eye patches', 'Tilted ovals round the eyes.'); both(e => P.shape(oval(x + e * 27 * u, y - 10 * u, 20 * u, 26 * u, e * 35), '#3a3038')); }
    if (m === 'bandit') add('A bandit mask', 'A band right across the eyes.', blob([[x - rx * .82, y - 16 * u], [x - 30 * u, y - 36 * u], [x, y - 24 * u], [x + 30 * u, y - 36 * u], [x + rx * .82, y - 16 * u], [x + 30 * u, y + 6 * u], [x, y - 6 * u], [x - 30 * u, y + 6 * u]], 7), '#3a3038');
    if (m === 'black') add('A black mask', 'Round the eyes and beak.', blob([[x - rx * .6, y - 26 * u], [x, y - 36 * u], [x + rx * .6, y - 26 * u], [x + 28 * u, y + 22 * u], [x, y + 44 * u], [x - 28 * u, y + 22 * u]], 7), INK);
    if (m === 'cheeks') { step('White cheek patches', 'One under each eye.'); both(e => P.shape(oval(x + e * rx * .55, y + ry * .22, 24 * u, 17 * u), second)); }
    if (m === 'muzzle') add('A dark muzzle', 'A wide patch round the nose.', oval(x, y + 20 * u, 40 * u, 28 * u), '#7a6050');
    if (m === 'stripes') { step('Stripes through the eyes', 'A dark band on each side.'); both(e => P.shape(blob([[x + e * 8 * u, y - 24 * u], [x + e * rx * .9, y - 4 * u], [x + e * rx * .86, y + 16 * u], [x + e * 18 * u, y]], 7), '#5a4a32')); }
    if (has('mandrill')) { add('The long red stripe', 'Down the middle of the face.', blob([[x - 9 * u, y - 24 * u], [x + 9 * u, y - 24 * u], [x + 16 * u, y + 30 * u], [x, y + 40 * u], [x - 16 * u, y + 30 * u]], 7), RED); step('Blue ridges', 'Curves on each side.'); both(e => P.shape(oval(x + e * 26 * u, y + 16 * u, 14 * u, 30 * u, -e * 20), '#3a8fe0')); }
    if (has('tears')) { if (val('tears') === 'two') { step('Two felt tears', 'Under one eye.'); [0, 1].forEach(j => P.shape(blob([[x + 28 * u + j * 9, y + 2 * u + j * 18 * u], [x + 34 * u + j * 9, y + 14 * u + j * 18 * u], [x + 22 * u + j * 9, y + 14 * u + j * 18 * u]], 6), '#7ac8f0', .7)); } else { step('Racing stripe tear marks', 'From each eye to the mouth.'); both(e => P.shape(tube([[x + e * 18 * u, y - 4 * u], [x + e * 34 * u, y + 14 * u], [x + e * 28 * u, y + 38 * u]], 3.5 * u, 2 * u), INK, .6)); } }
    if (has('toupee')) add('A white toupee', 'A smooth cap right over the top.', blob([[x - rx * .9, y - ry * .42], [x - rx * .6, y - ry * .98], [x, y - ry * 1.12], [x + rx * .6, y - ry * .98], [x + rx * .9, y - ry * .42], [x, y - ry * .62]], 8), second);
    if (has('chinstrap')) add('A white chin strap', 'It wraps under the face.', blob([[x - rx * .85, y - 6 * u], [x - 30 * u, y + 20 * u], [x, y + 30 * u], [x + 30 * u, y + 20 * u], [x + rx * .85, y - 6 * u], [x + 34 * u, y + ry * .82], [x, y + ry * .98], [x - 34 * u, y + ry * .82]], 7), WHITE);
    if (has('wrinkle')) { step('Wrinkles', 'Soft short curves.'); [-.45, -.6, -.75].forEach((d, j) => P.line(curve([[x - (30 - j * 7) * u, y + d * ry], [x, y + (d - .08) * ry], [x + (30 - j * 7) * u, y + d * ry]]), .8)); both(e => [0, 1].forEach(j => P.line(curve([[x + e * rx * .7, y + (.15 + j * .22) * ry], [x + e * rx * .52, y + (.28 + j * .2) * ry], [x + e * rx * .6, y + (.42 + j * .18) * ry]]), .8))); }
    if (has('forehead')) { step('A great big forehead', 'A soft curve high on the head.'); P.line(curve([[x - rx * .75, y - ry * .3], [x, y - ry * .55], [x + rx * .75, y - ry * .3]]), 1); }
  }
  function headTop() {
    const { x, y, rx, ry } = H, u = rx / 70, top = y - ry;
    if (has('hair')) add('Salon grade hair', 'A sweep over the forehead.', blob([[x - rx * .5, top + 8 * u], [x, top - 24 * u], [x + rx * .6, top - 6 * u], [x + rx * 1.05, y + ry * .3], [x + rx * .72, y - ry * .1], [x + rx * .2, top + 20 * u]], 8), val('hair'));
    if (has('mohawk')) add('A stiff mohawk', 'Spikes standing up.', close([[x - 34 * u, top + 12 * u], ...range(7).flatMap(j => [[x + (-30 + j * 10) * u, top - (26 - (j % 2) * 8) * u], [x + (-25 + j * 10) * u, top - 6 * u]]), [x + 36 * u, top + 12 * u]]), has('zebra') ? INK : second === '#f4e2b0' ? BROWN : '#6a5248');
    if (val('bangs') === 'one') add('Bangs over one eye', 'A thick fringe.', blob([[x - rx * .8, top + 24 * u], [x - 10 * u, top - 10 * u], [x + 20 * u, top + 12 * u], [x - 6 * u, y - 12 * u], [x - rx * .55, y + 2 * u]], 8), second);
    else if (has('bangs')) add('Very long bangs', 'They cover the eyes completely.', close([...curve([[x - rx * .9, y - ry * .3], [x - rx * .5, top - 10 * u], [x + rx * .5, top - 10 * u], [x + rx * .9, y - ry * .3]]), ...range(13).map(j => [x + rx * .9 - j * rx * .15, y - ry * .02 + (j % 2) * 16 * u])]), second);
    if (has('cowlick')) { step('Three swirly cowlicks', 'Little curls on top.'); [-30, 0, 30].forEach(d => P.line(range(20).map(j => polar(x + d * u, top - 4 * u, j * 24, 3 + j * .7 * u)), 1.6)); }
    if (has('witch')) add('Witchy hair', 'Wild and pointed.', close([[x - 46 * u, top + 26 * u], [x - 64 * u, top - 14 * u], [x - 28 * u, top + 2 * u], [x - 20 * u, top - 34 * u], [x, top - 2 * u], [x + 26 * u, top - 38 * u], [x + 30 * u, top + 2 * u], [x + 66 * u, top - 10 * u], [x + 46 * u, top + 26 * u], [x, top + 14 * u]]), '#8a8a96');
    if (has('sweep')) add('A side swept hairdo', 'One big wave.', blob([[x - rx * .9, top + 30 * u], [x - rx * .3, top - 36 * u], [x + rx * .8, top - 20 * u], [x + rx * 1.25, top + 40 * u], [x + rx * .6, top + 12 * u], [x, top + 14 * u]], 8), val('mane') || second);
    if (has('topiary')) add('A topiary haircut', 'A tall cloud of curls.', close(bumps(x, top - 4 * u, rx * .7, ry * .55, 10, .16)), main);
    if (has('wool')) add('A woolly top', 'Little scallops.', close(bumps(x, top + 4 * u, rx * .7, ry * .36, 9, .18)), second);
    if (has('towel') && animal === 'Snow monkey') add('A folded towel', 'A flat stack on top.', rect(x - 36 * u, top - 14 * u, x + 36 * u, top + 8 * u), '#8fd0e8');
    if (has('helmet')) add('A small foam helmet', 'A half dome.', blob([[x - 34 * u, top + 16 * u], [x - 26 * u, top - 18 * u], [x + 26 * u, top - 18 * u], [x + 34 * u, top + 16 * u]], 8), '#3a9fe8');
    const hat = val('hat');
    if (hat === 'hard') { add('A hard hat', 'A dome with a brim.', blob([[x - 46 * u, top + 16 * u], [x - 34 * u, top - 28 * u], [x + 34 * u, top - 28 * u], [x + 46 * u, top + 16 * u]], 8), GOLD); P.shape(rect(x - 60 * u, top + 10 * u, x + 60 * u, top + 22 * u), GOLD); }
    if (hat === 'feather') { add('A little hat with a feather', 'A soft cap.', blob([[x - 36 * u, top + 14 * u], [x - 24 * u, top - 20 * u], [x + 24 * u, top - 20 * u], [x + 36 * u, top + 14 * u]], 8), '#3f8a58'); P.shape(tube([[x + 22 * u, top - 8 * u], [x + 48 * u, top - 46 * u], [x + 72 * u, top - 50 * u]], 9 * u, 2), RED); }
    if (has('hairpatch')) { step('Confusing patches of hair', 'A few odd tufts.'); [[-34, 4], [6, -4], [38, 10]].forEach(([a, b]) => [-7, 0, 7].forEach(d => P.line(curve([[x + a * u + d, top + b * u + 6], [x + a * u + d * 1.6, top + b * u - 8], [x + a * u + d * 2.6 + 3, top + b * u - 14]]), 1.4))); }
  }

  function belly() {
    const { x, y, rx, ry } = B;
    if (has('noface')) return;
    if (has('tux')) add('A white front', 'A tall oval.', blob([[x, y - ry * .85], [x + rx * .6, y - ry * .3], [x + rx * .68, y + ry * .5], [x, y + ry * .9], [x - rx * .68, y + ry * .5], [x - rx * .6, y - ry * .3]], 8), WHITE);
    else if (val('pat') !== 'patchwork') add('A pale tummy', 'An oval low on the body.', oval(x, y + ry * .28, rx * .58, ry * .56), has('blockbody') ? WHITE : second);
    if (val('belly') === 'pleats') { step('Pleats', 'Long lines down the tummy.'); [-.3, -.1, .1, .3].forEach(d => P.line([[x + d * rx, y - ry * .2], [x + d * rx, y + ry * .75]], .8)); }
    if (has('zipper')) { step('A zip', 'A line with little teeth.'); P.line([[x, y - ry * .35], [x, y + ry * .8]], 1.2); range(8).forEach(j => P.line([[x - 6, y - ry * .3 + j * ry * .14], [x + 6, y - ry * .3 + j * ry * .14]], .8)); P.shape(rect(x - 5, y - ry * .48, x + 5, y - ry * .3), GOLD, .7); }
  }
  function marks() {
    const { x, y, rx, ry } = B, p = val('pat'), inB = (a, b) => [x + a * rx, y + b * ry];
    const stripe = (e, b, len) => close([inB(e * .97, b - .08), inB(e * (.97 - len), b + .02), inB(e * .97, b + .09)]);
    if (p === 'crooked') { step('Crooked stripes', 'No two quite the same.'); both(e => [-.3, .05, .42].forEach((b, j) => P.shape(stripe(e, b + e * j * .04, .34 + j * .08), '#3a2a22', .7))); P.shape(close([inB(-.1, -.96), inB(.04, -.5), inB(.16, -.95)]), '#3a2a22', .7); }
    if (p === 'spots') { step('Spots', 'Different sizes, spread out.'); [[-.68, -.3, 13], [.66, -.38, 10], [-.74, .25, 9], [.72, .15, 14], [-.55, .66, 11], [.6, .64, 9], [0, -.62, 8], [.32, -.58, 6]].forEach(([a, b, r]) => P.shape(oval(...inB(a, b), r), dark ? second : '#7a5232', .6)); }
    if (p === 'cow' || p === 'patches') { step('Big patches', 'Blobby shapes like maps.'); [[-.62, -.28, .34], [.6, .18, .4], [-.4, .62, .24]].forEach(([a, b, r]) => P.shape(blob(range(6).map(j => polar(...inB(a, b), j * 60, rx * r * (.7 + (j % 3) * .22))), 7), second, .7)); }
    if (p === 'zebra') { step('Bold stripes', 'Thick bands from both sides.'); both(e => [-.5, -.16, .18, .52].forEach(b => P.shape(stripe(e, b, .46), INK, .6))); }
    if (p === 'patchwork') { step('Patches', 'Little many sided shapes.'); [[-.45, -.45], [.4, -.35], [-.1, .1], [.55, .35], [-.55, .38], [.05, .65]].forEach(([a, b], j) => P.shape(close(range(7).map(k => polar(...inB(a, b), k * 60 + j * 17, rx * .19))), BROWN, .6)); }
    if (has('halfstripes') || has('hipstripes')) { const hips = has('hipstripes'); step(hips ? 'Stripes on the hips only' : 'Stripes on the top half', 'Then stop suddenly.'); both(e => (hips ? [.25, .5, .72] : [-.6, -.34, -.08]).forEach(b => P.shape(stripe(e, b, .4), hips ? '#5a3a22' : INK, .6))); }
    if (has('stripe')) { const k = val('stripe'); if (k === 'back') add('One fat racing stripe', 'Right down the middle.', blob([inB(-.2, -.98), inB(.2, -.98), inB(.26, .95), inB(-.26, .95)], 6), second); if (k === 'chest') add('A white chest stripe', 'A curved band.', blob([inB(-.8, -.45), inB(0, -.22), inB(.8, -.45), inB(.78, -.2), inB(0, .05), inB(-.78, -.2)], 7), second); }
    if (has('rolls')) { step('Rolls and rolls', 'Curved lines across the middle.'); [-.15, .2, .55].forEach(b => P.line(curve([inB(-.82, b), inB(0, b + .14), inB(.82, b)]), 1.1)); }
    if (has('lumps')) { step('Lumps and bumps', 'Small circles here and there.'); [[-.65, -.3], [.6, -.45], [.72, .3], [-.55, .5], [.2, .7], [-.15, -.6]].forEach(([a, b], j) => P.shape(oval(...inB(a, b), 6 + j % 3 * 2), main, .7)); }
    if (has('silverback')) add('A silver saddle', 'A pale patch across the shoulders.', blob([inB(-.85, -.45), inB(0, -.9), inB(.85, -.45), inB(.5, -.25), inB(0, -.4), inB(-.5, -.25)], 7), second);
    if (has('scales')) { step('Overlapping scales', 'Rows of little points.'); range(5).forEach(r => range(5 - r % 2).forEach(k => { const X = x + (k - 2 + (r % 2) * .5) * rx * .34, Y = y - ry * .66 + r * ry * .32; if (Math.abs(X - x) < rx * (.92 - Math.abs(r - 2.4) * .12)) P.line(curve([[X - rx * .16, Y], [X, Y + ry * .24], [X + rx * .16, Y]]), 1); })); }
    if (has('barcode')) { step('A barcode on the tummy', 'Thin and thick upright lines.'); [-22, -16, -8, -3, 5, 11, 18, 23].forEach((d, j) => P.line([[x + d, y + ry * .2], [x + d, y + ry * .55]], j % 3 ? 1 : 2.6)); }
    if (has('pockets')) { step('Four snack pockets', 'Four little squares.'); [[-.3, .1], [.3, .1], [-.3, .55], [.3, .55]].forEach(([a, b]) => { const [X, Y] = inB(a, b); P.shape(rect(X - 14, Y - 12, X + 14, Y + 14), WHITE, .8); P.line([[X - 14, Y - 4], [X + 14, Y - 4]], .7); }); }
    if (has('pouch') && val('pouch') !== 'red') { const stuff = val('pouch') === 'stuff'; const c = add('A pouch', 'A wide pocket on the front.', blob([inB(-.55, .15), inB(.55, .15), inB(.42, .72), inB(0, .86), inB(-.42, .72)], 7), main); if (stuff) { step('Things in the pouch', 'A phone, a sandwich and a little face.'); P.under(c, rect(x - 34, y - ry * .1, x - 16, y + ry * .35), '#4a5568'); P.under(c, close([[x - 12, y + ry * .3], [x + 8, y - ry * .08], [x + 20, y + ry * .3]]), '#f2d27a'); P.under(c, oval(x + 32, y + ry * .06, 13), main); P.dot(x + 28, y + ry * .03, 3); P.dot(x + 37, y + ry * .03, 3); } }
    if (has('neckring')) add('A shiny neck', 'A band like sequins.', blob([inB(-.6, -.8), inB(0, -.66), inB(.6, -.8), inB(.62, -.55), inB(0, -.4), inB(-.62, -.55)], 7), second);
    if (has('throat')) add('A shaggy throat scarf', 'Zigzag points.', close([inB(-.55, -.85), inB(.55, -.85), ...range(9).map(j => inB(.55 - j * .1375, -.45 + (j % 2) * .2))]), second);
  }
  function tails() {
    const t = val('tail');
    const { x, y, rx, ry } = B, p = pts => pts.map(([a, b]) => [x + a * rx, y + b * ry]), put = (say, hint, list, col) => behind(bi, say, hint, list, col), at = (a, b) => [x + a * rx, y + b * ry];
    if (t === 'pom') { put('A tail with a pom pom', 'A thin curve, then a ball.', [tube(p([[.7, .5], [1.45, .5], [1.6, -.05]]), 7)], main); P.shape(close(bumps(...at(1.6, -.2), 26, 26, 9, .2)), val('mane') || second); }
    if (t === 'long') put('A long tail', 'One sweeping curve.', [tube(p([[.6, .65], [1.6, .75], [1.75, -.1], [1.45, -.35]]), 13, 7)], main);
    if (t === 'thin' || t === 'lace' || t === 'bare' || t === 'satin') put('A long thin tail', 'Like a bootlace.', [tube(p([[.6, .7], [1.5, .95], [1.9, .35], [1.6, .15]]), t === 'lace' ? 4 : 7, 3)], t === 'bare' || t === 'satin' ? PINK : main);
    if (t === 'fat' || t === 'thick') put('A thick tail', 'Wide where it joins.', [tube(p([[.5, .6], [1.45, .7], [1.75, .05]]), 24, 14)], main);
    if (t === 'huge' || t === 'giant') { put(t === 'huge' ? 'An enormous tail' : 'A tail three times too big', 'A great big curl.', [tube(p([[.5, .7], [1.7, .8], [2.05, -.3], [1.5, -1.25], [1.0, -1.05]]), 30, 26)], main); if (has('pat')) { step('Spots on the tail', 'Small circles.'); [[1.55, .72], [1.95, .15], [1.85, -.6], [1.45, -1.15]].forEach(([a, b]) => P.shape(oval(...at(a, b), 8), '#5a5a68', .6)); } }
    if (t === 'rings' || t === 'ringslong') { const path = t === 'rings' ? [[.6, .65], [1.6, .7], [1.85, -.2]] : [[.6, .65], [1.9, .8], [2.15, -.4], [1.5, -1.1]]; put('A striped tail', 'Draw the shape first.', [tube(p(path), 22, 18)], main); step('Rings on the tail', 'Evenly spaced bands.'); const s = spline(p(path), 10); for (let j = 4; j < s.length - 2; j += t === 'rings' ? 4 : 5) { const a = s[j - 1], b = s[j + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l * 20, ny = (b[0] - a[0]) / l * 20; P.line([[s[j][0] + nx, s[j][1] + ny], [s[j][0] - nx, s[j][1] - ny]], 4); } }
    if (t === 'feather') { put('A feather duster tail', 'Big and spiky.', [close(zig(...at(1.25, -.55), rx * .62, ry, 16, .2))], main); P.shape(oval(...at(1.3, -.6), rx * .2, ry * .72, 14), second); }
    if (t === 'hair' || t === 'tuft' || t === 'short') { put('A tail', t === 'tuft' ? 'With a tuft on the end.' : 'Short and neat.', [tube(p(t === 'short' ? [[.75, .5], [1.25, .3]] : [[.7, .4], [1.4, .45], [1.5, .85]]), t === 'short' ? 13 : 7)], main); if (t !== 'short') P.shape(oval(...at(1.52, 1.02), t === 'hair' ? 18 : 13, t === 'hair' ? 36 : 20, -15), '#6a4a32'); }
    if (t === 'flag') put('A flag of a tail', 'Flipped up.', [close(bumps(...at(1.1, -.05), 28, 40, 9, .2))], WHITE);
    if (t === 'curl' || t === 'spring') { step(t === 'spring' ? 'A tail like a busted spring' : 'A curly tail', 'Loop round and round.'); const c = at(1.3, .25); P.line([at(.85, .45), ...range(40).map(j => polar(c[0] + j * (t === 'spring' ? 1 : .2), c[1] - j * (t === 'spring' ? 1.1 : 0), 270 + j * 22, t === 'spring' ? 14 : 24 - j * .45))], 3); }
    if (t === 'waffle') { put('A flat paddle tail', 'A wide oval.', [oval(...at(1.45, .6), rx * .6, ry * .42, 25)], '#a87a52'); step('A waffle pattern', 'Crossing lines.'); [-14, 0, 14].forEach(d => { const [a, b] = at(1.5, .62); P.line([[a - 22, b + d - 8], [a + 24, b + d + 8]], .8); P.line([[a + d - 6, b - 22], [a + d + 6, b + 24]], .8); }); }
    if (t === 'roo') put('A kangaroo tail', 'Thick, resting on the floor.', [tube(p([[.4, .6], [1.3, 1.1], [2.0, 1.0]]), 28, 6)], main);
    if (t === 'duster') put('A feathery tail', 'Long shaggy zigzags.', [close(zig(...at(1.4, .2), rx * .7, ry * .6, 18, .25))], main);
    if (t === 'antenna') { put('A tail like a car aerial', 'Straight up.', [tube(p([[.85, .2], [1.35, -.2], [1.4, -1.1]]), 5)], main); P.shape(oval(...at(1.4, -1.2), 10, 18), '#6a5248'); }
    if (t === 'fin') put('A tail fin', 'A soft ribbon.', [blob(p([[.6, .4], [1.9, -.2], [2.0, .8], [.6, .9]]), 7)], second);
    if (t === 'croc') put('A long tail', 'Thick then thin.', [tube(p([[.4, .6], [1.5, .9], [2.0, .4]]), 24, 6)], main);
    if (t === 'fluke' || t === 'flukeB') put('A forked tail', 'Two flat flukes.', [blob(p([[.5, .8], [1.3, .5], [1.9, -.1], [2.0, .6], [2.4, 1.0], [1.4, 1.05], [.6, 1.0]]), 6)], main);
    if (has('sails')) behind(bi, 'Two orange sails', 'Curved fins standing up.', both(e => blob([[x + e * rx * .5, y], [x + e * rx, y - ry * 1.35], [x + e * rx * 1.5, y - ry * .9], [x + e * rx * .95, y + ry * .2]], 7)), second);
    if (has('sail')) { behind(bi, 'A giant sail', 'A great fan on the back.', [close(bumps(x, y - ry * .8, rx * 1.45, ry * 1.45, 12, .08))], second); step('Ribs on the sail', 'Lines spreading out.'); [-60, -30, 0, 30, 60].forEach(a => P.under({ z: bi.z - .7 }, tube([[x, y - ry * .8], polar(x, y - ry * .8, a, rx * 1.3)], 2), main)); }
    if (has('fan')) { const k = val('fan'); if (k === 'patch' || k === 'peacock') { const n = k === 'peacock' ? 11 : 9, R = k === 'peacock' ? 2.7 : 1.9, C = ['#e8642c', '#f2c94c', '#8a5a36', '#c8342c', '#5a8f4a', '#3a7fc0', '#d8a06a']; step(k === 'peacock' ? 'A tail like a theatre curtain' : 'A fan of fabric scraps', 'Long rounded feathers, spread wide.'); range(n).forEach(j => { const a = -105 + j * 210 / (n - 1); P.under(bi, blob([[x, y], polar(x, y, a - 11, rx * R * .8), polar(x, y, a, rx * R), polar(x, y, a + 11, rx * R * .8)], 7), k === 'peacock' ? (j % 2 ? '#2f9d78' : '#35b08a') : C[j % C.length]); }); if (k === 'peacock') { step('Eyes on the feathers', 'A circle inside a circle.'); range(n).forEach(j => { const c = polar(x, y, -105 + j * 210 / (n - 1), rx * R * .8); P.shape(oval(...c, 11), '#f2c94c', .7); P.shape(oval(...c, 5), '#2f4fc0', .6); }); } } else if (k === 'tail') behind(bi, 'Curving tail feathers', 'Long arcs.', [-1, 1].flatMap(e => [0, 1].map(j => tube([[x + e * rx * .5, y], [x + e * rx * (1.6 + j * .4), y - ry * (1.0 - j * .3)], [x + e * rx * (1.9 + j * .4), y + ry * (j * .5)]], 12, 3))), '#2f8a6a'); else if (k === 'lyre') { behind(bi, 'A tail like a harp', 'Two curving arms.', both(e => tube([[x + e * rx * .3, y], [x + e * rx * 1.7, y - ry * .7], [x + e * rx * 1.1, y - ry * 1.9], [x + e * rx * 1.6, y - ry * 2.2]], 11, 6)), second); step('Harp strings', 'Straight lines between the arms.'); [-.5, -.17, .17, .5].forEach(d => P.under(bi, tube([[x + d * rx, y - ry * .8], [x + d * rx * 1.5, y - ry * 2.0]], 1.5), BROWN)); } }
    if (has('feathertail')) behind(bi, 'Tail feathers', 'Long and straight.', [-.25, 0, .25].map(d => tube([[x + rx * .5, y + ry * (.4 + d)], [x + rx * 2.0, y + ry * (.9 + d * 1.6)]], 9, 4)), main);
  }
  function wings() {
    if (!has('wings')) return;
    const { x, y, rx, ry } = B, k = val('wings');
    behind(bi, k === 'cape' ? 'Wings like a cape' : 'Two wings', 'Scalloped along the bottom.', both(e => blob((k === 'cape' ? [[.4, -.8], [1.9, -.4], [2.1, 1.0], [1.6, .75], [1.35, 1.1], [.9, .8], [.5, 1.0]] : [[.5, -.6], [1.5, -1.35], [2.6, -.9], [2.3, -.25], [1.95, -.45], [1.65, .1], [1.3, -.15], [.8, .2]]).map(([a, b]) => [x + e * a * rx, y + b * ry]), 5)), k === 'cape' ? '#6a5078' : '#b8785a');
  }
  /* =====================  THE TOY WORKSHOP  =====================
     Every toy is built from the ground up: its own body, pose, face and sewing. */
  const HEART = range(33).map(k => { const t = k / 32 * Math.PI * 2; return [11 * Math.sin(t) ** 3, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * .66]; });
  const no = DATA.indexOf(row), BACK = { z: -60 };
  const cyc = L => L[no % L.length];
  const accent = cyc(['#e8483f', '#3a9fe8', '#ffc93c', '#2fa88a', '#b778d8', '#ff8a4a'].filter(c => Math.abs(lum(c) - lum(main)) > .12));
  const limb = val('limbs') || (val('face') === '#2b2b3a' ? main : main), pad = lum(main) > .82 ? '#f7b8c4' : lum(second) > .55 ? second : '#f7b8c4';
  let N$ = 3;
  const BALL = !['up', 'loaf', 'round', 'tube', 'sit', 'long', 'bird', 'snake', 'bug'].includes(rig), bird$ = rig === 'bird';
  const headCol = val('head') && val('head')[0] === '#' ? val('head') : ['butterfly', 'moth'].includes(O.wings) && animal !== 'Cicada' || animal === 'Ladybug' ? second : main, hdark = lum(headCol) < .45;
  const ORANGE = val('feet') === 'clown' ? '#2fc8d8' : '#f2a13a';
  const at = (a, b) => [H.x + a * H.rx, H.y + b * H.ry], path = L => L.map(([a, b]) => at(a, b)), R$ = () => H.rx;
  const back = (say, hint, list, col, z = BACK) => { step(say, hint); list.forEach(p => P.under(z, p, col)); };
  const squircle = (x, y, rx, ry, n = 3) => close(range(72).map(k => { const a = k / 72 * tau$, c = Math.sin(a), s = -Math.cos(a), f = v => Math.sign(v) * Math.abs(v) ** (2 / n); return [x + f(c) * rx, y + f(s) * ry]; }));
  const tau$ = Math.PI * 2;
  const dashes = (pts, gap = 9, w = .8) => { let d = 0, run = null; const q = spline(pts, 12), fine = []; q.forEach((b, i) => { if (!i) return fine.push(b); const a = q[i - 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.5)); for (let j = 1; j <= n; j++) fine.push([lerp(a[0], b[0], j / n), lerp(a[1], b[1], j / n)]); }); for (let i = 0; i + 4 < fine.length; i += gap) P.line([fine[i], fine[i + 4]], w); };
  const bow = (x, y, s, col) => { both(e => P.shape(blob([[x, y - 4 * s], [x + e * 30 * s, y - 19 * s], [x + e * 36 * s, y], [x + e * 30 * s, y + 17 * s], [x, y + 4 * s]], 7), col)); both(e => P.line([[x + e * 8 * s, y], [x + e * 22 * s, y - 4 * s]], .8)); P.shape(oval(x, y, 8 * s, 9 * s), col); };
  const tag = (x, y, a = 0) => { step('The toy tag', 'A little label sewn into the seam, with a heart.'); P.shape(M(rect(-15, 0, 15, 27), x, y, 1, a), WHITE, .9); P.shape(M(HEART, x - Math.sin(a * DEG) * 14, y + Math.cos(a * DEG) * 14, .72, a), RED, .7); };

  /* one eye. Returns false to use the character's own special eye */
  function toyEye(e, X, y, q, k) {
    const ring = r => { if (hdark && !has('mandrill') && !['patches', 'bandit'].includes(val('mask'))) P.shape(oval(X, y, r, r * 1.08), '#fff8ea', .7); };
    const big = { tiny: .75, tiny2: .75, dot: .95, huge: 1.5, giant: 1.8 }[k] || 1.15, r = q * big;
    if (TOY === 'pillow') { const s = Math.max(q * 1.1, r * .9); if (hdark || val('pat') === 'cow' || ['patches', 'bandit', 'black'].includes(val('mask'))) P.shape(oval(X, y, s * 1.5, s * 1.25), '#fff8ea', .7); P.line(curve([[X - s, y - s * .2], [X, y + s * .55], [X + s, y - s * .2]]), 1.8); [[.75, .15], [1.15, -.3]].forEach(([a, b]) => P.line([[X + e * s * a * .8, y + s * .2 + b * s * .3], [X + e * s * (a + .35), y + s * (.55 + b)]], 1.2)); return true; }
    if (TOY === 'sock') { const s = q * (big > 1.3 ? 1.75 : 1.4), c = e < 0 ? cyc([WHITE, '#ffd34d', '#8fd0e8', '#f7a8c0']) : cyc([WHITE, '#8fd0e8', '#f7a8c0', '#a8e0a0', '#ffd34d']); P.shape(oval(X, y, s), c, 1.1); P.line(oval(X, y, s * .76), .6); [[-1, -1], [1, 1], [-1, 1], [1, -1]].forEach(([a, b]) => P.dot(X + a * s * .26, y + b * s * .26, 2.4)); P.line([[X - s * .26, y - s * .26], [X + s * .26, y + s * .26]], 1); P.line([[X + s * .26, y - s * .26], [X - s * .26, y + s * .26]], 1); return true; }
    if (k && !['big', 'dot', 'tiny', 'tiny2', 'huge', 'giant', 'side', 'top'].includes(k)) { ring(q * 1.5); return false; }
    ring(r * 1.45);
    P.shape(oval(X, y, r, r * 1.16), INK, .8); P.wash(oval(X, y + r * .52, r * .66, r * .42), '#5b4a66'); P.shape(oval(X - r * .28, y - r * .4, r * .38, r * .42), WHITE, .7); P.shape(oval(X + r * .38, y + r * .34, r * .18), WHITE, .6); return true;
  }
  function toyMouth(k) {
    if (TOY === 'gift' && (!k || ['smile', 'flat', 'frown', 'wobble', 'smirk', 'oh', 'pout'].includes(k))) return 'laugh';
    if (TOY === 'pillow' && ['grin', 'laugh', 'scream', 'wide', 'tongue', 'gape', 'huge', 'jaws'].includes(k)) return 'oh';
    return k;
  }

  /* ---------- parts that belong to one kind of creature, fixed to the head ---------- */
  function dorsal(k) {
    const T = pts => path(pts);
    if (k === 'tall') return back('A tall fin on top', 'It leans back a little.', [blob(T([[-.3, -.7], [-.08, -1.35], [.2, -1.62], [.16, -1.25], [.36, -.7]]), 6)], main, hi);
    if (k === 'spiky') return back('A spiky fin on top', 'Points in a row.', [close(T([[-.5, -.7], [-.5, -1.15], [-.3, -1.02], [-.18, -1.4], [0, -1.12], [.18, -1.4], [.3, -1.02], [.5, -1.15], [.5, -.7]]))], second, hi);
    if (k === 'gown') return back('A flowing fin on top', 'Deep scallops, like a skirt.', [close(bumps(...at(0, -.75), H.rx * .75, H.ry * .62, 9, .14))], second, hi);
    back('A soft fin on top', 'One rounded curve.', [blob(T([[-.3, -.75], [-.05, -1.32], [.32, -1.28], [.3, -.75]]), 7)], ['shark', 'fluke'].includes(val('tail')) ? main : second, hi);
  }
  function fishTail(x, y, s, a) {
    const t = val('tail'), whale = t === 'fluke', col = ['fluke', 'shark', 'moon'].includes(t) ? main : second;
    const L = whale ? [[0, 0], [-12, -26], [-52, -40], [-62, -66], [-26, -64], [0, -50], [26, -64], [62, -66], [52, -40], [12, -26]] : t === 'shark' || t === 'moon' ? [[-6, 0], [-14, -30], [-42, -72], [-14, -58], [0, -46], [14, -56], [34, -62], [14, -28], [6, 0]] : t === 'veil' || t === 'gown' ? [[-8, 0], [-52, -46], [-66, -90], [-32, -76], [0, -98], [32, -76], [66, -90], [52, -46], [8, 0]] : [[-8, 0], [-42, -48], [-44, -74], [-18, -66], [0, -76], [18, -66], [44, -74], [42, -48], [8, 0]];
    back(whale ? 'Two tail flukes' : 'The tail fin', 'It curls round from behind.', [M(blob(L, 6), x, y, s, a)], col);
    step('Stitched lines on the tail', 'Three light strokes.'); [-1, 0, 1].forEach(d => P.under({ z: -59 }, M([[d * 6, -24], [d * 17, -48]], x, y, s, a), null, .8));
  }
  function extras() {
    const u = H.rx / 70, e2 = f => [-1, 1].map(f), T = path, sides = (L, n = 6) => e2(e => blob(T(L.map(([a, b]) => [e * a, b])), n));
    if (rig === 'fish') {
      const sh = O.shape;
      if (sh === 'ball') back('Soft spikes all over', 'Short zigzags right round.', [close(zig(H.x, H.y, H.rx * 1.02, H.ry * 1.02, 24, .15))], main, hi);
      if (has('fringe')) back('Frills all round', 'Ruffled felt.', [close(bumps(H.x, H.y, H.rx * 1.1, H.ry * 1.1, 16, .13))], second, hi);
      if (has('spines')) back('Long spines', 'They fan out behind.', range(9).map(j => tube([polar(H.x, H.y, -80 + j * 20, H.rx * .7), polar(H.x, H.y, -80 + j * 20, H.rx * 1.5)], 6 * u, 1.5)), main, hi);
      if (sh === 'sunfish') back('Two very tall fins', 'One up, one down.', [blob(T([[-.2, -.7], [.05, -1.7], [.35, -1.6], [.35, -.7]])), blob(T([[-.2, .7], [.05, 1.45], [.35, 1.4], [.35, .7]]))], main, hi);
      else if (has('fin')) dorsal(val('fin'));
      if (['Blue whale', 'Humpback whale', 'Sperm whale'].includes(animal)) { back('A felt water spout', 'Two curls going up from the blowhole.', e2(e => tube(T([[e * .02, -.85], [e * .06, -1.3], [e * .36, -1.5], [e * .5, -1.24]]), 6 * u, 4 * u)), '#8fd0f0', hi); }
      if (sh === 'hammer') { step('A wide hammer head', 'A long soft bar right across.'); P.shape(squircle(H.x, H.y - H.ry * .3, H.rx * 1.55, H.ry * .34, 3.4), main); }
      const fc = ['shark', 'fluke', 'moon'].includes(val('tail')) ? main : second, L = val('flip') === 'long' ? [[.8, .1], [1.5, .3], [1.95, 1.0], [1.55, .95], [.75, .55]] : has('wing') ? [[.7, -.2], [1.7, -.95], [2.1, -.6], [1.75, 0], [.8, .4]] : [[.8, .05], [1.35, .1], [1.5, .55], [1.1, .6], [.75, .45]];
      back(has('wing') ? 'Two satin wings' : 'Side fins', 'Leaf shapes, one on each side.', sides(L), has('wing') ? '#dceeff' : fc, hi);
    }
    if (rig === 'octo') {
      if (has('shellspiral')) { back('A striped spiral shell', 'A big round shape behind the head.', [oval(...at(.12, -.75), H.rx * .98, H.rx * .9)], main, hi); step('The spiral and stripes', 'Wind it outwards.'); const c = at(.12, -.95); P.under({ z: hi.z + .2 }, range(70).map(k => polar(c[0], c[1], k * 14, 3 + k * .55 * u)), null, 1.5); [-70, -40, -10, 20, 50, 80].forEach(a => P.under({ z: hi.z + .1 }, tube([polar(...at(.12, -.75), a, H.rx * .62), polar(...at(.12, -.75), a + 8, H.rx * .92)], 7 * u, 10 * u), second)); }
      if (has('tall')) back('A pointed hood with two fins', 'Like an arrow head.', [blob(T([[0, -2.0], [.75, -1.1], [.8, -.5], [-.8, -.5], [-.75, -1.1]]), 6)], main, hi);
      if (has('spikes')) back('Fluffy points', 'All round the edge.', [close(zig(H.x, H.y, H.rx * 1.06, H.ry * 1.06, 18, .16))], main, hi);
      if (has('cloak')) { back('A webbed cloak', 'Pointed along the bottom.', [close(T([[-.9, 0], [-1.35, 1.7], [-.95, 1.35], [-.65, 1.85], [-.3, 1.4], [0, 1.9], [.3, 1.4], [.65, 1.85], [.95, 1.35], [1.35, 1.7], [.9, 0]]))], main, hi); }
      else { back('Curly arms', 'They spread out from under the head and curl at the tips.', [-1, 1].flatMap(e => [[.2, .25, .1], [.5, .7, .75], [.8, 1.25, 1.55]].map(([a, b, c], i) => tube(T([[e * a, .6], [e * b, 1.35 - i * .12], [e * (c + .1), 1.62 - i * .22], [e * (c + .28), 1.36 - i * .22]]), 13 * u, 5 * u))), has('shellspiral') ? second : main, hi); }
      if (has('skirt')) add('A rippling skirt', 'A frill round the bottom.', close(bumps(...at(0, .82), H.rx * 1.05, H.ry * .2, 12, .3)), second);
    }
    if (rig === 'jelly') { back('Wavy ribbons', 'Some long, some short.', range(7).map(k => { const a = (k - 3) * .26; return tube(range(6).map(j => at(a + (j % 2 ? .09 : -.09), .6 + j * (.24 + (k % 2) * .05))), 7 * u, 4 * u); }), second, hi); }
    if (rig === 'crab') {
      const k = O.kind, wide = k === 'spider' ? 1.9 : 1.5;
      if (k === 'hermit') { back('A borrowed shell', 'A big swirl behind.', [oval(...at(.35, -.7), H.rx * .85, H.rx * .75)], second, hi); P.under({ z: hi.z + .2 }, range(60).map(j => polar(...at(.45, -.85), j * 15, 3 + j * .6 * u)), null, 1.4); }
      if (k === 'lobster' || k === 'mantis') back('A fan tail', 'Rounded paddles peeking out.', [-34, 0, 34].map(a => oval(H.x + Math.sin(a * DEG) * H.rx * .9, H.y + H.ry * 1.18, 17 * u, 27 * u, -a)), k === 'mantis' ? second : main, hi);
      back('Little legs', 'Three on each side.', [-1, 1].flatMap(e => [0, 1, 2].map(j => tube(T([[e * .75, .35 + j * .15], [e * (wide - .2 - j * .12), .3 + j * .28], [e * (wide - j * .16), .75 + j * .26]]), 7 * u, 4 * u))), main, hi);
      back('Arms', 'Short and padded.', e2(e => tube(T([[e * .8, .1], [e * 1.3, -.1], [e * 1.35, -.45]]), 10 * u)), main, hi);
      const s = has('bigclaw') ? 1.25 : 1; step(k === 'mantis' ? 'Boxing glove claws' : 'Two padded claws', k === 'mantis' ? 'Round, ready to punch.' : 'A mitten with a notch at the top.');
      both(e => { const [x, y] = at(e * 1.35, -.75); P.shape(k === 'mantis' ? oval(x, y, 24 * u, 26 * u) : blob([[0, 30], [-26, 6], [-24, -28], [-4, -40], [-2, -10], [10, -36], [27, -18], [22, 12]].map(([a, b]) => [x + e * a * u * s, y + b * u * s]), 6), k === 'mantis' ? second : main); if (has('bands')) P.shape(rect(x - 26 * u, y + 2 * u, x + 26 * u, y + 14 * u), GOLD, .8); });
    }
    if (rig === 'spider') { const thin = O.legs === 'long'; back('Eight bendy legs', 'Four on each side, with a knee.', [-1, 1].flatMap(e => [0, 1, 2, 3].map(j => tube(T([[e * .7, -.25 + j * .24], [e * (1.4 + (thin ? .35 : 0)), -.75 + j * .42], [e * (1.55 + (thin ? .5 : 0) - j * .03), -.1 + j * .42]]), (thin ? 3 : 10) * u, (thin ? 2.5 : 8) * u))), main, hi); if (has('toes')) { step('Pink toes', 'One on every leg.'); both(e => range(4).forEach(j => P.shape(oval(...at(e * (1.55 - j * .03), -.04 + j * .42), 9 * u), second))); } if (has('veil')) headVeil(); }
    if (rig === 'scorpion') { back('A tail curled over the top', 'Round beads, getting smaller.', [[.95, .1, 25], [1.2, -.4, 22], [1.12, -.95, 19], [.72, -1.35, 17]].map(([a, b, r]) => oval(...at(a, b), r * u)), main, hi); back('The sting', 'A soft felt point.', [blob(T([[.55, -1.5], [.15, -1.55], [.02, -1.15], [.35, -1.25]]))], second, hi); step('Padded pincers', 'A mitten with a notch.'); both(e => { const [x, y] = at(e * 1.2, .35); P.shape(blob([[0, 30], [-26, 6], [-24, -28], [-4, -40], [-2, -10], [10, -36], [27, -18], [22, 12]].map(([a, b]) => [x + e * a * u * .85, y + b * u * .85]), 6), main); }); }
    if (rig === 'snail' || rig === 'ammonite') { back('A big spiral shell', 'A round shape behind.', [oval(...at(.5, -.55), H.rx * 1.08)], rig === 'snail' ? second : main, hi); step('Wind the spiral', 'From the middle out.'); P.under({ z: hi.z + .2 }, range(84).map(k => polar(...at(.62, -.75), k * 13, 4 + k * .72 * u)), null, 1.7); if (rig === 'ammonite') back('Little squid arms', 'Short and curly.', [-.6, -.2, .2, .6].map(a => tube(T([[a, .7], [a * 1.5, 1.3], [a * 1.9 + .1, 1.2]]), 9 * u, 4 * u)), second, hi); }
    if (rig === 'turtle') { back('A quilted shell', 'A big dome that shows all round.', [has('spikes') ? close(zig(H.x, H.y, H.rx * 1.38, H.ry * 1.38, 18, .1)) : oval(H.x, H.y, H.rx * 1.4, H.ry * 1.42)], second, hi); step('Shell patches', 'Short stitched lines, like slices.'); range(12).forEach(k => P.under({ z: hi.z + .2 }, [polar(H.x, H.y, k * 30, H.rx * .9), polar(H.x, H.y, k * 30, H.rx * 1.36)], null, 1)); back('Four flippers', 'Rounded paddles at the corners.', [[-1.25, -.75, -50], [1.25, -.75, 50], [-1.15, 1.05, -130], [1.15, 1.05, 130]].map(([a, b, r]) => oval(...at(a, b), 21 * u, 38 * u, r)), main, { z: hi.z - 1 }); }
    if (rig === 'ray') { back('Two wide wings', 'Like a kite, curving to a point.', sides(O.kind === 'manta' ? [[.3, -.9], [1.2, -.75], [2.15, -.1], [1.35, .35], [.4, .9]] : [[.2, -.95], [1.1, -.65], [1.55, .1], [1.1, .7], [.3, .95]], 8), main, hi); back('A long thin tail', 'It wiggles.', [tube(T([[0, .8], [.15, 1.4], [-.1, 1.9], [.25, 2.2]]), 7 * u, 3)], main, hi); if (O.kind === 'manta') back('Two scroll horns', 'They curl at the front.', e2(e => tube(T([[e * .4, -.75], [e * .55, -1.25], [e * .3, -1.35]]), 9 * u, 6 * u)), main, hi); }
    if (rig === 'seahorse') { back(has('leaves') ? 'Leafy frills' : 'A little crown of points', has('leaves') ? 'Leaves sprouting all round.' : 'Three points on top.', has('leaves') ? [-120, -80, -40, 0, 40, 80, 120].map(a => blob([polar(H.x, H.y, a - 12, H.rx * .8), polar(H.x, H.y, a - 14, H.rx * 1.3), polar(H.x, H.y, a, H.rx * 1.6), polar(H.x, H.y, a + 12, H.rx * 1.25), polar(H.x, H.y, a + 12, H.rx * .8)], 6)) : [close(T([[-.45, -.75], [-.5, -1.4], [-.2, -1.1], [0, -1.55], [.2, -1.1], [.5, -1.4], [.45, -.75]]))], second, hi); back('A curled tail', 'It winds up like a fern.', [tube(T([[0, .7], [.1, 1.35], [.5, 1.75], [.95, 1.5], [.8, 1.15], [.55, 1.3]]), 20 * u, 6 * u)], main, hi); }
    if (rig === 'many') { back('Stuffed segments', 'Balls in a row, curving away behind.', [[1.9, .05, 24], [1.62, .42, 27], [1.25, .66, 30], [.8, .78, 33]].map(([a, b, r], i) => oval(...at(a, b), r * u)), animal === 'Caterpillar' ? second : main, hi); step('Lots of little shoes', 'Two under each ball.'); [[1.9, .05, 24], [1.62, .42, 27], [1.25, .66, 30], [.8, .78, 33]].forEach(([a, b, r], i) => { const [x, y] = at(a, b); [-9, 9].forEach((d, j) => P.under({ z: hi.z - .8 }, oval(x + d * u, y + (r + 3) * u, 9 * u, 8 * u), [RED, '#3a9fe8', GOLD, '#b778d8', '#5ac84a', PINK, '#ff9a2a', WHITE][(i * 2 + j) % 8])); }); feelers(); }
    if (rig === 'coil') { back('A fringe of tiny legs', 'All round the edge.', [close(zig(H.x, H.y, H.rx * 1.05, H.ry * 1.05, 34, .16))], second, hi); feelers(); }
    if (rig === 'shrimp') { back('A curled tail', 'Overlapping rounds, with a fan at the end.', [[.72, .45, 38], [.98, .95, 32], [.78, 1.42, 26], [.36, 1.6, 20]].map(([a, b, r]) => oval(...at(a, b), r * u)), main, hi); back('The tail fan', 'Two soft leaves.', [oval(...at(-.02, 1.52), 12 * u, 24 * u, -60), oval(...at(.05, 1.8), 12 * u, 24 * u, -100)], second, hi); back('Very long feelers', 'Sweeping back in big curves.', e2(e => tube(T([[e * .2, -.8], [e * .5, -1.6], [e * 1.3, -1.7], [e * 1.7, -1.1]]), 3.2, 2)), INK, hi); back('Little swimming legs', 'A short row.', [-.55, -.3, -.05].map(a => tube(T([[a, .8], [a - .08, 1.2]]), 6 * u, 4 * u)), second, hi); }
    if (rig === 'barnacle') { back('Feathery arms', 'They wave out of the top.', [-2, -1, 0, 1, 2].map(k => tube(T([[k * .12, -.7], [k * .28, -1.3], [k * .5, -1.6]]), 6 * u, 9 * u)), second, hi); }
    if (rig === 'horseshoe') { back('A long tail spike', 'Straight down.', [tube(T([[0, .7], [0, 2.0]]), 8 * u, 2)], main, hi); back('Points along the bottom', 'A soft zigzag.', [close(T([[-.85, .4], [-.8, 1.25], [-.5, .95], [-.3, 1.35], [0, 1.0], [.3, 1.35], [.5, .95], [.8, 1.25], [.85, .4]]))], second, hi); }
    if (rig === 'clam') { back('The top shell', 'A wide fan with a scalloped edge.', [close(bumps(...at(0, -.45), H.rx * 1.35, H.ry * 1.05, 14, .09))], main, hi); step('Ribs on the shell', 'Lines spreading out.'); [-60, -36, -12, 12, 36, 60].forEach(a => P.under({ z: hi.z + .2 }, [polar(H.x, H.y, a, H.rx * .9), polar(H.x, H.y - H.ry * .1, a, H.rx * 1.32)], null, 1)); back('The bottom shell', 'The same shape, lower down.', [close(bumps(...at(0, .6), H.rx * 1.32, H.ry * .72, 14, .09))], main, { z: hi.z - 1 }); }
    if (rig === 'anemone') back('Wiggly tentacles', 'A whole crown of them.', range(11).map(k => { const a = -75 + k * 15; return tube([polar(H.x, H.y, a, H.rx * .7), polar(H.x, H.y, a + (k % 2 ? 6 : -6), H.rx * 1.2), polar(H.x, H.y, a, H.rx * (1.5 + (k % 2) * .16))], 8 * u, 10 * u); }), second, hi);
    if (rig === 'star') back('Five padded arms', 'Fat points with round ends.', range(5).map(k => tube([polar(H.x, H.y, k * 72, H.rx * .4), polar(H.x, H.y, k * 72, H.rx * 1.62)], 40 * u, 15 * u)), main, hi);
    if (rig === 'vase') { back('The rim', 'An oval opening on top.', [squircle(...at(0, -.88), H.rx * .7, H.ry * .32, 2.5)], main, hi); P.under({ z: hi.z + .2 }, oval(...at(0, -1.02), H.rx * .5, H.ry * .14), second); }
    if (rig === 'trilobite') { back('Rounded ribs down the sides', 'Like the edge of a pie.', [close(bumps(H.x, H.y, H.rx * 1.16, H.ry * 1.18, 18, .1))], second, hi); }
    if (rig === 'anomalo') { back('Flappy swim fins', 'Three down each side.', [-1, 1].flatMap(e => [0, 1, 2].map(k => oval(...at(e * (1.12 - k * .08), .1 + k * .38), 36 * u, 15 * u, e * (15 + k * 14)))), second, hi); back('Two curly arms', 'Segmented, like shrimp tails.', e2(e => tube(T([[e * .25, -.75], [e * .45, -1.5], [e * .95, -1.6], [e * .9, -1.2]]), 12 * u, 5 * u)), '#ff9a8a', hi); }
    if (rig === 'halluci') { back('Soft spikes on top', 'Tall thin points.', [-60, -36, -12, 12, 36, 60].map(a => close([polar(H.x, H.y, a - 8, H.rx * .85), polar(H.x, H.y, a, H.rx * 1.65), polar(H.x, H.y, a + 8, H.rx * .85)])), second, hi); back('Noodle legs', 'Long and bendy.', [-.6, -.3, 0, .3, .6].map(a => tube(T([[a, .7], [a * 1.3, 1.3], [a * 1.2, 1.7]]), 6 * u, 4 * u)), main, hi); }
    if (rig === 'tully') { back('A tail paddle', 'A leaf shape.', [blob(T([[.6, .4], [1.5, -.1], [1.35, .5], [1.6, 1.0]]))], second, hi); back('A long bendy nose', 'It curls out to the side.', [tube(T([[-.6, .3], [-1.4, .5], [-1.6, -.2], [-1.3, -.5]]), 9 * u, 6 * u)], main, hi); back('A tiny claw', 'Two pincers on the end.', [blob(T([[-1.35, -.4], [-1.5, -.8], [-1.25, -.75]])), blob(T([[-1.25, -.4], [-1.0, -.75], [-.95, -.45]]))], second, hi); }
    if (rig === 'stick') { back('Twig arms', 'Little forks with a leaf.', [-1, 1].flatMap(e => [tube(T([[e * .7, .1], [e * 1.5, -.3], [e * 1.7, -.8]]), 7 * u, 3 * u), tube(T([[e * .7, .5], [e * 1.4, .8], [e * 1.55, 1.3]]), 6 * u, 3 * u)]).concat([tube(T([[.1, -.8], [.05, -1.3], [.3, -1.6]]), 7 * u, 4 * u)]), main, hi); back('A leaf', 'Just one.', [blob(T([[.28, -1.5], [.5, -2.0], [.95, -2.05], [.7, -1.65]]))], '#8cc84a', hi); }
    if (rig === 'slug') { if (has('banana')) back('A banana stalk', 'Brown and stubby.', [tube(T([[.1, -.8], [.25, -1.25]]), 13 * u, 10 * u)], second, hi); if (has('suckers')) back('A sucker on each side', 'Round cups.', e2(e => oval(...at(e * 1.02, .2), 17 * u, 24 * u)), second, hi); if (has('guts')) { back('A flower on a string', 'It bobs above.', [tube(T([[.3, -.8], [.5, -1.3], [.9, -1.4]]), 2.5)], INK, hi); P.under({ z: hi.z + .2 }, close(bumps(...at(1.05, -1.45), 17 * u, 17 * u, 6, .3)), PINK); } }
    if (rig === 'worm') back('A curly body', 'One long ribbon that loops.', [tube(T([[.3, .6], [1.3, .85], [1.5, .25], [1.05, .15]]), 22 * u, 11 * u)], main, hi);
    if (rig === 'bug') { feelers(); }
    if (['snake'].includes(rig) && has('hood')) { back('A wide hood', 'Like a cape round the neck.', [blob(T([[0, -1.15], [1.2, -.85], [1.6, .3], [.8, 1.35], [-.8, 1.35], [-1.6, .3], [-1.2, -.85]].map(([a, b]) => TOY === 'pillow' ? [a * .8, b * .9] : [a * .88, b * .92])), 8)], second, hi); }
    if (has('plates')) back('Soft plates', 'Rounded points in a fan.', [-60, -30, 0, 30, 60].map(a => blob([polar(H.x, H.y, a - 15, H.rx * .8), polar(H.x, H.y, a, H.rx * 1.45), polar(H.x, H.y, a + 15, H.rx * .8)], 7)), second, hi);
    if (has('spikes') && ['foam', 'back', 'side'].includes(val('spikes'))) back('Soft spikes', 'A row of felt points.', range(7).map(k => { const a = (k - 3) * 24; return close([polar(H.x, H.y, a - 8, H.rx * .82), polar(H.x, H.y, a, H.rx * 1.2), polar(H.x, H.y, a + 8, H.rx * .82)]); }), second, hi);
    if (animal === 'Portuguese man o\' war') back('A crest along the top', 'Wavy, like a sail.', [close(bumps(...at(0, -.7), H.rx * .8, H.ry * .55, 8, .14))], second, hi);
  }
  function feelers() {
    if (has('horn')) return; const k = val('feelers');
    back(k === 'feather' ? 'Feathery feelers' : 'Two feelers', 'Curving up and out, with a bobble.', both(e => tube(path([[e * .3, -.75], [e * .45, -1.35], [e * (k === 'long' ? 1.5 : .85), k === 'long' ? -1.75 : -1.5]]), 3.4, k === 'feather' ? 11 : 3)), k === 'feather' ? GOLD : lum(main) > .75 ? BROWN : main, hi);
    if (!k) both(e => P.under(hi, oval(...at(e * .88, -1.52), 9 * H.rx / 70), accent));
  }
  const headVeil = () => { add('A tiny black veil', 'A soft net on top.', close(path([[-.6, -.6], [0, -1.35], [.6, -.6], [.4, -.72], [.2, -.55], [0, -.72], [-.2, -.55], [-.4, -.72]])), '#6a6a78'); };

  /* patterns sewn on the head of creatures that are all head */
  function headPattern() {
    const u = H.rx / 70, oo = (a, b, r, k = 1) => oval(...at(a, b), r * u, r * u * k);
    if (rig === 'fish') {
      add('A pale tummy patch', 'A wide oval low down.', oval(...at(0, .56), H.rx * .66, H.ry * .37), second);
      if (val('belly') === 'pleats') { step('Pleats', 'Curved lines down the tummy.'); [-.36, -.12, .12, .36].forEach(a => P.line(curve(path([[a, .32], [a * 1.05, .6], [a * .9, .86]])), .8)); }
      if (['stripes', 'bands'].includes(val('pat'))) { step('Wide stripes', 'One round each side, one on top.'); both(e => P.shape(blob(path([[e * .62, -.72], [e * .8, -.56], [e * .9, .3], [e * .76, .6], [e * .7, 0]]), 6), second, .8)); P.shape(blob(path([[-.13, -.96], [.13, -.96], [.09, -.45], [-.09, -.45]]), 6), second, .8); }
      if (['dots', 'spots'].includes(val('pat')) || has('blotches') || has('dust') || has('sunburn') || has('lumps')) { step('Spots', 'Different sizes over the forehead and cheeks.'); [[-.45, -.68, 7], [-.1, -.76, 9], [.28, -.72, 6], [.55, -.55, 8], [-.76, -.25, 6], [.8, -.1, 7], [-.82, .22, 7], [.06, -.5, 5]].forEach(([a, b, r]) => P.shape(oo(a, b, r, .85), val('pat') === 'spots' ? BROWN : second, .7)); }
      if (val('spots') === 'orca') { step('White eye spots', 'Tilted ovals above the eyes.'); both(e => P.shape(oval(...at(e * .5, -.34), 25 * u, 17 * u, e * 25), WHITE)); }
      if (has('armorface')) { step('Armour plates', 'Curved seams across the face.'); P.line(curve(path([[-.92, -.2], [0, -.55], [.92, -.2]])), 1.3); P.line(path([[0, -.98], [0, -.55]]), 1.3); }
    }
    if (rig === 'octo' || rig === 'jelly' || rig === 'vase') { step('Spots', 'Soft circles near the top.'); [[-.4, -.62, 9], [.1, -.75, 11], [.5, -.52, 8], ...(rig === 'vase' ? [[-.5, .1, 12], [.3, .05, 9], [.1, .5, 13], [-.4, .62, 8], [.6, .45, 8]] : [])].forEach(([a, b, r]) => P.shape(has('hearts') ? M(HEART, ...at(a, b), u * r / 10) : oo(a, b, r), has('hearts') ? PINK : second, .8)); }
    if (rig === 'crab' || rig === 'star' || rig === 'scorpion') { step('Freckles', 'Small dots near the top.'); [[-.35, -.72, 5], [0, -.8, 6], [.35, -.72, 5]].forEach(([a, b, r]) => P.shape(oo(a, b, r), second, .7)); }
    if (['turtle', 'worm', 'slug', 'seahorse', 'halluci', 'many', 'scorpion', 'ammonite', 'stick', 'shrimp', 'trilobite', 'horseshoe'].includes(rig) && lum(second) > lum(main) + .06) add('A pale chin', 'A soft oval low on the face.', oval(...at(0, .55), H.rx * .55, H.ry * .34), second);
    if (rig === 'shrimp' || rig === 'worm' || rig === 'trilobite' || rig === 'tully') { step('Stitched rings', 'Curved lines across the forehead.'); [-.78, -.6].forEach(b => P.line(curve(path([[-.55 - (b + .78), b], [0, b - .1], [.55 + (b + .78), b]])), 1)); }
    if (rig === 'barnacle') { step('Shell ridges', 'Lines down from the top.'); [-.5, -.18, .18, .5].forEach(a => P.line(path([[a * .7, -.92 + Math.abs(a) * .3], [a, -.5]]), 1.1)); }
    if (rig === 'coil') { step('Ring lines', 'Curves across the top.'); [-.8, -.62, -.44].forEach(b => P.line(curve(path([[-.4 - (b + .8), b], [0, b - .08], [.4 + (b + .8), b]])), 1)); }
    if (rig === 'snake' && has('pat')) { step(val('pat') === 'diamond' ? 'Diamonds on top' : 'Patches on top', 'Three in a row.'); [[-.45, -.66], [0, -.78], [.45, -.66]].forEach(([a, b]) => P.shape(val('pat') === 'diamond' ? close([[0, -11], [9, 0], [0, 11], [-9, 0]].map(([c, d]) => { const q = at(a, b); return [q[0] + c * u, q[1] + d * u]; })) : oo(a, b, 9, .8), second, .8)); }
    if (has('tux') || val('head') && 0) add('A white face patch', 'Like a heart with a round bottom.', blob(path([[0, -.3], [.4, -.6], [.74, -.2], [.55, .5], [0, .82], [-.55, .5], [-.74, -.2], [-.4, -.6]]), 7), WHITE);
    if (has('eyepatches')) { step('White eye patches', 'Tilted ovals.'); both(e => P.shape(oval(...at(e * .42, -.3), 24 * u, 28 * u, e * 25), WHITE, .7)); }
    if (has('goggles')) { step('Dark drops under the eyes', 'Like a pilot.'); both(e => P.shape(blob(path([[e * .15, -.45], [e * .62, -.3], [e * .5, .4], [e * .3, .1]]), 7), INK, .7)); }
    if (rig === 'bird' && ['Ostrich', 'Emu', 'Kiwi', 'Dodo', 'Raven', 'Potoo'].includes(animal) === false && lum(main) > .45 && !has('face') && no % 2) { step('Rosy cheeks', 'Soft circles.'); both(e => P.shape(oo(e * .68, .22, 9, .75), PINK, .6)); }
    if (has('maze')) { step('Quilted squiggles', 'Two wiggly lines, top and bottom.'); [-.68, .82].forEach(b => P.line(range(33).map(k => at((k - 16) / 16 * Math.sqrt(1 - b * b) * .84, b + Math.sin(k * .9) * .07)), 1.3)); }
    if (has('dollar')) { step('A flower on the forehead', 'Five small petals.'); range(5).forEach(k => P.line(M(close(spline([[0, -4], [-7, -18], [0, -26], [7, -18], [0, -4]], 7)), ...at(0, -.5), u * .8, k * 72), 1)); }
  }

  /* the head: shape 'ball', 'pillow' or 'sock' */
  function toyHead(x, y, rx, ry, shape = 'ball', o = {}) {
    H = { x, y, rx, ry }; const col = headCol, sp = val('spikes');
    const out = shape === 'pillow' ? squircle(x, y, rx, ry, N$) : o.out ? o.out : has('shag') && !has('face') ? close(zig(x, y, rx, ry, 24, .08)) : rig === 'jelly' ? close([...ell(x, y, rx, ry, 0, -100, 200), ...range(9).map(k => [x + rx * (.985 - (k + .5) * .219), y + ry * (k % 2 ? .3 : .72)])]) : oval(x, y, rx, ry);
    hi = add(shape === 'pillow' ? 'The pillow' : shape === 'sock' ? 'The sock' : 'The head', shape === 'pillow' ? 'A big soft square with round corners. This is the whole animal.' : shape === 'sock' ? 'One long tube with a round top, where the hand goes.' : 'Draw it big and round. Big heads make cute toys.', out, col); bi ||= hi;
    if (['soft', 'sharp', 'fluff'].includes(sp) && !BALL && rig !== 'octo') { back('Prickles all round', 'Soft felt zigzags.', [close(zig(x, y, rx * 1.1, ry * 1.12, sp === 'sharp' ? 28 : 20, .22))], lum(second) < lum(main) && animal !== 'Sea urchin' ? second : main, hi); if (lum(second) > lum(main)) add('A soft face', 'A smaller oval inside.', oval(x, y + ry * .12, rx * .8, ry * .76), second); }
    const S = shape === 'pillow' ? 1.1 : 1; H = { x, y, rx: rx * S, ry: ry * S }; B ||= { x, y: y + ry, rx, ry };
    const drag = val('ear') === 'drag', B0 = B; if (drag) B = { ...B, y: y + ry * .35, ry: ry * .9 };
    extras(); headBits(); B = B0; H = { x, y, rx, ry };
    if (o.marks) { B = { x, y, rx: rx * .985, ry: ry * .985 }; bi = hi; const p = val('pat'); if (['crooked', 'zebra', 'spots', 'cow', 'patches', 'patchwork'].includes(p) && !BALL && rig !== 'snake' || has('halfstripes') || has('hipstripes')) marks(); B = B0; }
    headPattern(); headMarks();
    if (animal === 'Bat') 0;
    const u = Math.min(rx / 70, ry / 58), k = val('eyes'), fy = y + ry * .1 + (val('muzzle') === 'couch' || has('mustache') || val('beak') === 'pelican' ? -ry * .12 : 0), wide = 1 + (rig === 'fish' ? .2 : 0);
    if (O.kind && rig === 'crab' || rig === 'snail' || val('eye') === 'top' || rig === 'anomalo' || rig === 'tully') { back('Eye stalks', 'Two short posts on top.', both(e => tube(path([[e * .34, -.7], [e * .44, -1.22]]), 8 * u)), headCol, hi); stalkEyes(u); }
    else if (O.shape === 'hammer') { eyes(x, y - ry * .3, rx * 1.28, 11 * u); mouth(x, y + ry * .42, 30 * u); return void rest(u); }
    if (rig === 'spider' && k) { step('Extra little eyes', 'A row above the big ones.'); [-.5, -.2, .2, .5].forEach(a => { P.shape(oval(...at(a, -.66 + Math.abs(a) * .3), 6 * u), WHITE, .7); P.dot(...at(a, -.66 + Math.abs(a) * .3), 3); }); }
    if (val('jaws') === 'long') { add('A big snout', 'A wide soft block across the lower face.', squircle(x, y + ry * .45, rx * .82, ry * .4, 2.8), main); step('Two nostrils', 'Near the top of the snout.'); both(e => P.shape(oval(x + e * 14 * u, y + ry * .2, 5 * u, 4 * u), INK, .6)); add('A row of felt teeth', 'Little triangles along the mouth.', close([[x - rx * .66, y + ry * .5], ...range(15).map(j => [x - rx * .66 + (j + .5) * rx * .088, y + ry * (.5 + (j % 2 ? 0 : .17))]), [x + rx * .66, y + ry * .5]]), TOOTH, .9); eyes(x, y - ry * .3, 30 * u, 12 * u); return void rest(u); }
    if (has('noface')) return void rest(u);
    if (O.kind && rig === 'crab' || rig === 'snail' || val('eye') === 'top' || rig === 'anomalo' || rig === 'tully') { if (rig === 'anomalo') { add('A pineapple ring mouth', 'A ring with a hole.', oval(x, y + ry * .15, 24 * u), GOLD); P.shape(oval(x, y + ry * .15, 9 * u), '#8c2f3c'); range(10).forEach(j => P.line([polar(x, y + ry * .15, j * 36, 12 * u), polar(x, y + ry * .15, j * 36, 22 * u)], 1)); } else { mouth(x, y + ry * .1, 34 * u); step('Rosy cheeks', 'One on each side.'); both(e => P.shape(oval(...at(e * .52, .12), 9 * u, 6 * u), PINK, .6)); } }
    else if (rig === 'bird') { const pel = val('beak') === 'pelican' ? .62 : ['clog', 'board', 'toucan', 'hornbill', 'axe'].includes(val('beak')) ? .8 : 1; if (val('eye') === 'sad') { step('Triangle eye patches', 'White triangles round the eyes.'); both(e => P.shape(close(path([[e * .1, -.62], [e * .72, -.24], [e * .2, .12]])), WHITE, .7)); } face(x, fy, u * pel, { ex: rx * .4, ey: y - ry * (['toucan', 'hornbill'].includes(val('beak')) ? .4 : .12) }); if (TOY === 'gift') 0; }
    else if (val('eye') === 'wrap') { add('Wraparound eyes', 'Like big sunglasses.', blob(path([[-.8, -.35], [0, -.5], [.8, -.35], [.5, .1], [0, -.12], [-.5, .1]]), 7), '#3a3a55'); both(e => P.wash(oval(...at(e * .45, -.25), 9 * u, 5 * u), WHITE)); mouth(x, y + ry * .42, 28 * u); }
    else face(x, fy, u, { ex: rx * (rig === 'fish' ? .44 : val('eye') === 'giant' ? .46 : .4), ey: y - ry * (rig === 'fish' ? .12 : .08) });
    rest(u);
  }
  function stalkEyes(u) { const k = val('eye'), y = H.y - H.ry * 1.3; step('Eyes on top', 'A round ball on each stalk.'); both(e => { const X = H.x + e * H.rx * .46, r = 17 * u; P.shape(oval(X, y, r), WHITE); if (TOY === 'sock' || TOY === 'pillow') { const q = TOY === 'pillow'; if (q) P.shape(oval(X, y, r), main); toyEye(e, X, y, q ? 9 * u : 9 * u, 'big'); } else { P.shape(oval(X, y + 1, r * .62, r * .7), INK, .7); P.wash(oval(X - r * .2, y - r * .22, r * .24), WHITE); } }); }
  /* things added last, on top of the face */
  function rest(u) {
    const { x, y, rx, ry } = H;
    if (has('noface')) { /* a plain one, as its story says */ }
    if (rig === 'fish') {
      const n = val('nose'); if (['blade', 'saw', 'sword'].includes(n)) { add(n === 'saw' ? 'A soft saw nose' : n === 'sword' ? 'A long felt sword' : 'A long pointed nose', 'It sticks out to one side.', n === 'saw' ? close([[4, -6], ...range(7).flatMap(j => [[-10 - j * 14, -7], [-17 - j * 14, -17]]), [-112, 2], ...range(7).flatMap(j => [[-101 + j * 14, 19], [-94 + j * 14, 10]]), [4, 10]].map(([a, b]) => [x + a * u, y + ry * .12 + b * u - a * u * .12])) : blob([[6, -9], [-60, -4], [n === 'sword' ? -132 : -96, 10], [-60, 9], [6, 11]].map(([a, b]) => [x + a * u, y + ry * .12 + b * u - a * u * .1]), 7), n === 'sword' ? second : main); }
      if (n === 'red') add('A red foam nose', 'A round ball.', oval(x, y + ry * .08, 13 * u), RED);
      if (has('teeth') && val('teeth') === 'rows' || has('underbite')) { const Y = y + ry * .42; add('Felt teeth', 'A row of soft triangles.', close([[x - 30 * u, Y], ...range(11).map(j => [x + (-30 + (j + .5) * 5.45) * u, Y + (j % 2 ? 0 : has('underbite') ? -11 : 11) * u]), [x + 30 * u, Y]]), TOOTH, .9); }
      if (has('zipmouth')) { step('A zip for a mouth', 'A line with little teeth and a puller.'); P.line(path([[-.6, .36], [.6, .36]]), 1.4); range(13).forEach(j => P.line(path([[-.56 + j * .093, .29], [-.56 + j * .093, .43]]), .9)); P.shape(oval(...at(.68, .42), 5 * u, 9 * u), GOLD, .8); }
      if (has('zipbelly')) { step('A zip on the tummy', 'A line with little teeth.'); P.line(path([[-.4, .72], [.4, .72]]), 1.3); range(9).forEach(j => P.line(path([[-.36 + j * .09, .66], [-.36 + j * .09, .78]]), .8)); }
      if (has('lamp')) { back('A night light on a stalk', 'It curves over the forehead.', [tube(path([[0, -.8], [.1, -1.5], [.65, -1.6], [.85, -1.25]]), 4 * u)], second, hi); P.shape(oval(...at(.87, -1.08), 16 * u), '#fff27a'); [40, 90, 140, 200, 250, 320].forEach(a => P.line([polar(...at(.87, -1.08), a, 20 * u), polar(...at(.87, -1.08), a, 27 * u)], 1)); }
      if (has('goggles2')) 0;
      if (val('whisk') === 'ribbon') { step('Ribbon whiskers', 'Two wiggly ones on each side.'); both(e => [0, 12].forEach(d => P.line(curve([[x + e * 26 * u, y + (22 + d) * u], [x + e * 60 * u, y + (14 + d * 1.6) * u], [x + e * 96 * u, y + (30 + d * 1.6) * u]]), 1.8))); }
      if (has('sawjaw')) { add('A spiral saw under the chin', 'A toothed circle.', close(zig(x, y + ry * .95, 24 * u, 24 * u, 13, .28)), second); P.line(range(36).map(k => polar(x, y + ry * .95, k * 24, 2 + k * .5 * u)), 1.1); }
      if (has('chin')) { step('A knobbly chin', 'Five little bumps.'); [-.32, -.16, 0, .16, .32].forEach(a => P.shape(oval(...at(a, .7 - Math.abs(a) * .3), 5 * u), main, .7)); }
      if (has('brow') === false && val('eyes') === 'oneside') { step('A crooked patch', 'It always leans to one side.'); P.line(curve(path([[.2, -.55], [.45, -.62], [.7, -.45]])), 1.4); }
    }
    headTop();
    if (has('trunk')) { const s = val('trunk') === 'short'; add(s ? 'A bendy snoot' : 'A long trunk', 'Wide at the top, curling at the end.', tube(s ? path([[0, .1], [0, .62], [.24, .86]]) : path([[0, .08], [-.02, .8], [.34, 1.22], [.74, .98], [.62, .74]]), 17 * u, 9 * u), s ? '#8d8a96' : main); step('Trunk stitches', 'Short curved lines.'); (s ? [.3, .5] : [.35, .55, .75]).forEach(b => P.line(path([[-.18, b], [.16, b]]), .9)); }
    if (has('beard')) add('A beard', 'Yarn points under the chin.', close(path([[-.4, .72], [.4, .72], [.26, 1.12], [.1, .98], [0, 1.3], [-.1, 1], [-.27, 1.12]])), val('beard') === 'gold' ? GOLD : val('mane') || second);
    if (val('chin') === 'black') add('A puffy black chin', 'Scallops under the mouth.', close(bumps(x, y + ry * .78, rx * .5, ry * .2, 9, .25)), '#5a5260');
    if (has('dewlap')) add('A saggy chin flap', 'A soft half circle.', blob(path([[-.36, .7], [-.2, 1.2], [.2, 1.2], [.36, .7], [0, .82]]), 7), second);
    if (has('wattle')) add('A wobbly red wattle', 'It hangs beside the beak.', blob([[6, 24], [20, 42], [14, 64], [0, 54], [-2, 30]].map(([a, b]) => [x + a * u, y + b * u]), 7), RED);
    if (has('comb')) { const s = val('comb') === 'big' ? 1.35 : 1; back('A red felt comb', 'Three round bumps.', [blob([[-28, 12], [-32, -24 * s], [-12, -14 * s], [0, -38 * s], [12, -14 * s], [32, -24 * s], [28, 12]].map(([a, b]) => [x + a * u, y - ry + b * u]), 6)], RED, hi); }
    if (has('chinstrap')) { step('White cheeks', 'A felt patch on each side.'); both(e => P.shape(oval(...at(e * .62, .3), 13 * u, 21 * u, e * -20), WHITE)); }
    if (has('pony')) back('A long feather plume', 'It sweeps off the back.', [tube(path([[.1, -.85], [.8, -1.3], [1.5, -1.1]]), 7 * u, 2)], INK, hi);
    if (has('thirdeye')) { P.shape(oval(...at(0, -.66), 8 * u, 6 * u), WHITE, .8); P.dot(...at(0, -.66), 4); }
    if (has('helmet') || has('hat') || has('towel')) 0;
    if (has('sweatband')) add('A sweatband', 'A stretchy band round the forehead.', blob(path([[-.84, -.52], [0, -.78], [.84, -.52], [.92, -.32], [0, -.55], [-.92, -.32]]), 6), RED);
    if (has('stack')) { add('An orange on top', 'Balanced perfectly.', oval(x, y - ry * 1.22, 19 * u, 17 * u), '#ff9a2a'); P.shape(blob([[x, y - ry * 1.22 - 15 * u], [x + 16 * u, y - ry * 1.22 - 26 * u], [x + 22 * u, y - ry * 1.22 - 14 * u]], 6), '#5a9a3a'); }
    if (has('raincoat')) { add('A yellow rain hat', 'A dome with a brim.', blob(path([[-.62, -.5], [-.5, -1.15], [.5, -1.15], [.62, -.5]]), 7), GOLD); P.shape(squircle(...at(0, -.5), rx * .95, ry * .13, 3), GOLD); }
    if (has('pearl')) { add('One pearl', 'A shiny ball.', oval(...at(.72, .52), 14 * u), '#fdf8ff'); P.wash(oval(...at(.67, .45), 4 * u), WHITE); }
    if (has('bigleaf')) { back('A leaf like a big umbrella', 'It leans over the whole toy.', [blob(path([[.7, -.6], [-1.1, -1.05], [-.7, -1.8], [.3, -2.2], [1.3, -1.7], [1.6, -.9]]), 8)], second, hi); step('Leaf veins', 'One long, some short.'); P.under({ z: hi.z + .2 }, curve(path([[-.95, -1.1], [.3, -1.4], [1.4, -1.35]])), null, 1.4); }
  }

  /* ---------- arms, wings and paws ---------- */
  function paws(list, r) { step(bird$ ? 'Wing tips' : 'Little pads', bird$ ? 'Two short feather lines on each.' : 'One big pad and three toe dots.'); list.forEach(([x, y, k = 1]) => { const q = r * k; if (bird$) return [-.3, .3].forEach(d => P.line([[x + d * q, y - q * .2], [x + d * q, y + q * .6]], .9)); P.shape(oval(x, y + q * .22, q * .5, q * .4), pad, .8); [-.52, 0, .52].forEach(d => P.shape(oval(x + d * q, y - q * (.36 - Math.abs(d) * .3), q * .17, q * .2), pad, .7)); }); }
  const footCol = () => bird$ ? ORANGE : val('toes') === 'orange' ? '#ff9a2a' : limb;
  function webFoot(x, y, s, e = 0) { P.shape(blob([[-8, -20], [8, -20], [27, 8], [12, 5], [0, 14], [-12, 5], [-27, 8]].map(([a, b]) => [x + (a + e * 4) * s, y + b * s]), 5), ORANGE); [-9, 9].forEach(d => P.line([[x + d * .4 * s, y - 10 * s], [x + d * s, y + 2 * s]], .8)); }

  function longTail() { const t = val('tail'); if (['thick', 'croc', 'long', 'fat', 'thin'].includes(t)) return; const x = 200 + B.rx * .6, y = B.y + B.ry * .5; if (t === 'club') { behind(bi, 'A tail with a club', 'A tube and a knobbly ball.', [tube([[x, y], [x + 62, y + 18], [x + 88, y - 26]], 16, 9)], main); P.shape(close(bumps(x + 90, y - 44, 24, 24, 8, .2)), second); } else if (t === 'curlbig') behind(bi, 'A curly tail', 'A spiral.', [tube([[x, y], [x + 76, y + 6], [x + 86, y - 48], [x + 48, y - 58], [x + 50, y - 28]], 15, 6)], main); else if (t === 'spike') { behind(bi, 'A tail with soft spikes', 'Two points near the tip.', [tube([[x, y], [x + 62, y + 10], [x + 92, y - 40]], 20, 6)], main); [[70, -4, 20], [88, -28, 40]].forEach(([a, b, r]) => P.shape(M(close([[-7, 0], [7, 0], [0, -26]]), x + a + 8, y + b, 1, r), TOOTH)); } }
  function bugWings(s) {
    const W = O.wings; if (!W || W === 'none') return; const { x, y, rx, ry } = B, put = (say, L, col) => behind(bi, say, 'Match one side to the other.', both(e => blob(L.map(([a, b]) => [x + e * a * s, y + b * s]), 7)), col);
    if (W === 'shell') { behind(bi, 'Shiny wing cases', 'Two rounded halves behind the body.', both(e => oval(x + e * rx * 1.05, y - 16 * s, rx * .7, ry * 1.12, e * 24)), main); if (has('dots')) { step('Big polka dots', 'On each wing case.'); both(e => [[1.42, -.78], [1.5, -.1], [1.2, .48]].forEach(([a, b]) => P.shape(oval(x + e * a * rx, y + b * ry, 11 * s), second, .8))); } return; }
    if (W === 'butterfly' || W === 'moth') { const c = animal === 'Cicada' ? second : main; put('Big top wings', [[30, -50], [96, -112], [152, -92], [140, -28], [50, -4]], c); put('Rounded lower wings', [[34, -6], [118, 2], [128, 52], [84, 74], [30, 40]], c); step('Wing patches', 'A big dot and two small ones on each wing.'); both(e => [[112, -70, 15], [96, 34, 12], [134, -44, 6]].forEach(([a, b, r]) => P.shape(oval(x + e * a * s, y + b * s, r * s), W === 'moth' ? second : WHITE, .8))); return; }
    if (W === 'dragon') { put('Long top wings', [[20, -44], [140, -88], [160, -64], [40, -20]], '#f4c8e8'); return put('Long lower wings', [[20, -16], [146, -26], [150, 0], [30, 10]], '#c8e8fa'); }
    put(W === 'tiny' ? 'Wings far too small' : 'See-through wings', W === 'tiny' ? [[44, -30], [92, -62], [104, -36], [60, -10]] : [[40, -40], [96, -100], [138, -72], [120, -24], [56, 0]], '#d8f0fa');
  }
  function bugBody() {
    const { x, y, rx, ry } = B; if (has('stripes')) { step('Fuzzy stripes', 'Curved bands round the tummy.'); [-.4, .05, .5].forEach(d => { const h = Math.sqrt(1 - d * d) * .93, h2 = Math.sqrt(1 - (d + .22) ** 2) * .93; P.shape(close([...curve([[x - rx * h, y + d * ry], [x, y + (d + .12) * ry], [x + rx * h, y + d * ry]]), ...curve([[x + rx * h2, y + (d + .22) * ry], [x, y + (d + .34) * ry], [x - rx * h2, y + (d + .22) * ry]])]), second, .8); }); }
    else if (has('glow')) { add('A glowing tummy', 'Bright yellow, with little rays.', oval(x, y + ry * .3, rx * .66, ry * .56), second); range(5).forEach(k => P.line([polar(x, y + ry * .3, -60 + k * 30, rx * .3), polar(x, y + ry * .3, -60 + k * 30, rx * .46)], 1)); }
    else { add('A pale tummy', 'An oval low on the body.', oval(x, y + ry * .25, rx * .58, ry * .56), lum(second) < .25 ? '#8a8a96' : second); step('Tummy stitches', 'Curved lines across.'); [0, .28, .56].forEach(b => P.line(curve([[x - rx * .4, y + b * ry], [x, y + (b + .1) * ry], [x + rx * .4, y + b * ry]]), .9)); }
  }
  /* =====  every character gets its own build, not the same drawing in new colours  ===== */
  const mix$ = no + 41 * parseInt((globalThis.TOYSALT || SALT)[TOY]?.[no] || '0', 36), V = (n, a = 1, b = 1, c = 0) => (mix$ * a + Math.floor(mix$ / n) * b + c) % n;
  const HUES = { W: '#ffffff', R: '#e8483f', Y: '#ffd34d', B: '#7fb8ee', G: '#7cc47f', P: '#f7a0b4', N: '#b98457', K: '#4a4f5c', E: '#ccd3dc', O: '#ff9f4a', V: '#b08ae0', C: '#fbeccb', T: '#6fcabb' };
  function shapes(d, x, y, s, a, z) {
    const put = (pts, fill, w) => { const p = M(pts, x, y, s, a); if (z) P.under(z, p, fill, w); else if (fill) P.shape(p, fill, w); else P.line(p, w); };
    d.split(';').forEach(t => { const m = t.match(/^([a-z])([A-Z]?)\s*(.*)$/), n = m[3].split(/\s+/).map(Number), f = HUES[m[2]], pr = []; for (let i = 0; i + 1 < n.length; i += 2) pr.push([n[i], n[i + 1]]);
      if (m[1] === 'o') put(oval(n[0], n[1], n[2], n[3], n[4] || 0), f, .95); if (m[1] === 'r') put(rect(n[0], n[1], n[2], n[3]), f, .95); if (m[1] === 'q') put(squircle((n[0] + n[2]) / 2, (n[1] + n[3]) / 2, (n[2] - n[0]) / 2, (n[3] - n[1]) / 2, 5), f, .95);
      if (m[1] === 'p') put(close(pr), f, .95); if (m[1] === 'b') put(blob(pr, 6), f, .95); if (m[1] === 'l') put(pr, null, .9); if (m[1] === 'c') put(curve(pr), null, .95); if (m[1] === 's') put(star(n[0], n[1], n[2]), f, .9); if (m[1] === 'h') put(M(HEART, n[0], n[1], n[2] / 11), f, .9); if (m[1] === 'd') pr.forEach(q => put(oval(q[0], q[1], 1.5), INK, .8)); });
  }
  const mine = PROP[OWNS[animal]];
  const thing = (x, y, s = 1, a = 0, z) => { step(mine[0], 'It belongs to this character. Look for the simple shapes inside it first.'); shapes(mine[1], x, y, s, a, z); };

  /* fabric: little marks sewn all over a part. in(x, y) says where they may go */
  const FAB = ['fur', 'curl', 'check', 'knit', 'heart', 'dot', 'cord', 'scale', 'star', 'dash', 'diamond', 'plus'];
  function fabric(kind, x0, y0, x1, y1, ok, g = 19) {
    step({ fur: 'Fur', curl: 'Curly fleece', check: 'Checked cloth', knit: 'Knitted stitches', heart: 'Heart print', dot: 'Dotted cloth', cord: 'Corduroy', scale: 'Scales', star: 'Star print', dash: 'Quilting', diamond: 'Diamond print', plus: 'Cross stitches' }[kind], 'Repeat the same small mark in rows. Leave the face and tummy clear.');
    let r = 0; for (let y = y0; y <= y1; y += g * .82, r++) for (let x = x0 + (r % 2) * g / 2; x <= x1; x += g) { const q = g * .3, L = (p, w = .8) => { if (p.every(k => ok(k[0], k[1]))) P.line(p, w); }, S = (p, f) => { if (p.every(k => ok(k[0], k[1]))) P.shape(p, f, .7); };
      if (kind === 'fur') { L([[x - q, y - q], [x - q * .4, y + q]]); L([[x + q * .4, y - q], [x + q * .7, y + q * .8]]); } if (kind === 'curl') L(ell(x, y, q, q, 0, 0, 290)); if (kind === 'check') { L([[x - g / 2, y], [x + g / 2, y]]); L([[x, y - g * .41], [x, y + g * .41]]); } if (kind === 'knit') L([[x - q, y - q], [x, y + q], [x + q, y - q]]);
      if (kind === 'heart') S(M(HEART, x, y, q / 11), PINK); if (kind === 'dot') S(oval(x, y, q * .75), second); if (kind === 'cord') L([[x, y - g * .36], [x, y + g * .36]]); if (kind === 'scale') L(curve([[x - g * .45, y - q * .6], [x, y + q], [x + g * .45, y - q * .6]])); if (kind === 'star') S(star(x, y, q * 1.1), GOLD); if (kind === 'dash') { if (r % 2) L([[x - q, y + q], [x + q, y - q]]); else L([[x - q, y - q], [x + q, y + q]]); } if (kind === 'diamond') S(close([[x, y - q * 1.2], [x + q * .8, y], [x, y + q * 1.2], [x - q * .8, y]]), second); if (kind === 'plus') { L([[x - q * .7, y], [x + q * .7, y]]); L([[x, y - q * .7], [x, y + q * .7]]); } }
  }
  /* what this creature is naturally covered in, then a cloth for the rest */
  const cloth = bird$ ? ['scale', 'knit', 'fur', 'dash', 'cord', 'dot'][V(6)] : ['snake', 'long', 'turtle'].includes(rig) ? ['scale', 'diamond', 'plus', 'check', 'dash', 'dot'][V(6)] : FAB[V(12, 1, 5)];

  /* the outline of the head: five different cuts */
  function cut(x, y, rx, ry) {
    const k = V(6, 1, 1, 2); if (has('shag') || has('mane') || rig === 'jelly' || O.shape === 'hammer') return [rx, ry, null];
    const pts = L => blob(L.flatMap(([a, b]) => a ? [[x + a * rx, y + b * ry]] : [[x, y + b * ry]]).concat(L.slice().reverse().filter(q => q[0]).map(([a, b]) => [x - a * rx, y + b * ry])), 8);
    if (k === 0) return [rx, ry, null];
    if (k === 1) return [rx * 1.1, ry * .9, squircle(x, y, rx * 1.1, ry * .9, 2.5)];
    if (k === 2) return [rx, ry * 1.03, pts([[0, -1.03], [.62, -.85], [.86, -.3], [1.08, .3], [.82, .84], [0, 1]])];
    if (k === 3) return [rx * .92, ry * 1.12, null];
    if (k === 4) return [rx * 1.02, ry, close([...ell(x, y, rx * 1.02, ry, 0, -75, 150), [x + rx * 1.14, y + ry * .06], [x + rx * .98, y + ry * .2], [x + rx * 1.13, y + ry * .36], [x + rx * .88, y + ry * .48], ...ell(x, y, rx * 1.02, ry, 0, 122, 116), [x - rx * .88, y + ry * .48], [x - rx * 1.13, y + ry * .36], [x - rx * .98, y + ry * .2], [x - rx * 1.14, y + ry * .06]])];
    return [rx, ry, pts([[0, -1], [.7, -.8], [1.04, -.2], [.86, .35], [.55, .86], [0, 1.04]])];
  }
  const head = (x, y, rx, ry, o = {}) => { const [a, b, out] = BALL && rig !== 'fish' ? [rx * [1, 1.1, .93, 1.04][V(4)], ry * [1, .9, 1.12, .97][V(4)], null] : cut(x, y, rx, ry); toyHead(x, y, a, b, 'ball', { ...o, out }); };
  /* a detail on the forehead that differs from toy to toy */
  function brow$() {
    if (has('bangs') || has('mane') || has('hat') || has('sweatband') || has('towel') || has('raincoat') || has('bigleaf') || has('stack') || has('maze') || rig === 'octo' || rig === 'jelly' || rig === 'fish' || has('horn') || has('crest') || has('toupee') || has('hair') || has('mohawk') || has('fur') || has('topiary') || has('wool')) return;
    const { x, y, rx, ry } = H, T = y - ry; let k = V(7, 1, 3); if (!k) return; if (rig === 'snake' && (k === 2 || k === 4)) k = 6;
    if (k === 1) { step('A tuft on top', 'Three quick loops of yarn.'); [-12, 0, 12].forEach(d => P.line(curve([[x + d * .5, T + 6], [x + d * 1.5 - 4, T - 16], [x + d * 1.5 + 5, T - 18], [x + d * .6 + 3, T + 6]]), 1.4)); }
    if (k === 2) { step('A forehead patch', 'A diamond with stitches round it.'); P.shape(close([[x, y - ry * .92], [x + rx * .16, y - ry * .66], [x, y - ry * .4], [x - rx * .16, y - ry * .66]]), second); P.line([[x, y - ry * .84], [x, y - ry * .48]], .7); }
    if (k === 3) { step('A bow on the head', 'Two loops at one side.'); bow(x + rx * .52, y - ry * .86, .72, accent); }
    if (k === 4) { step('A centre seam', 'A row of short stitches from the top.'); [0, 1, 2, 3].forEach(i => P.line([[x - 6, y - ry * (.9 - i * .13)], [x + 6, y - ry * (.9 - i * .13)]], 1.1)); P.line([[x, y - ry * .98], [x, y - ry * .46]], .8); }
    if (k === 5) { step('A flower behind one ear', 'Five petals and a middle.'); P.shape(close(bumps(x - rx * .6, y - ry * .74, 17, 17, 5, .45)), '#ffd9e2'); P.shape(oval(x - rx * .6, y - ry * .74, 6), GOLD); }
    if (k === 6) { step('Freckles', 'Three dots on each cheek.'); both(e => [[.62, .16], [.74, .28], [.58, .34]].forEach(([a, b]) => P.shape(oval(x + e * a * rx, y + b * ry, 2.6), BROWN, .6))); }
  }
  /* something round the neck */
  function neckwear(y, k, w = 44) {
    if (has('scarf') || has('scarf2')) k = 3; else if (has('beard') || has('trunk') || has('dewlap') || has('tusk') || ['pelican', 'board', 'clog'].includes(val('beak')) || has('wattle') || val('fang') === 'saber' || val('chin') === 'black' || ['hose', 'long', 'shovel', 'thin', 'vac', 'straw'].includes(val('snout')) || has('mustache') || has('mane')) return;
    if (k === 0) { step('A ribbon bow', 'Two loops and a knot.'); bow(200, y + 6, .8, accent); }
    if (k === 1) { add('A bandana', 'A triangle tied round the neck.', close([[200 - w, y - 4], [200 + w, y - 4], [200, y + 38]]), accent); [[-18, 5], [0, 5], [18, 5], [-8, 17], [9, 17], [0, 27]].forEach(([a, b]) => P.shape(oval(200 + a, y + b, 3), WHITE, .6)); }
    if (k === 2) { add('A collar with a tag', 'A band and a round tag.', blob([[200 - w, y - 6], [200, y + 6], [200 + w, y - 6], [200 + w, y + 5], [200, y + 17], [200 - w, y + 5]], 6), accent); P.shape(oval(200, y + 23, 10), GOLD); P.shape(M(HEART, 200, y + 23, .45), RED, .6); }
    if (k === 3) { add('A knitted scarf', 'A band with one end hanging down.', blob([[200 - w, y - 8], [200, y + 6], [200 + w, y - 8], [200 + w, y + 10], [200, y + 24], [200 - w, y + 10]], 7), RED); P.shape(rect(212, y + 14, 236, y + 58), RED); [218, 224, 230].forEach(x => P.line([[x, y + 58], [x, y + 66]], 1)); [y + 26, y + 38, y + 48].forEach(q => P.line([[212, q], [236, q]], .8)); }
    if (k === 4) { step('A frilly collar', 'A ring of scallops.'); P.shape(close(bumps(200, y + 6, w + 6, 15, 12, .25)), WHITE); P.line(curve([[200 - w * .7, y + 2], [200, y + 10], [200 + w * .7, y + 2]]), .8); }
    if (k === 5) { step('A string of beads', 'Little circles in a curve.'); range(9).forEach(i => { const t = (i - 4) / 4; P.shape(oval(200 + t * w * .9, y + 12 - t * t * 14, 6), i % 2 ? WHITE : accent); }); }
  }
  const armCol = () => bird$ && val('wing') === 'yellow' ? GOLD : bird$ && lum(main) > .85 ? second : limb;
  /* one arm, wing or flipper through the given points */
  function arm(L, r = 16) {
    if (has('nowings')) return; const e = L[L.length - 1];
    if (bird$ || has('flippers')) { const [a, b, c] = [L[0], L[1], e], dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * r * 1.15, ny = dx / l * r * 1.15; P.shape(blob([[a[0] + nx * .6, a[1] + ny * .6], [b[0] + nx * 1.2, b[1] + ny * 1.2], [c[0] + nx * .5 + dx / l * 8, c[1] + ny * .5 + dy / l * 8], [c[0] - nx * .4, c[1] - ny * .4], [b[0] - nx * 1.1, b[1] - ny * 1.1], [a[0] - nx * .6, a[1] - ny * .6]], 7), armCol()); if (bird$) [-.35, .25].forEach(t => P.line([[c[0] + nx * t - dx / l * 12, c[1] + ny * t - dy / l * 12], [c[0] + nx * t + dx / l * 3, c[1] + ny * t + dy / l * 3]], .8)); return; }
    P.shape(tube(L, r, r * 1.05), armCol()); if (has('gloves')) P.shape(oval(e[0], e[1], r * 1.35), animal === 'Kangaroo' ? RED : '#6a6a78'); if (has('hands') || has('fists')) P.shape(oval(e[0], e[1], r * 1.1), second); if (has('claw')) [-8, 0, 8].forEach(d => P.shape(close([[e[0] + d - 4, e[1] + 8], [e[0] + d + 4, e[1] + 8], [e[0] + d, e[1] + 23]]), TOOTH, .7));
  }
  function foot(x, y, s = 1, e = 1, sole = true) { if (bird$) return webFoot(x, y, s, e); if (has('flippers')) return P.shape(blob([[x - e * 26 * s, y - 8 * s], [x + e * 20 * s, y - 16 * s], [x + e * 42 * s, y + 4 * s], [x + e * 14 * s, y + 18 * s], [x - e * 26 * s, y + 12 * s]], 7), main); const w = ['wide', 'baguette'].includes(val('feet')) ? 1.25 : 1; P.shape(oval(x, y, 27 * s * w, (sole ? 30 : 18) * s, sole ? e * 14 : 0), footCol()); if (sole) { P.shape(oval(x, y + 6 * s, 14 * s, 11 * s), pad, .8); [-.52, 0, .52].forEach(d => P.shape(oval(x + d * 26 * s, y - 27 * s * (.36 - Math.abs(d) * .3), 4.5 * s, 5.4 * s), pad, .7)); } else [-8, 0, 8].forEach(d => P.line([[x + d * s, y + 5 * s], [x + d * s, y + 14 * s]], 1)); }

  function body$(x, y, rx, ry, pts) {
    B = { x, y, rx, ry };
    bi = add('The body', 'Soft and rounded, smaller than the head.', has('shag') || has('fluff') ? close(zig(x, y, rx * 1.02, ry * 1.02, 24, .09)) : pts || blob([[x, y - ry * 1.1], [x + rx * .62, y - ry * .72], [x + rx, y + ry * .3], [x + rx * .74, y + ry * .92], [x, y + ry * 1.02], [x - rx * .74, y + ry * .92], [x - rx, y + ry * .3], [x - rx * .62, y - ry * .72]], 8), has('blockbody') ? second : main);
    if (has('humps')) behind(bi, 'Two humps', 'Round hills behind the shoulders.', both(e => oval(x + e * rx * .82, y - ry * .5, 34, 36)), main);
    if (has('hump')) behind(bi, 'A shoulder hump', 'It shows behind the neck.', [oval(x, y - ry * .6, rx * 1.15, ry * .6)], main);
    tails(); if (rig === 'long') longTail(); wings(); if (rig === 'bug') bugWings(1);
  }
  function tummy(f = true) {
    const { x, y, rx, ry } = B; if (rig === 'bug') bugBody(); else { belly(); marks(); }
    if (f && !has('scales') && !['crooked', 'zebra', 'spots', 'cow', 'patches', 'patchwork'].includes(val('pat'))) fabric(cloth, x - rx, y - ry, x + rx, y + ry, (a, b) => { const u = (a - x) / rx, v = (b - y) / ry; return u * u + v * v < .82 && (u / .66) ** 2 + ((v - .26) / .64) ** 2 > 1; }, 17);
  }

  /* ---------- 1. the classic plush, in seven poses ---------- */
  function sitting() {
    const neck = Math.min(1.15, O.neck || (animal === 'Elasmosaurus' ? 1.1 : 0)), nk = V(6, 1, 1), pose = V(7, 1, 2);
    if (BALL) return ballSit(pose);
    if (rig === 'snake') return snakeSit(pose);
    const wide = Math.max(.88, Math.min(1.22, O.b || (rig === 'loaf' || rig === 'round' ? 1.12 : rig === 'tube' ? .86 : 1))), big = Math.max(.92, Math.min(1.12, O.h && rig === 'up' ? O.h : 1)), hr = 86 * big * (bird$ && neck > .3 ? .8 : 1), hh = hr * .86;
    const neckTube = (x0, y0, x1, y1) => { if (neck > .15) { add('The neck', 'A soft tube.', tube([[x0, y0], [x1, y1]], 27, 24), headCol); if (val('pat') === 'patchwork') { step('Patches up the neck', 'Uneven shapes.'); [.35, .65].forEach((t, k) => P.shape(oval(lerp(x0, x1, t) + (k ? 8 : -8), lerp(y0, y1, t), 11, 9, k * 40), BROWN, .6)); } if (has('neckfluff')) P.shape(close(bumps((x0 + x1) / 2, (y0 + y1) / 2 + 8, 40, 26, 11, .18)), main); } };
    if (pose === 3) { /* lying on its tummy */
      body$(262, 318, 92, 56, blob([[172, 318], [200, 276], [262, 262], [326, 276], [354, 318], [336, 362], [262, 372], [190, 364]], 8)); tummy(false); fabric(cloth, 200, 262, 350, 366, (a, b) => ((a - 262) / 86) ** 2 + ((b - 318) / 50) ** 2 < .9, 18);
      step('Feet kicked up behind', 'You see the soles above its back.'); [[300, 246, 1], [348, 262, 1]].forEach(([a, b, e], i) => { P.shape(tube([[318 + i * 16, 300], [a, b + 8]], 15, 16), limb); foot(a, b, .92, e); });
      step(bird$ ? 'Wings folded in front' : 'Arms folded in front', 'It is resting on them.'); both(e => arm([[170 + e * 56, 330], [170 + e * 72, 360], [170 + e * 26, 372]]));
      const hy = 262 - neck * 40; neckTube(180, 330, 164, hy + hh * .4); head(164, hy, hr, hh); brow$(); thing(66, 356, .95, -8); tag(346, 330, -62); return;
    }
    if (pose === 4) { /* standing up, holding its favourite thing high */
      body$(200, 318, 54 * wide, 58); tummy(); step('Two standing legs', 'Short and sturdy.'); both(e => { P.shape(tube([[200 + e * 28 * wide, 356], [200 + e * 32 * wide, 400]], bird$ ? 8 : 18), bird$ ? ORANGE : limb); foot(200 + e * 36 * wide, 410, .95, e, false); });
      step(bird$ ? 'One wing up, one down' : 'One arm up, one down', 'The high one is holding something.'); arm([[200 + 40 * wide, 284], [288, 280], [312, 226]]); arm([[200 - 40 * wide, 284], [200 - 74 * wide, 312], [200 - 66 * wide, 348]]);
      const hy = 200 - neck * 56; neckTube(200, 290, 200, hy + hh * .4); head(200, hy, hr, hh); brow$(); neckwear(neck > .3 ? 268 : hy + hh, nk); thing(322, 190, .98, 10); tag(200 - 50 * wide, 340, 62); return;
    }
    if (pose === 5) { /* seen from the side, sitting like a real animal */
      body$(232, 316, 72, 74, blob([[196, 236], [244, 246], [296, 300], [304, 358], [270, 388], [206, 388], [180, 340], [176, 280]], 8)); tummy(false); if (rig !== 'bug') fabric(cloth, 236, 250, 304, 384, (a, b) => ((a - 268) / 34) ** 2 + ((b - 318) / 62) ** 2 < .95, 17);
      step('A big back leg', 'A round thigh and a long foot.'); if (!bird$) P.shape(oval(262, 348, 40, 38), limb); foot(238, 386, 1.05, -1, false);
      step(bird$ ? 'A folded wing' : 'Straight front legs', bird$ ? 'It lies along the side.' : 'They stand side by side.'); if (bird$ || has('flippers')) arm([[216, 272], [262, 312], [278, 352]], 22); else [[214, 0], [188, 0]].forEach(([a]) => { P.shape(tube([[a, 296], [a - 4, 380]], 15, 14), limb); P.shape(oval(a - 9, 390, 20, 11), footCol()); });
      const hy = 200 - neck * 56; neckTube(204, 280, 186, hy + hh * .4); head(182, hy, hr, hh); brow$(); neckwear(neck > .3 ? 264 : hy + hh - 2, 5 - nk); thing(82, 356, 1, -6); tag(298, 344, -62); return;
    }
    /* sitting up: arms change with the pose */
    const by = 332, brx = 68 * wide, bry = 62, hy = 214 - neck * 58, up$ = pose === 1, hug = pose === 2, wideLegs = pose === 6, L = Math.min(1.35, Math.max(.9, .85 + (O.leg || 0) * .3)), fy = by + bry * (wideLegs ? .7 : .86), fx = brx * .72 + 26 * L + (wideLegs ? 34 : 0);
    body$(200, by, brx, bry); neckTube(200, by - bry * .5, 200, hy + hh * .4); tummy(!hug);
    step(wideLegs ? 'Legs stretched wide' : 'Legs stuck out in front', 'Short tubes that end in big feet.'); both(e => { if (!has('flippers')) P.shape(tube([[200 + e * brx * .42, by + bry * .5], [200 + e * fx, fy]], bird$ ? 9 : 22, bird$ ? 8 : 24), bird$ ? ORANGE : limb); foot(200 + e * (fx + 6), fy + (bird$ ? 12 : 2), bird$ ? 1.05 : 1, e); }); if (has('legstripes')) both(e => [0, 1].forEach(j => P.line([[200 + e * (brx * .5 + j * 13), by + bry * .42], [200 + e * (brx * .5 + j * 13 - 5), by + bry * .98]], 4)));
    if (hug) thing(200, by + 14, 1.12, 0);
    step(bird$ ? 'The wings' : 'The arms', hug ? 'They wrap round and hold on tight.' : up$ ? 'One is waving at you.' : wideLegs ? 'Both reach up for a hug.' : 'They rest on the legs.');
    if (hug) both(e => arm([[200 + e * brx * .66, by - bry * .55], [200 + e * (brx + 12), by - 4], [200 + e * 36, by + 20]])); else if (up$) { arm([[200 + brx * .6, by - bry * .5], [200 + brx + 28, by - bry * .55], [200 + brx + 50, by - bry * 1.25]]); arm([[200 - brx * .6, by - bry * .5], [200 - brx - 18, by - bry * .1], [200 - brx - 30, by + bry * .28]]); } else if (wideLegs) both(e => arm([[200 + e * brx * .6, by - bry * .5], [200 + e * (brx + 30), by - bry * .5], [200 + e * (brx + 62), by - bry * .95]])); else both(e => arm([[200 + e * brx * .58, by - bry * .6], [200 + e * (brx + 14), by - bry * .3], [200 + e * (brx + 12), by + bry * .3]]));
    head(200, hy, hr, hh); brow$(); if (!hug) neckwear(neck > .3 ? by - bry * .9 : hy + hh, nk); if (has('egg')) { add('An egg on its feet', 'Kept nice and warm.', oval(200, fy, 21, 26), '#fdf0d8'); }
    if (up$) thing(200 - brx - 50, by + 14, 1, -8); else if (wideLegs) thing(200, by + 52, .98, 0); else if (!hug) thing(200 + brx + 62, by - 6, 1.02, 8);
    if (bird$ && !has('nowings') || has('flippers')) tag(200 - brx * .92, by + bry * .55, 62); else tag(200 - fx - 28, fy - 12, 62);
  }
  function ballSit(pose) {
    const k = pose % 5, legs = ['jelly', 'octo', 'crab', 'spider', 'horseshoe', 'star', 'halluci', 'seahorse', 'ray', 'shrimp', 'ammonite', 'turtle', 'many', 'anemone', 'clam'].includes(rig), big = rig === 'fish' ? 104 : legs ? 100 : 108;
    B = { x: 200, y: 300, rx: big, ry: big * .88 };
    if (rig === 'fish') {
      if (k === 1) { fishTail(200, 168, 1.35, 0); } else if (k === 2) { back('A long tail body', 'It curves down from the head.', [tube([[200, 270], [214, 352], [262, 384]], 58, 20)], main); fishTail(262, 384, 1.1, 100); } else if (k === 3) fishTail(108, 318, 1.15, -64); else fishTail(292, 318, 1.15, k ? 100 : 62);
      head(200, 250, big, big * (k === 4 ? .98 : .86)); if (cloth) fabric(FAB[V(12, 5, 1)], 100, 160, 300, 216, (a, b) => ((a - 200) / (H.rx * .9)) ** 2 + ((b - 250) / (H.ry * .9)) ** 2 < 1 && b < 250 - H.ry * .42 && !(val('hat') || has('goggles2')), 19);
      if (k === 0 || k === 4) { step('Two little tail feet', 'It sits up on soft paddles.'); both(e => P.shape(blob([[200 + e * 20, 338], [200 + e * 76, 326], [200 + e * 108, 352], [200 + e * 74, 372], [200 + e * 24, 362]], 7), ['fluke', 'shark'].includes(val('tail')) ? main : second)); both(e => [0, 13].forEach(d => P.line([[200 + e * (68 + d), 344 + d * .3], [200 + e * (84 + d), 352]], .8))); }
      if (k === 3) { back('A cushion of waves', 'Three rows of scallops.', [close(bumps(200, 352, 150, 26, 18, .2))], '#a8d8f0'); }
      thing(...[[92, 384, 1], [200, 388, 1.05], [104, 372, 1.05], [308, 366, 1], [200, 392, .95]][k], [-8, 0, -10, 8, 0][k]);
    } else {
      head(200, 250, big, big * .88); const f = FAB[V(12, 5, 2)]; if (!['octo', 'vase', 'jelly', 'trilobite', 'barnacle', 'coil'].includes(rig)) fabric(f, 90, 140, 310, 360, (a, b) => { const u = (a - H.x) / H.rx, v = (b - H.y) / H.ry; return u * u + v * v < .84 && (v < -.5 || Math.abs(u) > .74) && !(rig === 'crab' && v < -.45); }, 18);
      if (!legs) { step('Two stubby feet', 'Round, with the soles facing you.'); both(e => { P.shape(oval(200 + e * (k % 2 ? 72 : 48), 344, 30, 24, e * 10), main); P.shape(oval(200 + e * (k % 2 ? 72 : 48), 347, 15, 11), pad, .8); }); }
      if (k === 1) { step('A tiny party hat', 'A cone with a pom-pom.'); P.shape(close([[178, 250 - H.ry * .9], [222, 250 - H.ry * .9], [206, 250 - H.ry * .9 - 52]]), accent); P.shape(close(bumps(206, 250 - H.ry * .9 - 54, 9, 9, 7, .25)), WHITE); P.line([[186, 250 - H.ry * .9 - 16], [216, 250 - H.ry * .9 - 20]], 1); }
      if (k === 2) { back('A round floor cushion', 'A wide oval with a button and piping.', [oval(200, 366, 146, 34)], accent); P.under({ z: -59 }, curve([[56, 368], [200, 402], [344, 368]]), null, 1); }
      if (k === 3) { step('A bow tie', 'Two loops and a knot.'); bow(200, 250 + H.ry * .98, 1.05, accent); }
      thing(...[[78, 372, 1.05], [318, 366, 1.1], [200, 376, 1.02], [84, 150, 1], [316, 146, 1]][k], [-8, 8, 0, -14, 14][k]);
    }
    tag(...(k === 3 && rig === 'fish' ? [H.x + H.rx * .96, 280, -50] : [H.x - H.rx * .92, 250 + H.ry * .34, 50]));
  }
  function snakeSit(pose) {
    const k = pose % 5, p = val('pat'), skin = (L) => { step(p ? 'The pattern' : 'Stitched rings', 'Spaced along the body.'); L.forEach(([x, y, a = 0]) => { if (p === 'diamond') P.shape(M(close([[0, -16], [13, 0], [0, 16], [-13, 0]]), x, y, 1, a), second, .8); else if (p) P.shape(oval(x, y, 13, 9, a), second, .8); else P.line(M(curve([[0, -21], [6, 0], [0, 21]]), x, y, 1, a), 1); }); }; bi = { z: 0 };
    let hx = 200, hy = 210, end;
    if (k === 0) { step('Coils to sit on', 'Fat rings, one on the other.'); [[376, 120], [338, 100], [302, 78]].forEach(([y, q]) => P.shape(squircle(200, y, q, 26, 2.6), main)); skin([[120, 376], [180, 376], [250, 376], [140, 338], [205, 338], [262, 338], [160, 302], [238, 302]]); end = [318, 330]; }
    if (k === 1) { add('A tall wavy body', 'One long S from top to bottom.', tube([[200, 230], [262, 300], [142, 350], [230, 400], [326, 388], [336, 340]], 32, 6), main); skin([[248, 298, 50], [200, 326, 0], [150, 352, 40], [196, 390, 0], [268, 398, 0]]); end = [336, 330]; }
    if (k === 2) { add('A heart made of body', 'Curve down one side and up the other.', tube([[200, 380], [110, 320], [96, 236], [150, 200], [200, 250]], 25, 27), main); P.shape(tube([[200, 250], [250, 200], [304, 236], [290, 320], [200, 384], [176, 412]], 25, 8), main); skin([[104, 250, 90], [122, 326, 45], [296, 250, 90], [278, 326, -45], [226, 368, -30]]); hx = 200; hy = 196; }
    if (k === 3) { add('A big loop', 'Like a pretzel, with the tail through the middle.', tube([[130, 270], [90, 340], [170, 396], [290, 390], [324, 320], [262, 286], [204, 330], [244, 416]], 29, 8), main); skin([[104, 330, 90], [160, 386, 20], [232, 394, 0], [302, 370, -40], [308, 308, 60]]); hx = 138; hy = 212; }
    if (k === 4) { add('A stretched out body', 'Three gentle hills along the floor.', tube([[116, 330], [168, 384], [226, 336], [284, 388], [352, 350], [376, 310]], 31, 5), main); skin([[150, 366, 40], [196, 362, -40], [254, 358, 45], [312, 378, -20]]); hx = 120; hy = 252; }
    if (end && has('maraca')) { step('A rattle on the tail', 'An oval with stripes.'); P.shape(oval(end[0], end[1] - 14, 17, 23), '#f2b01e'); [-8, 4].forEach(d => P.line([[end[0] - 14, end[1] - 14 + d], [end[0] + 14, end[1] - 14 + d]], 1.6)); }
    B = { x: hx, y: 340, rx: 110, ry: 60 }; if (k !== 2) { add('The neck', 'A short fat tube.', tube([[hx + (k > 2 ? 0 : 4), hy + 100], [hx, hy + 40]], 31, 29), main); P.shape(tube([[hx + (k > 2 ? 0 : 4), hy + 100], [hx, hy + 40]], 16, 15), second, .8); }
    head(hx, hy, 80, 68); brow$(); if (!has('tongue')) { step('A felt tongue', 'A thin ribbon that splits.'); const Y = hy + H.ry * .64; P.line([[hx, Y], [hx, Y + 16]], 2.4); P.line([[hx - 7, Y + 25], [hx, Y + 16], [hx + 7, Y + 25]], 2); }
    thing(...[[66, 330, 1.05], [92, 380, 1.1], [200, 312, .92], [300, 226, 1.1], [276, 268, 1.12]][k], [-8, -10, 0, 10, 6][k]); tag(...[[318, 372, -60], [172, 396, 20], [298, 290, -50], [330, 350, -60], [330, 384, -10]][k]);
  }

  /* ---------- 2. the bag charm, in six constructions ---------- */
  function keychain() {
    const kind = V(6, 1, 1), R = 78, HY = 236; B = { x: 200, y: 330, rx: 46, ry: 42 }; bi = { z: -5 }; let low = 0;
    const mini = (hugging, swing) => { if (BALL) return; if (rig === 'snake') { bi = add('A wiggly body', 'It hangs down in an S.', tube([[200, 260], [226, 318], [172, 352], [218, 396], [250, 380]], 24, 6), main); return; } bi = add('A tiny body', 'Much smaller than the head.', blob([[200, 292], [232, 306], [246, 340], [230, 368], [200, 374], [170, 368], [154, 340], [168, 306]], 7), has('blockbody') ? second : main); if (val('tail') || has('fan')) { const B0 = B; B = { ...B, rx: 52, y: 326 }; tails(); B = B0; } if (rig === 'bug') bugWings(.72); if (has('wings')) wings();
      behind(bi, 'Dangly feet', swing ? 'One kicks out to the side.' : 'Two little beans that swing.', both(e => oval(200 + e * (swing && e > 0 ? 40 : 21), swing && e > 0 ? 366 : 382, 17, 21, swing && e > 0 ? -60 : e * -8)), footCol()); if (!hugging) { behind(bi, bird$ ? 'Stubby wings' : 'Stubby arms', 'They change with the pose.', both(e => oval(200 + e * 54, swing && e < 0 ? 306 : 326, 24, 14, swing && e < 0 ? 40 : e * 28)), armCol()); if (rig === 'bug' && has('stripes')) { step('Stripes', 'Two bands.'); [336, 356].forEach(y => P.shape(rect(158, y, 242, y + 9), second, .7)); } else fabric(cloth, 160, 306, 240, 366, (a, b) => ((a - 200) / 40) ** 2 + ((b - 336) / 34) ** 2 < .95, 15); } };
    if (kind === 0) { mini(false); head(200, HY, R, R * .88); brow$(); if (rig === 'fish') fishTail(262, 292, .85, 78); }
    if (kind === 1) { mini(true); head(200, HY, R, R * .88); brow$(); thing(200, BALL ? 350 : 340, 1.02); if (!BALL && rig !== 'snake') { step(bird$ ? 'Wings holding on' : 'Paws holding on', 'One on each side.'); both(e => P.shape(oval(200 + e * 40, 338, 13, 17, e * -20), armCol())); } if (rig === 'fish') fishTail(262, 292, .85, 60); low = 1; }
    if (kind === 2) { /* a flat felt badge */ const n = V(4, 1, 2); step('A felt badge', ['A circle with blanket stitch.', 'A flower shape.', 'A shield shape.', 'A soft square.'][n]); const Q = [oval(200, 252, 128, 128), close(bumps(200, 252, 122, 122, 10, .1)), blob([[200, 120], [300, 146], [322, 236], [272, 340], [200, 394], [128, 340], [78, 236], [100, 146]], 8), squircle(200, 252, 124, 122, 3.6)][n]; P.shape(Q, '#fff2d6', 1.1); bi = P.last(); step('Blanket stitch', 'Short lines all round the edge.'); const c = [200, 252]; Q.filter((_, i) => i % Math.max(1, Math.round(Q.length / 40)) === 0).forEach(q => P.line([[lerp(q[0], c[0], .02), lerp(q[1], c[1], .02)], [lerp(q[0], c[0], .1), lerp(q[1], c[1], .1)]], .9)); head(200, 244, BALL ? 58 : 66, BALL ? 51 : 58); step('Tassels', 'A knot and four strings, on each side.'); both(e => { const x = 200 + e * 46; P.line([[x, 372], [x, 392]], 1.4); P.shape(oval(x, 398, 8, 7), accent); [-6, -2, 2, 6].forEach(d => P.line([[x + d * .7, 404], [x + d * 1.7, 432]], 1)); }); }
    if (kind === 3) { /* riding in a pouch */ const n = V(3, 1, 1); head(200, 226, R * .95, R * .84); brow$(); add(['A little pocket', 'A round pouch', 'A tiny backpack'][n], 'The animal sits inside. Draw the front edge first.', [squircle(200, 340, 82, 62, 4), blob([[126, 292], [200, 304], [274, 292], [290, 352], [252, 402], [148, 402], [110, 352]], 7), squircle(200, 344, 90, 58, 3)][n], accent); fabric(FAB[V(12, 7, 1)], 124, 312, 276, 396, (a, b) => ((a - 200) / 80) ** 2 + ((b - 348) / 52) ** 2 < .9 && !(n && Math.abs(a - 200) < 30 && b > 322 && b < 372), 19); if (n) { step('A buckle', 'A strap and a square.'); P.shape(rect(190, 312, 210, 360), WHITE); P.shape(squircle(200, 352, 18, 14, 5), GOLD); } step(bird$ ? 'Wing tips over the edge' : 'Hands over the edge', 'Peeking out.'); if (!BALL && rig !== 'snake' && !has('nowings')) both(e => P.shape(oval(200 + e * 52, 296, 16, 19), armCol())); }
    if (kind === 4) { /* bell drop */ head(200, HY, R * 1.12, R); brow$(); if (rig === 'fish') fishTail(276, 292, .95, 78); step('Three ribbons', 'They hang down with a bead on each.'); [-34, 0, 34].forEach((d, i) => { const y0 = HY + R * .86, l = [70, 96, 70][i]; P.under({ z: -7 }, tube([[200 + d, y0], [200 + d + (i - 1) * 5, y0 + l]], 4.5), accent); if (i !== 1) { P.shape(oval(200 + d + (i - 1) * 5, y0 + l + 9, 11), GOLD); P.line([[200 + d + (i - 1) * 5 - 7, y0 + l + 11], [200 + d + (i - 1) * 5 + 7, y0 + l + 11]], 1.2); } }); thing(200, HY + R * .86 + 108, .82); low = 1; }
    if (kind === 5) { mini(false, true); head(200, HY, R, R * .88); brow$(); if (rig === 'fish') fishTail(138, 292, .85, -78); step('A little cape', 'It flies out behind.'); if (!BALL && rig !== 'snake') P.under({ z: -9 }, blob([[176, 296], [224, 296], [290, 356], [262, 380], [232, 366], [204, 388], [178, 366], [150, 378], [150, 330]], 6), accent); else bow(200, HY + R * .95, .9, accent); }
    /* hardware */
    const tops = P._items.flatMap(o => o.dot ? [] : o.pts), near = tops.filter(p => Math.abs(p[0] - 200) < 15).map(p => p[1]), top0 = Math.min(...near), hw = V(5, 1, 1), side = Math.min(999, ...tops.filter(p => p[0] > 238 && p[0] < 300).map(p => p[1])), top = low || kind === 2 ? top0 : Math.max(top0 - 60, Math.min(top0, side - 26));
    step('A fabric loop', 'It sticks up from the top seam.'); P.under({ z: (kind === 2 ? bi.z : hi.z) - 2 }, tube([[200, top0 + 26], [200, top - 20]], 9), accent); P.shape(oval(200, top - 13, 5), '#fffefb', .7);
    if (hw === 0) { step('The swivel clasp', 'A round joint and a hook.'); P.shape(oval(200, top - 26, 10, 9), '#c3cad6'); P.shape(blob([[190, top - 34], [178, top - 62], [190, top - 88], [212, top - 86], [222, top - 62], [210, top - 34]], 7), '#dfe4ec'); P.shape(blob([[196, top - 42], [189, top - 62], [196, top - 77], [207, top - 76], [212, top - 62], [205, top - 42]], 7), '#fffefb', .8); step('A big key ring', 'Two circles, one just inside the other.'); P.under({ z: -40 }, oval(200, top - 116, 38), '#ffd34d'); P.under({ z: -39 }, oval(200, top - 116, 29), '#fffefb'); }
    if (hw === 1) { step('A heart clip', 'A heart inside a heart.'); P.shape(M(HEART, 200, top - 68, 4.6), PINK); P.shape(M(HEART, 200, top - 68, 3.2), '#fffefb'); P.shape(oval(200, top - 24, 8), '#c3cad6'); P.line([[232, top - 92], [222, top - 74]], 1.4); }
    if (hw === 2) { step('A ball chain', 'Little beads in a big loop.'); range(22).forEach(i => { const a = i / 22 * 360; P.shape(oval(...polar(200, top - 74, a, 50), 6), '#dfe4ec'); }); P.shape(rect(192, top - 34, 208, top - 16), '#c3cad6'); }
    if (hw === 3) { step('A wrist strap', 'A long folded ribbon with stitching.'); P.shape(tube([[200, top - 24], [172, top - 84], [200, top - 142], [228, top - 84], [200, top - 24]], 7), accent); P.shape(squircle(200, top - 30, 15, 12, 5), GOLD); [[-19, -84], [19, -84], [-12, -112], [12, -112], [-12, -56], [12, -56]].forEach(([a, b]) => P.line([[200 + a - 4, top + b], [200 + a + 4, top + b]], 1)); }
    if (hw === 4) { step('A carabiner', 'A tall D shape with a gate.'); P.shape(blob([[182, top - 24], [172, top - 70], [186, top - 120], [222, top - 122], [234, top - 90], [216, top - 28]], 8), '#8fd0e8'); P.shape(blob([[190, top - 36], [184, top - 70], [194, top - 108], [215, top - 109], [222, top - 88], [207, top - 38]], 8), '#fffefb'); P.line([[212, top - 34], [231, top - 78]], 3); P.shape(oval(200, top - 26, 9, 8), '#c3cad6'); }
    if (!low) { step('A cord for the charm', 'It hangs beside the toy.'); const X = kind === 2 ? 200 : 292, Y = kind === 2 ? 438 : Math.min(top - 14, 200); if (kind !== 2) { P.line(curve([[208, top - 26], [250, top - 40], [X, Y - 34]]), 1.6); P.shape(oval(X, Y - 34, 5), WHITE); thing(X, Y + 2, .88); } else { P.line([[200, 380], [200, 400]], 1.4); thing(200, 434, .84); } }
  }

  /* ---------- 3. the animal pillow: eight shapes ---------- */
  function pillow() {
    const k = V(8, 1, 3), x = 200, y = 250, [rx, ry, n] = [[138, 114, 3], [118, 116, 2], [128, 82, 3.4], [104, 128, 2.7], [100, 84, 2.2], [92, 80, 2.2], [92, 80, 2.2], [146, 92, 2.3]][k]; B = { x, y: y + 34, rx: rx * .82, ry: ry * .7 }; bi = { z: -5 };
    const plate = [null, null, null, null, close(bumps(x, y + 4, 142, 112, 9, .13)), M(HEART, x, y + 8, 12.6), star(x, y + 10, 182, 5, .62), null][k];
    if (rig === 'fish') fishTail(x + rx * .82, y + ry * .5, 1.2, 66); else if (!BALL && rig !== 'snake' && !plate) { tails(); if (rig === 'long') longTail(); if (has('wings')) wings(); if (rig === 'bug') bugWings(1.2); }
    if (rig === 'snake' && !plate) back('A curly tail', 'It pokes out from under one side.', [tube([[x + rx * .7, y + ry * .8], [366, y + ry * .85], [374, y + ry * .4], [346, y + ry * .36]], 18, 6)], main);
    if (plate) { back(['A cloud cushion', 'A heart cushion', 'A star cushion'][k - 4], 'The big shape first. The animal is sewn on the front.', [k === 6 ? close(spline(plate.flatMap((q, i) => i && i < 10 ? [q] : [q]), 1)) : plate], ['#e4f1fd', '#ffd9e2', '#fff0b8'][k - 4], { z: -50 }); const c = [x, y + 6]; step('A stitched edge', 'Short dashes just inside the shape.'); const sm = plate.filter((_, i) => i % Math.max(1, Math.round(plate.length / 60)) === 0).map(q => [lerp(q[0], c[0], .08), lerp(q[1], c[1], .08)]); if (k === 6) for (let i = 0; i < 10; i++) range(4).forEach(j => { const A = [lerp(plate[i][0], c[0], .09), lerp(plate[i][1], c[1], .09)], Z = [lerp(plate[i + 1][0], c[0], .09), lerp(plate[i + 1][1], c[1], .09)]; P.under({ z: -48 }, [[lerp(A[0], Z[0], j / 4 + .05), lerp(A[1], Z[1], j / 4 + .05)], [lerp(A[0], Z[0], j / 4 + .17), lerp(A[1], Z[1], j / 4 + .17)]], null, .9); }); else for (let i = 0; i + 1 < sm.length; i += 2) P.under({ z: -48 }, [sm[i], sm[i + 1]], null, .9); }
    if (k === 2) { back('Two tied ends', 'Like a wrapped sweet.', both(e => blob([[x + e * 112, y - 26], [x + e * 134, y - 20], [x + e * 176, y - 58], [x + e * 186, y], [x + e * 176, y + 58], [x + e * 134, y + 20], [x + e * 112, y + 26]], 6)), second); step('Ribbons round the ends', 'A band and some folds.'); both(e => { P.shape(squircle(x + e * 132, y, 7, 26, 4), accent); [-24, 0, 24].forEach(d => P.line([[x + e * 142, y + d * .4], [x + e * 170, y + d * 1.3]], .9)); }); }
    if (!plate) { step('Contrast piping', 'A cord sewn right round the edge.'); P.under({ z: -4 }, k === 1 ? close(bumps(x, y, rx + 12, ry + 12, 22, .06)) : squircle(x, y, rx + 6, ry + 6, n), accent); }
    if (!BALL && rig !== 'snake' && k !== 2) { step(bird$ ? 'Little feet' : 'Little paws', 'Tucked under the bottom edge.'); both(e => { const X = x + e * rx * .48, Y = y + ry + 6; if (bird$) return P.under({ z: -6 }, M(blob([[-10, -20], [10, -20], [28, 12], [12, 8], [0, 18], [-12, 8], [-28, 12]], 5), X, Y + 6, plate ? .8 : 1.1), ORANGE); P.under({ z: -6 }, oval(X, Y, plate ? 23 : 31, plate ? 18 : 24), footCol()); [-9, 0, 9].forEach(d => P.under({ z: -5.5 }, [[X + d, Y + (plate ? 7 : 12)], [X + d, Y + (plate ? 14 : 21)]], null, 1)); }); }
    N$ = n; toyHead(x, y, rx, ry, 'pillow', { marks: true });
    const ac = V(5, 1, 2), clear = ['crooked', 'zebra', 'spots', 'cow', 'patches', 'patchwork'].includes(val('pat')) || has('fringe');
    if (!clear && ac !== 1) fabric(FAB[V(12, 5, 3)], x - rx, y - ry, x + rx, y + ry, (a, b) => { const u = Math.abs(a - x) / rx, v = (b - y) / ry; return u ** n + Math.abs(v) ** n < .8 && (v < -.52 || u > .74 && v < .3) && !(rig === 'crab' && v < 0); }, plate ? 15 : 20);
    if (ac === 1 && !has('horn') && !has('hat') && !has('stack') && !has('crest') && rig !== 'bug' && !has('raincoat')) { const T = y - ry; add('A floppy nightcap', 'A band, then a long point that falls to one side.', blob([[x - rx * .56, T + ry * .2], [x - rx * .3, T - 26], [x + rx * .2, T - 52], [x + rx * .8, T - 30], [x + rx * 1.06, T + 22], [x + rx * .84, T + 14], [x + rx * .56, T + ry * .2]], 7), accent); P.shape(squircle(x, T + ry * .18, rx * .64, 13, 5), WHITE); P.shape(close(bumps(x + rx * 1.04, T + 30, 13, 13, 8, .22)), WHITE); }
    if (ac === 2) { const Y = y + ry * .56; add('A cosy blanket', 'A wavy top edge, folded over.', close([...curve([[x - rx * 1.06, Y + 6], [x - rx * .5, Y - 5], [x, Y + 5], [x + rx * .5, Y - 5], [x + rx * 1.06, Y + 6]]), [x + rx * 1.1, y + ry + 22], [x - rx * 1.1, y + ry + 22]]), accent); P.shape(close([...curve([[x - rx * 1.06, Y + 6], [x - rx * .5, Y - 5], [x, Y + 5], [x + rx * .5, Y - 5], [x + rx * 1.06, Y + 6]]), ...curve([[x + rx * 1.07, Y + 24], [x + rx * .5, Y + 13], [x, Y + 23], [x - rx * .5, Y + 13], [x - rx * 1.07, Y + 24]])]), WHITE); fabric(FAB[V(12, 7, 2)], x - rx, Y + 34, x + rx, y + ry + 14, (a, b) => Math.abs(a - x) < rx * .98 && b < y + ry + 18 && b > Y + 26, 20); }
    if (ac === 3 && !plate) { step('A row of buttons', 'Three down one side, with cross stitches.'); [-.3, .08, .46].forEach(d => { P.shape(oval(x - rx * .84, y + ry * d, 8), GOLD); P.line([[x - rx * .84 - 3, y + ry * d - 3], [x - rx * .84 + 3, y + ry * d + 3]], 1); P.line([[x - rx * .84 + 3, y + ry * d - 3], [x - rx * .84 - 3, y + ry * d + 3]], 1); }); }
    if (ac !== 2 && !plate) { step('Pillow stitching', 'Short dashes just inside the edge.'); dashes(squircle(x, y, rx - 10, ry - 10, n).slice(20, 53).filter((_, i) => i % 3 === 0), 9, .8); }
    step('Sleepy Zs', 'They float up, getting bigger.'); const zt = Math.min(140, ...P._items.flatMap(o => o.dot ? [] : o.pts).filter(q => q[0] > 318 && q[0] < 405).map(q => q[1])) - 12; [[344, zt, 7], [360, zt - 28, 10], [382, zt - 64, 14]].slice(0, 2 + no % 2).forEach(([a, b, s]) => P.line([[a - s, b - s], [a + s, b - s], [a - s, b + s], [a + s, b + s]], 2.2));
    const low = Math.max(...P._items.flatMap(o => o.dot ? [] : o.pts).map(q => q[1])), pp = V(3, 1, 1); thing([x - 128, x + 118, x][pp], [low - 22, low - 22, low + 26][pp], 1.12, [-14, 12, 0][pp]);
    tag(x - rx * .985, y + ry * .1, 78);
  }

  /* ---------- 4. the sock puppet: four cuts, ten knits ---------- */
  function sock() {
    const cutK = V(5, 1, 1), x = 200, y = 160, [rx, ry, w0, w1, bot] = [[86, 78, 66, 62, 430], [94, 74, 84, 98, 392], [80, 88, 54, 54, 470], [84, 78, 58, 82, 440], [98, 82, 72, 58, 410]][cutK]; B = { x, y: 320, rx: w0, ry: 80 }; bi = { z: -5 };
    if (rig === 'bug') { B = { x, y: 300, rx: w0 - 4, ry: 60 }; bugWings(1); B = { x, y: 320, rx: w0, ry: 80 }; } if (has('wings')) wings();
    const pose = V(4, 1, 1), noArm = has('nowings') || BALL || rig === 'snake', mid = (298 + bot) / 2;
    if (!noArm && pose !== 1) { step(bird$ ? 'Floppy felt wings' : 'Floppy felt arms', pose === 2 ? 'Both are waving.' : 'Cut from flat felt.'); const z = P._items.length; both(e => arm(pose === 2 ? [[x + e * (w0 - 14), 288], [x + e * (w0 + 38), 270], [x + e * (w0 + 56), 214]] : pose === 3 && e > 0 ? [[x + w0 - 14, 288], [x + w0 + 34, 286], [x + w0 + 56, 246]] : [[x + e * (w0 - 14), 284], [x + e * (w0 + 32), 296], [x + e * (w0 + 48), 340]], 14)); P._items.slice(z).forEach(o => { o.z = -8 + (o.z - z) * .001; }); }
    const S = [[x + rx * .85, y + ry * .53], [x + w0 * .94, y + ry * 1.05], [x + w0, 290], [x + w1, bot]], out = [...ell(x, y, rx, ry, 0, -122, 244), ...curve(S).slice(1), ...curve(S.map(([a, b]) => [2 * x - a, b])).reverse()];
    toyHead(x, y, rx, ry, 'sock', { out }); brow$();
    const hw = Y => lerp(w0, w1, Math.max(0, Math.min(1, (Y - 290) / (bot - 290)))), band = (Y, h, f) => P.shape(close([...curve([[x - hw(Y) + 1, Y], [x, Y + 9], [x + hw(Y) - 1, Y]]), ...curve([[x + hw(Y + h) - 1, Y + h], [x, Y + h + 9], [x - hw(Y + h) + 1, Y + h]])]), f, .8), alt = Math.abs(lum(second) - lum(headCol)) > .1 ? second : '#fff6e4', y0 = 268, y1 = bot - 24, k = V(10, 1, 3), H$ = y1 - y0;
    step(['Knitted stripes', 'Diamond argyle', 'Big polka dots', 'Zigzag knit', 'Heart knit', 'Snowflake knit', 'Checked knit', 'Ladder stripes', 'Star knit', 'Cable knit'][k], 'Follow the curve of the tube.');
    const rows = (dy, f) => { for (let Y = y0 + dy * .6, r = 0; Y < y1 - dy * .3; Y += dy, r++) f(Y, r); }, cols = (Y, n, off, f) => range(n).forEach(i => { const t = ((i + .5 + off) / n) * 2 - 1; if (Math.abs(t) < .9) f(x + t * hw(Y), Y + (1 - t * t) * 9); });
    if (k === 0) rows(34, (Y, r) => band(Y - 14, 17, r % 2 ? accent : alt)); if (k === 1) { rows(48, (Y, r) => cols(Y, 3, 0, (a, b) => P.shape(close([[a, b - 23], [a + hw(Y) * .32, b], [a, b + 23], [a - hw(Y) * .32, b]]), r % 2 ? accent : alt, .8))); P.line(curve([[x - hw(y0), y0 + 6], [x + 10, (y0 + y1) / 2], [x + hw(y1), y1]]), .8); P.line(curve([[x + hw(y0), y0 + 6], [x - 10, (y0 + y1) / 2], [x - hw(y1), y1]]), .8); }
    if (k === 2) rows(30, (Y, r) => cols(Y, 4, r % 2 ? .5 : 0, (a, b) => P.shape(oval(a, b, 10), r % 2 ? accent : alt, .8))); if (k === 3) rows(24, (Y, r) => { const L = range(17).map(i => [x - hw(Y) + 2 + i * (hw(Y) * 2 - 4) / 16, Y + (i % 2 ? 9 : -5) + (1 - ((i - 8) / 8) ** 2) * 9]); P.line(L, r % 2 ? 2.6 : 1.1); });
    if (k === 4) rows(34, (Y, r) => { cols(Y, 4, r % 2 ? .5 : 0, (a, b) => P.shape(M(HEART, a, b, 1), r % 2 ? accent : PINK, .8)); P.line(curve([[x - hw(Y + 17), Y + 16], [x, Y + 25], [x + hw(Y + 17), Y + 16]]), .8); }); if (k === 5) rows(38, (Y, r) => cols(Y, 3, r % 2 ? .5 : 0, (a, b) => { [0, 60, 120].forEach(d => { const p = polar(a, b, d, 13), q = polar(a, b, d + 180, 13); P.line([p, q], 1.2); }); range(6).forEach(j => P.line([polar(a, b, j * 60 - 14, 10), polar(a, b, j * 60, 7), polar(a, b, j * 60 + 14, 10)], .8)); }));
    if (k === 6) { rows(22, Y => P.line(curve([[x - hw(Y) + 1, Y], [x, Y + 9], [x + hw(Y) - 1, Y]]), 1)); [-.7, -.35, 0, .35, .7].forEach(t => P.line([[x + t * w0, y0 + (1 - t * t) * 9], [x + t * hw(y1), y1 + (1 - t * t) * 9]], 1)); } if (k === 7) { [-.74, -.3, .3, .74].forEach((t, i) => P.shape(close([[x + (t - .1) * w0, y0], [x + (t + .1) * w0, y0], [x + (t + .1) * hw(y1), y1 + 6], [x + (t - .1) * hw(y1), y1 + 6]]), i % 2 ? accent : alt, .8)); rows(18, Y => [-.74, .74].forEach(t => P.line([[x + (t - .1) * hw(Y), Y], [x + (t + .1) * hw(Y), Y]], .8))); }
    if (k === 8) rows(36, (Y, r) => { if (r % 2) band(Y - 10, 13, accent); else cols(Y, 4, 0, (a, b) => P.shape(star(a, b, 12), GOLD, .8)); }); if (k === 9) [-.55, 0, .55].forEach(t => { const f = s => range(30).map(i => { const Y = y0 + i / 29 * H$; return [x + t * hw(Y) + s * Math.sin(i * .62) * 9, Y + 4]; }); P.line(f(1), 1.2); P.line(f(-1), 1.2); });
    if (pose === 1 || noArm && no % 3) { thing(x, mid - 4, 1.18); if (!noArm) { step(bird$ ? 'Wings hugging it' : 'Arms hugging it', 'They come round from the sides.'); both(e => arm([[x + e * (w0 - 6), mid - 34], [x + e * (w0 + 8), mid], [x + e * 34, mid + 10]], 13)); } }
    else if (pose === 2) thing(x + (noArm ? 118 : 0), noArm ? 330 : mid, noArm ? 1.05 : 1.1); else if (pose === 3) thing(x + w0 + 66, 206, 1, 10); else thing(x - w0 - 60, 370, 1.02, -6);
    const c = V(4, 1, 2); if (c === 0) { step('The ribbed cuff', 'A folded band with upright lines.'); P.shape(squircle(x, bot + 4, w1 + 12, 24, 5), '#fff6e4', 1.1); const n = Math.round(w1 / 5.5); range(n).forEach(i => P.line([[x - w1 + 2 + i * (w1 * 2 - 4) / (n - 1), bot - 15], [x - w1 + 2 + i * (w1 * 2 - 4) / (n - 1), bot + 23]], .8)); }
    if (c === 1) { step('A lacy cuff', 'Scallops with a dot in each.'); const n = 6; P.shape(close([[x - w1 - 6, bot - 12], [x + w1 + 6, bot - 12], ...range(n).flatMap(i => { const a = x + w1 + 6 - (i + .5) * (w1 * 2 + 12) / n, r = (w1 + 6) / n; return ell(a, bot + 6, r, 18, 0, 90, 180); })]), WHITE, 1); range(n).forEach(i => P.shape(oval(x + w1 + 6 - (i + .5) * (w1 * 2 + 12) / n, bot + 8, 4), PINK, .7)); }
    if (c === 2) { step('A cuff with pom-poms', 'A band, a drawstring and two fluffy balls.'); P.shape(squircle(x, bot, w1 + 8, 15, 5), accent); [[-16, 40], [18, 52]].forEach(([a, b]) => { P.line(curve([[x, bot], [x + a * .4, bot + b * .5], [x + a, bot + b]]), 1.4); P.shape(close(bumps(x + a, bot + b + 8, 13, 13, 9, .2)), WHITE); }); }
    if (c === 3) { step('A fringed cuff', 'A band with strings along the bottom.'); P.shape(squircle(x, bot - 2, w1 + 8, 14, 5), alt); const n = Math.round(w1 / 5); range(n).forEach(i => { const a = x - w1 + i * w1 * 2 / (n - 1); P.line([[a, bot + 12], [a + (i % 2 ? 2 : -2), bot + 34]], 1.1); }); }
  }

  /* ---------- 5. the surprise present: nine ways to wrap it ---------- */
  function gift() {
    const kind = V(9, 1, 2), pose = V(4, 1, 1), x = 200, y = (BALL ? 200 : 188) + (pose === 2 ? 22 : 0), R = 80, rim = 292, C = cyc([['#e8483f', '#ffd34d'], ['#5aa9e6', '#fff6e4'], ['#7cc47f', '#f4808c'], ['#a884dc', '#ffd34d'], ['#f7a8c0', '#3a9fe8'], ['#ffc93c', '#e8483f']]);
    B = { x, y: 296, rx: 54, ry: 62 }; bi = { z: -5 }; const jack = kind === 4;
    if (jack) { back('A big spring', 'Zigzag loops from the box up to the head.', range(5).map(i => oval(x, 262 + i * 14, 34, 11)), '#d5dae3', { z: -6 }); } else if (!BALL) { bi = add('The top of the body', 'It rises up out of the present.', blob([[x, 236], [x + 48, 250], [x + 62, 300], [x + 50, 350], [x - 50, 350], [x - 62, 300], [x - 48, 250]], 7), has('blockbody') ? second : main); if (has('wings')) wings(); if (rig === 'bug') bugWings(1); if (has('fan')) tails(); }
    if (rig === 'fish') fishTail(x + (pose % 2 ? -74 : 74), 262, .95, pose % 2 ? -48 : 48);
    if (kind === 5) { step('A tall basket handle', 'An arch behind everything.'); P.under({ z: -70 }, tube([[92, 320], [70, 170], [200, 74], [330, 170], [308, 320]], 7), '#b98457'); }
    if (kind === 2) { step('Rope handles', 'Two loops behind.'); P.under({ z: -70 }, tube([[120, 300], [112, 226], [150, 212], [170, 300]], 3.5), C[1]); P.under({ z: -70 }, tube([[230, 300], [250, 212], [288, 226], [280, 300]], 3.5), C[1]); }
    if (jack) { back('The open lid', 'It stands up behind.', [close([[96, 300], [304, 300], [322, 214], [78, 214]])], C[1], { z: -65 }); }
    head(x, y, R, R * .87); brow$(); const holding = pose === 1 && !BALL && rig !== 'snake' && !has('nowings') && !jack;
    const fab = ok => fabric(FAB[V(12, 7, 4)], 80, 312, 320, 452, ok, 24), ribbon = (a, b, w = 17) => add('Ribbon', 'One wide strip down the middle.', close([[200 - w, a], [200 + w, a], [200 + w, b], [200 - w, b]]), C[1]), knot = (Y, s = 1.4) => { step('The bow', 'Two fat loops, two tails and a knot.'); both(e => P.shape(close([[200 + e * 4, Y + 6], [200 + e * 38, Y + 58], [200 + e * 44, Y + 42], [200 + e * 58, Y + 40], [200 + e * 18, Y - 2]]), C[1])); bow(200, Y, s, C[1]); }, tissue = () => { step('Tissue paper', 'Pointed folds poking up along the rim.'); P.shape(close([[88, 320], [84, 276], [106, 290], [118, 262], [138, 288], [156, 272], [172, 292], [200, 278], [226, 293], [246, 270], [264, 288], [284, 260], [296, 290], [317, 274], [312, 320]]), '#fff6fb', .9); };
    if (kind === 0) { tissue(); add('A square box', 'Straight sides, a little narrower at the bottom.', close([[84, 300], [316, 300], [306, 440], [94, 440]]), C[0], 1.1); fab((a, b) => Math.abs(a - 200) > 27 && Math.abs(a - 200) < 104 && b > 306 && b < 434); ribbon(300, 440); knot(350); step('The lid', 'Knocked off and leaning on the side.'); const L = q => M(q, 346, 392, 1, -66); P.shape(L(close([[-52, -30], [58, -30], [68, -8], [-62, -8]])), C[0]); P.shape(L(rect(-64, -10, 70, 14)), C[0]); P.shape(L(close([[-10, -30], [16, -30], [18, -10], [18, 14], [-12, 14], [-12, -10]])), C[1], .8); }
    if (kind === 1) { add('A round hat box', 'Straight sides and a curved bottom.', close([[86, 298], [314, 298], ...ell(200, 428, 114, 26, 0, 90, 180)]), C[0], 1.1); fab((a, b) => Math.abs(a - 200) < 104 && b > 344 && b < 416); step('Two bands', 'They follow the curve of the box.'); [[296, 316, 22], [414, 440, 13]].forEach(([p, q, h]) => P.shape(close([...ell(200, p, 114, q - p, 0, 270, -180), ...ell(200, p + h, 114, q - p, 0, 90, 180)]), C[1])); step('The round lid', 'Propped up against the side.'); P.shape(oval(346, 396, 30, 62, 12), C[1]); P.shape(oval(338, 397, 28, 60, 12), C[0]); P.shape(oval(338, 397, 9, 11, 12), C[1]); }
    if (kind === 2) { tissue(); add('A paper gift bag', 'Taller than a box, with a cut zigzag edge.', close([[92, 306], ...range(17).map(i => [92 + i * 13.5, 306 - (i % 2) * 11]), [308, 306], [318, 462], [82, 462]]), C[0], 1.1); fab((a, b) => Math.abs(a - 200) < 104 && b > 318 && b < 450 && Math.hypot(a - 200, b - 392) > 52); add('A round sticker', 'A scalloped circle with a heart.', close(bumps(200, 392, 42, 42, 14, .09)), C[1]); P.shape(M(HEART, 200, 392, 2), PINK); step('Folds at the sides', 'One long line down each side.'); both(e => P.line([[200 + e * 88, 318], [200 + e * 94, 462]], .8)); }
    if (kind === 3) { add('A holiday stocking', 'A tall leg, then a big foot to one side.', blob([[122, 300], [278, 300], [276, 380], [300, 404], [356, 414], [368, 446], [330, 472], [210, 474], [138, 446], [128, 380]], 8), C[0], 1.1); fab((a, b) => a > 138 && a < 268 && b > 338 && b < 440); step('Heel and toe patches', 'Rounded pieces with stitches.'); P.shape(blob([[136, 424], [166, 418], [186, 456], [172, 472], [146, 456]], 6), C[1]); P.shape(blob([[326, 410], [356, 414], [368, 446], [340, 470], [318, 470], [310, 440]], 6), C[1]); add('A fluffy top', 'A wide band of scallops.', close(bumps(200, 306, 102, 22, 15, .18)), WHITE); step('A hanging loop', 'At the back corner.'); P.line(ell(296, 280, 11, 16), 2.4); }
    if (jack) { add('A cube with a crank', 'A square front.', squircle(200, 372, 112, 74, 8), C[0], 1.1); step('A corner on each side', 'Little triangles.'); both(e => [-1, 1].forEach(f => P.shape(close([[200 + e * 106, 372 + f * 70], [200 + e * 74, 372 + f * 70], [200 + e * 106, 372 + f * 38]]), C[1]))); add('A round window', 'A circle with a star.', oval(200, 372, 48), WHITE); P.shape(star(200, 374, 38), GOLD); step('The crank', 'A bent rod with a ball.'); P.line([[312, 372], [340, 372], [340, 410]], 4); P.shape(oval(340, 418, 11), RED); step('A neck ruff', 'Scallops where the head meets the spring.'); P.shape(close(bumps(200, y + R * .84, 52, 15, 11, .25)), C[1]); }
    if (kind === 5) { add('A woven basket', 'Wide at the top, narrow at the bottom.', close([[80, 300], [320, 300], [290, 446], [110, 446]]), '#d8a868', 1.1); step('The weave', 'Short blocks, shifted on every row.'); range(5).forEach(r => { const Y = 322 + r * 26, w = 116 - r * 5.6; P.line([[200 - w, Y], [200 + w, Y]], .9); range(7).forEach(i => { const X = 200 - w + (i + (r % 2 ? .5 : 1)) * w * 2 / 7; if (X < 200 + w - 4) P.line([[X, Y], [X, Y + 26 > 446 ? 446 : Y + 26]], .9); }); }); add('A braided rim', 'Slanted ovals in a row.', squircle(200, 302, 128, 14, 5), '#c08a4a'); range(12).forEach(i => P.line([[84 + i * 20, 312], [96 + i * 20, 292]], 1)); knot(318, 1.1); }
    if (kind === 6) { step('Straw', 'Lots of short lines sticking up.'); range(26).forEach(i => P.line([[86 + i * 9.2, 312], [80 + i * 9.6 + (i * 7) % 13, 276 + (i * 5) % 14]], 1.2)); add('A wooden crate', 'Three wide planks.', rect(82, 302, 318, 446), '#d8a868', 1.1); step('Planks and wood grain', 'Two gaps, then a few wavy lines.'); [350, 398].forEach(Y => P.shape(rect(82, Y, 318, Y + 6), '#8a5a36', .7)); [[110, 326], [230, 332], [120, 376], [240, 380], [130, 424], [226, 422]].forEach(([a, b]) => P.line(curve([[a, b], [a + 20, b - 5], [a + 44, b + 3], [a + 62, b - 2]]), .8)); step('Posts and nails', 'One at each end.'); both(e => { P.shape(rect(200 + e * 104 - 14, 296, 200 + e * 104 + 14, 450), '#c08a4a'); [324, 374, 422].forEach(Y => P.shape(oval(200 + e * 104, Y, 3.5), '#8d929c', .7)); }); add('A label', 'A heart on a card.', M(rect(-26, -18, 26, 18), 200, 374, 1, -5), WHITE); P.shape(M(HEART, 200, 374, 1), RED); }
    if (kind === 7) { add('A sack of surprises', 'A lumpy bag, wide at the bottom.', blob([[112, 306], [288, 306], [334, 384], [312, 456], [200, 468], [88, 456], [66, 384]], 8), C[0], 1.1); fab((a, b) => ((a - 200) / 118) ** 2 + ((b - 390) / 62) ** 2 < .9 && Math.abs(a - 252) + Math.abs(b - 404) > 48); add('A gathered top', 'A frill with folds.', close(bumps(200, 300, 106, 20, 13, .2)), C[0]); add('A drawstring', 'A cord with two tassels.', tube([[108, 320], [200, 332], [292, 320]], 5), C[1]); both(e => { P.line(curve([[200, 332], [200 + e * 26, 352], [200 + e * 22, 374]]), 2.4); P.shape(blob([[200 + e * 22, 372], [200 + e * 32, 394], [200 + e * 12, 394]], 5), C[1]); }); add('A patch', 'A square with stitches.', M(rect(-18, -18, 18, 18), 252, 404, 1, 14), GOLD); [0, 90, 180, 270].forEach(a => [-8, 8].forEach(d => P.line(M([[d, -23], [d, -13]], 252, 404, 1, 14 + a), 1.2))); }
    if (kind === 8) { add('Half a big egg', 'A round bottom with a cracked zigzag edge.', close([...range(13).map(i => [84 + i * 19.4, 304 + (i % 2 ? -17 : 5)]), ...ell(200, 340, 117, 116, 0, 73, 214)]), C[0], 1.1); step('Painted bands', 'Curves with dots and waves between.'); [[346, 376], [394, 422]].forEach(([p, q], i) => { const w = i ? 104 : 116; P.line(curve([[200 - w, p], [200, q], [200 + w, p]]), 1.6); range(9).forEach(j => { const t = (j - 4) / 4.6; P.shape(i ? star(200 + t * w, p + (q - p) * (1 - t * t) - 15, 8) : oval(200 + t * w, p + (q - p) * (1 - t * t) + 15, 7), C[1], .7); }); }); add('The top of the shell', 'It fell off and lies beside.', M(close([...range(8).map(i => [-46 + i * 13, (i % 2) * 11]), ...ell(0, 4, 46, 48, 0, 90, -180)]), 340, 436, 1, 24), C[0]); }
    /* paws and the present inside the present */
    if (!BALL && rig !== 'snake' && !has('nowings')) {
      if (jack) { step(bird$ ? 'Wings thrown wide' : 'Arms thrown wide', 'Surprise!'); both(e => arm([[200 + e * 42, y + R * .8], [200 + e * 90, y + R * .72], [200 + e * 124, y + R * .28]], 13)); }
      else if (holding) { step(bird$ ? 'Wings holding it up' : 'Arms holding it up', 'One high, one on the rim.'); arm([[252, 288], [300, 262], [318, 214]], 15); P.shape(oval(x - 80, rim + 4, 23, 25), armCol()); }
      else { step(bird$ ? 'Wing tips over the edge' : 'Paws over the edge', 'It is climbing out to meet you.'); const w = kind === 3 ? 58 : 80; both(e => P.shape(bird$ ? blob([[x + e * (w - 22), rim - 24], [x + e * (w + 12), rim - 22], [x + e * (w + 18), rim + 14], [x + e * (w + 4), rim + 24], [x + e * (w - 6), rim + 16], [x + e * (w - 18), rim + 22]], 6) : oval(x + e * w, rim + 4, 23, 25), armCol())); both(e => [-8, 8].forEach(d => P.line([[x + e * w + d, rim + 12], [x + e * w + d, rim + 23]], 1.1))); }
    }
    if (holding) thing(326, 172, 1.02, 12); else if (pose === 3 || jack) thing(60, 210, 1.05, -14); else if (pose === 2) thing(46, 420, 1.12, -8); else thing(66, 440, 1.12, 6);
    step('Confetti', 'Scatter dots, dashes and stars in the air.'); const K = [GOLD, PINK, '#5aa9e6', '#7cc47f', '#b778d8']; range(9).forEach(i => { const a = 30 + (i * 137 + no * 61) % 340, b = 28 + (i * 83 + no * 37) % 200, s = (i + no) % 4; if (Math.hypot(a - x, b - y) < 122 || P._items.some(o => !o.dot && o.fill && inside(o.pts, a, b))) return; P.under({ z: -80 }, s === 0 ? star(a, b, 9) : s === 1 ? oval(a, b, 6) : s === 2 ? M(rect(-9, -3.5, 9, 3.5), a, b, 1, i * 37) : M(HEART, a, b, .7), K[i % 5], .7); });
  }
  if (TOY) { ({ sit: sitting, keychain, pillow, sock, gift })[TOY](); P.fit(); return; }
}

const PROPER = /^(African|American|Canada|Japanese|Portuguese|Tasmanian|Greenland|Komodo|Irish|Steller|Tully)/;
const KINDS = [['sit', 'classic plush', 'Plush toys: classic plush'], ['keychain', 'bag charm', 'Plush toys: keychains'], ['pillow', 'pillow', 'Plush toys: pillows'], ['sock', 'sock puppet', 'Plush toys: sock puppets'], ['gift', 'gift surprise', 'Plush toys: gift surprises']];
const TOY_OUT = KINDS.flatMap(([key, label, group]) => DATA.map(row => {
  const [animal, nm, story] = row, who = `${nm} the ${PROPER.test(animal) ? animal : animal[0].toLowerCase() + animal.slice(1)}`;
  return { id: `toy-${key}-${animal.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}`, name: `${who}, ${label}`, latin: '', group, tip: story, draw: S => { S.finish = () => { const P = Page(); build(P, row, key); return P.finish(); }; } };
}));
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...TOY_OUT);
})();

;return FLOWERS; });
