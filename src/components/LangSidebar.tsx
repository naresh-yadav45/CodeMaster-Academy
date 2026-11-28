import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Circle } from 'lucide-react';
import type { Lang } from '../data/types';
import { outline, flatOutline } from '../data/outline';
import { useStore } from '../store';

export default function LangSidebar({ lang, active }: { lang: Lang; active?: string }) {
  const { done } = useStore();
  const info = new Map(flatOutline(lang).map((o) => [o.title, o]));
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  return (
    <nav aria-label="Curriculum" className="text-sm">
      {outline[lang].map((g) => {
        const isClosed = closed[g.name] && !g.items.some((i) => info.get(i)?.slug === active);
        return (
          <div key={g.name} className="mb-1">
            <button className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left font-bold hover:bg-soft" aria-expanded={!isClosed} onClick={() => setClosed({ ...closed, [g.name]: !closed[g.name] })}>
              {g.name}<ChevronDown size={15} className={isClosed ? '-rotate-90' : ''} />
            </button>
            {!isClosed && <ul className="ml-1 border-l border-line pl-2">
              {g.items.map((t) => {
                const o = info.get(t)!; const isActive = o.slug === active; const isDone = done.includes(`${lang}/${o.slug}`);
                return (
                  <li key={t}><Link to={`/languages/${lang}/${o.slug}`} aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${isActive ? 'bg-brand-tint font-bold text-brand' : o.written ? 'text-ink hover:bg-soft' : 'text-slate-400 hover:bg-soft'}`}>
                    {isDone ? <CheckCircle2 size={14} className="shrink-0 text-ok" /> : <Circle size={14} className={`shrink-0 ${o.written ? 'text-slate-400' : 'text-slate-300'}`} />}
                    <span className="min-w-0 flex-1 truncate">{t}</span>
                  </Link></li>
                );
              })}
            </ul>}
          </div>
        );
      })}
      <p className="mt-3 px-2 text-xs text-muted">Dark text: lesson available. Grey: planned in the curriculum, not written yet.</p>
    </nav>
  );
}
