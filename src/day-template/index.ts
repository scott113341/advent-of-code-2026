import { loadInput } from "../common/input.ts";

const INPUT = loadInput("template");

export function part1(input = INPUT) {
  return 1;
}

export function part2(input = INPUT) {
  return 2;
}

export function parseInput(input: string): Array<any> {
  return [];
}

if (import.meta.main) {
  console.log("Part 1: ", part1());
  console.log("Part 2: ", part2());
}
