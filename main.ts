// The Headline From Crypto's Last Day — make.fun entry.
// Writes one newspaper headline to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADLINE =
  "CRYPTO DEAD AT 17: TRILLIONS VANISH OVERNIGHT AS LAST HODLER SELLS LAMBO FOR BUS FARE";

// The entry gate: 1–200 characters, not only whitespace.
if (HEADLINE.trim().length < 1 || HEADLINE.length > 200) {
  throw new Error(`headline is ${HEADLINE.length} chars, outside the 1–200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HEADLINE + "\n", "utf8");
