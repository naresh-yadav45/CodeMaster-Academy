import { Link } from 'react-router-dom';
import { langs } from '../data/langs';
import { topicsFor } from '../data/topics';
import { flatOutline } from '../data/outline';
import { useStore } from '../store';
import { Page, PageHead } from '../components/shared';

export default function Languages() {
  const { done } = useStore();
  return (
    <Page>
      <PageHead title="Programming languages" intro="Six languages, each with its own curriculum, sidebar, lessons and progress tracking. The curriculum lists every planned topic; lessons marked as written are complete and every code example in them has been run." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {langs.map((l) => {
          const written = topicsFor(l.id); const total = flatOutline(l.id).length; const d = written.filter((t) => done.includes(`${l.id}/${t.slug}`)).length;
          return (
            <Link key={l.id} to={`/languages/${l.id}`} className="card flex flex-col gap-3 p-5 transition-colors hover:border-brand">
              <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-md font-mono text-sm font-bold text-white" style={{ background: l.color }}>{l.short}</span><div><h2 className="font-extrabold">{l.name}</h2><p className="text-xs font-semibold" style={{ color: l.color }}>{l.tagline}</p></div></div>
              <p className="text-sm text-muted">{l.blurb}</p>
              <div className="mt-auto"><div className="h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full" style={{ width: `${written.length ? (d / written.length) * 100 : 0}%`, background: l.color }} /></div>
                <p className="mt-1.5 text-xs text-muted">{written.length} lessons written · {total} topics in the curriculum · {d} completed</p></div>
            </Link>
          );
        })}
      </div>
    </Page>
  );
}
