import test from "node:test";
import assert from "node:assert";

import { loadInput } from "../common/input.ts";
import { parseInput, part1, part2 } from "./index.ts";

const TEST_1 = loadInput(6, 1);

test("parseInput", () => {
  const parsed = parseInput(TEST_1);
  assert.strictEqual(parsed.size, 9);
  assert.deepEqual(
    new Set(parsed.get("4")?.nodes.map((n) => n.id)),
    new Set(["9", "1"]),
  );
});

test("part1", () => {
  assert.strictEqual(part1(TEST_1), "6");
});

test("part2", () => {
  assert.strictEqual(part2(TEST_1), 2);
});
