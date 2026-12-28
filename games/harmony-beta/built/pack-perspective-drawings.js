/* made by build.js; change the original file instead */
PACK("perspective-drawings", () => {
const FLOWERS = [];
/* 5,000 perspective drawings: 100 three-dimensional subjects, each seen 50 ways. */
{
const MODELS = [["Cube","b 0 0 0 4 4 4"],["Long box","b 0 0 0 8 3 3"],["Tall box","b 0 0 0 3 8 3"],["Stacked cubes","b 0 0 0 4 4 4;b 1 4 1 3 3 3;b 1.5 7 1.5 2 2 2"],["Cylinder","c 2 0 2 2 6"],["Cone","k 3 0 3 3 6"],["Pyramid","p 0 0 0 6 5 6"],["Triangular prism","g 0 0 0 5 4 7"],["Solids group","b 0 0 0 3 3 3;c 6 0 1 1.5 5;p 2 0 5 3 4 3;k 8 0 5 1.5 3"],["Block letter L","b 0 0 0 2 8 2;b 2 0 0 4 2 2"],["Block letter T","b 2 0 0 2 6 2;b 0 6 0 6 2 2"],["Block letter H","b 0 0 0 2 8 2;b 4 0 0 2 8 2;b 2 3 0 2 2 2"],["Block letter E","b 0 0 0 2 9 2;b 2 0 0 3 2 2;b 2 3.5 0 2 2 2;b 2 7 0 3 2 2"],["Block letter U","b 0 0 0 2 8 2;b 4 0 0 2 8 2;b 2 0 0 2 2 2"],["Steps","b 0 0 0 6 1 6;b 0 1 0 6 1 4.5;b 0 2 0 6 1 3;b 0 3 0 6 1 1.5"],["Spiral steps","b 0 0 0 2 1 2;b 2 0 0 2 2 2;b 4 0 0 2 3 2;b 4 0 2 2 4 2;b 4 0 4 2 5 2;b 2 0 4 2 6 2;b 0 0 4 2 7 2"],["Winners podium","b 0 0 0 3 3 3;b 3 0 0 3 4.5 3;b 6 0 0 3 2 3"],["Table","b 0 3 0 8 .5 5;b .3 0 .3 .5 3 .5;b 7.2 0 .3 .5 3 .5;b .3 0 4.2 .5 3 .5;b 7.2 0 4.2 .5 3 .5"],["Chair","b 0 3 0 4 .5 4;b .1 0 .1 .4 3 .4;b 3.5 0 .1 .4 3 .4;b .1 0 3.5 .4 3 .4;b 3.5 0 3.5 .4 3 .4;b .1 3.5 .1 .4 4 .4;b 3.5 3.5 .1 .4 4 .4;b .5 6 .1 3 1.2 .3"],["Stool","c 2 3 2 2 .5;b .8 0 .8 .4 3 .4;b 2.8 0 .8 .4 3 .4;b .8 0 2.8 .4 3 .4;b 2.8 0 2.8 .4 3 .4"],["Bench","b 0 2 0 9 .4 3;b 0 3.4 0 9 1.4 .3;b .3 0 .2 .5 2 2.6;b 8.2 0 .2 .5 2 2.6;b .3 2.4 0 .4 1 .4;b 8.3 2.4 0 .4 1 .4"],["Desk","b 0 3.5 0 9 .5 4.5;b .2 0 .3 2.6 3.5 3.9;b 8.3 0 .3 .5 3.5 .5;b 8.3 0 3.7 .5 3.5 .5;b 3.5 4 .5 3 2 .3;b 4.7 4 .8 .6 .3 .6;b 3.5 4 2.6 3 .2 1.2"],["Bed","b 0 0 0 7 1.5 10;b .2 1.5 .2 6.6 1 9.6;b 0 0 -.6 7 5 .6;b .8 2.5 .6 2.4 .8 1.6;b 3.8 2.5 .6 2.4 .8 1.6;b 0 0 10 7 2.6 .5"],["Sofa","b 0 0 0 10 2 4.5;b 0 2 0 10 3.2 1.2;b 0 2 1.2 1.3 1.4 3.3;b 8.7 2 1.2 1.3 1.4 3.3;b 1.4 2 1.3 3.55 .8 3.1;b 5.05 2 1.3 3.55 .8 3.1"],["Armchair","b 0 .5 0 5 1.8 5;b 0 2.3 0 5 3.5 1.3;b 0 2.3 1.3 1.2 1.6 3.7;b 3.8 2.3 1.3 1.2 1.6 3.7;b .2 0 .2 .5 .5 .5;b 4.3 0 .2 .5 .5 .5;b .2 0 4.3 .5 .5 .5;b 4.3 0 4.3 .5 .5 .5"],["Bookcase","b 0 0 0 .4 9 2;b 6.6 0 0 .4 9 2;b .4 0 0 6.2 .4 2;b .4 3 0 6.2 .3 2;b .4 6 0 6.2 .3 2;b .4 8.6 0 6.2 .4 2;b .7 3.3 .3 .6 2.2 1.4;b 1.4 3.3 .3 .5 1.8 1.4;b 2 3.3 .3 .7 2.4 1.4;b 3.8 6.3 .3 .6 1.9 1.4;b 4.5 6.3 .3 .6 2.1 1.4;b 1 .4 .3 2 1.2 1.4"],["Chest of drawers","b 0 .6 0 7 6 3.5;b .4 1 3.5 6.2 1.5 .2;b .4 2.9 3.5 6.2 1.5 .2;b .4 4.8 3.5 6.2 1.5 .2;b 3 1.6 3.7 1 .3 .3;b 3 3.5 3.7 1 .3 .3;b 3 5.4 3.7 1 .3 .3;b 0 0 0 .6 .6 .6;b 6.4 0 0 .6 .6 .6;b 0 0 2.9 .6 .6 .6;b 6.4 0 2.9 .6 .6 .6"],["Wardrobe","b 0 0 0 6 10 3;b .3 .5 3 2.6 9 .2;b 3.1 .5 3 2.6 9 .2;b 2.4 4.5 3.2 .25 1.2 .25;b 3.35 4.5 3.2 .25 1.2 .25;b -.3 10 -.3 6.6 .5 3.6"],["Fridge","b 0 0 0 4 9 3.5;b .2 .3 3.5 3.6 5.4 .25;b .2 6 3.5 3.6 2.7 .25;b 3.2 3 3.75 .25 2 .3;b 3.2 6.5 3.75 .25 1.4 .3"],["Stove","b 0 0 0 6 5 4;b .8 .8 4 4.4 2.8 .2;b 1.4 3.9 4.2 3.2 .25 .25;c 1.6 5 1.2 .8 .25;c 4.4 5 1.2 .8 .25;c 1.6 5 2.9 .8 .25;c 4.4 5 2.9 .8 .25;b 0 5 -.2 6 1.4 .4"],["Piano","b 0 3 0 9 4 2.5;b 0 3 2.5 9 .6 1.6;b .3 3.6 2.7 8.4 .2 1.1;b 0 0 0 .6 3 2.3;b 8.4 0 0 .6 3 2.3;b 3 0 4.8 3 1.8 1.6"],["Television","b 0 2.5 1 9 5.5 .5;b .3 2.8 1.5 8.4 4.9 .1;b 3.8 2 .9 1.4 .6 .7;b -.5 0 0 10 2 3"],["Lamp","c 2 0 2 2 .5;c 2 .5 2 .25 6;k 2 5.5 2 2.6 3"],["Bookshelf stack","b 0 0 0 6 1 4;b .5 1 .3 5 .9 3.5;b .2 1.9 .1 5.6 1.1 3.8;b 1 3 .5 4 .7 3;b .6 3.7 .2 4.8 1 3.6"],["Gift box","b 0 0 0 5 4 5;b -.2 4 -.2 5.4 1 5.4;b 2 0 5 1 4 .1;b 5 0 2 .1 4 1;b 2 5 -.2 1 .1 5.4;b 1.5 5.1 2 2 .8 1"],["Treasure chest","b 0 0 0 7 3 4;g 0 3 0 7 1.8 4;b 1 0 4 .5 3 .2;b 5.5 0 4 .5 3 .2;b 3 2.2 4 1 1.2 .3"],["Crate stack","b 0 0 0 4 4 4;b 4.3 0 .5 4 4 4;b 2 4 .5 4 3.5 3.5;b .5 0 4.4 3 3 3"],["Barrels","c 2 0 2 2 5;c 7 0 2 2 5;c 4.5 5 2 2 5"],["Mug","c 3 0 3 2.5 5;b 5.4 1 2.7 1.8 .6 .6;b 6.6 1 2.7 .6 3 .6;b 5.4 3.4 2.7 1.8 .6 .6"],["Dice","b 0 0 0 4 4 4;b 5.5 0 2 3 3 3;c 2 4 2 .5 .15;cz 1 1 4 .4 .15;cz 3 3 4 .4 .15;cx 4 2 2 .4 .15"],["House","b 0 0 0 8 5 7;g -.4 5 -.4 8.8 3 7.8;b 3.2 0 7 1.6 3 .2;b 1 2 7 1.4 1.4 .2;b 5.6 2 7 1.4 1.4 .2;b 6 5 1.5 .9 3.5 .9"],["Cabin","b 0 0 0 9 4 6;g -.5 4 -.5 10 3 7;b 1 0 6 1.6 2.8 .2;b 4 1.4 6 1.4 1.4 .2;b 6.5 1.4 6 1.4 1.4 .2;b -1 0 6 11 .4 2;b -.8 .4 7.6 .3 3 .3;b 9.5 .4 7.6 .3 3 .3;b -1 3.4 6 11 .3 2"],["Two storey house","b 0 0 0 7 8 6;g -.3 8 -.3 7.6 2.6 6.6;b 2.8 0 6 1.4 3 .2;b 1 1 6 1.2 1.4 .2;b 4.8 1 6 1.2 1.4 .2;b 1 5 6 1.2 1.4 .2;b 2.9 5 6 1.2 1.4 .2;b 4.8 5 6 1.2 1.4 .2;b 7 0 1 4 3.5 4.5;g 6.9 3.5 .9 4.2 1.4 4.7"],["Church","b 0 0 0 6 6 10;g -.2 6 -.2 6.4 3 10.4;b 1.5 0 10 3 11 3;p 1.4 11 9.9 3.2 5 3.2;b 2.3 0 13 1.4 2.8 .2;b 2.5 7 13 1 1.6 .2"],["Castle","b 2 0 2 8 5 8;c 2 0 2 1.6 8;c 10 0 2 1.6 8;c 2 0 10 1.6 8;c 10 0 10 1.6 8;k 2 8 2 2 3;k 10 8 2 2 3;k 2 8 10 2 3;k 10 8 10 2 3;b 5 0 10 2 3 .3"],["Tower","c 3 0 3 3 10;c 3 10 3 3.6 1;k 3 11 3 3.8 5;b 2.3 0 5.8 1.4 2.6 .4;b 2.6 5 5.8 .8 1.4 .3"],["Lighthouse","c 4 0 4 3 4;c 4 4 4 2.5 4;c 4 8 4 2 4;c 4 12 4 2.6 .5;c 4 12.5 4 1.4 1.8;k 4 14.3 4 1.8 1.6"],["Skyscraper","b 0 0 0 6 7 6;b .7 7 .7 4.6 6 4.6;b 1.5 13 1.5 3 4 3;b 2.8 17 2.8 .4 3 .4"],["City block","b 0 0 0 4 7 4;b 5 0 0 3 11 4;b 9 0 0 4 5 4;b 0 0 6 4 4 4;b 5 0 6 3 6 4;b 9 0 6 4 9 4"],["Street of houses","b 0 0 0 4 4 4;g 0 4 0 4 2 4;b 0 0 6 4 5 4;g 0 5 6 4 2 4;b 0 0 12 4 3.5 4;g 0 3.5 12 4 2 4;b 9 0 0 4 5 4;g 9 5 0 4 2 4;b 9 0 6 4 3.5 4;g 9 3.5 6 4 2 4;b 9 0 12 4 4.5 4;g 9 4.5 12 4 2 4"],["Shop","b 0 0 0 9 6 5;b -.3 6 -.3 9.6 .6 5.6;b -.3 3.6 5 9.6 .3 2;b 1 0 5 2 3 .2;b 4 .8 5 4 2.4 .2;b 1.5 4.3 5 6 1.2 .3"],["Barn","b 0 0 0 8 5 9;g -.3 5 -.3 8.6 4 9.6;b 2.5 0 9 3 3.6 .2;b 3.3 5.5 9.3 1.4 1.4 .2;c 11 0 3 2 9;k 11 9 3 2.2 2"],["Windmill","k 4 0 4 3.5 2;c 4 0 4 2.4 8;k 4 8 4 2.8 2.5;b 3.6 6.6 6.4 .8 .8 1;b 3.7 7.3 7.4 .6 5 .2;b 3.7 1.7 7.4 .6 5 .2;b 4.4 6.7 7.4 5 .6 .2;b -1.4 6.7 7.4 5 .6 .2"],["Factory","b 0 0 0 10 5 7;g 0 5 0 3.33 2 7;g 3.33 5 0 3.33 2 7;g 6.66 5 0 3.34 2 7;c 11.5 0 2 1 12;c 11.5 0 5 1 10"],["Temple","b 0 0 0 12 1 9;c 1.5 1 8 .6 6;c 4.5 1 8 .6 6;c 7.5 1 8 .6 6;c 10.5 1 8 .6 6;b 1 1 1 10 6 4;b .5 7 .5 11 1 8;g .5 8 .5 11 2.4 8"],["Pyramids","p 0 0 0 9 6 9;p 11 0 4 6 4 6;p 6 0 11 4 2.6 4"],["Stonehenge","b 0 0 0 1.4 5 1.4;b 3.6 0 0 1.4 5 1.4;b -.3 5 -.1 5.6 1 1.6;b 8 0 2 1.4 5 1.4;b 8 0 5.6 1.4 5 1.4;b 7.9 5 1.7 1.6 1 5.6;b 1 0 9 1.4 4 1.4;b 5 0 9 1.4 3 1.4"],["Archway","b 0 0 0 2 7 2;b 6 0 0 2 7 2;b 0 7 0 8 2 2;b -.3 9 -.3 8.6 .6 2.6;b 2 6 0 .8 1 2;b 5.2 6 0 .8 1 2"],["Colonnade","c 1 0 1 .7 6;c 4 0 1 .7 6;c 7 0 1 .7 6;c 10 0 1 .7 6;c 1 0 6 .7 6;c 4 0 6 .7 6;c 7 0 6 .7 6;c 10 0 6 .7 6;b 0 6 0 11 1 2;b 0 6 5 11 1 2"],["Bridge","b 0 4 0 16 .8 4;b 2 0 .3 1.4 4 3.4;b 7.3 0 .3 1.4 4 3.4;b 12.6 0 .3 1.4 4 3.4;b 0 4.8 0 16 .3 .2;b 0 5.8 0 16 .2 .2;b 0 5.8 3.8 16 .2 .2;b 0 4.8 0 .2 1 .2;b 5.3 4.8 0 .2 1 .2;b 10.6 4.8 0 .2 1 .2;b 15.8 4.8 0 .2 1 .2;b 0 4.8 3.8 .2 1 .2;b 5.3 4.8 3.8 .2 1 .2;b 10.6 4.8 3.8 .2 1 .2;b 15.8 4.8 3.8 .2 1 .2"],["Railway track","b 0 .3 0 .3 .3 20;b 3.7 .3 0 .3 .3 20;b -.6 0 1 5.2 .3 .8;b -.6 0 3.5 5.2 .3 .8;b -.6 0 6 5.2 .3 .8;b -.6 0 8.5 5.2 .3 .8;b -.6 0 11 5.2 .3 .8;b -.6 0 13.5 5.2 .3 .8;b -.6 0 16 5.2 .3 .8;b -.6 0 18.5 5.2 .3 .8"],["Road with lamps","b 0 0 0 .3 .2 24;b 7.7 0 0 .3 .2 24;b 3.85 0 1 .3 .1 3;b 3.85 0 7 .3 .1 3;b 3.85 0 13 .3 .1 3;b 3.85 0 19 .3 .1 3;c -1 0 2 .2 6;c -1 0 10 .2 6;c -1 0 18 .2 6;c 9 0 2 .2 6;c 9 0 10 .2 6;c 9 0 18 .2 6;b -1 6 1.8 1.6 .4 .4;b -1 6 9.8 1.6 .4 .4;b -1 6 17.8 1.6 .4 .4"],["Fence","b 0 0 0 .5 3 .5;b 3 0 0 .5 3 .5;b 6 0 0 .5 3 .5;b 9 0 0 .5 3 .5;b 12 0 0 .5 3 .5;b 0 1 .5 12.5 .4 .2;b 0 2.2 .5 12.5 .4 .2"],["Telegraph poles","c 0 0 0 .3 8;c 0 0 7 .3 8;c 0 0 14 .3 8;c 0 0 21 .3 8;b -1.5 7 -.1 3 .3 .2;b -1.5 7 6.9 3 .3 .2;b -1.5 7 13.9 3 .3 .2;b -1.5 7 20.9 3 .3 .2"],["Corridor","b 0 0 0 .5 7 16;b 7.5 0 0 .5 7 16;b .5 0 0 7 .1 16;b .5 0 0 7 7 .3;b 3 .1 .3 2 4.5 .2;b .5 .1 4 .2 4.5 2;b 7.3 .1 9 .2 4.5 2"],["Room corner","b 0 0 0 10 .2 10;b 0 .2 0 .3 8 10;b .3 .2 0 9.7 8 .3;b 3 3 .3 4 3 .15;b 1 .2 1 3 2 5;b 6 2 4 2.5 .3 2.5;b 6.2 .2 4.2 .3 1.8 .3;b 8 .2 4.2 .3 1.8 .3;b 6.2 .2 6 .3 1.8 .3;b 8 .2 6 .3 1.8 .3"],["Kitchen counter","b 0 0 0 12 3.5 3;b -.1 3.5 -.1 12.2 .4 3.3;b 0 5.5 0 5 3 1.8;b 7 5.5 0 5 3 1.8;b 1 .5 3 2.6 2.6 .2;b 4 .5 3 2.6 2.6 .2;b 8 .5 3 3 2.6 .2;c 9 3.9 1.5 .8 1.4"],["Staircase with rail","b 0 0 0 5 1 8;b 0 1 0 5 1 6.6;b 0 2 0 5 1 5.2;b 0 3 0 5 1 3.8;b 0 4 0 5 1 2.4;b 5 0 7.4 .25 3 .25;b 5 0 4.6 .25 5 .25;b 5 0 1.8 .25 7 .25;b 5 0 .2 .25 8 .25"],["Doorway","b 0 0 0 1 8 1;b 5 0 0 1 8 1;b 0 8 0 6 1 1;b 1 0 .2 .3 8 4;b .7 3.6 3.4 .3 .4 .4"],["Window wall","b 0 0 0 12 8 .5;b 1 3 .5 3 3.5 .2;b 8 3 .5 3 3.5 .2;b 2.4 3 .7 .2 3.5 .1;b 9.4 3 .7 .2 3.5 .1;b .8 2.6 .5 3.4 .4 .8;b 7.8 2.6 .5 3.4 .4 .8;b 5 0 .5 2 5 .2"],["Car","b 0 1 0 10 2 4.5;b 2.2 3 .2 5 1.8 4.1;cz 2.2 1 4.3 1 .6;cz 7.8 1 4.3 1 .6;cz 2.2 1 -.4 1 .6;cz 7.8 1 -.4 1 .6;b 10 1.8 .5 .2 .6 .8;b 10 1.8 3.2 .2 .6 .8"],["Van","b 0 1 0 8 4.5 4.5;b 8 1 0 2.5 2.6 4.5;cz 2 1 4.4 1 .6;cz 8.3 1 4.4 1 .6;cz 2 1 -.5 1 .6;cz 8.3 1 -.5 1 .6;b 8.3 2.4 4.5 1.8 .9 .1"],["Truck","b 0 1.6 0 9 4.5 4.5;b 9.4 1.2 .2 3 3.8 4.1;b 0 1.1 .5 12 .5 3.5;cz 1.8 1.1 4.3 1.1 .7;cz 4.4 1.1 4.3 1.1 .7;cz 10.8 1.1 4.3 1.1 .7;cz 1.8 1.1 -.5 1.1 .7;cz 4.4 1.1 -.5 1.1 .7;cz 10.8 1.1 -.5 1.1 .7"],["Bus","b 0 1 0 14 5 4.5;b 1 3.4 4.5 2.2 1.8 .1;b 3.8 3.4 4.5 2.2 1.8 .1;b 6.6 3.4 4.5 2.2 1.8 .1;b 9.4 3.4 4.5 2.2 1.8 .1;b 12.2 1.3 4.5 1.3 3.9 .1;cz 2.8 1 4.3 1.1 .7;cz 10.8 1 4.3 1.1 .7;cz 2.8 1 -.5 1.1 .7;cz 10.8 1 -.5 1.1 .7"],["Train","b 0 1.4 0 9 4 4;b 10 1.4 0 9 4 4;b 20 1.4 0 3 4.6 4;cx 23 3 2 1.6 3;c 25 4.6 2 .5 2;cz 2 .9 3.9 .9 .5;cz 7 .9 3.9 .9 .5;cz 12 .9 3.9 .9 .5;cz 17 .9 3.9 .9 .5;cz 21.5 .9 3.9 .9 .5;cz 24.5 .9 3.9 .9 .5;b 9 2 1.5 1 .4 1;b 19 2 1.5 1 .4 1"],["Tractor","b 2 2 .5 6 2 3;b 2 4 .7 2.8 3 2.6;b 1.9 7 .6 3 .4 2.8;cz 2.5 2.4 3.5 2.4 1;cz 2.5 2.4 -.5 2.4 1;cz 7.5 1.2 3.5 1.2 .6;cz 7.5 1.2 -.1 1.2 .6;c 7 4 2 .25 2"],["Aeroplane","cx 0 4 6 1.3 14;b 5 3.8 -1 3 .35 14;b .3 3.9 3 1.8 .3 6;b .3 4.5 5.85 1.8 3 .3;cx 7 3 2 .7 2.4;cx 7 3 10 .7 2.4"],["Boat","b 1 1 0 9 1.6 4;b 3 2.6 .8 3.6 2 2.4;c 5 4.6 2 .5 2;b 9.9 1.6 1 1.4 1 2;b -.2 1.4 .5 1.2 1.2 3;b 8.4 2.6 1.9 .2 4 .2"],["Sailing ship","b 0 0 0 12 2.5 4;b 0 2.5 .2 3 1.6 3.6;b 6 2.5 1.8 .4 10 .4;b 9.5 2.5 1.8 .3 7 .3;b 6.4 5 -.8 .2 6 5.6;b 9.8 4 0 .15 4 4;b 12 1.8 1.8 2.5 .3 .4"],["Rocket","c 4 2 4 2 9;k 4 11 4 2 4;b 3.8 0 0 .4 4 2;b 3.8 0 6 .4 4 2;b 0 0 3.8 2 4 .4;b 6 0 3.8 2 4 .4;c 4 1 4 1.2 1"],["Robot","b 1.5 0 1 1.4 3 1.6;b 4.1 0 1 1.4 3 1.6;b 1 3 .5 5 4.5 3;b -.6 3.6 1.2 1.4 3.6 1.4;b 6.2 3.6 1.2 1.4 3.6 1.4;b 2 7.8 .8 3 2.6 2.4;b 2.6 8.8 3.2 .6 .6 .2;b 3.8 8.8 3.2 .6 .6 .2;c 3.5 10.4 2 .15 1.2"],["Playground slide","b 0 0 0 .3 5 .3;b 2.7 0 0 .3 5 .3;b 0 0 2.7 .3 5 .3;b 2.7 0 2.7 .3 5 .3;b 0 5 0 3 .3 3;g 0 7 0 3 1.4 3;b 0 5 0 .2 2 .2;b 2.8 5 0 .2 2 .2;b 3 4.2 .5 1.6 .3 2;b 4.6 3 .5 1.6 .3 2;b 6.2 1.8 .5 1.6 .3 2;b 7.8 .6 .5 1.6 .3 2;b -1.2 1 .5 1.2 .2 2;b -1.2 2.3 .5 1.2 .2 2;b -1.2 3.6 .5 1.2 .2 2"],["Swing set","b 0 0 0 .4 7 .4;b 0 0 4 .4 7 .4;b 9 0 0 .4 7 .4;b 9 0 4 .4 7 .4;b 0 7 0 .4 .4 4.4;b 9 7 0 .4 .4 4.4;b 0 7.1 2 9.4 .3 .3;b 2.2 2 2 .1 5 .1;b 3.8 2 2 .1 5 .1;b 2 1.8 1.4 2 .2 1.2;b 5.8 2 2 .1 5 .1;b 7.4 2 2 .1 5 .1;b 5.6 1.8 1.4 2 .2 1.2"],["Market stall","b 0 0 0 .3 6 .3;b 7.7 0 0 .3 6 .3;b 0 0 3.7 .3 5 .3;b 7.7 0 3.7 .3 5 .3;g -.4 6 -.4 8.8 1.6 4.8;b 0 2.5 0 8 .3 4;b 1 2.8 1 1.6 1 1.6;b 3.2 2.8 1 1.6 .8 1.6;b 5.4 2.8 1 1.6 1.2 1.6"],["Well","c 4 0 4 3 3;b 1 3 3.7 .5 4 .6;b 6.5 3 3.7 .5 4 .6;g .5 7 1.5 7 2 5;b 1 5.5 3.9 6 .3 .3;c 4 3.6 4 .9 1.4"],["Bird house","c 3 0 3 .4 5;b 1 5 1 4 3.5 4;g .6 8.5 .6 4.8 2 4.8;cz 3 7 5 .7 .2;cz 3 5.8 5 .2 1"],["Dog kennel","b 0 0 0 5 3.5 6;g -.4 3.5 -.4 5.8 2.4 6.8;b 1.4 0 6 2.2 2.6 .15;c 6.5 0 5 1 .5"],["Park scene","b 0 2 4 6 .4 2;b 0 2.4 4 6 1.4 .3;b .2 0 4.2 .4 2 1.6;b 5.4 0 4.2 .4 2 1.6;c 9 0 3 .6 4;k 9 3 3 3 6;c -3 0 1 .5 3;k -3 2.5 1 2.4 5;c 10 0 9 .2 6;b 9.6 6 8.6 .8 1 .8"],["Pine forest","c 1 0 1 .4 2;k 1 1.5 1 2 5;c 6 0 2 .5 2;k 6 1.5 2 2.4 7;c 3 0 7 .4 2;k 3 1.5 7 1.8 4.5;c 9 0 7 .4 2;k 9 1.5 7 2 6;c 5 0 12 .4 2;k 5 1.5 12 2 5.5"],["Camp site","g 0 0 0 5 3.5 6;g 8 0 3 4 3 5;c 6 0 9 1.4 .4;k 6 .4 9 .8 1.6;b 2 0 9 2 .8 .8;b 9 0 9.5 .8 .8 2"],["Desert village","b 0 0 0 5 3 5;b 6 0 1 4 5 4;b 1 0 7 4 4 4;b 7 0 7 6 2.5 4;c 8 5 3 1.4 1;k 8 6 3 1.4 1.2;b 2 0 11 1.2 2 .2;c 12 0 2 .3 6;k 12 5.5 2 2 1.2"],["Harbour","b 0 0 0 16 1 5;c 2 1 4 .4 1;c 7 1 4 .4 1;c 12 1 4 .4 1;b 1 1 0 5 4 3;g 1 5 0 5 2 3;b 3 0 7 7 1.4 3;b 6 1.4 7.4 2 1.4 2.2;b 5 1.4 8.4 .2 6 .2;c 14 1 1.5 1 7"],["Space station","cx 0 6 6 1.6 12;c 6 2 6 1.6 8;b 1 5.9 -3 2.4 .2 7;b 1 5.9 8 2.4 .2 7;b 8.6 5.9 -3 2.4 .2 7;b 8.6 5.9 8 2.4 .2 7;k 6 10 6 1.6 2"],["Toy blocks","b 0 0 0 3 3 3;b 3.4 0 .4 3 3 3;b 6.8 0 0 3 3 3;b 1.7 3 .3 3 3 3;b 5.1 3 .2 3 3 3;b 3.4 6 .2 3 3 3;g 3.4 9 .2 3 2 3"],["Chess pieces","c 2 0 2 1.6 .6;c 2 .6 2 1 3;c 2 3.6 2 1.5 1.4;c 7 0 2 1.6 .6;k 7 .6 2 1.3 4;c 7 4.4 2 .5 1;c 4.5 0 7 1.6 .6;c 4.5 .6 7 1 2;k 4.5 2.6 7 1.2 1.6;b -.5 -.4 -.5 10 .4 10"],["Cake","c 5 0 5 5 .4;c 5 .4 5 4 2.6;c 5 3 5 2.8 2.2;c 5 5.2 5 1.6 1.8;c 5 7 5 .18 1.4"],["Camera","b 0 0 0 7 4.5 3;cz 3.8 2.2 3 1.7 1.4;cz 3.8 2.2 4.4 1.1 .6;b 2.4 4.5 .6 2.6 1 1.8;c .9 4.5 1.5 .5 .5;b 5.6 3.2 3 .9 .7 .2"],["Radio","b 0 0 0 9 5 3;c 2.3 5 1.5 .1 3.5;cz 2.5 2.4 3 1.7 .3;b 5 3 3 3.3 1.2 .15;cz 5.8 1.4 3 .6 .5;cz 7.6 1.4 3 .6 .5"],["Computer","b 0 3 0 8 5 .5;b .3 3.3 .5 7.4 4.4 .1;b 3.4 .4 .1 1.2 2.6 .3;b 2 0 -.4 4 .4 2;b .5 0 3 7 .35 2.4;b 8.2 0 3.6 1.2 .5 1.6;b 10 0 -1 2.4 6 4"],["Anvil and tools","b 1 0 1 4 1.2 3;b 1.8 1.2 1.6 2.4 1.8 1.8;b 0 3 .8 7 1.4 3.4;k 8 3 2.5 1 2;cx 8 .5 6 .5 4;b 11.6 0 5.2 1.6 1.4 1.6"]];
const V = { add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit: a => { const n = Math.hypot(...a) || 1; return [a[0] / n, a[1] / n, a[2] / n]; } };
/* every solid is a list of points and flat faces; "smooth" faces make the round side of a cylinder or cone */
function solid(code) {
  const [k, ...n] = code.split(' '), [x, y, z, a, b, c] = n.map(Number);
  const ring = (cx, cy, cz, r, axis) => range(20).map(i => { const t = i / 20 * Math.PI * 2, u = Math.cos(t) * r, v = Math.sin(t) * r; return axis === 'y' ? [cx + u, cy, cz + v] : axis === 'x' ? [cx, cy + u, cz + v] : [cx + u, cy + v, cz]; });
  const tube = (A, B) => ({ P: [...A, ...B], F: [{ v: range(20) }, { v: range(20).map(i => 20 + i) }, ...range(20).map(i => ({ v: [i, (i + 1) % 20, 20 + (i + 1) % 20, 20 + i], smooth: true }))] });
  if (k === 'b') return { P: [[x, y, z], [x + a, y, z], [x + a, y, z + c], [x, y, z + c], [x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + c], [x, y + b, z + c]], F: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]].map(v => ({ v })) };
  if (k === 'g') return { P: [[x, y, z], [x + a, y, z], [x + a / 2, y + b, z], [x, y, z + c], [x + a, y, z + c], [x + a / 2, y + b, z + c]], F: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [0, 2, 5, 3], [1, 2, 5, 4]].map(v => ({ v })) };
  if (k === 'p') return { P: [[x, y, z], [x + a, y, z], [x + a, y, z + c], [x, y, z + c], [x + a / 2, y + b, z + c / 2]], F: [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]].map(v => ({ v })) };
  if (k === 'c') return tube(ring(x, y, z, a, 'y'), ring(x, y + b, z, a, 'y'));
  if (k === 'cx') return tube(ring(x, y, z, a, 'x'), ring(x + b, y, z, a, 'x'));
  if (k === 'cz') return tube(ring(x, y, z, a, 'z'), ring(x, y, z + b, a, 'z'));
  return { P: [...ring(x, y, z, a, 'y'), [x, y + b, z]], F: [{ v: range(20) }, ...range(20).map(i => ({ v: [i, (i + 1) % 20, 20], smooth: true }))] };
}

const TURNS = [['one-point', 0, .75], ['two-point, turned a little', 28, 0], ['two-point, corner on', 45, 0], ['two-point, turned far', 62, 0], ['two-point, turned the other way', -36, 0]];
/* name, tilt of the camera, eye height as a share of the object's height */
const HEIGHTS = [['seen from far below', -30, null], ['ground level', 0, .06], ['eye level', 0, .62], ['from a height', 0, 1.45], ['bird’s-eye view', 40, null]];
const LENSES = [['long view', 4.6], ['wide angle', 2.35]];

function draw(S, subject, turn, height, lens) {
  const [, yaw, side] = turn, [hname, tilt, eye] = height, [, far] = lens, J = k => (S.r() * 2 - 1) * k;
  const solids = subject[1].split(';').map(solid), all = solids.flatMap(s => s.P);
  const lo = [0, 1, 2].map(i => Math.min(...all.map(p => p[i]))), hi = [0, 1, 2].map(i => Math.max(...all.map(p => p[i]))), mid = [0, 1, 2].map(i => (lo[i] + hi[i]) / 2);
  const R = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2, c = Math.cos(yaw * DEG), s = Math.sin(yaw * DEG);
  const world = p => { const x = p[0] - mid[0], z = p[2] - mid[2]; return [x * c + z * s, p[1] - mid[1], -x * s + z * c]; };
  const D = far * R, e = tilt * DEG, ground = lo[1] - mid[1];
  const cam = tilt ? [0, D * Math.sin(e), D * Math.cos(e)] : [side * R, lo[1] + Math.max(hi[1] - lo[1], .55 * R) * eye - mid[1], D];
  const fwd = [0, -Math.sin(e), -Math.cos(e)], up = [0, Math.cos(e), -Math.sin(e)], right = [1, 0, 0];
  const see = p => { const d = V.sub(p, cam); return [V.dot(d, right), V.dot(d, up), V.dot(d, fwd)]; };
  const proj = q => [q[0] / q[2], q[1] / q[2]];
  const flat = all.map(p => proj(see(world(p))));
  const x0 = Math.min(...flat.map(p => p[0])), x1 = Math.max(...flat.map(p => p[0])), y0 = Math.min(...flat.map(p => p[1])), y1 = Math.max(...flat.map(p => p[1]));
  const k = Math.min(336 / (x1 - x0), 390 / (y1 - y0)), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const screen = ([u, v]) => [200 + (u - mx) * k, 250 - (v - my) * k];
  const L = V.unit([-.55, .75, .38]);

  const faces = [];
  const built = solids.map(so => {
    const P = so.P.map(world), centre = P.reduce((t, p) => V.add(t, p), [0, 0, 0]).map(v => v / P.length);
    const F = so.F.map(f => {
      const Q = f.v.map(i => P[i]), m = Q.reduce((t, p) => V.add(t, p), [0, 0, 0]).map(v => v / Q.length);
      let n = V.unit(V.cross(V.sub(Q[1], Q[0]), V.sub(Q[2], Q[0])));
      if (V.dot(n, V.sub(m, centre)) < 0) n = V.mul(n, -1);
      const front = V.dot(n, V.sub(cam, m)) > 1e-6, out = { v: f.v, smooth: !!f.smooth, n, front, Q };
      if (front) {
        const C = Q.map(see), poly = C.map(q => screen(proj(q)));
        const nc = [V.dot(n, right), V.dot(n, up), V.dot(n, fwd)];
        out.poly = poly; out.nc = nc; out.d = V.dot(nc, C[0]);
        out.box = [Math.min(...poly.map(p => p[0])), Math.min(...poly.map(p => p[1])), Math.max(...poly.map(p => p[0])), Math.max(...poly.map(p => p[1]))];
        faces.push(out);
      }
      return out;
    });
    return { P, F };
  });
  const eps = R * .012;
  /* is a point (in camera space) behind some face? */
  const hidden = q => {
    const u = q[0] / q[2], v = q[1] / q[2], p = screen([u, v]);
    for (const f of faces) {
      const b = f.box; if (p[0] < b[0] || p[0] > b[2] || p[1] < b[1] || p[1] > b[3] || !inside(f.poly, p[0], p[1])) continue;
      const den = f.nc[0] * u + f.nc[1] * v + f.nc[2]; if (Math.abs(den) < 1e-9) continue;
      if (f.d / den < q[2] - eps) return true;
    }
    return false;
  };
  const onPage = p => p[0] >= 2 && p[0] <= 398 && p[1] >= 2 && p[1] <= 498;
  const line = (pts, w) => ({ d: 'M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join(' L'), l: r1(len(pts)), w: Math.round(w * 100) / 100, dot: false });
  /* the visible pieces of the straight line between two points in camera space */
  const seen = (a, b) => {
    const pa = screen(proj(a)), pb = screen(proj(b)), m = Math.max(2, Math.ceil(Math.hypot(pb[0] - pa[0], pb[1] - pa[1]) / 3)), out = [];
    let run = [], last = null;
    const end = () => { if (run.length && last && Math.hypot(last[0] - run[0][0], last[1] - run[0][1]) > 1.5) out.push([run[0], last]); run = []; last = null; };
    for (let i = 0; i <= m; i++) { const t = i / m, q = [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)], p = screen(proj(q)); if (onPage(p) && !hidden(q)) { run.push(p); last = p; } else end(); }
    end(); return out;
  };

  /* edges */
  const done = new Set(), groups = built.map(({ P, F }) => {
    const edges = new Map();
    for (const f of F) f.v.forEach((i, j) => { const h = f.v[(j + 1) % f.v.length], key = Math.min(i, h) + ',' + Math.max(i, h); if (!edges.has(key)) edges.set(key, []); edges.get(key).push(f); });
    const out = [];
    for (const [key, adj] of edges) {
      const fronts = adj.filter(f => f.front).length; if (!fronts) continue;
      if (adj.every(f => f.smooth) && fronts === adj.length) continue;
      const [i, h] = key.split(',').map(Number), a = see(P[i]), b = see(P[h]);
      const near = Math.max(0, Math.min(1, (D + R - (a[2] + b[2]) / 2) / (2 * R)));
      for (const seg of seen(a, b)) { const id = seg.map(p => Math.round(p[0] / 2) + ':' + Math.round(p[1] / 2)).sort().join('|'); if (!done.has(id)) { done.add(id); out.push(line(seg, .65 + near * .65)); } }
    }
    return out;
  });

  /* shading: strokes drawn on each face in 3D, so they run to the same vanishing points */
  const shade = [[], []], gap = 5.2;
  const hatchPlane = (Q, n, turned, spacing, keep) => {
    let e1 = V.unit(V.sub(Q[1], Q[0])); if (turned) e1 = V.unit(V.add(e1, V.cross(n, e1)));
    const e2 = V.unit(V.cross(n, e1)), T = Q.map(p => [V.dot(V.sub(p, Q[0]), e1), V.dot(V.sub(p, Q[0]), e2)]);
    const vs = T.map(p => p[1]), lo2 = Math.min(...vs), hi2 = Math.max(...vs), mc = see(Q.reduce((t, p) => V.add(t, p), [0, 0, 0]).map(v => v / Q.length));
    const pa = screen(proj(mc)), pb = screen(proj(see(V.add(Q.reduce((t, p) => V.add(t, p), [0, 0, 0]).map(v => v / Q.length), V.mul(e2, R * .1))))), px = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]) / (R * .1);
    const step = Math.max(spacing / Math.max(px, spacing * k * .0004 + 1e-6), (hi2 - lo2) / 60);
    const out = [];
    for (let v = lo2 + step * .6; v < hi2; v += step) {
      const xs = []; T.forEach((p, j) => { const q = T[(j + 1) % T.length]; if ((p[1] > v) !== (q[1] > v)) xs.push(p[0] + (v - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); });
      xs.sort((m, o) => m - o);
      for (let j = 0; j + 1 < xs.length; j += 2) { const at = u => see(V.add(Q[0], V.add(V.mul(e1, u), V.mul(e2, v)))); out.push(...seen(at(xs[j]), at(xs[j + 1])).filter(keep || (() => true))); }
    }
    return out;
  };
  for (const { F } of built) for (const f of F) {
    if (!f.front) continue;
    const b = Math.max(0, V.dot(f.n, L));
    if (b < .62) shade[0].push(...hatchPlane(f.Q, f.n, false, b < .3 ? gap * .85 : gap * 1.35).map(seg => line(seg, .42)));
    if (b < .12) shade[1].push(...hatchPlane(f.Q, f.n, true, gap * 1.2).map(seg => line(seg, .4)));
  }
  /* cast shadow: each solid dropped onto the ground along the light */
  const cast = [];
  if (cam[1] > ground + R * .02) {
    const cross = (o, a, b) => (a[0] - o[0]) * (b[2] - o[2]) - (a[2] - o[2]) * (b[0] - o[0]);
    const half = P => P.reduce((h, p) => { while (h.length > 1 && cross(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); return h; }, []);
    const hulls = built.map(({ P }) => { const G = P.map(p => { const t = (p[1] - ground) / L[1]; return [p[0] - L[0] * t, ground - R * .002, p[2] - L[2] * t]; }).sort((a, b) => a[0] - b[0] || a[2] - b[2]); return half(G).slice(0, -1).concat(half([...G].reverse()).slice(0, -1)); }).filter(h => h.length > 2);
    const flatHulls = [];
    for (const h of hulls) {
      if (h.some(p => see(p)[2] < R * .2)) continue;
      const fresh = seg => { const m = [(seg[0][0] + seg[1][0]) / 2, (seg[0][1] + seg[1][1]) / 2]; return !flatHulls.some(q => inside(q, m[0], m[1])); };
      cast.push(...hatchPlane(h, [0, 1, 0], false, gap, fresh).map(seg => line(seg, .4)));
      flatHulls.push(h.map(p => screen(proj(see(p)))));
    }
  }

  /* horizon, vanishing points and a few lines running to them */
  const vpOf = d => { const q = [V.dot(d, right), V.dot(d, up), V.dot(d, fwd)]; return Math.abs(q[2]) < 1e-3 ? null : screen([q[0] / q[2], q[1] / q[2]]); };
  const vps = [[c, 0, -s], [s, 0, c], [0, 1, 0]].map(vpOf);
  const hy = screen([0, Math.tan(e)])[1], setup = [], guides = [];
  if (hy > 6 && hy < 494) setup.push(line([[6, hy], [394, hy]], .6));
  for (const v of vps) if (v && onPage(v) && v[0] > 8 && v[0] < 392 && v[1] > 8 && v[1] < 492) setup.push(line([[v[0] - 6, v[1]], [v[0] + 6, v[1]]], 1.2), line([[v[0], v[1] - 6], [v[0], v[1] + 6]], 1.2));
  const clipTo = (a, b) => { let t = 1; for (const [i, lim] of [[0, 4], [0, 396], [1, 4], [1, 496]]) { const d = b[i] - a[i]; if (d && (lim === 4 ? b[i] < 4 : b[i] > lim)) t = Math.min(t, (lim - a[i]) / d); } return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  const corners = [0, 1].flatMap(i => [0, 1].flatMap(j => [0, 1].map(l => screen(proj(see(world([i ? hi[0] : lo[0], j ? hi[1] : lo[1], l ? hi[2] : lo[2]])))))));
  for (const v of vps) {
    if (!v) continue;
    const far2 = [...corners].sort((a, b) => Math.hypot(b[0] - v[0], b[1] - v[1]) - Math.hypot(a[0] - v[0], a[1] - v[1])).slice(0, 4);
    for (const p of far2) if (onPage(p)) guides.push(line([p, clipTo(p, v)], .4));
  }

  const steps = [], add = (say, hint, lines, guide) => { if (lines.length) steps.push(guide ? { say, hint, guide: true, lines } : { say, hint, lines }); };
  const points = turn[1] === 0 && !tilt ? 'one vanishing point' : tilt ? 'three vanishing points' : 'two vanishing points';
  add('Horizon and vanishing points', 'This view uses ' + points + '. The horizon is at the height of your eye.', setup, true);
  add('Perspective lines', 'Run faint lines from the outer corners towards the vanishing points.', guides, true);
  const n = Math.min(4, groups.length), per = Math.ceil(groups.length / n);
  range(n).forEach(i => add(n === 1 ? 'Draw the edges' : 'Draw the forms, part ' + (i + 1), i ? 'Keep every edge aimed at its vanishing point.' : 'Press a little harder on the nearer edges.', groups.slice(i * per, (i + 1) * per).flat()));
  add('Shade the planes', 'Faces turned from the light get strokes that follow the perspective.', shade[0]);
  add('Darkest planes', 'Cross the strokes on the darkest faces.', shade[1]);
  add('Cast shadow', 'Lay the shadow flat on the ground.', cast);
  if (!steps.some(s => !s.guide)) add('Draw the edges', 'Draw the outline.', [line(corners.slice(0, 2), 1)]);
  return { steps, fills: [], grads: [] };
}

const OUT = [];
for (const m of MODELS) for (const t of TURNS) for (const h of HEIGHTS) for (const l of LENSES) {
  const kind = h[1] ? 'Three-point perspective' : t[1] === 0 ? 'One-point perspective' : 'Two-point perspective';
  const view = h[1] && !t[1] ? 'face on' : h[1] ? t[0].replace('two-point, ', '') : t[0];
  const f = { id: ('persp-' + m[0] + '-' + t[1] + '-' + h[1] + '-' + h[2] + '-' + l[1]).replace(/[ .]+/g, '-').toLowerCase(), name: m[0] + ', ' + view + ', ' + h[0] + ', ' + l[0], latin: '', group: kind, tip: 'Set the horizon first, then send every edge to its vanishing point.' };
  f.draw = S => { S.finish = () => draw(S, m, t, h, l); };
  OUT.push(f);
}
if (typeof FLOWERS !== 'undefined') FLOWERS.push(...OUT);
globalThis.PERSP = OUT;
}

;return FLOWERS; });
