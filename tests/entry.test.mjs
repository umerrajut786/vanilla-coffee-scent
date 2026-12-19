import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const expected = 'Velvet Café Simmer: Add 750ml water, 3 tbsp lightly cracked whole coffee beans, 1 split vanilla pod (or 2 tsp vanilla sugar), 1 cinnamon stick, 2 orange-peel strips, 1 tsp cocoa powder and a pinch of salt to a small pan. Bring just to a simmer—never boil—then keep on lowest heat 20 minutes, topping up with hot water as needed. Rest 5 minutes off heat. Scent: warm espresso softened by creamy vanilla, cocoa depth and a bright orange lift, like a quiet luxury café. Room scent only; do not apply to skin or drink.';
test('writes the exact entry within 800 characters', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir }, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(outputDir, 'entry.txt'), 'utf8'), expected + '\n');
  assert.ok(expected.length <= 800, `${expected.length} chars`);
  for (const cue of ['750ml', 'vanilla', 'coffee', '20 minutes', 'Room scent only']) assert.ok(expected.includes(cue), cue);
});
