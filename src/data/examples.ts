import type { Lang } from './types';
import { allTopics } from './topics';
import { dsaTopics } from './dsa';
import { compareConcepts } from './compare';
import { debugEntries } from './debug';

export interface Ex { id: string; lang: Lang; code: string; out: string; stdin?: string; noRun?: boolean }

export function collect(): Ex[] {
  const out: Ex[] = [];
  for (const t of allTopics) {
    out.push({ id: `topic:${t.lang}/${t.slug}/basic`, lang: t.lang, code: t.basic.code, out: t.basic.out });
    out.push({ id: `topic:${t.lang}/${t.slug}/real`, lang: t.lang, code: t.real.code, out: t.real.out });
  }
  for (const d of dsaTopics) for (const i of d.impl ?? []) out.push({ id: `dsa:${d.slug}/${i.lang}`, lang: i.lang, code: i.code, out: d.out ?? '' });
  for (const c of compareConcepts) for (const s of c.snippets) out.push({ id: `compare:${c.id}/${s.lang}`, lang: s.lang, code: s.code, out: s.out });
  for (const e of debugEntries as { id: string; lang: Lang; good: string; goodOut: string; kind?: string }[]) out.push({ id: `debug:${e.id}/fixed`, lang: e.lang, code: e.good, out: e.goodOut, noRun: e.kind === 'env' });
  return out;
}
