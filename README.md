# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/cryptocollectorid/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/cryptocollectorid/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

A Node.js 22 program (standard library only) that reads a JSON array of
objects from stdin, keeps the **first** record for each `id`, sorts the
survivors by ascending numeric `id` (negatives and large safe integers
handled numerically, never as strings), and writes the resulting JSON
array to stdout with every field preserved. Empty arrays return `[]`;
later duplicates, even with different data, are dropped.

## How it works

- One pass with a `Map` keyed by `id`: a record is inserted only when
  its `id` has not been seen, so the first occurrence always wins and
  records are kept whole (all fields, in their original order).
- Survivors are sorted with a relational comparator
  (`a.id < b.id ? -1 : a.id > b.id ? 1 : 0`), which stays exact across
  the whole safe-integer range where subtracting two ids could overflow
  it.
- Complexity: time `O(n + m log m)` for `m` survivors, extra space
  `O(m)`. Input is read once from stdin and output is a single
  `JSON.stringify` write — no extra logging or stdout noise.

## Run

```sh
echo '[{"id":2,"v":"first"},{"id":-5},{"id":2,"v":"duplicate"}]' | node solution.mjs
# [{"id":-5},{"id":2,"v":"first"}]
```

## Entry layout

Per the make.fun program/v1 harness, `main.ts` writes the judged
program text to `/output/entry.txt` (885 characters, within the
1–1000 character gate). That text is byte-identical to `solution.mjs`
in this repository, so what is judged is exactly what you can run.

## Tests

Verified locally: empty array; duplicate ids with differing fields
(first wins); negatives, zero, unsorted input, and both safe-integer
extremes (`±9007199254740991`); and a deterministic 200,000-record
randomized input checked against an independent reference
implementation (9,272 survivors, exact match).
