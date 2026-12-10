import { CONCEPT_MAP, type Concept } from '@/config/concepts';
import type { ConceptMastery } from './types';

export const REVIEW_INTERVAL_DAYS = 30;
export type RouteEvidence = 'unseen' | 'review' | 'refresh' | 'observed';
export type GoalStep = { concept: Concept; evidence: RouteEvidence; mastery?: ConceptMastery; reason: string };
export type GoalRoute = { steps: GoalStep[]; next: GoalStep | undefined; error?: string };

const day = 86400000;
function classify(item:ConceptMastery|undefined, now:number):Pick<GoalStep,'evidence'|'reason'>{
  if(!item||item.attempts<=0)return {evidence:'unseen',reason:'No mapped practice evidence yet.'};
  if(item.status==='learning'||item.status==='developing')return {evidence:'review',reason:'Existing practice suggests more independent retrieval is useful.'};
  const last=item.lastAttemptAt?Date.parse(item.lastAttemptAt):NaN;
  if(!Number.isFinite(last)||last>now||now-last>=REVIEW_INTERVAL_DAYS*day)return {evidence:'refresh',reason:'Earlier strong practice needs a fresh check; this is a review interval, not a forgetting prediction.'};
  return {evidence:'observed',reason:'Recent strong practice evidence; not a guarantee of retention or transfer.'};
}

/** A pedagogical route, not a logical proof dependency graph. No mastery state is mutated. */
export function planGoalRoute(goalId:string,mastery:readonly ConceptMastery[],now:number,registry:Readonly<Record<string,Concept>>=CONCEPT_MAP):GoalRoute{
  if(!Number.isFinite(now))return {steps:[],next:undefined,error:'Invalid reference time.'};
  const visited=new Set<string>(),visiting=new Set<string>(),ordered:Concept[]=[];
  let error:string|undefined;
  function visit(id:string){
    if(error||visited.has(id))return;
    if(visiting.has(id)){error='Cyclic pedagogical prerequisites.';return;}
    const concept=Object.hasOwn(registry,id)?registry[id]:undefined;
    if(!concept||concept.status!=='active'){error='Missing or inactive prerequisite: '+id;return;}
    visiting.add(id);
    for(const prerequisite of concept.prerequisites)visit(prerequisite);
    visiting.delete(id);visited.add(id);ordered.push(concept);
  }
  visit(goalId);
  if(error)return {steps:[],next:undefined,error};
  const evidenceById=new Map(mastery.map(item=>[item.conceptId,item]));
  const steps=ordered.map(concept=>{
    const item=evidenceById.get(concept.id);
    return {concept,mastery:item,...classify(item,now)};
  });
  return {steps,next:steps.find(step=>step.evidence!=='observed')};
}
