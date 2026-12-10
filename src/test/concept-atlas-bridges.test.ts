import {describe,expect,it} from 'vitest';
import {CONCEPT_MAP} from '@/config/concepts';
import {ATLAS_SOURCE_REVISION,ATLAS_SOURCE_BLOB,ATLAS_TARGETS,CONCEPT_ATLAS_BRIDGES,atlasBridgesForConcept} from '@/config/concept-atlas-bridges';
describe('concept-to-Atlas bridges',()=>{
  it('maps active concept IDs to pinned Atlas objects with qualified scope',()=>{
    expect(ATLAS_SOURCE_REVISION).toMatch(/^[a-f0-9]{40}$/);
    expect(ATLAS_SOURCE_BLOB).toMatch(/^[a-f0-9]{40}$/);
    expect(CONCEPT_ATLAS_BRIDGES).toHaveLength(8);
    expect(new Set(CONCEPT_ATLAS_BRIDGES.map(b=>b.conceptId+':'+b.objectId+':'+b.kind)).size).toBe(8);
    for(const bridge of CONCEPT_ATLAS_BRIDGES){
      expect(CONCEPT_MAP[bridge.conceptId]?.status).toBe('active');
      expect(ATLAS_TARGETS.some(t=>t.id===bridge.objectId&&t.scope.trim())).toBe(true);
      expect(bridge.scope.trim().length).toBeGreaterThan(0);
    }
  });
  it('uses exact public routes, not personal evidence, and does not infer links for unmapped concepts',()=>{
    for(const b of CONCEPT_ATLAS_BRIDGES){
      const row=atlasBridgesForConcept(b.conceptId).find(r=>r.objectId===b.objectId)!;
      const object=new URL(row.objectHref),graph=new URL(row.graphHref);
      expect(object.origin).toBe('https://svyable.github.io');
      expect(object.hash).toBe('#/atlas/'+b.objectId);
      expect(graph.hash.split('?')[0]).toBe('#/universe');
      const params=new URLSearchParams(graph.hash.split('?')[1]);
      expect([...params.keys()]).toEqual(['node']);
      expect(params.get('node')).toBe('object:'+b.objectId);
      expect(object.search+graph.search).toBe('');
    }
    expect(atlasBridgesForConcept('unknown')).toEqual([]);
  });
});