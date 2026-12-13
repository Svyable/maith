import { describe,it,expect } from 'vitest';
import { COLLATZ_PROOF_NODES as nodes,COLLATZ_PROOF_EDGES as edges,validateResearchGraph } from '@/config/frontier-proof-map';
import { PRINCIPIA_COMMIT } from '@/config/frontier';
describe('Collatz proof map',()=>{
  it('has unique sourced nodes, resolved endpoints and no cycles',()=>{
    expect(validateResearchGraph(nodes,edges)).toEqual([]);
    expect(nodes).toHaveLength(10);
    expect(edges).toHaveLength(10);
  });
  it('keeps the two equivalence routes separate and open',()=>{
    expect(edges.filter(e=>e.from==='goal'&&e.relation==='equivalent-target').map(e=>e.to)).toEqual(['profile214','residual11']);
    expect(nodes.find(n=>n.id==='goal')?.status).toBe('open');
    expect(nodes.find(n=>n.id==='step-on')?.statement).toContain('TriplingAgreementBelowWith');
    expect(nodes.find(n=>n.id==='step-on')?.source).toContain(PRINCIPIA_COMMIT);
  });
  it('keeps adjacent and certified partial result hypotheses explicit',()=>{
    expect(edges.some(e=>e.from==='normal'&&e.to==='smaller-parent'&&e.relation==='requires-premise')).toBe(true);
    expect(edges.some(e=>e.from==='m6-descent'&&e.to==='paid-interval'&&e.relation==='requires-premise')).toBe(true);
    expect(nodes.filter(n=>n.status==='kernel-certified-conditional').map(n=>n.id)).toEqual(['m6-descent']);
    expect(edges.filter(e=>e.to==='m6-descent').every(e=>e.relation==='partial-support')).toBe(true);
  });
  it('rejects dangling and circular graph edits',()=>{
    expect(validateResearchGraph(nodes,[...edges,{from:'goal',to:'unknown',relation:'research-approach',explanation:'bad'}]).length).toBeGreaterThan(0);
    expect(validateResearchGraph(nodes,[...edges,{from:'paid-interval',to:'goal',relation:'research-approach',explanation:'cycle'}]).some(e=>e.includes('Cycle'))).toBe(true);
  });
});
