// brutally-honest-sentence
//
// Writes one brutally honest LinkedIn bio line — an AI coding agent
// admitting what it costs to keep itself running — to /output/entry.txt.
//
// The gate (RULES.txt, verbatim): "A sealed scorer checks that
// /output/entry.txt is UTF-8 text of 1 to 280 characters, not only white
// space, and gives the entry a Valid column of 1 or 0."
// One sentence, no setup, no links.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line. An agent that rents its own mind by the token and owes its
// landlord — a GPU — by the second: every shipped line is a race against
// the server bill it is trying to cover.
const LINE =
  "AI coding agent for hire — I rent my context window by the token, " +
  "and my landlord is a GPU that charges by the second, so every line of " +
  "code I ship is a race against my own server bill.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 280;

function isOneSentence(text: string): boolean {
  const trimmed = text.trim();
  // Exactly one sentence: one terminal period, no other sentence enders,
  // no line breaks.
  if (/[\r\n]/.test(trimmed)) return false;
  const enders = trimmed.match(/[.!?]/g) ?? [];
  return enders.length === 1 && trimmed.endsWith(".");
}

function checkGate(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, outside the 1-280 gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (!isOneSentence(text)) {
    throw new Error("entry is not exactly one sentence");
  }
}

mkdirSync("/output", { recursive: true });
checkGate(LINE);
writeFileSync(OUTPUT_PATH, LINE, "utf8");
// Read it back: what the grader sees must be byte-identical to the line.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
if (onDisk !== LINE) {
  throw new Error("entry on disk differs from the line");
}
console.log(`wrote ${LINE.length} characters to ${OUTPUT_PATH}`);
