import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';

type Theme = 'dark' | 'light';
interface Store {
  bookmarks: string[]; toggleBookmark: (k: string) => void;
  done: string[]; toggleDone: (k: string) => void;
  recent: string[]; markViewed: (k: string) => void;
  notes: Record<string, string>; setNote: (k: string, t: string) => void;
  vBookmarks: string[]; toggleVBookmark: (k: string) => void;
  vDone: string[]; toggleVDone: (k: string) => void;
  vRecent: string[]; markVWatched: (k: string) => void;
  searches: string[]; addSearch: (q: string) => void; clearSearches: () => void;
  theme: Theme; setTheme: (t: Theme) => void;
  resetAll: () => void;
}
const Ctx = createContext<Store | null>(null);
const tog = (l: string[], k: string) => (l.includes(k) ? l.filter((x) => x !== k) : [...l, k]);
const front = (l: string[], k: string, n: number) => [k, ...l.filter((x) => x !== k)].slice(0, n);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setB] = useLocalStorage<string[]>('cm:bookmarks', []);
  const [done, setD] = useLocalStorage<string[]>('cm:done', []);
  const [recent, setR] = useLocalStorage<string[]>('cm:recent', []);
  const [notes, setN] = useLocalStorage<Record<string, string>>('cm:notes', {});
  const [vBookmarks, setVB] = useLocalStorage<string[]>('cm:vbookmarks', []);
  const [vDone, setVD] = useLocalStorage<string[]>('cm:vdone', []);
  const [vRecent, setVR] = useLocalStorage<string[]>('cm:vrecent', []);
  const [searches, setS] = useLocalStorage<string[]>('cm:searches', []);
  const [theme, setTheme] = useLocalStorage<Theme>('cm:editor-theme', 'dark');
  const value = useMemo<Store>(() => ({
    bookmarks, toggleBookmark: (k) => setB((p) => tog(p, k)),
    done, toggleDone: (k) => setD((p) => tog(p, k)),
    recent, markViewed: (k) => setR((p) => front(p, k, 12)),
    notes, setNote: (k, t) => setN((p) => { const n = { ...p }; if (t.trim()) n[k] = t; else delete n[k]; return n; }),
    vBookmarks, toggleVBookmark: (k) => setVB((p) => tog(p, k)),
    vDone, toggleVDone: (k) => setVD((p) => tog(p, k)),
    vRecent, markVWatched: (k) => setVR((p) => front(p, k, 10)),
    searches, addSearch: (q) => { if (q.trim().length > 1) setS((p) => front(p, q.trim(), 6)); }, clearSearches: () => setS([]),
    theme, setTheme,
    resetAll: () => { setB([]); setD([]); setR([]); setN({}); setVB([]); setVD([]); setVR([]); setS([]); },
  }), [bookmarks, done, recent, notes, vBookmarks, vDone, vRecent, searches, theme, setB, setD, setR, setN, setVB, setVD, setVR, setS, setTheme]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export function useStore() { const v = useContext(Ctx); if (!v) throw new Error('StoreProvider missing'); return v; }
