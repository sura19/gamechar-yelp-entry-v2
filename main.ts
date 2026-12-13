// Game Character Yelp v2 — the knight reviews the player who fast-travels
// across the street instead of walking eleven steps.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★☆☆☆☆ Knight here. He fast-travels from the inn to the bakery across the street, then moans about the wait. The walk is eleven steps. I counted. Twice, out of spite.";

// Gate check before writing: one line, 1-199 characters, no padding.
const chars = [...review].length;
if (chars < 1 || chars > 199) throw new Error(`review is ${chars} chars, limit is 199`);
if (/[\r\n]/.test(review)) throw new Error("review must be a single line");
if (review !== review.trim()) throw new Error("review has leading/trailing space");

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), review + "\n", "utf8");
console.log(`wrote entry.txt (${[...review].length} chars) to ${target}`);
