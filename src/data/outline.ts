import type { Lang, Level } from './types';
import { slugify } from './types';
import { topicBy } from './topics';

export interface Group { name: string; level: Level; items: string[] }
const G = (name: string, level: Level, items: string[]): Group => ({ name, level, items });

export const outline: Record<Lang, Group[]> = {
  c: [
    G('Getting started', 'Beginner', ['Introduction to C', 'History and features', 'Installing and configuring C', 'First C program', 'Compilation and execution']),
    G('Basics', 'Beginner', ['Variables and constants', 'Data types', 'Keywords and identifiers', 'Input and output', 'Operators and expressions']),
    G('Control flow', 'Beginner', ['Conditional statements', 'Loops', 'Nested loops']),
    G('Functions', 'Beginner', ['Functions', 'Function arguments and return values', 'Recursion']),
    G('Arrays and strings', 'Intermediate', ['Arrays', 'Multidimensional arrays', 'Strings']),
    G('Pointers and memory', 'Intermediate', ['Pointers', 'Pointer arithmetic', 'Pointers and arrays', 'Pointers and functions', 'Dynamic memory allocation', 'malloc, calloc, realloc, free', 'Memory management']),
    G('User-defined types', 'Intermediate', ['Structures', 'Unions', 'Enumerations', 'Storage classes']),
    G('Program organisation', 'Intermediate', ['Preprocessor directives', 'Header files', 'File handling', 'Command-line arguments']),
    G('Advanced C', 'Advanced', ['Bitwise operations', 'Undefined behavior', 'Advanced C concepts', 'Common programming mistakes']),
  ],
  cpp: [
    G('Getting started', 'Beginner', ['Introduction to C++', 'C vs C++', 'First C++ program', 'Basic syntax']),
    G('Basics', 'Beginner', ['Variables and data types', 'Input and output', 'Operators', 'Conditional statements', 'Loops']),
    G('Functions', 'Beginner', ['Functions', 'Function overloading', 'Default arguments', 'Inline functions', 'Recursion']),
    G('Arrays, pointers and memory', 'Intermediate', ['Arrays and strings', 'Pointers and references', 'Dynamic memory']),
    G('Object-oriented programming', 'Intermediate', ['Classes and objects', 'Constructors and destructors', 'Encapsulation', 'Abstraction', 'Inheritance', 'Polymorphism', 'Function overriding', 'Virtual functions', 'Friend functions', 'Static members', 'Operator overloading']),
    G('Templates and errors', 'Intermediate', ['Templates', 'Exception handling', 'Namespaces', 'File handling']),
    G('Standard Template Library', 'Intermediate', ['STL', 'Vectors', 'Lists', 'Deques', 'Stacks', 'Queues', 'Priority queues', 'Sets', 'Maps', 'Iterators', 'Algorithms']),
    G('Modern C++', 'Advanced', ['Lambda expressions', 'Smart pointers', 'Move semantics', 'Modern C++ concepts', 'C++11, C++14, C++17, C++20 and C++23 overview']),
  ],
  java: [
    G('Getting started', 'Beginner', ['Introduction to Java', 'Java architecture', 'JDK, JRE and JVM', 'Installation and setup', 'First Java program']),
    G('Basics', 'Beginner', ['Variables and data types', 'Operators', 'Type casting', 'Conditional statements', 'Loops']),
    G('Methods, arrays and strings', 'Beginner', ['Methods', 'Arrays', 'Strings']),
    G('Object-oriented programming', 'Intermediate', ['Classes and objects', 'Constructors', 'Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction', 'Interfaces', 'Packages', 'Access modifiers', 'Static and final keywords']),
    G('Errors and collections', 'Intermediate', ['Exception handling', 'Collections Framework', 'ArrayList', 'LinkedList', 'HashSet', 'TreeSet', 'HashMap', 'Queue and Deque']),
    G('Modern Java', 'Advanced', ['Generics', 'Lambda expressions', 'Stream API', 'File handling', 'Modern Java features']),
    G('Concurrency and memory', 'Advanced', ['Multithreading', 'Synchronization', 'Concurrency basics', 'Java memory management', 'Garbage collection', 'JDBC fundamentals']),
  ],
  python: [
    G('Getting started', 'Beginner', ['Introduction to Python', 'Python installation', 'First Python program']),
    G('Basics', 'Beginner', ['Variables and data types', 'Input and output', 'Type conversion', 'Operators', 'Conditional statements', 'Loops']),
    G('Data structures', 'Beginner', ['Strings', 'Lists', 'Tuples', 'Sets', 'Dictionaries']),
    G('Functions', 'Intermediate', ['Functions', 'Lambda functions', 'Recursion', 'List comprehensions']),
    G('Modules and files', 'Intermediate', ['Modules and packages', 'File handling', 'Exception handling']),
    G('Object-oriented programming', 'Intermediate', ['Object-oriented programming', 'Classes and objects', 'Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction']),
    G('Advanced Python', 'Advanced', ['Iterators', 'Generators', 'Decorators', 'Regular expressions', 'Virtual environments', 'Package management', 'Working with JSON', 'Python standard library', 'Type hints', 'Async programming fundamentals', 'Memory management', 'Advanced Python concepts']),
  ],
  javascript: [
    G('Getting started', 'Beginner', ['Introduction to JavaScript', 'JavaScript in browsers', 'First JavaScript program']),
    G('Basics', 'Beginner', ['Variables: var, let, const', 'Data types', 'Type conversion and coercion', 'Operators', 'Conditional statements', 'Loops']),
    G('Functions and scope', 'Beginner', ['Functions', 'Arrow functions', 'Scope', 'Hoisting', 'Closures']),
    G('Data and syntax', 'Intermediate', ['Arrays', 'Objects', 'Array methods', 'Object methods', 'Destructuring', 'Spread and rest operators', 'Template literals']),
    G('The browser', 'Intermediate', ['DOM manipulation', 'Events and event handling', 'Event bubbling and capturing', 'Local storage and session storage', 'Browser APIs']),
    G('Asynchronous JavaScript', 'Intermediate', ['Error handling', 'Callbacks', 'Promises', 'Async and await', 'Fetch API', 'JSON']),
    G('Language internals', 'Advanced', ['Modules', 'ES6+ features', 'Prototypes', 'Prototype inheritance', 'Classes', 'this keyword', 'Execution context', 'Event loop', 'Microtasks and macrotasks', 'Advanced JavaScript concepts']),
  ],
  typescript: [
    G('Getting started', 'Beginner', ['Introduction to TypeScript', 'JavaScript vs TypeScript', 'Installation and configuration', 'TypeScript compiler']),
    G('Types', 'Beginner', ['Basic types', 'Type inference', 'Type annotations', 'Arrays and tuples', 'Enums', 'Union types', 'Intersection types', 'Literal types', 'Type aliases']),
    G('Shapes and functions', 'Intermediate', ['Interfaces', 'Functions and function types', 'Optional parameters', 'Generics']),
    G('Classes', 'Intermediate', ['Classes', 'Access modifiers', 'Inheritance', 'Abstract classes']),
    G('Type safety', 'Intermediate', ['Type narrowing', 'Type guards', 'Utility types', 'keyof and typeof']),
    G('Advanced types', 'Advanced', ['Mapped types', 'Conditional types', 'Template literal types', 'Modules', 'Namespaces', 'Declaration files', 'Strict mode', 'Advanced TypeScript patterns']),
  ],
};

export interface OutlineItem { title: string; slug: string; written: boolean; group: string; level: Level }
export const flatOutline = (l: Lang): OutlineItem[] =>
  outline[l].flatMap((g) => g.items.map((title) => ({ title, slug: slugify(title), written: !!topicBy(l, slugify(title)), group: g.name, level: g.level })));
