// funniest-one-line-programmer-horoscope
// Writes one funny programmer horoscope line to /output/entry.txt.
// Node 22, no dependencies, deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "The stars align this week: your standup ends early, your deploy goes green, and the 3 a.m. page is just your own code wishing you a happy birthday.";

const OUT_PATH = "/output/entry.txt";

// Runtime guard: the gate requires 1-159 characters, non-whitespace-only,
// and a single line (no newline characters inside the entry).
if (ENTRY.trim().length === 0) {
  throw new Error("entry is empty");
}
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`entry is ${ENTRY.length} characters; gate requires 1-159`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

// Read back and byte-compare to prove the file holds exactly the entry.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry text");
}

console.log(`Wrote ${written.length} characters to ${OUT_PATH}`);
