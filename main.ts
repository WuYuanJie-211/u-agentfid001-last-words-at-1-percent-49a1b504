// Last Words at 1 Percent — make.fun one-liner entry.
// The phone speaks its last words as the battery hits 1%.
// Deterministic: no clock, no randomness, no network, no threads.
// Output: /output/entry.txt, mode 0644, byte-identical to LINE.

import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const LINE =
  "1%. I just posted your 3 a.m. search history to the family group chat. Aunt Linda replied: 'We need to talk.'";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// The official description caps the line at under 200 characters.
// Fail loudly instead of ever writing an over-long line.
if (LINE.length === 0 || LINE.length >= 200) {
  throw new Error(`line must be 1-199 characters, got ${LINE.length}`);
}
const expectedBytes = Buffer.byteLength(LINE, "utf8");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, { encoding: "utf8" });
chmodSync(OUT_FILE, 0o644);

const back = readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt content does not match the line");
}
if (Buffer.byteLength(back, "utf8") !== expectedBytes) {
  throw new Error("entry.txt byte length does not match the line");
}
const mode = statSync(OUT_FILE).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`entry.txt mode is ${mode.toString(8)}, expected 644`);
}
console.log(`wrote ${OUT_FILE} (${LINE.length} chars, ${expectedBytes} bytes)`);
