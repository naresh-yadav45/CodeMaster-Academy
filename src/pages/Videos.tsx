import { useMemo, useState } from 'react';
import { videos, vCats, type VCat } from '../data/videos';
import { langs } from '../data/langs';
import type { Lang } from '../data/types';
import { VideoCard } from '../components/Video';
import { Empty, Page, PageHead } from '../components/shared';
import { useStore } from '../store';

export default function Videos() {
  const { vRecent, vBookmarks, vDone } = useStore();
  const [q, setQ] = useState(''); const [lang, setLang] = useState<Lang | 'general' | ''>(''); const [teach, setTeach] = useState(''); const [lvl, setLvl] = useState(''); const [cat, setCat] = useState<VCat | ''>(''); const [kind, setKind] = useState(''); const [saved, setSaved] = useState(false);
  const channels = Array.from(new Set(videos.map((v) => v.channel)));
  const [ch, setCh] = useState('');
  const list = useMemo(() => videos.filter((v) => (!lang || v.lang === lang) && (!teach || v.teach === teach) && (!lvl || v.level === lvl) && (!cat || v.cat === cat) && (!kind || v.kind === kind) && (!ch || v.channel === ch) && (!saved || vBookmarks.includes(v.id)) && `${v.title} ${v.channel} ${v.instructor ?? ''} ${v.topic ?? ''}`.toLowerCase().includes(q.toLowerCase())), [q, lang, teach, lvl, cat, kind, ch, saved, vBookmarks]);
  const recent = vRecent.map((id) => videos.find((v) => v.id === id)).filter(Boolean);
  const featured = videos.filter((v) => v.kind === 'Full Course' && v.duration && ['KJgsSFOSQv0', 'eWRfhZUzrAc', 'A74TOX803D0', 'SpwzRDUQ1GI'].includes(v.id));
  const Row = ({ label, value, set, opts }: { label: string; value: string; set: (v: string) => void; opts: string[] }) => (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={label}><span className="w-24 text-xs font-bold text-muted">{label}</span><button className={`chip ${!value ? 'chip-on' : ''}`} onClick={() => set('')}>All</button>{opts.map((o) => <button key={o} aria-pressed={value === o} className={`chip ${value === o ? 'chip-on' : ''}`} onClick={() => set(o)}>{o}</button>)}</div>
  );
  return (
    <Page wide>
      <PageHead title="Video courses" intro={`${videos.length} curated lectures and playlists. Every entry links to a real YouTube video or playlist that was matched to a public page naming its exact ID. Durations appear only where a source listed them. Watch on YouTube always opens the original in a new tab; the optional preview uses YouTube's privacy-enhanced embed and never autoplays.`} />
      {featured.length > 0 && <section className="mb-8"><h2 className="mb-3 text-lg font-extrabold">Featured complete courses</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{featured.map((v) => <VideoCard key={v.id} v={v} />)}</div></section>}
      {recent.length > 0 && <section className="mb-8"><h2 className="mb-3 text-lg font-extrabold">Continue where you left off</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{recent.slice(0, 4).map((v) => <VideoCard key={v!.id} v={v!} />)}</div></section>}
      <div className="card mb-6 space-y-3 p-4">
        <input className="input" placeholder="Search by title, channel, instructor or topic" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search video lectures" />
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Programming language"><span className="w-24 text-xs font-bold text-muted">Language</span><button className={`chip ${!lang ? 'chip-on' : ''}`} onClick={() => setLang('')}>All</button>{langs.map((l) => <button key={l.id} aria-pressed={lang === l.id} className={`chip ${lang === l.id ? 'chip-on' : ''}`} onClick={() => setLang(l.id)}>{l.short}</button>)}<button aria-pressed={lang === 'general'} className={`chip ${lang === 'general' ? 'chip-on' : ''}`} onClick={() => setLang('general')}>General CS</button></div>
        <Row label="Teaching" value={teach} set={setTeach} opts={['English', 'Hindi']} />
        <Row label="Difficulty" value={lvl} set={setLvl} opts={['Beginner', 'Intermediate', 'Advanced']} />
        <Row label="Category" value={cat} set={(v) => setCat(v as VCat | '')} opts={vCats} />
        <Row label="Type" value={kind} set={setKind} opts={['Video', 'Playlist', 'Full Course']} />
        <Row label="Channel" value={ch} set={setCh} opts={channels} />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={saved} onChange={(e) => setSaved(e.target.checked)} /> Only my saved videos ({vBookmarks.length}) · completed: {vDone.length}</label>
      </div>
      <p className="mb-3 text-sm text-muted" aria-live="polite">{list.length} {list.length === 1 ? 'resource' : 'resources'}</p>
      {list.length === 0 ? <Empty title={cat === 'Interview Preparation Lectures' ? 'No verified interview-preparation lectures yet' : 'No resources match these filters'} hint={cat === 'Interview Preparation Lectures' ? 'This category is reserved: add verified entries in src/data/videos.ts and they appear here automatically.' : 'Clear a filter or try other words.'} /> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((v) => <VideoCard key={v.id} v={v} />)}</div>}
      <p className="mt-8 text-xs text-muted">Videos belong to their creators and are hosted by YouTube. This site links to them and embeds them only through YouTube's official embed. Hindi and other-language coverage is limited to entries that could be verified; more can be added to the catalogue file.</p>
    </Page>
  );
}
