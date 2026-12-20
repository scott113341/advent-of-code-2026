import { loadInput } from "../common/input.ts";
import { Range } from "../common/range.ts";
import { permutationsWithRepeats } from "../common/combinatorics.ts";

const INPUT = loadInput(4);

/**
 * Figure out the fewest number of instructions required to reprint each barcode
 * in the list. What is the total number of required instructions?
 */
export function part1(input = INPUT) {
  const barcodes = parseInput(input);
  return barcodes.map(minInstructionsSlow).reduce((t, c) => t + c);
}

export function minInstructionsSlow(barcode: Barcode): number {
  const { line, colors } = barcode;
  const lineRegex = new RegExp(line.replaceAll("?", "."));

  if (colors.size <= 1) {
    return 1;
  }

  for (const length of new Range(colors.size, line.length)) {
    for (const chunk of permutationsWithRepeats([...colors], length)) {
      let testBarcode = "";
      for (const idx of new Range(0, line.length - 1)) {
        testBarcode += chunk[idx % chunk.length];
      }

      if (lineRegex.exec(testBarcode)) {
        return chunk.length;
      }
    }
  }

  return 0;
}

/**
 * It's actually one giant barcode. What is the fewest instructions now?
 */
export function part2(input = INPUT) {
  const barcode = parseInput(input.split("\n").join(""))[0];
  return minInstructionsFast(barcode);
}

export function minInstructionsFast(barcode: Barcode): number {
  const { line, colors } = barcode;

  if (colors.size <= 1) {
    return 1;
  }

  for (const length of new Range(colors.size, line.length)) {
    const chunks = [];
    for (let idx = 0; idx <= line.length; idx += length) {
      let chunk = line.substring(idx, idx + length);
      chunk += "?".repeat(length - chunk.length);
      chunks.push(chunk);
    }

    if (areChunksPlausible(chunks)) {
      return length;
    }
  }

  return 0;
}

/**
 * Essentially "lines up" each chunk vertically, and enures there are exactly
 * 0 or 1 known colors per "column", to quickly verify plausibility.
 */
function areChunksPlausible(chunks: string[]): boolean {
  for (const idx of new Range(0, chunks[0].length - 1)) {
    let knownColor = "?";

    for (const chunk of chunks) {
      const color = chunk[idx];
      if (color === "?") {
        // Continue since "?" can be anything
      } else if (knownColor === "?") {
        // Set to a known color
        knownColor = color;
      } else if (color !== knownColor) {
        // Fail if there's a different known color already
        return false;
      }
    }
  }

  return true;
}

type Barcode = {
  line: string;
  chars: string[];
  colors: Set<string>;
};

/**
 * Each line represents a barcode. Barcodes are six colors: roygbv. Unknown
 * colors are a ?.
 */
export function parseInput(input: string): Array<Barcode> {
  return input.split("\n").map((line) => {
    const chars = line.split("");
    const colors = chars.filter((c) => c !== "?");

    return {
      line,
      chars,
      colors: new Set(colors),
    };
  });
}

if (import.meta.main) {
  console.log("Part 1: ", part1());
  console.log("Part 2: ", part2());
}
