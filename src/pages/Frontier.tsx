import { lazy, Suspense, useMemo, useState } from 'react';
const ProofMap = lazy(() => import('@/components/frontier/ProofMap'));
const DescentLesson = lazy(() => import('@/components/frontier/DescentLesson'));
import { Link } from 'react-router-dom';
import { SiteShell } from '@/components/layout/SiteShell';
import { APP_PATHS } from '@/config/site-navigation';
import { COLLATZ_DOSSIER, PRINCIPIA_COMMIT } from '@/config/frontier';
import { observeComparison, comparisonArtifact, firstDescent, FRONTIER_STEP_CAP, verifyObservation, MAX_OBSERVATION_BYTES } from '@/domain/frontier/collatz';

const labels = { 'established-result': 'Established result', 'kernel-certified': 'Lean-certified partial result', 'source-inspected': 'Source inspected · not independently certified', 'open-obligation': 'Open obligation', 'research-link': 'Research repository' };
export default function Frontier() {
  const [family, setFamily] = useState<'profile214' | 'normal' | 'adjacent'>('profile214');
  const [parameter, setParameter] = useState('0');
  const [replay, setReplay] = useState('');
  const [replaying,setReplaying] = useState(false);
  async function replayFile(file: File) {
    setReplaying(true);setReplay('');
    try {
      if(file.size>MAX_OBSERVATION_BYTES){setReplay('Rejected: file exceeds 2 MB.');return;}
      const result=verifyObservation(JSON.parse(await file.text()));
      setReplay(result.valid ? 'Replay matched: '+result.steps+' exact transitions and all observation metadata. This is not a conjecture proof.' : 'Rejected: '+result.reason);
    } catch {setReplay('Rejected: could not read a valid JSON file.');}
    finally {setReplaying(false);}
  }
  const experiment = useMemo(() => {
    if (!/^\d{1,9}$/.test(parameter)) return null;
    return observeComparison(family, BigInt(parameter));
  }, [family,parameter]);
  function downloadObservation() {
    if (!experiment) return;
    const artifact = comparisonArtifact(experiment);
    const url = URL.createObjectURL(new Blob([JSON.stringify(artifact,null,2)], {type:'application/json'}));
    const anchor = document.createElement('a');
    anchor.href=url; anchor.download='collatz-'+experiment.family+'-'+experiment.k.toString()+'.json';
    anchor.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <SiteShell><main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 py-6 space-y-6">
    <nav className="text-xs text-muted-foreground"><Link to={APP_PATHS.learn} className="underline">Practice Library</Link> / Frontier Atlas</nav>
    <header className="rounded-3xl border border-primary/30 bg-card p-6 space-y-3">
      <p className="text-xs font-bold uppercase tracking-widest text-primary">Frontier 001 · Number theory</p>
      <h1 className="font-display text-3xl font-bold">{COLLATZ_DOSSIER.title}</h1>
      <p className="text-sm font-semibold text-amber-500">Open problem · research snapshot {COLLATZ_DOSSIER.reviewedAt}</p>
      <p>{COLLATZ_DOSSIER.statement}</p>
      <p className="font-mono text-sm">Even n → n / 2 · Odd n → 3n + 1</p>
      <p className="text-sm text-muted-foreground">Frontier is about unresolved mathematics, not simply harder quiz questions.</p>
    </header>
    <Suspense fallback={null}><ProofMap /></Suspense>
    <section aria-label="Collatz orbit laboratory" className="rounded-2xl border border-border bg-card p-5 space-y-4">
      <h2 className="text-xl font-bold">Orbit laboratory</h2>
      <p className="text-sm text-muted-foreground">Compare two exact integer trajectories using the ordinary map. Each run stops at 1 or after {FRONTIER_STEP_CAP.toLocaleString('en-US')} steps.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">Comparison family<select className="mt-1 block w-full bg-background border rounded-lg p-2" value={family} onChange={e => setFamily(e.target.value as typeof family)}>
          <option value="profile214">Profile (2;1,4)</option><option value="normal">Normal form</option><option value="adjacent">Adjacent integers (conditional reduction)</option>
        </select></label>
        <label className="text-sm">Nonnegative parameter k or j<input className="mt-1 block w-full bg-background border rounded-lg p-2" inputMode="numeric" value={parameter} onChange={e=>setParameter(e.target.value)} maxLength={9}/></label>
      </div>
      {experiment ? <>
        <div className="grid gap-2 sm:grid-cols-2">{[[experiment.a, experiment.left],[experiment.b, experiment.right]].map(([start,orbit],i)=>{
          const n = start as bigint; const o = orbit as typeof experiment.left;
          return <div key={i} className="rounded-xl border border-border p-3"><p className="text-xs text-muted-foreground">Start</p><p className="font-mono text-lg break-all">{n.toString()}</p><p className="text-sm">{o.values.length-1} steps · {o.reachedOne ? 'reached 1' : 'step cap reached'}</p><p className="text-xs break-all">Peak: {o.peak.toString()}</p><p className="text-xs">First descent below start: {firstDescent(o) ?? 'not observed'}</p><p className="mt-2 text-xs break-all">{o.values.slice(0,18).map(String).join(' → ')}{o.values.length>18?' → …':''}</p></div>;
        })}</div>
        <p role="status" className="text-sm font-medium">{experiment.meeting ? 'Observed common point: '+experiment.meeting.value.toString()+' (left step '+experiment.meeting.leftSteps+', right step '+experiment.meeting.rightSteps+')' : 'No common point found within these step bounds.'}</p>
        {experiment.meeting?.value===1n && <p className="text-xs text-muted-foreground">The reported meeting is 1. It gives no earlier common point in the observed prefixes.</p>}
        <button type="button" className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/10" onClick={downloadObservation}>Download exact observation (JSON)</button>
      </> : <p role="status">Enter an integer from 0 to 999,999,999.</p>}
      <p className="text-xs text-muted-foreground">An observed meeting proves coalescence for this pair only. No finite experiment certifies the universal conjecture. The adjacent family is relevant only with its stated smaller-parent hypothesis.</p>
    </section>
    <section className="rounded-2xl border border-border bg-card p-5 space-y-3"><h2 className="text-xl font-bold">Replay an observation</h2><p className="text-sm text-muted-foreground">Open a previously downloaded JSON artifact to recompute both trajectories and verify every recorded field locally. The file stays on this device. Supports version 1 artifacts up to 2 MB, parameters up to 100 digits and at most 10,000 steps per orbit.</p><label className="block text-sm font-semibold">Observation JSON<input type="file" accept=".json,application/json" disabled={replaying} className="mt-2 block w-full text-sm" onChange={e=>{const file=e.currentTarget.files?.[0];e.currentTarget.value='';if(file)void replayFile(file);}}/></label><p role="status" className="text-sm break-words">{replaying?'Recomputing…':replay}</p></section>
    <Suspense fallback={null}><DescentLesson /></Suspense>
    <section className="space-y-3"><h2 className="text-xl font-bold">Research dossier</h2><p className="text-xs text-muted-foreground break-all">Pinned Principia commit: {PRINCIPIA_COMMIT} · <a className="underline" href="https://github.com/PrincipiaMathOrg/collatz-low-clocks/pull/8">sync PR #8</a></p>
      {COLLATZ_DOSSIER.claims.map(claim=><article key={claim.id} className="rounded-2xl border border-border bg-card p-4 space-y-2"><p className="text-xs font-semibold text-primary">{labels[claim.status]}</p><h3 className="font-semibold">{claim.title}</h3><p className="text-sm">{claim.statement}</p><p className="text-sm text-muted-foreground">{claim.limit}</p><a className="text-sm underline text-primary" href={claim.source} target="_blank" rel="noreferrer">{claim.sourceLabel} ↗</a></article>)}
    </section>
  </main></SiteShell>;
}
