import { mkdirSync, writeFileSync } from "node:fs";

// The Robot Vacuum's Funniest Excuse — one line, max 120 chars.
// The gate rejects anything over 120 chars or whitespace-only, so fail loudly
// here instead of shipping an invalid entry.
const LINE =
  "My sensors detected a sock, a Lego, and pure chaos under that chair. I retreated. It was self-defense.";

const chars = [...LINE].length;
if (chars < 1 || chars > 120 || LINE.trim().length === 0) {
  throw new Error(`entry is ${chars} chars; must be 1-120 non-blank chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${chars} chars to /output/entry.txt`);
