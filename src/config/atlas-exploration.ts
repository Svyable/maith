import { EXTERNAL_LINKS } from './site-navigation';

export const EXPEDITION_START_URL = EXTERNAL_LINKS.alphabet.url + '#/atlas/euler-identity?lens=experiments';

export const INFINITY_EXPEDITION_URL = EXTERNAL_LINKS.alphabet.url + '#/atlas/euclidean-algorithm?lens=experiments';

export const UNIVERSE_URL = EXTERNAL_LINKS.alphabet.url + '#/universe';

const experiments = {
  'complex-analysis': { title:'Rotation in the complex plane', objectId:'euler-identity', description:'Move around the unit circle and connect exponentials to geometry.' },
  'differential-equations': { title:'Watch heat diffuse', objectId:'heat', description:'See why high-frequency modes disappear faster than low-frequency modes.' },
  'probability-stats': { title:'Explore the Gaussian bell curve', objectId:'standard-normal-density', description:'Connect normal distributions to the mathematics of diffusion.' },
  'calculus': { title:'Connect differentiation and integration', objectId:'fundamental-calculus', description:'Investigate the fundamental theorem of calculus through its visual laboratory.' },
  'number-theory': { title:'Find greatest common divisors', objectId:'euclidean-algorithm', description:'Explore the Euclidean algorithm and its exact arithmetic.' },
  'stochastic-calculus': { title:'Follow Brownian diffusion', objectId:'brownian-marginal', description:'Investigate Gaussian marginals and the diffusion bridge; a marginal law alone does not specify a process.' },
  "quantum-mechanics": {"title":"Explore wavefunction evolution","objectId":"schrodinger","description":"Investigate an illustrative Schrödinger equation model."},
  "classical-mechanics": {"title":"Explore gravitational attraction","objectId":"gravitation","description":"Investigate Newtonian gravity within the model assumptions."},
  "electromagnetism": {"title":"Explore electric flux","objectId":"gauss","description":"Investigate Gauss’s law in a symmetric electrostatic model."},
  "relativity": {"title":"Explore mass and energy","objectId":"mass-energy","description":"Investigate rest energy and mass equivalence."},
  "nonlinear-dynamics": {"title":"Explore the logistic map","objectId":"logistic-map","description":"Vary the parameter and investigate fixed points, cycles and irregular behavior."},
} as const;

type TopicBreakdown = Readonly<Record<string, { correct:number; total:number }>>;
export function relatedExperiments(breakdown:TopicBreakdown) {
  return Object.entries(experiments).flatMap(([topic,experiment])=>{
    const stat=breakdown[topic];
    if (!stat || !Number.isSafeInteger(stat.total) || !Number.isSafeInteger(stat.correct) || stat.total<=0 || stat.correct<0 || stat.correct>stat.total) return [];
    return [{topic,...experiment,correct:stat.correct,total:stat.total,href:EXTERNAL_LINKS.alphabet.url+'#/atlas/'+experiment.objectId+'?lens=experiments',graphHref:UNIVERSE_URL+'?node='+encodeURIComponent('object:'+experiment.objectId),readingHref:EXTERNAL_LINKS.alphabet.url+'#/library?'+new URLSearchParams({object:experiment.objectId}).toString()}];
  }).sort((a,b)=>(b.total-b.correct)-(a.total-a.correct)||b.total-a.total||a.topic.localeCompare(b.topic));
}
