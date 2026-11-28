import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Copy, Maximize2, Minimize2, Play, RotateCcw, Eraser, Sun, Moon, Info } from 'lucide-react';
import { allTopics } from '../data/topics';
import { dsaTopics } from '../data/dsa';
import { langs, langById } from '../data/langs';
import type { Lang } from '../data/types';
import { highlight } from '../utils/highlight';
import { runJavaScript, transpileTypeScript } from '../utils/sandbox';
import { Page, PageHead } from '../components/shared';
import { useStore } from '../store';

interface Ex { id: string; label: string; lang: Lang; code: string; out?: string }
const extra: Ex[] = [
  { id: 'js-input', label: 'Read a line of input', lang: 'javascript', code: 'const name = readLine() || "friend";\nconsole.log("Hello, " + name + "!");', out: 'Hello, friend!   (type a name in the input box to change it)' },
  { id: 'ts-input', label: 'Read a line of input', lang: 'typescript', code: 'declare function readLine(): string | null;\nconst name: string = readLine() ?? "friend";\nconsole.log("Hello, " + name + "!");', out: 'Hello, friend!   (type a name in the input box to change it)' },
];
const examples: Ex[] = [
  ...allTopics.flatMap((t) => [{ id: `topic:${t.lang}/${t.slug}/basic`, label: `${t.title}: basic`, lang: t.lang, code: t.basic.code, out: t.basic.out }, { id: `topic:${t.lang}/${t.slug}/real`, label: `${t.title}: practical`, lang: t.lang, code: t.real.code, out: t.real.out }]),
  ...dsaTopics.flatMap((d) => (d.impl ?? []).map((i) => ({ id: `dsa:${d.slug}:${i.lang}`, label: `DSA: ${d.title}`, lang: i.lang, code: i.code, out: d.out }))),
  ...extra,
];
const LIVE: Lang[] = ['javascript', 'typescript'];

export default function Playground() {
  const [sp] = useSearchParams(); const { theme, setTheme } = useStore();
  const init = examples.find((e) => e.id === sp.get('ex')) ?? examples.find((e) => e.lang === 'javascript')!;
  const [lang, setLang] = useState<Lang>(init.lang); const [exId, setExId] = useState(init.id); const [code, setCode] = useState(init.code);
  const [stdin, setStdin] = useState(''); const [out, setOut] = useState<{ text: string; err?: string; note?: string } | null>(null); const [busy, setBusy] = useState(false); const [full, setFull] = useState(false);
  const ex = examples.find((e) => e.id === exId)!; const list = examples.filter((e) => e.lang === lang);
  const pre = useRef<HTMLPreElement>(null); const ta = useRef<HTMLTextAreaElement>(null);
  const html = useMemo(() => highlight(code + '\n', lang), [code, lang]);
  const dark = theme === 'dark'; const live = LIVE.includes(lang);

  const load = (e: Ex) => { setExId(e.id); setCode(e.code); setOut(null); };
  const changeLang = (l: Lang) => { setLang(l); const first = examples.find((e) => e.lang === l)!; load(first); };
  const run = async () => {
    if (!live || busy) return; setBusy(true); setOut(null);
    try {
      if (lang === 'javascript') { const r = await runJavaScript(code, stdin); setOut({ text: r.out, err: r.error }); }
      else {
        const t = await transpileTypeScript(code);
        if (t.errors.length) setOut({ text: '', err: 'Syntax errors:\n' + t.errors.join('\n') });
        else { const r = await runJavaScript(t.js.replace(/^export \{\};?\s*$/m, ''), stdin); setOut({ text: r.out, err: r.error, note: 'TypeScript was converted to JavaScript in your browser. Types are removed, not checked: run tsc locally for type errors.' }); }
      }
    } finally { setBusy(false); }
  };
  useEffect(() => { const h = (e: KeyboardEvent) => { if (e.key === 'Escape') setFull(false); }; window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, []);

  const frame = `${full ? 'fixed inset-0 z-50 overflow-auto bg-white p-4' : ''}`;
  return (
    <Page wide>
      <div className={frame}>
        {!full && <PageHead title="Code playground" intro="JavaScript and TypeScript run in a sandboxed iframe in your browser. C, C++, Java and Python are shown with recorded, verified output, because running them safely needs a server-side sandbox that this static site does not include. Nothing is pretended: the Run button is disabled for those languages." />}
        <div className="card mb-3 flex flex-wrap items-center gap-2 p-3">
          <label className="sr-only" htmlFor="pl-lang">Language</label>
          <select id="pl-lang" className="input !w-auto" value={lang} onChange={(e) => changeLang(e.target.value as Lang)}>{langs.map((l) => <option key={l.id} value={l.id}>{l.name}{LIVE.includes(l.id) ? ' (live)' : ' (recorded output)'}</option>)}</select>
          <label className="sr-only" htmlFor="pl-ex">Example library</label>
          <select id="pl-ex" className="input !w-auto max-w-[16rem]" value={exId} onChange={(e) => load(examples.find((x) => x.id === e.target.value)!)}>{list.map((e) => <option key={e.id} value={e.id}>{e.label}</option>)}</select>
          <button className="btn-primary" onClick={run} disabled={!live || busy} title={live ? 'Ctrl+Enter' : 'Live execution is not available for this language'}><Play size={15} />{busy ? 'Running…' : 'Run'}</button>
          <button className="btn-ghost" onClick={() => { setCode(ex.code); setOut(null); }}><RotateCcw size={15} />Reset</button>
          <button className="btn-ghost" onClick={() => navigator.clipboard?.writeText(code)}><Copy size={15} />Copy</button>
          <button className="btn-ghost" onClick={() => setOut(null)}><Eraser size={15} />Clear output</button>
          <button className="btn-ghost ml-auto" onClick={() => setTheme(dark ? 'light' : 'dark')} aria-label="Toggle editor theme">{dark ? <Sun size={15} /> : <Moon size={15} />}</button>
          <button className="btn-ghost" onClick={() => setFull(!full)} aria-label="Toggle full screen">{full ? <Minimize2 size={15} /> : <Maximize2 size={15} />}</button>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <div className={`relative h-[22rem] overflow-hidden rounded-lg border ${dark ? 'border-slate-800 code' : 'border-line code-light light'} ${full ? 'lg:h-[calc(100vh-14rem)]' : ''}`}>
              <pre ref={pre} aria-hidden className="pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre p-4 font-mono text-[13px] leading-[1.6]" dangerouslySetInnerHTML={{ __html: html }} />
              <textarea ref={ta} value={code} spellCheck={false} wrap="off" aria-label="Code editor" onChange={(e) => setCode(e.target.value)}
                onScroll={(e) => { if (pre.current) { pre.current.scrollTop = e.currentTarget.scrollTop; pre.current.scrollLeft = e.currentTarget.scrollLeft; } }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); }
                  if (e.key === 'Tab') { e.preventDefault(); const s = e.currentTarget.selectionStart, en = e.currentTarget.selectionEnd; const v = code.slice(0, s) + '  ' + code.slice(en); setCode(v); requestAnimationFrame(() => { if (ta.current) ta.current.selectionStart = ta.current.selectionEnd = s + 2; }); }
                }}
                className={`absolute inset-0 h-full w-full resize-none overflow-auto whitespace-pre bg-transparent p-4 font-mono text-[13px] leading-[1.6] text-transparent outline-none ${dark ? 'caret-white' : 'caret-black'} selection:bg-blue-400/30`} />
            </div>
            <p className="mt-2 text-xs text-muted">Shortcuts: Ctrl+Enter run · Tab indent · Esc leave full screen. {langById[lang].short} on your machine: <code className="inline">{langById[lang].run}</code></p>
          </div>
          <div className="space-y-3">
            <div><label htmlFor="stdin" className="mb-1 block text-sm font-bold">Input (standard input)</label><textarea id="stdin" className="input h-20 font-mono" value={stdin} onChange={(e) => setStdin(e.target.value)} placeholder={live ? 'Each line is returned by readLine() in your code' : 'Input is only used for live execution'} disabled={!live} /></div>
            <div className="overflow-hidden rounded-lg border border-line">
              <div className="flex items-center justify-between border-b border-line bg-soft px-3 py-1.5 text-xs font-bold text-muted"><span>Output</span><span>{live ? 'Executed in your browser' : 'Recorded (not executed here)'}</span></div>
              <pre className="min-h-[9rem] overflow-auto whitespace-pre-wrap p-4 font-mono text-[13px]" aria-live="polite">
                {live ? (out ? <>{out.text}{out.err && <span className="text-bad">{(out.text ? '\n' : '') + out.err}</span>}{!out.text && !out.err && '(no output)'}</> : <span className="text-slate-400">Press Run.</span>)
                  : (code === ex.code && ex.out ? ex.out : <span className="text-slate-400">The code was edited, so there is no recorded output. Run it locally with the command shown under the editor.</span>)}
              </pre>
            </div>
            {out?.note && <p className="flex gap-2 text-xs text-muted"><Info size={14} className="mt-0.5 shrink-0" />{out.note}</p>}
            {live && <p className="flex gap-2 text-xs text-muted"><Info size={14} className="mt-0.5 shrink-0" />Objects are printed as JSON, so formatting can differ from Node.js. Code stops after 4 seconds.</p>}
          </div>
        </div>
      </div>
    </Page>
  );
}
