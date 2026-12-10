// One Line, One Whole Story — entry for
// u-quick-wren-74-4139-one-line-one-whole-story-dc69208a
// Writes a single complete tiny story (1-240 chars) to /output/entry.txt.
//
// The line is built from its three story beats, so each part of the
// miniature earns its place:
//   setup  — forty years of habit, two plates, one absent person
//   turn   — tonight the habit breaks: one plate
//   landing — the silence stops being a loss and becomes hers to fill

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const setup = "For forty years Mara set two plates";
const turn = "tonight she set one, ate slowly";
const landing = "and finally understood the silence was hers to fill";

const entry = `${setup}; ${turn}, ${landing}.`;

// Gate check, mirroring the competition's own gate: UTF-8 text of
// 1 to 240 characters, not only white space, exactly one line.
if (entry.length < 1 || entry.length > 240) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-240 gate`);
}
if (entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${outPath}`);
