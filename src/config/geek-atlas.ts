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
} as const;
export function geekAtlasUrl(slug: string): string | undefined {
  const id = Object.entries(GEEK_ATLAS_FORMULAS).find(([key])=>key===slug)?.[1];
  return id ? EXTERNAL_LINKS.alphabet.url + '#/atlas/' + id + '?lens=anatomy' : undefined;
}
