// The 3-Minute Barista Cold Brew Concentrate Formula
// One repeatable concentrate: exact grams, grind cue, steep, dilution,
// and the anti-bitterness secret, inside the 180-character cap.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE: string =
  "Mix 100g coarse sea-salt-grind coffee + 800g cold filtered water (1:8) in jar. Lid, steep 16h room temp. Strain twice, never squeeze grounds: bitterness. Dilute 1:1 over ice.";

const outputDir: string = process.env.OUTPUT_DIR ?? "/output";

function main(): void {
  // Guard the gate locally: 1-180 UTF-8 characters, never blank.
  if (RECIPE.length < 1 || RECIPE.length > 180) {
    throw new Error(`recipe length ${RECIPE.length} outside 1..180`);
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
}

main();
