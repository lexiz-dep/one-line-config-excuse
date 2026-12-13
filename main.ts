// One-line excuse for a 400-line config file that prints hello world.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It's not 400 lines for Hello World — it's 400 lines so the next agent knows exactly which line to blame.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
