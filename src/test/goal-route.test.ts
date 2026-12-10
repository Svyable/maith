import {describe,it,expect} from 'vitest';
import {planGoalRoute,REVIEW_INTERVAL_DAYS} from '@/domain/mastery/goal-route';
import {CONCEPT_MAP, type Concept} from '@/config/concepts';
import type {ConceptMastery} from '@/domain/mastery';
const now=Date.parse('2026-12-10T00:00:00Z');
function item(id:string,overrides:Partial<ConceptMastery>={}):ConceptMastery{
  return {conceptId:id,label:id,status:'strong',attempts:4,correct:4,independentCorrect:4,assistedCorrect:0,hardOrSotaCorrect:1,accuracy:1,lastAttemptAt:new Date(now-86400000).toISOString(),prerequisiteIds:CONCEPT_MAP[id].prerequisites,...overrides};
}
describe('goal-directed learning navigator',()=>{
  it('uses prerequisite order and never treats cold start as weak performance',()=>{
    const result=planGoalRoute('probability-distributions',[],now);
    expect(result.steps.map(s=>s.concept.id)).toEqual(['probability-rules','expectation-variance','probability-distributions']);
    expect(result.steps.every(s=>s.evidence==='unseen')).toBe(true);
    expect(result.next?.concept.id).toBe('probability-rules');
  });
  it('recommends earliest missing evidence instead of assuming later success covers prerequisites',()=>{
    const result=planGoalRoute('probability-distributions',[item('probability-distributions')],now);
    expect(result.next?.concept.id).toBe('probability-rules');
    expect(result.steps.at(-1)?.evidence).toBe('observed');
  });
  it('distinguishes recent strong, old strong and weak evidence without changing mastery',()=>{
    const evidence=[item('probability-rules'),item('expectation-variance',{lastAttemptAt:new Date(now-REVIEW_INTERVAL_DAYS*86400000).toISOString()}),item('probability-distributions',{status:'developing'})];
    const before=JSON.stringify(evidence);
    const result=planGoalRoute('probability-distributions',evidence,now);
    expect(result.steps.map(s=>s.evidence)).toEqual(['observed','refresh','review']);
    expect(result.next?.concept.id).toBe('expectation-variance');
    expect(JSON.stringify(evidence)).toBe(before);
    expect(planGoalRoute('probability-rules',[item('probability-rules',{lastAttemptAt:null})],now).next?.evidence).toBe('refresh');
    expect(planGoalRoute('probability-rules',[item('probability-rules')],now).next).toBeUndefined();
  });
  it('rejects invalid and cyclic routes; deduplicates shared prerequisites',()=>{
    expect(planGoalRoute('unknown',[],now).error).toBeTruthy();
    const a:Concept={id:'a',label:'a',field:'math',topics:[],prerequisites:['b'],status:'active'};
    const b:Concept={...a,id:'b',prerequisites:['a']};
    expect(planGoalRoute('a',[],now,{a,b}).error).toMatch(/Cyclic/);
    const route=planGoalRoute('attention-transformers',[],now);
    expect(route.error).toBeUndefined();
    expect(new Set(route.steps.map(s=>s.concept.id)).size).toBe(route.steps.length);
  });
});
