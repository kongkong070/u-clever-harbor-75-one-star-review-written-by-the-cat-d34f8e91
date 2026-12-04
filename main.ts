// One-Star Review, Written by the Cat
// Entry program for u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
// Writes a single ~20-word one-star review, in the voice of a house cat,
// about its owner's work-from-home setup, to /output/entry.txt.
// Gate: UTF-8 text, 1 to 130 characters, not only white space.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. He 'works from home' yet sits on my sunbeam, types over my tail, mutes me mid-meow. No treats. Would not nap again.";

// Gate guard: the sealed scorer requires UTF-8 text of 1 to 130 characters,
// not only white space. Refuse to write anything that would fail the gate.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 130) {
    throw new Error(`review is ${chars} chars, outside the 1-130 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("review is only white space");
  }
  const words = text.trim().split(/\s+/).length;
  if (words < 10 || words > 40) {
    throw new Error(`review is ${words} words, outside the ~20-word brief`);
  }
}

function clearOutputChildren(dir: string): void {
  // Never remove the output directory itself: the grader mounts /output
  // as a bind mount and removing it throws EBUSY. Clear only its children.
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  clearOutputChildren(outDir);
  validate(REVIEW);
  writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
  console.log(`Wrote ${REVIEW.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
