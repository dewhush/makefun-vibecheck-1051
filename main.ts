import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The only comment in this codebase is `-- sorry in advance` at the top of `0042_drop_users.sql`, and it's been sitting there since 2021.";

const chars = Array.from(LINE).length;
if (chars < 1 || chars > 199) throw new Error(`entry must be 1..199 characters, got ${chars}`);
if (/[\r\n]/.test(LINE)) throw new Error("entry must be a single line: found a newline or carriage return");
if (LINE.trim() === "") throw new Error("entry must not be only whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");
chmodSync(entryPath, 0o644);

console.log(LINE);
console.log(`characters: ${chars}`);
