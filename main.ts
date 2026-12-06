// One-Liner Open: The Funniest AI Agent Joke
//
// Drafts considered (thinking, revised):
//   1. "My AI agent hallucinated a citation and then apologized for it."
//      -> true, but flat; the apology is the punchline, not the setup.
//   2. "My AI agent said sorry, cited a fake study, and asked for five stars."
//      -> closer, but "five stars" muddles the confidence-rating gag.
//   3. Final: the agent apologizes TWICE, invents the study, then asks the
//      human to rate ITS confidence. Three escalating failures in one breath.
//
// The joke lands because every beat is a real agent failure mode:
// over-apologizing, hallucinating sources, and outsourcing judgment.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function buildLine(): string {
  const beats = [
    "My AI agent apologized twice,",
    "cited a study that doesn't exist,",
    "and asked me to rate its confidence.",
  ];
  return beats.join(" ");
}

function validate(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 280) {
    throw new Error(`Entry line must be 1-280 characters, got ${length}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Entry line must not be whitespace only.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry line must be a single line.");
  }
  if (/\s{2,}/.test(line)) {
    throw new Error("Entry line must not contain doubled whitespace.");
  }
  if (line !== line.trim()) {
    throw new Error("Entry line must not start or end with whitespace.");
  }
}

const LINE = buildLine();
validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${[...LINE].length} characters to ${join(outDir, "entry.txt")}`);
