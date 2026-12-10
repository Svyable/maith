import { DESCENT_FACTOR, shortcutStep } from './descent';

export const MAX_DISCOVERY_STEPS = 2000;
export const MAX_DISCOVERY_DIGITS = 30;
export const MAX_DISCOVERY_BYTES = 2_000_000;
export const DISCOVERY_PREMISE = 'For a shortcut-invariant P, all positive x with 196609*x <= B satisfy P(x) iff P(1).';
export type DescentArm = { values: bigint[]; endpoint: bigint | null; steps: number | null };

function arm(start: bigint, bound: bigint, cap: number): DescentArm {
  let n = start;
  const values = [n];
  for (let i=0; i<=cap; i++) {
    if(n <= bound) return {values,endpoint:n,steps:i};
    if(n===1n || i===cap) break;
    n=shortcutStep(n); values.push(n);
  }
  return {values,endpoint:null,steps:null};
}

/** A finite search over the original Profile214 family, not a sparse-membership test. */
export function discoverDescent(k: bigint, cap=500) {
  if(k<0n || k.toString().length>MAX_DISCOVERY_DIGITS || !Number.isInteger(cap) || cap<0 || cap>MAX_DISCOVERY_STEPS) throw new RangeError('Unsupported search bounds');
  const parent=10n+144n*k, bound=parent/DESCENT_FACTOR;
  const left=arm(parent,bound,cap), right=arm(9n*parent-1n,bound,cap);
  return {k,cap,parent,bound,left,right,found:left.endpoint!==null&&right.endpoint!==null};
}
export function discoveryArtifact(result: ReturnType<typeof discoverDescent>) {
  const encode=(a:DescentArm)=>({values:a.values.map(String),endpoint:a.endpoint===null?null:String(a.endpoint),steps:a.steps});
  return {schemaVersion:1,problem:'collatz',kind:'profile214-forward-descent',map:'shortcut',evidence:'bounded-computational-candidate',parameter:String(result.k),maxSteps:result.cap,parent:String(result.parent),bound:String(result.bound),left:encode(result.left),right:encode(result.right),found:result.found,premise:DISCOVERY_PREMISE,limitation:'No sparse admission, residual membership, Lean certification or universal coverage is established by this artifact.'};
}
export function verifyDiscovery(input: unknown): boolean {
  if(!input||typeof input!=='object'||Array.isArray(input))return false;
  const a=input as Record<string,unknown>;
  if(a.schemaVersion!==1||a.problem!=='collatz'||a.kind!=='profile214-forward-descent'||a.map!=='shortcut'||a.evidence!=='bounded-computational-candidate')return false;
  if(typeof a.parameter!=='string'||! /^(0|[1-9][0-9]{0,29})$/.test(a.parameter)||typeof a.maxSteps!=='number'||!Number.isInteger(a.maxSteps)||a.maxSteps<0||a.maxSteps>MAX_DISCOVERY_STEPS)return false;
  const expected=discoveryArtifact(discoverDescent(BigInt(a.parameter),a.maxSteps));
  function same(x:unknown,y:unknown):boolean{
    if(y===null||typeof y!=='object')return x===y;
    if(Array.isArray(y))return Array.isArray(x)&&x.length===y.length&&y.every((v,i)=>same(x[i],v));
    if(!x||typeof x!=='object'||Array.isArray(x))return false;
    const u=x as Record<string,unknown>,v=y as Record<string,unknown>;
    return Object.keys(u).length===Object.keys(v).length&&Object.keys(v).every(k=>Object.prototype.hasOwnProperty.call(u,k)&&same(u[k],v[k]));
  }
  return same(a,expected);
}
