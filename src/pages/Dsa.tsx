import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { dsaOutline, dsaTopics } from '../data/dsa';
import { langs, langById } from '../data/langs';
import type { Lang } from '../data/types';
import { Code, Empty, LevelBadge, Output, Page, PageHead } from '../components/shared';
import { VideoCard } from '../components/Video';
import { videos } from '../data/videos';
import { useStore } from '../store';

export function Dsa() {
  const { done } = useStore();
  const byTitle = new Map(dsaTopics.map((d) => [d.title.toLowerCase(), d]));
  return (
    <Page>
      <PageHead title="Data Structures & Algorithms" intro="A language-independent learning center. Each written topic has intuition, pseudocode, complexity analysis, a visual link and verified implementations in all six languages." />
      <div className="mb-8 flex flex-wrap gap-2"><Link to="/visualizers" className="btn-primary">Open visualizers</Link><Link to="/compare" className="btn-ghost">Compare languages</Link></div>
      {dsaOutline.map(([group, items]) => (
        <section key={group} className="mb-8"><h2 className="mb-3 text-lg font-extrabold">{group}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((title) => { const d = byTitle.get(title.toLowerCase()); return d ? (
              <Link key={title} to={`/dsa/${d.slug}`} className="card p-4 transition-colors hover:border-brand"><div className="flex items-start justify-between gap-2"><span className="font-bold">{title}</span><LevelBadge level={d.level} /></div><p className="mt-1.5 line-clamp-2 text-sm text-muted">{d.concept}</p><p className="mt-2 text-xs font-bold text-brand">{done.includes(`dsa/${d.slug}`) ? 'Completed' : 'Lesson available'} · 6 languages</p></Link>
            ) : <div key={title} className="rounded-lg border border-dashed border-line p-4"><span className="font-semibold text-slate-400">{title}</span><p className="mt-1 text-xs text-slate-400">Planned. Not written yet.</p></div>; })}
          </div>
        </section>
      ))}
    </Page>
  );
}

export function DsaTopic() {
  const { slug } = useParams(); const d = dsaTopics.find((x) => x.slug === slug);
  const { done, toggleDone, markViewed } = useStore(); const [lang, setLang] = useState<Lang>('python');
  useEffect(() => { if (d) markViewed(`dsa/${d.slug}`); }, [d?.slug]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!d) return <Page><Empty title="DSA topic not found" /></Page>;
  const impl = d.impl?.find((i) => i.lang === lang);
  const vids = videos.filter((v) => v.dsa);
  const H = ({ children }: { children: string }) => <h2 className="mb-2 mt-8 text-xl font-extrabold">{children}</h2>;
  return (
    <Page>
      <nav className="mb-3 text-sm text-muted"><Link className="hover:text-brand" to="/dsa">DSA</Link> / {d.group}</nav>
      <div className="flex flex-wrap items-center gap-3"><h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{d.title}</h1><LevelBadge level={d.level} /></div>
      <button onClick={() => toggleDone(`dsa/${d.slug}`)} aria-pressed={done.includes(`dsa/${d.slug}`)} className={`btn-ghost mt-4 ${done.includes(`dsa/${d.slug}`) ? '!border-ok !text-ok' : ''}`}>{done.includes(`dsa/${d.slug}`) ? 'Completed' : 'Mark as complete'}</button>
      <H>Concept</H><p className="max-w-3xl leading-relaxed text-muted">{d.concept}</p>
      <H>Algorithm intuition</H><p className="max-w-3xl leading-relaxed text-muted">{d.intuition}</p>
      <H>Pseudocode</H><Code lang="text" title="pseudocode (not a real language)" code={d.pseudo} />
      <H>Complexity analysis</H>
      <div className="table-wrap"><table><tbody><tr><td className="font-bold text-ink">Time</td><td>{d.time}</td></tr><tr><td className="font-bold text-ink">Space</td><td>{d.space}</td></tr><tr><td className="font-bold text-ink">Note</td><td>{d.complexityNote}</td></tr></tbody></table></div>
      {d.viz && <><H>Visual representation</H><Link className="btn-primary" to={d.viz === 'stack' ? '/visualizers/structures' : `/visualizers/algorithms?a=${d.viz}`}>Watch it step by step</Link></>}
      {d.impl && <>
        <H>Implementation</H>
        <div role="tablist" className="mb-3 flex flex-wrap gap-2">{langs.map((l) => <button key={l.id} role="tab" aria-selected={lang === l.id} onClick={() => setLang(l.id)} className={`chip ${lang === l.id ? 'chip-on' : ''}`}>{l.short}</button>)}</div>
        {impl && <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]"><Code code={impl.code} lang={impl.lang} title={`${langById[impl.lang].short} (${langById[impl.lang].version})`} /><div className="space-y-3"><Output text={d.out ?? ''} label="Output (same in all six)" /><p className="text-xs text-muted">Every implementation was compiled/run with the real toolchain and produced this output.</p><Link to={`/playground?ex=dsa:${d.slug}:${impl.lang}`} className="btn-ghost">Open in playground</Link></div></div>}
      </>}
      <H>Practical examples</H><p className="max-w-3xl text-muted">Open the Compare Languages page to see this algorithm side by side with differences in syntax and behavior between languages.</p>
      <Link className="mt-3 inline-block text-sm font-semibold text-brand" to={`/compare?c=${d.slug === 'bubble-sort' ? 'sorting' : d.slug === 'linear-search' ? 'searching' : d.slug === 'recursion' ? 'recursion' : 'arrays'}`}>Compare implementations</Link>
      <H>Common mistakes</H><ul className="list-disc space-y-1.5 pl-5 text-muted">{d.mistakes.map((m) => <li key={m}>{m}</li>)}</ul>
      {vids.length > 0 && <><H>Learn Through Video Lectures</H><div className="grid gap-4 sm:grid-cols-2">{vids.map((v) => <VideoCard key={v.id} v={v} />)}</div></>}
    </Page>
  );
}
