import { describe, expect, it } from 'vitest';
import { validateAtlas, type AtlasEdge } from '@/domain/atlas/model';
import { ATLAS_NODES, ATLAS_EDGES, ATLAS_SOURCES, getAtlasNeighborhood } from '@/config/mathematical-atlas';
import { THINKERS } from '@/config/thinkers';
import { getThinkerQuestions } from '@/content/thinkers';

describe('Mathematical Atlas', () => {
  it('has valid typed, unique, sourced assertions', () => {
    expect(validateAtlas(ATLAS_NODES, ATLAS_EDGES, ATLAS_SOURCES)).toEqual([]);
    expect(ATLAS_EDGES).toHaveLength(18);
    expect(ATLAS_EDGES.every(e => e.review === 'reviewed')).toBe(true);
  });
  it('rejects reversed typed edges and unknown evidence', () => {
    const first = ATLAS_EDGES[0];
    const invalid: AtlasEdge = {...first, id: 'invalid', from: first.to, to: first.from, sourceIds: ['unknown']};
    expect(validateAtlas(ATLAS_NODES, [invalid], ATLAS_SOURCES)).toEqual(['invalid endpoints: invalid', 'missing evidence: invalid']);
  });
  it('uses canonical thinker identities and playable challenge sets', () => {
    for (const node of ATLAS_NODES.filter(n => n.kind === 'thinker' || n.kind === 'challenge')) {
      const slug = node.id.split(':')[1];
      expect(THINKERS.some(t => t.slug === slug)).toBe(true);
      if (node.kind === 'challenge') expect(getThinkerQuestions(slug).length).toBeGreaterThanOrEqual(3);
    }
  });
  it('traverses from Apollonius through conics to ellipses and Kepler without reversing claims', () => {
    const edges = getAtlasNeighborhood('thinker:apollonius-of-perga', 3);
    expect(edges.some(e => e.from === 'object:ellipse' && e.to === 'thinker:johannes-kepler')).toBe(true);
    expect(getAtlasNeighborhood('thinker:unknown')).toEqual([]);
    expect(new Set(edges.map(e => e.id)).size).toBe(edges.length);
  });
});
