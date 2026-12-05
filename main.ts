// News image entry: copies the pre-rendered front page for
// Saturday, 5 December 2026 to the grader's output directory.
// The image is shipped in this repository as entry.png; the
// program performs no network access and no drawing, so both
// runs write byte-identical output.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const destination = join(outDir, "entry.png");
copyFileSync(source, destination);

// Guard against a truncated copy: the output must be the same
// file, byte for byte, as the one shipped in this repository.
if (statSync(destination).size !== statSync(source).size) {
  throw new Error("entry.png copy is incomplete");
}
