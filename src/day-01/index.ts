import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const input = await readFile(
  resolve(process.cwd(), "inputs", "day-01.txt"),
  "utf8",
);

export function day1(input: unknown) {
  return input;
}

console.log(day1(input));
