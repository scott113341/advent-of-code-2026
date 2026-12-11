import { loadInput } from "../common/input.ts";
import { Grid, type Point } from "../common/grid.ts";

import { Range } from "../common/range.ts";

const INPUT = loadInput(3);

// Analyze map of trees (#). How many squares of trees are there?
export function part1(input = INPUT) {
  const map = parseInput(input);
  const maxX = map.maxX();
  const maxY = map.maxY();

  let squareCount = 0;

  for (const [_, { point }] of map.grid.entries()) {
    const maxSize = Math.min(maxX - point.x, maxY - point.y);

    for (const size of new Range(1, maxSize)) {
      if (
        map.getValue({ x: point.x + size, y: point.y }) &&
        map.getValue({ x: point.x + size, y: point.y + size }) &&
        map.getValue({ x: point.x, y: point.y + size })
      ) {
        squareCount++;
      }
    }
  }

  return squareCount;
}

// The tree squares might be rotated! How many squares now?
export function part2(input = INPUT) {
  const map = parseInput(input);
  const maxY = map.maxY();

  let squares = new Set();

  for (const [_, { point }] of map.grid.entries()) {
    const maxSize = maxY - point.y;

    for (const size of new Range(1, maxSize)) {
      for (const skew of new Range(-size, size)) {
        const topRight = { x: point.x + size - skew, y: point.y + skew };
        const botRight = {
          x: point.x + size - skew * 2,
          y: point.y + size,
        };
        const botLeft = { x: point.x - skew, y: point.y + size - skew };

        if (
          map.getValue(topRight) &&
          map.getValue(botRight) &&
          map.getValue(botLeft)
        ) {
          squares.add(
            [point, topRight, botRight, botLeft]
              .map(Grid.pointKey)
              .toSorted()
              .join(" + "),
          );
        }
      }
    }
  }

  return squares.size;
}

export function parseInput(input: string): Grid<Point> {
  const map: Grid<Point> = new Grid();

  input.split("\n").forEach((line, y) => {
    line.split("").forEach((char, x) => {
      if (char === "#") map.set({ x, y }, { x, y });
    });
  });

  return map;
}

if (import.meta.main) {
  console.log("Part 1: ", part1());
  console.log("Part 2: ", part2());
}
