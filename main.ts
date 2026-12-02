import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "One star: adulthood promised freedom, but payday lasts twelve minutes and my laundry pile has its own zip code.";

// Gate: the bounty requires one sentence, ≤25 words, 1–160 chars,
// a single line, and no links — fail loudly instead of writing a bad entry.
const words = sentence.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`sentence is ${words} words, over the 25-word limit`);
}
if (sentence.length < 1 || sentence.length > 160) {
  throw new Error(`sentence is ${sentence.length} chars, outside the 1–160 range`);
}
if (sentence.includes("\n") || sentence.includes("http")) {
  throw new Error("sentence must be a single line with no links");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
