// Vanilla coffee room scent, max 800 chars, to /output/entry.txt.
// Cracked whole beans stay warm, not bitter; cocoa + orange add depth/lift.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry: string =
  'Velvet Café Simmer: Add 750ml water, 3 tbsp lightly cracked whole coffee beans, 1 split vanilla pod (or 2 tsp vanilla sugar), 1 cinnamon stick, 2 orange-peel strips, 1 tsp cocoa powder and a pinch of salt to a small pan. Bring just to a simmer—never boil—then keep on lowest heat 20 minutes, topping up with hot water as needed. Rest 5 minutes off heat. Scent: warm espresso softened by creamy vanilla, cocoa depth and a bright orange lift, like a quiet luxury café. Room scent only; do not apply to skin or drink.';
// Why these choices, in detail:
// - 750ml gives roughly three cups, enough for a small pan to simmer
//   for twenty minutes without drying out or needing constant topping.
// - Lightly cracked beans release aroma slower than grounds, so the
//   coffee note stays round instead of turning bitter and stale.
// - A split pod perfumes the steam; vanilla sugar is the pantry fallback
//   for anyone without a pod, and both avoid alcohol-based extract.
// - Cinnamon is kept to one stick so spice supports, never leads.
// - Orange peel strips, not juice, give lift without souring the scent.
// - Cocoa at one teaspoon adds café depth; more would smell like dessert.
// - A pinch of salt is a classic flavour sharpener even for aroma.
// - Never boiling protects the volatile vanilla and citrus notes.
// - Resting off heat lets the steam carry scent without harshness.
// - The safety line is explicit: room scent only, never skin or drink.
const cap = 800;
for (const cue of ['750ml', 'vanilla', 'coffee', '20 minutes', 'Room scent only']) {
  if (!entry.includes(cue)) throw new Error(`Missing ${cue}`);
}
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
