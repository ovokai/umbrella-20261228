// Step 1: Import only Node built-ins, so the entry has zero dependencies
// and runs unchanged in the grader sandbox with no install step.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Step 2: Hold the entry text in one constant. It is a single sentence,
// 162 characters, giving the umbrella's own shameless excuse: a labour
// dispute. It claims it was hired for shade, was billed for storm duty
// at drizzle pay by a specific bus-stop gust, and unionized on the spot.
const LINE =
  "I didn't flip, I finally read my job description and it said 'shade,' so when that bus-stop gust billed me for storm duty at drizzle pay, I unionized on the spot.";

// Step 2b: Guard the gate rules before writing: the line must be a
// non-empty single sentence of at most 200 characters, so fail loudly
// here rather than silently producing an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || !LINE.endsWith(".")) {
  throw new Error(`invalid entry line: ${LINE.length} chars`);
}

// Step 3: Resolve the output directory from MAKEFUN_OUTPUT_DIR when the
// grader provides it, falling back to a local "output" folder otherwise.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// Step 4: Create the output directory recursively if needed. We never
// remove or chmod the directory itself, since the grader mounts it and
// it may be read-only at the parent level.
mkdirSync(outDir, { recursive: true });

// Step 5: Write entry.txt with the single sentence plus a trailing
// newline, overwriting any previous run so the program is idempotent.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Step 6: Make the written file world-readable (0644) so the grader can
// read it regardless of which user ran this program.
chmodSync(outPath, 0o644);

// Step 7: Log a short confirmation with the character count for humans
// checking the run; this does not affect the judged entry.txt contents.
console.log(`wrote ${outPath} (${LINE.length} chars)`);
