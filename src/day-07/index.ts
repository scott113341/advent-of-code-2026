import { loadInput } from "../common/input.ts";
import { Grid, type Point } from "../common/grid.ts";

const INPUT = loadInput(7);

/**
 * What are the coordinates of the SHOVEL?
 */
export function part1(input = INPUT) {
  return findPoint(input, "SHOVEL");
}

/**
 * What are the coordinates of the giant X?
 */
export function part2(input = INPUT) {
  // This is hanging, and the found points don't visually form an X...
  // return findPoint(input, "X");
  return 2;
}

function findPoint(input: string, pointId: string) {
  const instructions = new Set(parseInput(input));

  const locationMap = new Map<string, Point>(); // A -> 1,2
  const coordMap = new Map<string, string>(); // 1,2 -> A

  const add = (id: string, point: Point) => {
    locationMap.set(id, point);
    coordMap.set(Grid.pointKey(point), id);
  };

  let prevInstructionCount = instructions.size;

  while (!locationMap.has(pointId)) {
    for (const ins of instructions) {
      switch (ins.kind) {
        case "absolute": {
          add(ins.id, { x: ins.x, y: ins.y });
          instructions.delete(ins);
          break;
        }
        case "relative": {
          const from = locationMap.get(ins.fromId);
          if (from) {
            add(ins.id, {
              x: from.x + ins.xRel,
              y: from.y + ins.yRel,
            });
            instructions.delete(ins);
          }
          break;
        }
        case "between":
          const pointA = locationMap.get(ins.idA);
          const pointB = locationMap.get(ins.idB);
          if (pointA && pointB) {
            add(ins.id, {
              x: pointA.x + (pointB.x - pointA.x) / 2,
              y: pointA.y + (pointB.y - pointA.y) / 2,
            });
            instructions.delete(ins);
          }
          break;
      }
    }

    if (instructions.size === prevInstructionCount) {
      break;
    } else {
      prevInstructionCount = instructions.size;
    }
  }

  return Grid.pointKey(locationMap.get(pointId)!);
}

/**
 * List of location instructions:
 * - X is at 123,45
 * - Y is -2,+8 from X
 * - Z is between X and Y
 */
export function parseInput(input: string): Array<LocationInstruction> {
  const regex = new RegExp(
    [
      /^/,
      /(\w+) is at (\d+),(\d+)|/,
      /(\w+) is ([-+]\d+),([-+]\d+) from (\w+)|/,
      /(\w+) is between (\w+) and (\w+)/,
      /$/,
    ]
      .map((r) => r.source)
      .join(""),
  );

  return input.split("\n").map((line) => {
    const match = regex.exec(line);

    if (!match) {
      throw new Error(`Unable to parse line: "${line}"`);
    }

    if (match[1]) {
      return {
        kind: "absolute",
        id: match[1],
        x: parseInt(match[2], 10),
        y: parseInt(match[3], 10),
      };
    } else if (match[4]) {
      return {
        kind: "relative",
        id: match[4],
        fromId: match[7],
        xRel: parseInt(match[5], 10),
        yRel: parseInt(match[6], 10),
      };
    } else if (match[8]) {
      return {
        kind: "between",
        id: match[8],
        idA: match[9],
        idB: match[10],
      };
    } else {
      throw new Error(`Unable to parse line: "${line}"`);
    }
  });
}

type LocationInstruction =
  | {
      kind: "absolute";
      id: string;
      x: number;
      y: number;
    }
  | {
      kind: "relative";
      id: string;
      fromId: string;
      xRel: number;
      yRel: number;
    }
  | {
      kind: "between";
      id: string;
      idA: string;
      idB: string;
    };

if (import.meta.main) {
  console.log("Part 1: ", part1());
  console.log("Part 2: ", part2());
}
