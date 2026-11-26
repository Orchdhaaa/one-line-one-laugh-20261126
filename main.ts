import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, One Laugh — u-deysumbrella-one-line-one-laugh-e0cdcda9
// A single funny line, written to /output/entry.txt by the grader's run.
const ENTRY =
  "My smart fridge emailed me about my eating habits, so I unplugged it and ate the evidence.";

// Gate: the entry must be exactly one line, 1-140 chars, no em dash,
// and not whitespace-only, or the sealed scorer gives it a Valid of 0.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry is ${chars.length} chars, must be 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.includes("—") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-empty line with no em dash");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
