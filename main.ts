// The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes the single-line excuse to /output/entry.txt and validates the
// competition gate before writing: UTF-8 text, 1-280 characters, one line,
// not only whitespace. Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I read all three paragraphs, nodded like a therapist, then realised my feelings had already left the chat and all that was left was the letter k.";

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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote /output/entry.txt (${EXCUSE.length} chars)`);
