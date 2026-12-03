import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

type Answer = string | number | bigint;

const input = await readFile(
  resolve(process.cwd(), "inputs", "day-01.txt"),
  "utf8",
);

export function part1(_input: string): Answer {
  throw new Error("Day 1 Part 1 has not been implemented yet.");
}

export function part2(_input: string): Answer {
  throw new Error("Day 1 Part 2 has not been implemented yet.");
}

console.log(`Part 1: ${part1(input)}`);
console.log(`Part 2: ${part2(input)}`);
