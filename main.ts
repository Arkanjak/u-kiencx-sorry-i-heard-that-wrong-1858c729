// Sorry, I Heard That Wrong — a smart speaker's one-line apology.
// The program writes its single line (at most 140 characters) to
// /output/entry.txt, where the gate checks it before judging.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry — you said 'play rain sounds,' I heard 'play blame sounds,' so I've queued three hours of me apologising.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
