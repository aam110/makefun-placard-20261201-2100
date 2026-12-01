import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Placard from 3026 — a single-sentence museum wall card, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: the same text every run.
const LINE =
  "Clothes peg, 2026: a spring-loaded wooden clip that held wet laundry to a washing line until the wind took it, sold in bags of fifty, forty-nine of which remain, unopened, in a kitchen drawer.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
