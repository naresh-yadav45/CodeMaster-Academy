import type { Lang } from './types';
const r = String.raw;
export interface Impl { lang: Lang; code: string }
export interface DsaTopic {
  slug: string; title: string; group: string; level: 'Beginner' | 'Intermediate' | 'Advanced';
  concept: string; intuition: string; pseudo: string; time: string; space: string; complexityNote: string;
  mistakes: string[]; viz?: string; impl?: Impl[]; out?: string; doc?: string;
}

export const dsaOutline: [string, string[]][] = [
  ['Foundations', ['Complexity analysis', 'Big O notation', 'Time complexity', 'Space complexity']],
  ['Linear structures', ['Arrays', 'Strings', 'Linked Lists', 'Stacks', 'Queues', 'Hashing']],
  ['Non-linear structures', ['Trees', 'Binary Trees', 'Binary Search Trees', 'Heaps', 'Graphs', 'Tries']],
  ['Searching and sorting', ['Sorting', 'Searching']],
  ['Techniques', ['Recursion', 'Backtracking', 'Greedy algorithms', 'Dynamic Programming', 'Graph algorithms', 'Two pointers', 'Sliding window', 'Prefix sums', 'Binary search patterns']],
];

export const dsaTopics: DsaTopic[] = [
{ slug: 'big-o-notation', title: 'Big O notation', group: 'Foundations', level: 'Beginner',
  concept: 'Big O notation describes how the running time or memory use of an algorithm grows as the input size n grows. It keeps only the fastest-growing term and ignores constants, so 3n + 10 is O(n).',
  intuition: 'Ask: if the input becomes ten times bigger, how much more work happens? O(1) stays the same, O(log n) barely grows, O(n) grows ten times, O(n²) a hundred times. Big O describes the upper bound of growth, usually for the worst case.',
  pseudo: 'count the basic operations as a function of n\nkeep the fastest-growing term\ndrop constant factors\nexample: two nested loops over n items -> n * n -> O(n^2)',
  time: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)', space: 'Measured the same way, for extra memory beyond the input.',
  complexityNote: 'Big O is about growth rate, not exact speed. A small O(n²) algorithm can beat a large O(n log n) one for tiny inputs.',
  mistakes: ['Counting seconds instead of growth.', 'Forgetting that nested loops multiply.', 'Ignoring that hidden costs (string copying, sorting inside a loop) change the complexity.'], viz: 'sorting' },

{ slug: 'linear-search', title: 'Searching', group: 'Searching and sorting', level: 'Beginner',
  concept: 'Linear search checks each element in order until it finds the target or reaches the end. It works on any list, sorted or not.',
  intuition: 'Like looking for a name by reading a list from the top. Simple and always correct, but slow for long lists.',
  pseudo: 'for i from 0 to n-1:\n    if a[i] == target: return i\nreturn -1',
  time: 'Best O(1), average O(n), worst O(n)', space: 'O(1)', complexityNote: 'Use it for small or unsorted data. For sorted data, binary search is much faster.',
  mistakes: ['Returning inside the loop at the wrong place.', 'Using the array length incorrectly in C (sizeof on a pointer).', 'Forgetting the "not found" result.'], viz: 'linear',
  out: 'Found 9 at index 2\n5 not found',
  impl: [
    { lang: 'c', code: r`#include <stdio.h>

int linear_search(const int a[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (a[i] == target) return i;
    }
    return -1;
}

int main(void) {
    int a[] = {7, 3, 9, 4, 1};
    int n = (int)(sizeof(a) / sizeof(a[0]));
    int targets[] = {9, 5};
    for (int t = 0; t < 2; t++) {
        int idx = linear_search(a, n, targets[t]);
        if (idx >= 0) printf("Found %d at index %d\n", targets[t], idx);
        else printf("%d not found\n", targets[t]);
    }
    return 0;
}` },
    { lang: 'cpp', code: r`#include <iostream>
#include <vector>

int linearSearch(const std::vector<int>& a, int target) {
    for (std::size_t i = 0; i < a.size(); ++i) {
        if (a[i] == target) return static_cast<int>(i);
    }
    return -1;
}

int main() {
    std::vector<int> a{7, 3, 9, 4, 1};
    for (int target : {9, 5}) {
        int idx = linearSearch(a, target);
        if (idx >= 0) std::cout << "Found " << target << " at index " << idx << '\n';
        else std::cout << target << " not found\n";
    }
    return 0;
}` },
    { lang: 'java', code: r`public class Main {
    static int linearSearch(int[] a, int target) {
        for (int i = 0; i < a.length; i++) {
            if (a[i] == target) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] a = {7, 3, 9, 4, 1};
        for (int target : new int[]{9, 5}) {
            int idx = linearSearch(a, target);
            if (idx >= 0) System.out.println("Found " + target + " at index " + idx);
            else System.out.println(target + " not found");
        }
    }
}` },
    { lang: 'python', code: r`def linear_search(a, target):
    for i, value in enumerate(a):
        if value == target:
            return i
    return -1

a = [7, 3, 9, 4, 1]
for target in (9, 5):
    idx = linear_search(a, target)
    if idx >= 0:
        print(f"Found {target} at index {idx}")
    else:
        print(f"{target} not found")` },
    { lang: 'javascript', code: r`function linearSearch(a, target) {
  for (let i = 0; i < a.length; i++) {
    if (a[i] === target) return i;
  }
  return -1;
}

const a = [7, 3, 9, 4, 1];
for (const target of [9, 5]) {
  const idx = linearSearch(a, target);
  if (idx >= 0) console.log("Found " + target + " at index " + idx);
  else console.log(target + " not found");
}` },
    { lang: 'typescript', code: r`function linearSearch(a: number[], target: number): number {
  for (let i = 0; i < a.length; i++) {
    if (a[i] === target) return i;
  }
  return -1;
}

const a: number[] = [7, 3, 9, 4, 1];
for (const target of [9, 5]) {
  const idx = linearSearch(a, target);
  if (idx >= 0) console.log("Found " + target + " at index " + idx);
  else console.log(target + " not found");
}` },
  ] },

{ slug: 'binary-search', title: 'Binary search patterns', group: 'Techniques', level: 'Beginner',
  concept: 'Binary search finds a target in a sorted array by repeatedly halving the search range.',
  intuition: 'Open a dictionary in the middle. If your word comes earlier, ignore the right half; otherwise ignore the left half. Each step throws away half of what remains.',
  pseudo: 'lo = 0, hi = n - 1\nwhile lo <= hi:\n    mid = lo + (hi - lo) / 2\n    if a[mid] == target: return mid\n    if a[mid] < target: lo = mid + 1\n    else: hi = mid - 1\nreturn -1',
  time: 'Best O(1), average O(log n), worst O(log n)', space: 'O(1) iterative', complexityNote: 'The array must be sorted. A million elements need at most about 20 comparisons.',
  mistakes: ['Using it on unsorted data.', 'Computing mid as (lo + hi) / 2, which can overflow in fixed-width integers; use lo + (hi - lo) / 2.', 'Off-by-one errors in lo/hi updates and loop condition (lo <= hi).'], viz: 'binary',
  out: 'Found 7 at index 3\n4 not found',
  impl: [
    { lang: 'c', code: r`#include <stdio.h>

int binary_search(const int a[], int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

int main(void) {
    int a[] = {1, 3, 5, 7, 9, 11};
    int n = (int)(sizeof(a) / sizeof(a[0]));
    int targets[] = {7, 4};
    for (int t = 0; t < 2; t++) {
        int idx = binary_search(a, n, targets[t]);
        if (idx >= 0) printf("Found %d at index %d\n", targets[t], idx);
        else printf("%d not found\n", targets[t]);
    }
    return 0;
}` },
    { lang: 'cpp', code: r`#include <iostream>
#include <vector>

int binarySearch(const std::vector<int>& a, int target) {
    int lo = 0, hi = static_cast<int>(a.size()) - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

int main() {
    std::vector<int> a{1, 3, 5, 7, 9, 11};
    for (int target : {7, 4}) {
        int idx = binarySearch(a, target);
        if (idx >= 0) std::cout << "Found " << target << " at index " << idx << '\n';
        else std::cout << target << " not found\n";
    }
    return 0;
}` },
    { lang: 'java', code: r`public class Main {
    static int binarySearch(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] a = {1, 3, 5, 7, 9, 11};
        for (int target : new int[]{7, 4}) {
            int idx = binarySearch(a, target);
            if (idx >= 0) System.out.println("Found " + target + " at index " + idx);
            else System.out.println(target + " not found");
        }
    }
}` },
    { lang: 'python', code: r`def binary_search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

a = [1, 3, 5, 7, 9, 11]
for target in (7, 4):
    idx = binary_search(a, target)
    print(f"Found {target} at index {idx}" if idx >= 0 else f"{target} not found")` },
    { lang: 'javascript', code: r`function binarySearch(a, target) {
  let lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] === target) return mid;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

const a = [1, 3, 5, 7, 9, 11];
for (const target of [7, 4]) {
  const idx = binarySearch(a, target);
  console.log(idx >= 0 ? "Found " + target + " at index " + idx : target + " not found");
}` },
    { lang: 'typescript', code: r`function binarySearch(a: number[], target: number): number {
  let lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] === target) return mid;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

const a: number[] = [1, 3, 5, 7, 9, 11];
for (const target of [7, 4]) {
  const idx = binarySearch(a, target);
  console.log(idx >= 0 ? "Found " + target + " at index " + idx : target + " not found");
}` },
  ] },

{ slug: 'bubble-sort', title: 'Sorting', group: 'Searching and sorting', level: 'Beginner',
  concept: 'Bubble sort repeatedly compares neighbouring elements and swaps them if they are in the wrong order. After each pass the largest remaining element "bubbles" to its final place.',
  intuition: 'Imagine bubbles rising in water: the biggest value moves to the end on pass one, the second biggest on pass two, and so on. It is easy to understand but too slow for large inputs.',
  pseudo: 'repeat n-1 times:\n    swapped = false\n    for i from 0 to n-2:\n        if a[i] > a[i+1]: swap them, swapped = true\n    if not swapped: stop early',
  time: 'Best O(n) with early exit, average O(n²), worst O(n²)', space: 'O(1), in place, stable', complexityNote: 'Great for teaching. For real work use the language library sort (typically O(n log n)). Merge sort, quick sort and heap sort are the classic faster alternatives.',
  mistakes: ['Looping to n instead of n - i - 1 and reading past the end.', 'Forgetting the early-exit flag.', 'Swapping without a temporary variable in languages that need one.'], viz: 'bubble',
  out: '1 2 4 5 8',
  impl: [
    { lang: 'c', code: r`#include <stdio.h>

void bubble_sort(int a[], int n) {
    for (int pass = 0; pass < n - 1; pass++) {
        int swapped = 0;
        for (int i = 0; i < n - pass - 1; i++) {
            if (a[i] > a[i + 1]) {
                int tmp = a[i];
                a[i] = a[i + 1];
                a[i + 1] = tmp;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}

int main(void) {
    int a[] = {5, 1, 4, 2, 8};
    int n = (int)(sizeof(a) / sizeof(a[0]));
    bubble_sort(a, n);
    for (int i = 0; i < n; i++) printf("%d%c", a[i], i + 1 < n ? ' ' : '\n');
    return 0;
}` },
    { lang: 'cpp', code: r`#include <iostream>
#include <utility>
#include <vector>

void bubbleSort(std::vector<int>& a) {
    for (std::size_t pass = 0; pass + 1 < a.size(); ++pass) {
        bool swapped = false;
        for (std::size_t i = 0; i + 1 < a.size() - pass; ++i) {
            if (a[i] > a[i + 1]) {
                std::swap(a[i], a[i + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

int main() {
    std::vector<int> a{5, 1, 4, 2, 8};
    bubbleSort(a);
    for (std::size_t i = 0; i < a.size(); ++i) std::cout << a[i] << (i + 1 < a.size() ? ' ' : '\n');
    return 0;
}` },
    { lang: 'java', code: r`import java.util.Arrays;

public class Main {
    static void bubbleSort(int[] a) {
        for (int pass = 0; pass < a.length - 1; pass++) {
            boolean swapped = false;
            for (int i = 0; i < a.length - pass - 1; i++) {
                if (a[i] > a[i + 1]) {
                    int tmp = a[i];
                    a[i] = a[i + 1];
                    a[i + 1] = tmp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
    }

    public static void main(String[] args) {
        int[] a = {5, 1, 4, 2, 8};
        bubbleSort(a);
        System.out.println(Arrays.toString(a).replaceAll("[\\[\\],]", ""));
    }
}` },
    { lang: 'python', code: r`def bubble_sort(a):
    n = len(a)
    for p in range(n - 1):
        swapped = False
        for i in range(n - p - 1):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
                swapped = True
        if not swapped:
            break

a = [5, 1, 4, 2, 8]
bubble_sort(a)
print(*a)` },
    { lang: 'javascript', code: r`function bubbleSort(a) {
  for (let pass = 0; pass < a.length - 1; pass++) {
    let swapped = false;
    for (let i = 0; i < a.length - pass - 1; i++) {
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
}

const a = [5, 1, 4, 2, 8];
bubbleSort(a);
console.log(a.join(" "));` },
    { lang: 'typescript', code: r`function bubbleSort(a: number[]): void {
  for (let pass = 0; pass < a.length - 1; pass++) {
    let swapped = false;
    for (let i = 0; i < a.length - pass - 1; i++) {
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
}

const a: number[] = [5, 1, 4, 2, 8];
bubbleSort(a);
console.log(a.join(" "));` },
  ] },

{ slug: 'stacks', title: 'Stacks', group: 'Linear structures', level: 'Beginner',
  concept: 'A stack is a collection with last-in, first-out (LIFO) order. You can only add (push) and remove (pop) at the top.',
  intuition: 'A stack of plates: you add to the top and take from the top. The function call stack and the browser back button both work this way.',
  pseudo: 'push(x): items[top] = x; top = top + 1\npop():   top = top - 1; return items[top]\npeek():  return items[top - 1]\nsize():  return top',
  time: 'push, pop, peek O(1)', space: 'O(n) for n stored items', complexityNote: 'With a fixed array, pushing past capacity overflows; popping an empty stack underflows. Check both.',
  mistakes: ['Popping from an empty stack (underflow).', 'Pushing past capacity in a fixed-size array.', 'Confusing the index of the top element with the count.'], viz: 'stack',
  out: 'popped 3\ntop is 2\nsize 2',
  impl: [
    { lang: 'c', code: r`#include <stdio.h>

#define CAP 8

typedef struct {
    int items[CAP];
    int top;
} Stack;

void push(Stack *s, int x) { if (s->top < CAP) s->items[s->top++] = x; }
int pop(Stack *s) { return s->items[--s->top]; }
int peek(const Stack *s) { return s->items[s->top - 1]; }

int main(void) {
    Stack s = {{0}, 0};
    push(&s, 1);
    push(&s, 2);
    push(&s, 3);
    printf("popped %d\n", pop(&s));
    printf("top is %d\n", peek(&s));
    printf("size %d\n", s.top);
    return 0;
}` },
    { lang: 'cpp', code: r`#include <iostream>
#include <stack>

int main() {
    std::stack<int> s;
    s.push(1);
    s.push(2);
    s.push(3);
    std::cout << "popped " << s.top() << '\n';
    s.pop();
    std::cout << "top is " << s.top() << '\n';
    std::cout << "size " << s.size() << '\n';
    return 0;
}` },
    { lang: 'java', code: r`import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<Integer> s = new ArrayDeque<>();
        s.push(1);
        s.push(2);
        s.push(3);
        System.out.println("popped " + s.pop());
        System.out.println("top is " + s.peek());
        System.out.println("size " + s.size());
    }
}` },
    { lang: 'python', code: r`s = []
s.append(1)
s.append(2)
s.append(3)
print("popped", s.pop())
print("top is", s[-1])
print("size", len(s))` },
    { lang: 'javascript', code: r`const s = [];
s.push(1);
s.push(2);
s.push(3);
console.log("popped " + s.pop());
console.log("top is " + s[s.length - 1]);
console.log("size " + s.length);` },
    { lang: 'typescript', code: r`class Stack<T> {
  private items: T[] = [];
  push(x: T): void { this.items.push(x); }
  pop(): T | undefined { return this.items.pop(); }
  peek(): T | undefined { return this.items[this.items.length - 1]; }
  size(): number { return this.items.length; }
}

const s = new Stack<number>();
s.push(1);
s.push(2);
s.push(3);
console.log("popped " + s.pop());
console.log("top is " + s.peek());
console.log("size " + s.size());` },
  ] },

{ slug: 'recursion', title: 'Recursion', group: 'Techniques', level: 'Beginner',
  concept: 'Recursion is when a function solves a problem by calling itself on a smaller version of the problem, until it reaches a base case that it can answer directly.',
  intuition: 'To compute 5! you need 4!, which needs 3!, and so on until 0! = 1. Then the answers return back up the chain. Every recursive function needs a base case and progress toward it.',
  pseudo: 'factorial(n):\n    if n == 0: return 1          // base case\n    return n * factorial(n - 1)  // smaller problem',
  time: 'O(n) calls for factorial', space: 'O(n) for the call stack', complexityNote: 'Each call uses stack space. Very deep recursion can overflow the stack; an iterative version uses O(1) space.',
  mistakes: ['Missing base case (infinite recursion and stack overflow).', 'Not moving toward the base case.', 'Recomputing the same subproblems (like naive Fibonacci): use memoization.'], viz: 'recursion',
  out: '120\n1',
  impl: [
    { lang: 'c', code: r`#include <stdio.h>

unsigned long factorial(unsigned int n) {
    if (n == 0) return 1;
    return n * factorial(n - 1);
}

int main(void) {
    printf("%lu\n", factorial(5));
    printf("%lu\n", factorial(0));
    return 0;
}` },
    { lang: 'cpp', code: r`#include <iostream>

unsigned long long factorial(unsigned int n) {
    if (n == 0) return 1;
    return n * factorial(n - 1);
}

int main() {
    std::cout << factorial(5) << '\n';
    std::cout << factorial(0) << '\n';
    return 0;
}` },
    { lang: 'java', code: r`public class Main {
    static long factorial(int n) {
        if (n == 0) return 1;
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(factorial(5));
        System.out.println(factorial(0));
    }
}` },
    { lang: 'python', code: r`def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
print(factorial(0))` },
    { lang: 'javascript', code: r`function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

console.log(factorial(5));
console.log(factorial(0));` },
    { lang: 'typescript', code: r`function factorial(n: number): number {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

console.log(factorial(5));
console.log(factorial(0));` },
  ] },
];
