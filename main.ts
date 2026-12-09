import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The one-sentence debugging rule: the silent-failure trap. A call that
// returns success while changing nothing is the bug most developers walk
// straight past, because the happy path looks green. The move is concrete
// and same-day: print the value the call actually wrote, not the status it
// reported, and the no-op gives itself away in one run.
const ENTRY =
  "When a call reports success but nothing changed, print the value it actually wrote \u2014 the bug is the silent no-op, not the code around it.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  // Self-checks: gate is 1-200 characters, one sentence, no padding.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, must be 1-200`);
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  const terminators = ENTRY.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !ENTRY.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");

  // Verify the written file matches exactly what was checked.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("written entry.txt does not match the checked text");
  }
}

main();
