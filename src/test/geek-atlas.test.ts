import { describe, expect, it } from 'vitest';
import { getFormulaReferencePage } from '@/config/formula-pages';
import { EXTERNAL_LINKS } from '@/config/site-navigation';
import { GEEK_ATLAS_FORMULAS, geekAtlasUrl } from '@/config/geek-atlas';

describe('Geek to Me companion links', () => {
  it('maps existing canonical formulas to explicit atlas deep links', () => {
    for (const [slug,id] of Object.entries(GEEK_ATLAS_FORMULAS)) {
      expect(getFormulaReferencePage(slug),slug).toBeDefined();
      const url = new URL(geekAtlasUrl(slug)!);
      expect(url.origin+url.pathname).toBe(EXTERNAL_LINKS.alphabet.url);
      expect(url.hash).toBe('#/atlas/'+id+'?lens=anatomy');
    }
  });
  it('does not guess a matching formula', () => {
    expect(geekAtlasUrl('unmapped')).toBeUndefined();
  });
});
