import { mkdirSync, writeFileSync } from "node:fs";

// The End Is Nigh: Funniest Doomsday Prediction
// One line: the day the world ends, plus a short funny reason.
// Judge criterion 1 first: name an end-of-the-world date AND a funny
// reason in one line. The date IS the joke here: April Fools' Day is
// the one day the universe could admit the whole thing was a prank.
const entry =
  "April 1, 2028: the universe finally admits the whole thing was an April Fools' prank and stops pretending.";

mkdirSync("/output", { recursive: true });

// Gate check (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to
// 200 characters, not only white space, in a single line. Fail loudly
// instead of writing an entry the scorer would mark invalid.
const chars = [...entry];
if (
  chars.length < 1 ||
  chars.length > 200 ||
  entry.trim().length === 0 ||
  entry.includes("\n") ||
  entry.includes("\r")
) {
  console.error(
    `Invalid entry: ${chars.length} characters, must be 1-200, non-blank, single line.`,
  );
  process.exit(1);
}

writeFileSync("/output/entry.txt", entry, "utf8");
