// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes the cat's one-sentence apology to entry.txt.
// The sentence is a fixed, hand-written line: deterministic by design,
// so every run produces the exact same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The apology. One sentence, cat's point of view, no genuine regret:
// the spill is the human's cup squatting in the cat's sunbeam, and the
// cat simply charged it rent — in caffeine.
const APOLOGY =
  "Sorry about the coffee on your keyboard \u2014 your cup was squatting in my sunbeam, so I charged it rent in caffeine.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-check the gate before writing: the scorer only accepts UTF-8
// text of 1 to 200 characters, so fail loudly instead of handing in
// an invalid entry.
if (APOLOGY.length < 1 || APOLOGY.length > 200 || APOLOGY.trim().length === 0) {
  throw new Error(`entry is ${APOLOGY.length} chars, outside the 1-200 gate`);
}
if ((APOLOGY.match(/\./g) ?? []).length !== 1 || !APOLOGY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), APOLOGY, "utf8");

// Belt and braces: the rules name /output/entry.txt outright, so make
// sure it exists there too when the output dir points elsewhere.
if (outDir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", APOLOGY, "utf8");
  } catch {
    // The primary output above is the graded one; ignore a missing /output.
  }
}

console.log(APOLOGY);
