import type { Lang } from './types';
import { LANG_IDS } from './langs';
import { topicBy } from './topics';
import { dsaTopics } from './dsa';
const r = String.raw;

export interface Snip { lang: Lang; code: string; out: string }
export interface Concept { id: string; title: string; summary: string; snippets: Snip[]; diffs: string[]; behavior: string[] }

const tb = (lang: Lang, slug: string): Snip => { const t = topicBy(lang, slug)!; return { lang, code: t.basic.code, out: t.basic.out }; };
const dsa = (slug: string, out: string): Snip[] => dsaTopics.find((d) => d.slug === slug)!.impl!.map((i) => ({ lang: i.lang, code: i.code, out }));
const order = (s: Snip[]) => LANG_IDS.map((l) => s.find((x) => x.lang === l)!);

export const compareConcepts: Concept[] = [
{ id: 'hello', title: 'Print Hello World', summary: 'Every language prints text, but they differ in ceremony: C and Java need a main entry point, Python and JavaScript run top to bottom.',
  snippets: order([tb('c', 'first-c-program'), tb('cpp', 'first-cpp-program'), tb('java', 'first-java-program'), tb('python', 'first-python-program'), tb('javascript', 'first-javascript-program'),
    { lang: 'typescript', code: r`console.log("Hello, World!");`, out: 'Hello, World!' }]),
  diffs: ['C and C++ need #include and a main function; Java needs a class and a main method.', 'Python, JavaScript and TypeScript run statements from the top of the file.', 'C uses printf with format strings; C++ uses stream insertion (<<); the others call print/println/log.'],
  behavior: ['C and C++ are compiled to native code; Java compiles to bytecode for the JVM; Python and JavaScript are interpreted/JIT-compiled at run time.', 'TypeScript is compiled to JavaScript before it runs, so the output is produced by JavaScript.'] },

{ id: 'variables', title: 'Variables', summary: 'Static languages (C, C++, Java, TypeScript) fix types at compile time. Python and JavaScript attach types to values at run time. Outputs here differ because each example shows idiomatic output for that language.',
  snippets: order([tb('c', 'variables-and-constants'), tb('cpp', 'variables-and-data-types'), tb('java', 'variables-and-data-types'), tb('python', 'variables-and-data-types'), tb('javascript', 'variables-var-let-const'), tb('typescript', 'basic-types')]),
  diffs: ['C/C++/Java require a declared type (C++ and Java also allow auto/var inference).', 'Python needs no declaration: assignment creates the name.', 'JavaScript uses let/const; TypeScript adds optional type annotations.'],
  behavior: ['Integer division truncates in C, C++ and Java (7/2 = 3) but gives 3.5 in Python 3 and JavaScript (numbers are floating point; Python offers // for floor division).', 'int sizes are platform-dependent in C and C++, fixed at 32 bits in Java.', 'Java String is an object; C has no string type, only char arrays.'] },

{ id: 'loops', title: 'Loops', summary: 'All six have counting and condition loops. Most also have a "for each element" loop, which is usually the cleanest way to visit items.',
  snippets: order([tb('c', 'loops'), tb('cpp', 'loops'), tb('java', 'loops'), tb('python', 'loops'), tb('javascript', 'loops'),
    { lang: 'typescript', code: r`const nums: number[] = [4, 8, 15];
let sum = 0;
for (const n of nums) {
  sum += n;
}
console.log("Sum: " + sum);`, out: 'Sum: 27' }]),
  diffs: ['C has only index-style for/while/do-while; C++11, Java, JavaScript and TypeScript add for-each forms; Python only has for-each (use range for counting).', 'Python uses indentation instead of braces.'],
  behavior: ['JavaScript for...in iterates property names, for...of iterates values. Do not use for...in on arrays.', 'Python for loops can have an else clause that runs when no break occurred.'] },

{ id: 'functions', title: 'Functions', summary: 'A function packages reusable code. C requires declaration before use, Java places functions inside classes as methods, and JavaScript treats functions as values.',
  snippets: order([tb('c', 'functions'), tb('cpp', 'functions'), tb('java', 'methods'), tb('python', 'functions'), tb('javascript', 'functions'), tb('typescript', 'functions-and-function-types')]),
  diffs: ['C/C++/Java/TypeScript declare parameter and return types; Python and JavaScript do not (Python allows optional type hints).', 'C++ supports overloading by parameter type; C, Python and JavaScript do not. Java overloads methods; TypeScript has overload signatures.', 'JavaScript has arrow functions; Python has lambda for single expressions.'],
  behavior: ['C and Java pass arguments by value. In Java the value of an object variable is a reference. C++ can also pass by reference. Python and JavaScript pass references to objects ("pass by object reference").'] },

{ id: 'arrays', title: 'Arrays and lists', summary: 'Fixed-size arrays (C, Java) differ from growable containers (C++ vector, Python list, JavaScript and TypeScript arrays). Only C requires you to track the length yourself.',
  snippets: order([
    { lang: 'c', code: r`#include <stdio.h>

int main(void) {
    int a[] = {4, 8, 15};
    int n = (int)(sizeof(a) / sizeof(a[0]));
    int sum = 0;
    for (int i = 0; i < n; i++) sum += a[i];
    printf("length=%d sum=%d\n", n, sum);
    return 0;
}`, out: 'length=3 sum=27' },
    { lang: 'cpp', code: r`#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{4, 8, 15};
    int sum = 0;
    for (int x : a) sum += x;
    std::cout << "length=" << a.size() << " sum=" << sum << '\n';
    return 0;
}`, out: 'length=3 sum=27' },
    { lang: 'java', code: r`public class Main {
    public static void main(String[] args) {
        int[] a = {4, 8, 15};
        int sum = 0;
        for (int x : a) sum += x;
        System.out.println("length=" + a.length + " sum=" + sum);
    }
}`, out: 'length=3 sum=27' },
    { lang: 'python', code: r`a = [4, 8, 15]
print(f"length={len(a)} sum={sum(a)}")`, out: 'length=3 sum=27' },
    { lang: 'javascript', code: r`const a = [4, 8, 15];
const sum = a.reduce((acc, x) => acc + x, 0);
console.log("length=" + a.length + " sum=" + sum);`, out: 'length=3 sum=27' },
    { lang: 'typescript', code: r`const a: number[] = [4, 8, 15];
const sum = a.reduce((acc, x) => acc + x, 0);
console.log("length=" + a.length + " sum=" + sum);`, out: 'length=3 sum=27' }]),
  diffs: ['C arrays do not know their length; sizeof trick only works where the array was declared.', 'C++ std::vector, Python list and JavaScript arrays can grow; C and Java arrays have a fixed size (Java uses ArrayList to grow).', 'Python lists and JavaScript arrays can hold mixed types; the others hold one type.'],
  behavior: ['Out-of-range access is undefined behavior in C and C++ (operator[]), but throws in Java (ArrayIndexOutOfBoundsException) and Python (IndexError); JavaScript returns undefined.', 'Python supports negative indexes (a[-1] is the last element).'] },

{ id: 'classes', title: 'Classes and objects', summary: 'C has no classes: you group data with struct and write functions that take it. The other five support classes, with different rules about access control and construction.',
  snippets: order([
    { lang: 'c', code: r`#include <stdio.h>

typedef struct {
    const char *name;
} Dog;

void dog_speak(const Dog *d) {
    printf("%s says Woof\n", d->name);
}

int main(void) {
    Dog d = {"Bruno"};
    dog_speak(&d);
    return 0;
}`, out: 'Bruno says Woof' },
    tb('cpp', 'classes-and-objects'), tb('java', 'classes-and-objects'),
    { lang: 'python', code: r`class Dog:
    def __init__(self, name):
        self.name = name

    def speak(self):
        print(f"{self.name} says Woof")

Dog("Bruno").speak()`, out: 'Bruno says Woof' },
    { lang: 'javascript', code: r`class Dog {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(this.name + " says Woof");
  }
}

new Dog("Bruno").speak();`, out: 'Bruno says Woof' },
    { lang: 'typescript', code: r`class Dog {
  constructor(private readonly name: string) {}
  speak(): void {
    console.log(this.name + " says Woof");
  }
}

new Dog("Bruno").speak();`, out: 'Bruno says Woof' }]),
  diffs: ['C: struct plus free functions. C++/Java: private/public keywords. Python: private is only a naming convention (_name). JavaScript: #name gives real private fields. TypeScript: private is checked by the compiler only.', 'C++ and Java run constructors; Python uses __init__; JavaScript uses constructor.', 'Python methods take self explicitly; the others use this (implicit in C++ and Java).'],
  behavior: ['C++ objects can live on the stack and are destroyed deterministically. Java, Python and JavaScript objects live on a garbage-collected heap.', 'TypeScript "private" does not exist at run time, so it does not protect data from plain JavaScript code.'] },

{ id: 'inheritance', title: 'Inheritance and overriding', summary: 'Subclasses reuse and specialize a base class. In C++ you must mark methods virtual to get run-time polymorphism; in Java, Python, JavaScript and TypeScript overriding is dynamic by default.',
  snippets: order([
    { lang: 'c', code: r`#include <stdio.h>

typedef struct Animal {
    void (*speak)(void);
} Animal;

static void animal_speak(void) { printf("Some sound\n"); }
static void dog_speak(void) { printf("Woof\n"); }

int main(void) {
    Animal a = { animal_speak };
    Animal d = { dog_speak };
    Animal *list[] = { &a, &d };
    for (int i = 0; i < 2; i++) list[i]->speak();
    return 0;
}`, out: 'Some sound\nWoof' },
    { lang: 'cpp', code: r`#include <iostream>

class Animal {
public:
    virtual ~Animal() = default;
    virtual void speak() const { std::cout << "Some sound\n"; }
};

class Dog : public Animal {
public:
    void speak() const override { std::cout << "Woof\n"; }
};

int main() {
    Animal a;
    Dog d;
    const Animal* list[] = {&a, &d};
    for (const Animal* x : list) x->speak();
    return 0;
}`, out: 'Some sound\nWoof' },
    { lang: 'java', code: r`public class Main {
    static class Animal {
        void speak() { System.out.println("Some sound"); }
    }
    static class Dog extends Animal {
        @Override
        void speak() { System.out.println("Woof"); }
    }

    public static void main(String[] args) {
        Animal[] list = { new Animal(), new Dog() };
        for (Animal x : list) x.speak();
    }
}`, out: 'Some sound\nWoof' },
    { lang: 'python', code: r`class Animal:
    def speak(self):
        print("Some sound")

class Dog(Animal):
    def speak(self):
        print("Woof")

for x in [Animal(), Dog()]:
    x.speak()`, out: 'Some sound\nWoof' },
    { lang: 'javascript', code: r`class Animal {
  speak() { console.log("Some sound"); }
}
class Dog extends Animal {
  speak() { console.log("Woof"); }
}

for (const x of [new Animal(), new Dog()]) x.speak();`, out: 'Some sound\nWoof' },
    { lang: 'typescript', code: r`class Animal {
  speak(): void { console.log("Some sound"); }
}
class Dog extends Animal {
  override speak(): void { console.log("Woof"); }
}

const list: Animal[] = [new Animal(), new Dog()];
for (const x of list) x.speak();`, out: 'Some sound\nWoof' }]),
  diffs: ['C has no inheritance; the example emulates dynamic dispatch with function pointers.', 'C++ needs virtual (and override is recommended); Java/Python/JS/TS dispatch dynamically by default.', 'C++ supports multiple inheritance of classes; Java allows one base class plus many interfaces; Python supports multiple inheritance; JavaScript and TypeScript allow one base class.'],
  behavior: ['In C++, calling an overridden non-virtual method through a base pointer runs the base version (no polymorphism).', 'Java final methods cannot be overridden; TypeScript override keyword makes the compiler check that a base method exists.'] },

{ id: 'recursion', title: 'Recursion (factorial)', summary: 'The same recursive idea works everywhere. Differences appear in integer size and in what happens when recursion is too deep.',
  snippets: order(dsa('recursion', '120\n1')),
  diffs: ['Syntax differs; the structure (base case plus smaller call) is identical.'],
  behavior: ['Overflow: factorial grows fast. C/C++ unsigned types wrap around, Java long wraps silently, Python integers grow without limit, JavaScript numbers lose precision beyond 2^53.', 'Depth: C and C++ may crash with a stack overflow, Java throws StackOverflowError, Python raises RecursionError (default limit about 1000), JavaScript throws RangeError. Do not rely on tail-call optimization in any of them.'] },

{ id: 'sorting', title: 'Sorting (bubble sort)', summary: 'The same algorithm in six languages. In practice, use the built-in sort of your language instead of writing your own.',
  snippets: order(dsa('bubble-sort', '1 2 4 5 8')),
  diffs: ['C arrays decay to pointers, so the length is passed separately.', 'Python and JavaScript swap with tuple/array destructuring; C, C++ (std::swap) and Java use a helper or temporary variable.'],
  behavior: ['Built-ins: C qsort, C++ std::sort, Java Arrays.sort, Python sorted/list.sort, JavaScript Array.prototype.sort (note: sorts as strings by default unless you pass a comparator).'] },

{ id: 'searching', title: 'Searching (linear search)', summary: 'Linear search needs no ordering. For sorted data prefer binary search or the library equivalents.',
  snippets: order(dsa('linear-search', 'Found 9 at index 2\n5 not found')),
  diffs: ['Python can use "x in list" and list.index(x); JavaScript has indexOf/includes; C++ has std::find; Java has no built-in for arrays except via streams or Arrays.binarySearch on sorted data.'],
  behavior: ['A missing element is signalled differently: -1 here, but Python list.index raises ValueError and JavaScript indexOf returns -1.'] },
];
