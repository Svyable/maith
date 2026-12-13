import { useState } from 'react';
import { COLLATZ_PROOF_NODES, COLLATZ_PROOF_EDGES, type ResearchRelation, type ResearchNodeStatus } from '@/config/frontier-proof-map';

const status:Record<ResearchNodeStatus,string> = {'open':'Open obligation','source-inspected':'Source inspected · not independently certified','kernel-certified-conditional':'Lean-certified conditional / finite result','premise':'Premise to discharge'};
const relation:Record<ResearchRelation,string> = {'equivalent-target':'Stated equivalent target','restricted-reformulation':'Reformulation (scope matters)','requires-premise':'Requires premise','partial-support':'Partial support only','research-approach':'Research approach'};
export default function ProofMap(){
  const [selected,setSelected]=useState('goal');
  const focus=COLLATZ_PROOF_NODES.find(n=>n.id===selected)!;
  const outgoing=COLLATZ_PROOF_EDGES.filter(e=>e.from===selected);
  const incoming=COLLATZ_PROOF_EDGES.filter(e=>e.to===selected);
  return <section id="proof-map" aria-label="Research dependency graph" className="rounded-2xl border border-primary/30 bg-card p-5 space-y-4">
    <header><p className="text-xs font-bold uppercase tracking-widest text-primary">Frontier · proof map</p><h2 className="text-xl font-bold">Where the proof stops</h2><p className="text-sm text-muted-foreground mt-2">Select a node to follow the precise claims, premises and remaining obligations. Arrows point from a goal to a route, premise or supporting result; they do not imply that every outgoing edge is necessary or sufficient.</p></header>
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{COLLATZ_PROOF_NODES.map(n=><button key={n.id} type="button" aria-pressed={selected===n.id} onClick={()=>setSelected(n.id)} className={'rounded-xl border p-3 text-left '+(selected===n.id?'border-primary bg-primary/10':'border-border hover:border-primary/40')}><span className="block text-xs text-muted-foreground">{status[n.status]}</span><span className="block text-sm font-semibold">{n.title}</span></button>)}</div>
    <article className="rounded-xl border border-primary/30 p-4 space-y-2">
      <p className="text-xs text-primary font-semibold">{status[focus.status]}</p><h3 className="font-bold">{focus.title}</h3><p className="text-sm break-words">{focus.statement}</p><p className="text-sm text-muted-foreground">{focus.limit}</p><a href={focus.source} className="text-sm underline text-primary" target="_blank" rel="noreferrer">Inspect source ↗</a>
    </article>
    {[{title:'Follow the research route',edges:outgoing,other:(e:typeof outgoing[number])=>e.to},{title:'Connected goals',edges:incoming,other:(e:typeof incoming[number])=>e.from}].filter(g=>g.edges.length).map(g=><div key={g.title} className="space-y-2"><h3 className="font-semibold text-sm">{g.title}</h3>{g.edges.map(e=><div key={e.from+'|'+e.to+'|'+e.relation} className="rounded-lg border border-border p-3"><p className="text-xs font-medium text-primary">{relation[e.relation]}</p><button type="button" onClick={()=>setSelected(g.other(e))} className="text-left font-semibold underline text-sm">{COLLATZ_PROOF_NODES.find(n=>n.id===g.other(e))!.title}</button><p className="text-xs mt-1 text-muted-foreground">{e.explanation}</p></div>)}</div>)}
    <p className="text-xs text-muted-foreground">This map is editorial and source-linked. It does not propagate proof status through edges, certify external Lean declarations, or compute a percentage of Collatz solved.</p>
  </section>;
}
