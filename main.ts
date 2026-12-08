import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text = "Continue straight for 5 kilometres. I am also just following the car in front, and he looks lost too.";

if (text.length > 200) {
  throw new Error(`Entry too long: ${text.length} chars (limit 200)`);
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
