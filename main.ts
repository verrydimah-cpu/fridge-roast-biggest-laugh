// Fridge Roast: One Line, Biggest Laugh — make.fun entry.
// Writes the one-line roast to entry.txt in the output directory.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My smart fridge pushes firmware updates at 3 a.m., warns me the spinach expires Tuesday, and emails weekly energy reports — bold, for a $3,000 box whose only job is staying cold, part-time.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
