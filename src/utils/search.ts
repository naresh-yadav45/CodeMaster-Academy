import { allTopics } from '../data/topics';
import { langs } from '../data/langs';
import { flatOutline } from '../data/outline';
import { dsaTopics } from '../data/dsa';
import { debugEntries } from '../data/debug';
import { videos } from '../data/videos';
import { articles } from '../data/knowledge';
import { compareConcepts } from '../data/compare';
import { tools } from '../data/tools';
import { LANG_IDS } from '../data/langs';

export interface Hit { kind: string; title: string; sub: string; to: string; hay: string }
let cache: Hit[] | null = null;

export function index(): Hit[] {
  if (cache) return cache;
  const h: Hit[] = [];
  for (const l of langs) h.push({ kind: 'Language', title: l.name, sub: l.blurb, to: `/languages/${l.id}`, hay: `${l.name} ${l.blurb}` });
  for (const t of allTopics) h.push({ kind: 'Topic', title: `${t.title}`, sub: `${t.lang.toUpperCase()} · ${t.def}`, to: `/languages/${t.lang}/${t.slug}`, hay: `${t.title} ${t.def} ${t.lang} ${t.syntax} ${t.breakdown.map((b) => b[0]).join(' ')}` });
  for (const l of LANG_IDS) for (const o of flatOutline(l)) if (!o.written) h.push({ kind: 'Curriculum', title: o.title, sub: `${l.toUpperCase()} · ${o.group} (lesson not written yet)`, to: `/languages/${l}/${o.slug}`, hay: `${o.title} ${l}` });
  for (const d of dsaTopics) h.push({ kind: 'DSA', title: d.title, sub: d.concept, to: `/dsa/${d.slug}`, hay: `${d.title} ${d.concept} ${d.group}` });
  for (const e of debugEntries) h.push({ kind: 'Error', title: e.name, sub: `${e.lang.toUpperCase()} · ${e.means}`, to: `/debugging?id=${e.id}`, hay: `${e.name} ${e.means} ${e.why} ${e.lang} ${e.cat}` });
  for (const v of videos) h.push({ kind: 'Video', title: v.title, sub: `${v.channel} · ${v.teach}`, to: '/videos', hay: `${v.title} ${v.channel} ${v.lang} ${v.teach} ${v.instructor ?? ''}` });
  for (const a of articles) h.push({ kind: 'Library', title: a.title, sub: a.summary, to: `/library/${a.id}`, hay: `${a.title} ${a.summary}` });
  for (const c of compareConcepts) h.push({ kind: 'Compare', title: c.title, sub: c.summary, to: `/compare?c=${c.id}`, hay: `${c.title} ${c.summary}` });
  for (const t of tools) h.push({ kind: 'Tool', title: t.name, sub: t.desc, to: `/toolkit/${t.id}`, hay: `${t.name} ${t.desc} ${t.keywords}` });
  for (const [t, to, kw] of [['Code Playground', '/playground', 'run editor'], ['Visualizers', '/visualizers', ''], ['Algorithm Visualizer', '/visualizers/algorithms', 'bubble selection insertion merge quick heap sort linear binary search bfs dfs dijkstra recursion dynamic programming'], ['Data Structure Visualizer', '/visualizers/structures', 'array linked list stack queue circular hash table tree bst heap graph trie'], ['Memory Visualizer', '/visualizers/memory', 'stack heap pointer reference garbage collection'], ['OOP Visualizer', '/visualizers/oop', 'class object inheritance polymorphism encapsulation abstraction constructor'], ['Code Execution Flow Visualizer', '/visualizers/flow', 'step through variables call stack'], ['Video Courses', '/videos', 'youtube lectures hindi english'], ['Resources', '/resources', 'documentation']] as const) h.push({ kind: 'Page', title: t, sub: kw, to, hay: t + ' ' + kw });
  cache = h; return h;
}

export function search(q: string, limit = 12): Hit[] {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const out: [number, Hit][] = [];
  for (const x of index()) {
    const title = x.title.toLowerCase(), hay = x.hay.toLowerCase();
    let s = 0, ok = true;
    for (const t of terms) {
      if (title === t) s += 100; else if (title.startsWith(t)) s += 60; else if (title.includes(t)) s += 40; else if (hay.includes(t)) s += 10; else { ok = false; break; }
    }
    if (ok) out.push([s - (x.kind === 'Curriculum' ? 15 : 0), x]);
  }
  return out.sort((a, b) => b[0] - a[0]).slice(0, limit).map((x) => x[1]);
}
