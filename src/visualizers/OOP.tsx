import { useState } from 'react';

const tabs = ['Classes and objects', 'Constructors', 'Encapsulation', 'Inheritance', 'Polymorphism and overriding', 'Abstraction'] as const;
type Tab = (typeof tabs)[number];
const Box = ({ title, rows, dim, hot }: { title: string; rows: string[]; dim?: boolean; hot?: boolean }) => (
  <div className={`min-w-[10rem] rounded-lg border-2 bg-white ${hot ? 'border-brand' : 'border-line'} ${dim ? 'opacity-50' : ''}`}><div className="border-b border-line bg-soft px-3 py-1.5 text-sm font-extrabold">{title}</div><ul className="px-3 py-2 font-mono text-xs leading-relaxed">{rows.map((r) => <li key={r}>{r}</li>)}</ul></div>
);

function Classes() {
  const [objs, setObjs] = useState<string[]>([]); const names = ['Bruno', 'Luna', 'Max', 'Coco'];
  return <div><Box title="class Dog (blueprint)" rows={['- name: String', '+ speak()']} />
    <div className="my-3 flex gap-2"><button className="btn-primary" disabled={objs.length >= 4} onClick={() => setObjs([...objs, names[objs.length]])}>new Dog("{names[objs.length] ?? '…'}")</button><button className="btn-ghost" onClick={() => setObjs([])}>Reset</button></div>
    <div className="flex flex-wrap gap-3">{objs.map((n) => <Box key={n} title={`${n.toLowerCase()} : Dog`} rows={[`name = "${n}"`]} hot />)}{objs.length === 0 && <p className="text-sm text-muted">No objects yet. Each click creates a separate object from the same class.</p>}</div>
    <p className="mt-3 text-sm text-muted">One class, many objects. Each object has its own copy of the fields; the methods are shared code.</p></div>;
}
function Ctor() {
  const [log, setLog] = useState<string[]>([]);
  return <div><Box title="class Animal" rows={['Animal(name)', '- name']} /><div className="my-2 ml-8"><Box title="class Dog extends Animal" rows={['Dog(name, breed)', '- breed']} /></div>
    <button className="btn-primary" onClick={() => setLog(['1. new Dog("Bruno", "Beagle") is called', '2. Memory for the object is allocated', '3. The base-class constructor Animal("Bruno") runs first: name = "Bruno"', '4. The Dog constructor body runs: breed = "Beagle"', '5. The finished object is returned'])}>Create the object</button>
    <ol className="mt-3 space-y-1 text-sm">{log.map((l) => <li key={l} className="rounded border border-line px-3 py-1.5">{l}</li>)}</ol><p className="mt-3 text-sm text-muted">In Java, C++ and TypeScript the base constructor runs before the derived one. Python and JavaScript require you to call super() explicitly, and in JavaScript derived constructors must do so before using this.</p></div>;
}
function Encap() {
  const [msg, setMsg] = useState(''); const [bal, setBal] = useState(100);
  return <div className="grid gap-4 md:grid-cols-2"><div><Box title="class Account" rows={['- balance (private)', '+ deposit(x)', '+ withdraw(x)', '+ getBalance()']} hot />
    <p className="mt-3 text-lg font-extrabold">balance = {bal}</p></div>
    <div className="space-y-2"><button className="btn-ghost w-full" onClick={() => setMsg('Blocked: balance is private, so code outside the class cannot read or write it directly (compile error in C++/Java/TypeScript; by convention in Python).')}>account.balance = 1000000</button>
      <button className="btn-ghost w-full" onClick={() => { setBal(bal + 50); setMsg('Allowed: deposit(50) is a public method. It can validate input before changing the private data.'); }}>account.deposit(50)</button>
      <button className="btn-ghost w-full" onClick={() => { if (bal >= 500) { setBal(bal - 500); setMsg('withdraw(500) succeeded.'); } else setMsg('Rejected: withdraw checks the balance first, so the invariant "balance never goes below 0" is protected.'); }}>account.withdraw(500)</button>
      <p className="rounded-lg border border-line bg-soft p-3 text-sm" aria-live="polite">{msg || 'Click an action.'}</p></div></div>;
}
function Inherit() {
  const [sel, setSel] = useState<'Animal' | 'Dog' | 'Cat'>('Dog');
  const rows: Record<string, string[]> = { Animal: ['name', 'eat()'], Dog: ['name  (inherited)', 'eat()  (inherited)', 'fetch()  (own)'], Cat: ['name  (inherited)', 'eat()  (inherited)', 'purr()  (own)'] };
  return <div><div className="flex flex-col items-start gap-2"><button onClick={() => setSel('Animal')}><Box title="Animal (base class)" rows={rows.Animal} hot={sel === 'Animal'} /></button><div className="ml-6 flex gap-3"><button onClick={() => setSel('Dog')}><Box title="Dog extends Animal" rows={rows.Dog} hot={sel === 'Dog'} /></button><button onClick={() => setSel('Cat')}><Box title="Cat extends Animal" rows={rows.Cat} hot={sel === 'Cat'} /></button></div></div>
    <p className="mt-3 text-sm text-muted">Click a class. {sel === 'Animal' ? 'The base class holds what all animals share.' : `${sel} gets everything from Animal without rewriting it and adds its own members.`} This is an "is-a" relationship: a Dog is an Animal.</p></div>;
}
function Poly() {
  const [obj, setObj] = useState<'Animal' | 'Dog' | 'Cat'>('Dog'); const [ran, setRan] = useState('');
  const impl: Record<string, string> = { Animal: 'Some sound', Dog: 'Woof', Cat: 'Meow' };
  return <div><div className="mb-3 flex flex-wrap items-center gap-2"><span className="text-sm font-bold">Animal a =</span>{(['Animal', 'Dog', 'Cat'] as const).map((o) => <button key={o} aria-pressed={obj === o} className={`chip ${obj === o ? 'chip-on' : ''}`} onClick={() => { setObj(o); setRan(''); }}>new {o}()</button>)}</div>
    <div className="flex flex-wrap gap-3">{(['Animal', 'Dog', 'Cat'] as const).map((c) => <Box key={c} title={c} rows={[c === 'Animal' ? 'speak() → "Some sound"' : `speak() → "${impl[c]}"  (overrides)`]} hot={ran === c} dim={ran !== '' && ran !== c} />)}</div>
    <button className="btn-primary mt-3" onClick={() => setRan(obj)}>a.speak()</button>
    <p className="mt-3 rounded-lg border border-line bg-soft p-3 text-sm" aria-live="polite">{ran ? `The variable has type Animal, but the object is a ${ran}, so the ${ran} version runs and prints "${impl[ran]}". The method is chosen at run time from the real object type (dynamic dispatch).` : 'Choose an object, then call speak().'}</p>
    <p className="mt-2 text-xs text-muted">In C++ this needs the base method to be virtual. In Java, Python, JavaScript and TypeScript it is the default.</p></div>;
}
function Abstract() {
  const [pick, setPick] = useState(''); const a: Record<string, string> = { Circle: 'π × r²', Rectangle: 'width × height' };
  return <div><Box title="abstract class Shape" rows={['+ area(): number   (no body)', '+ describe()']} dim />
    <div className="my-3 flex gap-3">{Object.keys(a).map((k) => <button key={k} onClick={() => setPick(k)}><Box title={`${k} extends Shape`} rows={[`area() = ${a[k]}`]} hot={pick === k} /></button>)}</div>
    <p className="rounded-lg border border-line bg-soft p-3 text-sm" aria-live="polite">{pick ? `${pick} supplies the missing area() implementation, so it can be instantiated.` : 'Try: new Shape() is not allowed because Shape is abstract. Click a concrete class to see how it completes the contract.'}</p>
    <p className="mt-2 text-xs text-muted">Abstraction hides "how" and shows "what". Java and C++ (pure virtual functions) have abstract classes; TypeScript has abstract classes; Python uses the abc module; JavaScript has no built-in abstract keyword.</p></div>;
}
export default function OOP() {
  const [t, setT] = useState<Tab>('Classes and objects');
  const C: Record<Tab, JSX.Element> = { 'Classes and objects': <Classes />, Constructors: <Ctor />, Encapsulation: <Encap />, Inheritance: <Inherit />, 'Polymorphism and overriding': <Poly />, Abstraction: <Abstract /> };
  return <div><div className="mb-5 flex flex-wrap gap-2" role="tablist">{tabs.map((x) => <button key={x} role="tab" aria-selected={x === t} className={`chip ${x === t ? 'chip-on' : ''}`} onClick={() => setT(x)}>{x}</button>)}</div>{C[t]}</div>;
}
