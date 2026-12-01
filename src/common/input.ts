import fs from "node:fs";
import path from "node:path";

const INPUT_DIR = path.join(import.meta.dirname, "../../input");

export function loadInput(day: number | "template", testNumber?: number) {
  const dayString = day === "template" ? day : day.toString().padStart(2, "0");
  const fileName =
    testNumber === undefined ? "input.txt" : `test-${testNumber}.txt`;

  const inputPath = path.join(INPUT_DIR, `day-${dayString}`, fileName);
  return fs.readFileSync(inputPath, "utf8").trim();
}
