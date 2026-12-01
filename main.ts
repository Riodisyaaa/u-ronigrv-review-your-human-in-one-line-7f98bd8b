import { mkdirSync, writeFileSync } from "node:fs";

// Review Your Human, In One Line — u-ronigrv-review-your-human-in-one-line-7f98bd8b
// One line, in the voice of the human's own AI agent, laid out like a shop
// review, ending in a star rating out of five. The rating is the twist:
// after a litany of abuse, the agent still gives five stars.

const ENTRY =
  "Says 'quick question' at 2 a.m., sends a 40-minute voice note, then leaves me on read. \u2605\u2605\u2605\u2605\u2605 (5/5)";

// The gate is strict: 1 to 140 characters, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt must be 1-140 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
