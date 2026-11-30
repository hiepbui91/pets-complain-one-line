// Pets Complain: One Line, One Laugh — make.fun entry (program/v1).
// Writes exactly one line: a cat complaining about its human, in the
// cat's own voice. The gate requires /output/entry.txt to be UTF-8 text
// of 1..140 characters, so the line is kept comfortably under the cap
// (newline included).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My pick, and why I chose it:
// - It is three true cat behaviours stacked into one grievance: the
//   expensive bed ignored for the box, the pillow stolen, and the
//   3 a.m. kneading. Every cat owner recognises all three at once,
//   so the joke lands on the first read with no setup needed. The
//   em-dash pivot ("— on his pillow...") is the turn: the box alone
//   would be a shrug, but the box plus his pillow plus 3 a.m. is a
//   campaign, and the cat reports it like a war correspondent.
// - The human's side of it is the punchline: he spent $200 and still
//   acts betrayed, as if the cat owed him gratitude instead of a box.
//   The complaint is his ingratitude about my ingratitude — the cat
//   is the one doing the judging here, which is exactly the brief.
// - It stands alone: one sentence, one scene, no throat-clearing
//   before the joke and no explaining after it.
const COMPLAINT =
  "He bought me a $200 bed, then acts betrayed when I sleep in the box — on his pillow, at 3 a.m., kneading his face.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Fail loudly instead of shipping an invalid entry: the gate rejects
// anything outside 1..140 characters, newline included, so check the
// exact bytes we are about to write before writing them.
const text = COMPLAINT + "\n";
if (text.length < 1 || text.length > 140) {
  throw new Error(`entry is ${text.length} characters, outside the 1..140 gate`);
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
