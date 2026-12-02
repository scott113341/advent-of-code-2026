import test from "node:test";
import assert from "node:assert";

import { loadInput } from "../common/input.ts";
import { distance, parseInput, part1, part2 } from "./index.ts";

const TEST_1 = loadInput(2, 1);
const TEST_2 = loadInput(2, 2);
const TEST_3 = loadInput(2, 3);
const TEST_4 = loadInput(2, 4);

test("parseInput", () => {
  const parsed = parseInput(TEST_1);
  assert.strictEqual(parsed.length, 5);
  assert.deepEqual(parsed[0], "o");
});

test("part1", () => {
  assert.strictEqual(part1(TEST_1), 16);
  assert.strictEqual(part1(TEST_2), 11);
  assert.strictEqual(part1(TEST_3), 30);
  assert.strictEqual(part1(TEST_4), 35);
});

test("part2", () => {
  assert.strictEqual(part2("rybryb"), 32);
  assert.strictEqual(part2("vrvbvg"), 33);
  assert.strictEqual(part2("groovyyoyo"), 55);
  assert.strictEqual(part2("roygbvroygbvroygbv"), 103);
});

test("distance", () => {
  assert.strictEqual(distance("r", "o"), 1);
  assert.strictEqual(distance("r", "v"), 5);
  assert.strictEqual(distance("r", "r"), 6);
  assert.strictEqual(distance("v", "r"), 1);
  assert.strictEqual(distance("y", "o"), 5);
  assert.strictEqual(distance("o", "r"), 5);
});
