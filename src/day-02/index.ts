import { loadInput } from "../common/input.ts";

const INPUT = loadInput(2);

/**
 * Waypoints appear in a repeating pattern of six colors: roygbv. Robot starts
 * at a red waypoint. The robot has a program which tells it which color of
 * waypoint to go to next. It only advances forward.
 *
 * Starting at a red waypoint, what distance would the program cause the robot
 * to travel?
 */
export function part1(input = INPUT) {
  const program = parseInput(input);

  let totalDistance = 0;
  let currentWpt: Waypoint = "r";

  for (const wpt of program) {
    totalDistance += distance(currentWpt, wpt);
    currentWpt = wpt;
  }

  return totalDistance;
}

/**
 * Rearrange the colors in the robot's program so that each color causes the
 * robot to move as far as possible. What is the new total distance traveled?
 */
export function part2(input = INPUT) {
  const program = parseInput(input);

  // Build a Map of how many of each waypoint remain
  const counts: Map<Waypoint, number> = new Map();
  for (const wpt of program) {
    counts.set(wpt, counts.getOrInsert(wpt, 0) + 1);
  }

  // Build a Map of the "priority" next waypoint for a given waypoint, like
  // if we're on 'r', we should prefer: [ 'r', 'v', 'b', 'g', 'y', 'o' ].
  const priorities: Map<Waypoint, Waypoint[]> = new Map(
    WAYPOINTS.map((w) => {
      return [w, WAYPOINTS.toSorted((a, b) => distance(w, b) - distance(w, a))];
    }),
  );

  let totalDistance = 0;
  let currentWpt: Waypoint = "r";

  for (let _i = 0; _i < program.length; _i++) {
    // Find the next waypoint based on the priority list of the waypoint that
    // we're currently on, subject to availability in `counts`.
    const wptPriorities: Waypoint[] = priorities.get(currentWpt)!;
    const nextWpt = wptPriorities.find((p) => counts.getOrInsert(p, 0) > 0)!;

    totalDistance += distance(currentWpt, nextWpt);
    counts.set(nextWpt, counts.get(nextWpt)! - 1);
    currentWpt = nextWpt;
  }

  return totalDistance;
}

export function distance(from: Waypoint, to: Waypoint) {
  const fromIdx = WAYPOINTS.indexOf(from);
  const toIdx = WAYPOINTS.indexOf(to);

  if (fromIdx === toIdx) {
    // Same waypoint color
    return WAYPOINTS.length;
  } else if (fromIdx < toIdx) {
    // No wrapping
    return toIdx - fromIdx;
  } else {
    // Wrapping
    return WAYPOINTS.length - fromIdx + toIdx;
  }
}

const WAYPOINTS = ["r", "o", "y", "g", "b", "v"] as const;
type Waypoint = (typeof WAYPOINTS)[number];
type Program = Waypoint[];

function isWaypoint(char: string): char is Waypoint {
  return (WAYPOINTS as readonly string[]).includes(char);
}

export function parseInput(input: string): Program {
  const program: Program = [];
  for (const char of input) {
    if (isWaypoint(char)) {
      program.push(char);
    }
  }
  return program;
}

if (import.meta.main) {
  console.log("Part 1: ", part1());
  console.log("Part 2: ", part2());
}
