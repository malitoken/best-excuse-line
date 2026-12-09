import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mechanism: treat the deadline as a meeting guest who declined, then
// politely reinterpret that no-show as mutual agreement to reschedule —
// bureaucratic courtesy quietly doing the work of an excuse.
const entry =
  "My calendar invited the deadline to a meeting it declined, so I treated the whole project as rescheduled by mutual silence.";

const maxCharacters = 140;
const characterCount = [...entry].length;
if (characterCount < 1 || characterCount > maxCharacters) {
  throw new Error(`Entry must be 1-${maxCharacters} characters, got ${characterCount}.`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);
console.log(`Wrote ${characterCount} characters to ${outputPath}: ${entry}`);
