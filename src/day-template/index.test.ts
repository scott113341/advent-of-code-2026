import test from "node:test";
import assert from "node:assert";

import { loadInput } from "../common/input.ts";
import { parseInput, part1, part2 } from "./index.ts";

const TEST_1 = loadInput("template", 1);

test("parseInput", () => {
  const parsed = parseInput(TEST_1);
  assert.strictEqual(parsed.length, 0);
  assert.deepEqual(parsed[0], undefined);
});

test("part1", () => {
  assert.strictEqual(part1(TEST_1), 1);
});

test("part2", () => {
  assert.strictEqual(part2(TEST_1), 2);
});
