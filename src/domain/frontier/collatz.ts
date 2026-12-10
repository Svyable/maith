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

export type ComparisonFamily = Parameters<typeof comparisonPair>[0];
export const FRONTIER_STEP_CAP = 2000;

/** Exact bounded observation, never a claim of universal termination. */
export function observeComparison(family: ComparisonFamily, k: bigint, maxSteps = FRONTIER_STEP_CAP) {
  const [a,b] = comparisonPair(family,k);
  const left = collatzOrbit(a,maxSteps), right = collatzOrbit(b,maxSteps);
  const meeting = firstIntersection(left,right);
  return { family,k,maxSteps,a,b,left,right,meeting };
}

export function comparisonArtifact(observation: ReturnType<typeof observeComparison>) {
  const encode = (orbit: Orbit) => ({
    values: orbit.values.map(String),
    steps: orbit.values.length-1,
    reachedOne: orbit.reachedOne,
    peak: String(orbit.peak),
  });
  const {family,k,maxSteps,a,b,left,right,meeting} = observation;
  return {
    schemaVersion: 1,
    problem: 'collatz',
    map: 'ordinary-unaccelerated',
    evidence: 'exact-bounded-observation',
    family, parameter: String(k), maxSteps,
    condition: family === 'adjacent' ? 'Research reduction requires the smaller-parent comparison hypothesis; this computation does not establish it.' : null,
    left: { start:String(a), ...encode(left) },
    right: { start:String(b), ...encode(right) },
    meeting: meeting ? { ...meeting,value:String(meeting.value) } : null,
    limitation: 'A finite observation is not a proof of universal termination or uniform coalescence.',
  };
}

/** First index with value strictly below the start, or null within observed prefix. */
export function firstDescent(orbit: Orbit): number | null {
  const i=orbit.values.findIndex(n=>n<orbit.values[0]);
  return i<0?null:i;
}
