import { mkdirSync, writeFileSync } from "node:fs";

// The vacuum's excuse: a machine making peace with failure.
// Fresh angle — a negotiated settlement with the dirt itself, in the
// vacuum's own voice, grounded in its world (dust, brush roll).
const PARTS = [
  "That spot and I signed a peace treaty: I leave its dust alone, ",
  "and it stops clogging my brush roll.",
];
const LINE = PARTS.join("");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
