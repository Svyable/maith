import { describe, expect, it } from 'vitest';
import { getAllGlossaryTerms } from './index';
import { squareClockAndHarmonicTerms } from './square-clock-harmonics';

describe('square clock and fixed-string harmonics reference cards', () => {
  it('registers each unique ID in the public glossary and resolves local links', () => {
    const all = getAllGlossaryTerms();
    const ids = squareClockAndHarmonicTerms.map(term => term.id);
    expect(new Set(ids).size).toBe(5);
    for (const term of squareClockAndHarmonicTerms) {
      expect(all.find(candidate => candidate.id === term.id)).toEqual(term);
      expect(term.definition.length).toBeGreaterThan(70);
      for (const related of term.related ?? []) {
        expect(all.some(candidate => candidate.id === related)).toBe(true);
      }
    }
  });

  it('distinguishes square residues, square gaps and physical frequencies', () => {
    const byId = new Map(squareClockAndHarmonicTerms.map(term => [term.id, term]));
    expect(byId.get('perfect-square-sequence')?.definition).toContain('14^2=196');
    expect(byId.get('squares-mod-twelve')?.definition).toContain('12(n+3)');
    expect(byId.get('consecutive-square-gap')?.formula).toContain('2n+1');
    expect(byId.get('fixed-string-harmonic')?.formula).toContain('f_n=nf_1');
    expect(byId.get('standing-wave-string-node')?.definition).toContain('n-1');
    expect(
      [...new Set(Array.from({ length: 24 }, (_, i) => ((i + 1) ** 2) % 12))]
        .sort((a, b) => a - b),
    ).toEqual([0, 1, 4, 9]);
  });
});
