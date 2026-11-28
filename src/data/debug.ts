import type { Lang } from './types';
const r = String.raw;

export type ErrCat = 'Syntax' | 'Compilation' | 'Runtime' | 'Logical' | 'Type' | 'Memory' | 'Import' | 'Beginner' | 'Environment';
export interface DebugEntry {
  id: string; lang: Lang; cat: ErrCat; name: string; means: string; why: string;
  bad: string; good: string; goodOut: string; fix: string; prevent: string;
  kind?: 'compile' | 'runtime' | 'logic' | 'env'; msg?: string;
}
const E = (e: DebugEntry) => e;

export const debugEntries: DebugEntry[] = [
// ───── C ─────
E({ id: 'c-missing-semicolon', lang: 'c', cat: 'Syntax', name: 'Missing semicolon', means: 'The compiler reached the next token while still expecting the end of a statement.', why: 'A statement was not terminated with ;.',
  bad: r`#include <stdio.h>

int main(void) {
    int x = 5
    printf("%d\n", x);
    return 0;
}`, good: r`#include <stdio.h>

int main(void) {
    int x = 5;
    printf("%d\n", x);
    return 0;
}`, goodOut: '5', fix: 'Add the semicolon at the end of the statement the message points just after.', prevent: 'Use an editor that highlights syntax errors and compile often.' }),
E({ id: 'c-undeclared', lang: 'c', cat: 'Compilation', name: 'Undeclared identifier', means: 'The name is used but the compiler has not seen a declaration for it.', why: 'A typo in a variable name, or a variable declared in a different scope.',
  bad: r`#include <stdio.h>

int main(void) {
    int count = 3;
    printf("%d\n", total);
    return 0;
}`, good: r`#include <stdio.h>

int main(void) {
    int count = 3;
    printf("%d\n", count);
    return 0;
}`, goodOut: '3', fix: 'Use the declared name (count), or declare the variable you actually need.', prevent: 'Use descriptive names and tab completion in your editor.' }),
E({ id: 'c-null-deref', lang: 'c', cat: 'Memory', kind: 'runtime', name: 'Segmentation fault (NULL pointer dereference)', means: 'The program tried to read or write memory it is not allowed to access.', why: 'A pointer was NULL (or dangling) when it was dereferenced. This is undefined behavior.',
  bad: r`#include <stdio.h>

int main(void) {
    int *p = NULL;
    printf("%d\n", *p);
    return 0;
}`, good: r`#include <stdio.h>

int main(void) {
    int x = 7;
    int *p = &x;
    if (p != NULL) {
        printf("%d\n", *p);
    }
    return 0;
}`, goodOut: '7', fix: 'Make the pointer point at valid memory before use and check for NULL before dereferencing.', prevent: 'Initialize pointers, check allocation results and test with -fsanitize=address.' }),
E({ id: 'c-int-division', lang: 'c', cat: 'Logical', kind: 'logic', name: 'Integer division gives the wrong average', means: 'No error is reported, but the result is not what you intended.', why: 'Dividing two ints discards the fractional part before the result is stored in a double.',
  bad: r`#include <stdio.h>

int main(void) {
    int total = 7, count = 2;
    double avg = total / count;
    printf("%.1f\n", avg);
    return 0;
}`, good: r`#include <stdio.h>

int main(void) {
    int total = 7, count = 2;
    double avg = (double)total / count;
    printf("%.1f\n", avg);
    return 0;
}`, goodOut: '3.5', fix: 'Convert one operand to double before dividing.', prevent: 'Remember that both operands decide the operation type, not the variable you assign to.' }),
E({ id: 'c-gcc-missing', lang: 'c', cat: 'Environment', kind: 'env', name: 'gcc: command not found', means: 'The shell cannot find a C compiler.', why: 'No compiler is installed, or its folder is not on the PATH.',
  bad: 'gcc main.c -o main', good: '# Debian/Ubuntu\nsudo apt install build-essential\n# macOS\nxcode-select --install\n# Windows: install MinGW-w64 or MSYS2 and add its bin folder to PATH\ngcc --version', goodOut: '', fix: 'Install a compiler for your platform and reopen the terminal so PATH is refreshed.', prevent: 'Verify the toolchain with gcc --version right after installing.', msg: 'bash: gcc: command not found' }),

// ───── C++ ─────
E({ id: 'cpp-missing-std', lang: 'cpp', cat: 'Compilation', name: 'cout was not declared in this scope', means: 'The name cout cannot be found in the current scope.', why: 'cout lives in the std namespace and was used without the std:: prefix.',
  bad: r`#include <iostream>

int main() {
    cout << "Hi" << '\n';
    return 0;
}`, good: r`#include <iostream>

int main() {
    std::cout << "Hi" << '\n';
    return 0;
}`, goodOut: 'Hi', fix: 'Write std::cout (or add using std::cout; in a source file).', prevent: 'Prefer qualified names; avoid using namespace std; in headers.' }),
E({ id: 'cpp-vector-at', lang: 'cpp', cat: 'Runtime', kind: 'runtime', name: 'std::out_of_range from vector::at', means: 'An index was outside the valid range of the container and the checked accessor threw an exception.', why: 'The vector has 3 elements, so valid indexes are 0 to 2.',
  bad: r`#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{1, 2, 3};
    std::cout << v.at(5) << '\n';
    return 0;
}`, good: r`#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{1, 2, 3};
    std::size_t i = 5;
    if (i < v.size()) std::cout << v[i] << '\n';
    else std::cout << "index out of range\n";
    return 0;
}`, goodOut: 'index out of range', fix: 'Check the index against size() before accessing, or catch std::out_of_range.', prevent: 'Prefer range-based for loops; use at() while debugging because it checks bounds (operator[] does not).' }),
E({ id: 'cpp-class-semicolon', lang: 'cpp', cat: 'Syntax', name: 'Missing semicolon after class definition', means: 'A class or struct definition must end with a semicolon.', why: 'Unlike a function body, a class body is part of a declaration that needs a terminator.',
  bad: r`#include <iostream>

class Point {
public:
    int x = 5;
}

int main() {
    Point p;
    std::cout << p.x << '\n';
    return 0;
}`, good: r`#include <iostream>

class Point {
public:
    int x = 5;
};

int main() {
    Point p;
    std::cout << p.x << '\n';
    return 0;
}`, goodOut: '5', fix: 'Add ; after the closing brace of the class.', prevent: 'Type the closing brace and semicolon together when you start a class.' }),
E({ id: 'cpp-bad-conversion', lang: 'cpp', cat: 'Type', kind: 'compile', name: 'Invalid conversion between types', means: 'A value of one type was passed where an incompatible type is required.', why: 'The function expects an int but was called with a string literal.',
  bad: r`#include <iostream>

void show(int x) { std::cout << x << '\n'; }

int main() {
    show("5");
    return 0;
}`, good: r`#include <iostream>

void show(int x) { std::cout << x << '\n'; }

int main() {
    show(5);
    return 0;
}`, goodOut: '5', fix: 'Pass an int, or change the function to accept the type you really have.', prevent: 'Read the parameter types in the declaration before calling.' }),

// ───── Java ─────
E({ id: 'java-missing-semicolon', lang: 'java', cat: 'Syntax', name: '\';\' expected', means: 'The compiler expected a semicolon to end a statement.', why: 'A statement was not terminated.',
  bad: r`public class Main {
    public static void main(String[] args) {
        int x = 5
        System.out.println(x);
    }
}`, good: r`public class Main {
    public static void main(String[] args) {
        int x = 5;
        System.out.println(x);
    }
}`, goodOut: '5', fix: 'Add ; at the end of the line the message points at.', prevent: 'Use an IDE; it underlines syntax errors as you type.' }),
E({ id: 'java-incompatible-types', lang: 'java', cat: 'Type', name: 'Incompatible types', means: 'A value of one type cannot be assigned to a variable of another type.', why: 'A String was assigned to an int variable.',
  bad: r`public class Main {
    public static void main(String[] args) {
        int x = "hello";
        System.out.println(x);
    }
}`, good: r`public class Main {
    public static void main(String[] args) {
        String s = "hello";
        System.out.println(s);
    }
}`, goodOut: 'hello', fix: 'Use a variable whose type matches the value, or convert explicitly (for example Integer.parseInt).', prevent: 'Pick the declared type from the data it will hold.' }),
E({ id: 'java-npe', lang: 'java', cat: 'Runtime', kind: 'runtime', name: 'NullPointerException', means: 'A method or field was accessed through a reference that is null.', why: 'The variable was never assigned an object, or a method returned null.',
  bad: r`public class Main {
    public static void main(String[] args) {
        String s = null;
        System.out.println(s.length());
    }
}`, good: r`public class Main {
    public static void main(String[] args) {
        String s = null;
        if (s == null) {
            System.out.println("no string");
        } else {
            System.out.println(s.length());
        }
    }
}`, goodOut: 'no string', fix: 'Check for null before using the reference, or make sure it is always initialized.', prevent: 'Avoid returning null; consider Optional and parameter validation.' }),
E({ id: 'java-aioobe', lang: 'java', cat: 'Runtime', kind: 'runtime', name: 'ArrayIndexOutOfBoundsException', means: 'An array was accessed with an index outside 0..length-1.', why: 'The array has 3 elements, valid indexes are 0, 1 and 2.',
  bad: r`public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int sum = 0;
        for (int i = 0; i <= a.length; i++) sum += a[i];
        System.out.println(sum);
    }
}`, good: r`public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int sum = 0;
        for (int i = 0; i < a.length; i++) sum += a[i];
        System.out.println(sum);
    }
}`, goodOut: '6', fix: 'Use i < a.length (strictly less than) as the loop condition.', prevent: 'Prefer for-each loops when you do not need the index.' }),
E({ id: 'java-javac-missing', lang: 'java', cat: 'Environment', kind: 'env', name: 'javac is not recognized / command not found', means: 'The shell cannot find the Java compiler.', why: 'Only a JRE is installed, or the JDK bin folder is not on the PATH.',
  bad: 'javac Main.java', good: 'java -version\njavac -version\n# If javac is missing, install a JDK and add its bin folder to PATH (set JAVA_HOME).', goodOut: '', fix: 'Install a full JDK (not just a JRE) and reopen the terminal.', prevent: 'Check both java -version and javac -version after installing.', msg: "'javac' is not recognized as an internal or external command, operable program or batch file.   (Linux/macOS: bash: javac: command not found)" }),

// ───── Python ─────
E({ id: 'py-missing-colon', lang: 'python', cat: 'Syntax', name: 'SyntaxError: expected \':\'', means: 'Python expected a colon at the end of a compound statement header.', why: 'if, for, while, def and class lines must end with a colon.',
  bad: r`x = 5
if x > 3
    print("big")`, good: r`x = 5
if x > 3:
    print("big")`, goodOut: 'big', fix: 'Add : at the end of the if line.', prevent: 'Let your editor auto-indent after the colon.' }),
E({ id: 'py-indentation', lang: 'python', cat: 'Syntax', name: 'IndentationError', means: 'The indentation does not match what the syntax requires.', why: 'The body of a def, if, for or while was not indented.',
  bad: r`def greet():
print("hi")

greet()`, good: r`def greet():
    print("hi")

greet()`, goodOut: 'hi', fix: 'Indent the body by four spaces.', prevent: 'Use spaces only (four per level) and configure your editor to show whitespace.' }),
E({ id: 'py-name-error', lang: 'python', cat: 'Runtime', kind: 'runtime', name: 'NameError', means: 'A name was used before it was defined, or it was misspelled.', why: 'Python looks up names when the line runs.',
  bad: r`total = 10
print(totl)`, good: r`total = 10
print(total)`, goodOut: '10', fix: 'Fix the spelling or define the variable before using it.', prevent: 'Use an editor with linting (for example Pyflakes or Pylance).' }),
E({ id: 'py-type-error', lang: 'python', cat: 'Type', kind: 'runtime', name: 'TypeError when joining str and int', means: 'An operation was applied to values of incompatible types.', why: '+ cannot join a string and an int.',
  bad: r`age = 20
print("Age: " + age)`, good: r`age = 20
print("Age: " + str(age))
print(f"Age: {age}")`, goodOut: 'Age: 20\nAge: 20', fix: 'Convert the number with str() or use an f-string.', prevent: 'Prefer f-strings for building text.' }),
E({ id: 'py-module-not-found', lang: 'python', cat: 'Import', kind: 'runtime', name: 'ModuleNotFoundError', means: 'Python could not find the module you tried to import.', why: 'The name is misspelled, the package is not installed in this environment, or you are using a different interpreter.',
  bad: r`import mathh
print(mathh.sqrt(16))`, good: r`import math
print(math.sqrt(16))`, goodOut: '4.0', fix: 'Correct the module name. For third-party packages run python3 -m pip install <name> in the same environment.', prevent: 'Use one virtual environment per project and install requirements into it.' }),
E({ id: 'py-python-missing', lang: 'python', cat: 'Environment', kind: 'env', name: 'python: command not found', means: 'The shell cannot find a Python interpreter under that name.', why: 'Python is not installed, or on your system the command is python3 (Linux/macOS) or py (Windows).',
  bad: 'python main.py', good: 'python3 --version\npython3 main.py\n# Windows: py --version', goodOut: '', fix: 'Install Python 3 and use the command name that matches your platform.', prevent: 'Check python3 --version after installing.', msg: 'bash: python: command not found' }),

// ───── JavaScript ─────
E({ id: 'js-reference-error', lang: 'javascript', cat: 'Runtime', kind: 'runtime', name: 'ReferenceError: x is not defined', means: 'The code used a variable that does not exist in any accessible scope.', why: 'The variable was never declared, was misspelled, or was declared in a different block.',
  bad: r`const price = 100;
console.log(total);`, good: r`const price = 100;
const total = price * 2;
console.log(total);`, goodOut: '200', fix: 'Declare the variable (const/let) before using it, or fix the spelling.', prevent: 'Use an editor with ESLint and avoid implicit globals.' }),
E({ id: 'js-undefined-property', lang: 'javascript', cat: 'Runtime', kind: 'runtime', name: 'TypeError: Cannot read properties of undefined', means: 'You tried to read a property of a value that is undefined (or null).', why: 'An object or array element did not exist at that point, often from missing API data.',
  bad: r`const user = undefined;
console.log(user.name);`, good: r`const user = undefined;
console.log(user?.name ?? "unknown");`, goodOut: 'unknown', fix: 'Check the value first or use optional chaining (?.) with a default (??).', prevent: 'Validate data at boundaries and handle the missing case explicitly.' }),
E({ id: 'js-missing-paren', lang: 'javascript', cat: 'Syntax', name: 'SyntaxError: missing ) after argument list', means: 'A function call was opened with ( but not closed correctly.', why: 'A closing parenthesis, comma or quote is missing.',
  bad: r`console.log("hi";`, good: r`console.log("hi");`, goodOut: 'hi', fix: 'Close the parenthesis.', prevent: 'Use an editor that auto-closes brackets and quotes.' }),
E({ id: 'js-const-reassign', lang: 'javascript', cat: 'Beginner', kind: 'runtime', name: 'TypeError: Assignment to constant variable', means: 'A const binding was reassigned.', why: 'const prevents reassignment of the variable.',
  bad: r`const count = 1;
count = count + 1;
console.log(count);`, good: r`let count = 1;
count = count + 1;
console.log(count);`, goodOut: '2', fix: 'Declare the variable with let if it must change.', prevent: 'Use const by default and switch to let only when you reassign.' }),
E({ id: 'js-module-not-found', lang: 'javascript', cat: 'Import', kind: 'runtime', name: 'Error: Cannot find module', means: 'Node.js could not resolve the module path or package name.', why: 'The path is wrong, or the package was not installed with npm.',
  bad: r`const helper = require("./helper-does-not-exist");
console.log(helper);`, good: r`const path = require("node:path");
console.log(path.basename("/tmp/report.txt"));`, goodOut: 'report.txt', fix: 'Fix the relative path, or run npm install <package>.', prevent: 'Keep dependencies in package.json and run npm install after cloning.' }),

// ───── TypeScript ─────
E({ id: 'ts-type-mismatch', lang: 'typescript', cat: 'Type', kind: 'compile', name: 'TS2322: Type is not assignable', means: 'A value does not match the declared type.', why: 'A string was assigned to a variable declared as number.',
  bad: r`let n: number = "5";
console.log(n);`, good: r`let n: number = Number("5");
console.log(n);`, goodOut: '5', fix: 'Convert the value or change the declared type.', prevent: 'Enable "strict" and let the compiler guide you.' }),
E({ id: 'ts-missing-property', lang: 'typescript', cat: 'Type', kind: 'compile', name: 'TS2339: Property does not exist on type', means: 'The property you accessed is not part of the value\'s type.', why: 'The object type has no such property (often a typo or an incomplete type).',
  bad: r`const u = { name: "Asha" };
console.log(u.age);`, good: r`interface User { name: string; age?: number }
const u: User = { name: "Asha" };
console.log(u.age ?? "n/a");`, goodOut: 'n/a', fix: 'Add the property to the type (optional if it may be missing) or fix the name.', prevent: 'Describe object shapes with interfaces.' }),
E({ id: 'ts-wrong-argument', lang: 'typescript', cat: 'Type', kind: 'compile', name: 'TS2345: Argument is not assignable to parameter', means: 'A function was called with an argument of the wrong type.', why: 'The function expects a number but received a string.',
  bad: r`function square(n: number): number { return n * n; }
console.log(square("4"));`, good: r`function square(n: number): number { return n * n; }
console.log(square(4));`, goodOut: '16', fix: 'Pass the right type or convert first.', prevent: 'Annotate function parameters and rely on editor hints.' }),
E({ id: 'ts-possibly-undefined', lang: 'typescript', cat: 'Type', kind: 'compile', name: 'TS18048: value is possibly undefined', means: 'The value might be undefined at this point, so using it directly is unsafe.', why: 'Map.get returns T | undefined because the key may be missing.',
  bad: r`const m = new Map<string, number>();
const v = m.get("a");
console.log(v.toFixed(1));`, good: r`const m = new Map<string, number>();
const v = m.get("a");
console.log(v?.toFixed(1) ?? "missing");`, goodOut: 'missing', fix: 'Handle the undefined case: check, use optional chaining, or provide a default.', prevent: 'Keep strict mode on so missing values cannot slip through.' }),
E({ id: 'ts-tsc-missing', lang: 'typescript', cat: 'Environment', kind: 'env', name: 'tsc: command not found', means: 'The TypeScript compiler is not installed or not on the PATH.', why: 'TypeScript is usually installed per project, not globally.',
  bad: 'tsc main.ts', good: 'npm install --save-dev typescript\nnpx tsc --version\nnpx tsc main.ts\nnode main.js', goodOut: '', fix: 'Install TypeScript in the project and run it with npx tsc.', prevent: 'Add a build script to package.json so everyone uses the same version.', msg: 'bash: tsc: command not found' }),
];
