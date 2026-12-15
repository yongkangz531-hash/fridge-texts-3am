// The Fridge Texts at 3AM — entry point.
// Running this file writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fridge as the only witness awake: it counts the visits, knows the
// leftovers are not the point, and lands the real reason in the last
// clause — specific, a little cruel, and recognisable to anyone who has
// stood in that light.
const entry: string =
  "Fridge, 3:07 AM: 'Fourth visit tonight. The leftovers haven't changed. Whatever you're avoiding still hasn't texted back.'";

// Gate: entry.txt must be 1-160 characters, one unpadded line.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-160`);
}
if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single unpadded line");
}
for (const term of ["Fridge", "3:07 AM", "texted back"]) {
  if (!entry.includes(term)) {
    throw new Error(`entry must mention ${term}`);
  }
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
