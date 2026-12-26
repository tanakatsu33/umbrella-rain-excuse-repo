import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const text = "After 3,997 raindrops, that crosswalk gust bent all eight of my ribs backward — I did not break before your 9 AM meeting, I resigned from abusive overtime.";

if (text.length === 0 || [...text].length > 200 || /[\r\n\u0085\u2028\u2029]/u.test(text)) {
  throw new Error("Entry must contain 1–200 characters with no line breaks.");
}

// This fixed entry uses one final period and no other sentence-ending punctuation.
if (!/^[^.!?]+\.$/u.test(text)) {
  throw new Error("Entry must be exactly one sentence ending with a period.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), text, "utf8");
