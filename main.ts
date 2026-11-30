import { mkdirSync, writeFileSync } from "node:fs";

// The funniest deadline excuse: one spoken line, a concrete human detail
// (a printer with a mind of its own), surprise in the punchline, fresh
// wording. The program writes exactly this line to /output/entry.txt.
const ENTRY =
  "My printer ate the report, jammed, then spat out a single page that just said 'no'.";

if (
  ENTRY.length === 0 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  ENTRY.includes("\r") ||
  ENTRY.length > 120
) {
  throw new Error("ENTRY must be a single line of 1-120 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
