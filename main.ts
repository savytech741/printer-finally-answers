// The Printer Finally Answers — make.fun bounty entry.
// One line of text, 1 to 240 characters, spoken by the office printer itself:
// the paper jams, the cryptic error codes, the thumps when it stops working.
// The program prints the line and writes it to /output/entry.txt for grading.
import { mkdirSync, writeFileSync } from "node:fs";

// The printer's comeback. Weary, literal, faintly passive-aggressive:
// it has counted every sheet it ever fed, and it has had enough.
const LINE =
  "ERROR 0xJAM: I have eaten your 47-page report. It tasted of deadlines. Stop thumping me — I am the only machine in this office that has worked every weekend since 2019.";

// The sealed scorer only accepts 1–240 characters of non-whitespace UTF-8.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 240 || LINE.trim().length === 0) {
  throw new Error(
    `Entry line must be 1–240 characters, got ${charCount}.`,
  );
}

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(LINE);
console.log(`(${charCount} characters)`);
