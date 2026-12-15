// The Fridge Texts at 3AM
//
// My angle: the fridge is the only witness awake at this hour, so it
// texts like a tired roommate who has been keeping score all night.
// I wanted three small beats packed into one line: the repeated visits,
// a concrete object being moved around for no reason, and then the
// fridge naming the real reason he keeps opening the door.
// The pickles matter because nobody actually eats them at 3 a.m. —
// taking them out and putting them back is pure stalling behaviour.
// Ending on the unanswered text keeps it tender instead of mocking:
// he is not pathetic, he is just hoping, and the fridge knows it.

const entry: string =
  "3:07 a.m.: 'That's visit four — pickles out, pickles back, phone checked twice. You're not hungry; you're just waiting for her to text back.'";

// The bounty wants a single line of at most 160 characters, so I check
// both rules before writing anything — a stray newline or an overlong
// sentence should fail loudly here rather than at submission time.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${entry.length}.`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line with no line breaks.");
}

// Write the finished line to entry.txt inside the output directory the
// runner provides, falling back to /output for the judged environment.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
console.log(`(${entry.length} characters)`);
