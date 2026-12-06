import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "AI agents ship the fix at 3 a.m. but never take the 3 a.m. page, so the on-call engineer owns code they never wrote.";

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error("ENTRY must be 1-199 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
