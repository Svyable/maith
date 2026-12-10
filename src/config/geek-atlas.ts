import { EXTERNAL_LINKS } from './site-navigation';
export const GEEK_ATLAS_FORMULAS = {
  'eulers-identity': 'euler-identity',
  'fourier-transform': 'fourier',
  'diffusion-equation-heat-equation': 'heat',
} as const;
export function geekAtlasUrl(slug: string): string | undefined {
  const id = Object.entries(GEEK_ATLAS_FORMULAS).find(([key])=>key===slug)?.[1];
  return id ? EXTERNAL_LINKS.alphabet.url + '#/atlas/' + id + '?lens=anatomy' : undefined;
}
