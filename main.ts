// make.fun entry program — news-image-20261204.
// The front page is rendered ahead of time by render.mjs from page.html;
// at grading time this program only delivers the finished PNG.
// It resolves entry.png next to this file and writes it solely into
// $MAKEFUN_OUTPUT_DIR (the harness /output when the variable is unset).
// Nothing is ever written to the current working directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const renderedPage = join(scriptDir, "entry.png");
const destination = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(renderedPage, destination);
