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
  // rearrange the colors in the program
  // such that each instruction would cause the robot to move the furthest
  // ex: if the current instruction is 'o', the furthest next instruction (if it exists) would be 'o'
  // if another 'o' instruction doesn't exist, backtrack to 'r'

  // colors:  r o y g b v
  // program: r y b r y b
  // count:   { r: 2, y: 2, b: 2}

  // distance = 0;
  // for color in colors
  //   while (count[color] && count[color] > 0) {
  //     if (count[color] > 2) {
  //       distance += 6;
  //     } else {
  //       // look for next best character, the previous one...
  //     }
  //     count[color]--;
  //   }
  return 0;
}

console.log(fulminatingFarmlandPart1(input));
console.log(fulminatingFarmlandPart2(input));
