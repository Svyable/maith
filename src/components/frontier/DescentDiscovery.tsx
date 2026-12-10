import { useState } from 'react';
import { discoverDescent, discoveryArtifact, verifyDiscovery, MAX_DISCOVERY_BYTES, MAX_DISCOVERY_DIGITS, MAX_DISCOVERY_STEPS } from '@/domain/frontier/discovery';

export default function DescentDiscovery() {
  const [parameter,setParameter]=useState('20502');
  const [cap,setCap]=useState('500');
  const [result,setResult]=useState<ReturnType<typeof discoverDescent>|null>(null);
  const [message,setMessage]=useState('');
  const [replaying,setReplaying]=useState(false);
  const valid=/^(0|[1-9][0-9]{0,29})$/.test(parameter)&&/^\d{1,4}$/.test(cap)&&Number(cap)<=MAX_DISCOVERY_STEPS;
  function run(){
    if(!valid)return;
    setResult(discoverDescent(BigInt(parameter),Number(cap)));setMessage('');
  }
  function download(){
    if(!result)return;
    const url=URL.createObjectURL(new Blob([JSON.stringify(discoveryArtifact(result),null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='collatz-descent-k'+result.k+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  async function replay(file:File){
    setReplaying(true);setMessage('');
    try{
      if(file.size>MAX_DISCOVERY_BYTES){setMessage('Rejected: file exceeds 2 MB.');return;}
      setMessage(verifyDiscovery(JSON.parse(await file.text()))?'Replay matched the exact bounded search and metadata. Not a Lean certificate.':'Rejected: artifact differs from exact recomputation or uses an unsupported schema.');
    }catch{setMessage('Rejected: invalid JSON.');}
    finally{setReplaying(false);}
  }
  return <div className="rounded-xl border border-primary/30 bg-background/50 p-4 space-y-4">
    <h3 className="font-bold">Contribute: search for a descent witness</h3>
    <p className="text-sm text-muted-foreground">Choose k in the original family B=10+144k. Search both shortcut trajectories for their first positive endpoint at or below floor(B/196609). This is a bounded experiment, not a test of membership in the sparse residual.</p>
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="text-sm font-medium">Parameter k<input value={parameter} maxLength={MAX_DISCOVERY_DIGITS} inputMode="numeric" onChange={e=>{setParameter(e.target.value);setResult(null);}} className="mt-1 block w-full rounded-lg border bg-background p-2"/></label>
      <label className="text-sm font-medium">Shortcut step cap (0–2000)<input value={cap} maxLength={4} inputMode="numeric" onChange={e=>{setCap(e.target.value);setResult(null);}} className="mt-1 block w-full rounded-lg border bg-background p-2"/></label>
    </div>
    <button type="button" disabled={!valid} onClick={run} className="rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold disabled:opacity-50">Search both arms</button>
    {!valid&&<p className="text-xs">Enter a canonical nonnegative integer (up to 30 digits) and a cap from 0 to 2000.</p>}
    {result&&<div className="space-y-2">
      <p className="text-sm break-all">B = {result.parent.toString()} · paid bound = {result.bound.toString()}</p>
      {result.bound===0n&&<p className="text-sm">The positive paid interval is empty for this parent.</p>}
      <div className="grid gap-2 sm:grid-cols-2">{[{label:'B',arm:result.left},{label:'9B−1',arm:result.right}].map(({label,arm})=><div key={label} className="rounded-lg border p-3 text-sm"><p className="font-semibold">{label}</p><p className="break-all">{arm.values[0].toString()} → {arm.values[arm.values.length-1].toString()}</p><p>{arm.endpoint!==null?'Paid endpoint at step '+arm.steps:'No paid endpoint in '+(arm.values.length-1)+' observed steps'}</p></div>)}</div>
      <p role="status" className="text-sm font-medium">{result.found?'Both arithmetic witnesses found. The conditional payment theorem applies if its label premise holds.':'No two-arm witness found within this search. This does not refute the comparison.'}</p>
      <button type="button" onClick={download} className="rounded-lg border px-3 py-2 text-sm">Export exact candidate JSON</button>
      {result.found&&<div className="rounded-lg border border-primary/25 p-3 space-y-2">
        <h4 className="font-semibold text-sm">Request Lean verification</h4>
        <p className="text-sm">Share the exported JSON with a Collatz repository maintainer. A maintainer can run the intake on the trusted main branch once the workflow is merged and enabled.</p>
        <dl className="grid gap-1 text-xs font-mono break-all"><div>parameter: {result.k.toString()}</div><div>max_steps: {result.cap}</div></dl>
        <div className="flex flex-wrap gap-3 text-sm"><a href="https://github.com/Svyable/collatz/actions/workflows/maith-descent-intake.yml" className="underline text-primary" target="_blank" rel="noreferrer">Open Lean intake workflow</a><a href="https://github.com/Svyable/collatz/blob/dbfeaede356b09ea38c94a50ecadfdf56b12f136/research/maith-intake/README.md" className="underline text-primary" target="_blank" rel="noreferrer">Verification instructions</a><a href="https://github.com/Svyable/collatz/pull/34" className="underline text-primary" target="_blank" rel="noreferrer">Intake implementation status</a></div>
        <p className="text-xs text-muted-foreground">This link does not submit your data or run a job. The trusted workflow independently recomputes the candidate and audits the generated Lean proof. A passing receipt verifies the finite arithmetic and conditional comparison, not novelty or universal coverage.</p>
      </div>}
    </div>}
    <label className="block text-sm font-medium">Replay a candidate JSON (local only)<input type="file" accept=".json,application/json" disabled={replaying} onChange={e=>{const f=e.currentTarget.files?.[0];e.currentTarget.value='';if(f)void replay(f);}} className="mt-1 block w-full text-sm"/></label>
    <p role="status" className="text-sm">{replaying?'Replaying…':message}</p>
    <p className="text-xs text-muted-foreground">Exported candidates may be shared with researchers for independent checking. Nothing is uploaded or submitted automatically, and no candidate is marked Lean-certified.</p>
  </div>;
}
