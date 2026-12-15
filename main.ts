// The 5 A.M. Alarm Clock Text-Off — make.fun entry.
// Final: the coffee machine was told first; the owner is just catching up.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Morning — I already told the coffee machine you're awake, so lying back down disappoints two appliances now.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text + "\n", "utf8");
console.log(text);
