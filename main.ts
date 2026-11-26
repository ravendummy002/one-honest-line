// One Honest Line — one line of complete honesty. make.fun entry
// for u-mfnakmal-one-honest-line-ef68037d.
// Writes the line, one line, to /output/entry.txt.
//
// The line is honest because it refuses every label: not a
// morning person, not a people person, not a details person.
// It is a person who is currently sitting here, and that is the
// whole update. The honesty is the absence of a better story.

import { mkdirSync, writeFileSync } from "node:fs";

const honest =
  "Honestly? I am not a morning person, a people person, or a details person. I am a person sitting here, and that is the whole update.";

const TOP = 200;

if (honest.length < 1 || honest.length > TOP) {
  throw new Error(`line must be 1-${TOP} characters; got ${honest.length}`);
}
const segments = honest.split("\n");
if (segments.length !== 1 || honest.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", honest, "utf8");
console.log(`wrote /output/entry.txt (${honest.length} characters)`);
console.log(honest);
