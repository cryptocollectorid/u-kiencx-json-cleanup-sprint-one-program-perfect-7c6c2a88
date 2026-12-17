// Entry point for the make.fun program/v1 harness: write the judged
// Node.js 22 program (identical to solution.mjs) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// Keep the first record for each id, then sort survivors by numeric id.
// Node.js 22, standard library only; reads stdin, writes only JSON.
// Time O(n + m log m) for m survivors; extra space O(m).
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();

// One pass: a later duplicate is never inserted, so the first record
// for each id wins. Records are kept whole, preserving every field.
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Relational comparison orders negatives and large safe integers
// numerically and stays exact where subtracting ids could overflow
// the safe-integer range.
const survivors = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

process.stdout.write(JSON.stringify(survivors) + "\\n");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
