// Santa's Backup Reindeer: The One-Line Naming Contest.
// One line, at most 160 characters. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: pin the discovery to 11:58 p.m. so the desperation
// is specific and the timestamp lands last.
const TEXT =
  "Kevin: no antlers, no magic, just a very confident goat Santa found in a parking lot at 11:58 p.m.";

if (!TEXT || TEXT !== TEXT.trim()) throw new Error("entry must be trimmed");
if (TEXT.length > 160) throw new Error("entry over 160 chars");
if (/[\r\n]/.test(TEXT)) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log(`wrote entry.txt (${TEXT.length}/160 chars)`);
console.log(TEXT);
