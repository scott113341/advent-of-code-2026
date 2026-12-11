import test from "node:test";
import assert from "node:assert";

import { loadInput } from "../common/input.ts";
import { parseInput, part1, part2 } from "./index.ts";

const TEST_1 = loadInput(3, 1);
const TEST_2 = loadInput(3, 2);
const TEST_3 = loadInput(3, 3);
const TEST_4 = loadInput(3, 4);
const TEST_5 = loadInput(3, 5);
const TEST_6 = loadInput(3, 6);

test("parseInput", () => {
  const parsed = parseInput(TEST_1);
  console.log(parsed);
  assert.deepEqual(parsed.getValue({ x: 0, y: 0 }), { x: 0, y: 0 });
  assert.deepEqual(parsed.getValue({ x: 1, y: 0 }), undefined);
});

test("part1", () => {
  assert.strictEqual(part1(TEST_1), 1);
  assert.strictEqual(part1(TEST_2), 2);
  assert.strictEqual(part1(TEST_3), 5);
  assert.strictEqual(part1(TEST_4), 30);
});

test("part2", () => {
  assert.strictEqual(part2(TEST_1), 5);
  assert.strictEqual(part2(TEST_5), 1);
  assert.strictEqual(part2(TEST_6), 196);
});
