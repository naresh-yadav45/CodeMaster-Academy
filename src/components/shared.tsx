import { useMemo, useState, type ReactNode } from 'react';
import { Check, Copy, Inbox } from 'lucide-react';
import type { Lang, Level } from '../data/types';
import { langById } from '../data/langs';
import { highlight } from '../utils/highlight';
import { useStore } from '../store';

export function LangDot({ lang, label = true }: { lang: Lang; label?: boolean }) {
  const l = langById[lang];
  return <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: l.color }}><span className="h-2.5 w-2.5 rounded-sm" style={{ background: l.color }} aria-hidden />{label && l.short}</span>;
}
const lvlCls: Record<Level, string> = { Beginner: 'text-ok bg-emerald-50 border-emerald-200', Intermediate: 'text-brand bg-brand-tint border-blue-200', Advanced: 'text-warn bg-amber-50 border-amber-200' };
export function LevelBadge({ level }: { level: Level }) { return <span className={`rounded-md border px-2 py-0.5 text-xs font-bold ${lvlCls[level]}`}>{level}</span>; }

export function CopyButton({ text, label = 'Copy', dark = true }: { text: string; label?: string; dark?: boolean }) {
  const [ok, setOk] = useState(false);
  const go = async () => {
    try { await navigator.clipboard.writeText(text); } catch { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch { /* ignore */ } document.body.removeChild(t); }
    setOk(true); setTimeout(() => setOk(false), 1500);
  };
  return (
    <button onClick={go} aria-label={label} className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-semibold ${dark ? 'border-white/15 bg-white/10 text-slate-200 hover:bg-white/20' : 'border-line bg-white text-ink hover:bg-soft'}`}>
      {ok ? <Check size={14} /> : <Copy size={14} />}<span aria-live="polite">{ok ? 'Copied' : label}</span>
    </button>
  );
}

export function Code({ code, lang, title }: { code: string; lang: Lang | 'text'; title?: string }) {
  const { theme } = useStore();
  const html = useMemo(() => highlight(code, lang), [code, lang]);
  const dark = theme === 'dark';
  return (
    <div className={`overflow-hidden rounded-lg border ${dark ? 'border-slate-800' : 'border-line light'}`}>
      <div className={`flex items-center justify-between gap-2 border-b px-3 py-1.5 ${dark ? 'code border-white/10' : 'code-light border-line'}`}>
        <span className={`truncate text-xs ${dark ? 'text-slate-400' : 'text-muted'}`}>{title ?? (lang === 'text' ? 'output' : langById[lang].short)}</span>
        <CopyButton text={code} dark={dark} />
      </div>
      <pre className={`${dark ? 'code' : 'code-light'} overflow-x-auto p-4 text-[13px] leading-relaxed`}><code dangerouslySetInnerHTML={{ __html: html }} /></pre>
    </div>
  );
}
export function Output({ text, label = 'Expected output' }: { text: string; label?: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <div className="border-b border-line bg-soft px-3 py-1.5 text-xs font-bold text-muted">{label}</div>
      <pre className="overflow-x-auto bg-white p-4 font-mono text-[13px] leading-relaxed">{text || '(no output)'}</pre>
    </div>
  );
}
export function Empty({ title, hint }: { title: string; hint?: string }) {
  return <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-line p-10 text-center"><Inbox className="text-slate-400" /><p className="font-bold">{title}</p>{hint && <p className="text-sm text-muted">{hint}</p>}</div>;
}
export function Page({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return <div className={`mx-auto w-full ${wide ? 'max-w-7xl' : 'max-w-6xl'} px-4 py-10 sm:px-6`}>{children}</div>;
}
export function PageHead({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl"><h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>{intro && <p className="mt-2 leading-relaxed text-muted">{intro}</p>}</div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}
export function Hl({ text, q }: { text: string; q: string }) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return <>{text}</>;
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${'$'}{}()|[\]\\]/g, '\\$&')).join('|')})`, 'ig');
  return <>{text.split(re).map((p, i) => (terms.includes(p.toLowerCase()) ? <mark key={i} className="rounded bg-yellow-100 px-0.5 text-ink">{p}</mark> : <span key={i}>{p}</span>))}</>;
}
