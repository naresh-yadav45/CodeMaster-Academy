import { mk } from './types';
const r = String.raw;
const M = 'https://developer.mozilla.org/en-US/docs/Web/JavaScript';

export default [
mk('javascript', { t: 'First JavaScript program', lv: 'Beginner', m: 5,
  d: 'JavaScript runs in every web browser and, with Node.js, outside it. console.log writes values to the console.',
  y: 'It is the fastest way to start experimenting, because every browser already contains a JavaScript engine.',
  w: 'Web pages, servers, tooling, mobile and desktop apps.', p: [],
  s: r`console.log(value1, value2);
// single-line comment
/* multi-line comment */`,
  b: [['console.log()', 'Writes its arguments to the console, separated by spaces.'], ['// ...', 'A comment ignored by the engine.'], ['statement;', 'Semicolons are optional in many places but recommended for clarity.']],
  st: ['The engine parses the script.', 'Statements run in order from the top.', 'console.log formats values and prints them.'],
  e1: [r`console.log("Hello, World!");`, 'Hello, World!'],
  ln: [['console.log("Hello, World!");', 'Calls the log method of the console object with a string.']],
  e2: ['Print a summary using template-free string building and toFixed.', r`const name = "Asha";
const items = 3;
const price = 49.5;
console.log("Customer: " + name);
console.log("Total: " + (items * price).toFixed(2));`, 'Customer: Asha\nTotal: 148.50'],
  vis: 'script.js --JavaScript engine (browser or Node.js)--> console',
  mk: ['Forgetting quotes around text.', 'Confusing = (assignment) with == / === (comparison).', 'Expecting console.log to show output on the web page (it goes to the developer console).'],
  er: [['SyntaxError: Unexpected token', 'A bracket, quote or comma is missing or misplaced near the reported position.'], ['ReferenceError: x is not defined', 'The variable was not declared in an accessible scope.']],
  bp: ['Use const by default, let when reassigning.', 'Prefer === over ==.', 'Use strict mode or modules (they enable it automatically).'],
  rel: ['Variables: var, let, const', 'Data types', 'JavaScript in browsers'], doc: `${M}/Guide/Introduction` }),

mk('javascript', { t: 'Variables: var, let, const', lv: 'Beginner', m: 9,
  d: 'let declares a reassignable block-scoped variable, const declares a block-scoped binding that cannot be reassigned, and var is the older function-scoped form.',
  y: 'Choosing the right keyword prevents accidental reassignment and scope bugs.',
  w: 'Every script.', p: ['First JavaScript program'],
  s: r`const name = value;
let counter = 0;
var legacy = 1;`,
  b: [['const', 'Binding cannot be reassigned. The object it holds can still be mutated.'], ['let', 'Block-scoped and reassignable.'], ['var', 'Function-scoped and hoisted (initialized as undefined). Avoid in new code.'], ['typeof', 'Returns a string naming the type of a value.']],
  st: ['The engine creates the binding in its scope.', 'const must be initialized at declaration.', 'let and const exist from the start of their block but cannot be used before the declaration line (temporal dead zone).'],
  e1: [r`const city = "Jaipur";
let count = 1;
count = count + 1;
console.log(city, count);
console.log(typeof city, typeof count, typeof true, typeof undefined);`, 'Jaipur 2\nstring number boolean undefined'],
  ln: [['const city = "Jaipur";', 'A binding that cannot be reassigned.'], ['let count = 1; count = count + 1;', 'let allows reassignment.'], ['typeof ...', 'Prints the type names.']],
  e2: ['Show block scope and that const objects can still change internally.', r`if (true) {
  let inside = "block";
  var leaked = "function";
}
console.log(typeof inside, typeof leaked);
const user = { name: "Asha" };
user.name = "Ravi";
console.log(user.name);`, 'undefined string\nRavi'],
  mk: ['Using var and relying on its function scope.', 'Thinking const makes objects immutable (use Object.freeze for shallow immutability).', 'Using a let/const variable before its declaration (ReferenceError).'],
  er: [['TypeError: Assignment to constant variable.', 'A const binding was reassigned. Use let if it must change.'], ['SyntaxError: Identifier \'x\' has already been declared', 'The same name was declared twice with let/const in one scope.']],
  bp: ['Default to const, use let only when reassigning.', 'Avoid var.', 'Declare variables as close to their use as possible.'],
  rel: ['Scope', 'Hoisting', 'Data types'], doc: `${M}/Guide/Grammar_and_types` }),

mk('javascript', { t: 'Loops', lv: 'Beginner', m: 8,
  d: 'Loops repeat code. JavaScript has for, while, do-while, for...of (values of an iterable) and for...in (keys of an object).',
  y: 'Loops process lists of data and repeat tasks without duplicating code.',
  w: 'Iterating arrays, building output, repeating until a condition changes.', p: ['Variables: var, let, const'],
  s: r`for (let i = 0; i < n; i++) { }
for (const x of iterable) { }
while (condition) { }`,
  b: [['for (init; cond; update)', 'Counting loop.'], ['for...of', 'Iterates over values of arrays, strings, Maps, Sets.'], ['for...in', 'Iterates over enumerable property names of an object.'], ['break / continue', 'Exit or skip a pass.']],
  st: ['Init runs once.', 'The condition is checked before each pass.', 'The body runs and then the update.'],
  e1: [r`const nums = [4, 8, 15];
let sum = 0;
for (const n of nums) {
  sum += n;
}
console.log("Sum: " + sum);`, 'Sum: 27'],
  ln: [['for (const n of nums)', 'n is each value in turn.'], ['sum += n;', 'Adds to the total.']],
  e2: ['Digit sum with while and integer division via Math.floor.', r`let n = 4821;
let sum = 0;
while (n > 0) {
  sum += n % 10;
  n = Math.floor(n / 10);
}
console.log("Digit sum: " + sum);`, 'Digit sum: 15'],
  mk: ['Using for...in on arrays (it gives string indexes and may include extra properties).', 'Using var in a loop with closures (all closures share one variable).', 'Off-by-one in the condition.'],
  er: [['(page or tab freezes)', 'An infinite loop. Make sure the loop variable changes toward the stop condition.']],
  bp: ['Prefer for...of or array methods to index loops.', 'Use const in for...of.', 'Avoid heavy loops on the main browser thread.'],
  rel: ['Conditional statements', 'Arrays', 'Array methods'], doc: `${M}/Guide/Loops_and_iteration` }),

mk('javascript', { t: 'Functions', lv: 'Beginner', m: 9,
  d: 'A function is a reusable block of code. JavaScript functions are values: they can be stored, passed and returned.',
  y: 'Functions structure code and are the basis of callbacks, closures and modules.',
  w: 'Everywhere, including event handlers and array methods.', p: ['Variables: var, let, const'],
  s: r`function name(a, b = 1) { return a + b; }
const name2 = (a, b) => a + b;`,
  b: [['function declaration', 'Hoisted: can be called before its line.'], ['arrow function', 'Shorter syntax; does not have its own this.'], ['default parameter', 'Used when the argument is undefined.'], ['return', 'Gives back a value; otherwise undefined.']],
  st: ['A call creates a new scope.', 'Arguments are bound to parameters.', 'The body runs until return.'],
  e1: [r`function add(a, b) {
  return a + b;
}
const double = (x) => x * 2;
console.log(add(2, 3), double(4));`, '5 8'],
  ln: [['function add(a, b)', 'A declaration with two parameters.'], ['const double = (x) => x * 2;', 'An arrow function stored in a constant.'], ['console.log(add(2, 3), double(4));', 'Calls both and prints the results.']],
  e2: ['Pass functions as arguments to transform data.', r`const prices = [100, 250, 40];
function withTax(price, rate = 0.18) {
  return +(price * (1 + rate)).toFixed(2);
}
console.log(prices.map((p) => withTax(p)));`, '[ 118, 295, 47.2 ]'],
  mk: ['Forgetting return and getting undefined.', 'Using arrow functions as object methods that need this.', 'Calling a function expression before it is defined.'],
  er: [['TypeError: x is not a function', 'The value being called is not a function (undefined or another type).'], ['ReferenceError: Cannot access \'f\' before initialization', 'A const function expression was used before its line ran.']],
  bp: ['Keep functions small and pure when possible.', 'Name functions with verbs.', 'Use default parameters instead of manual checks.'],
  rel: ['Arrow functions', 'Closures', 'Callbacks'], doc: `${M}/Guide/Functions` }),

mk('javascript', { t: 'Closures', lv: 'Intermediate', m: 12,
  d: 'A closure is a function together with the variables from the scope where it was created. The function keeps access to them even after that scope has finished.',
  y: 'Closures power private state, callbacks, factories and many patterns in modern JavaScript.',
  w: 'Counters, event handlers, memoization, module patterns.', p: ['Functions', 'Variables: var, let, const'],
  s: r`function outer() {
  let state = 0;
  return function inner() {
    state++;
    return state;
  };
}`,
  b: [['outer scope variable', 'Variable declared in the enclosing function.'], ['returned inner function', 'Remembers that variable through its lexical environment.'], ['each call to outer', 'Creates a new, independent environment.']],
  st: ['outer() runs and creates state.', 'It returns inner, which keeps a reference to outer\'s environment.', 'outer finishes, but state is not freed because inner still refers to it.', 'Every call to inner updates the same state.'],
  e1: [r`function makeCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
const a = makeCounter();
const b = makeCounter();
console.log(a(), a(), b());`, '1 2 1'],
  ln: [['let count = 0;', 'Private to each makeCounter call.'], ['return function () { ... }', 'The inner function closes over count.'], ['const a = makeCounter(); const b = makeCounter();', 'Two separate closures with separate counts.'], ['a(), a(), b()', 'a counts 1 then 2; b starts its own count at 1.']],
  e2: ['Create specialised functions from one general function.', r`function multiplier(factor) {
  return (n) => n * factor;
}
const double = multiplier(2);
const triple = multiplier(3);
console.log(double(10), triple(10));`, '20 30'],
  vis: 'makeCounter() call #1 ──▶ { count: 2 } ◀── a\nmakeCounter() call #2 ──▶ { count: 1 } ◀── b',
  mk: ['Creating closures in a loop with var: all share one variable.', 'Holding references to large objects and preventing garbage collection.', 'Assuming closures copy values: they keep access to the variable itself.'],
  er: [['(all callbacks print the same number)', 'Loop used var. Switch to let so each iteration gets its own binding.']],
  bp: ['Use closures to hide state instead of globals.', 'Keep captured variables few and small.', 'Prefer let/const in loops.'],
  rel: ['Scope', 'Functions', 'Callbacks'], doc: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures' }),
];
