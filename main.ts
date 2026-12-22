// Kitchen Perfumery: An Inspired-by J'adore Recipe — make.fun entry.
//
// Fidelity first: every named public note appears with a gram
// amount, grouped top / heart / base as the brief lists them, in a
// beginner's ~30 g batch. Florals dominate the heart because
// J'adore is a luminous white-flower bouquet; the fruity top is
// kept light so it sparkles instead of turning into candy, and
// musk/vanilla/cedar/blackberry give the soft, golden dry-down.
// Mixing order runs base to heart to top as asked, maceration and
// patch-test are explicit, and it is labelled inspired-by, never
// the proprietary formula.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry = [
  "Inspired by J'adore's public notes - not the original. Small bottle (~30 g): perfumer's alcohol 23.40 g, dipropylene glycol 1.80 g. Base: musk 0.60 g, vanilla 0.45 g, cedar 0.30 g, blackberry 0.15 g. Heart: jasmine 0.45 g, lily-of-the-valley 0.30 g, tuberose 0.30 g, freesia 0.15 g, rose 0.30 g, orchid 0.15 g, plum 0.15 g, violet 0.15 g. Top: pear 0.30 g, melon 0.15 g, magnolia 0.15 g, peach 0.15 g, mandarin 0.30 g, bergamot 0.30 g (accords/absolutes/oils as labelled).",
  // Revised: "base first, heart second, top last" in beginner
  // words, maceration total explicit, trimmed under the gate.
  "Mix base into DPG until clear, then heart, then top; add alcohol slowly, cap, shake 30 seconds. Macerate dark/cool 14 days shaking daily, rest 7 more (3 weeks); chill 2 h, coffee-filter if cloudy.",
  "Safety: patch-test inner elbow, wait 24 h; off broken skin/eyes, flammable, stop if irritation, personal use only.",
].join(" ");

if (entry.length < 1 || entry.length > 900) {
  throw new Error("Entry must be 1-900 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
const notes = ["pear", "melon", "magnolia", "peach", "mandarin", "bergamot", "jasmine", "lily-of-the-valley", "tuberose", "freesia", "rose", "orchid", "plum", "violet", "musk", "vanilla", "cedar", "blackberry"];
for (const note of notes) {
  if (entry.toLowerCase().indexOf(note) === -1) {
    throw new Error("Missing public note: " + note);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
