import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { debugEntries, type ErrCat } from '../data/debug';
import msgs from '../data/errorMessages.generated.json';
import { langs } from '../data/langs';
import type { Lang } from '../data/types';
import { Code, Empty, Hl, LangDot, Page, PageHead } from '../components/shared';

const cats: ErrCat[] = ['Syntax', 'Compilation', 'Runtime', 'Logical', 'Type', 'Memory', 'Import', 'Beginner', 'Environment'];
const M = msgs as Record<string, string>;

export default function Debug() {
  const [sp] = useSearchParams();
  const [q, setQ] = useState(''); const [lang, setLang] = useState<Lang | ''>(''); const [cat, setCat] = useState<ErrCat | ''>('');
  const [open, setOpen] = useState<string | null>(sp.get('id'));
  const list = useMemo(() => debugEntries.filter((e) => (!lang || e.lang === lang) && (!cat || e.cat === cat) && `${e.name} ${e.means} ${e.why} ${M[e.id] ?? e.msg ?? ''}`.toLowerCase().includes(q.toLowerCase())), [q, lang, cat]);
  return (
    <Page>
      <PageHead title="Debugging center" intro="Common errors by language and category. Each message was produced by actually running the incorrect code with a real compiler or interpreter; the corrected code was run too." />
      <div className="card mb-6 space-y-3 p-4">
        <input className="input" placeholder="Search by error name, message or keyword" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search errors" />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Language"><button className={`chip ${!lang ? 'chip-on' : ''}`} onClick={() => setLang('')}>All languages</button>{langs.map((l) => <button key={l.id} aria-pressed={lang === l.id} className={`chip ${lang === l.id ? 'chip-on' : ''}`} onClick={() => setLang(l.id)}>{l.short}</button>)}</div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Category"><button className={`chip ${!cat ? 'chip-on' : ''}`} onClick={() => setCat('')}>All categories</button>{cats.map((c) => <button key={c} aria-pressed={cat === c} className={`chip ${cat === c ? 'chip-on' : ''}`} onClick={() => setCat(c)}>{c}</button>)}</div>
      </div>
      <p className="mb-3 text-sm text-muted" aria-live="polite">{list.length} {list.length === 1 ? 'entry' : 'entries'}</p>
      {list.length === 0 ? <Empty title="No errors match" hint="Clear a filter or search for a different word." /> : (
        <div className="space-y-3">
          {list.map((e) => { const isOpen = open === e.id; const msg = M[e.id] ?? e.msg ?? ''; return (
            <article key={e.id} className="card">
              <button className="flex w-full items-start justify-between gap-3 p-4 text-left" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : e.id)}>
                <span><span className="flex items-center gap-2"><LangDot lang={e.lang} /><span className="chip">{e.cat}</span></span><span className="mt-1.5 block font-bold"><Hl text={e.name} q={q} /></span><span className="mt-1 block font-mono text-xs text-bad"><Hl text={msg} q={q} /></span></span>
                <span className="text-xs font-semibold text-brand">{isOpen ? 'Hide' : 'Show fix'}</span>
              </button>
              {isOpen && (
                <div className="space-y-4 border-t border-line p-4 text-sm">
                  <p><strong>What it means.</strong> <span className="text-muted">{e.means}</span></p>
                  <p><strong>Why it occurs.</strong> <span className="text-muted">{e.why}</span></p>
                  <div className="grid gap-4 lg:grid-cols-2"><div><p className="mb-1.5 font-bold text-bad">{e.kind === 'env' ? 'Command that fails' : 'Incorrect code'}</p><Code code={e.bad} lang={e.kind === 'env' ? 'text' : e.lang} /></div><div><p className="mb-1.5 font-bold text-ok">{e.kind === 'env' ? 'Fix' : 'Corrected code'}</p><Code code={e.good} lang={e.kind === 'env' ? 'text' : e.lang} />{e.goodOut && <p className="mt-1.5 text-xs text-muted">Output: <code className="inline">{e.goodOut.replace(/\n/g, ' ⏎ ')}</code></p>}</div></div>
                  <p><strong>Explanation of the fix.</strong> <span className="text-muted">{e.fix}</span></p>
                  <p><strong>Prevention.</strong> <span className="text-muted">{e.prevent}</span></p>
                </div>
              )}
            </article>
          ); })}
        </div>
      )}
    </Page>
  );
}
