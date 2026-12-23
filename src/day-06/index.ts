import { loadInput } from "../common/input.ts";
import { Grid, type Point } from "../common/grid.ts";
import { Range } from "../common/range.ts";

const INPUT = loadInput(6);

/**
 * What is the ID of the light which is exactly in the middle of the grid?
 */
export function part1(input = INPUT) {
  const nodes = parseInput(input);
  const grid = buildGrid(nodes);

  const mid = Math.trunc(Math.sqrt(nodes.size) / 2);
  return grid.getValue({ x: mid, y: mid })!.id;
}

/**
 * The lights:
 * - ID 1 is at 47,30
 * - ID 2 is at 29,59
 * - ID 3 is at 56,35
 * Rotate and flip and move to align the light grid. What are the coordinates of
 * the light with ID 2026?
 */
const ALIGNMENT: Map<string, Point> = new Map([
  ["1", { x: 47, y: 30 }],
  ["2", { x: 29, y: 59 }],
  ["3", { x: 56, y: 35 }],
]);

export function part2(
  input = INPUT,
  alignment = ALIGNMENT,
  returnLightId = "2026",
) {
  const nodes = parseInput(input);
  const originalGrid = buildGrid(nodes);

  for (const swapXY of [false, true]) {
    for (const signX of [1, -1]) {
      for (const signY of [1, -1]) {
        const transformedGrid = new Grid<Node>();
        const grid = new Grid<Node>();

        // Create the transformed grid (flip/rotate)
        const transformPoint = ({ x, y }: Point): Point => {
          const [a, b] = swapXY ? [y, x] : [x, y];
          return { x: a * signX, y: b * signY };
        };
        for (const { point, value: node } of originalGrid.grid.values()) {
          transformedGrid.set(transformPoint(point), node);
        }

        // Compute the X/Y translation offset using light 1 as the anchor
        const light1 = transformedGrid.grid
          .values()
          .find((e) => e.value.id === "1")!;
        const light1Alignment = alignment.get("1")!;
        const offsetX = light1Alignment.x - light1.point.x;
        const offsetY = light1Alignment.y - light1.point.y;

        // Create the translated grid (flip/rotate)
        const translatePoint = ({ x, y }: Point): Point => {
          return { x: x + offsetX, y: y + offsetY };
        };
        for (const { point, value: node } of transformedGrid.grid.values()) {
          grid.set(translatePoint(point), node);
        }

        // Check whether the alignment lights are correct
        const aligned = alignment
          .entries()
          .every(([lightId, point]) => grid.get(point)?.value.id === lightId);

        if (aligned) {
          const light2026 = grid.grid
            .values()
            .find((e) => e.value.id === returnLightId)!;

          return Grid.pointKey(light2026.point);
        }
      }
    }
  }

  throw new Error("Answer not found");
}

function buildGrid(nodes: Nodes): Grid<Node> {
  const sideLen = Math.sqrt(nodes.size);

  const grid = new Grid<Node>();
  const added = new Set();

  // Sorts a list of nodes by number of child nodes, ascending
  const s = (nodes: Node[]) =>
    nodes.toSorted((a, b) => a.nodes.length - b.nodes.length);

  // Fill the grid in by columns, starting with any corner
  let currentNode = s([...nodes.values()])[0];
  for (const x of new Range(0, sideLen - 1)) {
    // Past the first column, find the column's top node
    if (x >= 1) {
      currentNode = s(grid.getValue({ x: x - 1, y: 0 })!.nodes).find(
        (n) => !added.has(n.id),
      )!;
    }

    for (const y of new Range(0, sideLen - 1)) {
      grid.set({ x, y }, currentNode);
      added.add(currentNode.id);

      let nextNode: Node;
      const nodeDownLeft = grid.getValue({ x: x - 1, y: y + 1 });
      if (nodeDownLeft) {
        const currentNodeIds = new Set(currentNode.nodes.map((n) => n.id));
        const downLeftNodeIds = new Set(nodeDownLeft.nodes.map((n) => n.id));
        const nextNodeId = currentNodeIds
          .intersection(downLeftNodeIds)
          .difference(added)
          .values()
          .toArray()[0];
        nextNode = nodes.get(nextNodeId)!;
      } else {
        nextNode = s(currentNode.nodes).find((n) => !added.has(n.id))!;
      }

      currentNode = nextNode;
    }
  }

  return grid;
}

type Node = {
  id: string;
  nodes: Node[];
};

type Nodes = Map<string, Node>;

export function parseInput(input: string): Nodes {
  const nodes: Nodes = new Map();

  for (const line of input.split("\n")) {
    const nodeId = line.split("-")[0];
    const linkedNodeIds = line.split("-")[1].split(",");
    const node = nodes.getOrInsert(nodeId, { id: nodeId, nodes: [] });
    for (const linkedNodeId of linkedNodeIds) {
      const linkedNode = nodes.getOrInsert(linkedNodeId, {
        id: linkedNodeId,
        nodes: [],
      });
      node.nodes.push(linkedNode);
      linkedNode.nodes.push(node);
    }
  }

  return nodes;
}

if (import.meta.main) {
  console.log("Part 1: ", part1());
  console.log("Part 2: ", part2());
}
