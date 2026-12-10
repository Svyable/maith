import { useMemo, useState } from 'react';
import { DESCENT_ROWS, DESCENT_SOURCE } from '@/config/frontier-descent';
import { DESCENT_QUESTIONS, replayDescent } from '@/domain/frontier/descent';
import DescentDiscovery from './DescentDiscovery';

export default function DescentLesson() {
  const [index,setIndex] = useState(0);
  const [answers,setAnswers] = useState<Record<number,number>>({});
  const row=DESCENT_ROWS[index];
  const replay=useMemo(()=>replayDescent(row),[row]);
  const correct=DESCENT_QUESTIONS.filter((q,i)=>answers[i]===q.correct).length;
  return <section aria-label="Certified descent lesson" className="rounded-2xl border border-primary/30 bg-card p-5 space-y-5">
    <header className="space-y-2">
      <p className="text-xs font-bold uppercase tracking-widest text-primary">Research to practice · Lean-certified partial result</p>
      <h2 className="text-xl font-bold">Pay both ends: a proof laboratory</h2>
      <p className="text-sm">222 individual arithmetic certificates and one general conditional comparison theorem passed the Lean kernel and transitive axiom audit. Explore a certificate, then test what it actually proves.</p>
      <p className="text-sm text-muted-foreground">The shortcut map sends an odd n to (3n+1)/2. These clocks are not the ordinary orbit laboratory’s clocks.</p>
      <div className="flex flex-wrap gap-3 text-sm"><a href={DESCENT_SOURCE.proof} className="underline text-primary" target="_blank" rel="noreferrer">Pinned Lean source</a><a href={DESCENT_SOURCE.audit} className="underline text-primary" target="_blank" rel="noreferrer">Kernel and axiom audit</a></div>
    </header>
    <label className="block text-sm font-medium">Choose one of the 222 certified rows<select className="mt-2 block w-full rounded-lg border bg-background p-2" value={index} onChange={e=>setIndex(Number(e.target.value))}>{DESCENT_ROWS.map((r,i)=><option key={r[0]} value={i}>j = {r[0]} · B = {r[1]}</option>)}</select></label>
    <p className="font-mono text-sm break-words">Paid interval: 1 ≤ x ≤ {replay.bound.toString()} (floor(B / 196609))</p>
    <div className="grid gap-3 sm:grid-cols-2">{[{title:'Left arm',values:replay.left},{title:'Right arm',values:replay.right}].map(arm=><div className="rounded-xl border border-border p-3" key={arm.title}><p className="font-semibold">{arm.title}</p><p className="text-sm break-all">{arm.values[0].toString()} → {arm.values[arm.values.length-1].toString()} · {arm.values.length-1} shortcut steps</p><details className="mt-2"><summary className="text-xs cursor-pointer">Exact trajectory</summary><p className="mt-2 text-xs break-all">{arm.values.map(String).join(' → ')}</p></details></div>)}</div>
    <p role="status" className="font-semibold text-sm">{replay.valid?'Exact local replay matches both certified endpoints and bounds.':'Certificate replay mismatch.'}</p>
    <p className="text-sm text-muted-foreground">If P is shortcut-invariant and all positive labels in the paid interval agree with P(1), then P(B) ↔ P(1) ↔ P(9B−1). The conditional theorem is certified; the paid-interval premise must still be established when applying it.</p>
    <div className="space-y-4"><div className="flex items-center justify-between"><h3 className="font-bold">Research literacy challenge</h3><span className="text-sm">{correct}/{DESCENT_QUESTIONS.length} correct</span></div>
      {DESCENT_QUESTIONS.map((q,i)=><fieldset key={q.prompt} className="rounded-xl border border-border p-3 space-y-2"><legend className="px-1 text-sm font-semibold">{i+1}. {q.prompt}</legend>{q.options.map((option,j)=><label className="flex gap-2 items-start text-sm cursor-pointer" key={option}><input className="mt-1" type="radio" name={'descent-q-'+i} checked={answers[i]===j} onChange={()=>setAnswers(prev=>({...prev,[i]:j}))}/><span>{option}</span></label>)}{answers[i]!==undefined&&<p role="status" className="text-sm">{answers[i]===q.correct?'Correct. ':'Try again. '}{q.explanation}</p>}</fieldset>)}
      <button type="button" onClick={()=>setAnswers({})} className="rounded-lg border px-3 py-2 text-sm">Reset challenge</button>
    </div>
    <DescentDiscovery />
    <p className="text-xs text-muted-foreground">Research boundary: no proof of exhaustive sparse residual coverage, no uniform clock bound, and no proof of the full Collatz conjecture. Results are local practice, not stored mastery evidence.</p>
  </section>;
}
