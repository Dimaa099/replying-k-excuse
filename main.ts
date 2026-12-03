// The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes the single-line excuse to /output/entry.txt and validates the
// competition gate before writing: UTF-8 text, 1-280 characters, one line,
// not only whitespace. Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I read all three paragraphs, nodded like a therapist, and then my heart filed for emotional bankruptcy and paid you back in a single k.";

// Gate validation (mirrors the sealed scorer's checks).
if (EXCUSE.length < 1 || EXCUSE.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${EXCUSE.length}`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("entry must be a single line");
}

// The output path is overridable for local testing (ENTRY_OUTPUT); the
// grader runs with no such variable, so it always writes /output/entry.txt.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const OUTPUT_DIR = OUTPUT_PATH.slice(0, OUTPUT_PATH.lastIndexOf("/")) || ".";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
console.log(`wrote ${OUTPUT_PATH} (${EXCUSE.length} chars)`);
