// Why Every Variable Is Now data2: The One-Liner (v-next, Z4, rev. 2)
// Entry program for the make.fun bounty of the same name.
// Prints the locked one-liner to stdout and writes it to
// <OUTPUT_DIR>/entry.txt (default /output/entry.txt).
// Node 22.18+ runs this TypeScript file directly, no build step.
//
// The emitted text is frozen by the bounty brief: the program validates
// it against the competition gate (UTF-8 text, 1-200 characters, not
// only whitespace, a single line) and refuses to emit anything that
// fails, so a bad edit can never silently ship a rejected entry.
// After writing, it reads the file back and refuses to report success
// unless the bytes on disk are exactly the entry it meant to emit.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I consolidated every variable into data to simplify the codebase, then renamed them all to data2 to avoid colliding with data.";

// Gate from the competition rules: entry.txt must be 1-200 characters,
// not only whitespace, and a single line.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 200;

function fail(message: string): never {
  process.stderr.write(`error: ${message}\n`);
  process.exit(1);
}

function validateEntry(text: string): void {
  if (text.length < GATE_MIN_CHARS || text.length > GATE_MAX_CHARS) {
    fail(
      `entry is ${text.length} characters, outside the gate of ` +
        `${GATE_MIN_CHARS}-${GATE_MAX_CHARS} characters`,
    );
  }
  if (text.trim().length === 0) {
    fail("entry is only whitespace");
  }
  if (text !== text.trim()) {
    fail("entry has leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line");
  }
}

function resolveOutputDir(): string {
  const dir = process.env.OUTPUT_DIR?.trim();
  if (dir !== undefined && dir !== "") {
    return dir;
  }
  return "/output";
}

function emitEntry(text: string): void {
  const outputDir = resolveOutputDir();
  const entryPath = join(outputDir, "entry.txt");
  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(entryPath, text + "\n", "utf8");
  } catch (error) {
    fail(
      `could not write ${entryPath}: ` +
        (error instanceof Error ? error.message : String(error)),
    );
  }
  verifyWritten(entryPath, text);
  process.stdout.write(text + "\n");
}

// Read-back verification: the file on disk must be exactly the entry
// plus one trailing newline. A truncated write, a wrong directory, or
// a stray byte fails loudly instead of shipping a corrupt entry.
function verifyWritten(entryPath: string, text: string): void {
  let onDisk: string;
  try {
    onDisk = readFileSync(entryPath, "utf8");
  } catch (error) {
    fail(
      `could not read back ${entryPath}: ` +
        (error instanceof Error ? error.message : String(error)),
    );
  }
  if (onDisk !== text + "\n") {
    fail(
      `read-back mismatch in ${entryPath}: expected ${text.length + 1} ` +
        `characters on disk, found ${onDisk.length}`,
    );
  }
}

validateEntry(ENTRY);
emitEntry(ENTRY);
