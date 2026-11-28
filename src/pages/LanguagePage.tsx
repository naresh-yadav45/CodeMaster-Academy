import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { langById } from '../data/langs';
import { topicsFor } from '../data/topics';
import { flatOutline } from '../data/outline';
import type { Lang, Level } from '../data/types';
import { videos } from '../data/videos';
import LangSidebar from '../components/LangSidebar';
import { VideoCard } from '../components/Video';
import { Code, Empty, LevelBadge, Page } from '../components/shared';
import { useStore } from '../store';

export default function LanguagePage() {
  const { lang } = useParams(); const meta = langById[lang as Lang];
  const { done, recent } = useStore(); const [path, setPath] = useState<Level>('Beginner'); const [side, setSide] = useState(false);
  if (!meta) return <Page><Empty title="Language not found" hint="Choose one from the Programming Languages page." /></Page>;
  const written = topicsFor(meta.id); const flat = flatOutline(meta.id);
  const doneCount = written.filter((t) => done.includes(`${meta.id}/${t.slug}`)).length;
  const next = written.find((t) => !done.includes(`${meta.id}/${t.slug}`));
  const lastViewed = recent.find((r) => r.startsWith(meta.id + '/'));
  const inPath = flat.filter((o) => o.level === path);
  const vids = videos.filter((v) => v.lang === meta.id).slice(0, 3);
  return (
    <Page wide>
      <div className="grid gap-8 lg:grid-cols-[270px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto lg:pr-2">
          <button className="btn-ghost mb-3 w-full lg:hidden" onClick={() => setSide(!side)} aria-expanded={side}>{side ? 'Hide' : 'Show'} curriculum</button>
          <div className={side ? '' : 'hidden lg:block'}><LangSidebar lang={meta.id} /></div>
        </aside>
        <div className="min-w-0">
          <div className="mb-6 border-b border-line pb-6">
            <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-md font-mono text-sm font-bold text-white" style={{ background: meta.color }}>{meta.short}</span><div><h1 className="text-3xl font-extrabold tracking-tight">{meta.name}</h1><p className="text-sm font-semibold" style={{ color: meta.color }}>{meta.tagline}</p></div></div>
            <p className="mt-4 max-w-2xl text-muted">{meta.blurb}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {next && <Link className="btn-primary" to={`/languages/${meta.id}/${next.slug}`}>{doneCount ? 'Continue learning' : 'Start learning'}: {next.title}</Link>}
              {lastViewed && <Link className="btn-ghost" to={`/languages/${lastViewed}`}>Resume last viewed</Link>}
              <a className="btn-ghost" href={meta.docs} target="_blank" rel="noreferrer">{meta.docsLabel}</a>
            </div>
            <div className="mt-5 max-w-md"><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full" style={{ width: `${written.length ? (doneCount / written.length) * 100 : 0}%`, background: meta.color }} /></div><p className="mt-1.5 text-xs text-muted">{doneCount} of {written.length} written lessons completed · {flat.length} topics planned</p></div>
          </div>
          <section className="mb-8 grid gap-4 md:grid-cols-2">
            <div className="card p-5"><h2 className="font-bold">Set up</h2><p className="mt-2 text-sm text-muted">{meta.install}</p><p className="mt-2 text-sm text-muted">{meta.version}</p></div>
            <div><Code lang="text" title="Run a program" code={meta.run} /></div>
          </section>
          <section className="mb-8">
            <h2 className="h2 mb-3">Learning paths</h2>
            <div role="tablist" className="mb-4 flex gap-2">{(['Beginner', 'Intermediate', 'Advanced'] as Level[]).map((l) => <button key={l} role="tab" aria-selected={path === l} onClick={() => setPath(l)} className={`chip ${path === l ? 'chip-on' : ''}`}>{l} path</button>)}</div>
            <ol className="card divide-y divide-line">
              {inPath.map((o, i) => (
                <li key={o.title}><Link to={`/languages/${meta.id}/${o.slug}`} className="flex items-center gap-3 px-4 py-3 hover:bg-soft">
                  <span className="w-6 text-xs font-bold text-slate-400">{i + 1}</span><span className={`flex-1 text-sm font-semibold ${o.written ? '' : 'text-slate-400'}`}>{o.title}</span>
                  {done.includes(`${meta.id}/${o.slug}`) ? <span className="text-xs font-bold text-ok">Completed</span> : o.written ? <span className="text-xs font-bold text-brand">Available</span> : <span className="text-xs text-slate-400">Planned</span>}
                </Link></li>
              ))}
            </ol>
            <p className="mt-2 text-xs text-muted">Each lesson lists its prerequisites; the order above follows the curriculum.</p>
          </section>
          {vids.length > 0 && <section><h2 className="h2 mb-3">Video lectures</h2><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{vids.map((v) => <VideoCard key={v.id} v={v} />)}</div><Link className="mt-3 inline-block text-sm font-semibold text-brand" to="/videos">All video courses</Link></section>}
          <p className="mt-8 flex items-center gap-2 text-sm text-muted"><LevelBadge level="Beginner" /> Levels are guidance, not gates.</p>
        </div>
      </div>
    </Page>
  );
}
