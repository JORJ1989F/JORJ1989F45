# Harmony Draws Everything Beta

The working version. Changes are made here; the original stays as it is in JORJ1989F01 (`games/learn-to-draw`). The Beta has its own saves, and copies yours from the original the first time it opens.

Draws a picture one line at a time and shows you how. Press Play and watch the pencil, or use Back and Next. "Draw on top" lets you trace on the page.

- 98,782 drawings: 326 animals in five versions each, 500 landscapes, 5,938 symbols and letters, 2,500 line drawings in 41 subjects (dogs, horses, hands, castles, waterfalls, animal eyes), 2,500 2D shapes (polygons, stars, spirals, spirographs, block shapes, fractals), and 85,714 plush toys, perspective drawings, art-history studies in 100 styles, stick figure comics, technique studies (hatching, stippling, blending and 47 more), dinosaurs, dragons, unicorns, mermaids, monsters, robots, planets, food, sweets, toys, tools, clothes, jewels, instruments, holidays, pirates, mazes, hearts, stars, cats, dogs, birds, trees, houses, vehicles, household objects, cityscapes, naturescapes, flowers, leaves, plush animals, fish, mandalas, people, buildings, stained glass windows and more
- The page is a spiral pad on a sheet of coloured paper. The sheet takes its colour from the drawing: the opposite colour while you draw, then the drawing's own colour when it is finished
- The wire of the pad is the timeline: one loop for every step. Drag along it to move through the drawing
- The categories stand under headings, like the index of a book. The headings are the list `INDEX` in `harmony.js`; a new category that is not in it goes under the last one
- Every line plays a note, and every colour has its own key. "Notes on" turns it off
- **The flipbook** at the top (`flipbook.gif`, and `flipbook-small.gif` for phones) shows one page from each of the groups. "Flip through every one" turns it into a live book with every drawing as a page (`flipbook.js`), and the two menus choose a category and a sub-category
- **Make a scene** puts three to seven things that belong together on a background that suits them, a new one every time, and shows how to draw each part. There are 23 themes. To add one, add a row to `T` in `scene.js`
- **Import image** turns a picture into a drawing with steps, on the visitor's own device; nothing is uploaded. It opens JPG, PNG, WebP, GIF, BMP, SVG, AVIF, ICO, TIFF, PSD, TGA, QOI, PCX and PPM/PGM/PBM, and HEIC where the browser can (Safari). Dragging a file onto the page and pasting work too. `trace.js` finds the lines, `decode.js` opens the rarer files

## Your own pictures

Put a picture in the folder `my-pictures`. On GitHub Pages it shows up in the gallery under **My pictures** by itself, named after its file. Anywhere else, run `node build.js` once so that the list is updated.

There are 53 test pictures there now, in 16 kinds of file. 47 are this app's own drawings, painted in colour. The photos are free to use (public domain or CC0), from the scikit-image collection: coffee cup by Rachel Michetti, cat by Stefan van der Walt, horse by Andreas Preuss, rocket by SpaceX, astronaut by NASA, and coins from the Brooklyn Museum. Delete any you do not want.

## How to add drawings

1. Put your file in this folder, for example `boats.js`. It adds to the list `FLOWERS` with the tools in `sketch.js`, like `fish.js` does. Every drawing needs its own `id`.
2. Run `node build.js`. The first run looks at every drawing (about three minutes); after that only new or changed files are looked at.
3. Commit your file and the folder `built`.

That is all. **Do not add script tags to `index.html`, and do not add counts anywhere.** The new file gets its own tile in the gallery by itself. To give it a nicer name, a place in the order or another cover picture, add a line to `TILES` and `ORDER` at the top of `build.js`.

## What is what

- `index.html`, `harmony.js`: the page, the player, the colours, the notes and the gallery
- `engine.js`: works out drawings and paints the small pictures, in the background. A file of drawings is fetched only when somebody opens something from it
- `build.js`: makes the folder `built` from the drawing files. Each file is wrapped on its own, so a helper with the same name in two files cannot break anything
- `sketch.js`: the drawing engine. It hides the lines that pass behind something in front
- Every other `.js` file here holds drawings. The animals are `rig-quad.js` to `critters.js`, and the landscapes are `scene-kit.js`, `scenes1.js` and `scenes2.js`
- Finished drawings are remembered in this browser
- Lettering: Andika, made for people who are learning to read, under the SIL Open Font License (`fonts/`). Symbol shapes come from DejaVu Sans and Noto Sans CJK

Produced by Jack Orville Rose Jr

## Art credits

- `fun-drawings-a.js`: art from [OpenMoji](https://openmoji.org), licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changed here: split into drawing steps. That file is shared under the same license.
- `fun-drawings-b-1.js` and `fun-drawings-b-2.js`: art from [game-icons.net](https://game-icons.net) by Lorc, Delapouite and others, licensed [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Changed here: turned into outlines and split into drawing steps.
