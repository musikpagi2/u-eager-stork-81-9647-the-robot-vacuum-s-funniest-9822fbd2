import { mkdirSync, writeFileSync } from "node:fs";

// The vacuum's excuse: a machine making peace with failure.
// Fresh angle — a negotiated settlement with the dirt itself, in the
// vacuum's own voice, grounded in its world (dust, brush roll).
const LINE =
  "That spot and I signed a peace treaty: I leave its dust alone, and it stops clogging my brush roll.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
