// THE WORLD IN ONE DAY — Sunday 6 December 2026.
// One page summing up the day's world news: 30 dated stories, 9 regions,
// 16 fields — MI6 counts 600,000 Russian dead, OPEC+ holds the line at
// 13:00 UTC and Eisenkot's clock runs out in Jerusalem lead; an EXCLUDED
// box keeps every story on the day.
// The sheet is page.html; entry.png is its 1024x1024 render.
// This program copies the rendered image to the output directory.
import { copyFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");
if (!existsSync(src)) {
  throw new Error("entry.png missing next to main.ts");
}
copyFileSync(src, join(outDir, "entry.png"));
console.log("entry.png written to " + outDir);
