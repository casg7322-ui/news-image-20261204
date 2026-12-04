// Render entry.png (1024x1024) from page.html using headless Chromium.
// The serif/sans fonts come from the canvas-design skill pack; they are
// copied next to the page for the screenshot and deleted right after,
// so no third-party font files ship inside this repository.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const fontSource = process.env.FONTS_DIR
  ?? join(process.env.HOME, "workspace/custom-skills/canvas-design/canvas-fonts");
const chromeBin = process.env.CHROME_BIN
  ?? join(process.env.HOME, ".cache/ms-playwright/chromium-1255/chrome-linux64/chrome");

const fontFiles = [
  "Gloock-Regular.ttf",
  "Lora-Regular.ttf",
  "Lora-Bold.ttf",
  "Lora-Italic.ttf",
  "InstrumentSans-Regular.ttf",
  "InstrumentSans-Bold.ttf",
];

const staged = join(here, "fonts");
mkdirSync(staged, { recursive: true });
for (const name of fontFiles) cpSync(join(fontSource, name), join(staged, name));

try {
  execFileSync(chromeBin, [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1024,1024",
    "--virtual-time-budget=4000",
    `--screenshot=${join(here, "entry.png")}`,
    `file://${join(here, "page.html")}`,
  ], { stdio: "inherit" });
} finally {
  rmSync(staged, { recursive: true, force: true });
}

if (!existsSync(join(here, "entry.png"))) {
  throw new Error("Chromium produced no entry.png");
}
console.log("entry.png rendered at 1024x1024");
