import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "We have fourteen .env files, and the only one that works in production is the one nobody admits to editing, named .env.final.FINAL.v2.bak.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
