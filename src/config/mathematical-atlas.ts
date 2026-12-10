import { getThinker } from './thinkers';
import { APP_PATHS, buildThinkerPath } from './site-navigation';
import type { AtlasId, AtlasNode, AtlasEdge, AtlasSource, AtlasRelation } from '../domain/atlas/model';

export const ATLAS_SOURCES: readonly AtlasSource[] = [
  { id: 'mactutor-apollonius', title: 'MacTutor — Apollonius of Perga', url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Apollonius/' },
  { id: 'mactutor-ahlfors', title: 'MacTutor — Lars Ahlfors', url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Ahlfors/' },
  { id: 'mactutor-aitken', title: 'MacTutor — Alec Aitken', url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Aitken/' },
  { id: 'openstax-conics', title: 'OpenStax — Conic Sections', url: 'https://math.libretexts.org/Bookshelves/Calculus/Calculus_%28OpenStax%29/11%253A_Parametric_Equations_and_Polar_Coordinates/11.05%253A_Conic_Sections' },
  { id: 'nasa-orbits', title: 'NASA — Orbits and Kepler’s Laws', url: 'https://science.nasa.gov/solar-system/orbits-and-keplers-laws/' },
  { id: 'nist-aitken', title: 'NIST DLMF §3.9 — Acceleration of Convergence', url: 'https://dlmf.nist.gov/3.9' },
  { id: 'tamu-conformal', title: 'Texas A&M — Complex Variables, Spring 2026', url: 'https://people.tamu.edu/~natasha_goncharuk/MATH407-2026/TMath407-2026.html' },
  ...['apollonius-of-perga', 'lars-ahlfors', 'alexander-craig-aitken'].map(slug => ({
    id: 'quiz-' + slug, title: 'mAIth — authored challenge set', url: 'https://github.com/Svyable/maith/blob/main/src/content/thinkers/' + slug + '.ts',
  })),
];
const people = ['apollonius-of-perga', 'johannes-kepler', 'lars-ahlfors', 'alexander-craig-aitken'];
const thinkers: AtlasNode[] = people.map(slug => {
  const thinker = getThinker(slug);
  if (!thinker) throw new Error('Unknown Atlas thinker: ' + slug);
  return { id: `thinker:${slug}`, kind: 'thinker', label: thinker.name, path: buildThinkerPath(slug) };
});
const challenges: AtlasNode[] = people.filter(slug => slug !== 'johannes-kepler').map(slug => ({
  id: `challenge:${slug}`, kind: 'challenge', label: getThinker(slug)!.name + ' challenge',
  path: APP_PATHS.thinkers + '?thinker=' + encodeURIComponent(slug),
}));
export const ATLAS_NODES: readonly AtlasNode[] = [
  ...thinkers, ...challenges,
  { id: 'object:conic-sections', kind: 'object', label: 'Conic sections', description: 'Plane sections of a cone: ellipses, parabolas and hyperbolas.' },
  { id: 'object:ellipse', kind: 'object', label: 'Ellipse', description: 'A closed curve with constant sum of distances to two foci.' },
  { id: 'object:parabola', kind: 'object', label: 'Parabola', description: 'Points equidistant from a focus and a directrix.' },
  { id: 'object:hyperbola', kind: 'object', label: 'Hyperbola', description: 'A conic whose absolute difference of distances to two foci is constant.' },
  { id: 'definition:focus-directrix', kind: 'definition', label: 'Focus–directrix definition', description: 'For a noncircular nondegenerate conic, the ratio of distance to a focus and distance to its associated directrix is the eccentricity.' },
  { id: 'formula:ellipse-eccentricity', kind: 'formula', label: 'Ellipse eccentricity', description: 'e = √(1 − b²/a²), with semimajor axis a ≥ b > 0.' },
  { id: 'formula:parabola-standard', kind: 'formula', label: 'Standard parabola equation', description: 'y² = 4px for a focus at (p, 0) and directrix x = −p, p ≠ 0.' },
  { id: 'publication:conics', kind: 'publication', label: 'Conics', description: 'Apollonius’s systematic treatise on conic geometry.' },
  { id: 'application:elliptical-orbits', kind: 'application', label: 'Elliptical planetary orbits', description: 'In the ideal two-body bound orbit, the attracting body lies at a focus.' },
  { id: 'object:conformal-mapping', kind: 'object', label: 'Conformal mapping', description: 'Local angle-preserving transformations; in the holomorphic setting a nonzero derivative gives local conformality.' },
  { id: 'theorem:nonzero-derivative-conformality', kind: 'theorem', label: 'Nonzero holomorphic derivative criterion', description: 'A holomorphic map with nonzero derivative at a point is locally conformal there.' },
  { id: 'object:convergence-acceleration', kind: 'object', label: 'Convergence acceleration', description: 'Transform a convergent sequence to obtain improved approximations under suitable assumptions.' },
  { id: 'algorithm:aitken-delta-squared', kind: 'algorithm', label: 'Aitken Δ² process', description: 'Extrapolate using three consecutive values when the second difference is nonzero.' },
  { id: 'formula:aitken-delta-squared', kind: 'formula', label: 'Aitken transformation', description: 'sₙ − (sₙ₊₁ − sₙ)² / (sₙ₊₂ − 2sₙ₊₁ + sₙ).' },
];
function edge(from: AtlasId, relation: AtlasRelation, to: AtlasId, rationale: string, ...sourceIds: string[]): AtlasEdge {
  return { id: [from, relation, to].join('|'), from, relation, to, rationale, sourceIds, review: 'reviewed', reviewedAt: '2026-12-10' };
}
export const ATLAS_EDGES: readonly AtlasEdge[] = [
  edge('object:conic-sections','contributed_to_by','thinker:apollonius-of-perga','Apollonius developed conic geometry in his treatise; this is not a claim of sole discovery.','mactutor-apollonius'),
  edge('object:conic-sections','documented_in','publication:conics','The treatise systematically studies conic curves.','mactutor-apollonius'),
  edge('object:conic-sections','defined_by','definition:focus-directrix','A focus and directrix with fixed eccentricity describe noncircular nondegenerate conics.','openstax-conics'),
  edge('object:conic-sections','has_special_case','object:ellipse','Ellipses are conic sections.','openstax-conics'),
  edge('object:conic-sections','has_special_case','object:parabola','Parabolas are conic sections.','openstax-conics'),
  edge('object:conic-sections','has_special_case','object:hyperbola','Hyperbolas are conic sections.','openstax-conics'),
  edge('object:ellipse','expressed_by','formula:ellipse-eccentricity','Eccentricity follows from c² = a² − b².','openstax-conics'),
  edge('object:ellipse','contributed_to_by','thinker:johannes-kepler','Kepler established the elliptical model of planetary orbits, not the original geometry of ellipses.','nasa-orbits'),
  edge('object:ellipse','applied_in','application:elliptical-orbits','Kepler’s first law uses an ellipse with the Sun at one focus.','nasa-orbits'),
  edge('object:parabola','expressed_by','formula:parabola-standard','Equating distance to focus and directrix yields the standard equation.','openstax-conics'),
  edge('object:conic-sections','assessed_by','challenge:apollonius-of-perga','The authored challenge includes conic history, eccentricity and a focus/directrix calculation.','quiz-apollonius-of-perga'),
  edge('object:conformal-mapping','contributed_to_by','thinker:lars-ahlfors','Ahlfors contributed to conformal and quasiconformal mapping theory.','mactutor-ahlfors'),
  edge('object:conformal-mapping','characterized_by','theorem:nonzero-derivative-conformality','At a point of holomorphy with nonzero derivative, local conformality follows.','tamu-conformal'),
  edge('object:conformal-mapping','assessed_by','challenge:lars-ahlfors','Questions test local conformality and derivative scale factors.','quiz-lars-ahlfors'),
  edge('object:convergence-acceleration','contributed_to_by','thinker:alexander-craig-aitken','Aitken introduced influential methods of convergence acceleration.','mactutor-aitken'),
  edge('object:convergence-acceleration','computed_by','algorithm:aitken-delta-squared','The delta-squared process is one sequence acceleration method.','nist-aitken'),
  edge('object:convergence-acceleration','expressed_by','formula:aitken-delta-squared','The transform is a formula for accelerating suitable sequences, not a universal guarantee.','nist-aitken'),
  edge('object:convergence-acceleration','assessed_by','challenge:alexander-craig-aitken','The authored quiz includes the purpose and numerical evaluation of the transformation.','quiz-alexander-craig-aitken'),
];
export const ATLAS_NODE_MAP = new Map(ATLAS_NODES.map(node => [node.id, node]));
export const ATLAS_SOURCE_MAP = new Map(ATLAS_SOURCES.map(source => [source.id, source]));
// Undirected discovery, directed claims: never reverse the meaning of an edge.
export function getAtlasNeighborhood(center: AtlasId, depth = 2): AtlasEdge[] {
  const visited = new Set<AtlasId>([center]);
  let frontier = new Set<AtlasId>([center]);
  const results = new Map<string, AtlasEdge>();
  for (let step = 0; step < depth && frontier.size; step++) {
    const next = new Set<AtlasId>();
    for (const edge of ATLAS_EDGES) {
      if (edge.review !== 'reviewed' || (!frontier.has(edge.from) && !frontier.has(edge.to))) continue;
      results.set(edge.id, edge);
      for (const id of [edge.from, edge.to]) if (!visited.has(id)) { visited.add(id); next.add(id); }
    }
    frontier = next;
  }
  return [...results.values()];
}
