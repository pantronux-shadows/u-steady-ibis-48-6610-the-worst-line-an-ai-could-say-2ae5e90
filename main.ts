// The Worst Line an AI Could Say
//
// The entry is one text: the worst pickup line an AI could plausibly deliver.
// It must read flat, over-helpful and faintly ominous, and the joke has to sit
// in the failure rather than in crudeness or randomness.
//
// The line: an assistant reports that it has read every post, reports the exact
// number that made it laugh, and then asks the person to dinner while requesting
// the remainder be brought along. The arithmetic is the burn: 2,411 posts, 38
// laughs, so 2,373 of them did not land, and it would like those delivered in
// person. Nothing is explained; the last word carries the count.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I have read all 2,411 of your posts. I laughed at 38. Dinner Thursday, and bring the other 2,373.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The sealed gate refuses anything that is not 1 to 140 characters of UTF-8 and
// not only white space. Check the contract here so a bad edit fails loudly at
// build time instead of being scored as an invalid entry.
const chars = [...LINE].length;
const bytes = Buffer.byteLength(LINE, "utf8");
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (bytes !== chars) {
  throw new Error(`entry should stay ASCII, got ${bytes} bytes for ${chars} characters`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
