import { describe, it, expect } from 'vitest';
import { collatzStep, collatzOrbit, comparisonPair, firstIntersection, observeComparison, comparisonArtifact, firstDescent, verifyObservation } from '@/domain/frontier/collatz';
import { COLLATZ_DOSSIER, PRINCIPIA_COMMIT } from '@/config/frontier';
describe('Frontier Collatz', () => {
  it('computes exact ordinary Collatz paths and known stopping statistics', () => {
    expect(collatzStep(7n)).toBe(22n);
    expect(collatzStep(22n)).toBe(11n);
    expect(collatzOrbit(27n).values.length-1).toBe(111);
    expect(collatzOrbit(27n).peak).toBe(9232n);
    expect(collatzOrbit(27n, 1).reachedOne).toBe(false);
    expect(collatzOrbit(1n).values).toEqual([1n]);
    expect(()=>collatzOrbit(0n)).toThrow();
    expect(collatzStep(9007199254740993n)).toBe(27021597764222980n);
  });
  it('matches the exact inspected affine families', () => {
    expect(comparisonPair('profile214',0n)).toEqual([10n,89n]);
    expect(comparisonPair('profile214',1n)).toEqual([154n,1385n]);
    expect(comparisonPair('normal',1n)).toEqual([232n,59137n]);
    expect(comparisonPair('adjacent',1n)).toEqual([11086n,11087n]);
    expect(()=>comparisonPair('adjacent',-1n)).toThrow();
  });
  it('finds a shared point or reports no bounded intersection', () => {
    expect(firstIntersection(collatzOrbit(10n),collatzOrbit(5n))).toEqual({value:5n,leftSteps:1,rightSteps:0});
    expect(firstIntersection(collatzOrbit(2n,0),collatzOrbit(3n,0))).toBeNull();
  });
  it('keeps source-inspected declarations pinned and does not declare Collatz solved', () => {
    expect(COLLATZ_DOSSIER.status).toBe('open');
    const claims = COLLATZ_DOSSIER.claims;
    expect(new Set(claims.map(c=>c.id)).size).toBe(claims.length);
    expect(claims.filter(c=>c.status==='source-inspected').every(c=>c.source.includes(PRINCIPIA_COMMIT)&&c.limit.toLowerCase().includes('independent'))).toBe(true);
  });
});

describe('reproducible frontier observations', () => {
  it('preserves every exact integer as decimal strings and can be replayed', () => {
    const observation=observeComparison('profile214',9007199254740993n,30);
    const artifact=JSON.parse(JSON.stringify(comparisonArtifact(observation)));
    expect(artifact.parameter).toBe('9007199254740993');
    expect(artifact.evidence).toBe('exact-bounded-observation');
    for (const side of [artifact.left,artifact.right]) {
      expect(side.values[0]).toBe(side.start);
      expect(side.steps).toBe(side.values.length-1);
      for(let i=1;i<side.values.length;i++) expect(collatzStep(BigInt(side.values[i-1])).toString()).toBe(side.values[i]);
      expect(side.peak).toBe(side.values.reduce((a:string,b:string)=>BigInt(a)>BigInt(b)?a:b));
    }
    if(artifact.meeting) {
      expect(artifact.left.values[artifact.meeting.leftSteps]).toBe(artifact.meeting.value);
      expect(artifact.right.values[artifact.meeting.rightSteps]).toBe(artifact.meeting.value);
    }
  });
  it('retains the conditional adjacent hypothesis and bounded non-meeting', () => {
    const a=comparisonArtifact(observeComparison('adjacent',0n,0));
    expect(a.condition).toContain('smaller-parent');
    expect(a.meeting).toBeNull();
    expect(a.left.reachedOne).toBe(false);
    expect(a.maxSteps).toBe(0);
  });
  it('reports first descent only when observed', () => {
    expect(firstDescent(collatzOrbit(10n))).toBe(1);
    expect(firstDescent(collatzOrbit(7n,1))).toBeNull();
    expect(firstDescent(collatzOrbit(1n))).toBeNull();
  });
});

describe('frontier observation verification',()=>{
  const fresh=()=>comparisonArtifact(observeComparison('adjacent',9007199254740993n,30));
  it('recomputes exact bounded observations and is independent of key order',()=>{
    const a=fresh();
    expect(verifyObservation(a)).toEqual({valid:true,steps:a.left.steps+a.right.steps});
    expect(verifyObservation(Object.fromEntries(Object.entries(a).reverse())).valid).toBe(true);
  });
  it('rejects altered steps, peaks, family, conditional metadata and forged claims',()=>{
    const a=fresh();
    expect(verifyObservation({...a,left:{...a.left,values:[...a.left.values.slice(0,-1),'1']}}).valid).toBe(false);
    expect(verifyObservation({...a,right:{...a.right,peak:'0'}}).valid).toBe(false);
    expect(verifyObservation({...a,family:'invalid'}).valid).toBe(false);
    expect(verifyObservation({...a,condition:null}).valid).toBe(false);
    expect(verifyObservation({...a,evidence:'certified'}).valid).toBe(false);
    expect(verifyObservation({...a,meeting:{value:'0',leftSteps:0,rightSteps:0}}).valid).toBe(false);
  });
  it('fails closed on malformed or excessive inputs',()=>{
    const a=fresh();
    for(const input of [null,[],{}, {...a,parameter:'-1'}, {...a,parameter:'01'}, {...a,parameter:'1'.repeat(101)}, {...a,maxSteps:10001}, {...a,extra:true}])expect(verifyObservation(input).valid).toBe(false);
  });
});
