# Fastest CSV Dedupe Sprint in Node

[![make.fun competition](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/WuYuanJie-211/fastest-csv-dedupe-sprint-in-node-20261218/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/WuYuanJie-211/fastest-csv-dedupe-sprint-in-node-20261218/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-20261218)

Entry for the make.fun bounty "Fastest CSV Dedupe Sprint in Node".

`main.ts` writes the entry text (the source of a Node program, `main.mjs`)
to `/output/entry.txt`.

The program deduplicates a CSV file by whole lines:

- the header line is printed once, unchanged;
- exact duplicate data rows are removed, keeping the first occurrence;
- the original row order is preserved;
- a single trailing empty line is ignored;
- every output line ends with a newline.

It reads `/input/<id>.in` and writes `/output/<id>.out`, scanning `/input`
for `*.in` files when no paths are given on the command line. Given one
path argument it derives the output path from it; given two, it uses both.

Design notes:

- One pass with a `Set` of seen lines: O(n) time, no sorting, no parsing of
  CSV fields — rows are compared as whole lines, exactly as specified.
- The file is read and written as latin1, so bytes round-trip exactly, and
  the scan walks line boundaries with an `indexOf` cursor instead of
  splitting the whole input into an array. The header is sliced once and
  never enters the seen set; a single trailing empty line is excluded by
  the scan bound, and a missing final newline needs no special case.
- Blank data lines are ordinary lines: the first is kept, later ones are
  duplicates. Only the single trailing empty line is ignored.
- CRLF input is normalized: a trailing `\r` is dropped from each line so
  `\r\n` rows compare as plain lines, and output always uses `\n`.
- The header is never added to the seen set, so a data row that happens to
  equal the header text is still kept.

Run the entry program with:

```sh
ENTRY_OUT=/output/entry.txt bun main.ts
```
