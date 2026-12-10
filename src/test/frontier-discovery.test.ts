import { describe,it,expect } from 'vitest';
import { discoverDescent,discoveryArtifact,verifyDiscovery } from '@/domain/frontier/discovery';
import { DESCENT_ROWS } from '@/config/frontier-descent';
describe('learner descent discovery',()=>{
  it('rediscovers every known row within its certified clocks or earlier',()=>{
    for(const [j,b,l,u,h,v] of DESCENT_ROWS){
      const r=discoverDescent(22n+32n*BigInt(j),Math.max(l,h));
      expect(r.parent).toBe(BigInt(b));expect(r.found).toBe(true);
      expect(r.left.steps!).toBeLessThanOrEqual(l);expect(r.right.steps!).toBeLessThanOrEqual(h);
      expect(r.left.endpoint!).toBeLessThanOrEqual(r.bound);expect(r.right.endpoint!).toBeLessThanOrEqual(r.bound);
    }
  });
  it('handles empty paid intervals, zero cap, and exact arbitrary precision',()=>{
    expect(discoverDescent(0n,500).found).toBe(false);
    expect(discoverDescent(20502n,0).found).toBe(false);
    const r=discoverDescent(9007199254740993n,10);
    expect(r.parent).toBe(10n+144n*9007199254740993n);
    expect(()=>discoverDescent(-1n)).toThrow();expect(()=>discoverDescent(1n,2001)).toThrow();
  });
  it('rejects forged metadata and altered trajectories and accepts both outcomes',()=>{
    for(const a of [discoveryArtifact(discoverDescent(20502n,500)),discoveryArtifact(discoverDescent(0n,0))]){
      expect(verifyDiscovery(a)).toBe(true);
      expect(verifyDiscovery({...a,evidence:'kernel-certified'})).toBe(false);
      expect(verifyDiscovery({...a,found:!a.found})).toBe(false);
      expect(verifyDiscovery({...a,left:{...a.left,values:['1']}})).toBe(false);
      expect(verifyDiscovery({...a,parameter:'00'})).toBe(false);
      expect(verifyDiscovery({...a,maxSteps:2001})).toBe(false);
      expect(verifyDiscovery({...a,extra:true})).toBe(false);
    }
  });
});
