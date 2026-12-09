/**
 * Read-only MacTutor index census and MasterMinds reconciliation.
 * Run: bun scripts/audit-mactutor-coverage.ts > /tmp/mactutor-coverage.json
 * No AI service, database writes, biography text or image copying.
 */
import { JSDOM } from 'jsdom';
import { THINKERS } from '../src/config/thinkers';
import { allThinkerQuestions } from '../src/content/thinkers/index';
import { pathToFileURL } from 'node:url';

const ORIGIN = 'https://mathshistory.st-andrews.ac.uk';
const INDEX = ORIGIN + '/Biographies/';
const MINIMUM = 3200;
export type Entry = { url: string; names: string[] };

export function biographyUrl(href: string, page: string): string | null {
  const url = new URL(href, page);
  const path = url.pathname.replace(/\/{2,}/g, '/');
  const match = /^\/Biographies\/([^/]+)\/?$/.exec(path);
  if (url.origin !== ORIGIN || !match || /^(letter-|category-|chronological$|birth|pictures|recent|index\.)/i.test(match[1])) return null;
  return ORIGIN + '/Biographies/' + match[1] + '/';
}

export function parseIndex(html: string, page: string): Map<string, Entry> {
  const dom = new JSDOM(html);
  const entries = new Map<string, Entry>();
  try {
    for (const anchor of dom.window.document.querySelectorAll('li a[href]')) {
      const url = biographyUrl(anchor.getAttribute('href')!, page);
      const name = anchor.textContent?.trim().replace(/\s+/g, ' ');
      if (!url || !name) continue;
      const entry = entries.get(url) ?? { url, names: [] };
      if (!entry.names.includes(name)) entry.names.push(name);
      entries.set(url, entry);
    }
  } finally { dom.window.close(); }
  return entries;
}

export function normalize(name: string): string {
  return name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
}

export function nameKeys(name: string): string[] {
  const parts = name.split(',').map(x => x.trim());
  return [normalize(name), ...(parts.length === 2 ? [normalize(parts[1] + ' ' + parts[0])] : [])];
}

// Explicit, reviewed source identities. Candidate name matches are NOT verified.
// Expand this map in each content PR; preserve existing mAIth slugs.
const verified: Record<string, string> = {
  Aaboe: 'asger-aaboe',
  Abel: 'niels-henrik-abel',
  "Agnesi": 'maria-gaetana-agnesi',
  "Archimedes": 'archimedes-of-syracuse',
  "Aristotle": 'aristotle',
  "Aryabhata_I": 'aryabhata',
  "Ampere": 'andre-marie-ampere',
  "Al-Khwarizmi": 'muhammad-al-khwarizmi',
  "Abhyankar": 'shreeram-abhyankar',
  "Ahlfors": 'lars-ahlfors',
  "Aitken": 'alexander-craig-aitken',
  "Alcuin": 'alcuin-of-york',
  "Apollonius": 'apollonius-of-perga',
};

async function readIndex(page: string): Promise<Map<string, Entry>> {
  const response = await fetch(page, {
    headers: { 'User-Agent': 'mAIth-MacTutor-coverage-audit/1.0 (https://github.com/Svyable/maith)' },
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error(page + ': HTTP ' + response.status);
  if (new URL(response.url).origin !== ORIGIN) throw new Error('Unexpected redirect: ' + response.url);
  return parseIndex(await response.text(), response.url);
}

async function main() {
  const chronological = await readIndex(INDEX + 'chronological/');
  const alphabet = new Map<string, Entry>();
  const letters: Record<string, number> = {};
  for (const letter of 'abcdefghijklmnopqrstuvwxyz') {
    await new Promise(resolve => setTimeout(resolve, 500));
    const entries = await readIndex(INDEX + 'letter-' + letter + '/');
    // Some letters may have zero entries, but each page must return successfully.
    letters[letter] = entries.size;
    for (const entry of entries.values()) {
      const previous = alphabet.get(entry.url);
      alphabet.set(entry.url, { url: entry.url, names: [...new Set([...(previous?.names ?? []), ...entry.names])] });
    }
  }
  if (chronological.size < MINIMUM || alphabet.size < MINIMUM) {
    throw new Error('Incomplete index: chronological=' + chronological.size + ', alphabetical=' + alphabet.size);
  }
  const urls = [...new Set([...alphabet.keys(), ...chronological.keys()])].sort();
  const nameIndex = new Map<string, Set<string>>();
  for (const thinker of THINKERS) {
    for (const key of [normalize(thinker.name), normalize(thinker.slug)]) {
      const slugs = nameIndex.get(key) ?? new Set<string>();
      slugs.add(thinker.slug);
      nameIndex.set(key, slugs);
    }
  }
  const questionCounts = new Map<string, { total: number; easy: number; hard: number; sota: number; sourced: number }>();
  for (const q of allThinkerQuestions) {
    const counts = questionCounts.get(q.topic) ?? { total: 0, easy: 0, hard: 0, sota: 0, sourced: 0 };
    counts.total++; counts[q.difficulty]++;
    if (q.sources?.some(source => source.url.startsWith(INDEX))) counts.sourced++;
    questionCounts.set(q.topic, counts);
  }
  const knownSlugs = new Set(THINKERS.map(t => t.slug));
  const mappedSlugs = Object.values(verified);
  if (new Set(mappedSlugs).size !== mappedSlugs.length || mappedSlugs.some(slug => !knownSlugs.has(slug))) {
    throw new Error('Invalid or duplicate verified identity mapping');
  }
  for (const id of Object.keys(verified)) {
    if (!urls.includes(INDEX + id + '/')) throw new Error('Verified identity missing from indexes: ' + id);
  }
  const rows = urls.map(url => {
    const id = url.slice(INDEX.length, -1);
    const names = [...new Set([...(chronological.get(url)?.names ?? []), ...(alphabet.get(url)?.names ?? [])])];
    const candidates = [...new Set(names.flatMap(name => nameKeys(name).flatMap(key => [...(nameIndex.get(key) ?? [])])))].sort();
    const slug = verified[id] ?? null;
    const counts = slug ? questionCounts.get(slug) ?? null : null;
    const status = slug ? (counts?.total ? 'mapped-playable' : 'mapped-no-quiz') : candidates.length ? 'identity-review' : 'unmatched';
    return { id, url, names, slug, candidates, counts, status };
  });
  const totals: Record<string, number> = {};
  for (const row of rows) totals[row.status] = (totals[row.status] ?? 0) + 1;
  console.log(JSON.stringify({
    schemaVersion: 1, scannedAt: new Date().toISOString(), source: INDEX,
    license: 'https://mathshistory.st-andrews.ac.uk/Miscellaneous/copyright/',
    archiveCount: urls.length, chronologicalCount: chronological.size, alphabeticalCount: alphabet.size,
    onlyChronological: urls.filter(url => !alphabet.has(url)), onlyAlphabetical: urls.filter(url => !chronological.has(url)),
    letters, registryCount: THINKERS.length, totals, rows,
  }, null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => { console.error(error); process.exitCode = 1; });
}
