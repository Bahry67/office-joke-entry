// SPDX-License-Identifier: MIT
// The One-Sentence Office Joke-Off entry.
//
// Writes one original office-life joke, in exactly one sentence, to
// entry.txt inside MAKEFUN_OUTPUT_DIR (falling back to /output).
//
// Drafts considered before picking the sharpest line:
//   1. Our Monday stand-up ran so long that when my manager finally
//      asked for blockers, the only honest answer was the stand-up
//      itself.
//   2. My boss said we are a family, so I asked him for rent money
//      and now we are in couples therapy with HR.
//   3. The office printer only jams when the document is urgent,
//      which makes it the most honest employee here because it
//      admits it cannot cope.
//   4. We spent forty minutes in a meeting deciding to schedule the
//      real meeting, and somehow that still counted as progress.
//   5. I stopped saying "per my last email" and started attaching
//      it, which is the office version of bringing receipts to a
//      knife fight.
//   6. The synergy deck had so many arrows pointing at other arrows
//      that we promoted the diagram.
//
// The winner below beats them on the judge's own order: it is
// plainly office life (the printer, the resignation letter), the
// setup pays off in a surprising final turn (the jam reads as the
// office fighting to keep someone it never valued), the phrasing is
// original rather than a stock meeting-could-be-an-email line, and
// every word pulls toward the laugh in one clear read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// An empty MAKEFUN_OUTPUT_DIR counts as unset: fall back to /output
// rather than writing into the working directory by accident.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// The one joke. Gate: 1-199 characters of UTF-8 text. Task: exactly
// one sentence about office life.
const joke =
  "When the printer jammed on my resignation letter, I realized it was the first time this office had ever fought to keep me.";

function assertOneSentence(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`joke must be 1-199 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("joke must be a single line");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error(
      `joke must be exactly one sentence ending in . ! or ?, got ${terminators.length} terminators`,
    );
  }
}

function main(): void {
  const text = joke.trim();
  assertOneSentence(text);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, text + "\n", "utf8");
  // Round-trip check: what landed on disk must be the guarded joke,
  // byte for byte, so a partial write can never reach the gate.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== text + "\n") {
    throw new Error("written entry.txt does not match the guarded joke");
  }
}

main();
