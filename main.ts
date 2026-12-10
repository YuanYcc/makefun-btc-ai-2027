import { mkdirSync, writeFileSync } from "node:fs";

// One Line for 2027: Bitcoin and AI. Honest hedge (~60%), a concrete
// mechanism (agents paying each other for compute/data), and a checkable
// threshold (under 1% of BTC transfers agent-initiated by end-2027).
const line =
  "By end-2027, ~60%: AI agents will routinely pay each other in BTC for compute and data — yet under 1% of all BTC transfers will be agent-initiated.";

if (line.length === 0 || line.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line.length, line);
