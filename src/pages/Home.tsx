import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Github } from 'lucide-react';
import { langs } from '../data/langs';
import { allTopics } from '../data/topics';
import { flatOutline } from '../data/outline';
import { dsaTopics } from '../data/dsa';
import { videos } from '../data/videos';
import { tools } from '../data/tools';
import { debugEntries } from '../data/debug';
import { VideoCard } from '../components/Video';
import { Code, Page } from '../components/shared';
import { GITHUB } from '../components/Layout';

const Flow = lazy(() => import('../visualizers/Flow'));

export default function Home() {
  const featured = videos.filter((v) => ['KJgsSFOSQv0', 'eWRfhZUzrAc', 'A74TOX803D0', 'SpwzRDUQ1GI'].includes(v.id));
  const planned = langs.reduce((n, l) => n + flatOutline(l.id).length, 0);
  const sorting = dsaTopics.find((d) => d.slug === 'bubble-sort')!.impl!.find((i) => i.lang === 'python')!;
  return (
    <>
      <section className="border-b border-line">
        <Page wide>
          <div className="grid items-start gap-10 py-4 lg:grid-cols-[1fr_1.15fr]">
            <div className="pt-4">
              <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">Master Programming. Understand Every Line of Code.</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">Explore six programming languages, visualize algorithms, experiment with code, and build strong computer science fundamentals — all in one place.</p>
              <div className="mt-7 flex flex-wrap gap-3"><Link to="/languages" className="btn-primary">Start Learning <ArrowRight size={16} /></Link><Link to="/languages" className="btn-ghost">Explore Programming Languages</Link></div>
              <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 text-sm"><div><dt className="text-muted">Lessons written</dt><dd className="text-2xl font-extrabold">{allTopics.length}</dd></div><div><dt className="text-muted">Curriculum topics</dt><dd className="text-2xl font-extrabold">{planned}</dd></div><div><dt className="text-muted">Video resources</dt><dd className="text-2xl font-extrabold">{videos.length}</dd></div></dl>
            </div>
            <div className="card p-4 sm:p-5"><p className="mb-3 text-sm font-bold">Try it: step through real code</p><Suspense fallback={<p className="text-muted">Loading…</p>}><Flow /></Suspense></div>
          </div>
        </Page>
      </section>

      <Page wide>
        <h2 className="h2">Six languages, one platform</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{langs.map((l) => <Link key={l.id} to={`/languages/${l.id}`} className="card flex gap-4 p-5 transition-colors hover:border-brand"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-md font-mono text-sm font-bold text-white" style={{ background: l.color }}>{l.short}</span><span><span className="block font-extrabold">{l.name}</span><span className="mt-1 block text-sm text-muted">{l.blurb}</span></span></Link>)}</div>
      </Page>

      <section className="bg-soft"><Page wide>
        <h2 className="h2">Interactive learning tools</h2><p className="mt-2 max-w-2xl text-muted">Five visualizers that show what code does while it runs.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{[['flow', 'Execution flow'], ['structures', 'Data structures'], ['algorithms', 'Algorithms'], ['memory', 'Memory'], ['oop', 'OOP']].map(([id, n]) => <Link key={id} to={`/visualizers/${id}`} className="card p-4 font-bold transition-colors hover:border-brand">{n}</Link>)}</div>
      </Page></section>

      <Page wide>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div><h2 className="h2">Data structures & algorithms</h2><p className="mt-3 text-muted">Concept, intuition, pseudocode, complexity and implementations in all six languages for each written topic. Every implementation was compiled or run for real.</p><div className="mt-5 flex gap-3"><Link className="btn-primary" to="/dsa">Open the DSA center</Link><Link className="btn-ghost" to="/visualizers/algorithms">Algorithm visualizer</Link></div></div>
          <Code code={sorting.code} lang="python" title="Bubble sort in Python (verified output: 1 2 4 5 8)" />
        </div>
      </Page>

      <section className="bg-soft"><Page wide>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="card p-6"><h3 className="text-lg font-extrabold">Code playground</h3><p className="mt-2 text-sm text-muted">Run JavaScript and TypeScript in a sandboxed iframe. C, C++, Java and Python show recorded, verified output; the Run button is honestly disabled for them.</p><Link to="/playground" className="mt-4 inline-block font-semibold text-brand">Open the playground</Link></div>
          <div className="card p-6"><h3 className="text-lg font-extrabold">Compare languages</h3><p className="mt-2 text-sm text-muted">The same concept side by side in six languages, with real output and the differences explained.</p><Link to="/compare" className="mt-4 inline-block font-semibold text-brand">Compare now</Link></div>
          <div className="card p-6"><h3 className="text-lg font-extrabold">Debugging center</h3><p className="mt-2 text-sm text-muted">{debugEntries.length} common errors with the real messages from real compilers and interpreters.</p><Link to="/debugging" className="mt-4 inline-block font-semibold text-brand">Fix an error</Link></div>
        </div>
      </Page></section>

      <Page wide>
        <h2 className="h2">Developer toolkit</h2><p className="mt-2 text-muted">{tools.length} utilities that run in your browser and send nothing anywhere.</p>
        <div className="mt-6 flex flex-wrap gap-2">{tools.map((t) => <Link key={t.id} to={`/toolkit/${t.id}`} className="chip">{t.name}</Link>)}</div>
      </Page>

      <section className="bg-soft"><Page wide>
        <h2 className="h2">Learning paths</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">{[['Beginner', 'Syntax, control flow, functions and your first programs.'], ['Intermediate', 'Memory, objects, collections and asynchronous code.'], ['Advanced', 'Internals, concurrency, modern language features.']].map(([l, d]) => <Link key={l} to="/languages" className="card p-5 transition-colors hover:border-brand"><p className="font-extrabold">{l} path</p><p className="mt-1 text-sm text-muted">{d}</p><p className="mt-2 text-xs text-muted">Available for every language, with completion tracking.</p></Link>)}</div>
      </Page></section>

      <Page wide>
        <h2 className="h2">Why learn here</h2>
        <ul className="mt-5 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">{[['Verified code', 'Every example is run with the real toolchain by npm run verify.'], ['Honest about gaps', 'Planned lessons are labeled as not written yet, never faked.'], ['See the logic', 'Visualizers show state at every step.'], ['Free to try', 'No account. Progress stays in your browser.']].map(([t, d]) => <li key={t} className="card p-5"><p className="font-extrabold">{t}</p><p className="mt-1 text-muted">{d}</p></li>)}</ul>
      </Page>

      <section className="bg-soft"><Page wide>
        <div className="flex items-end justify-between"><h2 className="h2">Featured video courses</h2><Link to="/videos" className="text-sm font-semibold text-brand">All videos</Link></div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{featured.map((v) => <VideoCard key={v.id} v={v} />)}</div>
      </Page></section>

      <Page wide>
        <div className="card flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center"><div><h2 className="text-xl font-extrabold">Designed &amp; Developed by Naresh Yadav</h2><p className="text-sm text-muted">B.Tech 2nd Year Student</p></div><a className="btn-primary" href={GITHUB} target="_blank" rel="noreferrer"><Github size={16} />github.com/naresh-yadav45</a></div>
      </Page>
    </>
  );
}
