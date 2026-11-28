import { mk } from './types';
const r = String.raw;
const T = 'https://docs.oracle.com/javase/tutorial/java';

export default [
mk('java', { t: 'First Java program', lv: 'Beginner', m: 6,
  d: 'A Java program is a class with a main method. The compiler turns source into bytecode, and the Java Virtual Machine (JVM) runs that bytecode.',
  y: 'It introduces the toolchain and the idea that all Java code lives inside classes.',
  w: 'Every Java application, from command-line tools to servers, starts in a main method.', p: [],
  s: r`public class Main {
    public static void main(String[] args) {
        System.out.println("text");
    }
}`,
  b: [['public class Main', 'A class. In a file Main.java the public class must be named Main.'], ['public static void main(String[] args)', 'The entry point the JVM looks for. args holds command-line arguments.'], ['System.out.println', 'Prints a line to standard output.']],
  st: ['javac compiles Main.java to Main.class (bytecode).', 'The JVM loads the class.', 'The JVM calls main.', 'println writes the text to the console.'],
  e1: [r`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`, 'Hello, World!'],
  ln: [['public class Main {', 'Declares the class named Main.'], ['public static void main(String[] args)', 'Program entry point.'], ['System.out.println("Hello, World!");', 'Prints the text followed by a newline.']],
  e2: ['Build a message from several values using string concatenation and printf formatting.', r`public class Main {
    public static void main(String[] args) {
        String name = "Asha";
        int items = 3;
        double price = 49.5;
        System.out.println("Customer: " + name);
        System.out.printf("Total: %.2f%n", items * price);
    }
}`, 'Customer: Asha\nTotal: 148.50'],
  vis: 'Main.java --javac--> Main.class (bytecode) --JVM--> output',
  mk: ['The file name does not match the public class name.', 'Writing string instead of String.', 'Forgetting that statements end with a semicolon.'],
  er: [['error: class Main is public, should be declared in a file named Main.java', 'The public class name and the file name must match.'], ['Error: Main method not found in class Main', 'The signature must be exactly public static void main(String[] args).']],
  bp: ['Name classes in UpperCamelCase.', 'Keep one public class per file.', 'Use an IDE or build tool once projects grow.'],
  rel: ['JDK, JRE and JVM', 'Variables and data types', 'Classes and objects'], doc: 'https://docs.oracle.com/javase/tutorial/getStarted/application/index.html' }),

mk('java', { t: 'Variables and data types', lv: 'Beginner', m: 8,
  d: 'Java is statically typed. A variable has a declared type; primitives (int, double, boolean, char) hold values and String is an object type.',
  y: 'Types let the compiler reject invalid operations before the program runs.',
  w: 'Every program that holds data.', p: ['First Java program'],
  s: r`type name = value;
final type NAME = value;
var name = value;   // local type inference (Java 10+)`,
  b: [['int / long / double / boolean / char', 'Primitive types.'], ['String', 'Immutable text object.'], ['final', 'The variable cannot be reassigned.'], ['var', 'The compiler infers the local variable type.']],
  st: ['The declared type decides the memory and legal operations.', 'Assignment stores a value (or a reference for objects).', 'Narrowing conversions need an explicit cast.'],
  e1: [r`public class Main {
    public static void main(String[] args) {
        int age = 20;
        double height = 1.72;
        boolean student = true;
        String city = "Jaipur";
        final double PI = 3.14159;
        var total = age + 5;
        System.out.println(age + " " + height + " " + student + " " + city + " " + PI + " " + total);
    }
}`, '20 1.72 true Jaipur 3.14159 25'],
  ln: [['int age = 20;', 'Primitive integer.'], ['String city = "Jaipur";', 'A String object.'], ['final double PI', 'Cannot be reassigned.'], ['var total = age + 5;', 'Inferred as int.']],
  e2: ['Compute an average and show why a cast is needed.', r`public class Main {
    public static void main(String[] args) {
        int total = 17;
        int count = 4;
        System.out.println(total / count);
        System.out.println((double) total / count);
    }
}`, '4\n4.25'],
  mk: ['Integer division: 17 / 4 is 4.', 'Comparing strings with == instead of equals().', 'Using a local variable before assigning it.'],
  er: [['error: incompatible types: possible lossy conversion from double to int', 'Assigning a double to an int needs a cast such as (int) x.'], ['error: variable x might not have been initialized', 'A local variable is read before it is assigned.']],
  bp: ['Use final for values that do not change.', 'Compare strings with equals().', 'Use meaningful names in lowerCamelCase.'],
  rel: ['Operators', 'Type casting', 'Strings'], doc: `${T}/nutsandbolts/datatypes.html` }),

mk('java', { t: 'Loops', lv: 'Beginner', m: 8,
  d: 'Loops repeat statements. Java has for, enhanced for (for-each), while and do-while.',
  y: 'Loops process collections and repeat tasks without copying code.',
  w: 'Iterating arrays and collections, retrying work, generating sequences.', p: ['Variables and data types'],
  s: r`for (int i = 0; i < n; i++) { }
for (Type x : collection) { }
while (condition) { }`,
  b: [['for (init; cond; update)', 'Counting loop.'], ['for (Type x : c)', 'Visits each element of an array or Iterable.'], ['break / continue', 'Exit the loop or skip to the next pass.']],
  st: ['Init runs once.', 'The condition is tested before each pass.', 'The body runs, then the update.', 'For-each fetches the next element until none remain.'],
  e1: [r`public class Main {
    public static void main(String[] args) {
        int[] nums = {4, 8, 15};
        int sum = 0;
        for (int n : nums) {
            sum += n;
        }
        System.out.println("Sum: " + sum);
    }
}`, 'Sum: 27'],
  ln: [['int[] nums = {4, 8, 15};', 'An array of three ints.'], ['for (int n : nums)', 'n takes each element.'], ['sum += n;', 'Accumulates the total.']],
  e2: ['Print the first five multiples of 7 with a classic for loop.', r`public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 5; i++) {
            sb.append(7 * i).append(' ');
        }
        System.out.println(sb.toString().trim());
    }
}`, '7 14 21 28 35'],
  mk: ['Off-by-one errors (<= instead of <).', 'Modifying a collection while iterating over it (ConcurrentModificationException).', 'Building long strings with + inside loops instead of StringBuilder.'],
  er: [['java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3', 'The loop used an index beyond the last element. Use i < array.length.']],
  bp: ['Prefer for-each when you do not need the index.', 'Use StringBuilder to build strings in loops.', 'Keep loop bodies small.'],
  rel: ['Conditional statements', 'Arrays', 'Methods'], doc: `${T}/nutsandbolts/for.html` }),

mk('java', { t: 'Methods', lv: 'Beginner', m: 8,
  d: 'A method is a named block of code inside a class. It can take parameters and return a value.',
  y: 'Methods remove repetition and give names to operations.',
  w: 'All Java code lives in methods.', p: ['Variables and data types'],
  s: r`modifier returnType name(Type param, ...) {
    return value;
}`,
  b: [['static', 'Belongs to the class, so it can be called without an object.'], ['returnType', 'Type returned, or void.'], ['overloading', 'Methods with the same name but different parameter lists.']],
  st: ['The caller evaluates arguments.', 'Primitive values and object references are copied into the parameters.', 'The body runs and return gives back a value.'],
  e1: [r`public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(add(2, 3));
    }
}`, '5'],
  ln: [['static int add(int a, int b)', 'A static method that returns an int.'], ['return a + b;', 'Sends the sum back.'], ['add(2, 3)', 'Calls the method.']],
  e2: ['Check primality with a helper method and list primes up to 20.', r`public class Main {
    static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int d = 2; d * d <= n; d++) {
            if (n % d == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int n = 1; n <= 20; n++) {
            if (isPrime(n)) sb.append(n).append(' ');
        }
        System.out.println(sb.toString().trim());
    }
}`, '2 3 5 7 11 13 17 19'],
  mk: ['Calling a non-static method from main without an object.', 'Forgetting to return a value on every path.', 'Expecting a method to reassign the caller\'s primitive: Java passes by value.'],
  er: [['error: non-static method foo() cannot be referenced from a static context', 'Create an object, or make the method static.'], ['error: missing return statement', 'Some path through the method does not return a value.']],
  bp: ['Keep methods short and focused.', 'Name methods with verbs: calculateTotal, isPrime.', 'Prefer immutable parameters.'],
  rel: ['Classes and objects', 'Recursion', 'Arrays'], doc: `${T}/javaOO/methods.html` }),

mk('java', { t: 'Classes and objects', lv: 'Intermediate', m: 12,
  d: 'A class defines fields (data) and methods (behavior). An object is an instance created with new.',
  y: 'Classes model concepts and keep data with the code that operates on it.',
  w: 'Nearly all Java programs.', p: ['Methods', 'Variables and data types'],
  s: r`class Name {
    private Type field;
    Name(Type field) { this.field = field; }
    Type getField() { return field; }
}
Name obj = new Name(value);`,
  b: [['private field', 'Hidden from other classes (encapsulation).'], ['constructor', 'Same name as the class; initializes a new object.'], ['this', 'Refers to the current object.'], ['new', 'Allocates the object on the heap and returns a reference.']],
  st: ['new allocates memory for the object on the heap.', 'The constructor initializes the fields.', 'The variable stores a reference to the object.', 'Method calls use that reference.'],
  e1: [r`public class Main {
    static class Dog {
        private final String name;
        Dog(String name) { this.name = name; }
        void speak() { System.out.println(name + " says Woof"); }
    }

    public static void main(String[] args) {
        Dog d = new Dog("Bruno");
        d.speak();
    }
}`, 'Bruno says Woof'],
  ln: [['static class Dog', 'A nested class declared inside Main to keep the example in one file.'], ['Dog(String name) { this.name = name; }', 'Constructor assigning the field.'], ['new Dog("Bruno")', 'Creates the object.'], ['d.speak();', 'Calls a method on the object.']],
  e2: ['A bank account that rejects withdrawals larger than the balance.', r`public class Main {
    static class Account {
        private double balance;
        Account(double opening) { this.balance = opening; }
        boolean withdraw(double amount) {
            if (amount > balance) return false;
            balance -= amount;
            return true;
        }
        double getBalance() { return balance; }
    }

    public static void main(String[] args) {
        Account acc = new Account(100.0);
        System.out.println(acc.withdraw(30) + " " + acc.getBalance());
        System.out.println(acc.withdraw(100) + " " + acc.getBalance());
    }
}`, 'true 70.0\nfalse 70.0'],
  vis: 'stack: acc ──reference──▶ heap: Account { balance = 70.0 }',
  mk: ['Forgetting new and using an uninitialized (null) reference.', 'Making fields public and losing control of invariants.', 'Comparing objects with == (compares references) instead of equals().'],
  er: [['java.lang.NullPointerException', 'A method was called on a null reference. Make sure the object is created before use.'], ['error: constructor Dog in class Dog cannot be applied to given types', 'The arguments do not match any constructor.']],
  bp: ['Keep fields private and expose behavior.', 'Make fields final when they never change.', 'Override equals and hashCode together.'],
  rel: ['Constructors', 'Encapsulation', 'Inheritance'], doc: `${T}/javaOO/classes.html` }),
];
