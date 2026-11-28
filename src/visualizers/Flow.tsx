import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';

interface Step { line: number; vars: Record<string, string | number>; stack: string[]; out: string[]; note: string }
interface Prog { name: string; code: string[]; steps: Step[] }
const s = (line: number, vars: Record<string, string | number>, stack: string[], out: string[], note: string): Step => ({ line, vars, stack, out, note });
const M = ['main'];

const progs: Prog[] = [
  { name: 'Loop: sum of 1 to 3', code: ['let sum = 0;', 'for (let i = 1; i <= 3; i++) {', '  sum += i;', '}', 'console.log(sum);'], steps: [
    s(1, { sum: 0 }, M, [], 'Create the variable sum and store 0.'),
    s(2, { sum: 0, i: 1 }, M, [], 'The loop starts with i = 1. The condition 1 <= 3 is true, so the body runs.'),
    s(3, { sum: 1, i: 1 }, M, [], 'sum += i means sum = 0 + 1 = 1.'),
    s(2, { sum: 1, i: 2 }, M, [], 'i++ makes i = 2. The condition 2 <= 3 is true.'),
    s(3, { sum: 3, i: 2 }, M, [], 'sum = 1 + 2 = 3.'),
    s(2, { sum: 3, i: 3 }, M, [], 'i becomes 3. The condition 3 <= 3 is true.'),
    s(3, { sum: 6, i: 3 }, M, [], 'sum = 3 + 3 = 6.'),
    s(2, { sum: 6, i: 4 }, M, [], 'i becomes 4. The condition 4 <= 3 is false, so the loop ends.'),
    s(5, { sum: 6 }, M, ['6'], 'console.log prints the final value, 6. The variable i no longer exists.'),
  ] },
  { name: 'Recursion: factorial(3)', code: ['function factorial(n) {', '  if (n === 0) return 1;', '  return n * factorial(n - 1);', '}', 'console.log(factorial(3));'], steps: [
    s(5, {}, M, [], 'main calls factorial(3).'),
    s(2, { n: 3 }, [...M, 'factorial(3)'], [], 'A new stack frame is created with n = 3. n is not 0, so continue.'),
    s(3, { n: 3 }, [...M, 'factorial(3)'], [], 'To compute 3 * factorial(2) we must call factorial(2) first. The current call waits.'),
    s(2, { n: 2 }, [...M, 'factorial(3)', 'factorial(2)'], [], 'New frame, n = 2. Not the base case.'),
    s(3, { n: 2 }, [...M, 'factorial(3)', 'factorial(2)'], [], 'Calls factorial(1).'),
    s(2, { n: 1 }, [...M, 'factorial(3)', 'factorial(2)', 'factorial(1)'], [], 'New frame, n = 1. Not the base case.'),
    s(3, { n: 1 }, [...M, 'factorial(3)', 'factorial(2)', 'factorial(1)'], [], 'Calls factorial(0).'),
    s(2, { n: 0 }, [...M, 'factorial(3)', 'factorial(2)', 'factorial(1)', 'factorial(0)'], [], 'n === 0 is true: the base case returns 1 and this frame is removed.'),
    s(3, { n: 1 }, [...M, 'factorial(3)', 'factorial(2)', 'factorial(1)'], [], 'factorial(0) returned 1, so 1 * 1 = 1 is returned.'),
    s(3, { n: 2 }, [...M, 'factorial(3)', 'factorial(2)'], [], 'factorial(1) returned 1, so 2 * 1 = 2 is returned.'),
    s(3, { n: 3 }, [...M, 'factorial(3)'], [], 'factorial(2) returned 2, so 3 * 2 = 6 is returned.'),
    s(5, {}, M, ['6'], 'Back in main, console.log prints 6. The stack is just main again.'),
  ] },
  { name: 'Array: find the maximum', code: ['const nums = [3, 9, 4];', 'let max = nums[0];', 'for (const n of nums) {', '  if (n > max) max = n;', '}', 'console.log(max);'], steps: [
    s(1, { nums: '[3, 9, 4]' }, M, [], 'Create the array.'),
    s(2, { nums: '[3, 9, 4]', max: 3 }, M, [], 'Assume the first element is the maximum so far.'),
    s(3, { nums: '[3, 9, 4]', max: 3, n: 3 }, M, [], 'First pass: n = 3.'),
    s(4, { nums: '[3, 9, 4]', max: 3, n: 3 }, M, [], '3 > 3 is false, so max stays 3.'),
    s(3, { nums: '[3, 9, 4]', max: 3, n: 9 }, M, [], 'Second pass: n = 9.'),
    s(4, { nums: '[3, 9, 4]', max: 9, n: 9 }, M, [], '9 > 3 is true, so max becomes 9.'),
    s(3, { nums: '[3, 9, 4]', max: 9, n: 4 }, M, [], 'Third pass: n = 4.'),
    s(4, { nums: '[3, 9, 4]', max: 9, n: 4 }, M, [], '4 > 9 is false, so max stays 9.'),
    s(6, { nums: '[3, 9, 4]', max: 9 }, M, ['9'], 'The loop ended. Print the maximum, 9.'),
  ] },
];

export default function Flow() {
  const [pi, setPi] = useState(0); const [i, setI] = useState(0); const [play, setPlay] = useState(false);
  const p = progs[pi]; const st = p.steps[i];
  useEffect(() => { if (!play) return; if (i >= p.steps.length - 1) { setPlay(false); return; } const t = setTimeout(() => setI((x) => x + 1), 1100); return () => clearTimeout(t); }, [play, i, p.steps.length]);
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Program">{progs.map((x, k) => <button key={x.name} role="tab" aria-selected={k === pi} className={`chip ${k === pi ? 'chip-on' : ''}`} onClick={() => { setPi(k); setI(0); setPlay(false); }}>{x.name}</button>)}</div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button className="btn-ghost" onClick={() => { setPlay(false); setI(Math.max(0, i - 1)); }} disabled={i === 0}><SkipBack size={15} />Back</button>
        <button className="btn-primary" onClick={() => { if (i >= p.steps.length - 1) setI(0); setPlay(!play); }}>{play ? <Pause size={15} /> : <Play size={15} />}{play ? 'Pause' : 'Play'}</button>
        <button className="btn-ghost" onClick={() => { setPlay(false); setI(Math.min(p.steps.length - 1, i + 1)); }} disabled={i >= p.steps.length - 1}>Forward<SkipForward size={15} /></button>
        <button className="btn-ghost" onClick={() => { setPlay(false); setI(0); }}><RotateCcw size={15} />Reset</button>
        <span className="ml-auto text-sm text-muted">Step {i + 1} of {p.steps.length}</span>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="code overflow-hidden rounded-lg"><pre className="py-3 text-[13px] leading-[1.9]">{p.code.map((l, k) => <div key={k} className={`px-4 ${k + 1 === st.line ? 'bg-blue-500/25' : ''}`}><span className="mr-4 inline-block w-4 select-none text-right text-slate-500">{k + 1}</span>{l}{k + 1 === st.line && <span className="ml-3 text-xs text-blue-300">◀ now</span>}</div>)}</pre></div>
        <div className="space-y-3">
          <div className="card p-4"><p className="text-xs font-bold text-muted">Variables</p>{Object.keys(st.vars).length === 0 ? <p className="mt-1 text-sm text-slate-400">none in this frame</p> : <table className="mt-1 w-full text-sm"><tbody>{Object.entries(st.vars).map(([k, v]) => <tr key={k}><td className="py-0.5 font-mono font-semibold">{k}</td><td className="font-mono">{String(v)}</td></tr>)}</tbody></table>}</div>
          <div className="card p-4"><p className="text-xs font-bold text-muted">Call stack (top first)</p><ol className="mt-1 flex flex-col-reverse gap-1">{st.stack.map((f, k) => <li key={f + k} className={`rounded border px-2 py-1 font-mono text-xs ${k === st.stack.length - 1 ? 'border-brand bg-brand-tint' : 'border-line'}`}>{f}</li>)}</ol></div>
          <div className="card p-4"><p className="text-xs font-bold text-muted">Output</p><pre className="mt-1 min-h-[1.5rem] font-mono text-sm">{st.out.join('\n')}</pre></div>
        </div>
      </div>
      <p className="mt-4 rounded-lg border border-line bg-soft p-4 text-sm" aria-live="polite"><strong>Explanation:</strong> {st.note}</p>
      <p className="mt-2 text-xs text-muted">These are hand-authored traces of the programs shown (JavaScript syntax). The visualizer does not execute code you type.</p>
    </div>
  );
}
