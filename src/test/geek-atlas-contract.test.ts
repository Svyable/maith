import {describe,expect,it} from 'vitest';
import {GEEK_ATLAS_FORMULAS,GEEK_READING_FORMULAS,geekReadingUrl} from '@/config/geek-atlas';
import {CONCEPT_ATLAS_BRIDGES,ATLAS_TARGETS} from '@/config/concept-atlas-bridges';
import {relatedExperiments} from '@/config/atlas-exploration';
import contract from './fixtures/geek-atlas-contract.json';
describe('cross-repository Atlas endpoint contract',()=>{
  const ids=new Set(contract.objects.map(o=>o.id));
  const readingIds=new Set(contract.readingObjectIds);
  it('resolves every explicit formula and concept target against a pinned public registry',()=>{
    for(const sha of [contract.sourceRevision,contract.registryBlob,contract.readingBlob])expect(sha).toMatch(/^[a-f0-9]{40}$/);
    expect(ids.size).toBe(contract.objects.length);
    for(const [slug,id] of Object.entries(GEEK_ATLAS_FORMULAS))expect(ids.has(id),slug).toBe(true);
    for(const bridge of CONCEPT_ATLAS_BRIDGES)expect(ids.has(bridge.objectId),bridge.conceptId).toBe(true);
    for(const target of ATLAS_TARGETS)expect(contract.objects.find(o=>o.id===target.id)?.scope).toBe(target.scope);
  });
  it('advertises only reading lists that have a recorded source relation',()=>{
    for(const slug of GEEK_READING_FORMULAS){
      expect(readingIds.has(GEEK_ATLAS_FORMULAS[slug]),slug).toBe(true);
      expect(geekReadingUrl(slug)).toBeDefined();
    }
    const topics=['complex-analysis','differential-equations','probability-stats','calculus','number-theory','stochastic-calculus'];
    const rows=relatedExperiments(Object.fromEntries(topics.map(t=>[t,{correct:0,total:1}])));
    expect(rows).toHaveLength(topics.length);
    for(const row of rows){expect(ids.has(row.objectId),row.topic).toBe(true);expect(readingIds.has(row.objectId),row.topic).toBe(true);}
  });
});
