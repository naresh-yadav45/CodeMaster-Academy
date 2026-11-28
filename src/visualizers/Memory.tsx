import { useState } from 'react';
import { langs, langById } from '../data/langs';
import type { Lang } from '../data/types';

interface Step { code: number; stack: [string, string][]; heap: [string, string, boolean?][]; note: string }
interface Model { model: string; code: string[]; steps: Step[] }
const M: Record<Lang, Model> = {
  c: { model: 'Manual memory. Local variables live on the stack and vanish when the function returns. Heap memory comes from malloc and stays until you call free.', code: ['int x = 5;', 'int *p = malloc(sizeof *p);', '*p = 7;', 'free(p);', 'p = NULL;'], steps: [
    { code: 0, stack: [['x', '5']], heap: [], note: 'x is a local variable stored directly on the stack.' },
    { code: 1, stack: [['x', '5'], ['p', '→ block A']], heap: [['block A', '(uninitialized)']], note: 'malloc reserves a block on the heap. p, on the stack, stores its address.' },
    { code: 2, stack: [['x', '5'], ['p', '→ block A']], heap: [['block A', '7']], note: '*p = 7 writes through the pointer into the heap block.' },
    { code: 3, stack: [['x', '5'], ['p', '→ block A (dangling!)']], heap: [['block A', 'freed', true]], note: 'free returns the block. p still holds the old address, which is now invalid: using it is undefined behavior.' },
    { code: 4, stack: [['x', '5'], ['p', 'NULL']], heap: [], note: 'Setting p to NULL makes accidental use easy to detect. The programmer is responsible for every free; forgetting one is a memory leak.' }] },
  cpp: { model: 'Deterministic lifetimes (RAII). Objects on the stack are destroyed automatically at scope end. Heap objects should be owned by smart pointers, which free them for you.', code: ['int x = 5;', 'auto p = std::make_unique<int>(7);', 'Dog d("Bruno");', '// end of scope }'], steps: [
    { code: 0, stack: [['x', '5']], heap: [], note: 'x is a plain stack variable.' },
    { code: 1, stack: [['x', '5'], ['p (unique_ptr)', '→ heap int']], heap: [['heap int', '7']], note: 'make_unique allocates on the heap. The unique_ptr owns it: exactly one owner.' },
    { code: 2, stack: [['x', '5'], ['p (unique_ptr)', '→ heap int'], ['d (Dog)', 'name: "Bruno"']], heap: [['heap int', '7']], note: 'Dog d lives entirely on the stack: no heap allocation is needed for the object itself.' },
    { code: 3, stack: [], heap: [['heap int', 'freed by ~unique_ptr', true]], note: 'At scope end, locals are destroyed in reverse order: ~Dog runs, then the unique_ptr destructor frees the heap int. No manual delete and no garbage collector.' }] },
  java: { model: 'Objects live on the heap. Local variables hold primitives or references on the stack. The garbage collector frees objects that are no longer reachable.', code: ['int n = 3;', 'Dog a = new Dog("Bruno");', 'Dog b = a;', 'a = null; b = null;'], steps: [
    { code: 0, stack: [['n', '3']], heap: [], note: 'Primitives such as int are stored directly in the variable (here on the stack).' },
    { code: 1, stack: [['n', '3'], ['a', '→ Dog#1']], heap: [['Dog#1', 'name = "Bruno"']], note: 'new creates the object on the heap. a stores a reference to it.' },
    { code: 2, stack: [['n', '3'], ['a', '→ Dog#1'], ['b', '→ Dog#1']], heap: [['Dog#1', 'name = "Bruno"']], note: 'b = a copies the reference, not the object. Both variables refer to the same Dog.' },
    { code: 3, stack: [['n', '3'], ['a', 'null'], ['b', 'null']], heap: [['Dog#1', 'unreachable: eligible for garbage collection', true]], note: 'No reference reaches Dog#1 any more. The garbage collector may reclaim it at some later time; you cannot predict exactly when.' }] },
  python: { model: 'Names refer to objects. Everything is an object on the heap. CPython frees an object as soon as its reference count reaches zero (and a cycle collector handles reference cycles).', code: ['a = [1, 2]', 'b = a', 'a = None', 'b = None'], steps: [
    { code: 0, stack: [['a', '→ list#1']], heap: [['list#1  refcount 1', '[1, 2]']], note: 'The name a is bound to a list object. Its reference count is 1.' },
    { code: 1, stack: [['a', '→ list#1'], ['b', '→ list#1']], heap: [['list#1  refcount 2', '[1, 2]']], note: 'b = a binds a second name to the same object. No copy is made (a is b is True).' },
    { code: 2, stack: [['a', '→ None'], ['b', '→ list#1']], heap: [['list#1  refcount 1', '[1, 2]']], note: 'Rebinding a drops one reference.' },
    { code: 3, stack: [['a', '→ None'], ['b', '→ None']], heap: [['list#1  refcount 0', 'freed immediately (CPython)', true]], note: 'The count hits zero, so CPython frees the list right away. Other Python implementations may reclaim memory differently.' }] },
  javascript: { model: 'Primitives are copied by value; objects are shared by reference. The engine (for example V8) garbage-collects objects that are no longer reachable.', code: ['let n = 5;', 'let m = n;', 'let a = { x: 1 };', 'let b = a;  b.x = 2;', 'a = null; b = null;'], steps: [
    { code: 0, stack: [['n', '5']], heap: [], note: 'A number is a primitive value.' },
    { code: 1, stack: [['n', '5'], ['m', '5']], heap: [], note: 'm is an independent copy of the value. Changing m later will not change n.' },
    { code: 2, stack: [['n', '5'], ['m', '5'], ['a', '→ obj#1']], heap: [['obj#1', '{ x: 1 }']], note: 'An object is allocated on the heap; a holds a reference.' },
    { code: 3, stack: [['n', '5'], ['m', '5'], ['a', '→ obj#1'], ['b', '→ obj#1']], heap: [['obj#1', '{ x: 2 }']], note: 'b and a refer to the same object, so b.x = 2 is visible through a.' },
    { code: 4, stack: [['n', '5'], ['m', '5'], ['a', 'null'], ['b', 'null']], heap: [['obj#1', 'unreachable: collected by the GC', true]], note: 'With no references left, the garbage collector can free the object. (How engines store values internally is an implementation detail; this is the conceptual model.)' }] },
  typescript: { model: 'Same run-time memory model as JavaScript: types exist only at compile time and are erased, so they do not appear in memory.', code: ['let n: number = 5;', 'const u: { x: number } = { x: 1 };', 'const v = u;  v.x = 2;', '// types are erased in the emitted JavaScript'], steps: [
    { code: 0, stack: [['n', '5']], heap: [], note: 'The annotation number is checked by the compiler. At run time n is just the value 5.' },
    { code: 1, stack: [['n', '5'], ['u', '→ obj#1']], heap: [['obj#1', '{ x: 1 }']], note: 'The object lives on the heap; u references it.' },
    { code: 2, stack: [['n', '5'], ['u', '→ obj#1'], ['v', '→ obj#1']], heap: [['obj#1', '{ x: 2 }']], note: 'v and u refer to the same object, exactly as in JavaScript.' },
    { code: 3, stack: [['n', '5'], ['u', '→ obj#1'], ['v', '→ obj#1']], heap: [['obj#1', '{ x: 2 }']], note: 'The emitted JavaScript contains no type information. The type system cannot protect memory at run time: it only checks your code before it runs.' }] },
};

export default function Memory() {
  const [lang, setLang] = useState<Lang>('c'); const [i, setI] = useState(0);
  const m = M[lang]; const st = m.steps[i];
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Language">{langs.map((l) => <button key={l.id} role="tab" aria-selected={lang === l.id} className={`chip ${lang === l.id ? 'chip-on' : ''}`} onClick={() => { setLang(l.id); setI(0); }}>{l.short}</button>)}</div>
      <p className="mb-4 rounded-lg border border-line bg-soft p-4 text-sm"><strong style={{ color: langById[lang].color }}>{langById[lang].short} memory model.</strong> {m.model}</p>
      <div className="mb-4 flex items-center gap-2"><button className="btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}>Back</button><button className="btn-primary" disabled={i >= m.steps.length - 1} onClick={() => setI(i + 1)}>Next step</button><button className="btn-ghost" onClick={() => setI(0)}>Reset</button><span className="ml-auto text-sm text-muted">Step {i + 1} of {m.steps.length}</span></div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="code overflow-hidden rounded-lg"><pre className="py-3 text-[13px] leading-[1.9]">{m.code.map((l, k) => <div key={k} className={`px-4 ${k === st.code ? 'bg-blue-500/25' : ''}`}>{l}</div>)}</pre></div>
        <div className="card p-4"><p className="mb-2 text-xs font-bold text-muted">Stack / variables</p><ul className="space-y-1.5">{st.stack.length === 0 && <li className="text-sm italic text-slate-400">empty</li>}{st.stack.map(([k, v]) => <li key={k} className="flex justify-between gap-2 rounded border border-line px-2 py-1.5 font-mono text-xs"><b>{k}</b><span>{v}</span></li>)}</ul></div>
        <div className="card p-4"><p className="mb-2 text-xs font-bold text-muted">Heap</p><ul className="space-y-1.5">{st.heap.length === 0 && <li className="text-sm italic text-slate-400">nothing allocated</li>}{st.heap.map(([k, v, dead]) => <li key={k} className={`rounded border px-2 py-1.5 font-mono text-xs ${dead ? 'border-red-200 bg-red-50 text-bad' : 'border-brand bg-brand-tint'}`}><b>{k}</b><br />{v}</li>)}</ul></div>
      </div>
      <p className="mt-4 rounded-lg border border-line p-4 text-sm" aria-live="polite"><strong>What is happening:</strong> {st.note}</p>
    </div>
  );
}
