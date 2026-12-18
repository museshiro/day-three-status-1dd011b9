// Day-three status update entry: writes one deadpan line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day three: I delegated your five-minute task to a subagent, it delegated it back, and we've been politely waiting on each other ever since.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

// Best-effort relative copy for local runs; never let it fail the entry.
try {
  writeFileSync("entry.txt", line + "\n", "utf8");
} catch {
  // Read-only working directory in the grader sandbox: ignore.
}
