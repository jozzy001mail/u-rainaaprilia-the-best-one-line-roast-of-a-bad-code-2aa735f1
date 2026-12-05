// The best one-line roast of a bad code review.
// Writes the single entry line to the output directory the grader provides
// (/output/entry.txt). The gate accepts UTF-8 text of 1 to 280 characters,
// so the program validates the line before writing it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE =
  "Thanks for the review — my favourite comment was the one asking me to change the code you told me to write last week.";

// Where the grader wants the entry. The harness sets MAKEFUN_OUTPUT_DIR;
// when it is absent (a plain local run) fall back to /output.
function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  return "/output";
}

function fail(message: string): never {
  console.error(`bad-code-review-roast: ${message}`);
  process.exit(1);
}

function main(): void {
  // The gate counts characters: exactly one line, 1-280 chars, not blank.
  if (LINE.length < 1 || LINE.length > 280) {
    fail(`line is ${LINE.length} characters, outside the 1-280 gate`);
  }
  if (LINE.trim().length === 0) {
    fail("line is only white space");
  }
  // One line means one line: an embedded newline would make the entry two.
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("line contains a line break");
  }
  // No trailing white space: the gate counts every character.
  if (LINE !== LINE.trim()) {
    fail("line has leading or trailing white space");
  }

  const outDir = outputDirectory();
  mkdirSync(outDir, { recursive: true });
  const destination = join(outDir, "entry.txt");
  writeFileSync(destination, LINE, "utf8");

  const written = readFileSync(destination, "utf8");
  if (written !== LINE) {
    fail("written entry differs from the line");
  }
  console.log(`bad-code-review-roast: wrote ${destination} (${LINE.length} chars)`);
}

main();
