import { Compass, ArrowUpRight } from 'lucide-react';
import { EXPEDITION_START_URL, INFINITY_EXPEDITION_URL, UNIVERSE_URL, relatedExperiments } from '@/config/atlas-exploration';

export function AtlasExpeditionCard(){
  return <aside aria-label="Geek to Me mathematical expedition" className="rounded-2xl border border-primary/30 bg-card p-5 text-left">
    <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-primary"><Compass className="h-4 w-4" aria-hidden="true"/> GEEK TO ME · GUIDED EXPEDITION</p>
    <h2 className="mt-2 text-xl font-display font-bold text-foreground">From rotation to randomness</h2>
    <p className="mt-2 text-sm text-muted-foreground">Six experiments: from the complex plane to Fourier waves, heat diffusion and Brownian motion. Explore the connections before testing your understanding.</p>
    <a className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground" href={EXPEDITION_START_URL}>Begin expedition <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a><a className="ml-2 mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-primary/30 px-4 py-2 text-sm font-semibold text-primary" href={UNIVERSE_URL}>Explore the knowledge graph <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
    <div className="mt-4 border-t border-border pt-4"><h3 className="font-semibold">Integers and infinity</h3><p className="mt-1 text-sm text-muted-foreground">Explore exact arithmetic and greatest common divisors in the Atlas.</p><a href={INFINITY_EXPEDITION_URL} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline">Explore integer arithmetic <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a></div>
  </aside>;
}
export function AtlasResultsCard({ topicBreakdown }: { topicBreakdown: Parameters<typeof relatedExperiments>[0] }){
  const experiments=relatedExperiments(topicBreakdown);
  if (!experiments.length) return null;
  return <section aria-label="Related visual explorations" className="rounded-2xl border border-primary/30 bg-card p-4 text-left">
    <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-primary"><Compass className="h-4 w-4" aria-hidden="true"/> GEEK TO ME · CONTINUE EXPLORING</p>
    <h3 className="mt-2 font-display text-lg font-bold">See the mathematics behind your practice</h3>
    <p className="mt-1 text-xs text-muted-foreground">Related experiments for topics you answered in this round, not a diagnosis of individual mistakes.</p>
    <div className="mt-3 space-y-2">{experiments.map(item=><article key={item.topic} className="rounded-xl border border-border p-3">
      <strong className="text-sm">{item.title}</strong>
      <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
      <p className="mt-2 text-xs font-mono text-primary">{item.correct}/{item.total} correct in related topic this round</p>
      <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-primary"><a className="underline underline-offset-4" href={item.href}>Run experiment ↗</a><a className="underline underline-offset-4" href={item.graphHref}>Explore connections ↗</a><a className="underline underline-offset-4" href={item.readingHref}>Read related sources ↗</a></div>
    </article>)}</div>
    <p className="mt-3 text-xs text-muted-foreground">Links do not transfer scores or account information.</p>
  </section>;
}
