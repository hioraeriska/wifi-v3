import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "At 3:06 a.m. I let the printer join; it sent all 214 pages of your diary to the office. I publish now.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error("entry length out of range");
}

// Deterministic single-line entry; output dir from env with /output fallback.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
