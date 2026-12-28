// cpp-data.js
// Excellent Institute - Ultimate C++ Programming Masterclass Syllabus (12 Chapters + Chapter 13 Deep Mode)

const cppBookData = [
    // =========================================================================
    // PART A: CORE C++ FUNDAMENTALS (CHAPTERS 1 - 6)
    // =========================================================================
    {
        id: "chapter1",
        title: "Chapter 1: C++ Introduction, Setup, Syntax & Output",
        topics: [
            {
                heading: "What is C++ & Why Learn It?",
                text: "<strong>C++</strong> is a high-performance, compiled, general-purpose programming language created by Bjarne Stroustrup in 1979 as an extension of C with Object-Oriented features ('C with Classes'). Because C++ compiles directly to native machine code and gives fine-grained control over hardware and memory, it powers <strong>game engines</strong> (Unreal Engine), <strong>operating systems</strong>, <strong>web browsers</strong> (Chrome/Edge), <strong>database engines</strong>, <strong>robotics</strong>, and <strong>competitive programming</strong>. Every valid modern C++ program starts execution at <code>int main()</code>.",
                shortcut: "Compile & run with g++: g++ -std=c++17 main.cpp -o main && ./main",
                imgSrc: "images/cpp-01-intro.jpg"
            },
            {
                heading: "Anatomy of a C++ Program, Statements & Namespaces",
                text: "Every C++ statement ends with a semicolon (<code>;</code>) and blocks are grouped inside curly braces (<code>{ }</code>). A standard program includes headers like <code>#include &lt;iostream&gt;</code> for input/output and defines <code>int main()</code> returning <code>0</code> to tell the OS the program succeeded. Standard library tools live inside the <code>std</code> namespace: you can write <code>std::cout</code> directly (recommended in large projects to avoid name clashes) or add <code>using namespace std;</code> in small learning programs.",
                shortcut: "#include <iostream> | int main() { std::cout << \"Hi\\n\"; return 0; }",
                imgSrc: "images/cpp-02-syntax.jpg"
            },
            {
                heading: "Printing Text, Numbers & New Lines (std::cout)",
                text: "Use <code>std::cout</code> with the <strong>insertion operator</strong> (<code>&lt;&lt;</code>) to print to the console:<br>• <strong>Text:</strong> Wrap in double quotes: <code>cout &lt;&lt; \"Hello C++\";</code>.<br>• <strong>Numbers &amp; Math:</strong> Write without quotes to evaluate expressions: <code>cout &lt;&lt; 15 + 25;</code> prints <code>40</code>.<br>• <strong>New Lines:</strong> Use <code>\"\\n\"</code> (fast, recommended) or <code>std::endl</code> (inserts a newline AND flushes the output buffer—handy for debugging, slower inside huge loops). You can chain multiple items: <code>cout &lt;&lt; \"Total: \" &lt;&lt; 500 &lt;&lt; '\\n';</code>.",
                shortcut: "std::cout << \"Result: \" << 10 + 20 << '\\n';  // '\\n' is faster than std::endl",
                imgSrc: "images/cpp-03-output.jpg"
            },
            {
                heading: "Comments & Readable Code Style",
                text: "Comments are ignored by the compiler and explain <em>why</em> your code works.<br>• <strong>Single-line comment:</strong> Starts with <code>//</code> and runs to the end of the line.<br>• <strong>Multi-line comment:</strong> Wrapped between <code>/*</code> and <code>*/</code>—useful for block notes or temporarily disabling several lines while testing.",
                shortcut: "// Single-line comment | /* Multi-line comment */",
                imgSrc: "images/cpp-04-comments.jpg"
            }
        ]
    },
    {
        id: "chapter2",
        title: "Chapter 2: Variables, Data Types, const, auto & Input",
        topics: [
            {
                heading: "Variables, Identifiers & Constants (const)",
                text: "C++ is <strong>statically typed</strong>—every variable must declare its data type before use: <code>int age = 19;</code>. You can declare multiple variables of the same type in one line (<code>int x = 5, y = 10, z = 15;</code>). Identifiers are case-sensitive (<code>score</code> ≠ <code>Score</code>), start with a letter or <code>_</code>, and cannot contain spaces or C++ keywords. Mark unchangeable values with <code>const</code> (e.g., <code>const double PI = 3.14159;</code>) so the compiler blocks accidental edits.",
                shortcut: "const double GST_RATE = 0.18;  // Read-only constant (cannot be modified)",
                imgSrc: "images/cpp-05-variables.jpg"
            },
            {
                heading: "Fundamental Data Types & Decimal Precision",
                text: "• <strong><code>int</code></strong> (typically 4 bytes): Whole numbers up to ~2.1 billion; use <code>long long</code> (8 bytes) for huge numbers up to ~9 × 10<sup>18</sup>.<br>• <strong><code>float</code></strong> (4 bytes, ~7 digits) vs <strong><code>double</code></strong> (8 bytes, ~15 digits — default choice for decimals). Format fixed decimals cleanly with <code>#include &lt;iomanip&gt;</code>: <code>cout &lt;&lt; fixed &lt;&lt; setprecision(2) &lt;&lt; price;</code>.<br>• <strong><code>char</code></strong> (1 byte): Single character in <strong>single quotes</strong> (<code>'A'</code>), stored as its ASCII code.<br>• <strong><code>bool</code></strong> (1 byte): Stores <code>true</code> (prints <code>1</code>) or <code>false</code> (prints <code>0</code>); use <code>std::boolalpha</code> to print the words <code>true</code>/<code>false</code>.",
                shortcut: "int, long long, double, char ('A'), bool (true/false), std::string (\"text\")",
                imgSrc: "images/cpp-06-datatypes.jpg"
            },
            {
                heading: "Type Inference (auto) & Explicit Type Casting",
                text: "• <strong><code>auto</code> (C++11+):</strong> Lets the compiler automatically deduce a variable's exact type from its initializer—e.g., <code>auto rate = 18.5;</code> becomes <code>double</code>. Note that <code>auto</code> variables MUST be initialized immediately.<br>• <strong>Type Conversion:</strong> Dividing two integers drops decimals (<code>5 / 2 == 2</code>!). Use modern C++ explicit casting <code>static_cast&lt;double&gt;(5) / 2</code> to get <code>2.5</code> safely instead of C-style casts.",
                shortcut: "auto avg = static_cast<double>(total) / count;",
                imgSrc: "images/cpp-07-casting.jpg"
            },
            {
                heading: "Reading User Input with std::cin",
                text: "Use <code>std::cin</code> with the <strong>extraction operator</strong> (<code>&gt;&gt;</code>) to read keyboard input: <code>cin &gt;&gt; age;</code>. You can chain inputs on one line: <code>cin &gt;&gt; a &gt;&gt; b;</code>. <strong>Important rule:</strong> <code>cin &gt;&gt;</code> stops reading at the very first space or Enter key—so it works great for numbers and single words, while full lines with spaces need <code>std::getline()</code>!",
                shortcut: "int a, b; std::cin >> a >> b;  // Reads two space-separated integers",
                imgSrc: "images/cpp-08-input.jpg"
            }
        ]
    },
    {
        id: "chapter3",
        title: "Chapter 3: Operators, Math Library & Strings",
        topics: [
            {
                heading: "Arithmetic, Assignment, Increment & Precedence",
                text: "• <strong>Arithmetic:</strong> <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> (integer division if both operands are integers!), and <code>%</code> (modulus remainder, integers only).<br>• <strong>Increment/Decrement:</strong> <code>++x</code> (pre-increment: updates <em>before</em> using) vs <code>x++</code> (post-increment: uses old value, <em>then</em> updates).<br>• <strong>Assignment &amp; Precedence:</strong> Shorthand operators <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>%=</code>. Multiplication/division run before addition/subtraction; use parentheses <code>( )</code> to make intent crystal clear.",
                shortcut: "++x = increment then use | x++ = use then increment | % = integer remainder",
                imgSrc: "images/cpp-09-operators.jpg"
            },
            {
                heading: "Comparison, Logical Operators & <cmath>",
                text: "• <strong>Comparison:</strong> <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code> (never confuse <code>=</code> assignment with <code>==</code> comparison!).<br>• <strong>Logical:</strong> <code>&amp;&amp;</code> (AND), <code>||</code> (OR), and <code>!</code> (NOT) with short-circuit evaluation.<br>• <strong>Math Functions (<code>#include &lt;cmath&gt;</code>):</strong> <code>sqrt(x)</code>, <code>pow(base, exp)</code>, <code>abs(x)</code>, <code>round(x)</code>, <code>ceil(x)</code>, <code>floor(x)</code>, plus <code>std::max(a, b)</code> and <code>std::min(a, b)</code> from <code>&lt;algorithm&gt;</code>.",
                shortcut: "#include <cmath> -> sqrt(64) = 8 | pow(2, 5) = 32 | round(4.6) = 5",
                imgSrc: "images/cpp-10-math.jpg"
            },
            {
                heading: "std::string Operations, Length & Indexing",
                text: "Include <code>&lt;string&gt;</code> to use modern C++ <code>std::string</code>—far safer and easier than legacy C-style <code>char[]</code> arrays! Join strings with <code>+</code> or <code>.append()</code> (note: <code>\"10\" + \"20\"</code> gives <code>\"1020\"</code>, not <code>30</code>). Check length with <code>s.length()</code> or <code>s.size()</code>, access characters with <code>s[0]</code> or bounds-checked <code>s.at(0)</code>, extract slices via <code>s.substr(pos, len)</code>, and search with <code>s.find(\"word\")</code>.",
                shortcut: "#include <string> | s.length() | s.at(0) | s.substr(start, count)",
                imgSrc: "images/cpp-11-strings.jpg"
            },
            {
                heading: "Full-Line Input (getline), Escape Chars & Conversions",
                text: "• <strong>Reading Full Names with Spaces:</strong> Use <code>std::getline(cin, fullName);</code>. If you used <code>cin &gt;&gt;</code> right before <code>getline()</code>, always clear the leftover newline first using <code>cin.ignore();</code> (or <code>cin &gt;&gt; ws</code>)!<br>• <strong>Escape Characters:</strong> <code>\\n</code> (newline), <code>\\t</code> (tab), <code>\\\"</code> (double quote), <code>\\\\</code> (backslash).<br>• <strong>String ↔ Number Conversion:</strong> <code>std::stoi(\"42\")</code> (string → int), <code>std::stod(\"9.5\")</code> (string → double), and <code>std::to_string(99)</code> (number → string).",
                shortcut: "std::getline(std::cin >> std::ws, fullName); | std::stoi(\"42\") | std::to_string(42)",
                imgSrc: "images/cpp-12-getline.jpg"
            }
        ]
    },
    {
        id: "chapter4",
        title: "Chapter 4: Conditions & Decision Making",
        topics: [
            {
                heading: "if, else if, else & Nested Conditions",
                text: "C++ evaluates boolean conditions inside parentheses <code>( )</code>. Conditions run top-to-bottom—as soon as one <code>if</code> or <code>else if</code> evaluates to <code>true</code>, its block runs and all remaining branches are skipped. Always wrap multi-line bodies in curly braces <code>{ }</code> to prevent dangling-else bugs.",
                shortcut: "if (marks >= 90) { ... } else if (marks >= 60) { ... } else { ... }",
                imgSrc: "images/cpp-13-ifelse.jpg"
            },
            {
                heading: "Short-Hand Ternary Operator (? :)",
                text: "When assigning one of two values based on a simple condition, replace a 4-line <code>if/else</code> with the compact ternary operator:<br><code>string status = (marks &gt;= 35) ? \"Pass\" : \"Fail\";</code><br>Both result expressions must have compatible types.",
                shortcut: "result = (condition) ? value_if_true : value_if_false;",
                imgSrc: "images/cpp-14-ternary.jpg"
            },
            {
                heading: "Multi-Way Branching with switch",
                text: "Use <code>switch</code> when matching a single <code>int</code>, <code>char</code>, or <code>enum</code> expression against fixed constant labels (like menu choices <code>1</code>–<code>4</code> or grades <code>'A'</code>–<code>'F'</code>). Always place <code>break;</code> at the end of each <code>case</code>—forgetting <code>break;</code> causes execution to 'fall through' into the next case! Include a <code>default:</code> block for unmatched inputs.",
                shortcut: "switch (choice) { case 1: ... break; default: ... }",
                imgSrc: "images/cpp-15-switch.jpg"
            }
        ]
    },
    {
        id: "chapter5",
        title: "Chapter 5: Loops & Flow Control",
        topics: [
            {
                heading: "while & do-while Loops",
                text: "• <strong><code>while (cond)</code> (Entry-Controlled):</strong> Checks the condition <em>before</em> entering; if false initially, it executes 0 times.<br>• <strong><code>do { ... } while (cond);</code> (Exit-Controlled):</strong> Runs the body <strong>at least once</strong> before checking the condition (notice the semicolon after <code>while (...)</code>!)—perfect for interactive menu systems and password prompts.",
                shortcut: "while (cond) { ... }  |  do { ... } while (cond);",
                imgSrc: "images/cpp-16-while.jpg"
            },
            {
                heading: "for Loops, Nested Loops & Range-Based for (foreach)",
                text: "• <strong>Standard <code>for</code>:</strong> Best when you know the repetition count: <code>for (int i = 1; i &lt;= 10; ++i)</code>.<br>• <strong>Nested Loops:</strong> An inner loop runs completely for every single step of the outer loop—essential for patterns, grids, and 2D matrices.<br>• <strong>Range-Based <code>for</code> (C++11+):</strong> Loops cleanly over every element in an array, string, or <code>std::vector</code> without index math: <code>for (int x : scores) { ... }</code> (use <code>const auto&amp;</code> for strings/objects to avoid copies!).",
                shortcut: "for (int i = 0; i < n; ++i) | Range-for: for (const auto& item : list)",
                imgSrc: "images/cpp-17-for.jpg"
            },
            {
                heading: "Controlling Loops with break & continue",
                text: "• <strong><code>break;</code>:</strong> Exits the innermost loop immediately (e.g., stop searching as soon as you find the target roll number).<br>• <strong><code>continue;</code>:</strong> Skips the rest of the current iteration and jumps straight to the next loop round (e.g., skip negative/invalid entries while summing).",
                shortcut: "break = exit loop immediately | continue = skip to next iteration",
                imgSrc: "images/cpp-18-break-continue.jpg"
            }
        ]
    },
    {
        id: "chapter6",
        title: "Chapter 6: Functions, Overloading, Scope & Recursion",
        topics: [
            {
                heading: "Function Declaration, Definition & Default Parameters",
                text: "Functions break complex programs into clean, testable pieces. In C++, a function must be declared (prototype) <em>above</em> <code>main()</code> before you call it; its body can be defined either above or below <code>main()</code>. Use <code>void</code> when a function returns nothing. Default parameters provide fallback values from right to left: <code>double bill(double amt, double tax = 0.18);</code>.",
                shortcut: "int add(int a, int b = 0);  // Prototype with default parameter",
                imgSrc: "images/cpp-19-functions.jpg"
            },
            {
                heading: "Pass by Value vs Pass by Reference (&)",
                text: "• <strong>Pass by Value (<code>void f(int x)</code>):</strong> Sends a <em>copy</em>; changes inside the function never affect the caller's original variable.<br>• <strong>Pass by Reference (<code>void swapNums(int&amp; a, int&amp; b)</code>):</strong> Passes the original variable directly—allowing the function to modify it AND avoiding expensive copies on large strings or vectors! Use <code>const string&amp;</code> when you want zero-copy speed without allowing edits.",
                shortcut: "Modify original: void swap(int& a, int& b) | Fast read-only: const std::string& s",
                imgSrc: "images/cpp-20-pass-ref.jpg"
            },
            {
                heading: "Function Overloading, Scope & Recursion",
                text: "• <strong>Function Overloading:</strong> Multiple functions can share the exact same name as long as their parameter types or parameter counts differ (e.g., <code>area(int r)</code> vs <code>area(int l, int w)</code>)—the compiler picks the right one automatically!<br>• <strong>Scope:</strong> Local variables live only inside their <code>{ }</code> block; global variables live across the file.<br>• <strong>Recursion:</strong> A function calling itself toward a stopping <strong>Base Case</strong> (like factorial <code>n!</code> or Fibonacci).",
                shortcut: "Overloading = same name, different parameter list | Recursion MUST have a Base Case",
                imgSrc: "images/cpp-21-overloading-recursion.jpg"
            }
        ]
    },

    // =========================================================================
    // PART B: ARRAYS, MEMORY, OOP, FILES & STL (CHAPTERS 7 - 12)
    // =========================================================================
    {
        id: "chapter7",
        title: "Chapter 7: Arrays, 2D Matrices, Structs & Enums",
        topics: [
            {
                heading: "Fixed-Size Arrays & Getting Array Length",
                text: "An <strong>Array</strong> stores multiple values of the <em>same type</em> in contiguous memory: <code>int marks[5] = {78, 85, 92, 66, 89};</code>. Indices start at <code>0</code> and end at <code>size - 1</code>. Because <code>sizeof(marks)</code> returns total <strong>bytes</strong> (not element count!), divide by one element's size: <code>int n = sizeof(marks) / sizeof(marks[0]);</code> (or use <code>std::size(marks)</code> in C++17+!). For dynamic resizable lists, prefer <code>std::vector</code>.",
                shortcut: "Element count: sizeof(arr) / sizeof(arr[0])  (C++17: std::size(arr))",
                imgSrc: "images/cpp-22-arrays.jpg"
            },
            {
                heading: "Multidimensional (2D) Arrays",
                text: "A 2D array represents a grid or table of rows and columns: <code>int grid[2][3] = {{1, 2, 3}, {4, 5, 6}};</code>. Access row <code>r</code>, column <code>c</code> via <code>grid[r][c]</code>, and traverse every cell cleanly using nested <code>for</code> loops.",
                shortcut: "int matrix[rows][cols];  // Access cell: matrix[r][c]",
                imgSrc: "images/cpp-23-2d-arrays.jpg"
            },
            {
                heading: "Structures (struct) & Scoped Enumerations (enum class)",
                text: "• <strong><code>struct</code>:</strong> Groups different data types into one custom record—like a <code>Student</code> holding <code>string name</code>, <code>int roll</code>, and <code>double marks</code>—accessed with the dot operator (<code>s.name</code>).<br>• <strong><code>enum class</code> (C++11+):</strong> Defines named constant states safely (e.g., <code>enum class OrderStatus { Pending, Shipped, Delivered };</code>) preventing accidental integer mix-ups.",
                shortcut: "struct Student { std::string name; int roll; };  // Don't forget trailing ;!",
                imgSrc: "images/cpp-24-struct-enum.jpg"
            }
        ]
    },
    {
        id: "chapter8",
        title: "Chapter 8: References, Pointers & Memory Management",
        topics: [
            {
                heading: "References (&) & Memory Addresses",
                text: "A <strong>Reference</strong> is a permanent alias (nickname) for an existing variable: <code>int score = 80; int&amp; ref = score;</code>. Changing <code>ref</code> changes <code>score</code> directly because both share the exact same memory address! Use the address-of operator (<code>&amp;score</code>) to inspect where a variable lives in RAM.",
                shortcut: "int& alias = original;  // Reference must be initialized immediately & cannot be null",
                imgSrc: "images/cpp-25-references.jpg"
            },
            {
                heading: "Pointers (*), Dereferencing & nullptr",
                text: "A <strong>Pointer</strong> is a variable that stores the memory address of another variable: <code>int* ptr = &amp;score;</code>. Use the <strong>dereference operator</strong> (<code>*ptr</code>) to read or modify the value stored at that address. Always initialize unused pointers to <code>nullptr</code> (never uninitialized garbage!) and check <code>if (ptr != nullptr)</code> before dereferencing.",
                shortcut: "int* p = &x; | Read/write value: *p = 95; | Safe empty pointer: int* p = nullptr;",
                imgSrc: "images/cpp-26-pointers.jpg"
            },
            {
                heading: "Stack vs Heap, new/delete & Smart Pointers",
                text: "Local variables live on the fast, automatic <strong>Stack</strong>. Dynamic allocations live on the <strong>Heap</strong>—historically managed with <code>new</code> and <code>delete</code> (forgetting <code>delete</code> causes a <strong>memory leak</strong>!). In modern C++ (<code>#include &lt;memory&gt;</code>), prefer <strong>Smart Pointers</strong> like <code>std::unique_ptr&lt;int&gt;</code> (<code>make_unique</code>), which automatically free heap memory when they go out of scope (RAII)!",
                shortcut: "Modern C++ RAII: auto ptr = std::make_unique<int>(42);  // Auto-freed, zero leaks!",
                imgSrc: "images/cpp-27-memory-smartptr.jpg"
            }
        ]
    },
    {
        id: "chapter9",
        title: "Chapter 9: Object-Oriented C++ — Classes, Constructors & Encapsulation",
        topics: [
            {
                heading: "Classes, Objects & Access Specifiers",
                text: "A <strong>Class</strong> bundles data members (attributes) and member functions (methods) into a reusable blueprint. C++ enforces three access levels:<br>• <strong><code>public:</code></strong> Accessible from anywhere.<br>• <strong><code>private:</code></strong> Accessible ONLY inside the class itself (this is the <strong>default</strong> for <code>class</code>!).<br>• <strong><code>protected:</code></strong> Accessible inside the class and its derived child classes.<br>Remember to end every class definition with a semicolon (<code>};</code>).",
                shortcut: "class Student { private: int marks; public: void show(); };  // Private by default!",
                imgSrc: "images/cpp-28-classes.jpg"
            },
            {
                heading: "Constructors, Member Initializer Lists & Destructors",
                text: "A <strong>Constructor</strong> shares the exact name of the class, has no return type, and runs automatically when an object is created. Best practice is initializing fields using a <strong>Member Initializer List</strong>: <code>Student(string n, int m) : name(n), marks(m) {}</code>. A <strong>Destructor</strong> (<code>~Student()</code>) runs automatically when an object is destroyed to release resources like open files or sockets.",
                shortcut: "ClassName(int x) : value(x) {}  |  Destructor: ~ClassName()",
                imgSrc: "images/cpp-29-constructors.jpg"
            },
            {
                heading: "Encapsulation, Getters/Setters & this Pointer",
                text: "<strong>Encapsulation</strong> keeps sensitive fields <code>private</code> and exposes controlled <code>public</code> getters (marked <code>const</code> because they don't modify the object) and validating setters. Inside any member function, <code>this</code> is a pointer to the current object (<code>this-&gt;balance</code>). Mark helper functions or classes with <code>friend</code> only when controlled private access is explicitly needed.",
                shortcut: "double getBalance() const { return balance; }  // const getter promises no edits",
                imgSrc: "images/cpp-30-encapsulation.jpg"
            }
        ]
    },
    {
        id: "chapter10",
        title: "Chapter 10: Inheritance, Polymorphism & Templates",
        topics: [
            {
                heading: "Inheritance (Single, Multilevel & Multiple)",
                text: "A derived (child) class inherits attributes and methods from a base (parent) class using <code>class Developer : public Employee { ... };</code>. C++ supports Single, Multilevel (<code>A → B → C</code>), Hierarchical, and Multiple Inheritance (<code>class SmartPhone : public Phone, public Camera</code>). Pass parent constructor arguments cleanly in the child's initializer list: <code>Developer(string n, string lang) : Employee(n), lang(lang) {}</code>.",
                shortcut: "class Child : public Parent { public: Child(int x) : Parent(x) {} };",
                imgSrc: "images/cpp-31-inheritance.jpg"
            },
            {
                heading: "Runtime Polymorphism: virtual, override & Abstract Classes",
                text: "To enable true runtime polymorphism through a base-class pointer or reference (<code>Animal* a = &amp;dog;</code>), mark the base method <strong><code>virtual</code></strong> and mark the child's version <strong><code>override</code></strong>! Always give polymorphic base classes a <code>virtual ~Base() = default;</code> destructor. A method ending with <code>= 0</code> (<code>virtual double area() const = 0;</code>) is a <strong>pure virtual function</strong>, making the class an <strong>Abstract Class</strong> (interface) that cannot be instantiated directly.",
                shortcut: "virtual void speak() const = 0;  // Pure virtual -> Abstract Class",
                imgSrc: "images/cpp-32-polymorphism.jpg"
            },
            {
                heading: "Generic Programming with Templates",
                text: "<strong>Templates</strong> let you write one function or class that works with ANY data type—without copy-pasting code for <code>int</code>, <code>double</code>, and <code>string</code>! Example: <code>template &lt;typename T&gt; T getMax(T a, T b) { return (a &gt; b) ? a : b; }</code>. Templates power the entire C++ Standard Template Library (STL) with zero runtime overhead.",
                shortcut: "template <typename T> T getMax(T a, T b) { return (a > b) ? a : b; }",
                imgSrc: "images/cpp-33-templates.jpg"
            }
        ]
    },
    {
        id: "chapter11",
        title: "Chapter 11: Exception Handling & File Handling (<fstream>)",
        topics: [
            {
                heading: "Exception Handling (try, throw & catch)",
                text: "Protect risky operations (like division by zero, out-of-range vector access, or invalid inputs) by wrapping them in <code>try { ... }</code>, signaling errors with <code>throw std::runtime_error(\"...\");</code>, and handling them cleanly with <code>catch (const std::exception&amp; e)</code> (always catch standard exceptions by <code>const</code> reference!). Use <code>catch (...)</code> as a last-resort fallback.",
                shortcut: "try { if (b == 0) throw std::runtime_error(\"Div by 0\"); } catch (const std::exception& e) { ... }",
                imgSrc: "images/cpp-34-exceptions.jpg"
            },
            {
                heading: "Writing & Appending Files with std::ofstream",
                text: "Include <code>&lt;fstream&gt;</code> to work with disk files:<br>• <strong>Write/Overwrite:</strong> <code>std::ofstream out(\"notes.txt\");</code> writes with <code>out &lt;&lt; \"Hello\\n\";</code>.<br>• <strong>Append safely:</strong> Open with <code>std::ios::app</code> so existing content isn't erased: <code>std::ofstream log(\"log.txt\", std::ios::app);</code>.<br>Files close automatically when the stream object goes out of scope (RAII), or explicitly via <code>out.close()</code>.",
                shortcut: "#include <fstream> | std::ofstream out(\"file.txt\", std::ios::app);",
                imgSrc: "images/cpp-35-file-write.jpg"
            },
            {
                heading: "Reading Files Safely with std::ifstream & getline()",
                text: "Open an existing file with <code>std::ifstream in(\"notes.txt\");</code>. Always verify it opened cleanly with <code>if (!in.is_open())</code> (or <code>if (!in)</code>). Read the file line by line with the standard idiom: <code>string line; while (std::getline(in, line)) { cout &lt;&lt; line &lt;&lt; '\\n'; }</code>.",
                shortcut: "std::ifstream in(\"notes.txt\"); while (std::getline(in, line)) { ... }",
                imgSrc: "images/cpp-36-file-read.jpg"
            }
        ]
    },
    {
        id: "chapter12",
        title: "Chapter 12: C++ STL — Containers, Iterators, Algorithms & Lambdas",
        topics: [
            {
                heading: "std::vector — The Default Dynamic Array",
                text: "Include <code>&lt;vector&gt;</code> for a resizable, fast, memory-safe dynamic array: <code>std::vector&lt;int&gt; v = {10, 20, 30};</code>. Add items with <code>v.push_back(40)</code>, remove the last with <code>v.pop_back()</code>, check size with <code>v.size()</code>, and access safely with <code>v.at(i)</code> (throws <code>std::out_of_range</code> if invalid). In modern C++, <code>std::vector</code> replaces raw C arrays in almost every real-world program!",
                shortcut: "#include <vector> | std::vector<int> v; v.push_back(10); v.size();",
                imgSrc: "images/cpp-37-stl-vector.jpg"
            },
            {
                heading: "STL Containers: map, unordered_map, set, stack & queue",
                text: "• <strong><code>std::map&lt;K, V&gt;</code> / <code>std::unordered_map&lt;K, V&gt;</code>:</strong> Key → Value dictionaries (<code>map</code> keeps keys sorted in O(log n); <code>unordered_map</code> gives average O(1) hash lookup!).<br>• <strong><code>std::set&lt;T&gt;</code> / <code>std::unordered_set&lt;T&gt;</code>:</strong> Automatically store strictly unique items.<br>• <strong><code>std::stack&lt;T&gt;</code> (LIFO) &amp; <code>std::queue&lt;T&gt;</code> (FIFO):</strong> Ready-made classic DSA containers with <code>push()</code>, <code>pop()</code>, <code>top()</code>/<code>front()</code>.",
                shortcut: "std::unordered_map<std::string, int> freq;  // O(1) average lookup",
                imgSrc: "images/cpp-38-stl-containers.jpg"
            },
            {
                heading: "STL Algorithms (<algorithm>), Iterators & Lambdas",
                text: "Include <code>&lt;algorithm&gt;</code> to unlock battle-tested algorithms that work across containers using iterators (<code>v.begin()</code>, <code>v.end()</code>):<br>• <code>std::sort(v.begin(), v.end());</code> (O(n log n) sorting)<br>• <code>std::reverse(v.begin(), v.end());</code><br>• <code>std::binary_search(v.begin(), v.end(), key)</code><br>• <strong>C++ Lambdas (C++11+):</strong> Pass custom rules inline, e.g. descending sort: <code>std::sort(v.begin(), v.end(), [](int a, int b) { return a &gt; b; });</code>.",
                shortcut: "std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });",
                imgSrc: "images/cpp-39-stl-algorithms.jpg"
            }
        ]
    },
    {
        id: "chapter13",
        title: "Chapter 13: Deep Mode (Interactive C++ Coding Labs)",
        isDeepMode: true,
        topics: [
            {
                heading: "Interactive Step-by-Step C++ Programming Course (8 Modules • 40 Labs)",
                text: "Hands-on ISO C++ walkthroughs with console outputs, step-by-step memory & execution dry runs, and coding challenges covering Setup & cout/cin, Variables/const/auto/Casting, Operators & <cmath>, std::string & getline, if/else/switch, while/do-while/for/range-for, Functions (Pass-by-Reference, Overloading, Recursion), Arrays/2D Arrays/struct/enum class, References/Pointers/Smart Pointers, OOP (Classes, Constructors, Encapsulation, Inheritance, virtual/override Polymorphism, Templates), Exceptions, <fstream> File I/O, and STL (vector, map, set, stack/queue, sort & Lambdas).",
                shortcut: "std::cout << x << '\\n'; | std::getline(cin >> ws, s); | std::vector<int> v;",
                imgSrc: "images/cpp-01-intro.jpg"
            }
        ]
    }
];
