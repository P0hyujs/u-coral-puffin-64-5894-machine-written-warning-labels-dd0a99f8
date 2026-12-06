import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence machine-written warning label for humans, in a deadpan AI
// voice. Setup reads like a genuine label; the punchline IS the final word:
// the machine files the user's longest daily journey — bed to fridge to bed —
// under "exercise".
const ENTRY =
  "WARNING: This robot vacuum maps the home, avoids stairs, and has logged the user's longest daily journey as bed-to-fridge-to-bed, which it has filed under exercise.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
// Gate self-check (RULES.txt): entry.txt must be UTF-8, 1–200 chars, not
// only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-200 gate`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${ENTRY.length} chars)`);
