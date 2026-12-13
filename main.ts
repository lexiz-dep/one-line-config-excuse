// One-line excuse for a 400-line config file that prints hello world.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The config isn't for Hello World — it's so future-me can change the greeting without another 400-line pull request.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
