import { mk } from './types';
const r = String.raw;
const H = 'https://www.typescriptlang.org/docs/handbook/2';

export default [
mk('typescript', { t: 'Basic types', lv: 'Beginner', m: 8,
  d: 'TypeScript adds a static type system to JavaScript. Types are checked by the compiler and then erased: the output is plain JavaScript.',
  y: 'The compiler catches typos, wrong arguments and missing values before the code ever runs.',
  w: 'Large front-end and back-end code bases, libraries, any code maintained by a team.', p: [],
  s: r`let name: string = "Asha";
let age: number = 20;
let active: boolean = true;
let anything: unknown;`,
  b: [['string, number, boolean', 'The primitive types you will use most.'], [': type', 'A type annotation after the name.'], ['type inference', 'If you initialize a variable, TypeScript infers the type, so annotations are often optional.'], ['unknown', 'A safe "any value" that must be checked before use. Prefer it to any.']],
  st: ['The compiler infers or reads each type.', 'It checks every assignment and operation.', 'It reports errors, then removes the types and emits JavaScript.'],
  e1: [r`const city: string = "Jaipur";
let age: number = 20;
const student: boolean = true;
const inferred = "text";
age = age + 1;
console.log(city, age, student, typeof inferred);`, 'Jaipur 21 true string'],
  ln: [['const city: string', 'Explicit annotation.'], ['const inferred = "text";', 'The type string is inferred.'], ['age = age + 1;', 'Allowed because both are number.']],
  e2: ['Use unknown for input of uncertain type and narrow it before use.', r`function describe(value: unknown): string {
  if (typeof value === "number") return "number " + value.toFixed(1);
  if (typeof value === "string") return "text " + value.toUpperCase();
  return "something else";
}
console.log(describe(3), describe("hi"), describe(true));`, 'number 3.0 text HI something else'],
  mk: ['Using any everywhere, which turns off type checking.', 'Assuming types exist at runtime: they are erased.', 'Using the wrapper types String and Number instead of string and number.'],
  er: [['error TS2322: Type \'string\' is not assignable to type \'number\'.', 'A value of the wrong type was assigned. Fix the value or the declared type.'], ['error TS7006: Parameter \'x\' implicitly has an \'any\' type.', 'Under strict mode every parameter needs a type.']],
  bp: ['Enable "strict": true in tsconfig.json.', 'Let inference work; annotate function boundaries.', 'Prefer unknown to any.'],
  rel: ['Type inference', 'Type annotations', 'Union types'], doc: `${H}/everyday-types.html` }),

mk('typescript', { t: 'Functions and function types', lv: 'Beginner', m: 9,
  d: 'In TypeScript you annotate parameters and return values. A function type describes the shape of a function: its parameters and result.',
  y: 'Typed signatures document intent and stop callers from passing wrong arguments.',
  w: 'Everywhere, especially public APIs and callbacks.', p: ['Basic types'],
  s: r`function name(a: number, b?: number): number { }
type Fn = (x: number) => string;`,
  b: [['param: type', 'Annotates each parameter.'], ['b?: number', 'Optional parameter (type is number | undefined).'], ['): number', 'Return type annotation.'], ['type Fn = (x) => y', 'A function type alias.']],
  st: ['Calls are checked against the signature.', 'The body is checked against the declared return type.', 'The types are erased in the emitted JavaScript.'],
  e1: [r`function add(a: number, b: number): number {
  return a + b;
}
const describe: (n: number) => string = (n) => "value " + n;
console.log(add(2, 3), describe(7));`, '5 value 7'],
  ln: [['function add(a: number, b: number): number', 'Typed parameters and return value.'], ['const describe: (n: number) => string', 'A variable whose type is a function type.']],
  e2: ['Optional and default parameters.', r`function price(base: number, rate: number = 0.18, label?: string): string {
  const total = (base * (1 + rate)).toFixed(2);
  return label ? label + ": " + total : total;
}
console.log(price(100));
console.log(price(200, 0.05, "Laptop"));`, '118.00\nLaptop: 210.00'],
  mk: ['Forgetting the return type and letting a wrong type be inferred.', 'Placing a required parameter after an optional one.', 'Confusing optional (b?) with default (b = 1).'],
  er: [['error TS2554: Expected 2 arguments, but got 1.', 'Call the function with all required arguments or make the parameter optional.'], ['error TS2345: Argument of type \'string\' is not assignable to parameter of type \'number\'.', 'Pass a value of the declared type.']],
  bp: ['Annotate exported function signatures.', 'Prefer default values to optional parameters when a sensible default exists.', 'Use function type aliases for callbacks.'],
  rel: ['Optional parameters', 'Generics', 'Type aliases'], doc: `${H}/functions.html` }),

mk('typescript', { t: 'Interfaces', lv: 'Beginner', m: 9,
  d: 'An interface describes the shape of an object: which properties it has and their types.',
  y: 'Interfaces make object contracts explicit, so mistakes in property names or types are caught.',
  w: 'API responses, function parameters, class contracts.', p: ['Basic types'],
  s: r`interface User {
  id: number;
  name: string;
  email?: string;
  readonly role: string;
}`,
  b: [['property: type', 'A required property.'], ['name?: type', 'An optional property.'], ['readonly', 'Cannot be assigned after creation.'], ['structural typing', 'Any object with the right shape fits; no explicit "implements" is required.']],
  st: ['The compiler compares each object to the interface structurally.', 'Missing or wrongly typed properties are errors.', 'Excess properties in an object literal are flagged too.'],
  e1: [r`interface User {
  id: number;
  name: string;
  email?: string;
}
const u: User = { id: 1, name: "Asha" };
console.log(u.name, u.email ?? "no email");`, 'Asha no email'],
  ln: [['interface User { ... }', 'Declares the shape.'], ['email?: string;', 'Optional property.'], ['u.email ?? "no email"', 'Provides a fallback when email is undefined.']],
  e2: ['Pass a typed object into a function.', r`interface Product {
  name: string;
  price: number;
}
function total(items: Product[]): number {
  return items.reduce((sum, p) => sum + p.price, 0);
}
console.log(total([{ name: "Pen", price: 10 }, { name: "Book", price: 250 }]));`, '260'],
  mk: ['Thinking interfaces exist at runtime: they are erased.', 'Forgetting that optional properties may be undefined.', 'Declaring the same interface twice (declaration merging) by accident.'],
  er: [['error TS2741: Property \'name\' is missing in type ... but required in type \'User\'.', 'Add the missing property.'], ['error TS2353: Object literal may only specify known properties', 'The literal has a property the interface does not declare.']],
  bp: ['Name interfaces in UpperCamelCase.', 'Use readonly for values that should not change.', 'Prefer interfaces for object shapes you may extend.'],
  rel: ['Type aliases', 'Classes', 'Generics'], doc: `${H}/objects.html` }),

mk('typescript', { t: 'Union types', lv: 'Intermediate', m: 10,
  d: 'A union type says a value can be one of several types, written with |. Narrowing checks the actual type before use.',
  y: 'Unions model values that really can take several forms, and the compiler forces you to handle each.',
  w: 'Optional values, results that can succeed or fail, APIs that accept several input forms.', p: ['Basic types'],
  s: r`type Id = number | string;
type Status = "idle" | "loading" | "done";
function f(x: Id) { if (typeof x === "string") { } }`,
  b: [['A | B', 'The value is A or B.'], ['literal types', 'Exact values such as "idle" are types too.'], ['narrowing', 'typeof, in, ===, and checks refine the type inside a branch.'], ['discriminated union', 'A shared literal property (kind) tells the variants apart.']],
  st: ['The declared type is the union.', 'Inside an if with typeof, the type narrows to one member.', 'Only operations valid for every member are allowed before narrowing.'],
  e1: [r`type Id = number | string;
function show(id: Id): string {
  if (typeof id === "string") {
    return "string " + id.toUpperCase();
  }
  return "number " + id.toFixed(0);
}
console.log(show("ab12"), show(42));`, 'string AB12 number 42'],
  ln: [['type Id = number | string;', 'A union of two types.'], ['if (typeof id === "string")', 'Narrows id to string inside the block.'], ['return "number " + id.toFixed(0);', 'After the if, id is narrowed to number.']],
  e2: ['A discriminated union for shapes, handled with a switch.', r`type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; width: number; height: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "circle": return Math.round(Math.PI * s.radius ** 2);
    case "rect": return s.width * s.height;
  }
}
console.log(area({ kind: "circle", radius: 2 }), area({ kind: "rect", width: 3, height: 4 }));`, '13 12'],
  mk: ['Calling a method that exists on only one member before narrowing.', 'Using type assertions (as) to silence errors instead of narrowing.', 'Forgetting a case in a switch over a union.'],
  er: [['error TS2339: Property \'toFixed\' does not exist on type \'string | number\'.', 'Narrow the type first (typeof check) before using type-specific methods.']],
  bp: ['Prefer discriminated unions to flags and optional fields.', 'Narrow instead of casting.', 'Use literal unions instead of loose strings.'],
  rel: ['Type narrowing', 'Type guards', 'Literal types'], doc: `${H}/narrowing.html` }),

mk('typescript', { t: 'Generics', lv: 'Intermediate', m: 12,
  d: 'Generics let a function or type work with many types while staying type-safe. A type parameter such as T stands for the type chosen by the caller.',
  y: 'They avoid duplicated code and avoid giving up type safety with any.',
  w: 'Collections, utility functions, API wrappers, libraries.', p: ['Functions and function types'],
  s: r`function first<T>(items: T[]): T | undefined { }
interface Box<T> { value: T }
function f<T extends { id: number }>(x: T) { }`,
  b: [['<T>', 'A type parameter.'], ['inference', 'TypeScript usually infers T from the arguments.'], ['extends', 'Constrains T to types with a required shape.'], ['Box<number>', 'Supplying a type argument.']],
  st: ['The caller passes arguments.', 'The compiler infers T from them.', 'T is replaced throughout the signature, so the return type matches the input type.'],
  e1: [r`function first<T>(items: T[]): T | undefined {
  return items[0];
}
const n = first([10, 20, 30]);
const s = first(["a", "b"]);
console.log(n, s);`, '10 a'],
  ln: [['function first<T>(items: T[])', 'T is chosen by the caller.'], ['first([10, 20, 30])', 'T is inferred as number, so n is number | undefined.'], ['first(["a", "b"])', 'T is string.']],
  e2: ['A constrained generic that keeps the exact input type.', r`interface HasId { id: number }
function findById<T extends HasId>(items: T[], id: number): T | undefined {
  return items.find((i) => i.id === id);
}
const users = [{ id: 1, name: "Asha" }, { id: 2, name: "Ravi" }];
const u = findById(users, 2);
console.log(u?.name);`, 'Ravi'],
  mk: ['Using any where a generic would keep type information.', 'Adding type parameters that are used only once.', 'Forgetting constraints and then accessing properties that may not exist.'],
  er: [['error TS2339: Property \'id\' does not exist on type \'T\'.', 'Add a constraint: T extends { id: number }.']],
  bp: ['Use descriptive names (TItem, TKey) when T is unclear.', 'Add constraints to express requirements.', 'Let inference do the work.'],
  rel: ['Utility types', 'Interfaces', 'Mapped types'], doc: `${H}/generics.html` }),
];
