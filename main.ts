import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "AI agents ship the fix at 3 a.m. but never take the 3 a.m. page, so the on-call engineer owns code they never wrote.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
