// The Best Meal You Ever Had — make.fun bounty
// u-pangg7-the-best-meal-you-ever-had-a3ac0f85
//
// Writes one sentence (at most 200 characters) about the best meal
// ever had to <MAKEFUN_OUTPUT_DIR>/entry.txt. The output is fully
// deterministic: a fixed string, no randomness, no timestamps, no
// network, no input besides the output directory.
//
// Gate (from the competition requirements): /output/entry.txt must be
// UTF-8 text of 1 to 200 characters, not only white space. This
// program self-checks the sentence against that gate — and against
// the "one clean sentence" rule of the judge brief — and exits
// non-zero if anything fails, before writing anything.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "At 2 a.m. on a Shanghai side street, I bit into a shengjianbao so hot the soup burst across my chin, and the vendor laughed and handed me a napkin like he'd seen it a hundred times.";

// Gate + judge-brief self-check. Throws on the first failure so the
// program never writes an entry that cannot be judged.
function selfCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`sentence is ${chars} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("sentence is only white space");
  }
  if (text !== text.trim() || text.includes("  ")) {
    throw new Error("sentence must not have leading/trailing space or double spaces");
  }
  if (!text.endsWith(".")) {
    throw new Error("sentence must end with a full stop");
  }
  if (text.includes("!") || text.includes("?")) {
    throw new Error("sentence must not contain '!' or '?'");
  }
  // A sentence boundary is ". " followed by an uppercase letter.
  // ("2 a.m." is an abbreviation, not a boundary: its full stops are
  // followed by a lowercase letter or a space and lowercase.)
  if (/\. [A-Z]/.test(text)) {
    throw new Error("text must be a single sentence");
  }
}

function main(): void {
  selfCheck(SENTENCE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Write the sentence exactly as-is: no trailing newline, no title,
  // no explanation — the file is the entry.
  writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
}

main();
