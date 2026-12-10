import {describe,expect,it} from 'vitest';
import {fetchFocusedQuestions,resolveFocus,FOCUS_CAP} from '@/domain/quiz/focused-practice';
import {buildConceptPracticeHref} from '@/config/site-navigation';
import type {Question} from '@/content/types';
import {loadQuestionsForTopics} from '@/content/question-loaders';
function q(id:number,conceptIds:string[],topic='calculus',difficulty:Question['difficulty']='easy'):Question{
  return {id,topic,difficulty,conceptIds,question:'q',options:['a','b','c','d'],correctIndex:0,explanation:'e',realWorld:'r',hint:'h'};
}
describe('focused concept practice',()=>{
  it('selects primary tags only, canonical topics and permitted difficulty, without duplicate IDs',()=>{
    const pool=[q(1,['derivatives']),q(1,['derivatives']),q(2,['antiderivatives','derivatives']),q(3,['derivatives'],'physics'),q(4,['derivatives'],'calculus','hard')];
    const result=fetchFocusedQuestions(pool,'derivatives',['easy']);
    expect(result.map(x=>x.id)).toEqual([1]);
    expect(result[0]).not.toHaveProperty('correctIndex');
    expect(fetchFocusedQuestions(pool,'unknown',['easy'])).toEqual([]);
    expect(resolveFocus('__proto__')).toBeUndefined();
    expect(fetchFocusedQuestions([q(2,['antiderivatives'])],'derivatives',['easy'])).toEqual([]);
  });
  it('caps the round and encodes only the public concept ID in its link',()=>{
    const pool=Array.from({length:20},(_,i)=>q(i+1,['derivatives']));
    expect(fetchFocusedQuestions(pool,'derivatives',['easy'])).toHaveLength(FOCUS_CAP);
    expect(buildConceptPracticeHref('derivatives')).toBe('/?concept=derivatives');
  });
  it('loads real tagged questions from the existing corpus',async()=>{
    const focus=resolveFocus('matrix-multiplication')!;
    const pool=await loadQuestionsForTopics(focus.topics);
    const questions=fetchFocusedQuestions(pool,focus.concept.id,['easy','hard','sota']);
    expect(questions.length).toBeGreaterThan(0);
    expect(questions.every(q=>q.conceptIds?.[0]===focus.concept.id)).toBe(true);
  });
});
