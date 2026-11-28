import { mk } from './types';
const r = String.raw;
const P = 'https://docs.python.org/3/tutorial';

export default [
mk('python', { t: 'First Python program', lv: 'Beginner', m: 5,
  d: 'A Python program is a text file of statements that the interpreter runs from top to bottom. There is no required main function.',
  y: 'Python lets you start with one line, which makes it ideal for learning ideas without boilerplate.',
  w: 'Scripts, automation, data analysis, web back ends.', p: [],
  s: r`print("text")
print(value1, value2, sep=" ", end="\n")`,
  b: [['print()', 'Built-in function that writes to standard output.'], ['sep', 'Separator between arguments (default a space).'], ['end', 'Text added at the end (default a newline).'], ['# comment', 'Everything after # on a line is ignored.']],
  st: ['python3 reads the file.', 'Each statement runs in order.', 'print converts values to text and writes them.'],
  e1: [r`print("Hello, World!")`, 'Hello, World!'],
  ln: [['print("Hello, World!")', 'Calls print with one string argument. A newline is added automatically.']],
  e2: ['Print an invoice summary with an f-string for formatting.', r`name = "Asha"
items = 3
price = 49.5
print("Customer:", name)
print(f"Total: {items * price:.2f}")`, 'Customer: Asha\nTotal: 148.50'],
  vis: 'script.py --python interpreter--> output (no separate compile step for you)',
  mk: ['Using Python 2 syntax (print "x") in Python 3.', 'Mixing tabs and spaces in indentation.', 'Forgetting quotes around text.'],
  er: [['SyntaxError: invalid syntax', 'Check for a missing quote, bracket or colon on that line or the one above.'], ['IndentationError: unexpected indent', 'A line is indented without a block opener. Use four spaces consistently.']],
  bp: ['Use four spaces per indent level.', 'Follow PEP 8 naming: snake_case for variables and functions.', 'Prefer f-strings for formatting.'],
  rel: ['Variables and data types', 'Input and output', 'Python installation'], doc: `${P}/introduction.html` }),

mk('python', { t: 'Variables and data types', lv: 'Beginner', m: 8,
  d: 'A Python variable is a name bound to an object. Types belong to objects, not names, so a name can later refer to a different type.',
  y: 'Understanding names and types explains most beginner surprises.',
  w: 'Everywhere.', p: ['First Python program'],
  s: r`name = value
type(value)
int(x)  float(x)  str(x)  bool(x)`,
  b: [['int, float, str, bool', 'Core built-in types.'], ['None', 'The value that means "nothing".'], ['type()', 'Returns the type of an object.'], ['int()/str()...', 'Convert a value to another type.']],
  st: ['The right-hand side is evaluated to an object.', 'The name is bound to that object.', 'Rebinding changes what the name refers to; the old object may be freed.'],
  e1: [r`age = 20
height = 1.72
student = True
city = "Jaipur"
nothing = None
print(age, height, student, city, nothing)
print(type(age).__name__, type(height).__name__, type(student).__name__, type(city).__name__)`, '20 1.72 True Jaipur None\nint float bool str'],
  ln: [['age = 20', 'Binds the name age to the int object 20.'], ['nothing = None', 'None is Python\'s null-like value.'], ['type(age).__name__', 'The type name as text.']],
  e2: ['Convert text input to numbers before doing arithmetic.', r`price_text = "49.5"
qty_text = "3"
total = float(price_text) * int(qty_text)
print(total)
print(price_text + qty_text)`, '148.5\n49.53'],
  mk: ['Adding text and numbers without converting: "3" + 4 raises TypeError.', 'Assuming 7 / 2 is 3: Python 3 gives 3.5 (use // for floor division).', 'Using a name before assigning it.'],
  er: [['TypeError: can only concatenate str (not "int") to str', 'Convert with str() or use an f-string.'], ['NameError: name \'x\' is not defined', 'The name was misspelled or not assigned before use.']],
  bp: ['Use snake_case names.', 'Use constants in UPPER_CASE by convention.', 'Add type hints in larger code.'],
  rel: ['Type conversion', 'Operators', 'Strings'], doc: `${P}/introduction.html` }),

mk('python', { t: 'Loops', lv: 'Beginner', m: 8,
  d: 'Loops repeat code. A for loop walks over any iterable; a while loop repeats while a condition is true.',
  y: 'They process lists, ranges and files without repeating code.',
  w: 'Iterating data, repeating until input is valid, generating sequences.', p: ['Variables and data types'],
  s: r`for item in iterable:
    ...
while condition:
    ...`,
  b: [['range(a, b)', 'Integers from a up to but not including b.'], ['for x in iterable', 'Takes elements one at a time.'], ['break / continue', 'Exit the loop or skip to the next pass.'], ['else on loops', 'Runs when the loop ends without break.']],
  st: ['The iterable produces its next item.', 'The name is bound to it and the indented block runs.', 'When items run out the loop ends.'],
  e1: [r`total = 0
for n in [4, 8, 15]:
    total += n
print("Sum:", total)`, 'Sum: 27'],
  ln: [['for n in [4, 8, 15]:', 'n takes 4, then 8, then 15.'], ['total += n', 'Adds to the running total (indented, so it is inside the loop).'], ['print("Sum:", total)', 'Runs once after the loop (not indented).']],
  e2: ['Add up the digits of a number with a while loop.', r`n = 4821
total = 0
while n > 0:
    total += n % 10
    n //= 10
print("Digit sum:", total)`, 'Digit sum: 15'],
  mk: ['Wrong indentation puts statements inside or outside the loop.', 'Forgetting that range(5) stops at 4.', 'Modifying a list while looping over it.'],
  er: [['IndentationError: expected an indented block', 'The line after for/while must be indented.'], ['(program never stops)', 'A while condition never becomes false. Update the variable inside the loop.']],
  bp: ['Loop over items directly instead of indexes.', 'Use enumerate() when you need the index.', 'Prefer comprehensions for simple transformations.'],
  rel: ['Conditional statements', 'Lists', 'List comprehensions'], doc: `${P}/controlflow.html` }),

mk('python', { t: 'Functions', lv: 'Beginner', m: 8,
  d: 'A function is a reusable block defined with def. It can take parameters (with defaults) and return a value.',
  y: 'Functions name ideas, remove repetition and are easy to test.',
  w: 'All real Python code.', p: ['Variables and data types'],
  s: r`def name(param, other=default):
    """docstring"""
    return value`,
  b: [['def', 'Starts a function definition.'], ['default value', 'Used when the caller omits that argument.'], ['return', 'Gives back a value. Without it the result is None.'], ['keyword arguments', 'Call by name: f(rate=0.2).']],
  st: ['def creates a function object and binds the name.', 'A call evaluates arguments and binds parameters.', 'The body runs until return or the end.'],
  e1: [r`def add(a, b):
    return a + b

print(add(2, 3))`, '5'],
  ln: [['def add(a, b):', 'Defines a function with two parameters.'], ['return a + b', 'Returns the sum.'], ['print(add(2, 3))', 'Calls it and prints the result.']],
  e2: ['A function with a default argument and keyword call.', r`def price_with_tax(price, rate=0.18):
    return round(price * (1 + rate), 2)

print(price_with_tax(100))
print(price_with_tax(200, rate=0.05))`, '118.0\n210.0'],
  mk: ['Using a mutable default such as def f(items=[]): the same list is reused across calls.', 'Forgetting return and getting None.', 'Calling a function without parentheses.'],
  er: [['TypeError: add() missing 1 required positional argument: \'b\'', 'The call supplied too few arguments.'], ['TypeError: add() takes 2 positional arguments but 3 were given', 'Too many arguments for the definition.']],
  bp: ['Keep functions small.', 'Write docstrings.', 'Use None as default and create mutable objects inside.'],
  rel: ['Lambda functions', 'Recursion', 'Modules and packages'], doc: `${P}/controlflow.html#defining-functions` }),

mk('python', { t: 'Lists', lv: 'Beginner', m: 10,
  d: 'A list is an ordered, changeable sequence of items. Items can be of any type.',
  y: 'Lists are the everyday container for collections of values.',
  w: 'Storing results, queues of work, rows of data.', p: ['Variables and data types', 'Loops'],
  s: r`items = [a, b, c]
items[0]  items[-1]  items[1:3]
items.append(x)  items.remove(x)  len(items)`,
  b: [['index', 'Starts at 0; negative indexes count from the end.'], ['slice items[a:b]', 'New list from a up to but not including b.'], ['append / extend', 'Add one item / many items.'], ['sorted() / .sort()', 'New sorted list / sort in place.']],
  st: ['A list stores references to objects in order.', 'Indexing reads by position.', 'Methods like append change the list in place.', 'Slicing makes a new list.'],
  e1: [r`nums = [5, 2, 9]
nums.append(1)
print(nums)
print(nums[0], nums[-1])
print(sorted(nums))
print(len(nums))`, '[5, 2, 9, 1]\n5 1\n[1, 2, 5, 9]\n4'],
  ln: [['nums.append(1)', 'Adds 1 to the end.'], ['nums[0], nums[-1]', 'First and last element.'], ['sorted(nums)', 'A new sorted list; nums itself is unchanged.']],
  e2: ['Keep only passing scores and compute their average.', r`scores = [72, 45, 88, 31, 95]
passed = [s for s in scores if s >= 50]
print(passed)
print(sum(passed) / len(passed))`, '[72, 88, 95]\n85.0'],
  vis: 'index:   0   1   2   3\nvalue: [ 5 | 2 | 9 | 1 ]\nnegative: -4  -3  -2  -1',
  mk: ['IndexError from using an index equal to len(list).', 'Copying with b = a gives two names for one list; use a.copy().', 'Removing items while looping over the same list.'],
  er: [['IndexError: list index out of range', 'The index is outside 0..len-1.'], ['ValueError: list.remove(x): x not in list', 'The value is not in the list; test with "in" first.']],
  bp: ['Use comprehensions for simple filters and maps.', 'Prefer tuples for fixed collections.', 'Use collections.deque for queues.'],
  rel: ['Tuples', 'Dictionaries', 'List comprehensions'], doc: `${P}/datastructures.html` }),
];
