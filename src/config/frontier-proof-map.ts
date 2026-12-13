import { COLLATZ_DOSSIER, PRINCIPIA_COMMIT } from './frontier';
import { DESCENT_SOURCE } from './frontier-descent';

export type ResearchNodeStatus = 'open' | 'source-inspected' | 'kernel-certified-conditional' | 'premise';
export interface ResearchNode { id:string; title:string; status:ResearchNodeStatus; statement:string; limit:string; source:string; claimId?:string }
export type ResearchRelation = 'equivalent-target' | 'restricted-reformulation' | 'requires-premise' | 'partial-support' | 'research-approach';
export interface ResearchEdge { from:string; to:string; relation:ResearchRelation; explanation:string }
const external = (name:string) => 'https://github.com/PrincipiaMathOrg/collatz-low-clocks/blob/'+PRINCIPIA_COMMIT+'/Collatz/Community/Ledger/'+name+'.lean';
function claim(id:string,title:string,status:ResearchNodeStatus):ResearchNode {
  const c=COLLATZ_DOSSIER.claims.find(x=>x.id===id);
  if(!c)throw new Error('Unknown dossier claim '+id);
  return {id,title,status,statement:c.statement,limit:c.limit,source:c.source,claimId:id};
}
export const COLLATZ_PROOF_NODES:readonly ResearchNode[] = [
  {id:'goal',title:'Universal Collatz',status:'open',statement:COLLATZ_DOSSIER.statement,limit:'No universal proof established by this dossier.',source:external('OneFamilyReduction')},
  claim('profile214','Profile (2;1,4)','source-inspected'),
  claim('residual11','Sparse residual 11','source-inspected'),
  {id:'step-on',title:'Exact StepOn obligation',status:'open',statement:'For every shortcut-invariant P and positive B with S(B) and Residual11(B), prove Q(P,B) from TriplingAgreementBelowWith V P B.',limit:'Quantification over all invariant predicates and admissible parents is essential. This is the source-level obligation, not an independently compiled theorem.',source:external('OneFamilyResidual')},
  claim('normal','Normal form and adjacent comparison','source-inspected'),
  {id:'smaller-parent',title:'Smaller-parent agreement',status:'premise',statement:'For j ≥ 0, P(10+144(2+3j)) ↔ P(9(10+144(2+3j))−1).',limit:'Needed for the adjacent reduction on k = 22+32j. A smaller numerical parent does not alone establish that it is paid in the sparse induction.',source:external('OneFamilyNormalForm')},
  claim('coalescence','Uniform coalescence or ranked descent','open'),
  claim('m6-descent','222 certified arithmetic witnesses','kernel-certified-conditional'),
  {id:'paid-interval',title:'Paid interval agreement',status:'premise',statement:'P is shortcut-invariant, and P(x) ↔ P(1) for every positive x ≤ floor(B/196609).',limit:'The certified comparison theorem assumes this. Browser replay verifies arithmetic, not the induction premise.',source:DESCENT_SOURCE.proof},
  {id:'coverage',title:'Uniform residual coverage and rank transfer',status:'open',statement:'Supply a sound argument for every admitted residual parent, with the exact induction premises discharged.',limit:'No finite number of successful witnesses establishes coverage, sparse membership, or universal descent.',source:external('OneFamilyResidual')},
];
export const COLLATZ_PROOF_EDGES:readonly ResearchEdge[] = [
  {from:'goal',to:'profile214',relation:'equivalent-target',explanation:'The external declaration states equivalence to agreement on all Profile214 parents.'},
  {from:'goal',to:'residual11',relation:'equivalent-target',explanation:'The external declaration states equivalence to StepOn Residual11; this is a separate reduction route, not another independent required conjunct.'},
  {from:'residual11',to:'step-on',relation:'restricted-reformulation',explanation:'Expands StepOn with R = Residual11, retaining the sparse admission and rank-agreement premises.'},
  {from:'step-on',to:'coverage',relation:'research-approach',explanation:'Any proposed certificate strategy must discharge the exact quantified residual step. This is an attack criterion, not a new equivalence.'},
  {from:'profile214',to:'normal',relation:'restricted-reformulation',explanation:'Normal form applies to all k under shortcut invariance; the adjacent refinement only to k = 22+32j with the additional smaller-parent premise.'},
  {from:'normal',to:'smaller-parent',relation:'requires-premise',explanation:'The adjacent refinement assumes agreement at the smaller family parent.'},
  {from:'normal',to:'coalescence',relation:'research-approach',explanation:'Seek uniform shared orbits or a justified induction transfer; this is not an established reduction.'},
  {from:'profile214',to:'m6-descent',relation:'partial-support',explanation:'The finite certificates and conditional comparison theorem address arithmetic for listed parents only.'},
  {from:'m6-descent',to:'paid-interval',relation:'requires-premise',explanation:'The conditional comparison needs invariance and agreement throughout the paid interval.'},
  {from:'coverage',to:'m6-descent',relation:'partial-support',explanation:'The witnesses are possible building blocks; no exhaustive residual coverage or sparse membership has been established.'},
];
export function validateResearchGraph(nodes:readonly ResearchNode[],edges:readonly ResearchEdge[]):string[] {
  const errors:string[]=[];
  const ids=new Set(nodes.map(n=>n.id));
  if(ids.size!==nodes.length)errors.push('Duplicate node');
  for(const n of nodes) {
    if(!n.id||!n.title.trim()||!n.statement.trim()||!n.limit.trim()||!n.source.startsWith('https://'))errors.push('Invalid node '+n.id);
    if(n.claimId&&!COLLATZ_DOSSIER.claims.some(c=>c.id===n.claimId))errors.push('Unknown claim '+n.id);
  }
  const keys=new Set<string>();
  for(const e of edges){
    const key=[e.from,e.relation,e.to].join('|');
    if(keys.has(key)||e.from===e.to||!ids.has(e.from)||!ids.has(e.to)||!e.explanation.trim())errors.push('Invalid edge '+key);
    keys.add(key);
  }
  const visiting=new Set<string>(),visited=new Set<string>();
  function visit(id:string):void {
    if(visiting.has(id)){errors.push('Cycle at '+id);return;}
    if(visited.has(id))return;
    visiting.add(id);
    edges.filter(e=>e.from===id&&ids.has(e.to)).forEach(e=>visit(e.to));
    visiting.delete(id);visited.add(id);
  }
  nodes.forEach(n=>visit(n.id));
  return errors;
}
