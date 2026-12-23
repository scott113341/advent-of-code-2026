import test from "node:test";
import assert from "node:assert";

import { loadInput } from "../common/input.ts";
import { parseInput, part1, part2 } from "./index.ts";

const TEST_1 = loadInput(7, 1);

test("parseInput", () => {
  const parsed = parseInput(TEST_1);
  assert.strictEqual(parsed.length, 8);

  assert.deepEqual(parsed[0], {
    kind: "absolute",
    id: "A",
    x: 10606,
    y: 13707,
  });

  assert.deepEqual(parsed[1], {
    kind: "relative",
    id: "B",
    fromId: "A",
    xRel: 17,
    yRel: -161,
  });

  assert.deepEqual(parsed[7], { kind: "between", id: "D", idA: "E", idB: "B" });
});

test("part1", () => {
  assert.strictEqual(part1(TEST_1), "10185,13797");
});

test("part2", () => {
  assert.strictEqual(part2(TEST_1), 2);
});
