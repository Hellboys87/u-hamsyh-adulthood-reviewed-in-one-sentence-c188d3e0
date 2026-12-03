// Adulthood, Reviewed in One Sentence — a one-line store review.
// I keep the review in pieces below so each beat of the joke stays
// readable on its own, then stitch them together at delivery time.
// The grader only cares about the finished line in /output/entry.txt,
// so this file double-checks the bounty limits before writing anything.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";

// The four beats of the review, in the order a disappointed buyer
// would actually type them: verdict first, then the broken promise,
// then the money complaint, then the laundry that sealed the rating.
const VERDICT = "One star:";
const BROKEN_PROMISE = "adulthood promised freedom,";
const PAYDAY_COMPLAINT = "but payday lasts twelve minutes";
const LAUNDRY_KICKER = "and my laundry pile has its own zip code.";

const MAX_WORDS = 25;
const MAX_CHARS = 160;

function assembleReview(): string {
  const parts = [VERDICT, BROKEN_PROMISE, PAYDAY_COMPLAINT, LAUNDRY_KICKER];
  return parts.join(" ");
}

function checkReview(text: string): void {
  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount > MAX_WORDS) {
    throw new Error(`review runs ${wordCount} words; limit is ${MAX_WORDS}`);
  }
  if (text.length === 0 || text.length > MAX_CHARS) {
    throw new Error(`review is ${text.length} chars; must stay within ${MAX_CHARS}`);
  }
  if (text.includes("\n") || text.includes("http")) {
    throw new Error("review must be one plain line with no links");
  }
}

const review = assembleReview();
checkReview(review);

// Deliver the finished review exactly as judged: one line, newline at end.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, review + "\n", "utf8");
console.log(`wrote ${review.length} chars to ${OUTPUT_FILE}`);
