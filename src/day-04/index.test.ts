import test from "node:test";
import assert from "node:assert";

import { loadInput } from "../common/input.ts";
import {
  minInstructionsSlow,
  minInstructionsFast,
  parseInput,
  part1,
  part2,
} from "./index.ts";

const TEST_1 = loadInput(4, 1);
const TEST_2 = loadInput(4, 2);

test("parseInput", () => {
  const parsed = parseInput(TEST_1);
  assert.strictEqual(parsed.length, 6);
  assert.deepEqual(parsed[0], {
    line: "rgbrgbrgbr",
    chars: "rgbrgbrgbr".split(""),
    colors: new Set(["r", "g", "b"]),
  });
});

test("minInstructionsSlow", () => {
  const barcodes = parseInput(TEST_1);
  assert.deepEqual(barcodes.map(minInstructionsSlow), [3, 2, 5, 4, 1, 1]);
});

test("minInstructionsFast", () => {
  const barcodes = parseInput(TEST_1);
  assert.deepEqual(barcodes.map(minInstructionsFast), [3, 2, 5, 4, 1, 1]);
});

test("part1", () => {
  assert.strictEqual(part1(TEST_1), 16);
});

test("part2", () => {
  assert.strictEqual(part2(TEST_2), 16);
});
