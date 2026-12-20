export function* permutations<T>(
  items: Iterable<T>,
): Generator<T[], void, undefined> {
  const copy = Array.from(items);

  function* generate(n: number): Generator<T[], void, undefined> {
    if (n <= 1) {
      yield [...copy];
      return;
    }

    for (let i = 0; i < n; i++) {
      yield* generate(n - 1);
      const swapIdx = n % 2 === 0 ? i : 0;
      [copy[swapIdx], copy[n - 1]] = [copy[n - 1], copy[swapIdx]];
    }
  }

  yield* generate(copy.length);
}

export function* permutationsWithRepeats<T>(
  items: Iterable<T>,
  length: number,
): Generator<T[]> {
  const pool = Array.from(items);
  if (length < 0 || (pool.length === 0 && length > 0)) return;

  function* backtrack(current: T[]): Generator<T[]> {
    if (current.length === length) {
      yield [...current];
      return;
    }

    for (const item of pool) {
      current.push(item);
      yield* backtrack(current);
      current.pop();
    }
  }

  yield* backtrack([]);
}
