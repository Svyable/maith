import { describe, it, expect } from 'vitest';
import { biographyUrl, parseIndex, nameKeys } from '../../scripts/audit-mactutor-coverage';
import { getThinkerQuestions, allThinkerQuestions } from '@/content/thinkers';
import { THINKERS } from '@/config/thinkers';

const page = 'https://mathshistory.st-andrews.ac.uk/Biographies/letter-a/';
describe('MacTutor coverage audit', () => {
  it('deduplicates alternate names by biography URL and excludes navigation', () => {
    const index = parseIndex('<ul><li><a href="../Aaboe/">Aaboe, Asger</a></li><li><a href="/Biographies/Aaboe/">Asger Aaboe</a></li><li><a href="../letter-b/">B</a></li><li><a href="../chronological/">Chronological</a></li></ul>', page);
    expect([...index.values()]).toEqual([{url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Aaboe/', names: ['Aaboe, Asger', 'Asger Aaboe']}]);
    expect(biographyUrl('https://example.org/Biographies/Aaboe/', page)).toBeNull();
    expect(nameKeys('Gauß, Carl')).toContain('carlgauß');
    expect(nameKeys('Noether, Émmy')).toContain('emmynoether');
  });
  it('registers every new A-batch profile with three unique sourced questions', () => {
    const ids = new Map<number, number>();
    for (const q of allThinkerQuestions) ids.set(q.id, (ids.get(q.id) ?? 0) + 1);
    for (const [slug, source] of [["shreeram-abhyankar","Abhyankar"],["lars-ahlfors","Ahlfors"],["alexander-craig-aitken","Aitken"],["alcuin-of-york","Alcuin"],["apollonius-of-perga","Apollonius"]]) {
      expect(THINKERS.filter(t => t.slug === slug)).toHaveLength(1);
      const questions = getThinkerQuestions(slug);
      expect(questions).toHaveLength(3);
      expect(questions.every(q => ids.get(q.id) === 1 && q.sources?.some(s => s.url.endsWith('/' + source + '/')))).toBe(true);
    }
  });
  it('registers the pilot and three sourced playable questions', () => {
    expect(THINKERS.filter(t => t.slug === 'asger-aaboe')).toHaveLength(1);
    const questions = getThinkerQuestions('asger-aaboe');
    expect(questions).toHaveLength(3);
    expect(new Set(questions.map(q => q.id)).size).toBe(3);
    expect(questions.every(q => q.sources?.some(s => s.url.endsWith('/Aaboe/')))).toBe(true);
  });
});
