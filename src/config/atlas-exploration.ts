import { EXTERNAL_LINKS } from './site-navigation';

export const EXPEDITION_START_URL = EXTERNAL_LINKS.alphabet.url + '#/atlas/euler-identity?lens=experiments';

const experiments = {
  'complex-analysis': { title:'Rotation in the complex plane', objectId:'euler-identity', description:'Move around the unit circle and connect exponentials to geometry.' },
  'differential-equations': { title:'Watch heat diffuse', objectId:'heat', description:'See why high-frequency modes disappear faster than low-frequency modes.' },
  'probability-stats': { title:'Explore the Gaussian bell curve', objectId:'standard-normal-density', description:'Connect normal distributions to the mathematics of diffusion.' },
} as const;

type TopicBreakdown = Readonly<Record<string, { correct:number; total:number }>>;
export function relatedExperiments(breakdown:TopicBreakdown) {
  return Object.entries(experiments).flatMap(([topic,experiment])=>{
    const stat=breakdown[topic];
    if (!stat || !Number.isSafeInteger(stat.total) || !Number.isSafeInteger(stat.correct) || stat.total<=0 || stat.correct<0 || stat.correct>stat.total) return [];
    return [{topic,...experiment,correct:stat.correct,total:stat.total,href:EXTERNAL_LINKS.alphabet.url+'#/atlas/'+experiment.objectId+'?lens=experiments'}];
  }).sort((a,b)=>(b.total-b.correct)-(a.total-a.correct)||b.total-a.total||a.topic.localeCompare(b.topic));
}
