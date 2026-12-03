import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I hired a life coach to hold me accountable, and now I pay $200 a month for a man to text me 'did you do it yet' — my mother does that for free, and with feeling.";

// Gate: the entry must be 1–200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
