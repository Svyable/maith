import type { DescentRow } from '@/config/frontier-descent';
export const DESCENT_FACTOR = 196609n;
export function shortcutStep(n: bigint): bigint {
  if (n < 1n) throw new RangeError('Positive integer required');
  return n % 2n === 0n ? n / 2n : (3n * n + 1n) / 2n;
}
export function replayDescent(row: DescentRow) {
  const [j,b,l,u,h,v] = row;
  if (!row.every(Number.isSafeInteger) || j < 0 || b < 1 || u < 1 || v < 1 || l < 0 || h < 0 || l > 10000 || h > 10000) throw new RangeError('Invalid certificate fields');
  const parent = BigInt(b);
  const trace = (start: bigint, count: number) => {
    const values = [start];
    for (let i=0;i<count;i++) values.push(shortcutStep(values[values.length-1]));
    return values;
  };
  const left = trace(parent,l), right = trace(9n*parent-1n,h);
  const bound = parent / DESCENT_FACTOR;
  const valid = parent === 3178n+4608n*BigInt(j) &&
    left[l]===BigInt(u) && right[h]===BigInt(v) &&
    BigInt(u)<=bound && BigInt(v)<=bound;
  return {valid,parent,bound,left,right,leftEnd:left[l],rightEnd:right[h]};
}
export const DESCENT_QUESTIONS = [
  { prompt:'For B = 2,952,298, what is the largest paid endpoint allowed by 196609·x ≤ B?',
    options:['14','15','16','19'], correct:1, explanation:'The paid interval ends at floor(B / 196609) = 15. Both observed endpoints, 10 and 11, fit.' },
  { prompt:'Why can different endpoints u and v suffice for P(B) ↔ P(9B−1)?',
    options:['They must be equal','The shortcut map is injective','Both labels agree with P(1) by the paid-interval hypothesis','All positive integers are already known to terminate'], correct:2, explanation:'Orbit invariance transports the labels, and the explicitly assumed paid interval makes both equivalent to P(1). No direct meeting is needed.' },
  { prompt:'What do the 222 checked certificates establish?',
    options:['The arithmetic witnesses for the listed parents, plus conditional comparisons by the generic theorem','Every sparse residual parent is covered','A uniform bound of 213 steps for all parents','The entire Collatz conjecture'], correct:0, explanation:'Each listed witness is exact. Sparse membership, exhaustive coverage and a universal descent theorem are separate obligations.' },
  { prompt:'Which step does this research use for an odd n?',
    options:['3n+1','n/2','(n+1)/2','(3n+1)/2'], correct:3, explanation:'The Lean engine uses the shortcut map; an odd step includes the immediate halving. Ordinary orbit-lab clocks therefore differ.' },
] as const;
