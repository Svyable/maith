import { describe,it,expect } from 'vitest';
import { DESCENT_ROWS,DESCENT_SOURCE } from '@/config/frontier-descent';
import { replayDescent,shortcutStep,DESCENT_QUESTIONS } from '@/domain/frontier/descent';
describe('certified descent lesson',()=>{
  it('replays every pinned arithmetic row independently using exact BigInt',()=>{
    expect(DESCENT_ROWS).toHaveLength(222);
    expect(new Set(DESCENT_ROWS.map(r=>r[0])).size).toBe(222);
    expect(DESCENT_ROWS.every(r=>replayDescent(r).valid)).toBe(true);
    expect(Math.max(...DESCENT_ROWS.flatMap(r=>[r[2],r[4]]))).toBe(213);
    expect(DESCENT_SOURCE.proof).toContain(DESCENT_SOURCE.commit);
  });
  it('distinguishes shortcut steps and rejects corrupted endpoints',()=>{
    expect(shortcutStep(7n)).toBe(11n);
    expect(replayDescent(DESCENT_ROWS[0]).bound).toBe(15n);
    const [j,b,l,u,h,v]=DESCENT_ROWS[0];
    expect(replayDescent([j,b,l,u+1,h,v]).valid).toBe(false);
    expect(()=>replayDescent([j,b,-1,u,h,v])).toThrow();
  });
  it('has balanced and meaningful challenge choices',()=>{
    expect(new Set(DESCENT_QUESTIONS.map(q=>q.correct)).size).toBe(4);
    expect(DESCENT_QUESTIONS.every(q=>q.options.length===4&&q.explanation.length>0)).toBe(true);
  });
});
