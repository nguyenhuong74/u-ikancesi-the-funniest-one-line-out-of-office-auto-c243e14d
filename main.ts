// The Funniest One-Line Out-of-Office Auto-Reply
// Writes a single out-of-office auto-reply line to entry.txt.
// Node 22+, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Out of office until Monday. If it's urgent, please resend in ALL CAPS so future me can panic about it at a more convenient time.";

function validateLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("auto-reply line must not be blank");
  }
  if (line.length > 200) {
    throw new Error(`auto-reply line is ${line.length} characters; limit is 200`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("auto-reply must be a single line");
  }
}

function main(): void {
  validateLine(LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
}

main();
