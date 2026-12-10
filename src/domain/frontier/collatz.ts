// Exact ordinary Collatz arithmetic, independent of UI and backend.
export function collatzStep(n: bigint): bigint {
  if (n < 1n) throw new RangeError('Positive integer required');
  return n % 2n === 0n ? n / 2n : 3n * n + 1n;
}

export interface Orbit {
  values: bigint[];
  reachedOne: boolean;
  peak: bigint;
}
export function collatzOrbit(start: bigint, maxSteps = 2000): Orbit {
  if (start < 1n || !Number.isInteger(maxSteps) || maxSteps < 0 || maxSteps > 10000) throw new RangeError('Invalid orbit bounds');
  const values = [start];
  let n = start, peak = start;
  for (let i = 0; i < maxSteps && n !== 1n; i++) {
    n = collatzStep(n);
    values.push(n);
    if (n > peak) peak = n;
  }
  return { values, reachedOne: n === 1n, peak };
}
export function firstIntersection(a: Orbit, b: Orbit) {
  const indices = new Map<bigint, number>();
  b.values.forEach((n, i) => { if (!indices.has(n)) indices.set(n, i); });
  for (let i = 0; i < a.values.length; i++) {
    const j = indices.get(a.values[i]);
    if (j !== undefined) return { value: a.values[i], leftSteps: i, rightSteps: j };
  }
  return null;
}
export function comparisonPair(family: 'profile214' | 'normal' | 'adjacent', k: bigint): [bigint, bigint] {
  if (k < 0n) throw new RangeError('Nonnegative parameter required');
  if (family === 'profile214') return [10n + 144n*k, 89n + 1296n*k];
  if (family === 'normal') return [16n + 216n*k, 3841n + 55296n*k];
  return [4525n + 6561n*k, 4526n + 6561n*k];
}
