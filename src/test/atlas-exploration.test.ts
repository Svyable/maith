import { describe,expect,it } from 'vitest';
import { relatedExperiments,EXPEDITION_START_URL,INFINITY_EXPEDITION_URL } from '@/config/atlas-exploration';
import { STANDARD_TOPICS } from '@/config/content-registry';

describe('related Atlas explorations',()=>{
  it('prioritizes more observed missed answers, retains successful topics, and excludes unrelated topics',()=>{
    const rows=relatedExperiments({
      'complex-analysis':{correct:3,total:3},
      'differential-equations':{correct:1,total:5},
      'probability-stats':{correct:2,total:3},
      'unrelated':{correct:0,total:10},
    });
    expect(rows.map(row=>row.topic)).toEqual(['differential-equations','probability-stats','complex-analysis']);
    expect(rows.map(row=>row.objectId)).toEqual(['heat','standard-normal-density','euler-identity']);
    for(const row of rows){
      expect(STANDARD_TOPICS.some(topic=>topic.slug===row.topic)).toBe(true);
      const url=new URL(row.href);
      expect(url.origin).toBe('https://svyable.github.io');
      expect(url.search).toBe('');
      expect(url.hash).toBe('#/atlas/'+row.objectId+'?lens=experiments');
    }
  });
  it('offers exact foundation and probability graph bridges without transferring results',()=>{
    const rows=relatedExperiments({'calculus':{correct:1,total:2},'number-theory':{correct:0,total:3},'stochastic-calculus':{correct:1,total:1}});
    expect(rows.map(row=>row.objectId)).toEqual(['euclidean-algorithm','fundamental-calculus','brownian-marginal']);
    for(const row of rows){
      expect(STANDARD_TOPICS.some(topic=>topic.slug===row.topic)).toBe(true);
      const url=new URL(row.graphHref);
      expect(url.origin).toBe('https://svyable.github.io');
      expect(url.search).toBe('');
      expect(url.hash.split('?')[0]).toBe('#/universe');
      const params=new URLSearchParams(url.hash.split('?')[1]);
      expect([...params.keys()]).toEqual(['node']);
      expect(params.get('node')).toBe('object:'+row.objectId);
      const reading = new URL(row.readingHref);
      expect(reading.search).toBe('');
      expect(reading.hash).toBe('#/library?object='+row.objectId);
    }
  });
  it('extends recommendations to five physics and dynamics topics with curated source destinations',()=>{
    const ids = {"quantum-mechanics":"schrodinger","classical-mechanics":"gravitation","electromagnetism":"gauss","relativity":"mass-energy","nonlinear-dynamics":"logistic-map"};
    const rows = relatedExperiments(Object.fromEntries(Object.keys(ids).map(topic=>[topic,{correct:1,total:2}])));
    expect(rows).toHaveLength(5);
    for(const row of rows){
      expect(STANDARD_TOPICS.some(topic=>topic.slug===row.topic)).toBe(true);
      expect(row.objectId).toBe(ids[row.topic as keyof typeof ids]);
      expect(new URL(row.readingHref).hash).toBe('#/library?object='+row.objectId);
    }
  });
  it('ignores empty or invalid results and never infers an unpracticed topic',()=>{
    expect(relatedExperiments({})).toEqual([]);
    expect(relatedExperiments({'complex-analysis':{correct:0,total:0},'probability-stats':{correct:4,total:2},'differential-equations':{correct:-1,total:4}})).toEqual([]);
    expect(relatedExperiments({'complex-analysis':{correct:1,total:1}})).toHaveLength(1);
    expect(EXPEDITION_START_URL).toContain('#/atlas/euler-identity?lens=experiments');
    expect(INFINITY_EXPEDITION_URL).toContain('#/atlas/euclidean-algorithm?lens=experiments');
  });
});
