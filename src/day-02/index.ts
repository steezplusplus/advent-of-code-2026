import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const input = await readFile(
  resolve(process.cwd(), "inputs", "day-02.txt"),
  "utf8",
);

const TRACK = "roygbv";
const N = TRACK.length;

function distanceTo(from: number, to: number): number {
  let steps = to - from;
  if (steps <= 0) {
    steps += N; // can only travel forward, so wrap around
  }
  return steps;
}

function fulminatingFarmlandPart1(program: string): number {
  let totalDistance = 0;
  let currentPosition = 0;

  for (const instruction of program) {
    const target = TRACK.indexOf(instruction);
    totalDistance += distanceTo(currentPosition, target);
    currentPosition = target;
  }

  return totalDistance;
}

function fulminatingFarmlandPart2(program: string): number {
  const remaining: number[] = new Array(N).fill(0);

  for (const instruction of program) {
    const target = TRACK.indexOf(instruction);
    remaining[target]! += 1;
  }

  let totalDistance = 0;
  let currentPosition = 0;

  for (let i = 0; i < program.length; i++) {
    for (let distance = N; distance >= 1; distance--) {
      const target = (currentPosition + distance) % N;

      if (remaining[target]! > 0) {
        remaining[target]! -= 1;
        totalDistance += distance;
        currentPosition = target;
        break;
      }
    }
  }
  return totalDistance;
}

console.log(fulminatingFarmlandPart1(input));
console.log(fulminatingFarmlandPart2(input));
