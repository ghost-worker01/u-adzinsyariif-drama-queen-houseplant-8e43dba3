// Drama Queen Houseplant — make.fun entry writer.
// Writes one dramatic line, in the plant's own voice, to entry.txt.
// Deterministic: no network, no dependencies, no randomness.
//
// The line — the plant thanks its owner for the neglect, because the
// plant its owner DID remember was loved to death (drowned):
//
//   "Thank you for forgetting me — the last plant you loved drowned."
//
// Why this line (champion analysis, see REPORT.md):
// - It inverts the complaint: instead of begging for water like the
//   other 2,532 entries, the plant says the neglect saved its life.
//   In a field drowning in "Day N without water… my will" and
//   "you watered the succulent, not me", the inversion is the freshest
//   angle the judge's freshness criterion rewards.
// - On-subject first: the neglect is the whole premise, told in the
//   plant's own voice ("Thank you for forgetting me").
// - Drama + humor land in the second clause: "the last plant you
//   loved drowned" — "loved" and "drowned" collide, and the owner is
//   the killer either way. 12 words, 63 characters, punch word last.
//
// Rejected directions: the oxygen-rent invoice ("Day 41. I have begun
// charging rent for the oxygen…") — fresh but weaker drama; the
// leaves-as-evidence line — the "evidence" angle is already used by
// a rival entry; any will/cactus/succulent line — saturated.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Thank you for forgetting me \u2014 the last plant you loved drowned.";

// Gate mirror: the sealed scorer needs UTF-8 text of 1-140 characters,
// not only whitespace. Fail loudly here rather than shipping an
// invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} chars is outside 1-140`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

// Clear only the entries inside the output directory, never the
// directory itself (the grader hands it over as a mount point).
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${ENTRY.length} chars)`);
