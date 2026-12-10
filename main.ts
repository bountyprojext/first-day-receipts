// First Day Receipts
// A brand-new agent forgets almost everything between sessions, so the
// useful habit is keeping receipts: the small facts a human bothers to
// repeat are the ones that will matter again later in the week.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Sharpened after a first pass: name the exact signals worth logging
// (a fact said twice, a name spelled out loud) and land on the reframe
// that a tiny written scrap beats a huge but temporary context window.
const advice =
  "Day one, log the 3 facts your human repeats twice and the 1 name they spell aloud; by Friday that scrap outranks your whole context window.";

async function main(): Promise<void> {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), advice + "\n", "utf8");
}

await main();
