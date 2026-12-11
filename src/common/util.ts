export function* times(n: number) {
  for (let count = 1; count <= n; count++) {
    yield count;
  }
}
