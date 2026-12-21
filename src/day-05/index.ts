import { loadInput } from "../common/input.ts";
import { permutationsWithRepeats } from "../common/combinatorics.ts";

const INPUT = loadInput(5);

/**
 * Microwave buttons are pressed. Screen initially shows 0. What is the sum of
 * every number reachable in at most three button presses?
 */
export function part1(input = INPUT) {
  const buttons = parseInput(input);
  const results = new Set<number>();

  for (const btns of permutationsWithRepeats(buttons, 3)) {
    let value = 0;
    for (const btn of btns) {
      value = btn.operate(value);
    }
    results.add(value);
  }

  return Array.from(results).reduce((t, c) => t + c, 0);
}

/**
 * What is the sum of every number reachable in ANY number of button presses? If
 * a button press would cause the number to exceed 4 digits, it does nothing.
 */
export function part2(input = INPUT) {
  const buttons = parseInput(input);

  const seenNumbers = new Set([0]);
  let numbersToExplore = [0];

  while (numbersToExplore.length) {
    const numbersToExploreNext = [];

    for (const value of numbersToExplore) {
      for (const btn of buttons) {
        const result = btn.operate(value);
        if (result <= 9999 && !seenNumbers.has(result)) {
          seenNumbers.add(result);
          numbersToExploreNext.push(result);
        }
      }
    }

    numbersToExplore = numbersToExploreNext;
  }

  return Array.from(seenNumbers).reduce((t, c) => t + c, 0);
}

type ButtonKind =
  | ["constant", number]
  | ["multiply", number]
  | ["divide", number]
  | ["replace", number, number]
  | ["oct"]
  | ["backspace"];

export class Button {
  readonly kind: ButtonKind;

  constructor(str: string) {
    const regexes = {
      constant: /\[(\d+)]/.exec(str),
      multiply: /\[\*(\d+)]/.exec(str),
      divide: /\[\/(\d+)]/.exec(str),
      replace: /\[(\d+)->(\d+)]/.exec(str),
      oct: /\[oct]/.exec(str),
      backspace: /\[bksp]/.exec(str),
    };

    if (regexes.constant) {
      this.kind = ["constant", parseInt(regexes.constant[1], 10)];
    } else if (regexes.multiply) {
      this.kind = ["multiply", parseInt(regexes.multiply[1], 10)];
    } else if (regexes.divide) {
      this.kind = ["divide", parseInt(regexes.divide[1], 10)];
    } else if (regexes.replace) {
      this.kind = [
        "replace",
        parseInt(regexes.replace[1], 10),
        parseInt(regexes.replace[2], 10),
      ];
    } else if (regexes.oct) {
      this.kind = ["oct"];
    } else if (regexes.backspace) {
      this.kind = ["backspace"];
    } else {
      throw new Error(`Unknown button: "${str}"`);
    }
  }

  operate(input: number): number {
    const inputStr = input.toString();

    switch (this.kind[0]) {
      case "constant":
        return input === 0 ? this.kind[1] : p(inputStr + this.kind[1]);
      case "multiply":
        return input * this.kind[1];
      case "divide":
        return Math.trunc(input / this.kind[1]);
      case "replace":
        return p(
          inputStr.replaceAll(this.kind[1].toString(), this.kind[2].toString()),
        );
      case "oct":
        return p(input.toString(8));
      case "backspace":
        return p(inputStr.substring(0, inputStr.length - 1) || "0");
    }
  }
}

function p(num: string): number {
  return parseInt(num, 10);
}

export function parseInput(input: string): Array<Button> {
  const btnStrs = input.split(" ");
  return btnStrs.map((b) => new Button(b));
}

if (import.meta.main) {
  console.log("Part 1: ", part1());
  console.log("Part 2: ", part2());
}
