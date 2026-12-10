// Atlas assertions are distinct from heuristic reference recommendations.
// Stable identifiers refer to canonical registries wherever they already exist.
export type AtlasKind = 'object' | 'thinker' | 'definition' | 'theorem' | 'formula' | 'application' | 'publication' | 'algorithm' | 'experiment' | 'open-problem' | 'proof' | 'formalization' | 'challenge';
export type AtlasId = `${AtlasKind}:${string}`;
export interface AtlasNode {
  id: AtlasId;
  kind: AtlasKind;
  label: string;
  description?: string;
  path?: string;
}
export const RELATION_SIGNATURES = {
  contributed_to_by: ['object', 'thinker'],
  defined_by: ['object', 'definition'],
  has_special_case: ['object', 'object'],
  characterized_by: ['object', 'theorem'],
  expressed_by: ['object', 'formula'],
  applied_in: ['object', 'application'],
  documented_in: ['object', 'publication'],
  computed_by: ['object', 'algorithm'],
  explored_by: ['object', 'experiment'],
  assessed_by: ['object', 'challenge'],
  connected_to_open_problem: ['object', 'open-problem'],
  proved_by: ['theorem', 'proof'],
  formalized_in: ['theorem', 'formalization'],
} as const satisfies Record<string, readonly [AtlasKind, AtlasKind]>;
export type AtlasRelation = keyof typeof RELATION_SIGNATURES;
export interface AtlasSource { id: string; title: string; url: string; }
export interface AtlasEdge {
  id: string;
  from: AtlasId;
  relation: AtlasRelation;
  to: AtlasId;
  rationale: string;
  sourceIds: readonly string[];
  review: 'reviewed' | 'candidate';
  reviewedAt?: string;
}
export function validateAtlas(nodes: readonly AtlasNode[], edges: readonly AtlasEdge[], sources: readonly AtlasSource[]): string[] {
  const errors: string[] = [];
  const nodeMap = new Map(nodes.map(n => [n.id, n]));
  const sourceMap = new Map(sources.map(s => [s.id, s]));
  if (nodeMap.size !== nodes.length) errors.push('duplicate node ID');
  if (sourceMap.size !== sources.length) errors.push('duplicate source ID');
  for (const n of nodes) {
    if (!n.id.startsWith(n.kind + ':') || !n.id.slice(n.kind.length + 1).trim() || !n.label.trim()) errors.push('invalid node: ' + n.id);
    if (n.path && (!n.path.startsWith('/') || n.path.startsWith('//'))) errors.push('invalid internal path: ' + n.id);
  }
  for (const s of sources) {
    try { if (new URL(s.url).protocol !== 'https:' || !s.title.trim()) errors.push('invalid source: ' + s.id); }
    catch { errors.push('invalid source: ' + s.id); }
  }
  const ids = new Set<string>(), triples = new Set<string>();
  for (const e of edges) {
    const triple = [e.from, e.relation, e.to].join('|');
    if (ids.has(e.id) || triples.has(triple)) errors.push('duplicate edge: ' + e.id);
    ids.add(e.id); triples.add(triple);
    const from = nodeMap.get(e.from), to = nodeMap.get(e.to);
    const signature = RELATION_SIGNATURES[e.relation];
    if (!from || !to || !signature || from.kind !== signature[0] || to.kind !== signature[1] || e.from === e.to) errors.push('invalid endpoints: ' + e.id);
    if (!e.rationale.trim() || !e.sourceIds.length || e.sourceIds.some(id => !sourceMap.has(id))) errors.push('missing evidence: ' + e.id);
    if (e.review === 'reviewed' && !/^\d{4}-\d{2}-\d{2}$/.test(e.reviewedAt ?? '')) errors.push('missing review date: ' + e.id);
  }
  return errors;
}
