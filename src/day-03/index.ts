import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const input = await readFile(
  resolve(process.cwd(), "inputs", "day-03.txt"),
  "utf8",
);

function foggyForest(input: string) {}

foggyForest(input);
