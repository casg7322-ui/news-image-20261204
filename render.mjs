// render.mjs — build entry.png from page.html (build-time only; not run by the grader).
//
// Stages the canvas-design fonts next to page.html, screenshots the page at
// 1024x1024 with headless Chromium, writes entry.png beside this script, then
// removes the staged fonts so no font files ship in the repo.

import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const fontPack = join(homedir(), "workspace/custom-skills/canvas-design/canvas-fonts");
const stagedDir = join(here, "fonts");
const pagePath = join(here, "page.html");
const outPath = join(here, "entry.png");

const FONTS = [
  "Gloock-Regular.ttf",
  "Lora-Regular.ttf",
  "Lora-Bold.ttf",
  "Lora-Italic.ttf",
  "InstrumentSans-Regular.ttf",
  "InstrumentSans-Bold.ttf",
];

const chromeBin =
  process.env.CHROME_BIN ??
  join(homedir(), ".cache/ms-playwright/chromium-1255/chrome-linux64/chrome");

if (!existsSync(chromeBin)) {
  console.error(`Chromium not found at ${chromeBin} (set CHROME_BIN to override)`);
  process.exit(1);
}

mkdirSync(stagedDir, { recursive: true });
try {
  for (const font of FONTS) {
    copyFileSync(join(fontPack, font), join(stagedDir, font));
  }

  const result = spawnSync(
    chromeBin,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1024,1024",
      `--screenshot=${outPath}`,
      `file://${pagePath}`,
    ],
    { stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" },
  );

  if (result.status !== 0) {
    const firstLine = (result.stderr ?? "").split("\n").find((l) => l.trim()) ?? "unknown error";
    console.error(`Chromium failed: ${firstLine}`);
    process.exit(1);
  }
  if (!existsSync(outPath)) {
    console.error(`Chromium exited cleanly but ${outPath} was not written`);
    process.exit(1);
  }
  console.log(`Wrote ${outPath}`);
} finally {
  rmSync(stagedDir, { recursive: true, force: true });
}
