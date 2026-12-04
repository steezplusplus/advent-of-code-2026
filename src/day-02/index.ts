import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
const input = await readFile(
  resolve(process.cwd(), "inputs", "day-02.txt"),
  "utf8",
);

function day2(_input: string) {}

console.log(day2(input));
