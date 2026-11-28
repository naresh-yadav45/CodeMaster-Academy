import { mk } from './types';
const r = String.raw;
const D = 'https://en.cppreference.com/w/c/language';

export default [
mk('c', { t: 'First C program', lv: 'Beginner', m: 6,
  d: 'A C program is a text file with a main function. A compiler turns it into an executable that the operating system runs.',
  y: 'Every later topic builds on this loop: write source, compile, run, read the result or the error.',
  w: 'Every C program, from tiny utilities to operating-system kernels, starts at main.', p: [],
  s: r`#include <stdio.h>

int main(void) {
    /* statements */
    return 0;
}`,
  b: [['#include <stdio.h>', 'Pulls in declarations for standard input/output such as printf.'], ['int main(void)', 'The entry point. It returns an int status to the operating system.'], ['{ ... }', 'The function body. Statements end with a semicolon.'], ['return 0;', 'By convention 0 means success.']],
  st: ['The preprocessor copies stdio.h into your file.', 'The compiler translates your code into machine code.', 'The linker connects it with the C library that contains printf.', 'The operating system starts main and printf writes text to the terminal.'],
  e1: [r`#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    return 0;
}`, 'Hello, World!'],
  ln: [['#include <stdio.h>', 'Makes printf available.'], ['int main(void) {', 'Program execution begins here.'], ['printf("Hello, World!\\n");', 'Prints the text. \\n is a newline.'], ['return 0;', 'Tells the system the program finished successfully.']],
  e2: ['Print a small invoice line from values stored in variables.', r`#include <stdio.h>

int main(void) {
    const char *name = "Asha";
    int items = 3;
    double price = 49.5;
    printf("Customer: %s\n", name);
    printf("Items: %d\n", items);
    printf("Total: %.2f\n", items * price);
    return 0;
}`, 'Customer: Asha\nItems: 3\nTotal: 148.50'],
  vis: 'main.c --compiler--> main.o --linker (+ C library)--> main (executable) --run--> output',
  mk: ['Forgetting the semicolon after a statement.', 'Writing Main instead of main: C is case-sensitive.', 'Using the wrong format specifier in printf (for example %d for a double).', 'Forgetting \\n so the prompt appears on the same line as the output.'],
  er: [['error: expected \';\' before ...', 'A semicolon is missing at the end of the previous statement.'], ['undefined reference to `main\'', 'The linker found no main function. Check the spelling and that you compile the right file.']],
  bp: ['Compile with warnings on (-Wall) and read them.', 'Use int main(void) to state that main takes no arguments.', 'Keep one statement per line while learning.'],
  rel: ['Variables and constants', 'Input and output', 'Compilation and execution'], doc: D }),

mk('c', { t: 'Variables and constants', lv: 'Beginner', m: 8,
  d: 'A variable is a named piece of memory with a fixed type. A constant is a value that must not change after it is set.',
  y: 'The type decides how much memory is used and which operations are legal, so choosing types well prevents bugs.',
  w: 'Anywhere a program stores data: counters, prices, flags, sensor readings.', p: ['First C program'],
  s: r`type name = value;
const type NAME = value;
#define NAME value`,
  b: [['int / float / double / char', 'Common built-in types: whole numbers, single and double precision decimals, one character.'], ['const', 'The compiler rejects attempts to modify the variable.'], ['#define', 'A preprocessor text replacement, not a typed variable.'], ['sizeof', 'Gives the size of a type or variable in bytes.']],
  st: ['The compiler reserves memory sized for the type.', 'The initializer stores the starting value.', 'Each use of the name reads or writes that memory.', 'const variables can be read but not assigned.'],
  e1: [r`#include <stdio.h>
#define MAX_USERS 100

int main(void) {
    int age = 20;
    float height = 1.72f;
    char grade = 'A';
    const double PI = 3.14159;
    printf("%d %.2f %c %.5f %d\n", age, height, grade, PI, MAX_USERS);
    printf("int=%zu bytes, double=%zu bytes\n", sizeof(int), sizeof(double));
    return 0;
}`, '20 1.72 A 3.14159 100\nint=4 bytes, double=8 bytes'],
  ln: [['#define MAX_USERS 100', 'Every MAX_USERS in the file is replaced by 100 before compiling.'], ['int age = 20;', 'A whole number variable.'], ['float height = 1.72f;', 'The f suffix makes the literal a float.'], ['const double PI = 3.14159;', 'A read-only double.'], ['sizeof(int)', 'Size in bytes. 4 and 8 are typical on desktop platforms, but the C standard does not fix them.']],
  e2: ['Convert a body temperature from Celsius to Fahrenheit.', r`#include <stdio.h>

int main(void) {
    double celsius = 36.6;
    double fahrenheit = celsius * 9.0 / 5.0 + 32.0;
    printf("%.1f C = %.1f F\n", celsius, fahrenheit);
    return 0;
}`, '36.6 C = 97.9 F'],
  mk: ['Using an uninitialized variable: its value is indeterminate.', 'Integer division: 7 / 2 is 3, not 3.5.', 'Assuming int has a particular size on every platform.', 'Using = when you meant == in a condition.'],
  er: [['warning: unused variable', 'A variable is declared but never used. Remove it or use it.'], ['error: assignment of read-only variable', 'You assigned to a const variable.']],
  bp: ['Initialize variables where you declare them.', 'Prefer const for values that should not change.', 'Use descriptive names such as totalPrice, not x1.'],
  rel: ['Data types', 'Operators and expressions', 'Input and output'], doc: 'https://en.cppreference.com/w/c/language/arithmetic_types' }),

mk('c', { t: 'Loops', lv: 'Beginner', m: 8,
  d: 'A loop repeats a block of statements while a condition holds. C has for, while and do-while loops.',
  y: 'Loops let a short piece of code process many items, from counting to reading every element of an array.',
  w: 'Processing arrays, repeating until valid input arrives, generating tables and sequences.', p: ['Variables and constants', 'Operators and expressions'],
  s: r`for (init; condition; update) { body }
while (condition) { body }
do { body } while (condition);`,
  b: [['init', 'Runs once before the loop, for example int i = 0.'], ['condition', 'Checked before each pass. The loop stops when it becomes false (0).'], ['update', 'Runs after each pass, for example i++.'], ['break / continue', 'Leave the loop or skip to the next pass.']],
  st: ['Run init (for loops).', 'Evaluate the condition. If false, exit.', 'Run the body.', 'Run the update, then go back to the condition.'],
  e1: [r`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}`, '1 2 3 4 5'],
  ln: [['for (int i = 1; i <= 5; i++)', 'Start i at 1, continue while i <= 5, add 1 after every pass.'], ['printf("%d ", i);', 'Prints the current value followed by a space.'], ['printf("\\n");', 'Ends the line after the loop.']],
  e2: ['Add up the digits of a number using a while loop.', r`#include <stdio.h>

int main(void) {
    int n = 4821, sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    printf("Digit sum: %d\n", sum);
    return 0;
}`, 'Digit sum: 15'],
  vis: 'i=1 -> print -> i=2 -> print -> ... -> i=6 (6 <= 5 is false) -> exit',
  mk: ['An off-by-one error: <= versus <.', 'Forgetting to update the variable, which creates an infinite loop.', 'A stray semicolon after the for(...) header makes the body run once, separately.'],
  er: [['(program never stops)', 'The condition never becomes false. Print the loop variable to see why.']],
  bp: ['Declare the loop variable inside the for header.', 'Prefer for when you know the count, while when you do not.', 'Keep loop bodies short.'],
  rel: ['Nested loops', 'Arrays', 'Conditional statements'], doc: 'https://en.cppreference.com/w/c/language/for' }),

mk('c', { t: 'Functions', lv: 'Beginner', m: 9,
  d: 'A function is a named block of code that can take inputs (parameters) and return one value.',
  y: 'Functions remove repetition, give names to ideas and let you test pieces in isolation.',
  w: 'Everywhere. Even main is a function.', p: ['Variables and constants'],
  s: r`return_type name(type param, ...) {
    /* body */
    return value;
}`,
  b: [['return_type', 'The type of the value handed back. void means nothing is returned.'], ['parameters', 'Local variables that receive copies of the arguments.'], ['prototype', 'A declaration placed before use so the compiler knows the signature.'], ['return', 'Ends the function and gives back a value.']],
  st: ['The caller evaluates the arguments.', 'Copies of them are given to the parameters.', 'The body runs.', 'return sends the value back to the call site.'],
  e1: [r`#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main(void) {
    printf("%d\n", add(2, 3));
    return 0;
}`, '5'],
  ln: [['int add(int a, int b)', 'Takes two ints and returns an int.'], ['return a + b;', 'Computes the sum and returns it.'], ['add(2, 3)', 'Call with arguments 2 and 3. The result is passed to printf.']],
  e2: ['List the prime numbers up to 20 using a helper function.', r`#include <stdio.h>

int is_prime(int n) {
    if (n < 2) return 0;
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) return 0;
    }
    return 1;
}

int main(void) {
    for (int n = 1; n <= 20; n++) {
        if (is_prime(n)) printf("%d ", n);
    }
    printf("\n");
    return 0;
}`, '2 3 5 7 11 13 17 19'],
  vis: 'main --call add(2,3)--> [a=2, b=3] --return 5--> main',
  mk: ['Calling a function before it is declared.', 'Expecting the function to change the caller\'s variable: C passes copies.', 'Forgetting to return a value from a non-void function.'],
  er: [['warning: implicit declaration of function', 'The function is used before its declaration. Add a prototype or move the definition above.'], ['error: conflicting types for ...', 'The declaration and definition disagree on parameter or return types.']],
  bp: ['Give each function one clear job.', 'Add prototypes (or order definitions) so signatures are known.', 'Prefer descriptive verbs: compute_total, is_prime.'],
  rel: ['Function arguments and return values', 'Recursion', 'Pointers and functions'], doc: 'https://en.cppreference.com/w/c/language/function_declaration' }),

mk('c', { t: 'Pointers', lv: 'Intermediate', m: 12,
  d: 'A pointer is a variable that stores the memory address of another variable.',
  y: 'Pointers let functions modify the caller\'s data, work with arrays and dynamic memory, and build linked structures.',
  w: 'Output parameters, arrays and strings, dynamic memory, data structures, hardware access.', p: ['Variables and constants', 'Functions'],
  s: r`type *p;      /* declare a pointer to type */
p = &x;       /* address-of */
*p = value;   /* dereference: use what p points to */`,
  b: [['&x', 'The address of x.'], ['*p (declaration)', 'Says p holds an address of the given type.'], ['*p (expression)', 'Dereference: reads or writes the object at that address.'], ['NULL', 'A pointer that points to nothing. Never dereference it.']],
  st: ['x lives at some address in memory.', 'p = &x stores that address in p.', '*p = 20 follows the address and writes 20 into x.', 'Reading x now gives 20.'],
  e1: [r`#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = &x;
    *p = 20;
    printf("x = %d, *p = %d\n", x, *p);
    return 0;
}`, 'x = 20, *p = 20'],
  ln: [['int x = 10;', 'An int somewhere in memory.'], ['int *p = &x;', 'p now holds the address of x.'], ['*p = 20;', 'Writes 20 to the memory p points to, which is x.'], ['printf(...)', 'Both x and *p read the same memory.']],
  e2: ['Write a swap function. Because C passes copies, the function needs addresses to change the caller\'s variables.', r`#include <stdio.h>

void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main(void) {
    int a = 3, b = 7;
    printf("Before: a=%d b=%d\n", a, b);
    swap(&a, &b);
    printf("After: a=%d b=%d\n", a, b);
    return 0;
}`, 'Before: a=3 b=7\nAfter: a=7 b=3'],
  vis: 'x  [ 20 ]  @0x1000\np  [0x1000] @0x2000  ──points to──▶ x\n(addresses are illustrative; real values differ per run)',
  mk: ['Dereferencing an uninitialized or NULL pointer (undefined behavior).', 'Returning the address of a local variable: it disappears when the function returns.', 'Confusing p (the address) with *p (the value).'],
  er: [['Segmentation fault', 'The program accessed memory it may not use, often a NULL or dangling pointer. Check pointers before use and run under a debugger or sanitizer (-fsanitize=address).']],
  bp: ['Initialize pointers (to an address or NULL).', 'Check for NULL before dereferencing.', 'Use const for pointers that only read.'],
  rel: ['Pointer arithmetic', 'Pointers and arrays', 'Dynamic memory allocation'], doc: 'https://en.cppreference.com/w/c/language/pointer' }),
];
