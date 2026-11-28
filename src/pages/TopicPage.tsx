import { useEffect, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Bookmark, CheckCircle2, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { langById } from '../data/langs';
import { topicBy } from '../data/topics';
import { flatOutline } from '../data/outline';
import { slugify, type Lang } from '../data/types';
import LangSidebar from '../components/LangSidebar';
import { VideoSection } from '../components/Video';
import { Code, Empty, LangDot, LevelBadge, Output, Page } from '../components/shared';
import { useStore } from '../store';

function S({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return <section className="scroll-mt-24 border-t border-line pt-6"><h2 className="mb-3 flex items-baseline gap-2.5 text-xl font-extrabold tracking-tight"><span className="font-mono text-sm text-slate-400">{String(n).padStart(2, '0')}</span>{title}</h2>{children}</section>;
}

export default function TopicPage() {
  const { lang, slug = '' } = useParams(); const meta = langById[lang as Lang];
  const { bookmarks, toggleBookmark, done, toggleDone, markViewed, notes, setNote } = useStore();
  const t = meta ? topicBy(meta.id, slug) : undefined;
  const key = `${lang}/${slug}`;
  useEffect(() => { if (t) markViewed(key); document.title = `${t?.title ?? 'Topic'} | CodeMaster Academy`; }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!meta) return <Page><Empty title="Language not found" /></Page>;
  const flat = flatOutline(meta.id); const idx = flat.findIndex((o) => o.slug === slug);
  if (idx < 0) return <Page><Empty title="Topic not found" hint="Pick a topic from the curriculum sidebar." /><p className="mt-4 text-center"><Link className="font-semibold text-brand" to={`/languages/${meta.id}`}>Back to {meta.name}</Link></p></Page>;
  const item = flat[idx]; const prev = flat[idx - 1], next = flat[idx + 1];
  const link = (o: typeof item | undefined, dir: 'prev' | 'next') => o ? <Link to={`/languages/${meta.id}/${o.slug}`} className="btn-ghost max-w-[48%]">{dir === 'prev' && <ChevronLeft size={16} />}<span className="truncate">{o.title}</span>{dir === 'next' && <ChevronRight size={16} />}</Link> : <span />;
  const pre = (t?.prereq ?? []).map((p) => ({ title: p, slug: slugify(p) }));

  return (
    <Page wide>
      <div className="grid gap-8 lg:grid-cols-[270px_1fr]">
        <aside className="no-print lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto lg:pr-2"><details className="lg:hidden"><summary className="btn-ghost cursor-pointer">Curriculum</summary><div className="mt-3"><LangSidebar lang={meta.id} active={slug} /></div></details><div className="hidden lg:block"><LangSidebar lang={meta.id} active={slug} /></div></aside>
        <article className="min-w-0 space-y-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted"><Link className="hover:text-brand" to="/languages">Languages</Link> / <Link className="hover:text-brand" to={`/languages/${meta.id}`}>{meta.short}</Link> / {item.group}</nav>
          <header>
            <div className="flex flex-wrap items-center gap-2"><LangDot lang={meta.id} /><LevelBadge level={t?.level ?? item.level} />{t && <span className="chip">{t.mins} min read</span>}<span className="chip">{item.group}</span></div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{item.title}</h1>
            {t && <div className="no-print mt-4 flex flex-wrap gap-2">
              <button onClick={() => toggleBookmark(key)} aria-pressed={bookmarks.includes(key)} className={`btn-ghost ${bookmarks.includes(key) ? '!border-brand !text-brand' : ''}`}><Bookmark size={16} className={bookmarks.includes(key) ? 'fill-brand' : ''} />{bookmarks.includes(key) ? 'Bookmarked' : 'Bookmark'}</button>
              <button onClick={() => toggleDone(key)} aria-pressed={done.includes(key)} className={`btn-ghost ${done.includes(key) ? '!border-ok !text-ok' : ''}`}><CheckCircle2 size={16} />{done.includes(key) ? 'Completed' : 'Mark as complete'}</button></div>}
          </header>

          {!t ? (
            <div className="space-y-5">
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900"><strong>This lesson has not been written yet.</strong> It is part of the planned {meta.short} curriculum, but no content has been published for it, so none is shown here instead of placeholder text. Use the official reference below, and see the lessons that are available in the sidebar.</div>
              <a className="btn-primary" href={meta.docs} target="_blank" rel="noreferrer">{meta.docsLabel} <ExternalLink size={14} /></a>
              <div><h2 className="mb-3 text-xl font-extrabold">Learn Through Video Lectures</h2><VideoSection lang={meta.id} topicTitle={item.title} /></div>
            </div>
          ) : (<>
            <S n={2} title="Simple definition"><p className="text-lg leading-relaxed">{t.def}</p></S>
            <S n={3} title="Why this concept matters"><p className="leading-relaxed text-muted">{t.why}</p></S>
            <S n={4} title="Where and when it is used"><p className="leading-relaxed text-muted">{t.where}</p></S>
            <S n={5} title="Prerequisites">{pre.length === 0 ? <p className="text-sm text-muted">None. This is a good place to start.</p> : <ul className="flex flex-wrap gap-2">{pre.map((p) => <li key={p.slug}><Link className="chip" to={`/languages/${meta.id}/${p.slug}`}>{p.title}</Link></li>)}</ul>}</S>
            <S n={6} title="Syntax"><Code code={t.syntax} lang={meta.id} /></S>
            <S n={7} title="Syntax breakdown"><div className="table-wrap"><table><thead><tr><th>Part</th><th>Meaning</th></tr></thead><tbody>{t.breakdown.map(([a, b]) => <tr key={a}><td className="font-mono text-[13px] font-semibold text-ink">{a}</td><td>{b}</td></tr>)}</tbody></table></div></S>
            <S n={8} title="Step-by-step explanation"><ol className="list-decimal space-y-1.5 pl-5 text-muted">{t.steps.map((s) => <li key={s}>{s}</li>)}</ol></S>
            <S n={9} title="Beginner-friendly example"><Code code={t.basic.code} lang={meta.id} title={`example.${meta.ext}`} /></S>
            <S n={10} title="Practical real-world example"><p className="mb-3 text-sm text-muted"><strong className="text-ink">Scenario:</strong> {t.real.scenario}</p><Code code={t.real.code} lang={meta.id} title={`practical.${meta.ext}`} /></S>
            <S n={11} title="Expected output"><div className="grid gap-4 md:grid-cols-2"><Output text={t.basic.out} label="Beginner example" /><Output text={t.real.out} label="Practical example" /></div><p className="mt-2 text-xs text-muted">Recorded by running these exact programs ({meta.version.split('.')[0]}). Platform-specific values are noted in the explanation.</p></S>
            <S n={12} title="Line-by-line code explanation"><div className="table-wrap"><table><thead><tr><th>Code</th><th>What it does</th></tr></thead><tbody>{t.lines.map(([a, b]) => <tr key={a}><td className="font-mono text-[13px] font-semibold text-ink">{a}</td><td>{b}</td></tr>)}</tbody></table></div></S>
            {t.visual && <S n={13} title="Visual explanation"><pre className="overflow-x-auto rounded-lg border border-line bg-soft p-4 font-mono text-[13px] leading-relaxed">{t.visual}</pre></S>}
            <S n={14} title="Common mistakes"><ul className="list-disc space-y-1.5 pl-5 text-muted">{t.mistakes.map((m) => <li key={m}>{m}</li>)}</ul></S>
            <S n={15} title="Errors and solutions"><div className="space-y-3">{t.errors.map(([e, f]) => <div key={e} className="rounded-lg border border-line p-4 text-sm"><p className="font-mono text-[13px] font-semibold text-bad">{e}</p><p className="mt-1.5 text-muted">{f}</p></div>)}</div><Link className="mt-3 inline-block text-sm font-semibold text-brand" to="/debugging">Open the Debugging Center</Link></S>
            <S n={16} title="Best practices"><ul className="list-disc space-y-1.5 pl-5 text-muted">{t.practices.map((m) => <li key={m}>{m}</li>)}</ul></S>
            <S n={17} title="Related concepts"><ul className="flex flex-wrap gap-2">{t.related.map((r) => <li key={r}><Link className="chip" to={`/languages/${meta.id}/${slugify(r)}`}>{r}</Link></li>)}</ul></S>
            <S n={18} title="Further learning resources">
              <p className="mb-4 text-sm"><a className="inline-flex items-center gap-1.5 font-semibold text-brand" href={t.docs} target="_blank" rel="noreferrer">Official documentation <ExternalLink size={14} /></a></p>
              <h3 className="mb-3 font-bold">Learn Through Video Lectures</h3><VideoSection lang={meta.id} topicSlug={slug} topicTitle={item.title} />
            </S>
            <div className="no-print border-t border-line pt-6"><label htmlFor="note" className="font-bold">Your notes</label><p className="text-sm text-muted">Saved only in this browser.</p><textarea id="note" className="input mt-2 min-h-[100px]" value={notes[key] ?? ''} onChange={(e) => setNote(key, e.target.value)} placeholder="Write what you want to remember…" /></div>
          </>)}
          <S n={19} title="Previous and next topic"><div className="flex justify-between gap-3">{link(prev, 'prev')}{link(next, 'next')}</div></S>
        </article>
      </div>
    </Page>
  );
}
