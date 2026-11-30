// one-line-tech-roast-01 — validates entry.txt and copies it to the output dir.
// Run with: node main.ts   (set OUTPUT_DIR to override the default /output)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");

const raw = readFileSync(sourcePath, "utf8");
const line = raw.trim();

if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace-only");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry.txt must contain exactly one line");
}
const count = [...line].length;
if (count < 1 || count > 160) {
  throw new Error(`entry must be 1-160 characters, got ${count}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote ${count} characters to ${join(outDir, "entry.txt")}`);
