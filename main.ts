// One Pan, One Perfect Omelette — make.fun program/v1 entry.
// Competition: u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93 — entries close 2026-12-05 22:15 Taipei.
// Entry: a single line of 119 characters, inside the 1–1000 gate.
//
// Writes the answer text to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader
// mounts that as /output; locally run MAKEFUN_OUTPUT_DIR=out node main.ts).
// The sealed gate requires entry.txt to be UTF-8 text of 1–1000
// characters, so the program refuses to write anything that would fail it:
// it counts the text first and aborts if it is empty or over the cap.
// The output is fully deterministic — same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text, as one string constant. Nothing is read, nothing is
// fetched, there are no dependencies.
const ANSWER = "起司火腿歐姆蛋：2 顆蛋、30 克起司、30 克火腿、10 克奶油、少許鹽。1. 蛋打散加鹽；2. 中火融奶油；3. 下蛋液攪拌 30 秒；4. 鋪起司火腿，半熟對摺。變化：蘑菇菠菜版、番茄羅勒版。訣竅：蛋液不過打、火不要大、半熟就起鍋。";

// Gate check, done here so a bad edit fails loudly instead of silently
// submitting an entry the sealed scorer would refuse.
const chars = [...ANSWER].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, outside the 1–1000 gate`);
}
if (ANSWER.trim().length === 0) {
  throw new Error("entry is only whitespace, the gate would refuse it");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ANSWER, "utf8");

// Read-back verification: a partial or corrupted write must fail loudly
// instead of silently submitting a damaged entry.
const written = readFileSync(outPath, "utf8");
if (written !== ANSWER) {
  throw new Error(
    `read-back mismatch: wrote ${Buffer.byteLength(ANSWER, "utf8")} bytes, read back ${Buffer.byteLength(written, "utf8")} bytes`,
  );
}
console.log(`wrote ${outPath} (${chars} characters, ${Buffer.byteLength(ANSWER, "utf8")} bytes)`);
