import { Link, useParams } from 'react-router-dom';
import { articles } from '../data/knowledge';
import { Empty, Page, PageHead } from '../components/shared';

export function Library() {
  return (
    <Page>
      <PageHead title="Knowledge library" intro="Concepts that sit above any single language. Each article says whether it is general computer science, a practice, or an idea that works differently per language." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => <Link key={a.id} to={`/library/${a.id}`} className="card flex flex-col gap-2 p-5 transition-colors hover:border-brand"><span className="chip w-fit">{a.scope}</span><h2 className="font-extrabold">{a.title}</h2><p className="text-sm text-muted">{a.summary}</p></Link>)}
      </div>
    </Page>
  );
}
export function Article() {
  const { id } = useParams(); const a = articles.find((x) => x.id === id);
  if (!a) return <Page><Empty title="Article not found" /></Page>;
  const i = articles.indexOf(a);
  return (
    <Page>
      <nav className="mb-3 text-sm text-muted"><Link className="hover:text-brand" to="/library">Knowledge library</Link></nav>
      <span className="chip">{a.scope}</span><h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{a.title}</h1>
      <div className="prose-c mt-6 max-w-3xl">{a.body.map((p) => <p key={p}>{p}</p>)}</div>
      <h2 className="mb-2 mt-6 text-xl font-extrabold">Key points</h2><ul className="max-w-3xl list-disc space-y-1.5 pl-5 text-muted">{a.points.map((p) => <li key={p}>{p}</li>)}</ul>
      {a.related && <p className="mt-6 text-sm text-muted">See also: {a.related.join(' · ')}</p>}
      <div className="mt-10 flex justify-between gap-3 border-t border-line pt-6">{articles[i - 1] ? <Link className="btn-ghost" to={`/library/${articles[i - 1].id}`}>{articles[i - 1].title}</Link> : <span />}{articles[i + 1] ? <Link className="btn-ghost" to={`/library/${articles[i + 1].id}`}>{articles[i + 1].title}</Link> : <span />}</div>
    </Page>
  );
}
