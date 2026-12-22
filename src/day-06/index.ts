import { loadInput } from "../common/input.ts";
import { Grid } from "../common/grid.ts";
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
export function part2(input = INPUT) {
  return 2;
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
