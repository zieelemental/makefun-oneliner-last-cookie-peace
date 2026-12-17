// u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47
// Strategy: reframe plain greed as Christmas peacemaking in one breath.
// The confession comes first ("I ate it"), so there is no denial to argue
// with; the motive flips selfishness into sacrifice; "peace on Earth"
// borrows the season's biggest phrase and shrinks it into the cookie tin,
// which is the concrete final image the line lands on.
// Rejected candidates:
// - "The reindeer needed it more." — cute, but dodges the confession.
// - "It was expiring, I saved you all." — food-safety angle, less festive.
// - Naming Santa as an accomplice — funnier to keep the speaker heroic.
// Deterministic, standard library only, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession = "I ate it so nobody would fight over it";
const reframe = "peace on Earth starts in the cookie tin.";
// Revision: name the em-dash joiner so nobody "fixes" it into a spaced
// hyphen later; the tight dash is what makes the reframe snap.
const DASH = "\u2014";
const entry = confession + DASH + reframe;

// Validation guards: one line, confession first, tin as the final image.
if (entry.includes("\n")) throw new Error("excuse must be one line");
if (!entry.startsWith("I ate it")) throw new Error("entry must open with confession");
for (const phrase of ["nobody would fight", "peace on Earth", "cookie tin"]) {
  if (!entry.includes(phrase)) throw new Error("missing key phrase: " + phrase);
}
if (!entry.endsWith("cookie tin.")) throw new Error("entry must land on the tin");
// Revision: exactly one em dash, unspaced on both sides, and the two
// halves must stay in confession-then-reframe order.
if (entry.split(DASH).length !== 2) throw new Error("entry must contain exactly one em dash");
if (entry.includes(" " + DASH) || entry.includes(DASH + " ")) {
  throw new Error("em dash must be unspaced");
}
if (entry.indexOf(confession) > entry.indexOf(reframe)) {
  throw new Error("confession must precede the reframe");
}
if (entry.length < 60 || entry.length > 120) throw new Error("entry length out of range");
const words = entry.split(/\s+/).filter(Boolean).length;
if (words < 12 || words > 24) throw new Error("entry word count out of range");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
