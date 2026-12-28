/* Gets the drawings ready for the page. Run it after adding or changing a file of drawings:   node build.js
   It reads every drawing file in this folder and writes the folder "built":
     built/pack-*.js    each file of drawings, wrapped so that its helper names cannot clash with another file's
     built/shelf.js     the picture tiles on the front of the gallery
     built/catalog.js   one short line for every drawing: name, botanical name, lines, difficulty, colour
     built/cover-*.svg  the pictures on the tiles
   A new file of drawings gets its own tile by itself. To name it or choose its cover, add a line to TILES. */
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const HERE = __dirname, OUT = path.join(HERE, 'built'), read = f => fs.readFileSync(path.join(HERE, f), 'utf8'), put = (f, s) => fs.writeFileSync(path.join(OUT, f), s);

const SYSTEM = ['sketch', 'engine', 'harmony', 'build', 'app', 'counts', 'pic-kit', 'look-kit', 'scene', 'trace', 'decode', 'flipbook'];
/* files that share helpers stay together, in this order */
const TOGETHER = { animals: ['rig-quad', 'mammals', 'mammals2', 'primates', 'rig-bird', 'birds', 'reptiles', 'sea', 'bugs', 'critters'], landscapes: ['scene-kit', 'scenes1', 'scenes2'] };
/* the landscapes borrow a few helpers from the first animal file */
const BORROWS = { landscapes: ['rig-quad'], cats: ['rig-quad'], dogs: ['rig-quad'], 'more-birds': ['rig-quad', 'rig-bird'], hearts: ['pic-kit'], stars: ['pic-kit'], trees: ['pic-kit'], 'more-houses': ['pic-kit'], vehicles: ['pic-kit'], 'at-home': ['pic-kit'], everyone: ['pic-kit'], cityscapes: ['pic-kit'], naturescapes: ['pic-kit'], 'food': ['pic-kit', 'look-kit'], 'fruit-and-veg': ['pic-kit', 'look-kit'], 'sweets': ['pic-kit', 'look-kit'], 'dinosaurs': ['pic-kit', 'look-kit'], 'dragons': ['pic-kit', 'look-kit'], 'fairy-tale': ['pic-kit', 'look-kit'], 'monsters': ['pic-kit', 'look-kit'], 'robots': ['pic-kit', 'look-kit'], 'space': ['pic-kit', 'look-kit'], 'instruments': ['pic-kit', 'look-kit'], 'sports-gear': ['pic-kit', 'look-kit'], 'tools': ['pic-kit', 'look-kit'], 'clothes': ['pic-kit', 'look-kit'], 'jewelry': ['pic-kit', 'look-kit'], 'toys': ['pic-kit', 'look-kit'], 'christmas': ['pic-kit', 'look-kit'], 'halloween': ['pic-kit', 'look-kit'], 'holidays': ['pic-kit', 'look-kit'], 'pirates': ['pic-kit', 'look-kit'], 'puzzles': ['pic-kit', 'look-kit'] };
/* order of the other files in the gallery; anything new goes at the end */
const ORDER = ['simple', 'flowers', 'showpiece-flowers', 'showpiece-animals', 'showpiece-food', 'showpiece-household-objects', 'showpiece-3D-shapes', 'more-drawings', 'wildflowers', 'leaves', 'fish', 'goofy-sea', 'plush', 'plush-toys', 'plush-fruit-and-veg', 'mandalas', 'star_mandalas', 'heart_mandalas', 'cat_mandalas', 'stained-glass', 'dogs', 'cats', 'more-birds', 'hearts', 'stars', 'trees', 'more-houses', 'vehicles', 'everyone', 'at-home', 'cityscapes', 'naturescapes', 'nature-lines', 'relaxing-drawings', 'hippy-drawings', 'nature-scenes-1', 'nature-scenes-2', 'nature-scenes-3', 'nature-scenes-4', 'river-scenes', 'ocean-drawings', 'sunrise-drawings', 'sunset-drawings', 'spring-drawings', 'summer-drawings', 'fall-drawings', 'winter-drawings', 'campfires', 'camping', 'cat-line-drawings', 'more-cat-line-drawings', 'christian-drawings', 'face-guide', 'geography-drawings', 'astronomy-drawings', 'physics-drawings', 'chemistry-drawings', 'biology-drawings', 'pipes-valves-fittings', 'forest-drawings', 'more-forest-drawings', 'fun-things', 'surreal-ink-1', 'surreal-ink-2', 'surreal-ink-3', 'surreal-ink-4', 'surreal-ink-5', 'surreal-ink-6', 'surreal-ink-7', 'surreal-ink-8', 'surreal-ink-9', 'surreal-ink-10', 'surreal-ink-11', 'surreal-ink-12', 'surreal-ink-13', 'surreal-ink-14', 'surreal-ink-15', 'surreal-ink-16', 'graffiti-1', 'graffiti-2', 'graffiti-3', 'graffiti-4', 'fun-drawings-a', 'fun-drawings-b-1', 'fun-drawings-b-2', 'psychedelic', 'tribal-symbols', 'educational-diagrams-1', 'educational-diagrams-2', 'visual-tools', 'us-states-1', 'us-states-2', 'us-states-3', 'country-maps-1', 'country-maps-2', 'country-maps-3', 'country-maps-4', 'country-flags-1', 'country-flags-2', 'where-is-it-1', 'where-is-it-2', 'where-is-it-3', 'where-is-it-4', 'cartoon-skulls', 'funny', 'funnier', 'card-fronts-1', 'card-fronts-2', 'card-fronts-3', 'card-fronts-4', 'card-fronts-5', 'card-fronts-6', 'card-fronts-7', 'card-fronts-8', 'card-fronts-9', 'card-fronts-10', 'food', 'fruit-and-veg', 'sweets', 'dinosaurs', 'dragons', 'fairy-tale', 'monsters', 'robots', 'space', 'instruments', 'sports-gear', 'tools', 'clothes', 'jewelry', 'toys', 'christmas', 'halloween', 'holidays', 'pirates', 'puzzles', 'portraits', 'buildings', 'sun-moon', 'weather', '3d-shapes', 'technique-drawings', 'hatching', 'cross-hatching', 'tick-hatching', 'woven-hatching', 'stippling', 'dashing', 'scribble-shading', 'scumbling', 'feathering', 'side-shading', 'gradation', 'layering', 'burnishing', 'smudging', 'stump-blending', 'powder-shading', 'lifting-out', 'reductive-drawing', 'mass-drawing', 'line-weight', 'cross-contour', 'modified-contour', 'tilted-contour', 'blind-contour', 'gesture', 'silverpoint', 'goldpoint', 'calligraphic-line', 'implied-line', 'indented-line', 'trois-crayons', 'underdrawing', 'envelope-method', 'grid-method', 'sighting', 'contour-hatching-drawings', 'circulism-drawings', 'chiaroscuro', 'heightening-with-white', 'lost-and-found-edges', 'tonal-ground-drawing', 'value-blocking', 'construction-drawing', 'foreshortening', 'frottage', 'ink-wash', 'line-and-wash', 'negative-space-drawing', 'notan-study', 'pen-flicking', 'technical-drawings', 'perspective-drawings', 'ancient-art-styles', 'empire-art-styles', 'renaissance-art-styles', 'nineteenth-century-styles', 'modern-art-styles', 'stick-house', 'stick-pets', 'stick-kitchen', 'stick-sports', 'stick-outdoors', 'art-styles', 'two-line-drawings', 'three-line-drawings', 'five-line-drawings', 'symbols', 'symbols2'];

/* tiles: name, cover drawing, the groups inside (names, or a test) */
const has = (...L) => g => L.includes(g), starts = s => g => g.startsWith(s);
const TILES = [
  ['Animals', 'lion-1', (g, k) => k === 'animal'],
  ['Flowers', 'sunflower', has('Simple flowers', 'Daisy family', 'Open blooms', 'Layered blooms', 'Bulbs and lilies', 'Spikes and clusters', 'Exotics', 'More flowers')],
  ['Showpiece flowers', 'show-passion-flower-1', has('Showy daisies', 'Roses and many petals', 'Cups and open faces', 'Lilies, orchids and rarities', 'Spikes and clusters in detail')],
  ['Showpiece animals', 'showpiece-animals', has('Showpiece hunters and bears', 'Showpiece grazers and giants', 'Showpiece birds', 'Showpiece fish', 'Showpiece butterflies and insects')],
  ['Showpiece food', 'showpiece-food', has('Showpiece food')],
  ['Showpiece household', 'showpiece-household-objects', has('Showpiece household objects')],
  ['Showpiece shapes', 'solid-gear-wheel-3', has('Showpiece solids')],
  ['Landscapes', 'scene-lighthouse-on-a-rock', (g, k) => k === 'scene'],
  ['Dogs', 'dogs', starts('Dogs: ')],
  ['Cats', 'cats', starts('Cats: ')],
  ['Birds', 'more-birds', starts('More birds: ')],
  ['People', 'everyone', starts('Everyone: ')],
  ['Hearts', 'hearts', starts('Hearts: ')],
  ['Stars', 'stars', starts('Stars: ')],
  ['Vehicles', 'vehicles', starts('Vehicles: ')],
  ['Cityscapes', 'cityscapes', starts('Cityscapes: ')],
  ['Naturescapes', 'naturescapes', starts('Naturescapes: ')],
  ['Nature line drawings', 'nature-line-palm-beach', has('Nature line drawings')],
  ['Relaxing drawings', 'calm-sleeping-cat', has('Relaxing drawings')],
  ['Hippy drawings', 'hippy-camper-van', has('Hippy drawings')],
  ['Nature scenes', 'nature-scene-canoe-a-waterfall', has('Nature scenes')],
  ['River scenes', 'nature-river-sailboat-a-winding-river', has('River scenes')],
  ['Ocean drawings', 'ocean-humpback-whale-breaching', has('Ocean drawings')],
  ['Sunrises', 'sunrise-rooster-on-a-fence-post', has('Sunrise drawings')],
  ['Sunsets', 'sunset-two-palms-on-the-beach', has('Sunset drawings')],
  ['Spring', 'spring-lambs-in-the-meadow', has('Spring drawings')],
  ['Summer', 'summer-beach-umbrella-and-chairs', has('Summer drawings')],
  ['Fall', 'fall-pumpkin-patch', has('Fall drawings')],
  ['Winter', 'winter-snowman-with-a-scarf', has('Winter drawings')],
  ['Camping', 'campfires', starts('Camping: ')],
  ['Cat line drawings', 'cat-line-drawings', has('Cat line drawings', 'More cat line drawings')],
  ['Christian', 'christian-drawings', has('Christian drawings')],
  ['Realistic face guide', 'face-guide', has('Realistic face guide')],
  ['Geography', 'geography-drawings', has('Geography')],
  ['US states', 'us-alabama', starts('US states: ')],
  ['Countries and flags', 'country-flag-of-brazil', starts('Countries: ')],
  ['Educational diagrams', 'educational-diagrams-1', has('Educational diagrams')],
  ['Visual tools', 'visual-tools', starts('Visual tools: ')],
  ['Cartoon skulls', 'cartoon-skulls', starts('Cartoon skulls: ')],
  ['Astronomy', 'astronomy-drawings', has('Astronomy')],
  ['Physics', 'physics-drawings', has('Physics')],
  ['Chemistry', 'chemistry-drawings', has('Chemistry')],
  ['Biology', 'biology-drawings', has('Biology')],
  ['Pipes and valves', 'pipes-valves-fittings', has('Pipes, valves and fittings')],
  ['Forest', 'forest-drawings', has('Forest drawings', 'More forest drawings')],
  ['Fun things to draw', 'fun-things', has('Fun things to draw')],
  ['Graffiti', 'graffiti-wildstyle-valley', starts('Graffiti: ')],
  ['Fun drawings', 'fun-drawing-monkey-face', starts('Fun drawings: ')],
  ['Surreal ink', 'surreal-ink-8', starts('Surreal ink: ')],
  ['Funny', 'funny', starts('Funny: ')],
  ['Funnier', 'funnier', starts('Funnier: ')],
  ['Greeting cards', 'card-fronts-1', starts('Cards: ')],
  ['Trees', 'trees', starts('Trees: ')],
  ['Houses', 'more-houses', starts('Houses: ')],
  ['Around the house', 'at-home', starts('At home: ')],
  ['Dinosaurs', 'dinosaurs', starts('Dinosaurs: ')],
  ['Dragons and unicorns', 'dragons', starts('Dragons and unicorns: ')],
  ['Food', 'food', starts('Food: ')],
  ['Sweets', 'sweets', starts('Sweets: ')],
  ['Fruit and veg', 'fruit-and-veg', starts('Fruit and veg: ')],
  ['Mermaids and fairies', 'fairy-tale', starts('Mermaids and fairies: ')],
  ['Monsters', 'monsters', starts('Monsters: ')],
  ['Robots', 'robots', starts('Robots: ')],
  ['Space', 'space-saturn', starts('Space: ')],
  ['Christmas', 'christmas', starts('Christmas: ')],
  ['Halloween', 'halloween', starts('Halloween: ')],
  ['Holidays', 'holidays', starts('Holidays: ')],
  ['Pirates', 'pirates', starts('Pirates: ')],
  ['Toys', 'toys', starts('Toys: ')],
  ['Clothes', 'clothes', starts('Clothes: ')],
  ['Jewelry', 'jewelry', starts('Jewelry: ')],
  ['Instruments', 'instruments', starts('Instruments: ')],
  ['Sports gear', 'sports-gear', starts('Sports gear: ')],
  ['Tools', 'tools', starts('Tools: ')],
  ['Illusions and mazes', 'maze-heart-maze-from-the-mouse-to-the-heart', starts('Puzzles: ')],
  ['Fish', 'fish', has('Cute cartoon fish', 'Fish with patterns', 'Kinds of fish', 'Unusual fish', 'Underwater scenes', 'Fish bowls and ponds')],
  ['Mandalas', 'mandalas', g => / mandalas$/.test(g)],
  ['Leaves', 'leaf-split-leaf-monstera-leaf', starts('Leaves: ')],
  ['Goofy sea friends', 'goofy-sea', starts('Goofy ')],
  ['Plush animals', 'plush-lion', starts('Plush: ')],
  ['Plush toys', 'toy-sit-red-panda', starts('Plush toys: ')],
  ['Plush fruit and veg', 'plushveg-sit-pineapple', starts('Plush produce: ')],
  ['Stained glass', 'glass-owl-arched-sunburst', starts('Stained glass: ')],
  ['Wildflowers', 'wf-red-kangaroo-paw', starts('Wildflowers: ')],
  ['Portraits', 'portraits', has('Women', 'Men', 'Older people', 'Children', 'Hats and head coverings')],
  ['Buildings', 'buildings', has('Houses', 'Shacks, cabins and barns', 'High rises', 'Places of worship', 'Town and landmarks')],
  ['Sun and moon', 'sun-moon', has('Suns with faces', 'Sun rays and patterns', 'Moons', 'Sun and moon together', 'Sunsets and sunrises', 'Moonlit nights')],
  ['Weather', 'weather', has('Clouds and weather', 'Clouds', 'Rain', 'Lightning', 'Cloud characters', 'Skies and storms')],
  ["Horses", 'horses-1-arabian', has("Horses")],
  ["Birds in flight", 'birds-in-flight-1-bald-eagle', has("Birds in flight")],
  ["Butterflies and moths", 'butterflies-and-moths-1-monarch', has("Butterflies and moths")],
  ["Bugs and spiders", 'bugs-and-spiders-3-stag-beetle', starts("Bugs and spiders: ")],
  ["Coral reef fish", 'coral-reef-fish-15-threadfin-butterflyfish', has("Coral reef fish")],
  ["Reptiles and frogs", 'reptiles-and-frogs-13-green-sea-turtle', has("Reptiles and frogs")],
  ["Farm animals", 'farm-animals-36-leghorn-rooster', has("Farm animals")],
  ["Baby animals", 'baby-animals-21-fox-kit', has("Baby animals")],
  ["Animal tracks", 'animal-tracks-2-gray-wolf', has("Animal tracks")],
  ["Animal skeletons", 'animal-skeletons-27-turtle-skeleton', has("Animal skeletons")],
  ["Hands", 'hands-25-heart-hands', has("Hands")],
  ["Feet and shoes", 'feet-and-shoes-11-basketball-shoe', has("Feet and shoes")],
  ["Human eyes", 'human-eyes-33-doll-lashes', has("Human eyes")],
  ["Noses, mouths and ears", 'noses-mouths-and-ears-31-vampire-fangs', has("Noses, mouths and ears")],
  ["Hairstyles", 'hairstyles-29-bantu-knots', has("Hairstyles")],
  ["Facial expressions", 'facial-expressions-27-terrified', has("Facial expressions")],
  ["Body poses", 'body-poses-13-star-jump', has("Body poses")],
  ["Dancers", 'dancers-35-flamenco-dancer', has("Dancers")],
  ["Athletes", 'athletes-in-action-45-archer', has("Athletes")],
  ["Mushrooms", 'mushrooms-1-fly-agaric', has("Mushrooms")],
  ["Cacti and succulents", 'cacti-and-succulents-47-spiral-aloe', has("Cacti and succulents")],
  ["Houseplants", 'houseplants-45-tropical-pitcher-plant', has("Houseplants")],
  ["Herbs and vegetables", 'herbs-and-vegetables-19-beet', has("Herbs and vegetables")],
  ["Mountains", 'mountains-29-flag-on-the-summit', starts("Mountains: ")],
  ["Deserts", 'deserts-3-camel-caravan', has("Deserts")],
  ["Waterfalls", 'waterfalls-3-twin-falls', has("Waterfalls")],
  ["Castles", 'castles-31-castle-on-a-rocky-crag', has("Castles")],
  ["Barns", 'barns-17-log-barn', has("Barns")],
  ["Lighthouses", 'lighthouses-3-diamond-pattern-lighthouse', has("Lighthouses")],
  ["Bridges", 'bridges-3-tower-drawbridge', has("Bridges")],
  ["City skylines", 'city-skylines-11-dallas', has("City skylines")],
  ["Doors and windows", 'doors-and-windows-21-door-with-lion-knocker', has("Doors and windows")],
  ["Famous landmarks", 'famous-landmarks-3-statue-of-liberty', has("Famous landmarks")],
  ['Animal eyes', 'eye-28-tiger', starts('Animal eyes: ')],
  ['2D shapes', 'shape2d-732-epitrochoid-13-6-7', starts('2D shapes: ')],
  ['3D', '3d-shapes', starts('3D: ')],
  ['Techniques', 'technique-drawings', has('Drawing techniques', 'Painting techniques', 'Printmaking techniques', 'Ceramics and glass', 'Embroidery and stitching', 'Fiber and textile arts', 'Sculpture and carving', 'Metalwork and jewelry', 'Wood, leather and surfaces', 'Paper and photography')],
  ['Hatching', 'line-hatch-pear-left-upright', starts('Hatching: ')],
  ['Cross-hatching', 'hatch-teapot-left-upright', starts('Cross-hatching: ')],
  ['Tick hatching', 'tick-hatch-cactus-left-upright', starts('Tick hatching: ')],
  ['Woven hatching', 'woven-hatch-ball-of-yarn-left-upright', starts('Woven hatching: ')],
  ['Stippling', 'stipple-mushroom-right-bold', starts('Stippling: ')],
  ['Dashing', 'dash-mountain-right-level', starts('Dashing: ')],
  ['Scribble shading', 'scribble-round-tree-right-level', starts('Scribble shading: ')],
  ['Scumbling', 'scumble-cloud-right-larger', starts('Scumbling: ')],
  ['Feathering', 'feather-acorn-right-curved', starts('Feathering: ')],
  ['Side shading', 'side-boot-right-level', starts('Side shading: ')],
  ['Gradation', 'gradation-vase-right-slanted', starts('Gradation: ')],
  ['Layering', 'layered-apple-right-firm-touch', starts('Layering: ')],
  ['Burnishing', 'burnish-bell-pepper-right-glossy', starts('Burnishing: ')],
  ['Smudging', 'smudge-moon-right-deep', starts('Smudging: ')],
  ['Stump blending', 'stump-egg-right-pale', starts('Stump blending: ')],
  ['Powder shading', 'powder-pumpkin-right-light-dusting', starts('Powder shading: ')],
  ['Lifting out', 'lift-drinking-glass-right-broad-lifts', starts('Lifting out: ')],
  ['Reductive drawing', 'reductive-lamp-right-deep-ground', starts('Reductive drawing: ')],
  ['Mass drawing', 'mass-hat-left-upright-blocks', starts('Mass drawing: ')],
  ['Line weight', 'weight-cherries-right-bold-weight', starts('Line weight: ')],
  ['Cross-contour', 'contour-shell-right-bands-around', starts('Cross-contour: ')],
  ['Modified contour', 'modified-potted-plant-1-few-glances', starts('Modified contour: ')],
  ['Tilted contour', 'contour-tilted-banana-left-bands-leaning-right', starts('Tilted contour: ')],
  ['Blind contour', 'blind-goblet-1-quick-eye', starts('Blind contour: ')],
  ['Gesture', 'gesture-jumping-for-joy-facing-one-way-30', starts('Gesture: ')],
  ['Silverpoint', 'silverpoint-teapot-left-cool-ground', starts('Silverpoint: ')],
  ['Goldpoint', 'goldpoint-pear-left-buff-ground', starts('Goldpoint: ')],
  ['Calligraphic line', 'calligraphic-vase-left-broad-chisel', starts('Calligraphic line: ')],
  ['Implied line', 'implied-mushroom-left-small-breaks', starts('Implied line: ')],
  ['Indented line', 'indented-shell-left-ringed-grooves', starts('Indented line: ')],
  ['Trois crayons', 'trois-apple-left-buff-paper', starts('Trois crayons: ')],
  ['Underdrawing', 'underdrawing-teapot-left-cross-hatched-finish', starts('Underdrawing: ')],
  ['Envelope method', 'envelope-boot-left-close-envelope', starts('Envelope method: ')],
  ['Grid method', 'grid-cactus-left-large-squares', starts('Grid method: ')],
  ['Sighting', 'sighting-lamp-left-unit-from-the-height', starts('Sighting: ')],
  ['Contour hatching', 'contour-303-owl', starts('Contour hatching: ')],
  ['Circulism', 'circulism-107-pug', starts('Circulism: ')],
  ['Chiaroscuro', 'chiaroscuro-pear-left-background-fading-to-light', starts('Chiaroscuro: ')],
  ['Heightening with white', 'heightening-vase-left-cool-grey-paper', starts('Heightening with white: ')],
  ['Lost and found edges', 'lost-apple-left-a-few-lost-edges', starts('Lost and found edges: ')],
  ['Tonal ground drawing', 'tonal-teapot-left-mid-grey-ground', starts('Tonal ground drawing: ')],
  ['Value blocking', 'value-mushroom-left-five-values', starts('Value blocking: ')],
  ['Construction drawing', 'construction-teapot-left-balls-and-cylinders-first', starts('Construction drawing: ')],
  ['Foreshortening', 'foreshortening-cooking-pot-left-tipped-away', starts('Foreshortening: ')],
  ['Frottage', 'frottage-hat-left-over-leaf-veins', starts('Frottage: ')],
  ['Ink wash', 'ink-teapot-left-sepia-ink', starts('Ink wash: ')],
  ['Line and wash', 'line-cherries-left-loose-wash', starts('Line and wash: ')],
  ['Negative space', 'negative-cactus-left-crossed-background', starts('Negative space drawing: ')],
  ['Notan study', 'notan-round-tree-left-counterchange', starts('Notan study: ')],
  ['Pen flicking', 'pen-lemon-left-long-flicks', starts('Pen flicking: ')],
  ['Technical drawings', 'draft-spur-gear-1', has('Power transmission', 'Bearings and bushes', 'Flanges and pipework', 'Fasteners and springs', 'Engine and rotating parts', 'Brackets and plates', 'Levers, cams and linkages')],
  ['Perspective', 'persp-castle-28--30-null-2-35', has('One-point perspective', 'Two-point perspective', 'Three-point perspective')],
  ['Ancient art', 'hist-16-vase', has('Paleolithic cave art', 'Neolithic art', 'Mesopotamian', 'Ancient Egyptian', 'Indus Valley', 'Cycladic', 'Minoan', 'Mycenaean', 'Shang bronze', 'Olmec', 'Nok', 'Assyrian', 'Greek Geometric', 'Scythian animal style', 'Etruscan', 'Archaic Greek', 'Achaemenid Persian', 'Classical Greek', 'La Tène Celtic', 'Hellenistic')],
  ['Medieval and world art', 'hist-29-crowned-head', has('Roman', 'Han dynasty', 'Nazca', 'Gandharan', 'Fayum portraiture', 'Early Christian', 'Classic Maya', 'Gupta', 'Byzantine', 'Migration Period', 'Coptic', 'Asuka Buddhist', 'Tang dynasty', 'Insular', 'Early Islamic', 'Carolingian', 'Viking', 'Khmer', 'Ottonian', 'Song landscape', 'Chola bronze', 'Romanesque', 'Ife', 'Gothic')],
  ['Renaissance to Rococo', 'hist-61-mountain', has('Persian miniature', 'Proto-Renaissance', 'International Gothic', 'Early Renaissance', 'Benin court art', 'Early Netherlandish', 'Aztec (Mexica)', 'Inca', 'High Renaissance', 'Northern Renaissance', 'Venetian School', 'Mannerism', 'Mughal miniature', 'Rajput painting', 'Baroque', 'Dutch Golden Age', 'Ukiyo-e', 'Rococo', 'Neoclassicism')],
  ['Nineteenth century art', 'hist-75-moon-and-stars', has('Romanticism', 'Hudson River School', 'Barbizon School', 'Realism', 'Pre-Raphaelites', 'Academic art', 'Arts and Crafts', 'Aestheticism', 'Impressionism', 'Symbolism', 'Neo-Impressionism', 'Post-Impressionism', 'Art Nouveau')],
  ['Modern art', 'hist-79-frontal-face', has('Fauvism', 'Expressionism', 'Cubism', 'Futurism', 'Abstract art', 'Suprematism', 'Constructivism', 'Dada', 'De Stijl', 'Bauhaus', 'Art Deco', 'Mexican Muralism', 'Surrealism', 'Social Realism', 'Abstract Expressionism', 'Pop Art', 'Op Art', 'Minimalism', 'Conceptual art', 'Land art', 'Photorealism', 'Street art', 'Neo-Expressionism', 'Digital and generative art')],
  ['Stick comics', 'stick-house', starts('Stick comics: ')],
  ['Art styles', 'art-styles', starts('Art: ')],
  ['Garden', 'watering-can', has('Garden friends', 'Garden things')],
  ['Two lines', 'two-line-drawings', starts('Two lines: ')],
  ['Three lines', 'three-line-drawings', starts('3-line ')],
  ['Five lines', 'five-line-drawings', starts('Five lines: ')],
  ['Everyday signs', 'sym-0026', has('Keyboard symbols', 'Punctuation and marks', 'Money and letterlike', 'Signs and fun symbols', 'Music, weather and zodiac', 'Keys and technical')],
  ['Arrows and shapes', 'sym-2605', has('Arrows', 'Shapes', 'Stars, flowers and sparkles', 'Lines and boxes', 'More symbols')],
  ['Maths and numbers', 'sym-221a', has('Maths', 'Maths letters', 'Numbers and fractions')],
  ['Games and faces', 'sym-265e', has('Cards, chess and dice', 'Game pieces and cards', 'Faces and pictures')],
  ['Alphabets', 'sym-3042', has('Latin letters', 'Accents and marks', 'Greek letters', 'Greek', 'Cyrillic', 'Armenian', 'Georgian', 'Hebrew', 'Arabic', 'Braille', 'Japanese, Korean and Bopomofo', 'Other alphabets')],
];
const cap = s => s[0].toUpperCase() + s.slice(1), slug = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const short = g => cap(g.replace(/^(?:Showpiece )(?=[a-z])|^(Cards|Graffiti|Fun drawings|Surreal ink|Countries|US states|Visual tools|Funnier|Funny|Camping|Plush produce|Plush toys|Construction drawing|Foreshortening|Frottage|Ink wash|Line and wash|Negative space drawing|Notan study|Pen flicking|Stick comics|Contour hatching|Circulism|Chiaroscuro|Heightening with white|Lost and found edges|Tonal ground drawing|Value blocking|Trois crayons|Underdrawing|Envelope method|Grid method|Sighting|Silverpoint|Goldpoint|Calligraphic line|Implied line|Indented line|Hatching|Cross-hatching|Tick hatching|Woven hatching|Stippling|Dashing|Scribble shading|Scumbling|Feathering|Side shading|Gradation|Layering|Burnishing|Smudging|Stump blending|Powder shading|Lifting out|Reductive drawing|Mass drawing|Line weight|Cross-contour|Modified contour|Tilted contour|Blind contour|Gesture|Dinosaurs|Dragons and unicorns|Food|Sweets|Fruit and veg|Mermaids and fairies|Monsters|Robots|Space|Christmas|Halloween|Holidays|Pirates|Toys|Clothes|Jewelry|Instruments|Sports gear|Tools|Puzzles|Dogs|Cats|More birds|Everyone|Hearts|Stars|Vehicles|Cityscapes|Naturescapes|Trees|Houses|At home|Leaves|Stained glass|Wildflowers|Plush|3D|Art|Two lines|Five lines): |^3-line |^Goofy /, '').replace(/ mandalas$/, ''));

/* ---------- 1. wrap every file ---------- */
fs.mkdirSync(OUT, { recursive: true });
const files = fs.readdirSync(HERE).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).filter(f => !SYSTEM.includes(f)), grouped = Object.values(TOGETHER).flat();
const loose = files.filter(f => !grouped.includes(f)).sort((a, b) => (ORDER.indexOf(a) + 1 || 999) - (ORDER.indexOf(b) + 1 || 999) || (a < b ? -1 : 1));
const wrap = (name, src) => { const own = [...src.matchAll(/\bconst (FLOWERS|ANIMALS|SCENES|SYMBOLS) = \[/g)].pop(), list = own ? own[1] : 'FLOWERS'; return `/* made by build.js; change the original file instead */\nPACK(${JSON.stringify(name)}, () => {\n${own ? '' : 'const FLOWERS = [];\n'}${src}\n;return ${list}; });\n`; };
/* some files try out pictures until no two are alike. The search is done once here, and only its answer goes to the page */
const settle = (name, src) => {
  const a = src.indexOf('/* every picture and every name is different'), b = src.indexOf('\n});\nglobalThis.', a); if (a < 0 || b < 0) return src;
  const loop = src.slice(a, b), hook = 'OUT.push(f);'; if (loop.split(hook).length !== 2) return src;
  const c = vm.createContext({ console }); vm.runInContext(read('sketch.js') + '\nvar ANSWER = [];', c);
  vm.runInContext(`{ const FLOWERS = [];\n${src.slice(0, a)}${loop.replace(hook, "OUT.push(f); ANSWER.push([FAM.findIndex(q => q[0] === group), sd, PAL.indexOf(c), jj, name, f.id]);")}${src.slice(b)}\n}`, c);
  return `${src.slice(0, a)}/* the answer to the search for pictures that are all different: family, seed, colours, arrangement, name, id */\n${JSON.stringify(c.ANSWER)}.forEach(([g, sd, k, jj, name, id]) => { const [group, , fn, tip] = FAM[g], c = PAL[k]; OUT.push({ id, name, latin: '', group, tip, draw: S => { S.finish = () => make(fn, sd, c, jj).P.finish(); } });${src.slice(b)}`;
};
/* the symbol files are long tables, so they are cut up by group */
const cut = (name, src) => {
  const m = /for \(const \[cp, name, group[^\]]*\] of /.exec(src); if (!m) return null; const a = m.index + m[0].length, b = src.indexOf(') {\n', a), rows = JSON.parse(src.slice(a, b)), by = new Map();
  rows.forEach(r => (by.get(r[2]) || by.set(r[2], []).get(r[2])).push(r));
  return [...by].map(([g, R]) => [`${name}-${slug(g)}`, src.slice(0, a) + JSON.stringify(R) + src.slice(b).replace(/\nfor \(const f of SYMBOLS\).*/, '')]);
};
const packs = [...Object.entries(TOGETHER).map(([n, L]) => [n, [...(BORROWS[n] || []), ...L].filter(f => files.includes(f)).map(f => read(f + '.js')).join('\n')]), ...loose.flatMap(f => { const s = read(f + '.js'); return cut(f, s) || [[f, settle(f, [...(BORROWS[f] || []).map(b => read(b + '.js')), s].join('\n'))]]; })].map(([n, s]) => [slug(n), wrap(n === slug(n) ? n : slug(n), n.startsWith('symbols2') ? 'const SYMBOLS = [];\n' + s : s)]);
const keep = new Set(packs.map(([n]) => `pack-${n}.js`)); fs.readdirSync(OUT).filter(f => f.startsWith('pack-') && !keep.has(f)).forEach(f => fs.unlinkSync(path.join(OUT, f)));
packs.forEach(([n, s]) => put(`pack-${n}.js`, s));

/* ---------- 2. look at every drawing ---------- */
const box = vm.createContext({ console }), got = {}; box.PACK = (n, f) => { got[n] = f(); }; vm.runInContext(read('sketch.js') + '\nvar SK = Sketch;', box);
let old = {}; try { old = JSON.parse(read('built/cache.json')); } catch { }
const cache = {}, core = read('sketch.js'), LEVELS = { flower: [12, 18, 28], animal: [8, 12, 16], scene: [7, 11, 16], symbol: [3, 6, 12] }, level = (n, k) => { const i = LEVELS[k].findIndex(m => n <= m); return i < 0 ? 3 : i; };
const kindOf = (n, d) => n === 'animals' ? 'animal' : n === 'landscapes' ? 'scene' : n.startsWith('symbols') ? 'symbol' : 'flower';
const make = (f, k, v = 0) => { const s = new box.SK(k === 'animal' ? f.id + v : f.id); (k === 'animal' ? f.views[v] : f).draw(s); return { W: 400, H: 500, clips: [], ...(k === 'animal' || k === 'scene' ? s.finish(500, 400) : s.finish()) }; };
/* the main colour of a drawing, as one of 36 steps round the colour wheel; "x" when it is black and white */
const hueOf = c => { if (!/^#[0-9a-f]{6}/i.test(c)) return null; const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(c.substr(i, 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }), l = Math.cbrt(.4122 * r + .5363 * g + .0815 * b), m = Math.cbrt(.2119 * r + .6807 * g + .1074 * b), s = Math.cbrt(.0883 * r + .2817 * g + .63 * b), A = 1.978 * l - 2.4286 * m + .4506 * s, B = .026 * l + .7828 * m - .8087 * s; return [(Math.atan2(B, A) * 180 / Math.PI + 360) % 360, Math.hypot(A, B)]; };
const colour = d => {
  const W = new Array(36).fill(0); for (const f of d.fills) { const c = f.c[0] === '@' ? d.grads[+f.c.slice(1)].c.slice(-1)[0] : f.c, h = hueOf(c); if (!h || h[1] < .03) continue; const P = (f.d.match(/-?[\d.]+/g) || []).map(Number); let a = 0; for (let i = 0; i + 3 < P.length; i += 2) a += P[i] * P[i + 3] - P[i + 2] * P[i + 1]; W[Math.floor(h[0] / 10) % 36] += Math.min(60000, Math.abs(a / 2)) ** .8 * h[1]; }
  const S = W.map((w, i) => w + .6 * (W[(i + 1) % 36] + W[(i + 35) % 36])), m = Math.max(...S); return m ? S.indexOf(m).toString(36) : 'x';
};
const groups = [], ids = new Set(), at = {}, t0 = Date.now(); let fresh = 0;
for (const [n, src] of packs) {
  vm.runInContext(src, box); const kind = kindOf(n), key = crypto.createHash('sha1').update(core + src).digest('hex').slice(0, 16), was = old[key]; if (!was) fresh++;
  cache[key] = got[n].map((f, i) => {
    const w = was ? was[i] : kind === 'animal' ? (() => { const D = f.views.map((_, v) => make(f, kind, v)); return [D.map(d => d.steps.length).join(), [...new Set(D.map(d => level(d.steps.length, kind)))].join(''), colour(D[0])]; })() : (() => { const d = make(f, kind), s = d.steps.length; return [String(s), String(level(f.size || (/^(tech|contour)-/.test(f.id) ? Math.ceil(d.steps.reduce((a, x) => a + x.lines.length, 0) / 4) : s), kind)), colour(d)]; })();
    let id = f.id; if (ids.has(id)) id += '-drawing'; if (ids.has(id)) throw Error(`two drawings are called ${id}`); ids.add(id); at[id] = [f, kind]; at[n] = at[n] || [f, kind, id];
    let g = groups.find(q => q.g === f.group && q.kind === kind); if (!g) groups.push(g = { g: f.group, kind, rows: [] }); g.rows.push([f.name, kind === 'animal' ? '' : f.latin || '', ...w, id, n]); return w;
  });
  if (!was) put('cache.json', JSON.stringify({ ...old, ...cache })); /* saved as it goes, so a stopped run can carry on */
}
put('cache.json', JSON.stringify(cache));

/* ---------- 3. tiles and catalogue ---------- */
const tiles = TILES.map(([name, cover, test]) => ({ name, cover, groups: groups.filter(q => test(q.g, q.kind)) })).filter(t => t.groups.length), placed = new Set(tiles.flatMap(t => t.groups));
for (const q of groups) if (!placed.has(q)) { const file = q.rows[0][6], name = cap(file.replace(/[-_]/g, ' ').replace(/ drawings$/, '')); let t = tiles.find(t => t.name === name); if (!t) tiles.push(t = { name, cover: file, groups: [] }); t.groups.push(q); }
const COVER = JSON.parse(fs.existsSync(path.join(HERE, 'covers.json')) ? read('covers.json') : '{}');
const small = d => { const r = s => s.replace(/-?\d+\.\d+/g, v => String(Math.round(+v))), G = i => `g${i}`, col = c => c[0] === '@' ? `url(#${G(c.slice(1))})` : c; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${d.W} ${d.H}"><defs>${d.grads.map((g, i) => `<radialGradient id="${G(i)}" gradientUnits="userSpaceOnUse" cx="${g.x}" cy="${g.y}" r="${g.r}">${g.c.map((c, k) => `<stop offset="${k / (g.c.length - 1)}" stop-color="${c}"/>`).join('')}</radialGradient>`).join('')}${d.clips.map((c, i) => `<clipPath id="c${i}"><path d="${r(c)}"/></clipPath>`).join('')}</defs>${d.fills.map(f => `<path d="${r(f.d)}" fill="${col(f.c)}"${f.e ? ' fill-rule="evenodd"' : ''}${f.k >= 0 ? ` clip-path="url(#c${f.k})"` : ''}/>`).join('')}<g fill="none" stroke="#1b1c24" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${d.steps.filter(s => !s.guide).flatMap(s => s.lines).map(l => l.w < .4 ? `<path d="${l.d}" stroke-width="${(3.4 * l.w).toFixed(1)}"/>` : `<path d="${r(l.d)}"/>`).join('')}</g></svg>`; };
fs.readdirSync(OUT).filter(f => f.startsWith('cover-')).forEach(f => fs.unlinkSync(path.join(OUT, f)));
const shelf = tiles.map(t => { const want = COVER[t.name] || t.cover, m = /^(.+)-([1-5])$/.exec(want), hit = at[want] || (m && at[m[1]]) || at[t.groups[0].rows[0][5]], v = m && !at[want] ? m[2] - 1 : 0, d = make(hit[0], hit[1], v), f = `cover-${slug(t.name)}.svg`; put(f, small(d)); const n = t.groups.reduce((a, q) => a + q.rows.length, 0); return { name: t.name, n: hit[1] === 'animal' ? n * 5 : n, cover: f, wide: d.W > d.H ? 1 : 0, full: d.fills.some(f => { const P = (f.d.match(/-?[\d.]+/g) || []).map(Number), X = P.filter((_, i) => i % 2 === 0), Y = P.filter((_, i) => i % 2); return Math.max(...X) - Math.min(...X) > d.W * .86 && Math.max(...Y) - Math.min(...Y) > d.H * .86; }) ? 1 : 0, hue: colour(d) }; });
const total = shelf.reduce((a, t) => a + t.n, 0);
/* the drawing a new visitor sees first */
const OPENER = COVER.first || 'wf-red-kangaroo-paw', om = /^(.+)-([1-5])$/.exec(OPENER), oid = at[OPENER] ? OPENER : om[1], orow = groups.flatMap(q => q.rows.filter(r => r[5] === oid).map(r => [...r, q.kind]))[0];
/* pictures in the folder my-pictures become drawings on the visitor's own device */
const PICS = fs.existsSync(path.join(HERE, 'my-pictures')) ? fs.readdirSync(path.join(HERE, 'my-pictures')).filter(f => /\.(jpe?g|jfif|png|webp|gif|bmp|svg|avif|ico|tiff?|tga|psd|p[pgb]m|qoi|pcx|hei[cf])$/i.test(f)).sort() : [];
put('shelf.js', `/* made by build.js */\nconst PICTURES = ${JSON.stringify(PICS)};\nconst SHELF = ${JSON.stringify(shelf)}, TOTAL = ${total}, FIRST = ${JSON.stringify({ n: orow[0], l: orow[1], s: orow[2], d: orow[3], c: orow[4], id: oid, p: orow[6], k: orow[7], v: at[OPENER] ? 0 : om[2] - 1 })};\n`);
const lines = tiles.flatMap((t, i) => t.groups.map(q => { const pre = q.rows[0][5].slice(0, q.rows[0][5].length - slug(q.rows[0][0]).length), many = new Set(q.rows.map(r => r[6])).size > 1; return { t: i, g: q.g, s: short(q.g), k: q.kind, p: q.rows[0][6], pre, r: q.rows.map(r => [r[0], r[1], r[2], r[3], r[4], r[5] === pre + slug(r[0]) ? '' : r[5], many ? r[6] : ''].join('\t').replace(/\t+$/, '')).join('\n') }; }));
put('catalog.js', `/* made by build.js: one line for every drawing */\nCATALOG(JSON.parse(${JSON.stringify(JSON.stringify(lines))}));\n`);
console.log(`${ids.size} drawings, ${total} with every version, ${tiles.length} tiles, ${packs.length} packs (${fresh} new) in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
console.log(shelf.map(t => `${t.name} ${t.n} ${t.hue}`).join(' | '));
