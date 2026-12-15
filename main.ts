// running-late-line-15 — one-line excuse for the make.fun bounty
// "One Line: The Funniest Reason You Are Running Late Today" (gate ≤200 chars).
// Prints the entry to stdout and writes it byte-identically to
// (MAKEFUN_OUTPUT_DIR || "/output")/entry.txt. Node standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I'm late because my neighbor's Roomba followed me from floor 9 into the elevator, bumped my left ankle three times, and wouldn't move until I apologized to Gerald.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
process.stdout.write(entry + "\n");
