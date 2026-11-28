import { useState } from 'react';
import { Bookmark, CheckCircle2, ExternalLink, PlayCircle, Search } from 'lucide-react';
import { vEmbed, vThumb, vUrl, videos, ytSearch, type Video } from '../data/videos';
import { langById } from '../data/langs';
import { LangDot } from './shared';
import { useStore } from '../store';
import type { Lang } from '../data/types';

export function VideoCard({ v }: { v: Video }) {
  const { vBookmarks, toggleVBookmark, vDone, toggleVDone, markVWatched } = useStore();
  const [embed, setEmbed] = useState(false);
  const key = v.id; const thumb = vThumb(v);
  return (
    <article className="card flex flex-col overflow-hidden">
      {embed ? (
        <div className="aspect-video bg-black"><iframe title={v.title} className="h-full w-full" src={vEmbed(v)} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /></div>
      ) : (
        <button onClick={() => { setEmbed(true); markVWatched(key); }} className="group relative aspect-video bg-soft" aria-label={`Load embedded preview: ${v.title}`}>
          {thumb ? <img src={thumb} alt="" loading="lazy" className="h-full w-full object-cover" /> : <span className="grid h-full place-items-center text-sm font-semibold text-muted">YouTube playlist</span>}
          <span className="absolute inset-0 grid place-items-center bg-black/10 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><PlayCircle size={44} className="text-white drop-shadow" /></span>
        </button>
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 text-[15px] font-bold leading-snug">{v.title}</h3>
        <p className="text-sm text-muted">{v.channel}{v.instructor ? ` · ${v.instructor}` : ''}</p>
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {v.lang !== 'general' ? <LangDot lang={v.lang} /> : <span className="font-bold text-muted">General CS</span>}
          <span className="chip">{v.kind}</span><span className="chip">{v.teach}</span><span className="chip">{v.level}</span>{v.duration && <span className="chip">{v.duration}</span>}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <a href={vUrl(v)} target="_blank" rel="noreferrer" onClick={() => markVWatched(key)} className="btn-primary !min-h-[36px] !px-3 !py-1.5">Watch on YouTube <ExternalLink size={14} /></a>
          <button onClick={() => toggleVBookmark(key)} aria-pressed={vBookmarks.includes(key)} aria-label="Save video" className={`btn-ghost !min-h-[36px] !px-2.5 ${vBookmarks.includes(key) ? '!border-brand !text-brand' : ''}`}><Bookmark size={15} className={vBookmarks.includes(key) ? 'fill-brand' : ''} /></button>
          <button onClick={() => toggleVDone(key)} aria-pressed={vDone.includes(key)} aria-label="Mark as completed" className={`btn-ghost !min-h-[36px] !px-2.5 ${vDone.includes(key) ? '!border-ok !text-ok' : ''}`}><CheckCircle2 size={15} /></button>
        </div>
      </div>
    </article>
  );
}

export function VideoSection({ lang, topicSlug, topicTitle }: { lang: Lang; topicSlug?: string; topicTitle: string }) {
  const exact = videos.filter((v) => v.lang === lang && v.topic === topicSlug);
  const general = videos.filter((v) => v.lang === lang && !v.topic && v.cat !== 'DSA Video Courses').slice(0, exact.length ? 2 : 4);
  const name = langById[lang].short;
  return (
    <div>
      {exact.length === 0 && <p className="mb-3 text-sm text-muted">No video has been verified for “{topicTitle}” specifically yet. These curated {name} courses cover it as part of the full curriculum:</p>}
      <div className="grid gap-4 sm:grid-cols-2">{[...exact, ...general].map((v) => <VideoCard key={v.id} v={v} />)}</div>
      <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
        <a className="inline-flex items-center gap-1.5 font-semibold text-brand" href={ytSearch(`${name} ${topicTitle} tutorial`)} target="_blank" rel="noreferrer"><Search size={14} />Search YouTube for “{name} {topicTitle}”</a>
        <span>(a plain search link, not a curated recommendation)</span>
      </p>
    </div>
  );
}
