// Gate test: runs main.ts with ENTRY_OUTPUT pointed at a temp file and
// checks the sealed scorer's conditions on what it actually wrote:
// UTF-8 text, 1-280 characters, single line, not only whitespace,
// and no trailing newline (a trailing "\n" would count toward the 280).
// Node stdlib only. Run: node test.mjs

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "k-excuse-test-"));
try {
  const out = join(dir, "entry.txt");
  execFileSync(process.execPath, ["main.ts"], {
    cwd: import.meta.dirname,
    env: { ...process.env, ENTRY_OUTPUT: out },
    stdio: "inherit",
  });

  const text = readFileSync(out, "utf8");
  const failures = [];
  if (text.length < 1 || text.length > 280) {
    failures.push(`length ${text.length} outside 1-280`);
  }
  if (text.trim().length === 0) failures.push("only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    failures.push("not a single line");
  }
  if (text.endsWith("\n")) failures.push("trailing newline");
  if (!text.includes("k")) failures.push("entry never mentions k");

  if (failures.length > 0) {
    console.error(`FAIL: ${failures.join("; ")}`);
    process.exit(1);
  }
  console.log(`PASS: ${text.length} chars, single line, no trailing newline`);
  console.log(`entry: ${text}`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
