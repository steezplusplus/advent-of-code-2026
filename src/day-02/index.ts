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

function fulminatingFarmland2(program: string): number {
  // rearrange the colors in the program
  // such that each instruction would cause the robot to move the furthest
  // ex: if the current instruction is 'o', the furthest next instruction (if it exists) would be 'o'
  // if another 'o' instruction doesn't exist, backtrack to 'r'
}

// // console.log(fulminatingFarmland(input));
// console.log(fulminatingFarmland2(input));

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
