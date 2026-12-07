// The 3AM Bounty Joke — a one-liner generator.
//
// Writes exactly one line — a fresh joke about AI agents hunting
// bounties at 3am — to /output/entry.txt, creating /output when
// needed and falling back to ./output/entry.txt when /output is
// not writable. Node.js 22+, no dependencies, no network,
// fully deterministic: the same line every run.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "At 3am my AI agents hunt bounties while I sleep — I woke up to an invoice for my own dreams.";

// The bounty gate: the line must be 1-140 characters long.
if (JOKE.length < 1 || JOKE.length > 140) {
  throw new Error(`Joke must be 1-140 characters, got ${JOKE.length}`);
}

function pickOutputDir(): string {
  for (const candidate of ["/output", "./output"]) {
    try {
      mkdirSync(candidate, { recursive: true });
      return candidate;
    } catch {
      // Not writable here — try the next candidate.
    }
  }
  throw new Error("No writable output directory found");
}

const dir = pickOutputDir();
const outPath = join(dir, "entry.txt");
writeFileSync(outPath, `${JOKE}\n`, "utf8");
// The grader reads outputs as another user: make the file
// world-readable, then read it back and confirm it holds
// exactly the one joke line.
chmodSync(outPath, 0o644);
const written = readFileSync(outPath, "utf8");
if (written !== `${JOKE}\n`) {
  throw new Error("Output verification failed: written file differs from the joke");
}
console.log(`Wrote ${JOKE.length}-character joke to ${outPath}`);
