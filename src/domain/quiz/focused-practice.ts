import {CONCEPT_MAP} from '@/config/concepts';
import {TOPIC_MAP} from '@/config/content-registry';
import {fetchQuestions} from './service';
import type {Question,QuestionDifficulty} from '@/content/types';

export const FOCUS_CAP=8;
export function resolveFocus(id:string|null){
  if(!id||!Object.hasOwn(CONCEPT_MAP,id))return undefined;
  const concept=CONCEPT_MAP[id];
  const topics=concept.topics.filter(slug=>Object.hasOwn(TOPIC_MAP,slug));
  return concept.status==='active'&&topics.length?{concept,topics:[...new Set(topics)]}:undefined;
}
/** Focused practice uses only primary concept tags, never inferred topic-level matches. */
export function fetchFocusedQuestions(pool:Question[],id:string,difficulties:QuestionDifficulty[]){
  const focus=resolveFocus(id);
  if(!focus)return [];
  const seen=new Set<number>();
  const eligible=pool.filter(q=>{
    if(!focus.topics.includes(q.topic)||q.conceptIds?.[0]!==id||seen.has(q.id))return false;
    seen.add(q.id);return true;
  });
  return fetchQuestions(eligible,focus.topics,difficulties,FOCUS_CAP);
}
