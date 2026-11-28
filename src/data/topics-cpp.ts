import { mk } from './types';
const r = String.raw;
const D = 'https://en.cppreference.com/w/cpp';

export default [
mk('cpp', { t: 'First C++ program', lv: 'Beginner', m: 6,
  d: 'A C++ program is source code with a main function that the compiler turns into an executable. C++ output normally uses std::cout from the iostream library.',
  y: 'It shows the compile-and-run loop and the core vocabulary: headers, namespaces and streams.',
  w: 'Every C++ program starts in main, from games to trading systems.', p: [],
  s: r`#include <iostream>

int main() {
    std::cout << "text" << std::endl;
    return 0;
}`,
  b: [['#include <iostream>', 'Declares the standard input/output streams.'], ['std::cout', 'The standard output stream. std:: is the standard-library namespace.'], ['<<', 'The stream insertion operator: sends data to the stream.'], ['return 0;', 'Optional in main (0 is implied) but common in teaching code.']],
  st: ['The preprocessor includes iostream.', 'The compiler checks types and generates machine code.', 'The linker adds the standard library.', 'main runs and each << appends to the output.'],
  e1: [r`#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    return 0;
}`, 'Hello, World!'],
  ln: [['#include <iostream>', 'Makes std::cout available.'], ['int main()', 'The entry point.'], ['std::cout << "Hello, World!"', 'Sends the string to the output stream.'], ['<< std::endl', 'Ends the line and flushes the stream.']],
  e2: ['Greet a user and report a computed total, mixing text and numbers in one stream.', r`#include <iostream>
#include <string>

int main() {
    std::string name = "Asha";
    int items = 3;
    double price = 49.5;
    std::cout << "Customer: " << name << '\n';
    std::cout << "Total: " << items * price << '\n';
    return 0;
}`, 'Customer: Asha\nTotal: 148.5'],
  vis: 'main.cpp --g++--> executable --run--> std::cout --> terminal',
  mk: ['Forgetting std:: (or a using declaration) before cout.', 'Using << with the wrong direction (cin uses >>).', 'Mixing up the headers: <string> is needed for std::string.'],
  er: [['error: \'cout\' was not declared in this scope', 'Missing #include <iostream> or the std:: prefix.'], ['error: expected \';\' before ...', 'A semicolon is missing at the end of a statement.']],
  bp: ['Prefer std:: qualification over using namespace std; in headers and larger code.', 'Use \'\\n\' for newlines when you do not need to flush.', 'Compile with -Wall -Wextra.'],
  rel: ['Basic syntax', 'Input and output', 'Variables and data types'], doc: D }),

mk('cpp', { t: 'Variables and data types', lv: 'Beginner', m: 8,
  d: 'A variable is a named, typed object. C++ is statically typed, so every variable has a type known at compile time.',
  y: 'Types decide memory use and legal operations, and the compiler uses them to catch mistakes early.',
  w: 'Every program that stores values.', p: ['First C++ program'],
  s: r`type name = value;
type name{value};
auto name = value;
const type NAME = value;`,
  b: [['int, double, bool, char', 'Built-in types: whole numbers, decimals, true/false, one character.'], ['std::string', 'A text type from the standard library.'], ['auto', 'Lets the compiler deduce the type from the initializer.'], ['const', 'The value cannot be changed after initialization.']],
  st: ['The compiler allocates storage for the type.', 'The initializer sets the first value.', 'Operations are checked against the type.', 'auto copies the type of the initializer.'],
  e1: [r`#include <iostream>
#include <string>

int main() {
    int age = 20;
    double height = 1.72;
    bool student = true;
    std::string city = "Jaipur";
    const double PI = 3.14159;
    auto total = age + 5;
    std::cout << age << ' ' << height << ' ' << std::boolalpha << student << ' ' << city << ' ' << PI << ' ' << total << '\n';
    return 0;
}`, '20 1.72 true Jaipur 3.14159 25'],
  ln: [['int age = 20;', 'A whole number.'], ['bool student = true;', 'A boolean. boolalpha prints true/false instead of 1/0.'], ['std::string city', 'Text; needs <string>.'], ['auto total = age + 5;', 'Deduced as int.']],
  e2: ['Compute an average from integer inputs. Converting one operand to double avoids integer division.', r`#include <iostream>

int main() {
    int total = 17;
    int count = 4;
    double average = static_cast<double>(total) / count;
    std::cout << "Average: " << average << '\n';
    return 0;
}`, 'Average: 4.25'],
  mk: ['Integer division: 17 / 4 is 4, not 4.25.', 'Using an uninitialized local variable.', 'Narrowing conversions such as int x{3.5}; are rejected with brace initialization.'],
  er: [['error: narrowing conversion of ... inside { }', 'Brace initialization refuses conversions that lose information. Use a matching type or an explicit cast.'], ['warning: ... may be used uninitialized', 'A variable is read before it receives a value.']],
  bp: ['Initialize every variable.', 'Prefer brace initialization and const.', 'Use auto when the type is obvious from the right-hand side.'],
  rel: ['Operators', 'Input and output', 'Pointers and references'], doc: 'https://en.cppreference.com/w/cpp/language/types' }),

mk('cpp', { t: 'Loops', lv: 'Beginner', m: 8,
  d: 'Loops repeat code. C++ has for, range-based for, while and do-while.',
  y: 'Loops let a few lines process any number of items.',
  w: 'Iterating containers, repeating until a condition changes, generating sequences.', p: ['Variables and data types'],
  s: r`for (init; cond; update) { }
for (auto x : container) { }
while (cond) { }`,
  b: [['for (init; cond; update)', 'Classic counting loop.'], ['range-based for', 'Visits each element of an array or container.'], ['auto&', 'Reference to avoid copies or modify elements.'], ['break / continue', 'Exit or skip to the next pass.']],
  st: ['Initialize, test the condition, run the body, update.', 'Range-for takes elements one by one from the container.', 'The loop ends when the condition is false or the range is exhausted.'],
  e1: [r`#include <iostream>
#include <vector>

int main() {
    std::vector<int> nums{4, 8, 15};
    int sum = 0;
    for (int n : nums) {
        sum += n;
    }
    std::cout << "Sum: " << sum << '\n';
    return 0;
}`, 'Sum: 27'],
  ln: [['std::vector<int> nums{4, 8, 15};', 'A resizable array holding three ints.'], ['for (int n : nums)', 'n takes each value in turn.'], ['sum += n;', 'Adds the element to the running total.']],
  e2: ['Print a multiplication table row using a classic for loop.', r`#include <iostream>

int main() {
    for (int i = 1; i <= 5; ++i) {
        std::cout << 7 * i << ' ';
    }
    std::cout << '\n';
    return 0;
}`, '7 14 21 28 35'],
  mk: ['Off-by-one errors with <= and <.', 'Modifying a container while iterating over it.', 'Copying large elements in range-for instead of using const auto&.'],
  er: [['warning: comparison of integer expressions of different signedness', 'Comparing int with an unsigned size, for example i < v.size(). Use size_t or a range-for.']],
  bp: ['Prefer range-based for when you do not need the index.', 'Use const auto& for large elements.', 'Prefer ++i for iterators.'],
  rel: ['Conditional statements', 'Vectors', 'Arrays and strings'], doc: 'https://en.cppreference.com/w/cpp/language/for' }),

mk('cpp', { t: 'Functions', lv: 'Beginner', m: 9,
  d: 'A function is a named block of code with parameters and a return type. C++ adds overloading and default arguments.',
  y: 'Functions give names to steps, remove repetition and make code testable.',
  w: 'All non-trivial programs.', p: ['Variables and data types'],
  s: r`return_type name(type param = default, ...) {
    return value;
}`,
  b: [['return_type', 'Type of the result, or void.'], ['default argument', 'Value used when the caller omits the argument.'], ['overloading', 'Several functions may share a name if parameter types differ.'], ['pass by reference', 'type& avoids copying and lets the function modify the argument.']],
  st: ['Arguments are evaluated and bound to parameters.', 'The body runs.', 'return provides the result to the caller.', 'The compiler picks the overload that best matches argument types.'],
  e1: [r`#include <iostream>

int square(int x) { return x * x; }
double square(double x) { return x * x; }

int main() {
    std::cout << square(4) << ' ' << square(1.5) << '\n';
    return 0;
}`, '16 2.25'],
  ln: [['int square(int x)', 'Overload for ints.'], ['double square(double x)', 'Overload for doubles. Same name, different parameter type.'], ['square(4)', 'Chooses the int version.'], ['square(1.5)', 'Chooses the double version.']],
  e2: ['Use a default argument and pass by reference to update a value.', r`#include <iostream>

void add_tax(double& price, double rate = 0.18) {
    price += price * rate;
}

int main() {
    double a = 100.0;
    add_tax(a);
    std::cout << a << '\n';
    double b = 200.0;
    add_tax(b, 0.05);
    std::cout << b << '\n';
    return 0;
}`, '118\n210'],
  mk: ['Passing by value and expecting the caller\'s variable to change.', 'Ambiguous overloads (for example f(long) and f(double) called with an int-like value).', 'Returning a reference to a local variable.'],
  er: [['error: call of overloaded ... is ambiguous', 'More than one overload fits equally well. Add a cast or a more specific overload.'], ['error: default argument given for parameter ... after previous specification', 'Defaults are specified once, usually in the declaration.']],
  bp: ['Pass large objects by const reference.', 'Keep functions short and single-purpose.', 'Mark functions that do not modify arguments with const parameters.'],
  rel: ['Function overloading', 'Default arguments', 'Pointers and references'], doc: 'https://en.cppreference.com/w/cpp/language/functions' }),

mk('cpp', { t: 'Classes and objects', lv: 'Intermediate', m: 12,
  d: 'A class is a blueprint that bundles data (members) and behavior (member functions). An object is an instance of a class.',
  y: 'Classes model real things, hide implementation details and keep related data and functions together.',
  w: 'Game entities, UI widgets, bank accounts, parsers: any program that models concepts.', p: ['Functions', 'Variables and data types'],
  s: r`class Name {
public:
    Name(args);           // constructor
    void method() const;  // member function
private:
    type member;
};`,
  b: [['public / private', 'Access control: who may use a member.'], ['constructor', 'Runs when an object is created and sets up its state.'], ['member function', 'Function that works on the object\'s data through this.'], ['const after ()', 'Promises the function does not modify the object.']],
  st: ['The class definition describes the layout.', 'Creating an object allocates the members and runs the constructor.', 'Calling a member function passes the object as hidden this.', 'The destructor runs automatically when the object goes out of scope.'],
  e1: [r`#include <iostream>
#include <string>

class Dog {
public:
    Dog(std::string name) : name_(name) {}
    void speak() const { std::cout << name_ << " says Woof\n"; }
private:
    std::string name_;
};

int main() {
    Dog d("Bruno");
    d.speak();
    return 0;
}`, 'Bruno says Woof'],
  ln: [['class Dog {', 'Starts the class.'], ['Dog(std::string name) : name_(name) {}', 'Constructor; the part after the colon initializes name_.'], ['void speak() const', 'Member function that does not modify the object.'], ['private: std::string name_;', 'Data hidden from outside code (encapsulation).'], ['Dog d("Bruno");', 'Creates an object by calling the constructor.']],
  e2: ['Model a bank account that refuses to go below zero, protecting its balance with private data.', r`#include <iostream>

class Account {
public:
    explicit Account(double opening) : balance_(opening) {}
    bool withdraw(double amount) {
        if (amount > balance_) return false;
        balance_ -= amount;
        return true;
    }
    double balance() const { return balance_; }
private:
    double balance_;
};

int main() {
    Account acc(100.0);
    std::cout << acc.withdraw(30) << ' ' << acc.balance() << '\n';
    std::cout << acc.withdraw(100) << ' ' << acc.balance() << '\n';
    return 0;
}`, '1 70\n0 70'],
  vis: 'Account acc\n┌───────────────┐\n│ balance_: 70  │  (private)\n│ withdraw()    │  (public)\n│ balance()     │  (public)\n└───────────────┘',
  mk: ['Forgetting the semicolon after the closing brace of a class.', 'Making data members public and losing control of invariants.', 'Forgetting const on getters, which breaks use with const objects.'],
  er: [['error: \'x\' is private within this context', 'Code outside the class accessed a private member. Use a public member function.'], ['error: no matching function for call to \'Dog::Dog()\'', 'No default constructor exists. Provide arguments or add one.']],
  bp: ['Keep data private and expose behavior.', 'Initialize members in the constructor initializer list.', 'Mark single-argument constructors explicit.'],
  rel: ['Constructors and destructors', 'Encapsulation', 'Inheritance'], doc: 'https://en.cppreference.com/w/cpp/language/classes' }),
];
