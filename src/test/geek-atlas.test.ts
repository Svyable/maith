import { describe, expect, it } from 'vitest';
import { getFormulaReferencePage } from '@/config/formula-pages';
import { EXTERNAL_LINKS } from '@/config/site-navigation';
import { GEEK_ATLAS_FORMULAS, GEEK_READING_FORMULAS, geekAtlasUrl, geekReadingUrl } from '@/config/geek-atlas';

describe('Geek to Me companion links', () => {
  it('maps existing canonical formulas to explicit atlas deep links', () => {
    for (const [slug,id] of Object.entries(GEEK_ATLAS_FORMULAS)) {
      expect(getFormulaReferencePage(slug),slug).toBeDefined();
      const url = new URL(geekAtlasUrl(slug)!);
      expect(url.origin+url.pathname).toBe(EXTERNAL_LINKS.alphabet.url);
      expect(url.hash).toBe('#/atlas/'+id+'?lens=anatomy');
    }
  });
  it('links only explicitly curated reading lists and canonical formula slugs', () => {
    for (const slug of GEEK_READING_FORMULAS) {
      expect(getFormulaReferencePage(slug),slug).toBeDefined();
      const url = new URL(geekReadingUrl(slug)!);
      expect(url.origin+url.pathname).toBe(EXTERNAL_LINKS.alphabet.url);
      const [path, query] = url.hash.split('?');
      expect(path).toBe('#/library');
      expect(new URLSearchParams(query).get('object')).toBe(GEEK_ATLAS_FORMULAS[slug]);
    }
    expect(geekReadingUrl('unmapped')).toBeUndefined();
    expect(geekReadingUrl('boltzmann-entropy-formula')).toBeUndefined();
  });
  it('does not guess a matching formula', () => {
    expect(geekAtlasUrl('unmapped')).toBeUndefined();
  });
});
