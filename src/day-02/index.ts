import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const input = await readFile(
  resolve(process.cwd(), "inputs", "day-02.txt"),
  "utf8",
);

function fulminatingFarmland(colors: string): number {
  const waypoints = "roygbv";
  const size = waypoints.length;

  let distance = 0;
  let robotPosition = 0;

  for (const color of colors) {
    const targetIndex = waypoints.indexOf(color);

    let step = targetIndex - robotPosition;
    if (step <= 0) {
      step += size;
    }

    distance += step;
    robotPosition = targetIndex;
  }

  return distance;
}

console.log(fulminatingFarmland(input));
