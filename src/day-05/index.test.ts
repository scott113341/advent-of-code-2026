import test from "node:test";
import assert from "node:assert";

import { loadInput } from "../common/input.ts";
import { Button, parseInput, part1, part2 } from "./index.ts";

const TEST_1 = loadInput(5, 1);

test("parseInput", () => {
  const parsed = parseInput(TEST_1);
  assert.strictEqual(parsed.length, 6);
  assert.deepEqual(parsed[0].kind, ["constant", 9]);
});

test("Button", () => {
  assert.equal(new Button("[9]").operate(0), 9);
  assert.equal(new Button("[9]").operate(1), 19);

  assert.equal(new Button("[/2]").operate(9), 4);

  assert.equal(new Button("[bksp]").operate(123), 12);
  assert.equal(new Button("[bksp]").operate(0), 0);
});

test("part1", () => {
  assert.strictEqual(part1(TEST_1), 4268);
});

test("part2", () => {
  assert.strictEqual(part2(TEST_1), 35332647);
});
