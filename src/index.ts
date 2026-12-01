import fs from "node:fs";

type Day = Record<"part1" | "part2", () => { toString(): string }>;

const dayDirs = fs
  .readdirSync(import.meta.dirname)
  .filter((dir) => /^day-\d+$/.test(dir))
  .sort();

for (const dir of dayDirs) {
  const dayNumber = Number(dir.slice("day-".length));
  const day: Day = await import(`./${dir}/index.ts`);
  console.log(`Day ${dayNumber} Part 1: ${day.part1()}`);
  console.log(`Day ${dayNumber} Part 2: ${day.part2()}`);
}
