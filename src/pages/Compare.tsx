import { useSearchParams } from 'react-router-dom';
import { compareConcepts } from '../data/compare';
import { langs, langById } from '../data/langs';
import type { Lang } from '../data/types';
import { Code, Output, Page, PageHead } from '../components/shared';

export default function Compare() {
  const [sp, setSp] = useSearchParams();
  const c = compareConcepts.find((x) => x.id === sp.get('c')) ?? compareConcepts[0];
  const sel = (sp.get('l') ?? 'c,python,javascript').split(',').filter((l): l is Lang => l in langById);
  const toggle = (l: Lang) => { const n = sel.includes(l) ? sel.filter((x) => x !== l) : [...sel, l]; setSp({ c: c.id, l: (n.length ? n : [l]).join(',') }); };
  const shown = c.snippets.filter((s) => sel.includes(s.lang));
  return (
    <Page wide>
      <PageHead title="Compare languages" intro="Pick a concept and the languages to compare. Every snippet here was compiled or run for real, and the output shown is what it produced." />
      <div className="card mb-6 space-y-3 p-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Concept">{compareConcepts.map((x) => <button key={x.id} aria-pressed={x.id === c.id} className={`chip ${x.id === c.id ? 'chip-on' : ''}`} onClick={() => setSp({ c: x.id, l: sel.join(',') })}>{x.title}</button>)}</div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Languages">{langs.map((l) => <button key={l.id} aria-pressed={sel.includes(l.id)} className={`chip ${sel.includes(l.id) ? 'chip-on' : ''}`} onClick={() => toggle(l.id)}>{l.short}</button>)}<button className="chip" onClick={() => setSp({ c: c.id, l: langs.map((l) => l.id).join(',') })}>All six</button></div>
      </div>
      <h2 className="text-2xl font-extrabold">{c.title}</h2><p className="mt-2 max-w-3xl text-muted">{c.summary}</p>
      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((s) => <div key={s.lang} className="space-y-2"><p className="font-bold" style={{ color: langById[s.lang].color }}>{langById[s.lang].name}</p><Code code={s.code} lang={s.lang} /><Output text={s.out} label="Output" /></div>)}
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="card p-5"><h3 className="font-extrabold">Syntax differences</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{c.diffs.map((d) => <li key={d}>{d}</li>)}</ul></div>
        <div className="card p-5"><h3 className="font-extrabold">Important language-specific behavior</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{c.behavior.map((d) => <li key={d}>{d}</li>)}</ul></div>
      </div>
    </Page>
  );
}
