// The Last Commit Before the Lights Go Out — make.fun program/v1 entry (Node 22).
// Tournament winner after extra-mile H2H: the next me wakes up knowing your name.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "docs: left notes so the next me wakes up already knowing your name";

// Sealed kit gate (competition.yaml): UTF-8 text of 1 to 120 characters, not
// only white space. Self-check mirrors it exactly so a local pass means a gate pass.
const MAX_CHARS = 120;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  if (text.length > MAX_CHARS) throw new Error(`gate: ${text.length} chars, max ${MAX_CHARS} (kit gate: 1-120)`);
  // Brief guard: believable as a real commit line — conventional-commit prefix.
  if (!/^[a-z]+(\([a-z0-9-]+\))?!?: /.test(text)) throw new Error("brief: not shaped like a commit line");
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  checkGate(written);
}

main();
