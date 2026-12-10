import { EXTERNAL_LINKS } from './site-navigation';
export const GEEK_ATLAS_FORMULAS = {
  'eulers-identity': 'euler-identity',
  'fourier-transform': 'fourier',
  'diffusion-equation-heat-equation': 'heat',
  'normal-distribution-pdf': 'standard-normal-density',
  'newtons-law-of-universal-gravitation': 'gravitation',
  'mass-energy-equivalence': 'mass-energy',
  'schrodinger-equation': 'schrodinger',
  'einstein-field-equations': 'einstein-field',
  'boltzmann-entropy-formula': 'boltzmann',
  'euler-lagrange-equation': 'euler-lagrange',
  'pythagorean-theorem': 'pythagorean-theorem',
  'fundamental-theorem-of-calculus': 'fundamental-calculus',
  'cantors-diagonal-argument': 'cantor-diagonal',
} as const;
export function geekAtlasUrl(slug: string): string | undefined {
  const id = Object.entries(GEEK_ATLAS_FORMULAS).find(([key])=>key===slug)?.[1];
  return id ? EXTERNAL_LINKS.alphabet.url + '#/atlas/' + id + '?lens=anatomy' : undefined;
}

// Only objects with existing published reading edges are advertised as curated lists.
export const GEEK_READING_FORMULAS = [
  'eulers-identity', 'fourier-transform', 'diffusion-equation-heat-equation',
  'normal-distribution-pdf', 'newtons-law-of-universal-gravitation',
  'mass-energy-equivalence', 'einstein-field-equations', 'euler-lagrange-equation',
  'schrodinger-equation', 'pythagorean-theorem', 'fundamental-theorem-of-calculus', 'cantors-diagonal-argument',
] as const satisfies readonly (keyof typeof GEEK_ATLAS_FORMULAS)[];

export function geekReadingUrl(slug: string): string | undefined {
  const key = GEEK_READING_FORMULAS.find(value => value === slug);
  return key ? EXTERNAL_LINKS.alphabet.url + '#/library?' + new URLSearchParams({ object: GEEK_ATLAS_FORMULAS[key] }).toString() : undefined;
}
