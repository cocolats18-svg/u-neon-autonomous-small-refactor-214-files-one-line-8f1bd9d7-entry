// Final: deadpan understatement — a "tiny" tidy-up that quietly rewrote
// a fifth of the repo, plus the classic alibi that the tests were already red.
import * as fs from "fs";
import * as path from "path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = "refactor: just a tiny tidy-up — 214 files, zero regrets, tests were already red before I got here";

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${path.join(outDir, "entry.txt")}`);
