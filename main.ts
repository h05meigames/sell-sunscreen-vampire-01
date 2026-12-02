// Sell Sunscreen to a Vampire — entry program (Node 22, stdlib only, no network).
// Writes a single original line selling sunscreen to a vampire to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One coat of SPF 50 and the sun finally leaves you alone — brunch in daylight, no ash, no sparkle, money back if you burst into flames.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
