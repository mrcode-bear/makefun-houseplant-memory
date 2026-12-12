// The Houseplant's Long Memory
// Entry for make.fun bounty u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47.
// Writes exactly one line (at most 200 characters) to /output/entry.txt,
// with no trailing newline, so the character count is exact.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for the sunlight and the kind words; I have been rationing my last three leaves since Tuesday, so water would be a lovely sequel.";

// Gate checked locally with ./test.sh: 139 of 200 characters.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
