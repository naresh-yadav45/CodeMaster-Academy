import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Pause, Play, RotateCcw, Shuffle, SkipBack, SkipForward } from 'lucide-react';

interface BarFrame { arr: number[]; hi: number[]; done: number[]; mark?: number[]; note: string }
const rnd = (n = 10) => Array.from({ length: n }, () => 5 + Math.floor(Math.random() * 90));

// ───── sorting frame generators ─────
function bubble(a0: number[]): BarFrame[] {
  const a = [...a0], f: BarFrame[] = [], done: number[] = []; f.push({ arr: [...a], hi: [], done: [], note: 'Start. Compare neighbours and swap if out of order.' });
  for (let p = 0; p < a.length - 1; p++) { let sw = false; for (let i = 0; i < a.length - p - 1; i++) { f.push({ arr: [...a], hi: [i, i + 1], done: [...done], note: `Compare ${a[i]} and ${a[i + 1]}.` }); if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; sw = true; f.push({ arr: [...a], hi: [i, i + 1], done: [...done], note: `${a[i + 1]} > ${a[i]}: swapped.` }); } } done.push(a.length - 1 - p); if (!sw) break; }
  f.push({ arr: [...a], hi: [], done: a.map((_, i) => i), note: 'Sorted.' }); return f;
}
function selection(a0: number[]): BarFrame[] {
  const a = [...a0], f: BarFrame[] = [], done: number[] = [];
  for (let i = 0; i < a.length; i++) { let m = i; for (let j = i + 1; j < a.length; j++) { f.push({ arr: [...a], hi: [m, j], done: [...done], note: `Looking for the smallest in the unsorted part. Current minimum: ${a[m]}. Checking ${a[j]}.` }); if (a[j] < a[m]) m = j; } if (m !== i) { [a[i], a[m]] = [a[m], a[i]]; f.push({ arr: [...a], hi: [i, m], done: [...done], note: `Swap the minimum into position ${i}.` }); } done.push(i); }
  f.push({ arr: [...a], hi: [], done: a.map((_, i) => i), note: 'Sorted.' }); return f;
}
function insertion(a0: number[]): BarFrame[] {
  const a = [...a0], f: BarFrame[] = [];
  for (let i = 1; i < a.length; i++) { let j = i; f.push({ arr: [...a], hi: [i], done: [], mark: Array.from({ length: i }, (_, k) => k), note: `Take ${a[i]} and insert it into the sorted left part.` }); while (j > 0 && a[j - 1] > a[j]) { [a[j - 1], a[j]] = [a[j], a[j - 1]]; j--; f.push({ arr: [...a], hi: [j, j + 1], done: [], mark: Array.from({ length: i + 1 }, (_, k) => k), note: 'Shift larger element right (swap).' }); } }
  f.push({ arr: [...a], hi: [], done: a.map((_, i) => i), note: 'Sorted.' }); return f;
}
function merge(a0: number[]): BarFrame[] {
  const a = [...a0], f: BarFrame[] = [{ arr: [...a], hi: [], done: [], note: 'Merge sort: split in halves, sort each, merge them.' }];
  const rec = (l: number, r: number) => { if (r - l < 1) return; const m = (l + r) >> 1; rec(l, m); rec(m + 1, r); const L = a.slice(l, m + 1), R = a.slice(m + 1, r + 1); let i = 0, j = 0, k = l; f.push({ arr: [...a], hi: [], mark: Array.from({ length: r - l + 1 }, (_, x) => l + x), done: [], note: `Merge [${L.join(', ')}] and [${R.join(', ')}].` }); while (i < L.length || j < R.length) { a[k] = j >= R.length || (i < L.length && L[i] <= R[j]) ? L[i++] : R[j++]; f.push({ arr: [...a], hi: [k], mark: Array.from({ length: r - l + 1 }, (_, x) => l + x), done: [], note: `Write ${a[k]} into position ${k}.` }); k++; } };
  rec(0, a.length - 1); f.push({ arr: [...a], hi: [], done: a.map((_, i) => i), note: 'Sorted. Always O(n log n), but needs extra memory for the merge.' }); return f;
}
function quick(a0: number[]): BarFrame[] {
  const a = [...a0], f: BarFrame[] = [{ arr: [...a], hi: [], done: [], note: 'Quick sort: choose a pivot, put smaller values left and larger right, then repeat on each side.' }], done = new Set<number>();
  const rec = (l: number, r: number) => { if (l > r) return; if (l === r) { done.add(l); return; } const p = a[r]; let i = l; f.push({ arr: [...a], hi: [r], done: [...done], note: `Pivot = ${p} (last element of this range).` }); for (let j = l; j < r; j++) { f.push({ arr: [...a], hi: [j, r], done: [...done], note: `Is ${a[j]} < pivot ${p}?` }); if (a[j] < p) { [a[i], a[j]] = [a[j], a[i]]; if (i !== j) f.push({ arr: [...a], hi: [i, j], done: [...done], note: `Yes: swap to the smaller side.` }); i++; } } [a[i], a[r]] = [a[r], a[i]]; done.add(i); f.push({ arr: [...a], hi: [i], done: [...done], note: `Pivot ${p} is now in its final position ${i}.` }); rec(l, i - 1); rec(i + 1, r); };
  rec(0, a.length - 1); f.push({ arr: [...a], hi: [], done: a.map((_, i) => i), note: 'Sorted. Average O(n log n), worst O(n²) with bad pivots.' }); return f;
}
function heapSort(a0: number[]): BarFrame[] {
  const a = [...a0], f: BarFrame[] = [{ arr: [...a], hi: [], done: [], note: 'Heap sort: build a max-heap, then repeatedly move the maximum to the end.' }]; const done: number[] = [];
  const sift = (n: number, i: number) => { for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < n && a[l] > a[m]) m = l; if (r < n && a[r] > a[m]) m = r; if (m === i) return; [a[m], a[i]] = [a[i], a[m]]; f.push({ arr: [...a], hi: [i, m], done: [...done], note: `Sift down: swap parent ${a[m]} with larger child.` }); i = m; } };
  for (let i = (a.length >> 1) - 1; i >= 0; i--) sift(a.length, i);
  f.push({ arr: [...a], hi: [0], done: [], note: 'Max-heap built: the largest value is at index 0.' });
  for (let e = a.length - 1; e > 0; e--) { [a[0], a[e]] = [a[e], a[0]]; done.push(e); f.push({ arr: [...a], hi: [0, e], done: [...done], note: `Move the maximum ${a[e]} to position ${e}.` }); sift(e, 0); }
  f.push({ arr: [...a], hi: [], done: a.map((_, i) => i), note: 'Sorted. O(n log n), in place, not stable.' }); return f;
}
function linear(a: number[], t: number): BarFrame[] {
  const f: BarFrame[] = []; for (let i = 0; i < a.length; i++) { f.push({ arr: a, hi: [i], done: [], note: `Is a[${i}] = ${a[i]} equal to ${t}?` }); if (a[i] === t) { f.push({ arr: a, hi: [], done: [i], note: `Found ${t} at index ${i} after ${i + 1} comparison(s).` }); return f; } } f.push({ arr: a, hi: [], done: [], note: `${t} is not in the array (${a.length} comparisons).` }); return f;
}
function binary(a: number[], t: number): BarFrame[] {
  const f: BarFrame[] = []; let lo = 0, hi = a.length - 1; const range = () => Array.from({ length: Math.max(0, hi - lo + 1) }, (_, k) => lo + k);
  while (lo <= hi) { const mid = lo + ((hi - lo) >> 1); f.push({ arr: a, hi: [mid], mark: range(), done: [], note: `Search range [${lo}..${hi}]. Middle index ${mid} holds ${a[mid]}.` }); if (a[mid] === t) { f.push({ arr: a, hi: [], done: [mid], note: `Found ${t} at index ${mid}.` }); return f; } if (a[mid] < t) { f.push({ arr: a, hi: [mid], mark: range(), done: [], note: `${a[mid]} < ${t}: discard the left half.` }); lo = mid + 1; } else { f.push({ arr: a, hi: [mid], mark: range(), done: [], note: `${a[mid]} > ${t}: discard the right half.` }); hi = mid - 1; } }
  f.push({ arr: a, hi: [], done: [], note: `The range is empty: ${t} is not present.` }); return f;
}

// ───── graph algorithms ─────
const GP: Record<string, [number, number]> = { A: [50, 50], B: [170, 30], C: [290, 60], D: [80, 160], E: [200, 150], F: [320, 170] };
const GE: [string, string, number][] = [['A', 'B', 4], ['A', 'D', 2], ['B', 'C', 5], ['B', 'E', 1], ['D', 'E', 7], ['C', 'F', 3], ['E', 'F', 2]];
interface GFrame { visited: string[]; current: string | null; dist?: Record<string, number>; frontier: string[]; note: string; edges?: [string, string][] }
const nb = (n: string) => GE.flatMap(([a, b, w]) => (a === n ? [[b, w] as [string, number]] : b === n ? [[a, w] as [string, number]] : [])).sort((x, y) => x[0].localeCompare(y[0]));
function bfs(): GFrame[] { const f: GFrame[] = [], seen = ['A'], q = ['A'], vis: string[] = []; f.push({ visited: [], current: null, frontier: [...q], note: 'BFS from A: explore all neighbours at the current distance before going deeper. Uses a queue.' }); while (q.length) { const c = q.shift()!; vis.push(c); f.push({ visited: [...vis], current: c, frontier: [...q], note: `Dequeue ${c} and visit it.` }); for (const [n] of nb(c)) if (!seen.includes(n)) { seen.push(n); q.push(n); f.push({ visited: [...vis], current: c, frontier: [...q], note: `Enqueue unseen neighbour ${n}.` }); } } f.push({ visited: [...vis], current: null, frontier: [], note: `Done. BFS order: ${vis.join(' → ')}. O(V + E).` }); return f; }
function dfs(): GFrame[] { const f: GFrame[] = [], vis: string[] = [], st: string[] = []; f.push({ visited: [], current: null, frontier: [], note: 'DFS from A: go as deep as possible, then backtrack. Uses recursion (the call stack).' }); const go = (c: string) => { vis.push(c); st.push(c); f.push({ visited: [...vis], current: c, frontier: [...st], note: `Visit ${c}. Recursion stack: ${st.join(' → ')}.` }); for (const [n] of nb(c)) if (!vis.includes(n)) go(n); st.pop(); f.push({ visited: [...vis], current: c, frontier: [...st], note: `Nothing new from ${c}: backtrack.` }); }; go('A'); f.push({ visited: [...vis], current: null, frontier: [], note: `Done. DFS order: ${vis.join(' → ')}. O(V + E).` }); return f; }
function dijkstra(): GFrame[] {
  const f: GFrame[] = [], dist: Record<string, number> = Object.fromEntries(Object.keys(GP).map((k) => [k, Infinity])), done: string[] = []; dist.A = 0;
  f.push({ visited: [], current: null, dist: { ...dist }, frontier: ['A'], note: "Dijkstra from A: always settle the unvisited vertex with the smallest known distance, then relax its edges. Edge weights must not be negative." });
  while (done.length < 6) { const c = Object.keys(dist).filter((k) => !done.includes(k)).sort((a, b) => dist[a] - dist[b])[0]; if (dist[c] === Infinity) break; done.push(c); f.push({ visited: [...done], current: c, dist: { ...dist }, frontier: [], note: `Settle ${c} (distance ${dist[c]}).` }); for (const [n, w] of nb(c)) if (!done.includes(n) && dist[c] + w < dist[n]) { dist[n] = dist[c] + w; f.push({ visited: [...done], current: c, dist: { ...dist }, frontier: [n], note: `Relax ${c}–${n} (weight ${w}): distance to ${n} improves to ${dist[n]}.` }); } }
  f.push({ visited: [...done], current: null, dist: { ...dist }, frontier: [], note: `Done. Shortest distances from A: ${Object.entries(dist).map(([k, v]) => `${k}=${v}`).join(', ')}. O((V + E) log V) with a priority queue.` }); return f;
}

// ───── recursion: fib(4) call tree ─────
interface FibNode { id: number; n: number; x: number; y: number; kids: number[] }
function fibTree() {
  const nodes: FibNode[] = []; let leaf = 0; const frames: { state: Record<number, string>; note: string }[] = []; const state: Record<number, string> = {};
  const snap = (note: string) => frames.push({ state: { ...state }, note });
  const build = (n: number, d: number): number => { const id = nodes.length; const node: FibNode = { id, n, x: 0, y: 24 + d * 54, kids: [] }; nodes.push(node); state[id] = 'pending'; if (n >= 2) { node.kids = [build(n - 1, d + 1), build(n - 2, d + 1)]; node.x = (nodes[node.kids[0]].x + nodes[node.kids[1]].x) / 2; } else node.x = 30 + leaf++ * 56; return id; };
  build(4, 0); Object.keys(state).forEach((k) => (state[Number(k)] = 'pending')); snap('fib(n) = fib(n-1) + fib(n-2), with fib(0) = 0 and fib(1) = 1. Watch the calls: grey = not called yet.');
  const val = (n: number): number => (n < 2 ? n : val(n - 1) + val(n - 2));
  const walk = (id: number) => { const nd = nodes[id]; state[id] = 'active'; snap(`Call fib(${nd.n}).`); nd.kids.forEach(walk); state[id] = 'done'; snap(nd.n < 2 ? `fib(${nd.n}) is a base case: return ${nd.n}.` : `fib(${nd.n}) = ${val(nd.n - 1)} + ${val(nd.n - 2)} = ${val(nd.n)}. Return it.`); };
  walk(0); snap('Done. fib(4) = 3 took 9 calls; notice fib(2) was computed twice (overlapping subproblems), which dynamic programming avoids.'); return { nodes, frames };
}
function dpFrames() {
  const n = 9; const f: { dp: (number | null)[]; i: number; note: string }[] = []; const dp: (number | null)[] = Array(n + 1).fill(null);
  f.push({ dp: [...dp], i: -1, note: 'Bottom-up dynamic programming for Fibonacci: fill a table from the smallest subproblem upward. Each value is computed once.' });
  for (let i = 0; i <= n; i++) { dp[i] = i < 2 ? i : (dp[i - 1] as number) + (dp[i - 2] as number); f.push({ dp: [...dp], i, note: i < 2 ? `Base case: dp[${i}] = ${i}.` : `dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.` }); }
  f.push({ dp: [...dp], i: n, note: `fib(${n}) = ${dp[n]}. Table approach: ${n + 1} steps, O(n). Plain recursion for the same value makes 109 calls (it grows exponentially).` }); return f;
}

const GROUPS: Record<string, string[]> = { Sorting: ['bubble', 'selection', 'insertion', 'merge', 'quick', 'heap'], Searching: ['linear', 'binary'], Graphs: ['bfs', 'dfs', 'dijkstra'], Recursion: ['recursion'], 'Dynamic programming': ['dp'] };
const LABEL: Record<string, string> = { bubble: 'Bubble sort', selection: 'Selection sort', insertion: 'Insertion sort', merge: 'Merge sort', quick: 'Quick sort', heap: 'Heap sort', linear: 'Linear search', binary: 'Binary search', bfs: 'BFS', dfs: 'DFS', dijkstra: "Dijkstra's algorithm", recursion: 'Recursion (Fibonacci tree)', dp: 'Dynamic programming (Fibonacci table)' };
const FACT: Record<string, string> = { bubble: 'Time O(n²), space O(1), stable', selection: 'Time O(n²), space O(1), not stable', insertion: 'Time O(n²) worst, O(n) best, space O(1), stable', merge: 'Time O(n log n), space O(n), stable', quick: 'Time O(n log n) average, O(n²) worst, space O(log n)', heap: 'Time O(n log n), space O(1), not stable', linear: 'Time O(n), works on unsorted data', binary: 'Time O(log n), requires sorted data', bfs: 'Time O(V + E), finds fewest-edge paths', dfs: 'Time O(V + E)', dijkstra: 'Time O((V + E) log V) with a heap', recursion: 'Naive Fibonacci is exponential time', dp: 'Fibonacci table: O(n) time' };

export default function Algorithms() {
  const [sp, setSp] = useSearchParams(); const start = sp.get('a'); const key0 = start && LABEL[start] ? start : start === 'sorting' ? 'bubble' : 'bubble';
  const [algo, setAlgo] = useState(key0); const [arr, setArr] = useState(() => rnd(10)); const [target, setTarget] = useState(0);
  const [i, setI] = useState(0); const [play, setPlay] = useState(false); const [speed, setSpeed] = useState(500);
  const sorted = useMemo(() => [...arr].sort((a, b) => a - b), [arr]);
  const tgt = target || (algo === 'binary' ? sorted[3] : arr[4]);
  const kind = GROUPS.Sorting.includes(algo) || GROUPS.Searching.includes(algo) ? 'bars' : GROUPS.Graphs.includes(algo) ? 'graph' : algo;
  const frames = useMemo(() => {
    switch (algo) { case 'bubble': return bubble(arr); case 'selection': return selection(arr); case 'insertion': return insertion(arr); case 'merge': return merge(arr); case 'quick': return quick(arr); case 'heap': return heapSort(arr); case 'linear': return linear(arr, tgt); case 'binary': return binary(sorted, tgt); case 'bfs': return bfs(); case 'dfs': return dfs(); case 'dijkstra': return dijkstra(); case 'recursion': return fibTree().frames; default: return dpFrames(); }
  }, [algo, arr, tgt, sorted]);
  const tree = useMemo(() => fibTree(), []);
  const last = frames.length - 1; const idx = Math.min(i, last);
  useEffect(() => { setI(0); setPlay(false); }, [algo, arr, tgt]);
  useEffect(() => { if (!play) return; if (idx >= last) { setPlay(false); return; } const t = setTimeout(() => setI(idx + 1), speed); return () => clearTimeout(t); }, [play, idx, last, speed]);
  const pick = (a: string) => { setAlgo(a); setSp({ a }); };

  let view: ReactNode = null; let note = '';
  if (kind === 'bars') { const fr = frames[idx] as BarFrame; note = fr.note; const mx = Math.max(...fr.arr); view = <div className="flex h-56 items-end gap-1.5 overflow-x-auto rounded-lg border border-line p-3" role="img" aria-label="Array shown as bars">{fr.arr.map((v, k) => <div key={k} className="flex min-w-[1.6rem] flex-1 flex-col items-center justify-end"><span className="mb-1 text-[11px] font-bold">{v}</span><div className="w-full rounded-t" style={{ height: `${(v / mx) * 85}%`, background: fr.done.includes(k) ? '#0F7B4F' : fr.hi.includes(k) ? '#1D4ED8' : fr.mark?.includes(k) ? '#93B4F5' : '#CBD5E1' }} /></div>)}</div>; }
  else if (kind === 'graph') { const fr = frames[idx] as GFrame; note = fr.note; view = <div className="grid gap-4 md:grid-cols-[1fr_16rem]"><svg width="380" height="210" role="img" aria-label="Graph">{GE.map(([a, b, w]) => <g key={a + b}><line x1={GP[a][0]} y1={GP[a][1]} x2={GP[b][0]} y2={GP[b][1]} stroke="#94A3B8" strokeWidth="2" /><text x={(GP[a][0] + GP[b][0]) / 2} y={(GP[a][1] + GP[b][1]) / 2 - 4} fontSize="11" fill="#4B5B73" textAnchor="middle">{algo === 'dijkstra' ? w : ''}</text></g>)}{Object.keys(GP).map((n) => <g key={n}><circle cx={GP[n][0]} cy={GP[n][1]} r="18" fill={fr.current === n ? '#1D4ED8' : fr.visited.includes(n) ? '#D6E4FF' : '#fff'} stroke="#1D4ED8" strokeWidth="2" /><text x={GP[n][0]} y={GP[n][1] + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={fr.current === n ? '#fff' : '#0B1B33'}>{n}</text></g>)}</svg>
    <div className="space-y-2 text-sm"><div className="card p-3"><b>{algo === 'bfs' ? 'Queue' : algo === 'dfs' ? 'Stack' : 'Updated'}:</b> <span className="font-mono">{fr.frontier.join(', ') || '(empty)'}</span></div><div className="card p-3"><b>Visited:</b> <span className="font-mono">{fr.visited.join(', ') || '(none)'}</span></div>{fr.dist && <div className="card p-3"><b>Distances:</b> <span className="font-mono">{Object.entries(fr.dist).map(([k, v]) => `${k}=${v === Infinity ? '∞' : v}`).join(' ')}</span></div>}</div></div>; }
  else if (kind === 'recursion') { const fr = frames[idx] as { state: Record<number, string>; note: string }; note = fr.note; view = <div className="overflow-x-auto"><svg width="320" height="230" role="img" aria-label="Call tree">{tree.nodes.flatMap((n) => n.kids.map((k) => <line key={n.id + '-' + k} x1={n.x} y1={n.y} x2={tree.nodes[k].x} y2={tree.nodes[k].y} stroke="#CBD5E1" strokeWidth="2" />))}{tree.nodes.map((n) => <g key={n.id}><circle cx={n.x} cy={n.y} r="19" fill={fr.state[n.id] === 'active' ? '#1D4ED8' : fr.state[n.id] === 'done' ? '#D1F0E0' : '#F1F5F9'} stroke="#1D4ED8" strokeWidth="2" /><text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={fr.state[n.id] === 'active' ? '#fff' : '#0B1B33'}>f({n.n})</text></g>)}</svg></div>; }
  else { const fr = frames[idx] as { dp: (number | null)[]; i: number; note: string }; note = fr.note; view = <div className="flex flex-wrap gap-2">{fr.dp.map((v, k) => <div key={k} className="flex flex-col items-center"><div className={`grid h-12 w-12 place-items-center rounded-md border-2 font-mono font-bold ${k === fr.i ? 'border-brand bg-brand-tint' : 'border-line'}`}>{v ?? ''}</div><span className="mt-1 text-[11px] text-muted">dp[{k}]</span></div>)}</div>; }

  return (
    <div>
      <div className="mb-4 space-y-2">{Object.entries(GROUPS).map(([g, items]) => <div key={g} className="flex flex-wrap items-center gap-2"><span className="w-36 text-xs font-bold text-muted">{g}</span>{items.map((a) => <button key={a} aria-pressed={a === algo} className={`chip ${a === algo ? 'chip-on' : ''}`} onClick={() => pick(a)}>{LABEL[a]}</button>)}</div>)}</div>
      <p className="mb-3 text-sm text-muted"><strong className="text-ink">{LABEL[algo]}:</strong> {FACT[algo]}</p>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button className="btn-ghost" disabled={idx === 0} onClick={() => { setPlay(false); setI(idx - 1); }}><SkipBack size={15} />Step back</button>
        <button className="btn-primary" onClick={() => { if (idx >= last) setI(0); setPlay(!play); }}>{play ? <Pause size={15} /> : <Play size={15} />}{play ? 'Pause' : 'Play'}</button>
        <button className="btn-ghost" disabled={idx >= last} onClick={() => { setPlay(false); setI(idx + 1); }}>Step<SkipForward size={15} /></button>
        <button className="btn-ghost" onClick={() => { setPlay(false); setI(0); }}><RotateCcw size={15} />Reset</button>
        {kind === 'bars' && <button className="btn-ghost" onClick={() => { setArr(rnd(10)); setTarget(0); }}><Shuffle size={15} />New data</button>}
        {(algo === 'linear' || algo === 'binary') && <label className="flex items-center gap-2 text-sm font-semibold">Target<select className="input !w-auto" value={tgt} onChange={(e) => setTarget(Number(e.target.value))}>{[...sorted, 1].map((v, k) => <option key={k} value={v}>{k === sorted.length ? '1 (absent)' : v}</option>)}</select></label>}
        <label className="ml-auto flex items-center gap-2 text-sm font-semibold">Speed<input type="range" min={100} max={1200} step={100} value={1300 - speed} onChange={(e) => setSpeed(1300 - Number(e.target.value))} aria-label="Animation speed" /></label>
      </div>
      <div className="mb-1 text-sm text-muted">Step {idx + 1} of {frames.length}</div>
      {view}
      <p className="mt-4 rounded-lg border border-line bg-soft p-4 text-sm" aria-live="polite"><strong>Explanation:</strong> {note}</p>
    </div>
  );
}
