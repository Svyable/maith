import {useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import {CONCEPTS} from '@/config/concepts';
import {TOPIC_MAP} from '@/config/content-registry';
import {buildLearnTopicPath,buildTopicQuizHref,buildConceptPracticeHref} from '@/config/site-navigation';
import {atlasBridgesForConcept} from '@/config/concept-atlas-bridges';
import {planGoalRoute,REVIEW_INTERVAL_DAYS,type GoalStep,type RouteEvidence} from '@/domain/mastery/goal-route';
import type {ConceptMastery} from '@/domain/mastery';

const labels:Record<RouteEvidence,string>={unseen:'Not yet evidenced',review:'Practice suggested',refresh:'Fresh check suggested',observed:'Recent strong evidence'};
const goals=CONCEPTS.filter(c=>c.status==='active').sort((a,b)=>a.label.localeCompare(b.label));
function StepLinks({step}:{step:GoalStep}){
  const topic=step.concept.topics.map(slug=>TOPIC_MAP[slug]).find(Boolean);
  const bridges=atlasBridgesForConcept(step.concept.id);
  return <div className="mt-2 flex flex-wrap gap-3 text-xs font-semibold text-primary">
    <Link className="underline underline-offset-4" to={buildConceptPracticeHref(step.concept.id)}>Practice this concept →</Link>
    {topic&&<><Link className="underline underline-offset-4" to={buildLearnTopicPath(topic.field,topic.slug)}>Learn {topic.label} →</Link><Link className="underline underline-offset-4" to={buildTopicQuizHref(topic.slug)}>Practice related topic →</Link></>}
    {bridges.map(b=><a key={b.id} className="underline underline-offset-4" href={b.objectHref}>Explore {b.target.title} ↗</a>)}
  </div>;
}
export function GoalRoutePanel({mastery,unavailable=false}:{mastery:readonly ConceptMastery[];unavailable?:boolean}){
  const [goal,setGoal]=useState('probability-distributions');
  const [now]=useState(()=>Date.now());
  const route=useMemo(()=>planGoalRoute(goal,mastery,now),[goal,mastery,now]);
  return <section className="rounded-2xl border border-primary/25 bg-card p-4 space-y-3" aria-labelledby="goal-route-heading">
    <p className="font-mono text-xs tracking-widest text-primary">LEARNING NAVIGATOR</p>
    <h2 id="goal-route-heading" className="font-display text-xl font-bold">Choose what you want to understand</h2>
    <p className="text-xs text-muted-foreground">Build a route through declared pedagogical prerequisites, using your existing concept practice evidence. You can choose any goal or step.</p>
    {unavailable?<p role="status" className="text-sm text-muted-foreground">Practice evidence could not be loaded. Personalized suggestions are unavailable.</p>:<>
      <label className="block text-xs font-semibold">Learning goal<select className="mt-1 block w-full rounded-lg border border-border bg-background p-3 text-sm" value={goal} onChange={e=>setGoal(e.target.value)}>{goals.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select></label>
      {route.error?<p role="status" className="text-sm">{route.error}</p>:<>
        <div className="rounded-xl border border-primary/30 p-3">
          <p className="text-xs font-semibold text-primary">Suggested next step</p>
          {route.next?<><h3 className="mt-1 font-semibold">{route.next.concept.label}</h3><p className="text-xs text-muted-foreground mt-1">{route.next.reason}</p><StepLinks step={route.next}/></>:<p className="mt-1 text-sm">Every mapped step has recent strong practice evidence. Try unfamiliar problems or revisit any step; this is not a mastery certificate.</p>}
        </div>
        <ol className="space-y-2" aria-label="Pedagogical route">{route.steps.map((step,i)=><li key={step.concept.id} className="rounded-xl border border-border p-3">
          <div className="flex justify-between gap-2"><strong className="text-sm">{i+1}. {step.concept.label}</strong><span className="text-xs text-muted-foreground">{labels[step.evidence]}</span></div>
          <p className="mt-1 text-xs text-muted-foreground">{step.reason}{step.mastery?' '+step.mastery.independentCorrect+' independent correct / '+step.mastery.attempts+' recorded attempts.':''}</p>
          <StepLinks step={step}/>
        </li>)}</ol>
        <p className="text-xs text-muted-foreground">Refresh suggestions use a transparent {REVIEW_INTERVAL_DAYS}-day heuristic, not a calibrated retention model. Focused practice uses primary-tagged questions only; topic practice is broader. External links contain public object IDs only.</p>
      </>}
    </>}
  </section>;
}
