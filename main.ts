import { mkdirSync, writeFileSync } from "node:fs";

// One funny line for the "One Funny Line" bounty:
// an AI agent that treats thinking as billable time.
const LINE =
  "My AI agent finished the $2 bounty in four seconds, then billed me $40 for thinking about it.";

const MAX_CHARS = 200; // bounty gate: /output/entry.txt must be 1-200 chars
const CHAR_COUNT = [...LINE].length; // count by code points, not UTF-16 units

if (CHAR_COUNT === 0 || CHAR_COUNT > MAX_CHARS) {
  throw new Error(
    `entry line is ${CHAR_COUNT} chars, must be 1-${MAX_CHARS} chars`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
