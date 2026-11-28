import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BookMarked, Github, Menu, Search, X } from 'lucide-react';
import { search, type Hit } from '../utils/search';
import { useStore } from '../store';
import { Hl } from './shared';

export const GITHUB = 'https://github.com/naresh-yadav45';
export const NAV = [
  { to: '/', label: 'Home' }, { to: '/languages', label: 'Programming Languages' }, { to: '/dsa', label: 'DSA' }, { to: '/visualizers', label: 'Visualizers' },
  { to: '/playground', label: 'Code Playground' }, { to: '/compare', label: 'Compare Languages' }, { to: '/debugging', label: 'Debugging Center' }, { to: '/toolkit', label: 'Developer Toolkit' },
  { to: '/videos', label: 'Video Courses' }, { to: '/library', label: 'Knowledge Library' }, { to: '/resources', label: 'Resources' }, { to: '/about', label: 'About' },
];
const short: Record<string, string> = { '/languages': 'Languages', '/playground': 'Playground', '/compare': 'Compare', '/debugging': 'Debugging', '/toolkit': 'Toolkit', '/videos': 'Videos', '/library': 'Library' };

function SearchModal({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState(''); const [a, setA] = useState(0);
  const { searches, addSearch, clearSearches } = useStore();
  const nav = useNavigate(); const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const hits: Hit[] = search(q, 10);
  const go = (h: Hit) => { addSearch(q); nav(h.to); onClose(); };
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 p-4 pt-[9vh] no-print" role="dialog" aria-modal="true" aria-label="Search" onClick={onClose}>
      <div className="w-full max-w-2xl overflow-hidden rounded-xl border border-line bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={18} className="text-slate-400" />
          <input ref={ref} value={q} onChange={(e) => { setQ(e.target.value); setA(0); }} aria-label="Search topics, errors, tools and videos" placeholder="Search topics, errors, tools, videos (try: pointers, closure, NameError)" className="h-14 w-full text-sm outline-none"
            onKeyDown={(e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowDown') { e.preventDefault(); setA((x) => Math.min(x + 1, hits.length - 1)); } if (e.key === 'ArrowUp') { e.preventDefault(); setA((x) => Math.max(x - 1, 0)); } if (e.key === 'Enter' && hits[a]) go(hits[a]); }} />
          <button onClick={onClose} aria-label="Close search" className="rounded p-1 hover:bg-soft"><X size={18} /></button>
        </div>
        <ul className="max-h-[56vh] overflow-y-auto p-2">
          {!q.trim() && (searches.length ? <>
            <li className="flex items-center justify-between px-3 py-2 text-xs font-bold text-muted">Recent searches <button className="font-semibold text-brand" onClick={clearSearches}>Clear</button></li>
            {searches.map((s) => <li key={s}><button className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-soft" onClick={() => setQ(s)}>{s}</button></li>)}
          </> : <li className="p-4 text-sm text-muted">Search across languages, topics, errors, DSA, tools and videos. Use ↑ ↓ and Enter.</li>)}
          {q.trim() && hits.length === 0 && <li className="p-4 text-sm text-muted">No results for “{q}”. Try fewer words or a concept name.</li>}
          {hits.map((h, i) => (
            <li key={h.to + h.title + i}><button onMouseEnter={() => setA(i)} onClick={() => go(h)} className={`flex w-full items-start gap-3 rounded-md px-3 py-2.5 text-left ${i === a ? 'bg-brand-tint' : ''}`}>
              <span className="mt-0.5 w-20 shrink-0 text-[11px] font-bold text-brand">{h.kind}</span>
              <span className="min-w-0"><span className="block truncate text-sm font-semibold"><Hl text={h.title} q={q} /></span><span className="line-clamp-1 block text-xs text-muted"><Hl text={h.sub} q={q} /></span></span>
            </button></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Layout() {
  const [open, setOpen] = useState(false); const [s, setS] = useState(false); const loc = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [loc.pathname]);
  useEffect(() => { const h = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setS(true); } }; window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, []);
  const cls = ({ isActive }: { isActive: boolean }) => `whitespace-nowrap rounded-md px-2.5 py-1.5 text-[13px] font-semibold ${isActive ? 'bg-brand-tint text-brand' : 'text-muted hover:bg-soft hover:text-ink'}`;
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <button className="rounded-md p-2 hover:bg-soft xl:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={22} /></button>
          <Link to="/" className="flex items-center gap-2.5" aria-label="CodeMaster Academy home">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-brand font-mono text-[15px] font-bold text-white">{'{ }'}</span>
            <span className="text-[15px] font-extrabold tracking-tight">CodeMaster<span className="text-brand"> Academy</span></span>
          </Link>
          <nav aria-label="Main" className="ml-4 hidden items-center gap-0.5 overflow-x-auto xl:flex">
            {NAV.filter((n) => n.to !== '/' && n.to !== '/about').map((n) => <NavLink key={n.to} to={n.to} className={cls}>{short[n.to] ?? n.label}</NavLink>)}
          </nav>
          <button onClick={() => setS(true)} className="ml-auto flex h-10 w-full max-w-[16rem] items-center gap-2 rounded-md border border-line bg-soft px-3 text-sm text-slate-500 hover:border-slate-300" aria-label="Search (Ctrl+K)"><Search size={16} /><span className="flex-1 text-left">Search</span><kbd className="hidden rounded border border-line bg-white px-1.5 font-mono text-[11px] sm:block">Ctrl K</kbd></button>
          <Link to="/learning" className="hidden rounded-md p-2.5 text-muted hover:bg-soft sm:block" aria-label="My learning" title="My learning"><BookMarked size={20} /></Link>
          <a href={GITHUB} target="_blank" rel="noreferrer" className="rounded-md p-2.5 text-muted hover:bg-soft" aria-label="GitHub profile" title="GitHub"><Github size={20} /></a>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 xl:hidden no-print" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-slate-900/40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 flex h-full w-[84%] max-w-sm flex-col bg-white shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-line px-4"><span className="font-extrabold">CodeMaster Academy</span><button onClick={() => setOpen(false)} className="rounded-md p-2 hover:bg-soft" aria-label="Close menu"><X size={20} /></button></div>
            <div className="flex-1 overflow-y-auto p-3">
              {[...NAV, { to: '/learning', label: 'My Learning' }].map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => `flex min-h-[46px] items-center rounded-md px-3 text-[15px] font-semibold ${isActive ? 'bg-brand-tint text-brand' : 'hover:bg-soft'}`}>{n.label}</NavLink>)}
            </div>
          </div>
        </div>
      )}
      {s && <SearchModal onClose={() => setS(false)} />}
      <main id="main" className="flex-1"><Outlet /></main>
      <footer className="border-t border-line bg-soft">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <div><p className="font-extrabold">CodeMaster Academy</p><p className="mt-2 text-sm text-muted">Learn Programming. Visualize Logic. Build Real Skills.</p></div>
          <div><p className="text-sm font-bold">Languages</p><ul className="mt-2 space-y-1.5 text-sm text-muted">{['c', 'cpp', 'java', 'python', 'javascript', 'typescript'].map((l) => <li key={l}><Link className="hover:text-brand" to={`/languages/${l}`}>{{ c: 'C', cpp: 'C++', java: 'Java', python: 'Python', javascript: 'JavaScript', typescript: 'TypeScript' }[l]}</Link></li>)}</ul></div>
          <div><p className="text-sm font-bold">Learn</p><ul className="mt-2 space-y-1.5 text-sm text-muted">{NAV.slice(2, 10).map((n) => <li key={n.to}><Link className="hover:text-brand" to={n.to}>{n.label}</Link></li>)}</ul></div>
          <div><p className="text-sm font-bold">Creator</p><ul className="mt-2 space-y-1.5 text-sm text-muted"><li>Naresh Yadav, B.Tech 2nd Year</li><li><a className="hover:text-brand" href={GITHUB} target="_blank" rel="noreferrer">github.com/naresh-yadav45</a></li><li><Link className="hover:text-brand" to="/about">About this project</Link></li></ul></div>
        </div>
        <div className="border-t border-line py-4 text-center text-sm font-semibold text-muted">Designed &amp; Developed by Naresh Yadav</div>
      </footer>
    </div>
  );
}
