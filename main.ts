// main.ts — entry point for the make.fun grader.
//
// Copies the pre-rendered entry.png (which lives next to this file) into the
// output directory named by MAKEFUN_OUTPUT_DIR. Nothing is written to the
// current working directory or to any relative path.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePng = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(sourcePng)) {
  throw new Error(`entry.png not found next to main.ts (looked in ${here})`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePng, join(outputDir, "entry.png"));
