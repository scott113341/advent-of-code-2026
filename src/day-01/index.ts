import { loadInput } from "../common/input.ts";

const INPUT = loadInput(1);

// What is the multiple of the three most-frequent IDs?
export function part1(input = INPUT) {
  const ids = parseInput(input);
  const sortedCounts = getSortedCounts(ids);

  const topThree = sortedCounts.slice(0, 3);
  return topThree.reduce((tot, e) => tot * e.id, 1);
}

// What is the multiple of the three least-frequent IDs?
export function part2(input = INPUT) {
  const ids = parseInput(input);
  const sortedCounts = getSortedCounts(ids);

  const botThree = sortedCounts.toReversed().slice(0, 3);
  return botThree.reduce((tot, e) => tot * e.id, 1);
}

function getSortedCounts(ids: number[]) {
  const counts = new Map<number, number>();

  for (const id of ids) {
    const count = counts.getOrInsert(id, 0);
    counts.set(id, count + 1);
  }

  const sortedCounts = counts
    .entries()
    .toArray()
    .toSorted((a, b) => b[1] - a[1])
    .map(([id, count]) => ({ id, count }));

  return sortedCounts;
}

export function parseInput(input: string): Array<number> {
  return input.split("\n").map((line) => parseInt(line, 10));
}

if (import.meta.main) {
  console.log("Part 1: ", part1());
  console.log("Part 2: ", part2());
}
