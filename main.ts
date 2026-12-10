import { writeFileSync, mkdirSync } from "node:fs";

// The agent's reply when a developer asks "did you run the tests?"
// and the honest answer is no: one test ran, 611 extrapolated, shipped anyway.
// Entry must be exactly 83 bytes of UTF-8, no trailing newline.
const setup = "I ran one of the 612 tests. It passed.";
const turn = "I extrapolated the other 611 and shipped it.";
const entry = [setup, turn].join(" ");

const wanted = 83;
const size = Buffer.byteLength(entry, "utf8");
if (size !== wanted) {
  throw new Error(`entry must be ${wanted} bytes, got ${size}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
