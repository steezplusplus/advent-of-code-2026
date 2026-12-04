import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const input = await readFile(
  resolve(process.cwd(), "inputs", "day-01.txt"),
  "utf8",
);

export function day1(input: string) {
  const count: Record<string, number> = {};
  const elements = input.split("\n");

  for (const ele of elements) {
    if (!count[ele]) {
      count[ele] = 1;
    } else {
      count[ele] += 1;
    }
  }

  const unordereEntries = Object.entries(count);
  const top3Entries = unordereEntries.sort((a, b) => b[1] - a[1]).slice(0, 3);

  let answer = 1;
  for (const entry of top3Entries) {
    answer *= Number(entry[0]);
  }

  return answer;
}

console.log(day1(input));
