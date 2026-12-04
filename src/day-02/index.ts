import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const input = await readFile(
  resolve(process.cwd(), "inputs", "day-02.txt"),
  "utf8",
);

function fulminatingFarmland(program: string): number {
  const track = "roygbv";
  const trackLength = track.length;

  let totalDistance = 0;
  let currentPosition = 0;

  for (const instruction of program) {
    const targetPosition = track.indexOf(instruction);

    let stepsToTarget = targetPosition - currentPosition;
    if (stepsToTarget <= 0) {
      stepsToTarget += trackLength; // Add a full cycle since you can only "travel" forward
    }

    totalDistance += stepsToTarget;
    currentPosition = targetPosition;
  }

  return totalDistance;
}

console.log(fulminatingFarmland(input));
