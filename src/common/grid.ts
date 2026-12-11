export type Point = { x: number; y: number };
export type Entry<V> = { point: Point; value: V };

export class Grid<Value> {
  readonly grid: Map<string, Entry<Value>>;

  constructor() {
    this.grid = new Map();
  }

  set(point: Point, value: Value): void {
    this.grid.set(Grid.pointKey(point), { point: point, value: value });
  }

  get(point: Point): Entry<Value> | undefined {
    return this.grid.get(Grid.pointKey(point));
  }

  getValue(point: Point): Value | undefined {
    return this.grid.get(Grid.pointKey(point))?.value;
  }

  maxX(): number {
    return Math.max(
      ...this.grid
        .entries()
        .toArray()
        .map(([_, e]) => e.point.x),
    );
  }

  maxY(): number {
    return Math.max(
      ...this.grid
        .entries()
        .toArray()
        .map(([_, e]) => e.point.y),
    );
  }

  static pointKey(point: Point) {
    return `${point.x},${point.y}`;
  }
}
