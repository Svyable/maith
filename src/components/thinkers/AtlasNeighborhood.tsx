import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ATLAS_NODE_MAP, ATLAS_SOURCE_MAP, getAtlasNeighborhood } from '@/config/mathematical-atlas';
import type { AtlasId } from '@/domain/atlas/model';

export default function AtlasNeighborhood({ thinkerSlug }: { thinkerSlug: string }) {
  const center: AtlasId = `thinker:${thinkerSlug}`;
  const [selection, setSelection] = useState<AtlasId | null>(null);
  const focus = selection && ATLAS_NODE_MAP.has(selection) ? selection : center;
  const edges = getAtlasNeighborhood(focus);
  if (!ATLAS_NODE_MAP.has(center) || edges.length === 0) return null;
  const node = ATLAS_NODE_MAP.get(focus)!;
  return (
    <section aria-label="Mathematical Atlas" className="rounded-2xl border border-primary/25 bg-card/70 p-5 space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-primary">Knowledge graph · pilot</p>
        <h2 className="font-display text-xl font-bold">Mathematical Atlas</h2>
        <p className="mt-2 text-sm text-muted-foreground">Follow reviewed mathematical relationships. Select any node to explore its neighborhood.</p>
      </div>
      <div className="rounded-xl border border-primary/30 bg-background/60 p-3">
        <div className="flex items-start justify-between gap-2">
          <div><p className="text-xs text-muted-foreground">{node.kind}</p><p className="font-semibold">{node.label}</p></div>
          {focus !== center && <button type="button" className="text-xs underline" onClick={() => setSelection(null)}>Reset</button>}
        </div>
        {node.description && <p className="mt-1 text-sm">{node.description}</p>}
      </div>
      <div className="grid gap-3">
        {edges.map(edge => {
          const from = ATLAS_NODE_MAP.get(edge.from)!;
          const to = ATLAS_NODE_MAP.get(edge.to)!;
          return <article key={edge.id} className="rounded-xl border border-border p-3 space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              {[from, to].map((item, index) => <span key={item.id} className="contents">
                {index === 1 && <span className="text-xs text-muted-foreground">→ {edge.relation.replaceAll('_', ' ')} →</span>}
                <button type="button" onClick={() => setSelection(item.id)} className="rounded-lg border border-primary/25 px-2 py-1 font-medium hover:bg-muted">{item.label}</button>
              </span>)}
            </div>
            <p className="text-sm text-muted-foreground">{edge.rationale}</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
              {[from, to].filter(item => item.path).map(item => <Link key={item.id} to={item.path!} className="text-primary underline">Open {item.label}</Link>)}
              {edge.sourceIds.map(id => { const source = ATLAS_SOURCE_MAP.get(id)!; return <a key={id} href={source.url} target="_blank" rel="noreferrer" className="text-muted-foreground underline">{source.title} ↗</a>; })}
            </div>
          </article>;
        })}
      </div>
    </section>
  );
}
