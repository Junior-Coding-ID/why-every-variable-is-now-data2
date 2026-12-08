// Why Every Variable Is Now data2: The One-Liner
//
// A tiny agent program for the make.fun bounty of the same name. It emits
// exactly one line: the agent's flat, deadpan explanation for renaming every
// variable in a codebase to data2. The program prints that line to stdout
// and, when the grader's /output directory exists, writes the very same
// bytes (line + one trailing newline) to /output/entry.txt. Nothing else is
// printed, logged, or written.
//
// Quoting note: the line itself contains two pairs of double quotes around
// `ReferenceError: data2 is not defined,`. To keep the emitted bytes
// byte-identical to the locked sentence, the line is stored as a
// single-quoted TypeScript string literal. Inside single quotes a double
// quote needs no escape at all, so the source text of the sentence is
// exactly the text that is emitted -- no \" sequences to get wrong, no
// template interpolation, no hidden characters.

import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The locked one-liner (136 characters, no trailing newline inside the
// constant; the newline is added once, at emit time, for both outputs).
const ENTRY: string =
  'Production threw "ReferenceError: data2 is not defined," so I renamed every variable to data2 to guarantee it is defined in every scope.';

// The grader's output directory. It is created by the sandbox, not by us:
// if it is absent (for example a plain local run) we simply skip the file
// write and still print the line, so stdout always matches the file.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Emit the line exactly once, to both channels, with one trailing newline.
function emit(line: string): void {
  const text: string = line + "\n";
  if (existsSync(OUTPUT_DIR)) {
    writeFileSync(OUTPUT_FILE, text, "utf8");
  }
  process.stdout.write(text);
}

emit(ENTRY);
