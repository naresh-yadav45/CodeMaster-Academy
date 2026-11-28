import { Link } from 'react-router-dom';
import { Github } from 'lucide-react';
import { langs } from '../data/langs';
import { allTopics } from '../data/topics';
import { flatOutline } from '../data/outline';
import { dsaTopics } from '../data/dsa';
import { debugEntries } from '../data/debug';
import { videos } from '../data/videos';
import { articles } from '../data/knowledge';
import { tools } from '../data/tools';
import { GITHUB } from '../components/Layout';
import { Empty, Page, PageHead } from '../components/shared';
import { VideoCard } from '../components/Video';
import { useStore } from '../store';

export function Resources() {
  const groups: [string, [string, string, string][]][] = [
    ['Official language documentation', langs.map((l) => [l.docsLabel, l.docs, l.name] as [string, string, string])],
    ['Practice and reference', [['Visualizers', '/visualizers', 'On this site'], ['Code playground', '/playground', 'On this site'], ['Debugging center', '/debugging', 'On this site'], ['Video courses', '/videos', 'On this site']]],
  ];
  return (
    <Page>
      <PageHead title="Resources" intro="Official references first. These are the sources the lessons follow." />
      {groups.map(([g, items]) => <section key={g} className="mb-8"><h2 className="mb-3 text-lg font-extrabold">{g}</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{items.map(([t, u, s]) => u.startsWith('http') ? <a key={u} href={u} target="_blank" rel="noreferrer" className="card p-4 hover:border-brand"><p className="font-bold">{t}</p><p className="text-sm text-muted">{s}</p></a> : <Link key={u} to={u} className="card p-4 hover:border-brand"><p className="font-bold">{t}</p><p className="text-sm text-muted">{s}</p></Link>)}</div></section>)}
    </Page>
  );
}

export function About() {
  const written = allTopics.length; const planned = langs.reduce((n, l) => n + flatOutline(l.id).length, 0);
  return (
    <Page>
      <PageHead title="About CodeMaster Academy" intro="A learning platform for six programming languages with verified examples, visual tools and a curated video library." />
      <div className="grid gap-6 md:grid-cols-2">
        <section className="card p-6"><h2 className="text-xl font-extrabold">Creator</h2><p className="mt-3 text-lg font-bold">Naresh Yadav</p><p className="text-sm text-muted">B.Tech 2nd Year Student</p><a href={GITHUB} target="_blank" rel="noreferrer" className="btn-primary mt-4"><Github size={16} /> github.com/naresh-yadav45</a><p className="mt-5 font-semibold">Designed &amp; Developed by Naresh Yadav</p></section>
        <section className="card p-6"><h2 className="text-xl font-extrabold">What is in here</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
            <li>{written} written language lessons of {planned} planned curriculum topics</li><li>{dsaTopics.length} DSA lessons with six-language implementations</li><li>{debugEntries.length} debugging entries with real error messages</li><li>{articles.length} knowledge-library articles</li><li>{tools.length} working developer tools</li><li>{videos.length} verified video resources</li></ul>
          <p className="mt-4 text-sm text-muted">Code examples are checked with the real compilers and interpreters by <code className="inline">npm run verify</code>.</p></section>
      </div>
    </Page>
  );
}

export function Learning() {
  const { bookmarks, done, recent, notes, vBookmarks, vDone, resetAll } = useStore();
  const linkFor = (k: string) => k.startsWith('dsa/') ? `/dsa/${k.slice(4)}` : `/languages/${k}`;
  const label = (k: string) => { const [l, s] = k.split('/'); return l === 'dsa' ? dsaTopics.find((d) => d.slug === s)?.title ?? k : `${l.toUpperCase()}: ${allTopics.find((t) => t.lang === l && t.slug === s)?.title ?? s}`; };
  const total = allTopics.length + dsaTopics.length;
  const mine = done.filter((k) => k.startsWith('dsa/') ? dsaTopics.some((d) => `dsa/${d.slug}` === k) : allTopics.some((t) => `${t.lang}/${t.slug}` === k));
  const List = ({ keys, empty }: { keys: string[]; empty: string }) => keys.length === 0 ? <Empty title={empty} /> : <ul className="grid gap-2 sm:grid-cols-2">{keys.map((k) => <li key={k}><Link className="card block px-4 py-3 text-sm font-semibold hover:border-brand" to={linkFor(k)}>{label(k)}</Link></li>)}</ul>;
  const nextUp = allTopics.find((t) => !done.includes(`${t.lang}/${t.slug}`));
  const vids = (ids: string[]) => ids.map((id) => videos.find((v) => v.id === id)).filter(Boolean);
  return (
    <Page>
      <PageHead title="My learning" intro="Progress, bookmarks, notes and recent activity. Stored only in this browser (localStorage); there is no account."><button className="btn-ghost" onClick={() => { if (window.confirm('Clear all progress, bookmarks and notes in this browser?')) resetAll(); }}>Clear my data</button></PageHead>
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="card p-5"><p className="text-sm text-muted">Overall progress</p><p className="mt-1 text-2xl font-extrabold">{mine.length} / {total}</p><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-brand" style={{ width: `${(mine.length / total) * 100}%` }} /></div></div>
        {langs.slice(0, 0).map(() => null)}
        <div className="card p-5"><p className="text-sm text-muted">Videos completed</p><p className="mt-1 text-2xl font-extrabold">{vDone.length}</p></div>
        <div className="card p-5"><p className="text-sm text-muted">Continue learning</p>{nextUp ? <Link className="mt-1 block font-bold text-brand" to={`/languages/${nextUp.lang}/${nextUp.slug}`}>{nextUp.lang.toUpperCase()}: {nextUp.title}</Link> : <p className="mt-1 font-bold">Everything written is complete.</p>}</div>
      </div>
      <h2 className="mb-3 text-lg font-extrabold">Progress by language</h2>
      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{langs.map((l) => { const t = allTopics.filter((x) => x.lang === l.id); const d = t.filter((x) => done.includes(`${l.id}/${x.slug}`)).length; return <Link key={l.id} to={`/languages/${l.id}`} className="card p-4"><p className="font-bold" style={{ color: l.color }}>{l.name}</p><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full" style={{ width: `${(d / t.length) * 100}%`, background: l.color }} /></div><p className="mt-1 text-xs text-muted">{d} of {t.length} written lessons</p></Link>; })}</div>
      <h2 className="mb-3 text-lg font-extrabold">Bookmarks</h2><List keys={bookmarks} empty="No bookmarks yet" /><div className="h-8" />
      <h2 className="mb-3 text-lg font-extrabold">Recently viewed</h2><List keys={recent} empty="Nothing viewed yet" /><div className="h-8" />
      <h2 className="mb-3 text-lg font-extrabold">Saved videos</h2>{vBookmarks.length === 0 ? <Empty title="No saved videos" /> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{vids(vBookmarks).map((v) => <VideoCard key={v!.id} v={v!} />)}</div>}<div className="h-8" />
      <h2 className="mb-3 text-lg font-extrabold">Notes</h2>{Object.keys(notes).length === 0 ? <Empty title="No notes yet" hint="Write notes at the bottom of a lesson." /> : <div className="space-y-3">{Object.entries(notes).map(([k, n]) => <div key={k} className="card p-4"><Link className="font-bold text-brand" to={linkFor(k)}>{label(k)}</Link><p className="mt-1 whitespace-pre-wrap text-sm text-muted">{n}</p></div>)}</div>}
    </Page>
  );
}
