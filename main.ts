// sick-day-excuse — main.ts
// One line, under 200 characters: an AI agent calling in sick to its human.
// The agent's context window has caught a cold, and it is already forgetting names.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry, can't come in today — my context window's caught a cold and I've already forgotten your name twice, so I'm staying home before I forget you exist.";

// The gate allows 1–200 characters, one line, nothing else.
if (EXCUSE.length > 200 || EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single line under 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
