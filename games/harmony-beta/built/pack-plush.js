/* made by build.js; change the original file instead */
PACK("plush", () => {
const FLOWERS = [];
/* Plush animals: one drawing for each character in the plush animal list, in the same bouncy cartoon style as
   goofy-sea.js. Uses the tools in sketch.js; same format as flowers.js. Load after sketch.js and before app.js.
   Entries are added to the end of FLOWERS if it exists, and are always available on their own as PLUSH.
   Each row is [animal, name, backstory, body, main colour, second colour, features]. */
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
      return { steps: steps.map(s => ({ say: s.say, hint: s.hint, guide: false, lines: s.it.flatMap(draw) })).filter(s => s.lines.length), fills: solids.map(o => ({ d: 'M' + o.pts.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L') + 'Z', c: o.fill })), grads: [] };
    }
  };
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

function build(P, row) {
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
    both(e => { const X = x + e * dx;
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
    if (has('noface') || has('nomouth')) return;
    const k = val('mouth') || (has('beak') || has('bill') || has('snout') || has('mustache') ? null : 'smile'); if (!k) return;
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
    else if (dark && !has('beak') && !has('face') && !has('snout') && (has('mouth') || has('nose'))) { step('A pale patch for the mouth', 'So the mouth shows up.'); P.shape(oval(x, y + 24 * u, 34 * u, 22 * u), lum(second) > .6 ? second : '#e8d8c8'); }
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
    if (has('teeth')) { const k = val('teeth'); if (k === 'two') { step('Two marshmallow teeth', 'Rounded squares.'); both(e => P.shape(blob([[x + e * 8 * u, my + 4 * u], [x + e * 26 * u, my + 4 * u], [x + e * 25 * u, my + 24 * u], [x + e * 10 * u, my + 24 * u]], 6), TOOTH, .8)); } else { step('Two big front teeth', 'Flat bottoms.'); both(e => P.shape(rect(x + e * 7 * u - 6.5 * u, my + 4 * u, x + e * 7 * u + 6.5 * u, my + (k === 'shovel' ? 40 : 26) * u), k === 'orange' ? '#ff9a2a' : TOOTH, .8)); } }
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
    if (has('mane')) { const c = val('mane'); behind(hi, 'A great big mane', 'Zigzags all the way round the face.', [close(zig(x, y + 4, rx * 1.45, ry * 1.45, 18, c === '#e8741a' ? .45 : .22))], c); }
    if (has('fluff') && rig === 'up') behind(hi, 'Fluff all round', 'Lots of little scallops.', [close(bumps(x, y, rx * 1.12, ry * 1.12, 18, .14))], main);
    if (has('fur')) behind(hi, 'A furry hood', 'Scallops right round the head.', [close(bumps(x, y, rx * 1.2, ry * 1.2, 16, .12))], second === '#f4a6a0' ? main : second);
    if (ear === 'round') earPair('Round ears', 'Half circles on top of the head.', e => oval(x + e * rx * .72, y - ry * .72, 24 * u), e => oval(x + e * rx * .76, y - ry * .78, 11 * u));
    if (ear === 'tiny') earPair('Tiny ears', 'Two little bumps.', e => oval(x + e * rx * .7, y - ry * .74, 14 * u));
    if (ear === 'giant') earPair('Enormous round ears', 'Wider than the head itself.', e => oval(x + e * rx * 1.02, y - ry * .7, 52 * u), e => oval(x + e * rx * 1.12, y - ry * .8, 30 * u));
    if (ear === 'point') earPair('Pointed ears', 'Two triangles.', e => close([[x + e * rx * .2, y - ry * .9], [x + e * rx * .82, y - ry * 1.55], [x + e * rx * .97, y - ry * .35]]), e => close([[x + e * rx * .47, y - ry * .98], [x + e * rx * .76, y - ry * 1.3], [x + e * rx * .84, y - ry * .78]]));
    if (ear === 'bent') earPair('One ear up, one folded', 'The right one flops over.', e => e > 0 ? close([[x + rx * .25, y - ry * .9], [x + rx * .85, y - ry * 1.4], [x + rx * 1.35, y - ry * 1.0], [x + rx * .9, y - ry * .45]]) : close([[x - rx * .2, y - ry * .9], [x - rx * .82, y - ry * 1.55], [x - rx * .97, y - ry * .35]]));
    if (ear === 'huge' || ear === 'bat') earPair(ear === 'bat' ? 'Great big bat ears' : 'Two huge ears', 'Each one as big as the face.', e => blob([[x + e * rx * .2, y - ry * .7], [x + e * rx * .9, y - ry * 2.05], [x + e * rx * 1.75, y - ry * 1.75], [x + e * rx * 1.05, y - ry * .15]], 8), e => blob([[x + e * rx * .55, y - ry * .9], [x + e * rx * .98, y - ry * 1.75], [x + e * rx * 1.45, y - ry * 1.58], [x + e * rx, y - ry * .65]], 8));
    if (ear === 'long') earPair('Long ears', 'Tall leaf shapes.', e => oval(x + e * rx * .55, y - ry * 1.35, 19 * u, 56 * u, e * 22), e => oval(x + e * rx * .57, y - ry * 1.38, 9 * u, 40 * u, e * 22));
    if (ear === 'drag') earPair('Ears that reach the floor', 'Very long and floppy.', e => tube([[x + e * rx * .5, y - ry * .7], [x + e * rx * 1.5, y - ry * .6], [x + e * rx * 1.6, B.y + B.ry * .5], [x + e * rx * 1.9, B.y + B.ry * .95]], 16 * u, 22 * u));
    if (ear === 'donkey') earPair('Very long ears', 'Longer than you think.', e => oval(x + e * rx * .75, y - ry * 1.55, 20 * u, 78 * u, e * 26), e => oval(x + e * rx * .77, y - ry * 1.58, 9 * u, 56 * u, e * 26));
    if (ear === 'flop') { step('Floppy ears', 'They hang down beside the face.'); both(e => P.shape(blob([[x + e * rx * .72, y - ry * .65], [x + e * rx * 1.22, y - ry * .4], [x + e * rx * 1.28, y + ry * .45], [x + e * rx * 1.02, y + ry * .55], [x + e * rx * .84, y]], 8), dark ? '#8a8a96' : lum(second) > .8 ? main : second)); }
    if (ear === 'jug' || ear === 'sheet') { const s = ear === 'sheet' ? 1.75 : 1; earPair(ear === 'sheet' ? 'Ears like bedsheets' : 'Ears that stick out', 'One on each side.', e => blob([[x + e * rx * .7, y - ry * .5], [x + e * (rx + 36 * u * s), y - ry * .55 * s], [x + e * (rx + 42 * u * s), y + ry * .35 * s], [x + e * rx * .75, y + ry * .45]], 8), e => oval(x + e * (rx + 16 * u * s), y - ry * .06, 15 * u * s, 22 * u * s)); }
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
    if (has('frill')) { const k = val('frill'); behind(hi, k === 'solid' ? 'A giant frill' : 'An umbrella collar', 'A huge fan behind the head.', [close(bumps(x, y, rx * 1.6, ry * 1.55, 14, .1))], second); step('Ribs on the frill', 'Lines pointing outwards.'); range(9).forEach(j => { const a = -100 + j * 25; P.under({ z: hi.z - .1 }, tube([polar(x, y, a, rx * 1.1), polar(x, y, a, rx * 1.5)], 2), main); }); }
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

  /* ----- the standing toy ----- */
  function up() {
    const h = O.h || 1, b = O.b || 1, leg = O.leg ?? .6, legw = O.legw || 1, neck = O.neck || 0;
    const L = 62 * leg, brx = 70 * b, bry = 72, by = 420 - L - bry * .8, hrx = 66 * h, hry = 60 * h, hy = by - bry - neck * 62 - hry * .55 + (neck ? 0 : 6);
    B = { x: 200, y: by, rx: brx, ry: bry }; H = { x: 200, y: hy, rx: hrx, ry: hry };
    const body = has('blockbody') ? second : main;
    bi = add('A big soft body', 'A rounded shape, a bit wider at the bottom.', has('rolls') ? close(bumps(200, by, brx, bry, 8, .07)) : blob([[200, by - bry], [200 + brx * .72, by - bry * .7], [200 + brx * 1.02, by + bry * .3], [200 + brx * .7, by + bry * .95], [200, by + bry * 1.02], [200 - brx * .7, by + bry * .95], [200 - brx * 1.02, by + bry * .3], [200 - brx * .72, by - bry * .7]], 8), body);
    if (has('shag')) behind(bi, 'Shaggy fur', 'Zigzags round the edge.', [close(zig(200, by + 4, brx * 1.03, bry * 1.03, 24, .12))], main);
    if (has('fluff')) behind(bi, 'Fluffy edges', 'Scallops round the body.', [close(bumps(200, by, brx, bry, 22, .1))], main);
    if (has('hump')) behind(bi, 'A big shoulder hump', 'It rises up behind the neck.', [oval(200, by - bry * .8, brx * .95, bry * .62)], main);
    if (has('humps')) behind(bi, 'Two humps', 'Round hills on its back.', both(e => oval(200 + e * brx * .85, by - bry * .55, brx * .5, bry * .55)), main);
    if (neck) { behind(bi, 'A long neck', 'Two lines side by side.', [tube([[200, by - bry * .5], [200, hy + hry * .3]], 22 * Math.min(1.2, h + .25), 20 * Math.max(.8, h))], main); if (val('pat') === 'patchwork') { step('Patches up the neck', 'Uneven shapes.'); for (let k = 0; k < neck * 2; k++) P.shape(oval(200 + (k % 2 ? 7 : -7), by - bry - 12 - k * 26, 11, 10, k * 40), BROWN, .6); } if (has('neckfluff')) add('A fluffy neck', 'Like a bath sponge.', close(bumps(200, (hy + hry + by - bry) / 2, 34, (by - bry - hy - hry) / 2 + 20, 12, .2)), main); }
    tails(); wings();
    if (leg > .15) { step(leg > 1.2 ? 'Very long legs' : 'Two legs', 'Straight down from the body.'); both(e => P.under(bi, tube([[200 + e * brx * .45, by + bry * .4], [200 + e * brx * .45, 418]], 15 * legw), val('limbs') || body)); if (has('legstripes')) both(e => [0, 1, 2, 3].forEach(j => P.shape(rect(200 + e * brx * .45 - 15 * legw, by + bry * .98 + j * L * .2, 200 + e * brx * .45 + 15 * legw, by + bry * .98 + j * L * .2 + L * .08), second, .7))); if (has('knees')) both(e => P.shape(oval(200 + e * brx * .45, 420 - L * .45, 20 * legw + 4), second)); }
    if (has('flippers') && leg <= .15) { step('A flat flipper tail', 'Two paddles at the bottom.'); both(e => P.under(bi, blob([[200, by + bry * .7], [200 + e * 100, by + bry * .85], [200 + e * 92, by + bry * 1.25], [200 + e * 20, by + bry * 1.1]], 7), main)); }
    footwear(b, leg);
    belly(); marks();
    arms();
    hi = add('The head', neck ? 'Sit it on top of the neck.' : 'It overlaps the top of the body.', has('shag') && !has('face') ? close(zig(200, hy, hrx, hry, 22, .09)) : oval(200, hy, hrx, hry), main);
    headBits(); headMarks(); face(200, hy + 4, hrx / 70); headTop();
    if (has('trunk')) { const s = val('trunk') === 'short'; add(s ? 'A bendy snoot' : 'A very long trunk', 'Wide at the top, narrow at the end.', tube(s ? [[200, hy + hry * .15], [200, hy + hry * .75], [222, hy + hry]] : [[200, hy + hry * .15], [196, hy + hry * 1.2], [232, hy + hry * 1.9], [280, hy + hry * 1.55], [258, hy + hry * 1.3]], 19 * hrx / 70, 9 * hrx / 70), s ? '#8d8a96' : main); if (!s) [0, 1, 2].forEach(j => P.line([[184, hy + hry * (.55 + j * .28)], [210, hy + hry * (.55 + j * .28)]], .7)); }
    if (has('beard')) add('A beard', 'It hangs from the chin.', close([[200 - hrx * .45, hy + hry * .72], [200 + hrx * .45, hy + hry * .72], [200 + hrx * .28, hy + hry * 1.25], [208, hy + hry * 1.1], [200, hy + hry * 1.5], [190, hy + hry * 1.15], [200 - hrx * .3, hy + hry * 1.3]]), val('beard') === 'gold' ? GOLD : val('mane') || second);
  }
  function footwear(b, leg) {
    if (leg <= .15 && !has('frogfeet')) return;
    const f = val('feet'), col = val('toes') === 'orange' ? '#ff9a2a' : val('limbs') || (lum(main) > .9 ? second : main);
    const w = f === 'wide' ? 38 : f === 'baguette' ? 46 : 26, x = 70 * b * .45 + (w - 24);
    step('The feet', 'Flat ovals on the ground.');
    both(e => P.shape(oval(200 + e * x, 422, w, 12), col));
    if (has('toes') || f === 'web' || has('frogfeet')) both(e => [-14, 0, 14].forEach(d => P.shape(oval(200 + e * x + d, 431, val('toes') === 'velcro' ? 9 : 7), val('toes') === 'orange' ? '#ff9a2a' : val('toes') === 'velcro' ? second : col, .6)));
    if (f === 'hook') both(e => P.line(curve([[200 + e * x, 430], [200 + e * x + 8, 448], [200 + e * x - 6, 450]]), 2.4));
    if (f === 'flipper') both(e => P.shape(blob([[200 + e * x - 10, 420], [200 + e * (x + 46), 434], [200 + e * (x + 40), 446], [200 + e * x - 16, 434]], 6), second));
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
  function arms() {
    const { x, y, rx, ry } = B;
    if (rig === 'bird' || has('wings')) return;
    if (has('flippers')) { step('Two flippers', 'Like oven mitts.'); both(e => P.shape(blob([[x + e * rx * .62, y - ry * .3], [x + e * (rx + 52), y + ry * .2], [x + e * (rx + 30), y + ry * .5], [x + e * rx * .68, y + ry * .2]], 8), main)); return; }
    const k = val('arms'), col = val('limbs') || (val('face') === '#2b2b3a' ? second : main), w = k === 'tiny' ? 7 : val('claw') === 'rake' ? 17 : 12;
    const path = e => k === 'up' ? [[.75, -.35], [1.3, -.6], [1.4, -1.25]] : k === 'out' ? [[.8, -.2], [1.45, -.3], [1.95, -.45]] : k === 'cross' ? [[.85, -.3], [1.0, .15], [-.15, .05]] : k === 'wide' ? [[.8, -.3], [1.5, -.55], [2.05, -.15]] : k === 'floor' ? [[.8, -.4], [1.4, .1], [1.3, 1.25]] : k === 'tiny' ? [[.45, -.2], [.62, -.02]] : k === 'clamp' ? [[.85, -.2], [1.1, .25], [.1, .2]] : k === 'scarf' ? [[.8, -.3], [1.55, 0], [1.2, .7], [1.6, 1.05]] : [[.82, -.3], [1.18, .05], [1.16, .48]];
    step(k === 'up' ? 'Both arms up' : k === 'cross' ? 'Crossed arms' : 'The arms', 'A rounded shape with a hand at the end.');
    both(e => { const pts = path(e).map(([a, b]) => [x + e * a * rx, y + b * ry + (k === 'cross' && e > 0 ? 16 : 0)]), end = pts[pts.length - 1]; P.shape(tube(pts, w, w * .85), col);
      if (has('claw') && val('claw') !== 'toe') [-8, 0, 8].forEach(d => P.shape(close([[end[0] + d - 4, end[1] + w * .6], [end[0] + d + 4, end[1] + w * .6], [end[0] + d, end[1] + w + (val('claw') === 'rake' ? 34 : 18)]]), TOOTH, .6));
      if (has('hands') || has('fists') || val('toes') === 'velcro') P.shape(oval(end[0], end[1] + 4, has('fists') ? 24 : 15), has('fists') ? main : second);
      if (has('gloves')) P.shape(oval(end[0], end[1] + 4, 20, 19), animal === 'Kangaroo' ? RED : '#6a6a78'); });
    if (val('claw') === 'toe') { step('One huge toe claw', 'A curved hook on each foot.'); both(e => P.shape(blob([[x + e * rx * .45, 414], [x + e * (rx * .45 + 30), 392], [x + e * (rx * .45 + 36), 430]], 6), TOOTH)); }
    if (has('finger')) add('One very long finger', 'On a bendy wire.', tube([[x + rx * 1.16, y + ry * .5], [x + rx * 1.7, y + ry * .9], [x + rx * 1.62, y + ry * 1.35]], 4), col);
    if (has('scissor')) { step('Scissor claws', 'Long curved blades.'); both(e => [-10, 4, 18].forEach(d => P.shape(tube([[x + e * rx * 1.16 + d * e, y + ry * .55], [x + e * (rx * 1.35 + d), y + ry], [x + e * (rx * 1.15 + d), y + ry * 1.3]], 5, 1), TOOTH))); }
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
  /* ----- birds ----- */
  function bird() {
    const b = O.b || 1, leg = O.leg ?? .5, neck = O.neck || 0, legw = O.legw || 1, L = 14 + 66 * leg;
    const brx = 72 * b, bry = 70 * Math.sqrt(b), by = 420 - L - bry * .75;
    B = { x: 200, y: by, rx: brx, ry: bry };
    const big = val('head') === 'big', hr = (neck > .15 ? 38 : 58) * (big ? 1.35 : 1), hy = neck > .15 ? by - bry - neck * 58 - hr * .4 : by - bry * .62;
    H = { x: 200, y: hy, rx: neck > .15 ? hr : brx * .84, ry: neck > .15 ? hr * .95 : bry * .7 };
    const hc = val('head') && !big ? val('head') : main;
    bi = add('The body', 'A round egg shape.', has('fluff') || has('shag') ? close(zig(200, by, brx, bry, 26, .09)) : blob([[200, by - bry], [200 + brx * .8, by - bry * .62], [200 + brx, by + bry * .2], [200 + brx * .62, by + bry * .9], [200, by + bry], [200 - brx * .62, by + bry * .9], [200 - brx, by + bry * .2], [200 - brx * .8, by - bry * .62]], 8), main);
    tails();
    if (has('sign')) { add('A protest sign', 'A board on a stick.', rect(206 + brx, by - bry * 1.3, 282 + brx, by - bry * .55), WHITE); P.line([[244 + brx, by - bry * .55], [244 + brx, by + bry]], 3); P.line([[222 + brx, by - bry], [266 + brx, by - bry]], 2); }
    const fc = val('feet') === 'clown' ? '#2fc8d8' : '#f2a13a', legsAt = has('oneleg') ? [-1] : [-1, 1];
    step(leg > 1.2 ? 'Long stick legs' : 'Two legs', 'Straight down to the feet.'); legsAt.forEach(e => P.under(bi, tube([[200 + e * brx * .32, by + bry * .5], [200 + e * brx * .32, 418]], 5 * legw * (leg < .6 ? 1.8 : 1)), fc));
    step('The feet', 'Three toes each.'); const fw = val('feet') === 'big' || val('feet') === 'clown' ? 1.7 : 1;
    legsAt.forEach(e => { const X = 200 + e * brx * .32 + (has('oneoff') && e > 0 ? 14 : 0); if (val('feet') === 'web' || fw > 1) P.shape(blob([[X, 410], [X + 26 * fw, 428], [X + 8 * fw, 424], [X, 432], [X - 8 * fw, 424], [X - 26 * fw, 428]], 5), fc); else P.shape(close([[X - 4, 414], [X + 4, 414], [X + 24, 428], [X + 5, 422], [X, 432], [X - 5, 422], [X - 24, 428]]), val('feet') === 'screw' ? '#8d929c' : fc); if (val('feet') === 'dino') P.shape(tube([[X + e * 6, 420], [X + e * 30, 404]], 5, 1), '#6a5248'); });
    if (has('slippers')) { step('Furry slippers', 'Fluffy ovals.'); both(e => P.shape(close(bumps(200 + e * brx * .34, 420, 30, 17, 9, .18)), second)); }
    if (has('shorts')) add('Cycling shorts', 'Round the bottom of the body.', blob([[200 - brx * .82, by + bry * .4], [200 + brx * .82, by + bry * .4], [200 + brx * .5, by + bry * 1.12], [206, by + bry * .9], [194, by + bry * .9], [200 - brx * .5, by + bry * 1.12]], 6), second);
    belly(); marks();
    if (has('flecks')) { step('Speckles', 'Small dashes all over.'); [[-.6, -.1], [-.4, .3], [-.65, .4], [.6, -.05], [.45, .35], [.68, .42], [-.25, .62], [.22, .65], [0, -.05], [.1, .28], [-.15, .2]].forEach(([a, c]) => P.line([[200 + a * brx, by + c * bry], [203 + a * brx, by + c * bry + 11]], 1.4)); }
    if (has('bark')) { step('Bark lines', 'Long wavy lines like wood.'); [-.55, -.2, .3, .62].forEach(a => P.line(range(9).map(j => [200 + a * brx + Math.sin(j) * 5, by - bry * .2 + j * bry * .12]), 1)); }
    const wg = val('wing'), wc = wg === 'yellow' ? GOLD : lum(main) > .85 ? second : main;
    if (!has('nowings')) { const W = wg === 'huge' ? 2.7 : wg === 'tiny' ? 1.18 : wg === 'buzz' ? 2.0 : wg === 'claw' ? 1.8 : 1.35;
      step(wg === 'huge' ? 'Enormous wings' : 'Two wings', 'Curve out from the sides, with feathery ends.');
      both(e => P.shape(blob((wg === 'huge' ? [[.75, -.45], [1.7, -.8], [W, -.5], [2.3, -.15], [2.0, 0], [1.6, .05], [.95, .3]] : wg === 'buzz' ? [[.8, -.2], [W, -.9], [W * .95, -.35], [1.0, .15]] : wg === 'sleek' || wg === 'pinned' ? [[.75, -.45], [1.15, .1], [1.5, .95], [1.0, .6], [.78, .2]] : [[.78, -.42], [W, .05], [W * .96, .62], [W * .82, .45], [.95, .5], [.72, .2]]).map(([a, c]) => [200 + e * a * brx, by + c * bry]), 6), wg === 'buzz' ? '#cdeefa' : wc));
      if (wg === 'claw') both(e => [0, 9].forEach(d => P.line([[200 + e * brx * 1.7, by + bry * .5 + d], [200 + e * brx * 1.98, by + bry * .5 + d + 8]], 2))); }
    if (neck > .15) { behind(bi, neck > 1.4 ? 'A very long neck' : 'The neck', neck > 1.4 ? 'Bend it in an S shape.' : 'Two lines side by side.', [tube(neck > 1.4 ? [[200, by - bry * .5], [232, (by - bry + hy) / 2 + 10], [176, (by - bry + hy) / 2 - 20], [200, hy + 10]] : [[200, by - bry * .5], [200, hy + 10]], 19, 16)], hc); if (has('knot')) add('A knot in the neck', 'A little loop.', oval(200, (by - bry + hy) / 2, 26, 18), main); }
    hi = add('The head', neck > .15 ? 'A small round head.' : 'It sits right on the body.', oval(200, H.y, H.rx, H.ry), hc);
    headBits(); headMarks();
    const headDark = lum(hc) < .45;
    if (val('eye') === 'sad') { step('Triangle eye patches', 'White triangles round each eye.'); both(e => P.shape(close([[200 + e * 6, H.y - 34], [200 + e * 40, H.y - 14], [200 + e * 12, H.y + 8]]), WHITE, .7)); }
    else if (headDark && !has('face') && !has('eyepatches')) { step('Pale rings for the eyes', 'So they show up well.'); both(e => P.shape(oval(200 + e * H.rx * .36, H.y - H.ry * .2, H.rx * .27, H.rx * .3), WHITE, .7)); }
    if (has('eyepatches')) { step('White eye patches', 'Ovals in front of each eye.'); both(e => P.shape(oval(200 + e * H.rx * .38, H.y - H.ry * .2, H.rx * .3, H.rx * .36, e * 30), WHITE, .7)); }
    if (has('goggles')) { step('Aviator markings', 'Dark drops under the eyes.'); both(e => P.shape(blob([[200 + e * 8, H.y - 24], [200 + e * 36, H.y - 10], [200 + e * 26, H.y + 34], [200 + e * 16, H.y + 4]], 7), INK, .7)); }
    const u = H.rx / (neck > .15 ? 52 : 74);
    face(200, H.y + 4 * u, u, { ex: H.rx * (val('eye') === 'giant' ? .46 : .36), ey: H.y - H.ry * .2 });
    headTop();
    if (has('wattle')) add('A wobbly red wattle', 'It hangs under the beak.', blob([[206, H.y + 24 * u], [222, H.y + 46 * u], [214, H.y + 70 * u], [200, H.y + 56 * u], [198, H.y + 30 * u]], 7), RED);
    if (has('comb')) { const s = val('comb') === 'big' ? 1.4 : 1; add('A red comb', 'Three round bumps.', blob([[172, H.y - H.ry + 14], [170, H.y - H.ry - 24 * s], [188, H.y - H.ry - 10 * s], [200, H.y - H.ry - 36 * s], [212, H.y - H.ry - 10 * s], [232, H.y - H.ry - 20 * s], [228, H.y - H.ry + 14]], 5), RED); }
  }
  /* ----- loaves, balls, tubes and sitting toys ----- */
  function lump(kind) {
    const [rx, ry] = { loaf: [112, 78], round: [100, 96], tube: [58 * (O.w || 1), 100 * (O.h || 1)], sit: [96, 88] }[kind], y = 420 - ry - (has('legs') || kind === 'sit' ? 20 : 4);
    B = { x: 200, y, rx, ry }; H = { x: 200, y: y - ry * (kind === 'tube' ? .55 : kind === 'sit' ? .9 : .3), rx: kind === 'tube' ? rx * 1.05 : kind === 'sit' ? 66 : rx * .8, ry: kind === 'tube' ? Math.min(rx * .95, ry) : kind === 'sit' ? 58 : ry * .62 };
    const pts = kind === 'loaf' ? blob([[200 - rx, y - ry * .2], [200 - rx * .72, y - ry], [200, y - ry * 1.04], [200 + rx * .72, y - ry], [200 + rx, y - ry * .2], [200 + rx * .96, y + ry], [200, y + ry * 1.04], [200 - rx * .96, y + ry]], 8) : kind === 'tube' ? tube([[200, y + ry - rx], [200, y - ry + rx]], rx) : oval(200, y, rx, ry);
    const spiky = has('spikes') && val('spikes') !== 'side';
    if (spiky) { const k = val('spikes'); bi = add('A spiky ball', 'Zigzags all the way round.', close(zig(200, y, rx, ry, k === 'sharp' ? 32 : 22, k === 'soft' ? .16 : .28)), main); add('A soft round face', 'A smaller circle inside.', oval(200, y + 8, rx * .68, ry * .66), second); }
    else if (has('fluff')) bi = add('A puffball', 'Little scallops all round.', close(bumps(200, y, rx, ry, 26, .1)), main);
    else bi = add(kind === 'tube' ? 'A long tube body' : kind === 'loaf' ? 'A loaf shape' : 'A big round body', 'Draw it large and smooth.', pts, main);
    hi = bi;
    if (kind === 'sit') { tails(); belly(); step('Legs stuck out in front', 'Two ovals with round pads.'); both(e => { P.shape(oval(200 + e * rx * .72, 396, 40, 34, e * 20), val('limbs') || main); P.shape(oval(200 + e * rx * .76, 400, 19, 17), lum(second) < .3 ? '#8a8a96' : second, .7); }); marks(); arms(); hi = add('The head', 'It overlaps the top of the body.', has('shag') ? close(zig(200, H.y, H.rx, H.ry, 22, .1)) : oval(200, H.y, H.rx, H.ry), main); headBits(); headMarks(); face(200, H.y + 4, H.rx / 70); headTop(); return; }
    tails();
    if (has('spikes') && val('spikes') === 'side') behind(bi, 'Spikes round the edge', 'Short points.', [close(zig(200, y, rx * 1.06, ry * 1.06, 24, .16))], main);
    if (has('legs') || has('feet')) { const many = val('legs') === 'many' || val('legs') === 'eight', xs = many ? [-.72, -.36, .36, .72] : [-.45, .45]; step('Little legs', val('legs') === 'back' ? 'The back feet point the wrong way.' : 'Short and stubby.'); xs.forEach(a => P.under(bi, oval(200 + a * rx, y + ry, 19, 26), main)); if (val('legs') === 'back') both(e => P.line([[200 + e * rx * .45, y + ry + 18], [200 + e * rx * .12, y + ry + 24]], 4)); }
    if (has('flippers')) { step('Flippers', 'One on each side.'); both(e => P.under(bi, oval(200 + e * rx * 1.02, y + ry * .45, 34, 20, e * 35), main)); }
    if (!spiky && !has('maze') && !has('dollar')) add('A pale tummy', 'An oval low on the body.', oval(200, y + ry * (kind === 'tube' ? .35 : .55), rx * .55, ry * (kind === 'tube' ? .5 : .36)), second);
    marks();
    if (kind === 'tube' || has('hands') || has('arms')) arms();
    const hy = spiky ? y + 2 : H.y, u = Math.min(1.15, H.rx / 70);
    headBits(); headMarks(); face(200, hy + 4, u); headTop();
    if (has('maze')) { step('A maze of squiggles', 'Wiggly lines that never cross.'); const top = y - ry; [.16, .3, .66, .8].forEach((d, i) => { const Y = top + 2 * ry * d, h = Math.sqrt(1 - (2 * d - 1) ** 2) * rx * .84; P.line(range(33).map(k => [200 - h + k * h / 16, Y + Math.sin(k * .9 + i * 2) * 9]), 1.4); }); }
    if (has('dollar')) { step('A flower pattern', 'Five long petals.'); range(5).forEach(k => P.line(M(close(spline([[0, -12], [-15, -48], [0, -72], [15, -48], [0, -12]], 9)), 200, y - ry * .06, 1, k * 72), 1)); }
  }

  /* ----- long toys seen from the side, head on the left ----- */
  function long() {
    const len = O.len || 1, leg = O.leg ?? .4, L = 62 * leg, ry = 46, rx = 92 * len, y = 400 - L - ry * .6, cx = 236;
    B = { x: cx, y, rx, ry }; H = { x: cx - rx - 8, y: y - (has('smallhead') ? 6 : 34), rx: has('smallhead') ? 36 : 58, ry: has('smallhead') ? 32 : 52 };
    bi = add('A long body', 'Like a sausage.', blob([[cx - rx, y - ry * .5], [cx - rx * .5, y - ry], [cx + rx * .5, y - ry], [cx + rx, y - ry * .4], [cx + rx, y + ry * .5], [cx + rx * .5, y + ry], [cx - rx * .5, y + ry], [cx - rx, y + ry * .5]], 8), main);
    if (has('wrinkle') || has('frillside')) behind(bi, 'Frilly sides', 'Wavy edges like pasta.', [close(bumps(cx, y, rx, ry, 18, .14))], second);
    if (has('shag')) behind(bi, 'Shaggy fur', 'Zigzags.', [close(zig(cx, y, rx, ry, 30, .14))], main);
    if (has('plates')) behind(bi, 'Plates down its back', 'Big rounded points.', range(6).map(k => { const X = cx - rx * .6 + k * rx * .26; return blob([[X - 22, y - ry * .8], [X, y - ry * 1.9], [X + 22, y - ry * .8]], 6); }), second);
    if (has('sail')) { behind(bi, 'A giant sail', 'A tall half circle.', [close(bumps(cx, y - ry * .7, rx * .72, ry * 1.9, 12, .07))], second); [-40, -15, 15, 40].forEach(a => P.under({ z: bi.z - .7 }, tube([[cx, y - ry], polar(cx, y - ry * .7, a, ry * 1.7)], 2), main)); }
    if (has('spikes')) { const foam = val('spikes') === 'foam'; behind(bi, foam ? 'Foam spikes' : 'Spikes down its back', 'A row of points.', range(9).map(k => { const X = cx - rx * .75 + k * rx * .19; return foam ? blob([[X - 9, y - ry * .7], [X, y - ry * 1.6], [X + 9, y - ry * .7]], 6) : close([[X - 10, y - ry * .8], [X + 2, y - ry * 1.55], [X + 12, y - ry * .8]]); }), foam ? second : main); }
    const t = val('tail'), E = [cx + rx * .8, y];
    if (t) {
      if (t === 'duster') behind(bi, 'A shaggy tail', 'Big zigzags.', [close(zig(E[0] + 58, y - 10, 52, 40, 16, .25))], main);
      else if (t === 'paddle' || t === 'fin') behind(bi, 'A paddle tail', 'A wide flat shape.', [oval(E[0] + 52, y + 8, 54, 30, 12)], second);
      else if (t === 'curlbig') behind(bi, 'A curly tail', 'A spiral.', [tube([[E[0], y], [E[0] + 70, y + 4], [E[0] + 76, y + 58], [E[0] + 36, y + 62], [E[0] + 40, y + 32]], 16, 5)], main);
      else behind(bi, 'The tail', 'It sweeps out behind.', [tube([[E[0], y], [E[0] + 60, y + 14], [E[0] + 92, y - 26]], t === 'thin' ? 9 : ['fat', 'thick', 'croc', 'long'].includes(t) ? 24 : 16, t === 'thin' ? 3 : 7)], main);
      if (t === 'club') add('A wrecking ball', 'A round knobbly ball.', close(bumps(E[0] + 98, y - 30, 24, 24, 8, .2)), second);
      if (t === 'spike') { step('Tail spikes', 'Four sharp points.'); [[60, 0], [80, -14]].forEach(([a, b]) => both(e => P.shape(close([[E[0] + a - 7, y + b], [E[0] + a + 10, y + b - 6], [E[0] + a + (e < 0 ? -2 : 14), y + b + e * 34]]), TOOTH))); }
    }
    if (leg > .05) { const xs = [-.72, -.46, .46, .72]; step('Four short legs', 'Two in front, two behind.'); xs.forEach((a, k) => P.under(bi, tube([[cx + a * rx, y + ry * .5], [cx + a * rx + (k % 2 ? 4 : -4), 400]], 13), main)); step('The feet', 'Little ovals.'); xs.forEach((a, k) => P.shape(oval(cx + a * rx + (k % 2 ? 4 : -4) - 4, 406, 19, 10), has('feet') ? second : main)); if (has('claw')) { step('Claws', 'Two on each foot.'); xs.forEach(a => [-8, 0].forEach(d => P.line([[cx + a * rx + d - 16, 408], [cx + a * rx + d - 22, 418]], 1.6))); } }
    add('A pale tummy', 'A long oval underneath.', oval(cx, y + ry * .52, rx * .7, ry * .34), second);
    if (val('pat') === 'checks') { step('A picnic blanket tummy', 'Crossing lines.'); [-.45, -.15, .15, .45].forEach(a => P.line([[cx + a * rx, y + ry * .22], [cx + a * rx, y + ry * .82]], .8)); P.line([[cx - rx * .66, y + ry * .52], [cx + rx * .66, y + ry * .52]], .8); }
    if (has('plaid')) { step('A plaid pattern', 'Crossing stripes.'); [-.55, -.2, .15, .5].forEach(a => P.line([[cx + a * rx, y - ry * .92], [cx + a * rx + 8, y + ry * .2]], 3)); [-.6, -.25].forEach(b => P.line([[cx - rx * .85, y + b * ry], [cx + rx * .85, y + b * ry]], 3)); }
    if (has('stripe')) add('A dark side stripe', 'A slanting band.', close([[cx - rx * .9, y - ry * .4], [cx + rx * .3, y - ry * .1], [cx + rx * .8, y + ry * .3], [cx - rx * .2, y + ry * .2]]), '#3a3038');
    if (val('mask') === 'bandit') add('A dark saddle', 'A patch on its back.', oval(cx + rx * .2, y - ry * .5, rx * .4, ry * .32), '#8a6a4a');
    if (has('flippers')) { step('Flippers', 'Little paddles.'); [-.45, .4].forEach(a => P.shape(oval(cx + a * rx, y + ry * .9, 34, 18, a * 40), main)); }
    if (has('pouch')) add('A hidden pouch', 'A pocket on its side.', blob([[cx - 34, y - 8], [cx + 34, y - 8], [cx + 26, y + 26], [cx - 26, y + 26]], 6), second);
    if (has('quilt')) { step('Quilted stitching', 'Criss cross lines.'); [-.5, -.1, .3, .7].forEach(a => { P.line([[cx + a * rx - 24, y - ry * .85], [cx + a * rx + 8, y + ry * .1]], .7); P.line([[cx + a * rx + 8, y - ry * .85], [cx + a * rx - 24, y + ry * .1]], .7); }); }
    hi = add('The head', 'At one end, a little higher than the body.', oval(H.x, H.y, H.rx, H.ry), main);
    headBits(); headMarks();
    if (has('secondhead')) behind(bi, 'A spare head', 'A small lump behind the real one.', [oval(H.x + H.rx * 1.1, y - ry * 1.1, 26, 24)], second);
    if (val('jaws') === 'long') { add('A long toothy snout', 'It reaches out in front.', blob([[H.x - H.rx * .3, H.y], [H.x - H.rx * 2.1, H.y + 8], [H.x - H.rx * 2.15, H.y + 36], [H.x - H.rx * .3, H.y + 46]], 8), main); step('A zip of teeth', 'Zigzag along the snout.'); P.line(range(21).map(j => [H.x - H.rx * 2.05 + j * H.rx * .085, H.y + 24 + (j % 2) * 9]), 1.1); P.dot(H.x - H.rx * 2.0, H.y + 14, 4); eyes(H.x, H.y - 16, 22, 11); }
    else face(H.x, H.y + 2, H.rx / 66);
    headTop();
    if (has('dewlap')) add('A saggy chin flap', 'A soft half circle.', blob([[H.x - 30, H.y + 34], [H.x - 18, H.y + 78], [H.x + 16, H.y + 70], [H.x + 34, H.y + 34], [H.x, H.y + 46]], 7), second);
    if (has('drool')) { step('Shiny drool', 'Two drops.'); [-12, 16].forEach(d => P.shape(blob([[H.x + d, H.y + 42], [H.x + d + 7, H.y + 68], [H.x + d, H.y + 76], [H.x + d - 7, H.y + 68]], 6), '#a8e0f8')); }
    if (has('thirdeye')) { add('A secret third eye', 'Small, under a flap.', oval(H.x, H.y - H.ry * .68, 11, 8), WHITE); P.dot(H.x, H.y - H.ry * .68, 5); }
    if (animal === "Steller's sea cow") { add('A kelp smoothie', 'A cup with a straw.', close([[H.x + 26, y + 10], [H.x + 72, y + 10], [H.x + 64, y + 74], [H.x + 34, y + 74]]), '#8fc85a'); P.line([[H.x + 52, y + 10], [H.x + 68, y - 26]], 3); }
    if (has('pebbles')) { step('Pebbles in its belly', 'Little round stones.'); [-40, -14, 12, 40].forEach((d, k) => P.shape(oval(cx + d, y + ry * .52 + (k % 2) * 6, 10, 8), '#8d929c', .7)); }
    if (has('neckelbow')) { add('A neck with an elbow', 'Bend it sharply.', tube([[H.x, H.y - 30], [H.x - 36, H.y - 80], [H.x + 24, H.y - 138]], 14), main); step('A bend mark', 'Where the elbow is.'); P.line(curve([[H.x - 42, H.y - 92], [H.x - 30, H.y - 80], [H.x - 40, H.y - 68]]), 1.2); add('A second look at you', 'A tiny head on the end.', oval(H.x + 30, H.y - 146, 28, 24), main); eyes(H.x + 30, H.y - 150, 11, 6); }
  }
  /* ----- fish and whales, facing left ----- */
  function fish() {
    const sh = O.shape || 'sleek', [rx, ht, hb] = { big: [140, 82, 70], sleek: [132, 58, 56], round: [100, 88, 84], head: [134, 96, 62], ball: [100, 100, 96], sunfish: [92, 108, 104], flat: [132, 62, 60], hammer: [126, 56, 52], leap: [128, 60, 58] }[sh], y = 260, x = 196;
    const R = pts => sh === 'leap' ? pts.map(([a, b]) => { const c = Math.cos(-16 * DEG), n = Math.sin(-16 * DEG); return [x + (a - x) * c - (b - y) * n, y + (a - x) * n + (b - y) * c]; }) : pts;
    B = { x, y, rx, ry: ht }; H = { x: x - rx * .5, y, rx: rx * .5, ry: ht * .8 };
    const end = sh === 'sunfish' ? [.95, .5] : [1, .14];
    const body = sh === 'head' ? blob([[x - rx, y - ht * .5], [x - rx * .8, y - ht], [x, y - ht * .9], [x + rx * .6, y - ht * .4], [x + rx, y - 8], [x + rx, y + 14], [x + rx * .4, y + hb * .9], [x - rx * .6, y + hb], [x - rx, y + hb * .5]], 8) : sh === 'ball' ? close(zig(x, y, rx, ht, 28, .12)) : blob([[x - rx, y], [x - rx * .8, y - ht * .72], [x - rx * .2, y - ht], [x + rx * .45, y - ht * .7], [x + rx * end[0], y - ht * end[1]], [x + rx * end[0], y + hb * end[1]], [x + rx * .45, y + hb * .7], [x - rx * .2, y + hb], [x - rx * .8, y + hb * .7]], 8);
    bi = add('The body', 'One curve for the back, one for the tummy.', R(body), main); hi = bi;
    const under = (say, hint, list, col) => { step(say, hint); list.forEach(p => P.under(bi, R(p), col)); };
    const t = val('tail'), tx = x + rx * .86;
    if (t === 'gown') under('A huge ruffled gown of fins', 'Great big scalloped shapes.', [close(bumps(x + rx * .9, y + 10, rx * .9, ht * 1.3, 14, .14))], second);
    const TL = { fluke: [[0, -8], [40, -20], [78, -70], [92, -30], [70, 0], [92, 30], [78, 70], [40, 20], [0, 8]], shark: [[0, -8], [40, -34], [86, -86], [66, -26], [50, 0], [66, 20], [70, 52], [34, 22], [0, 8]], fan: [[0, -10], [62, -52], [74, -24], [70, 0], [74, 24], [62, 52], [0, 10]], fork: [[0, -10], [72, -62], [58, -20], [42, 0], [58, 20], [72, 62], [0, 10]], veil: [[0, -12], [66, -76], [112, -46], [90, -12], [118, 30], [78, 36], [96, 82], [42, 62], [0, 12]], moon: [[0, -8], [36, -30], [62, -74], [50, -24], [42, 0], [50, 24], [62, 74], [36, 30], [0, 8]] }[t];
    if (TL) { under('The tail', 'It joins the thin end of the body.', [close(spline(TL.map(([a, b]) => [tx + a, y + b]), 6))], ['fluke', 'shark', 'moon'].includes(t) ? main : second); if (t === 'veil' || t === 'fan') { step('Lines in the tail', 'Strokes spreading out.'); [-24, 0, 24].forEach(d => P.line(R([[tx + 24, y + d * .4], [tx + 66, y + d * 1.5]]), .7)); } }
    const f = val('fin'), top = y - ht * .88;
    if (f === 'tall') under('A tall fin on top', 'A sharp triangle.', [close([[x - 30, top + 6], [x + 14, top - 70], [x + 24, top - 16], [x + 40, top + 10]])], main);
    if (f === 'spiky') under('A spiky fin', 'Points in a row.', [close([[x - 50, top + 10], ...range(6).flatMap(j => [[x - 44 + j * 17, top - 34], [x - 34 + j * 17, top - 6]]), [x + 66, top + 16]])], second);
    if (f === 'curve') under('A fin on top', 'A soft curve.', [blob([[x - 32, top + 10], [x + 14, top - 40], [x + 44, top - 22], [x + 40, top + 12]], 7)], second);
    if (f === 'gown') under('Flowing top and bottom fins', 'Deep scalloped shapes.', [close(bumps(x + 20, y - ht * 1.05, rx * .7, ht * .62, 9, .16)), close(bumps(x + 20, y + hb * 1.05, rx * .7, hb * .62, 9, .16))], second);
    if (has('fringe')) under('Frills all round', 'Ruffled edges.', [close(bumps(x, y, rx * 1.02, ht * 1.02, 18, .18))], second);
    if (has('spines')) under('Long spines', 'Thin points fanning out.', range(9).map(j => tube([[x - rx * .5 + j * rx * .13, y - ht * .6], [x - rx * .62 + j * rx * .2, y - ht * 1.6]], 6, 1)), main);
    const nose = val('nose');
    if (nose === 'blade' || nose === 'saw' || nose === 'sword') { const far = nose === 'blade' ? 62 : 96; under(nose === 'saw' ? 'A nose like a hedge trimmer' : nose === 'sword' ? 'A very long sword' : 'A letter opener nose', 'It points straight ahead.', [close([[x - rx * .8, y - 16], [x - rx - far, y - 12], [x - rx - far - 8, y - 6], [x - rx - far, y], [x - rx * .8, y + 6]])], nose === 'sword' ? second : main); if (nose === 'saw') { step('Teeth on the saw', 'Points above and below.'); range(6).forEach(j => { const X = x - rx - 92 + j * 17; P.shape(close([[X, y - 11], [X + 7, y - 27], [X + 11, y - 11]]), TOOTH, .7); P.shape(close([[X, y - 1], [X + 7, y + 15], [X + 11, y - 1]]), TOOTH, .7); }); } }
    const jaw = val('jaw');
    if (has('underbite') || has('jaw')) { under(has('underbite') ? 'An underbite like a shovel' : 'A jutting jaw', 'It pokes out under the face.', [blob([[x - rx * .72, y + 8], [x - rx - 26, y + 16], [x - rx - (jaw === 'hook' ? 14 : 22), y + 34], [x - rx * .66, y + 40]], 7)], second); if (jaw === 'hook') P.line(R([[x - rx - 24, y + 18], [x - rx - 26, y + 2]]), 3); }
    if (sh === 'hammer') add('A wide hammer head', 'A long bar across the front.', blob([[x - rx - 8, y - ht * 1.5], [x - rx + 30, y - ht * 1.45], [x - rx + 34, y], [x - rx + 30, y + hb * 1.45], [x - rx - 8, y + hb * 1.5], [x - rx - 2, y]], 8), main);
    if (has('wing')) under('A satin wing', 'Sweep it up and back.', [blob([[x - 20, y], [x + 10, y - ht * 2.0], [x + 100, y - ht * 2.1], [x + 66, y - ht], [x + 36, y + 6]], 7)], '#dceeff');
    if (sh !== 'ball') add('The tummy', 'A curve along the bottom.', R(blob([[x - rx * .86, y + hb * .32], [x - rx * .3, y + hb * .5], [x + rx * .3, y + hb * .42], [x + rx * .72, y + hb * .24], [x + rx * .4, y + hb * .68], [x - rx * .2, y + hb * .95], [x - rx * .7, y + hb * .68]], 7)), second);
    if (val('belly') === 'pleats') { step('Pleats like an accordion', 'Long lines along the tummy.'); [.56, .7, .83].forEach(d => P.line(curve([[x - rx * .72, y + hb * d - 6], [x - rx * .2, y + hb * (d + .04)], [x + rx * .34, y + hb * (d - .12)]]), .8)); }
    const p = val('pat');
    if (p === 'stripes' || p === 'bands') { step('Wide stripes', 'Curve them like the body.'); (p === 'bands' ? [-.14, .42] : [-.3, .06, .42]).forEach(a => P.shape(R(blob([[x + a * rx, y - ht * .86], [x + (a + .18) * rx, y - ht * .8], [x + (a + .2) * rx, y + hb * .76], [x + (a + .02) * rx, y + hb * .84]], 5)), second, .8)); }
    if (p === 'dots' || p === 'spots') { step('Spots', 'Spread them out evenly.'); [[-.2, -.6], [.1, -.66], [.38, -.46], [-.1, -.28], [.22, -.2], [.55, -.14], [.05, .1], [.36, .18], [-.34, -.5], [.6, .1]].forEach(([a, b]) => P.shape(R(oval(x + a * rx, y + b * ht, p === 'dots' ? 7 : 9)), p === 'dots' ? second : BROWN, .6)); }
    if (has('blotches') || has('dust') || has('lumps') || has('sunburn')) { step(has('sunburn') ? 'A light sunburn' : has('dust') ? 'Lumps and dust' : 'Blotches', 'Soft uneven shapes.'); [[-.1, -.55, 14], [.3, -.3, 19], [.1, .2, 11], [.55, -.02, 9]].forEach(([a, b, r]) => P.shape(R(oval(x + a * rx, y + b * ht, r, r * .75, a * 90)), has('sunburn') ? second : has('dust') ? '#a8acb0' : '#e8eef8', .6)); if (has('dust')) [[-.3, -1.15], [.3, -1.1], [.7, -.8]].forEach(([a, b]) => P.shape(close(bumps(x + a * rx, y + b * ht, 9, 7, 6, .3)), '#c0c4c8', .6)); }
    if (has('armorface')) { add('An armoured face', 'A hard plate over the front.', blob([[x - rx, y], [x - rx * .8, y - ht * .72], [x - rx * .15, y - ht], [x - rx * .02, y], [x - rx * .2, y + hb], [x - rx * .8, y + hb * .7]], 8), second); P.line(curve([[x - rx * .66, y - ht * .84], [x - rx * .3, y - ht * .2], [x - rx * .34, y + hb * .8]]), 1); }
    if (has('zipbelly')) { step('A zip on its tummy', 'A line with little teeth.'); P.line([[x - rx * .5, y + hb * .66], [x + rx * .3, y + hb * .6]], 1.2); range(9).forEach(j => P.line([[x - rx * .46 + j * rx * .09, y + hb * .58], [x - rx * .46 + j * rx * .09, y + hb * .74]], .8)); }
    if (has('label')) { add('A museum label', 'A card pinned to its side.', rect(x + 6, y + 10, x + 62, y + 46), '#fff6d8'); P.dot(x + 14, y + 17, 4); [26, 36].forEach(d => P.line([[x + 14, y + d], [x + 54, y + d]], .8)); }
    if (val('spots') === 'orca') add('A big white eye spot', 'A tilted oval that fools you.', oval(x - rx * .42, y - ht * .46, 30, 17, -18), WHITE);
    const fl = val('flip'), fc = fl || ['shark', 'fluke', 'moon'].includes(t) ? main : second;
    if (fl === 'long') add('A very long flipper', 'Like a wing with bumps.', R(blob([[x - rx * .25, y + 20], [x + rx * .35, y + hb + 34], [x + rx * .72, y + hb + 66], [x + rx * .2, y + hb + 58], [x - rx * .4, y + 36]], 7)), second);
    else add('A side fin', 'A leaf shape behind the face.', R(blob(fl === 'arm' ? [[x - rx * .2, y + 14], [x + 8, y + hb + 22], [x + 46, y + hb + 26], [x + 26, y + hb - 2], [x + 4, y + 8]] : [[x - rx * .2, y + 8], [x + rx * .24, y + hb * .44], [x + rx * .14, y + hb * .78], [x - rx * .12, y + hb * .48]], 7)), fc);
    const ex = x - rx * .6, ey = y - ht * .26;
    if (val('eyes') === 'oneside') { step('Both eyes on the same side', 'One a bit higher than the other.'); [[-.66, -.34], [-.4, -.5]].forEach(([a, b]) => { P.shape(oval(x + a * rx, y + b * ht, 14), WHITE); P.shape(oval(x + a * rx, y + b * ht, 6), INK); }); }
    else if (sh === 'hammer') { step('An eye at each end', 'One on the top, one on the bottom.'); both(e => { P.shape(oval(x - rx + 12, y + e * ht * 1.22, 12), WHITE); P.shape(oval(x - rx + 9, y + e * ht * 1.22, 5), INK); }); }
    else { const k = val('eye') || 'big', small = k === 'tiny' || k === 'tiny2', q = k === 'giant' ? 24 : small ? 6 : k === 'dot' ? 8 : 15, X = ex + (k === 'tiny2' ? -26 : 0), Y = ey + (k === 'tiny2' ? 6 : 0); step(k === 'tiny2' ? 'A tiny real eye' : 'The eye', 'Near the front, above the middle.'); P.shape(R(oval(X, Y, q)), WHITE); P.shape(R(oval(X - 2, Y, q * .5)), k === 'cloudy' ? '#a8b4c4' : INK); if (has('brow')) P.line(R([[ex - 22, ey - 30], [ex + 18, ey - 16]]), 3); }
    const m = val('mouth'), mx = x - rx * .74, my = y + hb * .22;
    step('The mouth', 'At the front.');
    if (has('zipmouth')) { P.line(R([[x - rx, y + hb * .62], [x - rx * .15, y + hb * .66]]), 1.4); range(10).forEach(j => P.line(R([[x - rx * .96 + j * rx * .085, y + hb * .56], [x - rx * .96 + j * rx * .085, y + hb * .73]]), .8)); }
    else if (m === 'huge' || m === 'wide') P.line(R(curve([[x - rx * .99, y + hb * .1], [x - rx * .66, y + hb * .42], [x - rx * .2, y + hb * .12]])), 1.6);
    else if (m === 'oh') P.shape(oval(x - rx * .84, my, 9, 13), '#8c2f3c');
    else if (m === 'frown') P.line(R(curve([[x - rx * .9, my + 14], [x - rx * .74, my], [x - rx * .58, my + 12]])), 1.4);
    else if (m === 'wobble') P.line(R(range(20).map(j => [x - rx * .88 + j * 3, my + Math.sin(j * .9) * 4])), 1.2);
    else P.line(R(curve([[x - rx * .97, y + 4], [mx, my + 8], [x - rx * .52, my - 6]])), 1.4);
    if (has('teeth')) { step('Teeth', 'A row of little triangles.'); range(7).forEach(j => { const X = x - rx * .9 + j * 9; P.shape(close(R([[X - 4, my - 4 + j], [X + 5, my - 3 + j], [X, my + 9 + j]])), TOOTH, .7); }); }
    if (nose === 'red') add('A red foam nose', 'A round ball at the front.', oval(x - rx - 2, y - 6, 17), RED);
    if (has('whisk')) { step('Ribbon whiskers', 'Long wiggly lines.'); [-22, -8, 8, 24].forEach(d => P.line(curve([[x - rx * .9, my - 6], [x - rx - 30, my + d * .6], [x - rx - 20, my + d * 1.8], [x - rx - 56, my + d * 2.2]]), 1.3)); }
    if (has('sawjaw')) { add('A circular saw jaw', 'A spiral of teeth under the mouth.', close(zig(x - rx * .82, y + hb * .92, 36, 36, 16, .3)), second); P.line(range(50).map(k => polar(x - rx * .82, y + hb * .92, k * 18, 3 + k * .55)), 1.1); }
    if (sh !== 'ball' && sh !== 'head' && !has('armorface')) P.line(R(curve([[x - rx * .36, y - ht * .5], [x - rx * .27, y], [x - rx * .36, y + hb * .3]])), 1);
    if (has('button')) add('A button to press', 'A round button on its side.', oval(x + 6, y - 6, 16), RED);
    if (has('bigforehead')) P.line(R(curve([[x - rx * .96, y - ht * .22], [x - rx * .66, y - ht * .86], [x - rx * .28, y - ht * .98]])), 1);
    if (has('chin')) { step('A knobbly chin', 'Little bumps.'); range(5).forEach(j => P.shape(oval(x - rx * .9 + j * 13, y + hb * .42 + j * 6, 6), main, .7)); }
    if (has('lamp')) { add('A night light on a stalk', 'A curved rod with a glowing bulb.', tube([[x - rx * .4, y - ht * .9], [x - rx * .7, y - ht - 62], [x - rx - 34, y - ht - 26]], 3.5), second); P.shape(oval(x - rx - 40, y - ht - 10, 20), '#fff27a'); }
    if (has('hat')) { H = { x: x - rx * .34, y: y - ht * .3, rx: 56, ry: ht * .7 }; headTop(); }
    if (has('scarf')) add('An aviator scarf', 'A band with a flying end.', blob([[x - rx * .3, y - ht * .9], [x - rx * .1, y - ht * .94], [x - rx * .16, y + hb * .5], [x + rx * .2, y + hb * 1.2], [x - rx * .34, y + hb * .6]], 6), RED);
    if (has('goggles2')) { add('Goggles', 'A circle round the eye and a strap.', oval(ex, ey, 24), '#8fd0e8'); P.shape(oval(ex, ey, 7), INK); }
    if (has('ticket')) { add('A boarding pass', 'A little card.', rect(x + rx * .1, y + hb + 26, x + rx * .66, y + hb + 60), '#fff6d8'); P.line([[x + rx * .2, y + hb + 43], [x + rx * .56, y + hb + 43]], 1); }
    if (has('photo')) { add('A photo of a better looking fish', 'A small picture frame.', rect(x + 6, y + hb + 18, x + 76, y + hb + 66), WHITE); P.shape(oval(x + 36, y + hb + 42, 18, 11), GOLD); P.shape(close([[x + 52, y + hb + 42], [x + 66, y + hb + 32], [x + 66, y + hb + 52]]), GOLD); }
  }
  /* ----- coiled snakes, ribbons and tubes ----- */
  function snake() {
    const n = O.coils || 3, tall = O.tall || 0, w = (O.tube ? 20 : 27) * (O.wide || 1), rx = 116 * (O.wide || 1), base = 400, hy = base - n * w * 1.5 - 60 - tall * 70, hx = 200;
    B = { x: 200, y: base - n * w, rx, ry: n * w }; H = { x: hx, y: hy, rx: has('hood') ? 46 : 52, ry: 46 };
    step(n > 2 ? 'Coils stacked up' : 'A curling body', 'Start at the bottom, one loop on top of another.');
    const coils = [];
    range(n).forEach(k => { const y = base - k * w * 1.55, q = rx * (1 - k * .13); P.shape(blob([[200 - q, y], [200 - q * .7, y - w], [200, y - w * 1.1], [200 + q * .7, y - w], [200 + q, y], [200 + q * .7, y + w], [200, y + w * 1.05], [200 - q * .7, y + w]], 8), main); coils.push([y, q]); });
    const top = coils[coils.length - 1], p = val('pat');
    if (p) { step(p === 'diamond' ? 'Diamonds' : 'Patches', 'Spaced along each coil.'); coils.forEach(([y, q], k) => [-.56, 0, .56].forEach(a => P.shape(p === 'diamond' ? close([[200 + a * q, y - w * .55], [217 + a * q, y], [200 + a * q, y + w * .55], [183 + a * q, y]]) : oval(200 + a * q + (k % 2) * 12, y, 17, w * .42), second, .7))); }
    if (has('rings')) { step('Rings round the tube', 'Curved lines.'); coils.forEach(([y, q]) => [-.66, -.33, 0, .33, .66].forEach(a => P.line(curve([[200 + a * q, y - w * .9], [208 + a * q, y], [200 + a * q, y + w * .9]]), 1))); }
    const tailEnd = [200 + rx + 34, base - 34];
    add('The tip of the tail', 'It pokes out at one side.', tube([[200 + rx * .7, base + 6], [200 + rx + 14, base], tailEnd], w * .55, 4), main);
    if (has('maraca')) { step('A maraca rattle', 'A round end with stripes.'); P.shape(oval(tailEnd[0] + 4, tailEnd[1] - 24, 22, 28, 20), '#f2b01e'); [-10, 6].forEach(d => P.line([[tailEnd[0] - 14, tailEnd[1] - 24 + d], [tailEnd[0] + 22, tailEnd[1] - 22 + d]], 2)); }
    if (has('plug')) { add('A wall plug', 'A box with two pins.', rect(tailEnd[0] - 14, tailEnd[1] - 40, tailEnd[0] + 20, tailEnd[1] - 8), '#f2f2f2'); [-6, 12].forEach(d => P.line([[tailEnd[0] + d, tailEnd[1] - 40], [tailEnd[0] + d, tailEnd[1] - 60]], 4)); }
    if (has('tag')) { add('A little label', 'A square on one end.', rect(tailEnd[0] - 6, tailEnd[1] - 36, tailEnd[0] + 30, tailEnd[1] - 12), WHITE); P.line([[tailEnd[0], tailEnd[1] - 24], [tailEnd[0] + 24, tailEnd[1] - 24]], .8); }
    if (has('nohead')) { add('A knot on top', 'The head is hiding in here somewhere.', blob([[154, base - n * w * 1.55], [170, base - n * w * 1.55 - 40], [230, base - n * w * 1.55 - 36], [248, base - n * w * 1.55], [200, base - n * w * 1.55 + 16]], 8), main); P.line(curve([[168, base - n * w * 1.55 - 30], [212, base - n * w * 1.55 - 6], [240, base - n * w * 1.55 - 26]]), 1.3); step('Two shy eyes peeking', 'Very small, between the loops.'); [-13, 13].forEach(d => { P.shape(oval(200 + d, base - n * w * 1.55 + w * .9, 8), WHITE); P.shape(oval(200 + d, base - n * w * 1.55 + w * .9, 3.5), INK); }); return; }
    if (has('hood')) add('A wide flared hood', 'Like a cape round the neck.', blob([[hx, hy - 58], [hx + 70, hy - 36], [hx + 86, hy + 26], [hx + 24, hy + 98], [hx - 24, hy + 98], [hx - 86, hy + 26], [hx - 70, hy - 36]], 8), main);
    add('The neck rising up', 'From the top coil to the head.', tube([[212, top[0] - 6], [224, (top[0] + hy) / 2], [hx, hy + 20]], w * .9, w * .8), main);
    add('A pale front', 'A long stripe down the neck.', tube([[210, top[0] - 6], [220, (top[0] + hy) / 2], [hx, hy + 30]], w * .36), second);
    if (has('cave')) add('A fabric cave', 'A rocky arch round the bottom.', blob([[174 - rx, base + 34], [190 - rx, base - 66], [140, base - 40], [200, base - 66], [270, base - 36], [204 + rx, base - 70], [226 + rx, base + 34]], 6), second);
    hi = add('The head', 'A rounded shape on top of the neck.', oval(hx, hy, H.rx, H.ry), main);
    headBits(); face(hx, hy + 2, H.rx / 62); headTop();
    if (has('music')) { step('Music notes', 'A dot with a stick and flag.'); [[86, hy - 20], [318, hy + 24]].forEach(([x, y]) => { P.shape(oval(x, y + 26, 11, 8), INK); P.line([[x + 10, y + 24], [x + 10, y - 8], [x + 24, y + 2]], 2); }); }
    if (has('box')) { add('A shipping box', 'One of eleven.', rect(46, base - 16, 118, base + 40), '#c8a070'); P.line([[46, base], [118, base]], 1); }
  }
  /* ----- flying bugs and creepy crawlies ----- */
  function bug() {
    const W = O.wings, longb = has('longbody'), bx = 200, by = 312, rx = longb ? 46 : 82, ry = longb ? 96 : has('waist') ? 62 : 74, hr = 54;
    B = { x: bx, y: by, rx, ry }; H = { x: bx, y: by - ry - hr * .55 - (has('waist') ? 24 : 0), rx: hr, ry: hr * .9 };
    bi = add(has('shield') ? 'A shield shaped body' : 'The body', 'A rounded shape.', has('shield') ? blob([[bx - rx, by - ry], [bx + rx, by - ry], [bx + rx * .7, by + ry * .4], [bx, by + ry * 1.15], [bx - rx * .7, by + ry * .4]], 7) : oval(bx, by, rx, ry), main);
    if (has('waist')) behind(bi, 'A pinched waist', 'Very thin in the middle.', [tube([[bx, by - ry], [bx, H.y]], 9)], main);
    const wing = (pts, col) => both(e => P.under(bi, blob(pts.map(([a, b]) => [bx + e * a, by + b]), 7), col));
    if (W === 'bee') { step('Two little wings', 'Ovals on each side.'); wing([[40, -50], [120, -122], [160, -80], [70, -10]], '#d8f0fa'); }
    if (W === 'tiny') { step('Wings far too small', 'Two tiny ovals.'); wing([[60, -40], [98, -70], [108, -46], [74, -22]], '#d8f0fa'); }
    if (W === 'butterfly') { step('Big top wings', 'Like stained glass.'); wing([[30, -60], [112, -152], [182, -112], [156, -16], [50, -4]], main); step('Smaller bottom wings', 'Rounded.'); wing([[40, 0], [142, 4], [152, 76], [96, 104], [34, 44]], main); step('Veins and dots', 'Lines from the body, dots at the edge.'); both(e => { [[120, -120], [146, -66], [116, 66]].forEach(([a, b]) => P.line([[bx + e * rx, by + b * .25], [bx + e * a, by + b]], 1.2)); [[156, -108], [166, -80], [140, -130], [134, 82], [116, 92]].forEach(([a, b]) => P.shape(oval(bx + e * a, by + b, 6), WHITE, .6)); }); }
    if (W === 'moth') { step('Top wings', 'Wide and soft.'); wing([[30, -56], [130, -128], [176, -90], [120, -12]], animal === 'Cicada' ? second : main); step('Lower wings', 'Longer, trailing down.'); wing([[34, -6], [116, 10], [96, 60], [120, 140], [96, 146], [66, 70], [30, 40]], animal === 'Cicada' ? second : main); if (animal === 'Cicada') { step('Crinkles', 'Lines on the wings.'); both(e => [[150, -84], [130, -40], [96, 90]].forEach(([a, b]) => P.line([[bx + e * rx * .9, by], [bx + e * a, by + b]], .9))); } else both(e => P.shape(oval(bx + e * 116, by - 76, 13), second, .7)); }
    if (W === 'dragon') { step('Four long wings', 'Two on each side.'); wing([[20, -50], [170, -110], [186, -80], [40, -20]], '#f4c8e8'); wing([[20, -16], [176, -26], [178, 8], [30, 16]], '#c8e8fa'); }
    const legs = val('legs');
    step('Six legs', legs === 'jump' ? 'The back pair fold up high.' : 'Three on each side, with a bend.');
    both(e => [-.35, .15, .65].forEach((d, j) => { const y0 = by + d * ry, jump = legs === 'jump' && j === 2, path = jump ? [[rx * .8, y0 - by], [rx + 62, -ry * .8], [rx + 78, ry + 30]] : [[rx * .85, y0 - by], [rx + 34 + j * 6, y0 - by + 6], [rx + 40 + j * 10, y0 - by + 40]]; P.under(bi, tube(path.map(([a, b]) => [bx + e * a, by + b]), legs === 'thin' ? 2.5 : jump ? 10 : 6, legs === 'thin' ? 2 : 5), main); if (has('springs') && j === 2) P.line(range(16).map(k => [bx + e * (rx + 30) + (k % 2) * 14 - 7, by + k * 5]), 1.2); }));
    if (has('stripes')) { step('Stripes', 'Curved bands.'); [-.34, .12, .56].forEach(d => { const h = Math.sqrt(1 - d * d), h2 = Math.sqrt(Math.max(0, 1 - (d + .2) ** 2)); P.shape(close([...curve([[bx - rx * h, by + d * ry], [bx, by + (d + .1) * ry], [bx + rx * h, by + d * ry]]), ...curve([[bx + rx * h2, by + (d + .2) * ry], [bx, by + (d + .32) * ry], [bx - rx * h2, by + (d + .2) * ry]])]), second, .7); }); }
    if (W === 'shell') { step('Shiny wing cases', 'A line down the middle.'); P.line([[bx, by - ry * .95], [bx, by + ry * .95]], 1.3); P.line(curve([[bx - rx * .6, by - ry * .5], [bx - rx * .72, by], [bx - rx * .5, by + ry * .4]]), .8); }
    if (has('dots')) { step('Polka dot pockets', 'Three on each side.'); both(e => [[.44, -.45, 17], [.64, .08, 14], [.34, .52, 16]].forEach(([a, b, r]) => P.shape(oval(bx + e * a * rx, by + b * ry, r), second, .7))); }
    if (has('glow')) { add('A glowing rear end', 'A big bright bulb.', oval(bx, by + ry * .78, rx * .72, ry * .48), second); range(7).forEach(k => P.line([polar(bx, by + ry * .78, 100 + k * 27, rx * .95), polar(bx, by + ry * .78, 100 + k * 27, rx * 1.2)], .8)); }
    if (has('sweater')) { step('A knitted collar', 'Little upright lines.'); range(9).forEach(k => P.line([[bx - 40 + k * 10, by - ry * .82], [bx - 40 + k * 10, by - ry * .64]], .8)); }
    if (has('pollen')) { step('Pollen saddlebags', 'A bag on each side.'); both(e => P.shape(oval(bx + e * rx * .98, by + ry * .25, 24, 30), '#ff9a2a')); }
    const st = val('stinger'); if (has('stinger')) { add('A stinger', st === 'sharp' ? 'Very pointed.' : 'With a soft safety tip.', close([[bx - 14, by + ry * .92], [bx + 14, by + ry * .92], [bx, by + ry * 1.4]]), INK); if (!st) P.shape(oval(bx, by + ry * 1.42, 9), PINK); }
    if (has('claws')) { step('Little claws', 'Two on each side.'); both(e => P.shape(oval(bx + e * (rx + 46), by + ry * .1, 13), second)); }
    if (has('pompom')) add('A great big ball', 'Behind and below it.', close(bumps(bx, by + ry + 34, 74, 46, 16, .1)), second);
    hi = add('The head', val('head') === 'triangle' ? 'A triangle that can turn.' : 'On top of the body.', val('head') === 'triangle' ? blob([[bx - hr * 1.15, H.y - hr * .5], [bx, H.y - hr * .8], [bx + hr * 1.15, H.y - hr * .5], [bx, H.y + hr * .95]], 6) : oval(bx, H.y, H.rx, H.ry), W === 'butterfly' || W === 'moth' && animal !== 'Cicada' ? second : main);
    if (has('horn')) headBits();
    else { const fe = val('feelers'), fx = fe === 'long' ? 160 : 78, fy = H.y - H.ry - (fe === 'long' ? 10 : 56); behind(hi, fe === 'feather' ? 'Feathery feelers' : fe === 'long' ? 'Very long feelers' : 'Two feelers', 'Curving up and out.', both(e => tube([[bx + e * 20, H.y - H.ry * .7], [bx + e * (fe === 'long' ? 90 : 46), H.y - H.ry - 46], [bx + e * fx, fy]], 3, fe === 'feather' ? 9 : 3)), fe === 'feather' ? GOLD : main); both(e => P.shape(oval(bx + e * fx, fy, 8), main)); }
    if (val('eye') === 'wrap') { add('Wraparound eyes', 'Like big sunglasses.', blob([[bx - hr * 1.2, H.y - 18], [bx, H.y - 26], [bx + hr * 1.2, H.y - 18], [bx + 36, H.y + 8], [bx, H.y - 4], [bx - 36, H.y + 8]], 7), '#3a3a55'); P.line([[bx - 40, H.y - 14], [bx - 18, H.y - 16]], 2); mouth(bx, H.y + 22, 26); }
    else { if (dark || W === 'butterfly' || W === 'moth') { step('Pale circles for the eyes', 'So they show up.'); both(e => P.shape(oval(bx + e * 21, H.y - 10, 19), WHITE, .7)); } if (has('jaws')) add('Orange cone jaws', 'Two little cones.', close([[bx - 20, H.y + 18], [bx + 20, H.y + 18], [bx + 8, H.y + 58], [bx, H.y + 32], [bx - 8, H.y + 58]]), second); face(bx, H.y + 4, .82); }
    if (has('rub')) { step('Hands rubbing together', 'Two little mitts in front.'); both(e => P.shape(oval(bx + e * 12, by - ry * .42, 14, 20, e * 30), '#8a8a9a')); }
    if (has('coat')) { step('Tuxedo tails', 'Two long points.'); both(e => P.shape(close([[bx + e * 14, by], [bx + e * rx * .7, by - 10], [bx + e * rx * .55, by + ry * 1.3]]), second)); }
    if (has('violin')) { add('A tiny violin', 'A figure eight with a neck.', blob([[bx + 24, by - 6], [bx + 60, by - 14], [bx + 50, by + 12], [bx + 66, by + 40], [bx + 30, by + 46], [bx + 36, by + 18]], 7), '#c8742c'); P.line([[bx + 44, by - 8], [bx + 44, by - 46]], 3); P.line([[bx + 4, by + 34], [bx + 94, by + 6]], 1.4); }
    if (has('bigleaf')) { add('A leaf ten times too big', 'It covers nearly everything.', blob([[bx - 12, by + 66], [bx - 156, by - 30], [bx - 100, by - 176], [bx + 20, by - 236], [bx + 136, by - 154], [bx + 152, by - 20], [bx + 20, by + 62]], 8), second); step('Veins on the leaf', 'One down the middle, more out to the sides.'); P.line(curve([[bx, by + 60], [bx + 4, by - 90], [bx + 18, by - 226]]), 1.6); [-20, -90, -156].forEach(d => both(e => P.line(curve([[bx + 3, by + d], [bx + e * 56, by + d - 28], [bx + e * 110, by + d - 40]]), 1))); step('Eyes peeking out', 'The ant is under there.'); both(e => { P.shape(oval(bx + e * 18, by + 26, 13), WHITE); P.shape(oval(bx + e * 18, by + 28, 6), INK); }); }
    if (has('suitcase')) { add('A tiny suitcase', 'A box with a handle.', rect(bx + rx + 40, by + 46, bx + rx + 100, by + 92), '#a86a3a'); P.line([[bx + rx + 58, by + 46], [bx + rx + 58, by + 32], [bx + rx + 82, by + 32], [bx + rx + 82, by + 46]], 2); }
    if (has('soda')) { add('A soda can', 'A tall tin with a band.', rect(bx + rx + 42, by + 26, bx + rx + 86, by + 100), RED); P.line([[bx + rx + 42, by + 52], [bx + rx + 86, by + 52]], 1); }
    if (has('block')) add('A wooden block', 'With a bite out of it.', blob([[bx + rx + 30, by + 40], [bx + rx + 66, by + 40], [bx + rx + 72, by + 62], [bx + rx + 100, by + 56], [bx + rx + 100, by + 100], [bx + rx + 30, by + 100]], 4), '#c89a62');
    if (has('molt')) add('A crunchy old skin', 'An empty shape beside it.', oval(bx - rx - 56, by + 72, 30, 40, -20), '#d8c8a0');
    if (has('crib')) { add('A crib to keep it away from', 'A rail with bars.', rect(70, by + ry + 56, 330, by + ry + 68), '#d8b890'); range(7).forEach(k => P.line([[88 + k * 38, by + ry + 68], [88 + k * 38, by + ry + 110]], 3)); }
  }

  /* ----- the odd ones ----- */
  function spider() {
    const bx = 200, by = 262, tiny = has('tiny'), rx = tiny ? 32 : 82, ry = tiny ? 34 : 72, longl = O.legs === 'long';
    B = { x: bx, y: by, rx, ry }; H = { x: bx, y: by - ry * .1, rx, ry };
    bi = add(tiny ? 'A body like a raisin' : 'A round body', tiny ? 'Very small, in the middle.' : 'A big soft circle.', has('fuzz') ? close(bumps(bx, by, rx, ry, 22, .09)) : oval(bx, by, rx, ry), main);
    step('Eight legs', longl ? 'Very long and very thin.' : 'Four on each side.');
    both(e => [0, 1, 2, 3].forEach(j => { const y = by - ry * .35 + j * ry * .28, path = longl ? [[rx * .8, y - by], [rx + 70 + j * 16, -150 + j * 44], [rx + 100 + j * 24, -20 + j * 46]] : [[rx * .85, y - by], [rx + 46 + j * 4, -46 + j * 34], [rx + 58 + j * 2, -4 + j * 40]]; P.under(bi, tube(path.map(([a, b]) => [bx + e * a, by + b]), longl ? 3 : 12, longl ? 2.5 : 10), main); if (has('toes')) P.shape(oval(bx + e * path[2][0], by + path[2][1] + 4, 11, 9), PINK, .7); }));
    if (has('highfive')) { step('Both hands up for a high five', 'Two arms reaching high.'); both(e => P.shape(tube([[bx + e * 40, by + 30], [bx + e * 130, by - 30], [bx + e * 138, by - 98]], 12, 14), main)); }
    if (has('hourglass')) add('A red hourglass', 'Two triangles.', close([[bx - 18, by + 16], [bx + 18, by + 16], [bx + 3, by + 40], [bx + 18, by + 62], [bx - 18, by + 62], [bx - 3, by + 40]]), second);
    if (val('eyes') === 'eight') { step('Eight sequin eyes', 'Two big ones and six small.'); both(e => { P.shape(oval(bx + e * 20, by - 16, 15), WHITE); P.shape(oval(bx + e * 20, by - 14, 7), INK); [[46, -28, 8], [14, -46, 7], [40, -4, 6]].forEach(([a, b, r]) => P.shape(oval(bx + e * a, by + b, r), WHITE, .7)); }); mouth(bx, by + 18, 30); }
    else if (val('eyes') === 'jump') { step('Two giant front eyes', 'With a big shine.'); both(e => { P.shape(oval(bx + e * 30, by - 12, 28), WHITE); P.shape(oval(bx + e * 30, by - 10, 19), INK); P.wash(oval(bx + e * 30 + 7, by - 18, 6), WHITE); }); step('Six spare eyes', 'Small dots above.'); [-56, -34, -12, 12, 34, 56].forEach(a => P.shape(oval(bx + a, by - 50 + Math.abs(a) * .12, 6), WHITE, .6)); mouth(bx, by + 30, 28); step('Fuzzy cheeks', 'One under each big eye.'); both(e => P.shape(oval(bx + e * 50, by + 24, 12, 8), PINK, .5)); }
    else { H.rx = 70; face(bx, by, tiny ? .5 : 1); }
    if (has('veil')) add('A tiny funeral veil', 'A soft net on top.', close([[bx - 56, by - ry + 30], [bx, by - ry - 34], [bx + 56, by - ry + 30], ...range(9).map(k => [bx + 56 - k * 14, by - ry + 22 + (k % 2) * 12])]), '#6a6a78');
    if (tiny) add('A very long thread', 'Hanging from the top.', tube([[bx, by - ry], [bx, 30]], 1.5), '#8a8a9a');
  }
  function scorpion() {
    B = { x: 200, y: 330, rx: 80, ry: 52 }; H = { x: 200, y: 312, rx: 60, ry: 44 };
    bi = add('The body', 'A wide oval.', oval(200, 330, 80, 52), main);
    behind(bi, 'Little legs', 'Four on each side.', [-1, 1].flatMap(e => [0, 1, 2, 3].map(j => tube([[200 + e * 60, 306 + j * 16], [200 + e * 112, 318 + j * 20], [200 + e * 122, 348 + j * 22]], 7, 5))), main);
    step('A tail curled like a question mark', 'Round segments going up and over.'); [[236, 296, 30], [262, 254, 27], [272, 208, 24], [258, 168, 22], [226, 148, 20]].forEach(([x, y, r]) => P.under(bi, oval(x, y, r), main));
    add('The sting', 'A sharp point at the end.', blob([[214, 134], [184, 150], [190, 188], [204, 160], [224, 156]], 6), second);
    step('Pincers like oven mitts', 'An arm, then a claw with a slot.'); both(e => { P.shape(tube([[200 + e * 56, 330], [200 + e * 122, 300], [200 + e * 122, 262]], 14), main); P.shape(blob([[200 + e * 100, 276], [200 + e * 92, 220], [200 + e * 118, 196], [200 + e * 122, 232], [200 + e * 136, 200], [200 + e * 162, 230], [200 + e * 146, 274]], 7), main); });
    face(200, 328, .8);
  }
  function stick() {
    B = { x: 200, y: 260, rx: 20, ry: 160 }; H = { x: 200, y: 140, rx: 30, ry: 30 };
    bi = add('A stick', 'One long thin shape with a kink.', tube([[176, 424], [204, 300], [196, 190], [212, 74]], 14, 11), main);
    step('Twigs that might be legs', 'Short forks.'); [[[200, 340], [268, 306], [296, 326]], [[204, 290], [140, 256], [124, 222]], [[198, 232], [256, 196], [262, 160]], [[198, 188], [142, 166], [110, 176]], [[206, 128], [250, 104]]].forEach(p => P.under(bi, tube(p, 6, 3), main));
    add('A leaf', 'One small leaf, to confuse you.', blob([[262, 160], [296, 132], [312, 100], [278, 118]], 7), '#8cc84a');
    step('The eyes', 'Keep looking.'); both(e => { P.shape(oval(203 + e * 9, 106, 8), WHITE); P.shape(oval(203 + e * 9, 107, 3.5), INK); });
    step('Bark lines', 'Short dashes.'); [360, 330, 270, 216, 160].forEach(y => P.line([[194, y], [200, y - 18]], 1));
  }
  function many() {
    const n = O.seg || 10, cat = animal === 'Caterpillar', pts = range(n).map(k => [330 - k * (260 / (n - 1)), 300 + Math.sin(k * .8) * 46]), head = pts[n - 1];
    step(cat ? 'Stuffed segments' : 'A chain of segments', 'Circles that overlap, like a zip.');
    let first; pts.slice(0, -1).forEach(([x, y], k) => { P.shape(oval(x, y, 27), cat && k % 2 ? second : main); first ||= P.last(); });
    step(has('quilt') ? 'Soft little legs' : cat ? 'Legs' : 'A great many legs', 'A pair on every segment.'); pts.slice(0, -1).forEach(([x, y]) => [-1, 1].forEach(e => P.under(first, tube([[x, y + e * 18], [x - 6, y + e * 44], [x - 14, y + e * 52]], 4, 3), cat ? main : second)));
    if (cat) { step('Mismatched shoes', 'Every one a different colour.'); const C = [RED, '#3a9fe8', GOLD, '#b778d8', '#5ac84a', PINK, '#ff9a2a', WHITE]; pts.slice(0, -1).forEach(([x, y], k) => P.shape(oval(x - 18, y + 55, 14, 8), C[k % C.length], .7)); }
    if (has('quilt')) { step('Quilted stitches', 'A line across each segment.'); pts.slice(0, -1).forEach(([x, y]) => P.line([[x - 14, y - 14], [x + 14, y + 14]], .7)); }
    B = { x: head[0], y: head[1], rx: 46, ry: 44 }; H = { ...B };
    hi = add('The head', 'A bigger circle at the front.', oval(head[0], head[1], 46, 44), main);
    behind(hi, 'Feelers', 'Curving forward.', both(e => tube([[head[0] + e * 16, head[1] - 34], [head[0] + e * 34 - 20, head[1] - 88], [head[0] + e * 54 - 34, head[1] - 92]], 3)), main);
    face(head[0], head[1] + 2, .66);
    if (cat) { step('Leaf crumbs', 'Little bits round the mouth.'); [[-40, 26], [-24, 46], [6, 52], [30, 42], [44, 20]].forEach(([a, b]) => P.shape(oval(head[0] + a, head[1] + b, 8, 5, a), '#3f9a3a', .6)); }
    if (has('label')) { add('A label that says one hundred', 'A card on a string.', rect(288, 372, 346, 404), WHITE); P.line([[304, 380], [304, 396]], 2); P.shape(oval(318, 388, 6, 9), WHITE); P.shape(oval(334, 388, 6, 9), WHITE); }
  }
  function coil() {
    const cx = 200, cy = 280;
    step('A rolled up whip', 'A thick round shape first.').shape(oval(cx, cy, 146), main);
    step('Wind the spiral', 'From the middle outwards.').line(range(150).map(k => polar(cx, cy, k * 7, 12 + k * .86)), 1.6);
    step('Segments', 'Short lines across the spiral.'); for (let k = 14; k < 150; k += 4) P.line([polar(cx, cy, k * 7, 12 + k * .86 - 26 * Math.min(1, k / 40)), polar(cx, cy, k * 7, 12 + k * .86)], .8);
    step('A fringe of tiny legs', 'All round the outside.'); range(48).forEach(k => P.line([polar(cx, cy, k * 7.5, 146), polar(cx, cy, k * 7.5 + 4, 164)], 2));
    B = { x: cx + 100, y: 160, rx: 50, ry: 46 }; H = { ...B };
    hi = add('The head', 'At the end of the whip.', oval(B.x, B.y, 50, 46), '#3a3a48');
    behind(hi, 'Two feelers', 'Curving up.', both(e => tube([[B.x + e * 18, B.y - 36], [B.x + e * 40, B.y - 82]], 3, 6)), second);
    step('Pale circles for the eyes', 'So they show up.'); both(e => P.shape(oval(B.x + e * 17, B.y - 8, 15), WHITE, .7)); add('A pale patch for the mouth', 'So the smile shows.', oval(B.x, B.y + 24, 24, 14), second); face(B.x, B.y + 4, .7);
  }
  function crab() {
    const k = O.kind, lob = k === 'lobster', mantis = k === 'mantis', sp = k === 'spider', bx = 200, by = lob || mantis ? 300 : sp ? 240 : 310, rx = lob || mantis ? 62 : sp ? 62 : 108, ry = lob || mantis ? 92 : sp ? 58 : 68;
    B = { x: bx, y: by, rx, ry }; H = { x: bx, y: by - ry * .2, rx: Math.min(70, rx), ry: ry * .7 };
    if (k === 'hermit') { add('A swappable home', 'A spiral shell on its back.', blob([[bx - 60, by - 20], [bx - 40, by - 130], [bx + 60, by - 180], [bx + 140, by - 110], [bx + 130, by], [bx + 40, by + 20]], 8), second); P.line(range(60).map(j => polar(bx + 50, by - 90, j * 20, j * 1.1)), 1); }
    bi = add('The body', lob || mantis ? 'A long rounded shape.' : 'Wide as a dinner plate.', oval(bx, by, rx, ry), main);
    behind(bi, sp ? 'Legs like a patio umbrella' : 'Walking legs', sp ? 'Very long, with two bends.' : 'Bent, pointed at the ends.', [-1, 1].flatMap(e => (sp ? [0, 1, 2, 3] : [0, 1, 2]).map(j => tube((sp ? [[30, -10 + j * 14], [100 + j * 14, -130 + j * 40], [150 + j * 14, 60 + j * 22]] : [[rx * .8, j * 24 - 6], [rx + 44, j * 30 - 4], [rx + 54, j * 34 + 40]]).map(([a, b]) => [bx + e * a, by + b]), sp ? 7 : 10, sp ? 3 : 4))), main);
    if (lob) behind(bi, 'A fan tail', 'Spreading flaps.', [-30, 0, 30].map(a => oval(bx + a * 1.4, by + ry + 20, 24, 40, -a)), main);
    step(mantis ? 'Boxing gloves on springs' : lob ? 'Two oven mitt claws' : 'Two claws', 'An arm, then the claw.'); both(e => { const s = has('bigclaw') && e > 0 ? 1.35 : sp ? .6 : 1, X = bx + e * (rx + 34), Y = by - ry * .7 - 30; P.shape(tube([[bx + e * rx * .7, by - 10], [bx + e * (rx + 40), by - 24], [X, Y + 20]], 13 * (sp ? .6 : 1)), main); if (mantis) P.shape(oval(X, Y, 30, 27), second); else P.shape(blob([[X - 26 * s, Y + 26], [X - 34 * s, Y - 24 * s], [X - 6 * s, Y - 54 * s], [X - 2 * s, Y - 8], [X + 12 * s, Y - 52 * s], [X + 34 * s, Y - 16 * s], [X + 24 * s, Y + 26]], 7), main); if (has('bands')) P.shape(rect(X - 24 * s, Y + 2, X + 24 * s, Y + 16), second, .8); });
    if (mantis) { step('Every colour of stripes', 'Bands down the body.'); [['#ffd34d', -.45], ['#3a7fe0', -.05], ['#ff8a2a', .35], ['#8a5ad0', .7]].forEach(([c, d]) => P.shape(oval(bx, by + d * ry, rx * Math.sqrt(1 - d * d) * .95, 9), c, .6)); }
    if (lob) { step('Tail segments', 'Curves across the body.'); [.2, .45, .7].forEach(d => P.line(curve([[bx - rx * .8, by + d * ry], [bx, by + (d + .1) * ry], [bx + rx * .8, by + d * ry]]), 1)); }
    if (has('stalks') || lob) { step('Eyes on stalks', 'Two sticks with round eyes.'); both(e => { P.shape(tube([[bx + e * 20, by - ry * .7], [bx + e * 30, by - ry - 44]], 6), main); P.shape(oval(bx + e * 30, by - ry - 52, 19), WHITE); P.shape(oval(bx + e * 30, by - ry - 50, 9), INK); }); mouth(bx, by - ry * .1, 32); if (lob) { step('Long feelers', 'Sweeping out to the sides.'); both(e => P.line(curve([[bx + e * 10, by - ry * .9], [bx + e * 90, by - ry - 110], [bx + e * 150, by - ry - 80]]), 2)); } }
    else face(bx, by - ry * .1, .9);
    if (has('coconut')) { add('A coconut in a big hug', 'A hairy brown ball.', oval(bx, by + 40, 46, 44), '#8a5a36'); [-16, 0, 16].forEach(d => P.dot(bx + d, by + 24, 5)); [-22, 0, 22].forEach(d => P.line([[bx + d, by + 46], [bx + d + 6, by + 62]], 1)); }
  }
  function shrimp() {
    B = { x: 200, y: 250, rx: 80, ry: 100 }; H = { x: 182, y: 180, rx: 56, ry: 52 };
    bi = add('A body like a comma', 'A fat curve that tucks under.', blob([[150, 150], [214, 130], [276, 170], [292, 250], [250, 320], [190, 344], [178, 318], [222, 290], [234, 244], [214, 214], [160, 214], [132, 186]], 7), main);
    step('Segments', 'Curved lines across the back.'); [[[222, 134], [206, 196]], [[262, 160], [222, 216]], [[290, 214], [236, 240]], [[286, 268], [230, 270]], [[254, 316], [218, 292]]].forEach(([a, b]) => P.line(curve([a, [(a[0] + b[0]) / 2 + 8, (a[1] + b[1]) / 2 - 4], b]), 1));
    behind(bi, 'A tail fan', 'Three flaps.', [-25, 10, 45].map(a => oval(176 + a * .3, 346 + a * .5, 34, 15, a)), second);
    behind(bi, 'Little legs', 'A row underneath.', [0, 1, 2, 3].map(j => tube([[188 + j * 14, 206 + j * 24], [152 + j * 16, 240 + j * 26]], 6, 3)), second);
    step('Very long feelers', 'Sweeping curves.'); P.line(curve([[146, 164], [100, 80], [190, 50], [300, 70]]), 2); P.line(curve([[140, 178], [70, 140], [80, 70]]), 2);
    face(170, 176, .72);
    if (has('clear')) { step('Its insides showing through', 'A soft line down the middle.'); P.line(curve([[196, 168], [252, 196], [262, 258], [222, 310]]), 1.4); }
    if (has('glass')) { add('A cocktail glass', 'A wide cup, a stem and a foot.', close([[112, 268], [308, 268], [218, 362], [202, 362]]), '#d8f0fa'); P.shape(rect(205, 362, 215, 424), '#d8f0fa'); P.shape(oval(210, 428, 58, 10), '#d8f0fa'); P.line([[124, 280], [296, 280]], .8); }
  }
  function octo() {
    const tall = has('tall'), big = has('bighead'), shell = has('shellspiral'), y = tall ? 190 : 220, rx = big ? 108 : tall ? 70 : 86, ry = tall ? 128 : big ? 104 : 88;
    B = { x: 200, y, rx, ry }; H = { x: 200, y: y + 18, rx: Math.min(74, rx), ry: ry * .7 };
    bi = add(shell ? 'A spiral shell' : 'A great big head', shell ? 'A round shell first.' : 'A dome like a balloon.', shell ? oval(214, 196, 110) : oval(200, y, rx, ry), main);
    let root = bi;
    if (shell) { P.line(range(100).map(k => polar(226, 190, k * 12, 4 + k)), 1.4); step('Stripes on the shell', 'Curved wedges.'); [-70, -20, 30, 80].forEach(a => P.shape(close([polar(226, 190, a, 40), polar(214, 196, a - 9, 108), polar(214, 196, a + 9, 108)]), second, .8)); root = add('The face hood', 'A soft shape at the front.', oval(178, 300, 74, 54), '#e8b890'); H = { x: 178, y: 298, rx: 60, ry: 46 }; }
    const base = shell ? 336 : y + ry - 16, count = has('many') ? 12 : tall ? 10 : 8;
    behind(root, has('many') ? 'A crowd of noodle arms' : 'The arms', 'Each one curls at the end.', range(count).map(k => { const t = k / (count - 1) * 2 - 1, x = 200 + t * rx * .8 - (shell ? 22 : 0), side = t < 0 ? -1 : 1, len = tall ? 130 : has('many') ? 72 : 100; return tube([[x, base - 30], [x + t * 50, base + len * .5], [x + t * 80 + side * 10, base + len * (.95 - Math.abs(t) * .2)], [x + t * 80 + side * 34, base + len * (.8 - Math.abs(t) * .25)]], has('many') ? 8 : 15, 4); }), shell ? second : main);
    if (has('cloak')) { behind(bi, 'A velvet cloak', 'A wide cape with points.', [close([[200, y], [318, y + 40], [346, y + 200], [300, y + 160], [262, y + 214], [200, y + 168], [138, y + 214], [100, y + 160], [54, y + 200], [82, y + 40]])], main); step('Ears like little fins', 'One each side.'); both(e => P.under(bi, oval(200 + e * rx * .95, y - ry * .5, 34, 17, -e * 30), main)); }
    if (has('skirt')) add('A ruffled skirt', 'A frill round the middle.', close(bumps(200, y + ry * .72, rx * 1.12, 26, 16, .3)), second);
    if (has('spikes')) behind(bi, 'Fluffy spikes', 'Soft points all round.', [close(zig(200, y, rx * 1.1, ry * 1.1, 18, .18))], main);
    if (!shell && !has('skirt')) { step('Suckers', 'Little circles under the head.'); range(7).forEach(k => P.shape(oval(200 - rx * .66 + k * rx * .22, y + ry * .78, 7), second, .6)); }
    face(H.x, H.y, Math.min(1.1, H.rx / 66));
    if (has('squint')) { step('A squint', 'A line across the top of the eyes.'); P.line([[H.x - 42, H.y - 24], [H.x + 42, H.y - 24]], 2.4); }
    if (has('pat')) { step('Colour changing bands', 'Wavy lines.'); [-.6, -.42].forEach(d => P.line(range(25).map(k => [200 - rx * .66 + k * rx * .055, y + d * ry + Math.sin(k * .8) * 7]), 1.2)); }
    if (has('objects')) { step('A small object in each arm', 'A cup, a ball, a key and a star.'); P.shape(rect(52, base + 56, 82, base + 88), '#3a9fe8'); P.line(curve([[82, base + 62], [94, base + 70], [82, base + 78]]), 2); P.shape(oval(330, base + 76, 18), RED); P.shape(star(112, base + 116, 18), GOLD); P.shape(oval(288, base + 112, 9), '#c8ced8'); P.line([[296, base + 112], [318, base + 112], [318, base + 122]], 3); }
    if (has('hearts')) { step('Three felt hearts', 'Two bumps and a point.'); [[150, y - ry * .55], [200, y - ry * .68], [250, y - ry * .55]].forEach(([x, Y]) => P.shape(M(HEART, x, Y, 1.5), PINK, .7)); }
  }
  function ray() {
    const manta = O.kind === 'manta', s = manta ? 1.15 : .95, T2 = p => p.map(([a, b]) => [200 + a * s, 240 + b * s]);
    B = { x: 200, y: 250, rx: 110, ry: 80 }; H = { x: 200, y: 224, rx: 56, ry: 44 };
    bi = add(manta ? 'A wide black cape' : 'A wide flat pancake', 'Like a kite with soft corners.', T2(manta ? blob([[0, -74], [62, -54], [170, -22], [100, 14], [36, 70], [0, 76], [-36, 70], [-100, 14], [-170, -22], [-62, -54]], 8) : blob([[0, -96], [72, -60], [128, 0], [70, 52], [0, 74], [-70, 52], [-128, 0], [-72, -60]], 8)), main);
    behind(bi, 'A long thin tail', 'One curve.', [tube(T2([[0, 60], [4, 130], [30, 175], [60, 186]]), 10, 2)], main);
    if (has('barb')) add('A floppy felt barb', 'A small point on the tail.', close(T2([[26, 160], [62, 148], [42, 176]])), second);
    if (has('scrolls')) { step('Two curled scrolls', 'Where a face should be.'); both(e => { P.shape(T2(blob([[e * 18, -66], [e * 58, -112], [e * 66, -78], [e * 44, -56]], 7)), main); P.line(T2(range(30).map(k => { const q = polar(0, 0, e * k * 18, 12 - k * .35); return [e * 50 + q[0], -90 + q[1]]; })), 1); }); }
    add('A pale tummy', 'An oval in the middle.', oval(200, 262, 66 * s, 36 * s), second);
    if (has('freckles')) { step('Freckles', 'Small dots.'); [[-30, 0], [-12, 14], [10, -4], [28, 12], [-20, 24], [20, 28], [0, 8]].forEach(([a, b]) => P.dot(200 + a, 262 + b, 4)); }
    if (val('eye') === 'top') { step('Eyes on top', 'They stick up above the head.'); both(e => { P.shape(oval(200 + e * 30, 250 - 96 * s, 17), WHITE); P.shape(oval(200 + e * 30, 248 - 96 * s, 8), INK); }); mouth(200, 224, 40); }
    else face(200, 214, .9);
  }
  function turtle() {
    B = { x: 200, y: 280, rx: 118, ry: 96 }; H = { x: 200, y: 160, rx: 52, ry: 48 };
    bi = add('A domed shell', 'A big oval.', has('spikes') ? close(zig(200, 280, 118, 96, 18, .14)) : oval(200, 280, 118, 96), second);
    step('A shell pattern', 'A middle shape, then lines to the edge.'); const hex = range(7).map(k => polar(200, 282, k * 60 + 30, 46)); P.line(hex, 1.2); hex.slice(0, 6).forEach(([x, y], k) => P.line([[x, y], polar(200, 282, k * 60 + 30, 92)], 1));
    if (has('wrinkle')) { behind(bi, 'A wrinkled neck', 'Two lines up to the head.', [tube([[200, 214], [200, 172]], 30)], main); }
    behind(bi, has('flip') ? 'Big leafy flippers' : 'Four stumpy legs', 'One at each corner.', [-1, 1].flatMap(e => has('flip') ? [blob([[200 + e * 70, 220], [200 + e * 180, 200], [200 + e * 190, 236], [200 + e * 100, 290]], 7), blob([[200 + e * 74, 330], [200 + e * 148, 392], [200 + e * 108, 408], [200 + e * 46, 362]], 7)] : [oval(200 + e * 106, 232, 30, 40, e * 55), oval(200 + e * 82, 366, 32, 40, -e * 30)]), main);
    if (val('tail') === 'saw') behind(bi, 'A tail like a saw', 'Zigzag edges.', [close([[182, 366], [190, 392], [176, 398], [194, 410], [184, 420], [200, 448], [216, 420], [206, 410], [224, 398], [210, 392], [218, 366]])], main);
    else behind(bi, 'A tiny tail', 'A short point.', [close([[186, 370], [200, 412], [214, 370]])], main);
    hi = add('The head', 'A round head at the top.', oval(200, 160, 52, 48), main);
    if (val('beak') === 'hooked') { eyes(200, 148, 22, 11); add('A hooked beak', 'Curving down to a point.', blob([[176, 164], [224, 164], [214, 192], [202, 214], [196, 196], [186, 190]], 6), '#d8c078'); }
    else face(200, 162, .75);
    if (has('barnacles')) { step('Barnacle buttons', 'Little circles on the shell.'); [[130, 250], [262, 326], [146, 330]].forEach(([x, y]) => { P.shape(oval(x, y, 15), '#e8dcc0'); P.shape(oval(x, y, 5), '#8a7a60'); }); }
    if (has('blanket')) { add('A knitted blanket', 'A square with a fringe.', blob([[128, 230], [200, 208], [272, 230], [280, 300], [200, 316], [120, 300]], 6), '#e8708a'); [236, 262, 288].forEach(y => P.line(range(29).map(k => [132 + k * 5, y + (k % 2) * 7]), .9)); }
    if (has('magnet')) add('A magnet in the jaw', 'A little horseshoe shape.', tube([[252, 176], [252, 204], [272, 214], [290, 200], [290, 176]], 8), RED);
  }
  function snail() {
    B = { x: 240, y: 262, rx: 96, ry: 96 }; H = { x: 110, y: 290, rx: 50, ry: 46 };
    if (has('trail')) add('A ribbon of glitter slime', 'A flat strip along the floor.', blob([[60, 396], [200, 388], [330, 398], [392, 386], [390, 412], [330, 420], [200, 412], [60, 414]], 6), '#b8e8f8');
    bi = add('The long soft foot', 'Flat along the bottom.', blob([[70, 394], [78, 320], [110, 300], [150, 340], [220, 366], [330, 372], [358, 396], [220, 402]], 8), main);
    add('A spiral shell backpack', 'A big circle on its back.', oval(248, 268, 100), second); P.line(range(90).map(k => polar(248, 268, k * 13, 4 + k)), 1.5);
    step('Eyes on springy stalks', 'Two sticks with round eyes.'); both(e => { P.shape(tube([[104 + e * 14, 300], [104 + e * 40, 210]], 7, 5), main); P.shape(oval(104 + e * 40, 196, 22), WHITE); P.shape(oval(102 + e * 40, 198, 10), INK); });
    mouth(104, 340, 30);
  }
  function slug() {
    B = { x: 200, y: 330, rx: 130, ry: 56 }; H = { x: 126, y: 290, rx: 56, ry: 48 };
    const banana = has('banana'), leech = has('suckers');
    bi = add(banana ? 'A banana' : leech ? 'A teardrop body' : 'A lumpy tube', 'One long smooth shape.', banana ? blob([[62, 190], [84, 184], [104, 250], [168, 322], [262, 338], [338, 312], [352, 330], [268, 396], [150, 384], [78, 312]], 8) : leech ? blob([[60, 340], [110, 300], [220, 278], [320, 310], [352, 356], [300, 388], [180, 384], [90, 370]], 8) : blob([[58, 330], [92, 288], [200, 276], [320, 286], [352, 336], [320, 386], [200, 394], [86, 380]], 8), main);
    if (banana) { P.line(curve([[92, 230], [130, 326], [230, 372], [336, 328]]), 1.2); add('The stalk', 'A short dark end.', rect(58, 172, 86, 190), second); step('Just two eyes', 'They look at you.'); [[124, 290], [164, 334]].forEach(([x, y]) => { P.shape(oval(x, y, 17), WHITE); P.shape(oval(x + 3, y, 8), INK); }); return; }
    if (has('lumps')) { step('Lumps', 'Little bumps all over.'); [[190, 300], [240, 296], [290, 312], [310, 356], [250, 372], [190, 370]].forEach(([x, y], k) => P.shape(oval(x, y, 9 + k % 3 * 3), second, .7)); }
    if (leech) { step('A suction cup at each end', 'Two rings.'); [[66, 342], [346, 358]].forEach(([x, y]) => { P.shape(oval(x, y, 22, 28), second); P.shape(oval(x, y, 9, 13), '#6a6a4a'); }); P.line(curve([[150, 312], [220, 296], [300, 316]]), 2); face(150, 332, .7); return; }
    if (has('guts')) { step('Its insides on a string', 'A wiggly line with a blob.'); P.line(curve([[346, 330], [366, 270], [330, 240], [356, 200]]), 2); P.shape(close(bumps(360, 180, 24, 20, 7, .3)), PINK); }
    face(116, 330, .7);
  }
  function worm() {
    const rib = O.ribbon, path = rib ? [[80, 400], [330, 396], [330, 346], [90, 340], [90, 290], [320, 286], [320, 232], [200, 224], [196, 168]] : [[60, 396], [150, 408], [250, 374], [262, 300], [200, 250], [200, 180]];
    B = { x: 200, y: 330, rx: 100, ry: 80 }; H = { x: path[path.length - 1][0], y: path[path.length - 1][1] - 14, rx: 46, ry: 44 };
    bi = add(rib ? 'A long folded ribbon' : 'A long soft tube', rib ? 'Zigzag it back and forth.' : 'A wiggly S shape.', tube(path, rib ? 17 : 27), main);
    if (!rib) { step('Rings', 'Short curves across the body.'); const s = spline(path, 10); for (let j = 4; j < s.length - 6; j += 4) { const a = s[j - 1], b = s[j + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * 24, ny = (b[0] - a[0]) / l * 24; P.line([[s[j][0] + nx, s[j][1] + ny], [s[j][0] - nx, s[j][1] - ny]], .8); } }
    if (has('saddle')) add('A saddle', 'A thicker band round the middle.', oval(246, 340, 36, 27, -60), '#e8788a');
    if (has('raincoat')) { add('A tiny raincoat', 'A little cape with buttons.', close([[176, 196], [224, 196], [256, 300], [144, 300]]), second); [222, 248, 274].forEach(y => P.shape(oval(200, y, 5), WHITE, .7)); P.line([[200, 204], [200, 298]], .9); }
    hi = add('The end with the face', 'A rounded tip.', oval(H.x, H.y, H.rx, H.ry), main);
    if (has('raincoat')) add('A rain hat', 'A dome with a brim.', blob([[158, 150], [172, 112], [228, 112], [242, 150], [262, 160], [138, 160]], 7), second);
    if (has('hookmouth')) { eyes(H.x, H.y - 8, 17, 9); step('A wee hooked smile', 'Curl the end.'); P.line(curve([[H.x - 22, H.y + 12], [H.x, H.y + 26], [H.x + 22, H.y + 12], [H.x + 16, H.y + 6]]), 1.6); }
    else face(H.x, H.y + 2, .66);
  }
  function seahorse() {
    const leafy = has('leaves'), T2 = p => p.map(([a, b]) => [200 + a * 1.35, 250 + b * 1.35]);
    B = { x: 200, y: 250, rx: 60, ry: 100 }; H = { x: 200, y: 130, rx: 40, ry: 40 };
    hi = add('The head and trumpet nose', 'A round head with a long snout.', T2(blob([[-18, -100], [4, -126], [32, -112], [74, -100], [74, -86], [34, -82], [14, -68], [-12, -74]], 6)), main);
    bi = add('A curvy body and curly tail', 'An S shape, then curl the end.', T2(blob([[-14, -76], [-40, -40], [-30, 6], [-12, 44], [-18, 84], [-2, 114], [28, 116], [38, 94], [22, 82], [12, 94], [22, 100], [18, 104], [4, 92], [12, 66], [22, 40], [42, 4], [40, -38], [16, -70]], 7)), main);
    step('Tummy rings', 'Short curved lines.'); [[-52, 36], [-34, 40], [-16, 40], [4, 34], [24, 22]].forEach(([y, x]) => P.line(T2(curve([[x - 28, y - 3], [x - 14, y + 4], [x, y]], 6)), .8));
    if (leafy) { step('Leafy fins everywhere', 'Fluttery leaves all over.'); [[-26, -112, -50], [2, -134, 0], [-52, -48, -70], [-46, 0, -100], [52, -30, 70], [50, 20, 110], [-34, 70, -110], [40, 118, 130], [66, -116, 40], [-30, 108, -140]].forEach(([a, b, t]) => { const [x, y] = T2([[a, b]])[0]; P.shape(M(blob([[0, 14], [-15, -6], [-6, -14], [0, -34], [8, -14], [17, -4]], 5), x, y, 1.2, t), second); }); }
    else add('A fin on its back', 'A small fan.', T2(blob([[-37, -30], [-68, -34], [-72, 4], [-32, 6]], 6)), second);
    if (has('crown')) add('A tiny crown', 'Three points.', T2(close([[-14, -116], [-18, -142], [-2, -128], [6, -148], [14, -128], [28, -138], [20, -116]])), GOLD);
    if (has('pouch')) { add('A belly pouch', 'A round pocket.', T2(oval(20, 6, 27, 30)), second); step('Pom pom babies', 'Little fluffy circles.'); [[8, -6], [28, -2], [16, 14], [32, 18], [4, 22]].forEach(([a, b]) => { const [x, y] = T2([[a, b]])[0]; P.shape(oval(x, y, 10), '#fff2c0', .6); P.dot(x - 3, y - 1, 2); P.dot(x + 3, y - 1, 2); }); }
    const [ex, ey] = T2([[6, -102]])[0]; step('The eye', 'A circle with a dot.'); P.shape(oval(ex, ey, 14), WHITE); P.shape(oval(ex + 2, ey, 7), INK);
    step('A little smile', 'At the end of the nose.'); P.line(T2(curve([[54, -88], [66, -84], [74, -90]])), 1.2);
  }
  function barnacle() {
    B = { x: 200, y: 310, rx: 110, ry: 90 }; H = { x: 200, y: 322, rx: 70, ry: 54 };
    bi = add('A crusty little volcano', 'Wide at the bottom, open at the top.', close([[78, 402], [106, 328], [140, 240], [176, 252], [200, 236], [226, 252], [262, 238], [294, 330], [324, 402], [260, 412], [200, 404], [130, 412]]), main);
    behind(bi, 'Feathery hands waving', 'Fans coming out of the top.', [-1, 0, 1].map(e => tube([[200 + e * 18, 260], [200 + e * 52, 170], [200 + e * 88, 122]], 7, 3)), second);
    step('Feathers on the hands', 'Little strokes along each one.'); [-1, 0, 1].forEach(e => [.45, .65, .85, 1].forEach(t => { const x = 200 + e * (18 + 70 * t), y = 260 - 138 * t; P.line([[x - 22, y - 8], [x, y + 6], [x + 22, y - 8]], 1.2); }));
    step('Ridges', 'Lines running down.'); [[150, 270, 112, 396], [178, 280, 164, 390], [224, 280, 240, 390], [252, 268, 292, 396]].forEach(([a, b, c, d]) => P.line([[a, b], [c, d]], 1));
    face(200, 320, .9);
    add('A very strong magnet', 'A horseshoe underneath.', tube([[172, 418], [172, 446], [200, 458], [228, 446], [228, 418]], 11), RED);
  }
  function horseshoe() {
    B = { x: 200, y: 230, rx: 118, ry: 100 }; H = { x: 200, y: 230, rx: 70, ry: 60 };
    bi = add('A helmet shaped shell', 'A big dome with two back points.', blob([[200, 122], [294, 158], [326, 244], [336, 320], [280, 296], [200, 312], [120, 296], [64, 320], [74, 244], [106, 158]], 6), main);
    behind(bi, 'Ten secret legs', 'Five on each side.', [-1, 1].flatMap(e => [0, 1, 2, 3, 4].map(j => tube([[200 + e * (20 + j * 18), 290], [200 + e * (34 + j * 24), 344], [200 + e * (26 + j * 26), 366]], 6, 4))), second);
    add('A tail like a ruler', 'A long straight spike.', close([[188, 306], [212, 306], [204, 446], [196, 446]]), second); [330, 350, 370, 390, 410].forEach(y => P.line([[194, y], [202, y]], .9));
    step('Ridges on the shell', 'Curves following the edge.'); P.line(curve([[110, 260], [130, 180], [200, 152], [270, 180], [290, 260]]), 1.2); P.line(curve([[120, 282], [200, 262], [280, 282]]), 1.2);
    face(200, 222, .9);
  }
  function clam() {
    const k = O.kind, sc = k === 'scallop', oy = k === 'oyster';
    B = { x: 200, y: 280, rx: 130, ry: 110 }; H = { x: 200, y: 290, rx: 70, ry: 50 };
    const rim = (y, amp) => range(61).map(j => { const t = j / 60; return [62 + t * 276, y + Math.sin(Math.PI * t) * 26 + Math.sin(t * Math.PI * 12) * amp]; });
    add('The top shell', sc ? 'A fan with ridges.' : 'A wide dome with a wavy lip.', close([...range(61).map(j => { const a = (-90 + j * 3) * DEG, q = oy ? 1 + .09 * Math.sin(j * 1.7) : sc ? 1 + .05 * Math.abs(Math.sin(j / 60 * Math.PI * 11)) : 1; return [200 + Math.sin(a) * 138 * q, 262 - Math.cos(a) * 130 * q]; }), ...rim(262, k === 'giant' ? 14 : 4).reverse()]), main);
    step('Ridges on the shell', 'Lines fanning out.'); [-60, -36, -12, 12, 36, 60].forEach(a => P.line([polar(200, 300, a, 96), polar(200, 300, a, 162)], .9));
    add('The soft inside', 'Between the two shells.', blob([[72, 274], [200, 292], [328, 274], [322, 346], [200, 364], [78, 346]], 7), second);
    add('The bottom shell', 'A shallow bowl.', close([...rim(330, k === 'giant' ? 14 : 4), [322, 386], [260, 420], [140, 420], [78, 386]]), main);
    if (has('manyeyes')) { step('Lots of tiny blue eyes', 'All along the edge, looking at you.'); range(15).forEach(j => { const t = (j + .5) / 15, x = 74 + t * 252, y = 278 + Math.sin(Math.PI * t) * 26; P.shape(oval(x, y, 8), '#2f9fff', .7); P.dot(x, y, 3.5); }); face(200, 334, .7); }
    else { face(200, 314, .85); if (has('pearl')) { add('One pearl', 'A shiny ball.', oval(292, 322, 22), '#fdf8ff'); P.shape(oval(284, 314, 6), WHITE, .5); } }
  }
  function jelly() {
    const man = has('warning');
    B = { x: 200, y: 200, rx: 108, ry: 96 }; H = { x: 200, y: 200, rx: 66, ry: 50 };
    bi = add(man ? 'An inflatable party hat shape' : 'A satin umbrella', 'A dome with a wavy hem.', man ? blob([[88, 250], [112, 180], [176, 112], [228, 100], [272, 150], [314, 250], [200, 236]], 7) : close([...curve([[92, 250], [98, 162], [140, 110], [200, 96], [260, 110], [302, 162], [308, 250]]), ...range(37).map(k => [308 - k * 6, 250 + Math.abs(Math.sin(k / 36 * Math.PI * 6)) * 16])]), main);
    behind(bi, 'Curly ribbon tentacles', 'Let them hang and curl.', range(man ? 7 : 6).map(k => tube(range(9).map(j => [116 + k * (man ? 28 : 34) + Math.sin(j * 1.3 + k) * 13, 232 + j * (man ? 25 : 20)]), man ? 5 : 8, 3)), second);
    if (!man) { step('Shiny spots', 'Near the top.'); [[150, 140, 12], [246, 148, 15], [222, 122, 7]].forEach(([x, y, r]) => P.shape(oval(x, y, r), WHITE, .6)); }
    else { step('A crest along the top', 'A wavy line.'); P.line(range(30).map(k => [138 + k * 4.4, 150 - Math.sin(k / 29 * Math.PI) * 34 + (k % 2) * 9]), 1.2); add('A warning sign', 'A triangle with a mark. Do not touch.', close([[318, 330], [352, 392], [284, 392]]), GOLD); P.line([[318, 350], [318, 372]], 3); P.dot(318, 383, 4); face(206, 196, .8); }
  }
  function anemone() {
    B = { x: 200, y: 340, rx: 100, ry: 70 }; H = { x: 200, y: 342, rx: 70, ry: 48 };
    bi = add('A soft stumpy body', 'A wide bath mat shape.', blob([[108, 286], [200, 272], [292, 286], [306, 396], [328, 420], [200, 428], [72, 420], [94, 396]], 7), main);
    behind(bi, 'Lots of wiggly arms', 'They reach up and out.', range(13).map(k => { const t = k / 12 * 2 - 1; return tube([[200 + t * 76, 296], [200 + t * 130 + Math.sin(k * 2) * 12, 210 + t * t * 40], [200 + t * 152 + Math.sin(k) * 20, 150 + t * t * 90]], 12, 9); }), second);
    step('Little hands to hold', 'A round mitt on some of the ends.'); [0, 3, 6, 9, 12].forEach(k => { const t = k / 12 * 2 - 1; P.shape(oval(200 + t * 152 + Math.sin(k) * 20, 150 + t * t * 90, 16), second); });
    face(200, 344, .9);
  }
  function starfish() {
    B = { x: 200, y: 270, rx: 120, ry: 120 }; H = { x: 200, y: 262, rx: 60, ry: 50 };
    bi = add('Five plump arms', 'One arm is smaller than the rest.', blob(range(10).map(k => polar(200, 270, k * 36, k % 2 ? 74 : k === 4 ? 118 : 168)), 8), main);
    step('Bumps on each arm', 'Dots running out from the middle.'); [0, 2, 4, 6, 8].forEach(k => [.55, .72, .86].forEach(t => P.shape(oval(...polar(200, 270, k * 36, (k === 4 ? 118 : 168) * t), 7 * (1.3 - t * .6)), second, .6)));
    face(200, 260, 1);
    add('A stomach poking out to say hello', 'A soft blob at the bottom.', blob([[174, 326], [200, 318], [226, 326], [218, 354], [200, 366], [182, 354]], 7), PINK);
  }
  function vase() {
    B = { x: 200, y: 290, rx: 90, ry: 130 }; H = { x: 200, y: 290, rx: 60, ry: 60 };
    add('A lumpy vase', 'Wide, narrow, then wide again.', blob([[140, 120], [260, 120], [248, 190], [306, 280], [290, 390], [220, 418], [130, 408], [92, 340], [106, 260], [156, 196]], 8), main);
    add('The opening', 'An oval at the top.', oval(200, 124, 62, 20), second);
    step('Holes all over', 'Ovals of different sizes.'); [[160, 250, 18], [234, 232, 12], [252, 300, 22], [164, 330, 14], [210, 368, 17], [132, 300, 9], [206, 286, 8], [262, 370, 9], [190, 208, 10], [142, 376, 11]].forEach(([x, y, r]) => P.shape(oval(x, y, r, r * .8), second, .8));
    step('Sand at the bottom', 'A faint memory of low tide.'); P.line(curve([[60, 426], [130, 414], [200, 432], [280, 416], [344, 428]]), 1.4);
  }
  function trilobite() {
    B = { x: 200, y: 260, rx: 110, ry: 150 }; H = { x: 200, y: 160, rx: 80, ry: 46 };
    bi = add('A ribbed oval', 'Like a doormat.', oval(200, 262, 108, 156), main);
    behind(bi, 'Dozens of tiny feet', 'Short stubs all round the sides.', [-1, 1].flatMap(e => range(10).map(k => oval(200 + e * (98 + Math.sin((k + .5) / 10 * Math.PI) * 14), 170 + k * 22, 20, 8, e * 12))), second);
    add('The head shield', 'A half circle across the top.', close([...curve([[96, 214], [112, 136], [200, 106], [288, 136], [304, 214]]), ...curve([[304, 214], [200, 196], [96, 214]])]), second);
    step('Ribs', 'Curves across the body.'); range(8).forEach(k => { const y = 228 + k * 22, h = Math.sqrt(Math.max(0, 1 - ((y - 262) / 156) ** 2)) * 106; P.line(curve([[200 - h, y], [200, y + 14], [200 + h, y]]), 1.2); }); P.line([[176, 206], [178, 408]], 1); P.line([[224, 206], [222, 408]], 1);
    step('Bead eyes', 'Two shiny beads.'); both(e => { P.shape(oval(200 + e * 44, 152, 18), WHITE); P.shape(oval(200 + e * 44, 154, 10), INK); P.wash(oval(203 + e * 44, 150, 3), WHITE); }); mouth(200, 176, 24);
  }
  function anomalo() {
    B = { x: 200, y: 280, rx: 66, ry: 110 }; H = { x: 200, y: 200, rx: 66, ry: 56 };
    bi = add('A long body', 'Round at the top, narrow at the bottom.', blob([[200, 140], [262, 190], [252, 300], [214, 390], [186, 390], [148, 300], [138, 190]], 8), main);
    behind(bi, 'Flappy swim fins', 'Down both sides.', [-1, 1].flatMap(e => [0, 1, 2, 3, 4].map(k => oval(200 + e * (86 - k * 9), 204 + k * 40, 44 - k * 4, 18, e * 22))), second);
    behind(bi, 'A fan tail', 'Three points.', [-26, 0, 26].map(a => oval(200 + a, 402, 13, 36, -a)), second);
    step('Eyes on stalks', 'Out to the sides.'); both(e => { P.shape(tube([[200 + e * 44, 170], [200 + e * 104, 118]], 9), main); P.shape(oval(200 + e * 112, 108, 26), WHITE); P.shape(oval(200 + e * 112, 110, 12), INK); });
    add('A pineapple ring mouth', 'A circle with a hole and little notches.', oval(200, 236, 34), GOLD); P.shape(oval(200, 236, 13), '#8c2f3c'); range(10).forEach(k => P.line([polar(200, 236, k * 36, 17), polar(200, 236, k * 36, 32)], 1));
    step('A curled shrimp mustache', 'Two curls below the eyes.'); both(e => { const p = [[200 + e * 14, 150], [200 + e * 48, 80], [200 + e * 92, 60], [200 + e * 88, 34], [200 + e * 66, 40]]; P.shape(tube(p, 13, 5), '#ff9a8a'); const s = spline(p, 8); [.25, .45, .65].forEach(t => { const q = s[Math.floor(t * s.length)]; P.line([[q[0] - 7, q[1] - 7], [q[0] + 7, q[1] + 7]], 1); }); });
  }
  function halluci() {
    B = { x: 200, y: 250, rx: 130, ry: 30 }; H = { x: 82, y: 220, rx: 44, ry: 42 };
    bi = add('A worm body', 'One wavy tube.', tube([[104, 236], [170, 262], [250, 248], [346, 272]], 26, 16), main);
    behind(bi, 'Stilts underneath', 'Long thin legs.', range(7).map(k => tube([[122 + k * 34, 260], [112 + k * 36, 330], [124 + k * 36, 392]], 7, 4)), main);
    behind(bi, 'Spikes on top', 'Or is that the bottom?', range(7).map(k => close([[128 + k * 32, 248], [120 + k * 36, 136], [152 + k * 32, 250]])), second);
    hi = add('The head', 'A round end.', oval(H.x, H.y, H.rx, H.ry), main); face(H.x, H.y + 2, .66);
    add('A tag that shows both ways', 'A label with two arrows.', rect(300, 400, 360, 448), WHITE); P.line([[330, 408], [330, 440]], 2); P.line([[322, 418], [330, 406], [338, 418]], 2); P.line([[322, 430], [330, 442], [338, 430]], 2);
  }
  function ammonite() {
    B = { x: 220, y: 240, rx: 120, ry: 120 }; H = { x: 138, y: 332, rx: 56, ry: 46 };
    bi = add('A spiral pillow', 'A big round shell.', oval(220, 236, 126), main);
    behind(bi, 'Little squid arms', 'Curly arms reaching out.', range(6).map(k => tube([[140 - k * 4, 340 + k * 6], [70 + k * 10, 350 + k * 17], [50 + k * 24, 396 + k * 8]], 10, 4)), second);
    step('The spiral', 'Wind it into the middle, like a ram horn.'); P.line(range(110).map(k => polar(234, 224, k * 11, 6 + k * .98)), 1.6);
    step('Ridges', 'Short lines across the outer ring.'); range(14).forEach(k => P.line([polar(226, 232, k * 25, 92), polar(220, 236, k * 25, 126)], 1));
    add('A soft face', 'At the opening of the shell.', oval(146, 320, 58, 48), second); face(146, 320, .8);
  }
  function tully() {
    B = { x: 220, y: 280, rx: 100, ry: 44 }; H = { x: 140, y: 270, rx: 46, ry: 40 };
    bi = add('A tube body', 'Fat in the middle.', blob([[108, 262], [170, 232], [280, 246], [322, 272], [280, 310], [180, 322], [108, 292]], 8), main);
    behind(bi, 'A tail paddle', 'A leaf shape.', [blob([[300, 270], [372, 226], [354, 274], [372, 320]], 7)], second);
    add('A bar across for the eyes', 'A straight stick.', rect(168, 186, 182, 410), second);
    step('Eyes on the ends', 'One at the top, one at the bottom.'); [180, 414].forEach(y => { P.shape(oval(175, y, 25), WHITE); P.shape(oval(171, y, 11), INK); });
    add('A long bendy nose', 'It curves out in front.', tube([[114, 278], [56, 268], [44, 212], [74, 186]], 11, 7), main);
    step('A claw on the end', 'Two pincers.'); [-30, 40].forEach(a => P.shape(M(blob([[0, 0], [12, -24], [2, -40], [-4, -20]], 6), 76, 186, 1.2, a), second));
    step('Stripes and a smile', 'Curves round the body.'); [208, 240, 272].forEach(x => P.line(curve([[x, 240], [x + 12, 276], [x, 318]]), 1)); P.line(curve([[120, 284], [132, 296], [144, 288]]), 1.3);
  }
  const RIGS = { up, bird, loaf: () => lump('loaf'), round: () => lump('round'), tube: () => lump('tube'), sit: () => lump('sit'), long, fish, snake, bug, spider, scorpion, stick, many, coil, crab, shrimp, octo, ray, turtle, snail, slug, worm, seahorse, barnacle, horseshoe, clam, jelly, anemone, star: starfish, vase, trilobite, anomalo, halluci, ammonite, tully };
  RIGS[rig]();
  /* props and finishing touches shared by all the bodies */
  const pr = val('prop'), X = Math.min(372, B.x + B.rx + 34), Y = B.y + B.ry * .5;
  if (pr === 'salmon') { add('A salmon stuck to its mouth', 'A fish shape across the muzzle.', blob([[H.x - 66, H.y + 46], [H.x - 20, H.y + 30], [H.x + 34, H.y + 44], [H.x + 68, H.y + 26], [H.x + 68, H.y + 68], [H.x + 34, H.y + 52], [H.x - 20, H.y + 62]], 6), '#f49a86'); P.dot(H.x - 46, H.y + 42, 5); }
  if (pr === 'clam') { add('A clam', 'A little shell to hold.', close([[X - 44, Y + 4], ...range(9).map(k => polar(X - 44, Y + 4, -80 + k * 20, 28 + (k % 2) * 4)), [X - 44, Y + 4]]), '#e8d8f0'); }
  if (has('paw')) add('Holding a paw', 'Someone else, just out of the picture.', tube([[20, Y + 40], [B.x - B.rx - 4, Y + 6]], 16, 20), '#c8a078');
  if (pr === 'bamboo') { add('A bamboo stick', 'A long stick with joints.', tube([[B.x - B.rx - 34, 420], [B.x - B.rx * .4, B.y - 40]], 9), '#8cc84a'); P.line([[B.x - B.rx - 14, 392], [B.x - B.rx, 402]], 2); P.shape(blob([[B.x - B.rx * .5, B.y - 46], [B.x - B.rx - 20, B.y - 72], [B.x - B.rx * .8, B.y - 40]], 6), '#6aa83a'); }
  if (pr === 'cheese') { add('A very big cheese wedge', 'A triangle with holes.', close([[X - 40, 424], [X + 30, 350], [X + 30, 424]]), GOLD); [[X + 8, 400, 9], [X - 10, 414, 6], [X + 18, 376, 5]].forEach(([x, y, r]) => P.shape(oval(x, y, r), '#e8a82a', .7)); }
  if (pr === 'keys') { step('Your keys', 'A ring with two keys.'); P.shape(oval(X - 20, Y, 17), GOLD); P.shape(oval(X - 20, Y, 9), WHITE, .7); [0, 16].forEach(d => { P.line([[X - 20 + d, Y + 15], [X - 14 + d * 1.6, Y + 52]], 4); P.line([[X - 16 + d * 1.5, Y + 44], [X - 6 + d * 1.5, Y + 42]], 3); }); }
  if (pr === 'bouquet') { step('A felt bouquet', 'Flowers carried in its mouth.'); [[-44, -8, PINK], [-64, 22, GOLD], [-30, 34, '#b778d8']].forEach(([a, b, c]) => { P.line([[H.x, H.y + 34], [H.x + a - 30, H.y + 40 + b]], 2); P.shape(close(bumps(H.x + a - 36, H.y + 42 + b, 16, 16, 6, .3)), c); }); }
  if (pr === 'selfie') { add('A selfie stick', 'A long rod with a phone.', tube([[B.x + B.rx * 1.1, B.y + 10], [X + 26, H.y - 40]], 4), '#8d929c'); P.shape(rect(X + 8, H.y - 90, X + 46, H.y - 34), '#3a3a48'); P.shape(rect(X + 14, H.y - 82, X + 40, H.y - 44), '#8fd0e8'); }
  if (pr === 'phone') { add('A phone in one hand', 'A small flat box.', rect(B.x + B.rx * .9, B.y + B.ry * .1, B.x + B.rx * .9 + 32, B.y + B.ry * .8), '#3a3a48'); P.shape(rect(B.x + B.rx * .9 + 5, B.y + B.ry * .2, B.x + B.rx * .9 + 27, B.y + B.ry * .66), '#8fd0e8'); }
  if (pr === 'bell') { step('A bell collar', 'A band and a round bell.'); P.line(curve([[H.x - H.rx * .7, H.y + H.ry * .7], [H.x, H.y + H.ry + 6], [H.x + H.rx * .7, H.y + H.ry * .7]]), 3); P.shape(oval(H.x, H.y + H.ry + 24, 18), GOLD); P.line([[H.x - 12, H.y + H.ry + 28], [H.x + 12, H.y + H.ry + 28]], 1.6); P.dot(H.x, H.y + H.ry + 34, 4); }
  if (has('bells')) { step('Jingle bells', 'One on each antler.'); both(e => { P.shape(oval(H.x + e * H.rx * 1.35, H.y - H.ry * 1.45, 11), GOLD); P.dot(H.x + e * H.rx * 1.35, H.y - H.ry * 1.45 + 5, 3); }); }
  if (has('zip')) { step('A secret zip pocket', 'On the tail.'); const zx = B.x + B.rx * 1.7, zy = B.y - B.ry * .3; P.line([[zx - 14, zy - 30], [zx + 4, zy + 26]], 1.4); range(6).forEach(k => P.line([[zx - 18 + k * 3.6, zy - 26 + k * 10], [zx - 6 + k * 3.6, zy - 30 + k * 10]], .8)); P.shape(oval(zx + 6, zy + 34, 6, 9), GOLD, .7); }
  if ((has('scarf') && rig === 'up') || has('scarf2')) { const y = H.y + H.ry * .92; add('A cosy scarf', 'A band with one hanging end.', blob([[H.x - H.rx * .8, y - 12], [H.x, y + 4], [H.x + H.rx * .8, y - 12], [H.x + H.rx * .82, y + 12], [H.x + 20, y + 24], [H.x + 34, y + 70], [H.x + 4, y + 72], [H.x - 2, y + 26], [H.x - H.rx * .82, y + 12]], 5), RED); if (has('scarf2')) add('A second tiny scarf', 'At the bottom of the neck.', blob([[B.x - 34, B.y - B.ry - 4], [B.x, B.y - B.ry + 10], [B.x + 34, B.y - B.ry - 4], [B.x + 34, B.y - B.ry + 18], [B.x, B.y - B.ry + 32], [B.x - 34, B.y - B.ry + 18]], 6), '#3a9fe8'); }
  if (has('floaties')) { step('Pool floaties', 'A ring round each arm.'); both(e => P.shape(oval(B.x + e * B.rx * 1.1, B.y + B.ry * .02, 26, 17, e * 40), GOLD)); }
  if (has('towel') && animal === 'Alligator') add('A towel over one shoulder', 'A folded strip.', close([[B.x - B.rx * .9, B.y - B.ry * .7], [B.x - B.rx * .45, B.y - B.ry * .9], [B.x - B.rx * .35, B.y + B.ry * .5], [B.x - B.rx * .85, B.y + B.ry * .6]]), '#8fd0e8');
  if (has('knob')) add('A knob on the end of the nose', 'A round ball.', oval(H.x, H.y + 4 + 90 * H.rx / 70, 19, 15), main);
  if (has('stack')) { add('An orange balanced on top', 'A small round fruit.', oval(B.x, B.y - B.ry - 24, 27), '#ff9a2a'); P.shape(oval(B.x + 8, B.y - B.ry - 52, 13, 7, -30), '#6aa83a'); }
  if (has('sweatband')) add('A tiny sweatband', 'A stripe across the forehead.', blob([[H.x - H.rx * .88, H.y - H.ry * .62], [H.x, H.y - H.ry * .84], [H.x + H.rx * .88, H.y - H.ry * .62], [H.x + H.rx * .8, H.y - H.ry * .42], [H.x, H.y - H.ry * .62], [H.x - H.rx * .8, H.y - H.ry * .42]], 6), RED);
  if (has('wheel')) { add('A hamster wheel', 'A big ring beside it.', oval(X - 6, 372, 50), '#d8dee8'); P.shape(oval(X - 6, 372, 38), WHITE, .7); range(8).forEach(k => P.line([[X - 6, 372], polar(X - 6, 372, k * 45, 38)], .8)); }
  if (has('burrow')) { add('Its own fabric burrow', 'A mound with a ribbon.', blob([[B.x - B.rx - 34, 430], [B.x - B.rx + 4, 372], [B.x, 392], [B.x + B.rx - 4, 372], [B.x + B.rx + 34, 430]], 7), '#c8905a'); P.line(curve([[B.x + B.rx + 10, 400], [B.x + B.rx + 36, 370], [B.x + B.rx + 50, 402]]), 2.4); }
  if (has('pump')) { add('A hand pump', 'A tube with a handle.', tube([[206, H.y + 110], [X - 20, 380]], 4), '#8d929c'); P.shape(rect(X - 34, 370, X - 6, 424), '#3a9fe8'); P.line([[X - 36, 362], [X - 4, 362]], 4); }
  if (val('pouch') === 'red') add('A giant red throat balloon', 'A big round pouch.', oval(200, H.y + H.ry + 44, 52, 56), RED);
  if (has('pony')) behind(hi, 'A ponytail feather', 'One long flick.', [tube([[H.x, H.y - H.ry * .8], [H.x + 56, H.y - H.ry - 26], [H.x + 92, H.y - H.ry + 10]], 8, 2)], INK);
  if (has('oneleg')) { add('The other leg, taped in the box', 'A stick with a label.', tube([[X - 10, 320], [X - 6, 420]], 6), '#f2a13a'); P.shape(rect(X - 20, 356, X + 8, 376), '#d8c8a0'); }
  if (has('blanket') && rig === 'bird') { add('An empty little blanket', 'A bundle hanging from the beak.', blob([[H.x + 62, H.y + 44], [H.x + 112, H.y + 40], [H.x + 120, H.y + 90], [H.x + 86, H.y + 110], [H.x + 54, H.y + 90]], 7), '#8fd0e8'); P.line([[H.x + 66, H.y + 20], [H.x + 86, H.y + 46]], 2); }
  if (has('fry')) add('A french fry', 'Your french fry.', rect(H.x - 46, H.y + 26, H.x + 50, H.y + 40), GOLD);
  if (has('fishes')) { step('A row of tiny fish', 'Hanging like a mustache.'); [-42, -16, 16, 42].forEach(d => { const y = H.y + 30 * H.rx / 74; P.shape(oval(H.x + d, y, 7, 19), '#a8c8e0'); P.shape(close([[H.x + d, y + 16], [H.x + d - 8, y + 30], [H.x + d + 8, y + 30]]), '#a8c8e0'); }); }
  if (has('bread')) { step('Embroidered bread crumbs', 'Small crumbs on the chest.'); [[-26, 0], [2, 14], [24, -4], [-6, -18], [18, 30], [-24, 28]].forEach(([a, b]) => P.shape(oval(B.x + a, B.y + b + 10, 7, 5, a), '#e8c080', .6)); }
  if (has('voice')) { step('A voice box', 'Sound waves beside it.'); [16, 30, 44].forEach(r => P.line(range(9).map(k => polar(H.x + H.rx + 24, H.y, 50 + k * 10, r)), 1.4)); }
  if (has('napkin')) add('A napkin tucked in', 'A white triangle.', close([[B.x - 34, B.y - B.ry * .55], [B.x + 34, B.y - B.ry * .55], [B.x, B.y + B.ry * .3]]), WHITE);
  if (has('shawl')) add('A hunched black shawl', 'Draped round the shoulders.', close([[B.x - B.rx * .8, B.y - B.ry * .7], [B.x, B.y - B.ry * .95], [B.x + B.rx * .8, B.y - B.ry * .7], [B.x + B.rx * 1.05, B.y], [B.x + B.rx * .5, B.y - B.ry * .25], [B.x, B.y - B.ry * .5], [B.x - B.rx * .5, B.y - B.ry * .25], [B.x - B.rx * 1.05, B.y]]), '#4a4454');
  if (has('mirror')) { add('A tiny mirror', 'A round glass on a stand.', oval(X, 340, 30, 36), '#d8f0fa'); P.line([[X, 376], [X, 424]], 3); P.line([[X - 12, 322], [X + 8, 346]], .8); }
  if (has('wiper')) add('A windscreen wiper', 'Held in its beak.', tube([[H.x - 90, H.y + 66], [H.x + 80, H.y + 16]], 4), '#4a4a58');
  if (has('stand')) { add('A stand to hold the beak', 'A forked stick.', tube([[H.x + 96, 424], [H.x + 96, H.y + 62]], 5), '#8d929c'); P.shape(rect(H.x + 70, 418, H.x + 122, 430), '#8d929c'); }
  if (has('spring')) { step('A spring loaded neck', 'Coils round the neck.'); P.line(range(30).map(k => [200 + (k % 2 ? 26 : -26), H.y + H.ry + k * (B.y - B.ry - H.y - H.ry) / 29]), 1.6); }
  if (has('twig')) { add('A snowy twig', 'A branch for its feet.', tube([[70, 434], [330, 428]], 7), BROWN); P.shape(close(bumps(96, 424, 24, 9, 7, .25)), WHITE); }
  if (has('worm')) add('A felt worm mid tug', 'A wiggly tube.', tube([[H.x, H.y + 28], [H.x + 40, H.y + 90], [H.x + 18, H.y + 150], [H.x + 74, 426]], 8), PINK);
  if (has('glow') && rig === 'bird') add('A golden glow at the neck', 'A soft curved patch.', blob([[B.x - 40, B.y - B.ry * .62], [B.x, B.y - B.ry * .78], [B.x + 40, B.y - B.ry * .62], [B.x, B.y - B.ry * .4]], 8), GOLD);
  if (has('egg')) add('An egg on its feet', 'A little oval.', oval(B.x, 412, 24, 30), '#fdf8ee');
  if (has('pocketegg')) { add('A hidden pocket', 'A square pocket.', rect(B.x - 30, B.y + 4, B.x + 30, B.y + 46), main); P.shape(oval(B.x, B.y - 2, 17, 22), '#fdf8ee'); P.line([[B.x - 30, B.y + 12], [B.x + 30, B.y + 12]], 1); }
  if (has('cape')) { add('A flip up cape', 'A wide velvet shape.', blob([[B.x - B.rx * 1.5, B.y - B.ry * .2], [B.x, B.y + B.ry * .1], [B.x + B.rx * 1.5, B.y - B.ry * .2], [B.x + B.rx * .8, B.y + B.ry * .8], [B.x, B.y + B.ry * .9], [B.x - B.rx * .8, B.y + B.ry * .8]], 6), '#3a3a48'); P.shape(blob([[B.x - B.rx, B.y + B.ry * .2], [B.x, B.y + B.ry * .5], [B.x + B.rx, B.y + B.ry * .2], [B.x, B.y + B.ry * .76]], 8), second); }
  if (has('sold')) { add('A sold ticket', 'Actual bird sold underneath.', rect(X - 34, 380, X + 14, 412), '#fff6d8'); P.line([[X - 24, 396], [X + 4, 396]], 1.4); }
  if (has('pocketstuff')) { add('A chest pocket', 'Full of treasures.', rect(B.x - 36, B.y + 6, B.x + 36, B.y + 52), second); P.shape(oval(B.x - 18, B.y + 2, 9), GOLD); P.shape(oval(B.x + 4, B.y, 8), '#3a9fe8'); P.line([[B.x + 22, B.y + 6], [B.x + 30, B.y - 16]], 4); P.shape(oval(B.x + 31, B.y - 20, 7), '#c8ced8'); }
  if (has('nest')) { add('A nest of plush eggs', 'A bowl of twigs.', blob([[70, 392], [200, 410], [330, 392], [300, 440], [200, 450], [100, 440]], 6), '#a8784a'); [-64, 0, 64].forEach(d => P.shape(oval(200 + d, 396, 25, 31), '#fdf0d8')); P.line(curve([[92, 416], [200, 430], [308, 416]]), 1); }
  if (has('grille')) { add('A face in the grille', 'Stripes like the front of a car.', rect(B.x - 66, B.y + B.ry * .5, B.x + 66, B.y + B.ry * .86), '#d8dee8'); range(9).forEach(k => P.line([[B.x - 52 + k * 13, B.y + B.ry * .5], [B.x - 52 + k * 13, B.y + B.ry * .86]], .8)); }
  if (val('arm') === 'wave') add('One arm raised in a wave', 'Slow and polite.', tube([[B.x + B.rx * .8, B.y + 10], [B.x + B.rx + 36, B.y - 30], [B.x + B.rx + 32, B.y - 76]], 14, 12), main);
  if (val('chin') === 'black') add('A puffy black chin', 'Scallops under the mouth.', close(bumps(H.x, H.y + H.ry * .72, H.rx * .55, H.ry * .22, 9, .25)), '#5a5260');
  if (has('yarn')) add('Red yarn from one eye', 'A wiggly string.', tube([[H.x + 30, H.y - 8], [H.x + 80, H.y - 40], [H.x + 110, H.y - 4], [H.x + 150, H.y - 34]], 3.5), RED);
  if (has('satin')) add('A scrap of blue satin', 'Under its feet.', blob([[70, 424], [140, 410], [220, 428], [330, 414], [326, 444], [200, 450], [80, 446]], 6), '#2f6fd0');
  if (has('mud')) add('Fleece mud up to the elbows', 'A wavy puddle.', blob([[70, 388], [130, 370], [200, 390], [270, 368], [332, 390], [320, 440], [200, 448], [82, 440]], 6), '#8a7452');
  if (has('hug')) { step('A heart for the hugs', 'Two bumps and a point.'); P.shape(M(HEART, 318, H.y, 2.4), PINK); }
  if (has('crackle')) { step('Crackles', 'Little lightning bolts.'); [[70, 200], [320, 180], [340, 300]].forEach(([x, y]) => P.shape(close([[x, y - 24], [x + 14, y - 24], [x + 4, y - 4], [x + 16, y - 4], [x - 8, y + 28], [x - 2, y + 4], [x - 12, y + 4]]), GOLD)); }
  P.fit();
}

const GROUPS = [[0, 'Plush: furry friends'], [106, 'Plush: birds'], [157, 'Plush: reptiles and frogs'], [187, 'Plush: fish'], [216, 'Plush: bugs and spiders'], [248, 'Plush: sea creatures and crawlies'], [282, 'Plush: long ago']];
const PROPER = /^(African|American|Canada|Japanese|Portuguese|Tasmanian|Greenland|Komodo|Irish|Steller|Tully)/;
const OUT = DATA.map((row, i) => {
  const [animal, nm, story] = row, group = GROUPS.filter(g => i >= g[0]).pop()[1];
  const f = { id: 'plush-' + animal.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''), name: `${nm} the ${PROPER.test(animal) ? animal : animal[0].toLowerCase() + animal.slice(1)}`, latin: '', group, tip: story };
  f.draw = S => { S.finish = () => { const P = Page(); build(P, row); return P.finish(); }; };
  return f;
});
globalThis.PLUSH = OUT;
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...OUT);
})();

;return FLOWERS; });
