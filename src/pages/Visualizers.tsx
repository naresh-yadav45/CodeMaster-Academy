import { lazy, Suspense } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Page, PageHead, Empty } from '../components/shared';

const Flow = lazy(() => import('../visualizers/Flow'));
const Structures = lazy(() => import('../visualizers/Structures'));
const Algorithms = lazy(() => import('../visualizers/Algorithms'));
const Memory = lazy(() => import('../visualizers/Memory'));
const OOP = lazy(() => import('../visualizers/OOP'));

const tools = [
  { id: 'flow', name: 'Code execution flow', desc: 'Step through a program line by line with variables and the call stack.', C: Flow },
  { id: 'structures', name: 'Data structures', desc: 'Arrays, linked lists, stacks, queues, circular queues, hash tables, BSTs, heaps, graphs and tries.', C: Structures },
  { id: 'algorithms', name: 'Algorithms', desc: 'Six sorts, two searches, BFS, DFS, Dijkstra, recursion and dynamic programming.', C: Algorithms },
  { id: 'memory', name: 'Memory', desc: 'Stack, heap, pointers and references, adapted to each of the six languages.', C: Memory },
  { id: 'oop', name: 'Object-oriented programming', desc: 'Classes, constructors, encapsulation, inheritance, overriding and abstraction.', C: OOP },
];
export default function Visualizers() {
  const { tool } = useParams(); const t = tools.find((x) => x.id === tool);
  if (!tool) return <Page><PageHead title="Visualizers" intro="See the logic. Each tool is interactive: step forward and back, change the data and read what happens at every step." /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tools.map((x) => <Link key={x.id} to={`/visualizers/${x.id}`} className="card p-5 transition-colors hover:border-brand"><h2 className="font-extrabold">{x.name}</h2><p className="mt-1 text-sm text-muted">{x.desc}</p></Link>)}</div></Page>;
  if (!t) return <Page><Empty title="Visualizer not found" /></Page>;
  return <Page wide><nav className="mb-3 text-sm text-muted"><Link className="hover:text-brand" to="/visualizers">Visualizers</Link> / {t.name}</nav><div className="mb-5 flex flex-wrap gap-2">{tools.map((x) => <Link key={x.id} to={`/visualizers/${x.id}`} className={`chip ${x.id === t.id ? 'chip-on' : ''}`}>{x.name}</Link>)}</div><h1 className="mb-1 text-3xl font-extrabold tracking-tight">{t.name}</h1><p className="mb-6 max-w-2xl text-muted">{t.desc}</p><Suspense fallback={<p className="text-muted" role="status">Loading…</p>}><t.C /></Suspense></Page>;
}
