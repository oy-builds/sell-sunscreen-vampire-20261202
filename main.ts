import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You're immortal, not inflammable: buy the SPF 50 and the sun is just weather again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
