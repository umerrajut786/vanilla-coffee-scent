// Design notes for this entry:
// - Whole cracked beans, not grounds, keep the coffee warm rather than
//   bitter over a twenty-minute simmer.
// - Cocoa and orange peel are the originality twist: depth and lift
//   around the vanilla-coffee core, neither allowed to dominate.
// - A vanilla pod or vanilla sugar avoids any alcohol-based extract,
//   keeping the recipe room-only with no flammable solvent.
// Luxury Vanilla Coffee Room Scent Recipe: one simmer recipe, at most
// 800 characters, written to /output/entry.txt. Exact quantities, simple
// steps, a scent description, room-only and no flammable solvents.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  'Velvet Café Simmer: Add 750ml water, 3 tbsp lightly cracked whole coffee beans, 1 split vanilla pod (or 2 tsp vanilla sugar), 1 cinnamon stick, 2 orange-peel strips, 1 tsp cocoa powder and a pinch of salt to a small pan. Bring just to a simmer—never boil—then keep on lowest heat 20 minutes, topping up with hot water as needed. Rest 5 minutes off heat. Scent: warm espresso softened by creamy vanilla, cocoa depth and a bright orange lift, like a quiet luxury café. Room scent only; do not apply to skin or drink.';
const cap = 800;
const requiredCues = ['750ml', 'vanilla', 'coffee', '20 minutes', 'Room scent only'];
for (const cue of requiredCues) {
  if (!entry.includes(cue)) {
    throw new Error(`Recipe is missing the ${cue} cue.`);
  }
}
if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
