import { useEffect, useRef, useState, type ReactNode } from 'react';

function useSeq() {
  const [hl, setHl] = useState(-1); const t = useRef<number[]>([]);
  const clear = () => { t.current.forEach(clearTimeout); t.current = []; };
  const play = (seq: number[], ms = 450) => { clear(); seq.forEach((v, i) => t.current.push(window.setTimeout(() => setHl(v), i * ms))); t.current.push(window.setTimeout(() => setHl(-1), seq.length * ms + ms)); };
  useEffect(() => clear, []);
  return [hl, play] as const;
}
const Msg = ({ m }: { m: string }) => <p className="mt-3 rounded-lg border border-line bg-soft p-3 text-sm" aria-live="polite">{m || 'Choose an operation.'}</p>;
const Cell = ({ v, on, sub, dim }: { v: ReactNode; on?: boolean; sub?: string; dim?: boolean }) => (
  <div className="flex flex-col items-center"><div className={`grid h-12 min-w-[3rem] place-items-center rounded-md border-2 px-2 font-mono text-sm font-bold ${on ? 'border-brand bg-brand-tint' : 'border-line bg-white'} ${dim ? 'text-slate-300' : ''}`}>{v}</div>{sub !== undefined && <span className="mt-1 text-[11px] text-muted">{sub}</span>}</div>
);
function Num({ v, set, label = 'Value' }: { v: string; set: (s: string) => void; label?: string }) {
  return <label className="flex items-center gap-2 text-sm font-semibold">{label}<input className="input !w-24 font-mono" value={v} onChange={(e) => set(e.target.value)} aria-label={label} /></label>;
}
const B = ({ f, children, p }: { f: () => void; children: ReactNode; p?: boolean }) => <button className={p ? 'btn-primary' : 'btn-ghost'} onClick={f}>{children}</button>;
const num = (s: string) => (s.trim() !== '' && Number.isFinite(Number(s)) ? Number(s) : null);

function ArrayViz() {
  const [a, setA] = useState([5, 8, 2, 9]); const [v, setV] = useState('7'); const [ix, setIx] = useState('1'); const [m, setM] = useState(''); const [hl, play] = useSeq();
  const x = num(v), i = num(ix);
  return <div><div className="flex flex-wrap gap-2">{a.map((e, k) => <Cell key={k} v={e} on={hl === k} sub={`[${k}]`} />)}{a.length === 0 && <p className="text-sm text-muted">empty array</p>}</div>
    <div className="mt-4 flex flex-wrap items-center gap-3"><Num v={v} set={setV} /><Num v={ix} set={setIx} label="Index" />
      <B p f={() => { if (x === null || i === null || i < 0 || i > a.length) return setM('Enter a number and an index from 0 to ' + a.length + '.'); const n = [...a]; n.splice(i, 0, x); setA(n); setM(`Inserted ${x} at index ${i}. Elements from index ${i} onward each moved one place right: ${a.length - i} shift(s), so insertion in the middle is O(n).`); }}>Insert at index</B>
      <B f={() => { if (i === null || i < 0 || i >= a.length) return setM('Index out of range (0 to ' + (a.length - 1) + ').'); const n = [...a]; const [r] = n.splice(i, 1); setA(n); setM(`Deleted ${r} at index ${i}. ${a.length - 1 - i} element(s) shifted left: O(n).`); }}>Delete at index</B>
      <B f={() => { if (x === null) return setM('Enter a number to search for.'); const f = a.indexOf(x); const seq = f >= 0 ? Array.from({ length: f + 1 }, (_, k) => k) : a.map((_, k) => k); play(seq); setM(f >= 0 ? `Linear search found ${x} at index ${f} after ${f + 1} comparison(s).` : `${x} is not in the array: all ${a.length} elements were checked.`); }}>Search value</B></div>
    <Msg m={m} /><p className="mt-2 text-xs text-muted">Reading a[i] is O(1) because the address is computed from the index.</p></div>;
}
function ListViz() {
  const [a, setA] = useState([4, 7, 1]); const [v, setV] = useState('9'); const [m, setM] = useState(''); const [hl, play] = useSeq(); const x = num(v);
  return <div><div className="flex flex-wrap items-center gap-1"><span className="mr-1 text-xs font-bold text-muted">head →</span>{a.map((e, k) => <div key={k} className="flex items-center gap-1"><Cell v={e} on={hl === k} />{<span className="text-slate-400">→</span>}</div>)}<span className="font-mono text-xs text-slate-400">null</span></div>
    <div className="mt-4 flex flex-wrap items-center gap-3"><Num v={v} set={setV} />
      <B p f={() => { if (x === null) return setM('Enter a number.'); setA([x, ...a]); setM(`Inserted ${x} at the head: the new node points at the old head. O(1), no shifting.`); }}>Insert at head</B>
      <B f={() => { if (x === null) return setM('Enter a number.'); setA([...a, x]); setM(`Appended ${x}: walked ${a.length} node(s) to reach the tail, so O(n) without a tail pointer.`); }}>Insert at tail</B>
      <B f={() => { if (x === null) return setM('Enter a number.'); const k = a.indexOf(x); if (k < 0) return setM(`${x} not found, nothing deleted.`); setA(a.filter((_, j) => j !== k)); setM(`Deleted ${x}: the previous node now points to the next node (found after ${k + 1} comparison(s)).`); }}>Delete value</B>
      <B f={() => { if (x === null) return setM('Enter a number.'); const k = a.indexOf(x); play(k >= 0 ? Array.from({ length: k + 1 }, (_, j) => j) : a.map((_, j) => j)); setM(k >= 0 ? `Found ${x} at position ${k} (follow the links from the head).` : `${x} not found after visiting ${a.length} node(s).`); }}>Search</B>
      <B f={() => { play(a.map((_, k) => k)); setM('Traversal visits every node from head to tail.'); }}>Traverse</B></div><Msg m={m} /></div>;
}
function StackViz() {
  const [a, setA] = useState([3, 8]); const [v, setV] = useState('5'); const [m, setM] = useState(''); const x = num(v); const CAP = 8;
  return <div className="flex flex-wrap gap-8"><div className="flex w-28 flex-col-reverse gap-1 rounded-md border-2 border-dashed border-line p-2" style={{ minHeight: '12rem' }}>{a.map((e, k) => <Cell key={k} v={e} on={k === a.length - 1} sub={k === a.length - 1 ? '← top' : undefined} />)}</div>
    <div><div className="flex flex-wrap items-center gap-3"><Num v={v} set={setV} /><B p f={() => { if (x === null) return setM('Enter a number.'); if (a.length >= CAP) return setM(`Stack overflow: capacity is ${CAP}.`); setA([...a, x]); setM(`push(${x}): placed on top. O(1).`); }}>Push</B>
      <B f={() => { if (!a.length) return setM('Stack underflow: cannot pop an empty stack.'); setM(`pop(): removed ${a[a.length - 1]} (the most recently pushed item, LIFO).`); setA(a.slice(0, -1)); }}>Pop</B>
      <B f={() => setM(a.length ? `peek(): top is ${a[a.length - 1]}; nothing removed.` : 'Stack is empty.')}>Peek</B></div><Msg m={m} /></div></div>;
}
function QueueViz() {
  const [a, setA] = useState([3, 8]); const [v, setV] = useState('5'); const [m, setM] = useState(''); const x = num(v);
  return <div><div className="flex flex-wrap items-end gap-2">{a.map((e, k) => <Cell key={k} v={e} on={k === 0} sub={k === 0 ? 'front' : k === a.length - 1 ? 'rear' : ''} />)}{!a.length && <p className="text-sm text-muted">empty queue</p>}</div>
    <div className="mt-4 flex flex-wrap items-center gap-3"><Num v={v} set={setV} /><B p f={() => { if (x === null) return setM('Enter a number.'); setA([...a, x]); setM(`enqueue(${x}): added at the rear. O(1).`); }}>Enqueue</B>
      <B f={() => { if (!a.length) return setM('Queue underflow: nothing to dequeue.'); setM(`dequeue(): removed ${a[0]} from the front (first in, first out).`); setA(a.slice(1)); }}>Dequeue</B></div><Msg m={m} /></div>;
}
function CircularViz() {
  const N = 6; const [slots, setSlots] = useState<(number | null)[]>(Array(N).fill(null)); const [front, setFront] = useState(0); const [count, setCount] = useState(0); const [v, setV] = useState('5'); const [m, setM] = useState(''); const x = num(v);
  return <div><div className="flex flex-wrap gap-2">{slots.map((e, k) => <Cell key={k} v={e ?? '·'} dim={e === null} on={count > 0 && k === front} sub={`${k}${k === front && count ? ' front' : ''}${count > 0 && k === (front + count - 1) % N ? ' rear' : ''}`} />)}</div>
    <p className="mt-2 text-sm text-muted">front = {front}, count = {count}, capacity = {N}</p>
    <div className="mt-3 flex flex-wrap items-center gap-3"><Num v={v} set={setV} /><B p f={() => { if (x === null) return setM('Enter a number.'); if (count === N) return setM('Queue is full: count equals capacity, so enqueue is rejected.'); const idx = (front + count) % N; const s = [...slots]; s[idx] = x; setSlots(s); setCount(count + 1); setM(`enqueue(${x}): rear index = (front + count) % ${N} = ${idx}. The index wraps to 0 after ${N - 1}, reusing freed slots.`); }}>Enqueue</B>
      <B f={() => { if (!count) return setM('Queue is empty.'); const s = [...slots]; const r = s[front]; s[front] = null; setSlots(s); setFront((front + 1) % N); setCount(count - 1); setM(`dequeue(): removed ${r} at index ${front}. front becomes (${front} + 1) % ${N} = ${(front + 1) % N}.`); }}>Dequeue</B></div><Msg m={m} /></div>;
}
function HashViz() {
  const N = 7; const [b, setB] = useState<string[][]>(Array.from({ length: N }, () => [])); const [k, setK] = useState('apple'); const [m, setM] = useState('');
  const h = (s: string) => (/^\d+$/.test(s) ? Number(s) % N : [...s].reduce((a, c) => a + c.charCodeAt(0), 0) % N);
  const calc = (s: string) => /^\d+$/.test(s) ? `${s} % ${N}` : `(sum of character codes ${[...s].reduce((a, c) => a + c.charCodeAt(0), 0)}) % ${N}`;
  return <div><div className="space-y-1.5">{b.map((c, i) => <div key={i} className="flex items-center gap-2"><span className="w-6 text-right font-mono text-xs text-muted">{i}</span><div className="flex min-h-[2.5rem] flex-1 flex-wrap items-center gap-1 rounded-md border border-line px-2 py-1">{c.map((e) => <span key={e} className="rounded border border-brand bg-brand-tint px-2 py-0.5 font-mono text-xs">{e}</span>)}</div></div>)}</div>
    <div className="mt-4 flex flex-wrap items-center gap-3"><label className="flex items-center gap-2 text-sm font-semibold">Key<input className="input !w-32 font-mono" value={k} onChange={(e) => setK(e.target.value)} /></label>
      <B p f={() => { if (!k) return setM('Enter a key.'); const i = h(k); if (b[i].includes(k)) return setM(`${k} already exists in bucket ${i}.`); const n = b.map((c) => [...c]); n[i].push(k); setB(n); setM(`hash(${k}) = ${calc(k)} = ${i}. Stored in bucket ${i}${b[i].length ? ` — a collision: bucket already held ${b[i].join(', ')}, so keys are chained` : ''}.`); }}>Insert</B>
      <B f={() => { const i = h(k); const p = b[i].indexOf(k); setM(p >= 0 ? `Found: hash(${k}) = ${i}, then ${p + 1} comparison(s) in the chain. Average O(1).` : `hash(${k}) = ${i}; not in that bucket's chain, so it is not stored.`); }}>Search</B>
      <B f={() => { const i = h(k); if (!b[i].includes(k)) return setM(`${k} is not stored.`); const n = b.map((c) => [...c]); n[i] = n[i].filter((e) => e !== k); setB(n); setM(`Removed ${k} from bucket ${i}.`); }}>Delete</B></div><Msg m={m} /></div>;
}
interface N { v: number; l: N | null; r: N | null }
const ins = (n: N | null, v: number): N => (!n ? { v, l: null, r: null } : v < n.v ? { ...n, l: ins(n.l, v) } : v > n.v ? { ...n, r: ins(n.r, v) } : n);
const minV = (n: N): number => (n.l ? minV(n.l) : n.v);
const del = (n: N | null, v: number): N | null => { if (!n) return null; if (v < n.v) return { ...n, l: del(n.l, v) }; if (v > n.v) return { ...n, r: del(n.r, v) }; if (!n.l) return n.r; if (!n.r) return n.l; const s = minV(n.r); return { v: s, l: n.l, r: del(n.r, s) }; };
const inorder = (n: N | null): number[] => (n ? [...inorder(n.l), n.v, ...inorder(n.r)] : []);
const pre = (n: N | null): number[] => (n ? [n.v, ...pre(n.l), ...pre(n.r)] : []);
const post = (n: N | null): number[] => (n ? [...post(n.l), ...post(n.r), n.v] : []);
const level = (n: N | null): number[] => { const o: number[] = []; const q = n ? [n] : []; while (q.length) { const c = q.shift()!; o.push(c.v); if (c.l) q.push(c.l); if (c.r) q.push(c.r); } return o; };
const layout = (root: N | null) => { const pos = new Map<number, { x: number; y: number }>(); let i = 0; const walk = (n: N | null, d: number) => { if (!n) return; walk(n.l, d + 1); pos.set(n.v, { x: 30 + i++ * 46, y: 28 + d * 56 }); walk(n.r, d + 1); }; walk(root, 0); return pos; };
function Tree({ root, hl }: { root: N | null; hl: number | null }) {
  const pos = layout(root); const w = Math.max(300, pos.size * 46 + 40); const h = Math.max(...[...pos.values()].map((p) => p.y), 28) + 40; const edges: ReactNode[] = []; const nodes: ReactNode[] = [];
  const walk = (n: N | null) => { if (!n) return; const p = pos.get(n.v)!; [n.l, n.r].forEach((c) => { if (c) { const q = pos.get(c.v)!; edges.push(<line key={n.v + '-' + c.v} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#CBD5E1" strokeWidth="2" />); } }); nodes.push(<g key={n.v}><circle cx={p.x} cy={p.y} r="17" fill={hl === n.v ? '#1D4ED8' : '#fff'} stroke="#1D4ED8" strokeWidth="2" /><text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={hl === n.v ? '#fff' : '#0B1B33'}>{n.v}</text></g>); walk(n.l); walk(n.r); };
  walk(root); return <div className="overflow-x-auto"><svg width={w} height={h} role="img" aria-label="Tree diagram">{edges}{nodes}</svg></div>;
}
function BstViz() {
  const [root, setRoot] = useState<N | null>([50, 30, 70, 20, 40, 60].reduce<N | null>((t, v) => ins(t, v), null)); const [v, setV] = useState('35'); const [m, setM] = useState(''); const [hl, setHl] = useState<number | null>(null); const [, play] = useSeq(); const tm = useRef<number[]>([]);
  const x = num(v);
  const walkAnim = (order: number[]) => { tm.current.forEach(clearTimeout); tm.current = order.map((o, i) => window.setTimeout(() => setHl(o), i * 500)); tm.current.push(window.setTimeout(() => setHl(null), order.length * 500 + 300)); };
  useEffect(() => () => tm.current.forEach(clearTimeout), []); void play;
  return <div><Tree root={root} hl={hl} />
    <div className="mt-4 flex flex-wrap items-center gap-3"><Num v={v} set={setV} />
      <B p f={() => { if (x === null) return setM('Enter a number.'); if (inorder(root).includes(x)) return setM(`${x} is already in the tree (duplicates are ignored).`); setRoot(ins(root, x)); setM(`Inserted ${x}: smaller values go left, larger go right, from the root down to a free spot.`); }}>Insert</B>
      <B f={() => { if (x === null) return setM('Enter a number.'); if (!inorder(root).includes(x)) return setM(`${x} is not in the tree.`); setRoot(del(root, x)); setM(`Deleted ${x}. A node with two children is replaced by its in-order successor (smallest value in the right subtree).`); }}>Delete</B>
      <B f={() => { if (x === null) return setM('Enter a number.'); const path: number[] = []; let c = root; while (c) { path.push(c.v); if (x === c.v) break; c = x < c.v ? c.l : c.r; } walkAnim(path); setM(path[path.length - 1] === x ? `Found ${x} after ${path.length} comparison(s): at each node go left if smaller, right if larger.` : `${x} not found (searched path: ${path.join(' → ')}).`); }}>Search</B></div>
    <div className="mt-3 flex flex-wrap gap-2">{([['In-order', inorder], ['Pre-order', pre], ['Post-order', post], ['Level-order', level]] as const).map(([n, f]) => <button key={n} className="chip" onClick={() => { const o = f(root); walkAnim(o); setM(`${n} traversal: ${o.join(', ')}${n === 'In-order' ? ' (sorted order for a BST)' : ''}.`); }}>{n}</button>)}</div><Msg m={m} /></div>;
}
function HeapViz() {
  const [a, setA] = useState([3, 8, 5, 12, 9]); const [v, setV] = useState('2'); const [m, setM] = useState(''); const x = num(v);
  const pos = a.map((_, i) => { const d = Math.floor(Math.log2(i + 1)); const k = i + 1 - 2 ** d; const slots = 2 ** d; return { x: (k + 0.5) * (360 / slots) + 20, y: 28 + d * 56 }; });
  return <div><div className="overflow-x-auto"><svg width="400" height={28 + Math.max(0, Math.floor(Math.log2(Math.max(1, a.length)))) * 56 + 36} role="img" aria-label="Min-heap tree">{a.map((_, i) => i > 0 && <line key={'l' + i} x1={pos[(i - 1) >> 1].x} y1={pos[(i - 1) >> 1].y} x2={pos[i].x} y2={pos[i].y} stroke="#CBD5E1" strokeWidth="2" />)}{a.map((e, i) => <g key={i}><circle cx={pos[i].x} cy={pos[i].y} r="17" fill={i === 0 ? '#EEF3FF' : '#fff'} stroke="#1D4ED8" strokeWidth="2" /><text x={pos[i].x} y={pos[i].y + 4} textAnchor="middle" fontSize="12" fontWeight="700">{e}</text></g>)}</svg></div>
    <div className="mt-2 flex flex-wrap gap-2">{a.map((e, i) => <Cell key={i} v={e} sub={`[${i}]`} on={i === 0} />)}</div>
    <div className="mt-4 flex flex-wrap items-center gap-3"><Num v={v} set={setV} />
      <B p f={() => { if (x === null) return setM('Enter a number.'); const h = [...a, x]; let i = h.length - 1; let swaps = 0; while (i > 0 && h[(i - 1) >> 1] > h[i]) { const p = (i - 1) >> 1; [h[p], h[i]] = [h[i], h[p]]; i = p; swaps++; } setA(h); setM(`Inserted ${x} at the end, then sifted up with ${swaps} swap(s) until its parent was not larger. O(log n).`); }}>Insert</B>
      <B f={() => { if (!a.length) return setM('Heap is empty.'); const h = [...a]; const top = h[0]; const last = h.pop()!; if (h.length) { h[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let s = i; if (l < h.length && h[l] < h[s]) s = l; if (r < h.length && h[r] < h[s]) s = r; if (s === i) break; [h[s], h[i]] = [h[i], h[s]]; i = s; } } setA(h); setM(`Extracted the minimum, ${top}. The last element moved to the root and sifted down. O(log n).`); }}>Extract min</B></div><Msg m={m} />
    <p className="mt-2 text-xs text-muted">Min-heap: every parent is ≤ its children. Children of index i are at 2i+1 and 2i+2.</p></div>;
}
function GraphViz() {
  const P: Record<string, [number, number]> = { A: [60, 40], B: [180, 30], C: [300, 60], D: [90, 150], E: [210, 140], F: [320, 160] };
  const [edges, setEdges] = useState<[string, string][]>([['A', 'B'], ['A', 'D'], ['B', 'C'], ['B', 'E'], ['D', 'E'], ['C', 'F']]); const [from, setFrom] = useState('A'); const [to, setTo] = useState('F'); const [start, setStart] = useState('A'); const [m, setM] = useState(''); const [hl, setHl] = useState<string | null>(null); const tm = useRef<number[]>([]);
  const adj = (g: string) => edges.flatMap(([a, b]) => (a === g ? [b] : b === g ? [a] : [])).sort();
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const trav = (kind: 'BFS' | 'DFS') => { const seen = new Set([start]); const order: string[] = []; const q = [start]; if (kind === 'BFS') { while (q.length) { const c = q.shift()!; order.push(c); adj(c).forEach((n) => { if (!seen.has(n)) { seen.add(n); q.push(n); } }); } } else { const vis = new Set<string>(); const go = (c: string) => { vis.add(c); order.push(c); adj(c).forEach((n) => { if (!vis.has(n)) go(n); }); }; go(start); }
    tm.current.forEach(clearTimeout); tm.current = order.map((o, i) => window.setTimeout(() => setHl(o), i * 600)); tm.current.push(window.setTimeout(() => setHl(null), order.length * 600 + 300)); setM(`${kind} from ${start}: ${order.join(' → ')}.`); };
  const names = Object.keys(P);
  return <div><svg width="380" height="200" role="img" aria-label="Graph diagram">{edges.map(([a, b]) => <line key={a + b} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} stroke="#94A3B8" strokeWidth="2" />)}{names.map((n) => <g key={n}><circle cx={P[n][0]} cy={P[n][1]} r="17" fill={hl === n ? '#1D4ED8' : '#fff'} stroke="#1D4ED8" strokeWidth="2" /><text x={P[n][0]} y={P[n][1] + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={hl === n ? '#fff' : '#0B1B33'}>{n}</text></g>)}</svg>
    <div className="table-wrap my-3 max-w-md"><table><thead><tr><th>Vertex</th><th>Adjacency list</th></tr></thead><tbody>{names.map((n) => <tr key={n}><td className="font-bold text-ink">{n}</td><td className="font-mono">{adj(n).join(', ') || '-'}</td></tr>)}</tbody></table></div>
    <div className="flex flex-wrap items-center gap-3">{[['Edge from', from, setFrom], ['to', to, setTo]].map(([l, val, set]) => <label key={l as string} className="flex items-center gap-2 text-sm font-semibold">{l as string}<select className="input !w-auto" value={val as string} onChange={(e) => (set as (s: string) => void)(e.target.value)}>{names.map((n) => <option key={n}>{n}</option>)}</select></label>)}
      <B p f={() => { if (from === to) return setM('An edge needs two different vertices.'); if (edges.some(([a, b]) => (a === from && b === to) || (a === to && b === from))) return setM('That edge already exists.'); setEdges([...edges, [from, to]]); setM(`Added undirected edge ${from}–${to}.`); }}>Add edge</B></div>
    <div className="mt-3 flex flex-wrap items-center gap-3"><label className="flex items-center gap-2 text-sm font-semibold">Start<select className="input !w-auto" value={start} onChange={(e) => setStart(e.target.value)}>{names.map((n) => <option key={n}>{n}</option>)}</select></label><B f={() => trav('BFS')}>BFS</B><B f={() => trav('DFS')}>DFS</B></div><Msg m={m} /></div>;
}
interface TN { c: Record<string, TN>; end: boolean }
const tIns = (r: TN, w: string): TN => { const n: TN = JSON.parse(JSON.stringify(r)); let c = n; for (const ch of w) { c.c[ch] ??= { c: {}, end: false }; c = c.c[ch]; } c.end = true; return n; };
function TrieNode({ n, ch, path, hl }: { n: TN; ch: string; path: string; hl: string }) {
  return <li><span className={`inline-block rounded border px-1.5 font-mono text-xs ${hl.startsWith(path) && path ? 'border-brand bg-brand-tint' : 'border-line'}`}>{ch || 'root'}{n.end ? ' ✓' : ''}</span>{Object.keys(n.c).length > 0 && <ul className="ml-4 border-l border-line pl-3">{Object.keys(n.c).sort().map((k) => <TrieNode key={k} n={n.c[k]} ch={k} path={path + k} hl={hl} />)}</ul>}</li>;
}
function TrieViz() {
  const [root, setRoot] = useState<TN>(['car', 'cat', 'dog'].reduce(tIns, { c: {}, end: false })); const [w, setW] = useState('cart'); const [m, setM] = useState(''); const [hl, setHl] = useState('');
  const find = (s: string) => { let c = root; for (const ch of s) { if (!c.c[ch]) return null; c = c.c[ch]; } return c; };
  const ok = /^[a-z]+$/.test(w);
  return <div><ul className="ml-1"><TrieNode n={root} ch="" path="" hl={hl} /></ul>
    <div className="mt-4 flex flex-wrap items-center gap-3"><label className="flex items-center gap-2 text-sm font-semibold">Word<input className="input !w-32 font-mono" value={w} onChange={(e) => setW(e.target.value.toLowerCase())} /></label>
      <B p f={() => { if (!ok) return setM('Use lowercase letters a–z only.'); setRoot(tIns(root, w)); setHl(w); setM(`Inserted "${w}": followed existing letters and created new nodes for the rest. ✓ marks the end of a word. O(length).`); }}>Insert</B>
      <B f={() => { if (!ok) return setM('Use lowercase letters a–z only.'); const n = find(w); setHl(w); setM(n?.end ? `"${w}" is in the trie.` : n ? `"${w}" is only a prefix of stored words, not a stored word itself.` : `"${w}" is not in the trie: the path breaks.`); }}>Search word</B>
      <B f={() => { if (!ok) return setM('Use lowercase letters a–z only.'); setHl(w); setM(find(w) ? `Yes, at least one stored word starts with "${w}".` : `No stored word starts with "${w}".`); }}>Starts with</B></div><Msg m={m} /></div>;
}

const parts = { Array: <ArrayViz />, 'Linked list': <ListViz />, Stack: <StackViz />, Queue: <QueueViz />, 'Circular queue': <CircularViz />, 'Hash table': <HashViz />, 'Binary search tree': <BstViz />, 'Heap (min)': <HeapViz />, Graph: <GraphViz />, Trie: <TrieViz /> } as const;
export default function Structures() {
  const keys = Object.keys(parts) as (keyof typeof parts)[]; const [k, setK] = useState<keyof typeof parts>('Array');
  return <div><div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Data structure">{keys.map((x) => <button key={x} role="tab" aria-selected={x === k} className={`chip ${x === k ? 'chip-on' : ''}`} onClick={() => setK(x)}>{x}</button>)}</div><div key={k}>{parts[k]}</div></div>;
}
