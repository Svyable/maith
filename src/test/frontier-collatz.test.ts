import { describe, it, expect } from 'vitest';
import { collatzStep, collatzOrbit, comparisonPair, firstIntersection } from '@/domain/frontier/collatz';
import { COLLATZ_DOSSIER, PRINCIPIA_COMMIT } from '@/config/frontier';
describe('Frontier Collatz', () => {
  it('computes exact ordinary Collatz paths and known stopping statistics', () => {
    expect(collatzStep(7n)).toBe(22n);
    expect(collatzStep(22n)).toBe(11n);
    expect(collatzOrbit(27n).values.length-1).toBe(111);
    expect(collatzOrbit(27n).peak).toBe(9232n);
    expect(collatzOrbit(27n, 1).reachedOne).toBe(false);
    expect(collatzOrbit(1n).values).toEqual([1n]);
    expect(()=>collatzOrbit(0n)).toThrow();
    expect(collatzStep(9007199254740993n)).toBe(27021597764222980n);
  });
  it('matches the exact inspected affine families', () => {
    expect(comparisonPair('profile214',0n)).toEqual([10n,89n]);
    expect(comparisonPair('profile214',1n)).toEqual([154n,1385n]);
    expect(comparisonPair('normal',1n)).toEqual([232n,59137n]);
    expect(comparisonPair('adjacent',1n)).toEqual([11086n,11087n]);
    expect(()=>comparisonPair('adjacent',-1n)).toThrow();
  });
  it('finds a shared point or reports no bounded intersection', () => {
    expect(firstIntersection(collatzOrbit(10n),collatzOrbit(5n))).toEqual({value:5n,leftSteps:1,rightSteps:0});
    expect(firstIntersection(collatzOrbit(2n,0),collatzOrbit(3n,0))).toBeNull();
  });
  it('keeps source-inspected declarations pinned and does not declare Collatz solved', () => {
    expect(COLLATZ_DOSSIER.status).toBe('open');
    const claims = COLLATZ_DOSSIER.claims;
    expect(new Set(claims.map(c=>c.id)).size).toBe(claims.length);
    expect(claims.filter(c=>c.status==='source-inspected').every(c=>c.source.includes(PRINCIPIA_COMMIT)&&c.limit.toLowerCase().includes('independent'))).toBe(true);
  });
});
