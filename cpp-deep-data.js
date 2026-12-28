// cpp-deep-data.js
// Excellent Institute - Interactive C++ Programming Deep Mode (8 Modules • 40 Labs)

const cppDeepData = [
    // =========================================================================
    // MODULE 1: SETUP, SYNTAX, OUTPUT & INPUT (LESSONS 1 - 5)
    // =========================================================================
    {
        moduleTitle: "1. Setup, Syntax, Output & Input",
        track: "CORE",
        lessons: [
            {
                id: "cpp_intro_hello",
                title: "How C++ Compiles & Your First Program",
                track: "CORE",
                intro: "<strong>C++</strong> is a compiled language: a compiler (like <code>g++</code> or <code>clang++</code>) translates your <code>.cpp</code> source code directly into fast native machine code before running. Every standard C++ program starts executing inside <code>int main()</code>.",
                analogy: "Think of a compiler as translating an entire recipe book into your native language once—so every time you cook from it afterward, you read at full speed with zero translation delay!",
                sections: [
                    {
                        heading: "Writing & Running hello.cpp",
                        codeTitle: "hello.cpp",
                        code: `#include <iostream>

int main() {
    std::cout << "Hello, Excellent Institute!\\n";
    std::cout << "C++ is fast and ready!\\n";
    return 0;
}`,
                        output: `Hello, Excellent Institute!
C++ is fast and ready!`,
                        dryRun: "• <code>#include &lt;iostream&gt;</code> imports standard input/output streams.<br>• <code>int main()</code> is the mandatory entry point.<br>• <code>return 0;</code> tells the Operating System the program exited with zero errors.",
                        tip: "Compile from terminal with <code>g++ -std=c++17 hello.cpp -o hello</code> and run <code>./hello</code> (or <code>hello.exe</code> on Windows)."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Complete the standard C++ entry point and include the I/O header:",
                    template: `#include <___0___>

___1___ main() {
    std::cout << "Hello C++!\\n";
    return 0;
}`,
                    answers: ["iostream", "int"],
                    hint: "Header is iostream; standard ISO C++ main() always returns int (never void!)."
                }
            },
            {
                id: "cpp_syntax_namespace",
                title: "Statements, Braces & the std Namespace",
                track: "CORE",
                intro: "Every C++ statement ends with a semicolon (<code>;</code>) and code blocks are grouped inside curly braces (<code>{ }</code>). Standard library names like <code>cout</code> and <code>string</code> live inside the <code>std</code> namespace.",
                sections: [
                    {
                        heading: "Using std:: Prefix vs 'using namespace std;'",
                        codeTitle: "namespace_demo.cpp",
                        code: `#include <iostream>
#include <string>

int main() {
    // Best practice in real projects: explicit std:: prefix
    std::string course = "C++ Masterclass";
    std::cout << "Course: " << course << '\\n';
    return 0;
}`,
                        output: `Course: C++ Masterclass`,
                        dryRun: "Adding <code>using namespace std;</code> lets you omit <code>std::</code> in short practice files, but using <code>std::</code> explicitly avoids naming collisions in large multi-file projects (and NEVER put <code>using namespace std;</code> inside a header <code>.h</code> file!)."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which punctuation mark MUST end every C++ statement?",
                    options: ["Colon (:)", "Semicolon (;)", "Period (.)", "Comma (,)"],
                    correctIndex: 1,
                    explanation: "Every statement in C++ must terminate with a semicolon (;); missing one triggers a compiler error."
                }
            },
            {
                id: "cpp_output_newlines",
                title: "Printing Text, Numbers, '\\n' vs std::endl",
                track: "CORE",
                intro: "<code>std::cout</code> chains text, numbers, and live expressions cleanly using the insertion operator (<code>&lt;&lt;</code>). Always know the real difference between <code>'\\n'</code> and <code>std::endl</code>!",
                sections: [
                    {
                        heading: "Chaining Text, Math & New Lines",
                        codeTitle: "output_demo.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    cout << "Sum of 15 and 25 is: " << (15 + 25) << '\\n';
    cout << "5 * 8 = " << 5 * 8 << endl;
    cout << "Line 3 ready!\\n";
    return 0;
}`,
                        output: `Sum of 15 and 25 is: 40
5 * 8 = 40
Line 3 ready!`,
                        dryRun: "• <code>'\\n'</code> simply prints a newline character—fast and preferred.<br>• <code>std::endl</code> prints a newline <strong>AND forces a buffer flush</strong>—which can slow down programs printing thousands of lines in competitive programming!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Print the calculation 12 * 4 using std::cout and the insertion operator:",
                    template: `std::cout ___0___ "Result: " ___1___ (12 * 4) << '\\n';`,
                    answers: ["<<", "<<"],
                    hint: "The stream insertion operator points left toward cout: <<."
                }
            },
            {
                id: "cpp_comments",
                title: "Single-Line (//) & Multi-Line (/* ... */) Comments",
                track: "CORE",
                intro: "Comments document your logic for yourself and teammates—the C++ compiler strips them out completely during compilation so they add zero runtime cost.",
                sections: [
                    {
                        heading: "Both Comment Styles in Action",
                        codeTitle: "comments_demo.cpp",
                        code: `#include <iostream>
using namespace std;

/*
   Calculates final bill including 18% GST
   for an invoice item.
*/
int main() {
    int base = 1000;          // Base price in INR
    double payable = base * 1.18;
    cout << "Payable: Rs. " << payable << '\\n';
    return 0;
}`,
                        output: `Payable: Rs. 1180`,
                        dryRun: "Note that C++ <code>/* ... */</code> comments cannot be nested inside each other. For quick commenting/uncommenting of multiple lines, <code>//</code> is safest."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Turn the first line into a valid C++ single-line comment:",
                    template: `___0___ Display institute welcome message
std::cout << "Namaste!\\n";`,
                    answers: ["//"],
                    hint: "Two forward slashes."
                }
            },
            {
                id: "cpp_user_input",
                title: "Reading Keyboard Input with std::cin >>",
                track: "CORE",
                intro: "Use <code>std::cin</code> with the <strong>extraction operator</strong> (<code>&gt;&gt;</code>) to read typed values directly into variables—automatically parsing integers, decimals, or single words.",
                sections: [
                    {
                        heading: "Reading Multiple Values with cin",
                        codeTitle: "input_demo.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cout << "Enter two numbers: ";
    cin >> a >> b;   // Skips spaces/newlines automatically
    cout << "Sum = " << (a + b) << '\\n';
    return 0;
}`,
                        output: `Enter two numbers: 12 18
Sum = 30`,
                        dryRun: "<code>cin &gt;&gt;</code> skips leading whitespace and stops at the next space or Enter—ideal for numbers and single words. (We'll cover <code>std::getline()</code> for full names with spaces in Module 3!)"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Read an integer into variable age using std::cin:",
                    template: `int age;
std::cin ___0___ age;`,
                    answers: [">>"],
                    hint: "The extraction operator points right toward the variable: >>."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 2: VARIABLES, DATA TYPES, const, auto & CASTING (LESSONS 6 - 10)
    // =========================================================================
    {
        moduleTitle: "2. Variables, Types, auto & Casting",
        track: "CORE",
        lessons: [
            {
                id: "cpp_variables_const",
                title: "Variables, Identifiers, Multiple Declaration & const",
                track: "CORE",
                intro: "Every C++ variable has a fixed type chosen at declaration time. Mark read-only values with <strong><code>const</code></strong> so neither you nor another function can accidentally overwrite them.",
                sections: [
                    {
                        heading: "Identifiers, Multi-Declaration & Constants",
                        table: {
                            headers: ["Identifier", "Valid?", "Reason"],
                            rows: [
                                ["<code>studentMarks</code> / <code>_count</code>", "✅ Yes", "Letters, digits, underscores; starts with letter or <code>_</code>"],
                                ["<code>2ndPlace</code>", "❌ No", "Cannot start with a digit"],
                                ["<code>total-fee</code>", "❌ No", "Hyphens are minus signs, not identifier chars"],
                                ["<code>int</code> / <code>class</code>", "❌ No", "Reserved C++ keyword"]
                            ]
                        },
                        codeTitle: "variables_const.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    const double PI = 3.14;   // Unchangeable constant
    int radius = 5, count = 2;
    double area = PI * radius * radius;

    cout << "Radius: " << radius << " | Count: " << count << '\\n';
    cout << "Circle Area = " << area << '\\n';
    return 0;
}`,
                        output: `Radius: 5 | Count: 2
Circle Area = 78.5`,
                        dryRun: "Trying to write <code>PI = 3.15;</code> later causes an immediate compile-time error—catching bugs before the program ever runs!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Declare an unchangeable integer constant MAX_MARKS set to 100:",
                    template: `___0___ int MAX_MARKS = 100;`,
                    answers: ["const"],
                    hint: "5-letter keyword short for 'constant'."
                }
            },
            {
                id: "cpp_numeric_precision",
                title: "Numeric Types & Decimal Precision (<iomanip>)",
                track: "CORE",
                intro: "Choosing the right numeric type prevents overflow and rounding surprises: use <code>int</code> for normal whole numbers, <code>long long</code> for huge values, and <code>double</code> (not <code>float</code>) as your default decimal type.",
                sections: [
                    {
                        heading: "Formatting Fixed Decimal Places with setprecision",
                        codeTitle: "precision_demo.cpp",
                        code: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    long long population = 1400000000LL;
    double bill = 149.5;

    cout << "Count: " << population << '\\n';
    cout << fixed << setprecision(2);
    cout << "Formatted Bill: Rs. " << bill << '\\n';
    return 0;
}`,
                        output: `Count: 1400000000
Formatted Bill: Rs. 149.50`,
                        dryRun: "<code>float</code> holds only ~7 significant digits, whereas <code>double</code> holds ~15. Combining <code>fixed &lt;&lt; setprecision(2)</code> forces exactly 2 digits after the decimal point (<code>149.50</code>)."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which header provides std::setprecision() for controlling decimal digits in C++ output?",
                    options: ["<iostream>", "<iomanip>", "<cmath>", "<string>"],
                    correctIndex: 1,
                    explanation: "<iomanip> (I/O Manipulators) provides setprecision, setw, and related formatting tools."
                }
            },
            {
                id: "cpp_char_bool",
                title: "Characters (char / ASCII) & Booleans (boolalpha)",
                track: "CORE",
                intro: "<code>char</code> holds a single character inside <strong>single quotes</strong> (<code>'A'</code>) stored as an integer ASCII code. <code>bool</code> holds <code>true</code> or <code>false</code> (printed as <code>1</code>/<code>0</code> unless <code>std::boolalpha</code> is enabled).",
                sections: [
                    {
                        heading: "Inspecting ASCII Codes & Printing true/false",
                        codeTitle: "char_bool.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    char grade = 'A';
    bool isPassed = true;

    cout << grade << " has ASCII code " << static_cast<int>(grade) << '\\n';
    cout << "Default bool: " << isPassed << '\\n';
    cout << boolalpha << "Named bool: " << isPassed << '\\n';
    return 0;
}`,
                        output: `A has ASCII code 65
Default bool: 1
Named bool: true`,
                        dryRun: "Remember the quote rule in C++: <code>'A'</code> (single quotes) is a <code>char</code>, whereas <code>\"A\"</code> (double quotes) is a null-terminated C-string literal!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Enable printing boolean values as 'true' and 'false' instead of '1' and '0':",
                    template: `bool ok = true;
std::cout << std::___0___ << ok << '\\n';`,
                    answers: ["boolalpha"],
                    hint: "Combines 'bool' + 'alpha'."
                }
            },
            {
                id: "cpp_auto_keyword",
                title: "Automatic Type Deduction with auto (C++11+)",
                track: "CORE",
                intro: "Modern C++ includes the <strong><code>auto</code></strong> keyword, letting the compiler automatically deduce the exact static type from the initializer—especially handy for long STL iterator types!",
                sections: [
                    {
                        heading: "Using auto Cleanly (Still 100% Statically Typed!)",
                        codeTitle: "auto_demo.cpp",
                        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    auto count = 42;            // deduced as int
    auto avg   = 88.5;          // deduced as double
    auto grade = 'A';           // deduced as char
    auto name  = string("Riya"); // deduced as std::string

    cout << name << ": " << count << " | " << avg << " | " << grade << '\\n';
    return 0;
}`,
                        output: `Riya: 42 | 88.5 | A`,
                        dryRun: "<code>auto</code> does NOT make C++ dynamically typed like Python! Once <code>count</code> is deduced as <code>int</code>, its type is permanently <code>int</code>—and <code>auto x;</code> without an initial value is a compile error."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What happens if you write 'auto score;' without initializing it in C++?",
                    options: [
                        "score defaults to 0",
                        "score becomes a string",
                        "Compile-time error because the compiler cannot deduce the type",
                        "Runtime crash"
                    ],
                    correctIndex: 2,
                    explanation: "Variables declared with auto MUST be initialized immediately so the compiler can deduce their type."
                }
            },
            {
                id: "cpp_type_conversion",
                title: "Implicit Conversion & Safe static_cast<T>",
                track: "CORE",
                intro: "Dividing two integers in C++ performs <strong>integer division</strong> and throws away the fractional part! Use <code>static_cast&lt;double&gt;()</code> for safe, readable explicit conversion.",
                sections: [
                    {
                        heading: "Fixing Integer Division with static_cast",
                        codeTitle: "casting_demo.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    int total = 7, count = 2;

    cout << "Integer division : " << (total / count) << '\\n';
    cout << "Exact double div : " << (static_cast<double>(total) / count) << '\\n';

    double exact = 9.87;
    int truncated = static_cast<int>(exact);  // Chops decimal -> 9
    cout << "Truncated int    : " << truncated << '\\n';
    return 0;
}`,
                        output: `Integer division : 3
Exact double div : 3.5
Truncated int    : 9`,
                        dryRun: "Casting <code>total</code> to <code>double</code> promotes the expression <code>7.0 / 2</code> to floating-point division, returning <code>3.5</code> instead of <code>3</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Explicitly cast integer variable sum to double using modern C++ casting:",
                    template: `double avg = ___0___<double>(sum) / n;`,
                    answers: ["static_cast"],
                    hint: "Modern C++ cast keyword with an underscore: static_cast."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 3: OPERATORS, <cmath> & std::string (LESSONS 11 - 15)
    // =========================================================================
    {
        moduleTitle: "3. Operators, Math & Strings",
        track: "CORE",
        lessons: [
            {
                id: "cpp_operators_arith",
                title: "Arithmetic, Modulus (%) & ++x vs x++",
                track: "CORE",
                intro: "Master integer division, remainder (<code>%</code>), compound assignment (<code>+=</code>), and the subtle difference between pre-increment (<code>++x</code>) and post-increment (<code>x++</code>).",
                sections: [
                    {
                        heading: "Modulus & Pre vs Post Increment",
                        codeTitle: "arithmetic_demo.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    int a = 17, b = 5;
    cout << "17 / 5 = " << (a / b) << ", 17 % 5 = " << (a % b) << '\\n';

    int x = 5;
    int post = x++;   // post gets OLD value (5), then x becomes 6
    cout << "post = " << post << ", x = " << x << '\\n';

    int y = 5;
    int pre = ++y;    // y becomes 6 FIRST, then pre gets 6
    cout << "pre  = " << pre << ", y = " << y << '\\n';
    return 0;
}`,
                        output: `17 / 5 = 3, 17 % 5 = 2
post = 5, x = 6
pre  = 6, y = 6`,
                        dryRun: "<code>17 % 5</code> gives remainder <code>2</code>—great for checking even/odd (<code>n % 2 == 0</code>) or wrapping indices! Never modify and read the same variable twice inside one expression."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "After running 'int x = 10; int r = x++;', what are the values of r and x?",
                    options: ["r = 11, x = 11", "r = 10, x = 11", "r = 10, x = 10", "r = 11, x = 10"],
                    correctIndex: 1,
                    explanation: "Post-increment (x++) returns the original value (10) to r, and then increments x to 11."
                }
            },
            {
                id: "cpp_operators_comp_logic",
                title: "Comparison, Logical Operators & Precedence",
                track: "CORE",
                intro: "Combine conditions cleanly using <code>&amp;&amp;</code> (AND), <code>||</code> (OR), and <code>!</code> (NOT). Unlike Python, C++ does <strong>NOT</strong> support chained comparisons like <code>18 &lt;= age &lt;= 60</code>—always join them with <code>&amp;&amp;</code>!",
                sections: [
                    {
                        heading: "Logical Checks & Operator Precedence",
                        codeTitle: "logic_demo.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    int age = 20;
    bool hasID = true;

    bool canEnter = (age >= 18 && age <= 60) && hasID;
    cout << boolalpha << "Can enter: " << canEnter << '\\n';

    // Precedence: * runs before + unless wrapped in ( )
    cout << "10 + 5 * 2   = " << (10 + 5 * 2) << '\\n';
    cout << "(10 + 5) * 2 = " << ((10 + 5) * 2) << '\\n';
    return 0;
}`,
                        output: `Can enter: true
10 + 5 * 2   = 20
(10 + 5) * 2 = 30`,
                        dryRun: "If you accidentally wrote <code>18 &lt;= age &lt;= 60</code> in C++, it evaluates <code>(18 &lt;= age)</code> to <code>1</code> (true) and then compares <code>1 &lt;= 60</code>—which would be true even if <code>age = 999</code>! Always write <code>age &gt;= 18 &amp;&amp; age &lt;= 60</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Check whether marks is between 60 and 100 inclusive in valid C++:",
                    template: `bool firstDiv = (marks >= 60 ___0___ marks <= 100);`,
                    answers: ["&&"],
                    hint: "Logical AND operator in C++."
                }
            },
            {
                id: "cpp_math_library",
                title: "C++ Math Functions (<cmath> & std::max/min)",
                track: "CORE",
                intro: "Include <code>&lt;cmath&gt;</code> for square roots, powers, rounding, and trigonometry—and <code>&lt;algorithm&gt;</code> for <code>std::max()</code> and <code>std::min()</code>.",
                sections: [
                    {
                        heading: "Using sqrt, pow, round, max & min",
                        codeTitle: "math_demo.cpp",
                        code: `#include <iostream>
#include <cmath>
#include <algorithm>
using namespace std;

int main() {
    cout << "sqrt(64)    = " << sqrt(64) << '\\n';
    cout << "pow(2, 5)   = " << pow(2, 5) << '\\n';
    cout << "round(4.6)  = " << round(4.6) << '\\n';
    cout << "max(18, 42) = " << max(18, 42) << '\\n';
    cout << "min(18, 42) = " << min(18, 42) << '\\n';
    return 0;
}`,
                        output: `sqrt(64)    = 8
pow(2, 5)   = 32
round(4.6)  = 5
max(18, 42) = 42
min(18, 42) = 18`,
                        dryRun: "Remember that C++ has no <code>**</code> power operator (unlike Python)—and <code>^</code> is bitwise XOR! Always use <code>std::pow(base, exp)</code> (or <code>x * x</code> for squaring integers)."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Compute the square root of 81 using the <cmath> function:",
                    template: `double root = std::___0___(81);`,
                    answers: ["sqrt"],
                    hint: "4-letter function short for 'square root'."
                }
            },
            {
                id: "cpp_strings_basics",
                title: "std::string: Concatenation, Length, .at() & .substr()",
                track: "CORE",
                intro: "C++ <code>std::string</code> dynamically manages memory for you, supports <code>+</code> concatenation, bounds-checked <code>.at()</code> access, substring extraction, and fast searching.",
                sections: [
                    {
                        heading: "Essential std::string Operations",
                        codeTitle: "strings_demo.cpp",
                        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string first = "Excellent";
    string full = first + " Institute";

    cout << "Full   : " << full << '\\n';
    cout << "Length : " << full.length() << '\\n';
    cout << "First  : " << full.at(0) << " | Last: " << full.back() << '\\n';
    cout << "Substr : " << full.substr(0, 9) << '\\n';
    cout << "Pos of 'Inst': " << full.find("Inst") << '\\n';
    return 0;
}`,
                        output: `Full   : Excellent Institute
Length : 19
First  : E | Last: e
Substr : Excellent
Pos of 'Inst': 10`,
                        dryRun: "<code>full.substr(start, count)</code> takes a <strong>start index and character count</strong> (unlike Python's <code>start:stop</code>!). And <code>full.at(i)</code> throws an exception if out of bounds, whereas <code>full[i]</code> doesn't check."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Extract the first 4 characters of string s = \"Compiler\" using substr():",
                    template: `std::string part = s.___0___(0, ___1___);`,
                    answers: ["substr", "4"],
                    hint: "Method is substr(start_index, length)."
                }
            },
            {
                id: "cpp_strings_getline_conv",
                title: "Full-Line Input (std::getline), C-Strings & stoi/to_string",
                track: "CORE",
                intro: "When reading names or addresses containing spaces, <code>cin &gt;&gt;</code> cuts off at the first space! Always use <code>std::getline()</code>, and convert between strings and numbers with <code>std::stoi()</code> and <code>std::to_string()</code>.",
                sections: [
                    {
                        heading: "Fixing the Classic cin >> + getline() Trap",
                        codeTitle: "getline_demo.cpp",
                        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int roll;
    string fullName;

    cout << "Roll: ";
    cin >> roll;
    cout << "Full Name: ";
    getline(cin >> ws, fullName);  // ✅ cin >> ws clears leftover newline!

    int bonus = stoi("42") + 8;
    string label = "Score: " + to_string(bonus);

    cout << roll << " - " << fullName << " | " << label << '\\n';
    return 0;
}`,
                        output: `Roll: 14
Full Name: Aarav Sharma
14 - Aarav Sharma | Score: 50`,
                        dryRun: "After <code>cin &gt;&gt; roll;</code>, pressing Enter leaves a <code>'\\n'</code> sitting in the input buffer. Without <code>cin &gt;&gt; ws</code> (or <code>cin.ignore()</code>), <code>getline()</code> would immediately read an empty string!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Convert the string \"250\" into an int using the standard C++ string conversion function:",
                    template: `int fee = std::___0___("250");`,
                    answers: ["stoi"],
                    hint: "4 letters: string-to-int."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 4: DECISIONS, LOOPS & FUNCTIONS (LESSONS 16 - 20)
    // =========================================================================
    {
        moduleTitle: "4. Decisions, Loops & Functions",
        track: "CORE",
        lessons: [
            {
                id: "cpp_if_else_ternary",
                title: "if, else if, else & Short-Hand Ternary (? :)",
                track: "CORE",
                intro: "Control program flow using <code>if / else if / else</code> ladders for multi-branch decisions and the compact <code>? :</code> ternary operator for quick two-way value picks.",
                sections: [
                    {
                        heading: "Grading Ladder + Ternary Expression",
                        codeTitle: "grade_demo.cpp",
                        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int marks = 84;
    string grade;

    if (marks >= 90) {
        grade = "A+";
    } else if (marks >= 75) {
        grade = "A";
    } else if (marks >= 50) {
        grade = "B";
    } else {
        grade = "F";
    }

    string status = (marks >= 35) ? "PASS" : "FAIL";
    cout << "Marks: " << marks << " -> Grade " << grade << " (" << status << ")\\n";
    return 0;
}`,
                        output: `Marks: 84 -> Grade A (PASS)`,
                        dryRun: "Conditions are tested top-to-bottom. The moment <code>marks >= 75</code> evaluates to <code>true</code>, <code>grade</code> becomes <code>\"A\"</code> and all later branches are skipped."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Use the ternary operator to set result to \"Even\" if n % 2 == 0 else \"Odd\":",
                    template: `std::string res = (n % 2 == 0) ___0___ "Even" ___1___ "Odd";`,
                    answers: ["?", ":"],
                    hint: "condition ? true_value : false_value."
                }
            },
            {
                id: "cpp_switch_case",
                title: "Multi-Way Branching with switch, case & break",
                track: "CORE",
                intro: "<code>switch</code> cleanly dispatches fixed integer, character, or enum values—just remember to close every branch with <code>break;</code> to prevent accidental fall-through!",
                sections: [
                    {
                        heading: "Interactive ATM Menu with switch",
                        codeTitle: "switch_demo.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    int choice = 2;

    switch (choice) {
        case 1:
            cout << "Selected: Withdraw Cash\\n";
            break;
        case 2:
            cout << "Selected: Balance Inquiry\\n";
            break;
        case 3:
            cout << "Selected: Mini Statement\\n";
            break;
        default:
            cout << "Invalid option!\\n";
    }
    return 0;
}`,
                        output: `Selected: Balance Inquiry`,
                        dryRun: "Notice <code>switch</code> only works on integral/enum types (<code>int</code>, <code>char</code>, <code>enum class</code>)—you cannot switch directly on a <code>std::string</code> in C++ (use <code>if / else if</code> for strings)."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What happens if you omit 'break;' at the end of case 2 inside a C++ switch statement?",
                    options: [
                        "Compile error",
                        "Execution falls through and also runs case 3!",
                        "The program exits immediately",
                        "It jumps back to case 1"
                    ],
                    correctIndex: 1,
                    explanation: "Without break;, C++ falls straight into the next case body until it hits a break or the closing brace }."
                }
            },
            {
                id: "cpp_loops_flow",
                title: "while, do-while, for, Range-for, break & continue",
                track: "CORE",
                intro: "C++ gives you four loop forms: <code>while</code>, <code>do-while</code> (guaranteed 1 run), classic <code>for</code>, and modern range-based <code>for</code> (C++11+).",
                sections: [
                    {
                        heading: "Sum, Range-Based Loop, continue & break",
                        codeTitle: "loops_demo.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    // 1. Classic for loop: sum 1..5
    int sum = 0;
    for (int i = 1; i <= 5; ++i) {
        sum += i;
    }
    cout << "Sum 1..5 = " << sum << '\\n';

    // 2. Range-based for loop with continue & break
    int nums[] = {10, -5, 20, 0, 30};
    for (int n : nums) {
        if (n < 0) continue;   // Skip negative values
        if (n == 0) break;     // Stop completely at 0
        cout << n << ' ';
    }
    cout << '\\n';
    return 0;
}`,
                        output: `Sum 1..5 = 15
10 20 `,
                        dryRun: "When the range-for hits <code>-5</code>, <code>continue</code> skips printing it. When it hits <code>0</code>, <code>break</code> exits immediately so <code>30</code> is never visited!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Write a C++ range-based for loop to print every int x in array scores:",
                    template: `for (int x ___0___ scores) {
    std::cout << x << '\\n';
}`,
                    answers: [":"],
                    hint: "A single colon separates the element variable from the container."
                }
            },
            {
                id: "cpp_functions_ref",
                title: "Functions, Default Params & Pass by Reference (&)",
                track: "CORE",
                intro: "Passing by <strong>value</strong> sends a copy; passing by <strong>reference (<code>&amp;</code>)</strong> links directly to the caller's variable so you can modify it cleanly—or pass large objects with zero copying via <code>const T&amp;</code>!",
                sections: [
                    {
                        heading: "Swapping Two Variables & Default Tax Rate",
                        codeTitle: "functions_ref.cpp",
                        code: `#include <iostream>
using namespace std;

void swapNums(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

double calcBill(double amount, double taxRate = 0.18) {
    return amount * (1.0 + taxRate);
}

int main() {
    int x = 10, y = 25;
    swapNums(x, y);
    cout << "Swapped: x = " << x << ", y = " << y << '\\n';
    cout << "Bill (default 18%): " << calcBill(1000) << '\\n';
    cout << "Bill (5% GST)     : " << calcBill(1000, 0.05) << '\\n';
    return 0;
}`,
                        output: `Swapped: x = 25, y = 10
Bill (default 18%): 1180
Bill (5% GST)     : 1050`,
                        dryRun: "Without <code>&amp;</code> on <code>int&amp; a, int&amp; b</code>, <code>swapNums</code> would only swap temporary copies and <code>x</code>, <code>y</code> in <code>main()</code> would remain <code>10, 25</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Make addBonus modify the caller's original marks variable by reference:",
                    template: `void addBonus(int___0___ marks) {
    marks += 5;
}`,
                    answers: ["&"],
                    hint: "Ampersand symbol attaches to the parameter type."
                }
            },
            {
                id: "cpp_overloading_recursion",
                title: "Function Overloading & Recursion (Base Cases)",
                track: "CORE",
                intro: "<strong>Function Overloading</strong> lets multiple functions share one clean name with different parameter signatures. <strong>Recursion</strong> lets a function call itself until reaching a stopping <strong>Base Case</strong>.",
                sections: [
                    {
                        heading: "Overloaded area() + Recursive factorial()",
                        codeTitle: "overload_recursion.cpp",
                        code: `#include <iostream>
using namespace std;

int area(int side) { return side * side; }
int area(int len, int wid) { return len * wid; }

long long factorial(int n) {
    if (n <= 1) return 1;        // ✅ Base Case (stops recursion!)
    return n * factorial(n - 1);
}

int main() {
    cout << "Square area    : " << area(6) << '\\n';
    cout << "Rectangle area : " << area(6, 4) << '\\n';
    cout << "5!             : " << factorial(5) << '\\n';
    return 0;
}`,
                        output: `Square area    : 36
Rectangle area : 24
5!             : 120`,
                        dryRun: "The C++ compiler chooses <code>area(int)</code> vs <code>area(int, int)</code> at compile time based on the arguments passed. In <code>factorial(5)</code>, calls unwind cleanly from <code>n == 1</code> back up to <code>120</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Complete the base case so recursive sumTo(n) stops cleanly at 0:",
                    template: `int sumTo(int n) {
    if (n <= ___0___) return 0;
    return n + sumTo(n - ___1___);
}`,
                    answers: ["0", "1"],
                    hint: "Stop at 0; decrement n by 1 each call."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 5: ARRAYS, 2D MATRICES, STRUCTS & ENUMS (LESSONS 21 - 25)
    // =========================================================================
    {
        moduleTitle: "5. Arrays, 2D Matrices, Structs & Enums",
        track: "MEM_ARR",
        lessons: [
            {
                id: "cpp_arrays_basics",
                title: "1D Arrays, Looping & Getting Array Length",
                track: "MEM_ARR",
                intro: "A fixed-size C++ array stores elements of the <strong>same type</strong> side-by-side in memory. Remember: <code>sizeof(arr)</code> gives total <strong>bytes</strong>, not the element count!",
                sections: [
                    {
                        heading: "Computing Exact Array Size & Average Marks",
                        codeTitle: "arrays_demo.cpp",
                        code: `#include <iostream>
#include <iterator>
using namespace std;

int main() {
    int marks[] = {78, 85, 92, 66, 89};  // Size deduced as 5

    int count = sizeof(marks) / sizeof(marks[0]);  // Classic C++ way
    int sum = 0;
    for (int i = 0; i < count; ++i) {
        sum += marks[i];
    }

    cout << "Elements (sizeof)  : " << count << '\\n';
    cout << "Elements (std::size): " << size(marks) << '\\n';
    cout << "Average Marks      : " << (static_cast<double>(sum) / count) << '\\n';
    return 0;
}`,
                        output: `Elements (sizeof)  : 5
Elements (std::size): 5
Average Marks      : 82`,
                        dryRun: "If each <code>int</code> is 4 bytes, <code>sizeof(marks)</code> is <code>20</code> bytes and <code>sizeof(marks[0])</code> is <code>4</code> bytes, so <code>20 / 4 = 5</code> elements. C++17's <code>std::size(marks)</code> (from <code>&lt;iterator&gt;</code>) does this safely in one call!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Calculate the number of elements in array arr using sizeof:",
                    template: `int n = ___0___(arr) / ___1___(arr[0]);`,
                    answers: ["sizeof", "sizeof"],
                    hint: "Divide total array bytes by the byte size of one element."
                }
            },
            {
                id: "cpp_2d_arrays",
                title: "Multidimensional (2D) Arrays & Matrix Traversal",
                track: "MEM_ARR",
                intro: "A 2D array organizes data into rows and columns—perfect for score tables, spreadsheets, images, and game boards.",
                sections: [
                    {
                        heading: "Row-by-Row Sum of a 2×3 Matrix",
                        codeTitle: "matrix_2d.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    int grid[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };

    int total = 0;
    for (int r = 0; r < 2; ++r) {
        int rowSum = 0;
        for (int c = 0; c < 3; ++c) {
            rowSum += grid[r][c];
        }
        cout << "Row " << r << " sum = " << rowSum << '\\n';
        total += rowSum;
    }
    cout << "Grand Total = " << total << '\\n';
    return 0;
}`,
                        output: `Row 0 sum = 6
Row 1 sum = 15
Grand Total = 21`,
                        dryRun: "The outer loop walks each row (<code>r = 0, 1</code>), while the inner loop walks all 3 columns (<code>c = 0, 1, 2</code>) in that row. C++ stores 2D arrays in row-major order, so looping rows outside and columns inside is cache-friendly and fastest!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "In 'int m[3][4];', which expression accesses the element in the 2nd row and 3rd column (using 0-based indexing)?",
                    options: ["m[2][3]", "m[1][2]", "m[3][2]", "m[0][2]"],
                    correctIndex: 1,
                    explanation: "Because indices start at 0, the 2nd row is index 1 and the 3rd column is index 2 -> m[1][2]."
                }
            },
            {
                id: "cpp_structs",
                title: "Structures (struct) — Custom Data Records",
                track: "MEM_ARR",
                intro: "While an array holds values of one type, a <strong><code>struct</code></strong> bundles mixed types (like a student's name, roll number, and marks) into one clean custom type!",
                sections: [
                    {
                        heading: "Defining & Initializing a Student Record",
                        codeTitle: "struct_demo.cpp",
                        code: `#include <iostream>
#include <string>
using namespace std;

struct Student {
    string name;
    int roll;
    double marks;
};  // Always end struct with a semicolon!

int main() {
    Student s1 = {"Sneha", 14, 92.5};
    cout << "Roll " << s1.roll << ": " << s1.name << " (" << s1.marks << "%)\\n";
    return 0;
}`,
                        output: `Roll 14: Sneha (92.5%)`,
                        dryRun: "In C++, a <code>struct</code> is almost identical to a <code>class</code>—the ONLY difference is that <code>struct</code> members are <strong><code>public</code> by default</strong>, while <code>class</code> members are <strong><code>private</code> by default</strong>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Define a structure named Point with two int members x and y:",
                    template: `___0___ Point {
    int x;
    int y;
}___1___`,
                    answers: ["struct", ";"],
                    hint: "Keyword is struct, and the closing brace must end with a semicolon."
                }
            },
            {
                id: "cpp_enum_class",
                title: "Scoped Enumerations (enum class — Modern C++)",
                track: "MEM_ARR",
                intro: "Instead of confusing magic numbers like <code>status = 2</code>, use <strong><code>enum class</code></strong> (C++11+) to give meaningful, type-safe names to fixed states.",
                sections: [
                    {
                        heading: "Tracking Order Status with enum class & switch",
                        codeTitle: "enum_class_demo.cpp",
                        code: `#include <iostream>
using namespace std;

enum class OrderStatus { Pending, Shipped, Delivered };

int main() {
    OrderStatus current = OrderStatus::Shipped;

    switch (current) {
        case OrderStatus::Pending:
            cout << "Order is being packed.\\n";
            break;
        case OrderStatus::Shipped:
            cout << "Order is on the way!\\n";
            break;
        case OrderStatus::Delivered:
            cout << "Order delivered.\\n";
            break;
    }
    return 0;
}`,
                        output: `Order is on the way!`,
                        dryRun: "Unlike legacy C-style <code>enum</code>, <code>enum class</code> scopes names inside <code>OrderStatus::</code> and refuses accidental implicit conversion to <code>int</code>—preventing name clashes and logic bugs!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Why is 'enum class' preferred over plain 'enum' in modern C++?",
                    options: [
                        "enum class runs 10x faster at runtime",
                        "enum class avoids global name clashes and prevents accidental conversion to int",
                        "Plain enum cannot be used in switch statements",
                        "enum class automatically saves to disk"
                    ],
                    correctIndex: 1,
                    explanation: "Scoped enumerations (enum class) keep enumerator names scoped and enforce strong type safety."
                }
            },
            {
                id: "cpp_cstyle_vs_stdarray",
                title: "Modern std::array vs Raw C-Style Arrays",
                track: "MEM_ARR",
                intro: "Modern C++ offers <code>std::array&lt;T, N&gt;</code> (<code>#include &lt;array&gt;</code>)—the exact same zero-overhead speed as a raw C array, but it knows its own <code>.size()</code> and supports bounds-checked <code>.at()</code>!",
                sections: [
                    {
                        heading: "Safe Fixed-Size Container with std::array",
                        codeTitle: "std_array_demo.cpp",
                        code: `#include <iostream>
#include <array>
using namespace std;

int main() {
    array<int, 4> scores = {75, 88, 92, 81};

    cout << "Size : " << scores.size() << '\\n';
    cout << "First: " << scores.front() << " | Last: " << scores.back() << '\\n';
    cout << "Idx 2: " << scores.at(2) << '\\n';
    return 0;
}`,
                        output: `Size : 4
First: 75 | Last: 81
Idx 2: 92`,
                        dryRun: "Unlike raw arrays (which decay to pointers when passed to functions and lose their length), <code>std::array</code> carries its exact size cleanly everywhere."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Declare a std::array of 3 doubles named rates:",
                    template: `std::___0___<double, ___1___> rates = {1.5, 2.5, 3.5};`,
                    answers: ["array", "3"],
                    hint: "std::array<Type, Count>."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 6: REFERENCES, POINTERS & MEMORY MANAGEMENT (LESSONS 26 - 30)
    // =========================================================================
    {
        moduleTitle: "6. References, Pointers & Memory",
        track: "MEM_ARR",
        lessons: [
            {
                id: "cpp_references_addr",
                title: "References (&) & Memory Addresses",
                track: "MEM_ARR",
                intro: "A <strong>Reference</strong> is an alias (second name) bound permanently to an existing variable. Both names refer to the exact same slot in RAM!",
                analogy: "Think of a Reference like a person's nickname: whether you call 'Pradeep' or his nickname, you're talking to the exact same person.",
                sections: [
                    {
                        heading: "Aliasing a Variable & Comparing Addresses",
                        codeTitle: "references_demo.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    int score = 80;
    int& ref = score;    // ref is an alias for score

    ref = 95;            // Modifies score directly!

    cout << "score = " << score << ", ref = " << ref << '\\n';
    cout << boolalpha << "Same memory address? " << (&score == &ref) << '\\n';
    return 0;
}`,
                        output: `score = 95, ref = 95
Same memory address? true`,
                        dryRun: "Notice <code>&amp;</code> has TWO distinct meanings in C++:<br>• In a <strong>declaration</strong> (<code>int&amp; ref</code>): creates a <strong>Reference</strong>.<br>• In an <strong>expression</strong> (<code>&amp;score</code>): returns the <strong>memory address</strong> of <code>score</code>."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which statement is TRUE about a C++ reference (e.g., int& r = x;)?",
                    options: [
                        "A reference can be left uninitialized and assigned later",
                        "A reference can be reassigned to refer to a different variable later",
                        "A reference must be initialized when declared and stays bound to that variable",
                        "A reference can be set to nullptr"
                    ],
                    correctIndex: 2,
                    explanation: "References must be initialized on creation, cannot be null, and cannot be rebound to another variable."
                }
            },
            {
                id: "cpp_pointers_basics",
                title: "Pointers (*), Dereferencing & nullptr",
                track: "MEM_ARR",
                intro: "A <strong>Pointer</strong> stores the memory address of another variable. Unlike references, pointers can be reassigned to point elsewhere—or set to <code>nullptr</code> when pointing to nothing.",
                sections: [
                    {
                        heading: "Storing an Address, Dereferencing & Null Safety",
                        codeTitle: "pointers_demo.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    int value = 42;
    int* ptr = &value;   // Store address of value

    cout << "Before: " << *ptr << '\\n';
    *ptr = 99;           // Dereference: writes 99 into value!
    cout << "After : " << value << '\\n';

    int* emptyPtr = nullptr;  // Always initialize unused pointers to nullptr!
    if (emptyPtr == nullptr) {
        cout << "Safe check: emptyPtr is null (do not dereference).\\n";
    }
    return 0;
}`,
                        output: `Before: 42
After : 99
Safe check: emptyPtr is null (do not dereference).`,
                        dryRun: "Dereferencing a <code>nullptr</code> or uninitialized ('wild') pointer causes <strong>Undefined Behavior</strong> (usually an instant Segmentation Fault crash). Always guard pointers with <code>if (p != nullptr)</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Declare a pointer p holding the address of int x, and initialize an empty pointer q safely:",
                    template: `int x = 10;
int* p = ___0___x;
int* q = ___1___;`,
                    answers: ["&", "nullptr"],
                    hint: "Address-of operator is &; modern C++ null pointer literal is nullptr."
                }
            },
            {
                id: "cpp_pointer_array",
                title: "Pointers, Arrays & Pointer Arithmetic",
                track: "MEM_ARR",
                intro: "In C++, an array's name naturally converts to a pointer to its first element (<code>&amp;arr[0]</code>), and adding <code>1</code> to a pointer automatically advances by the exact byte size of its type!",
                sections: [
                    {
                        heading: "Walking an Array with a Pointer",
                        codeTitle: "pointer_arith.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    int arr[3] = {10, 20, 30};
    int* p = arr;   // Points to arr[0]

    cout << *p << ' ' << *(p + 1) << ' ' << *(p + 2) << '\\n';
    return 0;
}`,
                        output: `10 20 30`,
                        dryRun: "If <code>p</code> holds address <code>1000</code> and <code>sizeof(int) == 4</code>, then <code>p + 1</code> automatically computes address <code>1004</code> (the next <code>int</code>), NOT <code>1001</code>! In fact, <code>arr[i]</code> is literally defined as <code>*(arr + i)</code>."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "If 'int* p' points to arr[0] (where sizeof(int) is 4 bytes), what element does *(p + 2) access?",
                    options: ["arr[1]", "arr[2]", "2 bytes after arr[0]", "arr[8]"],
                    correctIndex: 1,
                    explanation: "Pointer arithmetic scales automatically by sizeof(T), so p + 2 points directly to arr[2]."
                }
            },
            {
                id: "cpp_dynamic_memory",
                title: "Stack vs Heap: new, delete & Avoiding Memory Leaks",
                track: "MEM_ARR",
                intro: "Local variables live on the automatic <strong>Stack</strong> (fast, freed when a function ends). Dynamic objects allocated with <strong><code>new</code></strong> live on the <strong>Heap</strong> until you manually free them with <strong><code>delete</code></strong>!",
                sections: [
                    {
                        heading: "Proper Pairing: new/delete & new[]/delete[]",
                        codeTitle: "heap_demo.cpp",
                        code: `#include <iostream>
using namespace std;

int main() {
    // Single heap object -> pair with delete
    int* single = new int(50);
    cout << "Heap int: " << *single << '\\n';
    delete single;
    single = nullptr;   // Prevents dangling pointer!

    // Dynamic heap array -> MUST pair with delete[]
    int* list = new int[3]{10, 20, 30};
    cout << "Heap arr[2]: " << list[2] << '\\n';
    delete[] list;
    list = nullptr;
    return 0;
}`,
                        output: `Heap int: 50
Heap arr[2]: 30`,
                        dryRun: "Three golden rules of manual heap memory:<br>1. Every <code>new</code> needs exactly one <code>delete</code> (and every <code>new[]</code> needs <code>delete[]</code>).<br>2. Forgetting <code>delete</code> causes a <strong>memory leak</strong>.<br>3. Using memory after <code>delete</code> is a <strong>dangling pointer</strong> bug (set pointer to <code>nullptr</code> right after deleting!)."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Properly free a dynamically allocated array created with 'int* a = new int[5];':",
                    template: `___0___ a;`,
                    answers: ["delete[]"],
                    hint: "Array allocations with new[] must be freed with delete[]."
                }
            },
            {
                id: "cpp_smart_pointers",
                title: "Modern Memory Safety: std::unique_ptr & RAII",
                track: "MEM_ARR",
                intro: "In modern C++ (C++14+), you rarely write raw <code>new</code> or <code>delete</code>! Use <strong>Smart Pointers</strong> from <code>&lt;memory&gt;</code> (<code>std::unique_ptr</code> and <code>std::shared_ptr</code>) to get automatic, leak-free cleanup via <strong>RAII</strong>.",
                sections: [
                    {
                        heading: "Zero-Leak Heap Allocation with std::make_unique",
                        codeTitle: "smart_ptr_demo.cpp",
                        code: `#include <iostream>
#include <memory>
#include <utility>
using namespace std;

int main() {
    auto p1 = make_unique<int>(42);
    cout << "p1 holds: " << *p1 << '\\n';

    // unique_ptr has single ownership -> move (not copy!) to transfer
    auto p2 = move(p1);
    cout << "p2 holds: " << *p2 << '\\n';
    cout << boolalpha << "p1 is now null? " << (p1 == nullptr) << '\\n';
    return 0;  // ✅ p2 automatically frees the int right here!
}`,
                        output: `p1 holds: 42
p2 holds: 42
p1 is now null? true`,
                        dryRun: "<strong>RAII (Resource Acquisition Is Initialization)</strong> means the smart pointer's destructor automatically calls <code>delete</code> the instant <code>p2</code> leaves scope—even if an exception is thrown midway!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Create a leak-safe unique_ptr<int> initialized to 99 using modern C++14 helper:",
                    template: `auto ptr = std::___0___<int>(99);`,
                    answers: ["make_unique"],
                    hint: "Helper function in <memory>: make_unique."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 7: OBJECT-ORIENTED C++ & TEMPLATES (LESSONS 31 - 35)
    // =========================================================================
    {
        moduleTitle: "7. Object-Oriented C++ & Templates",
        track: "OOP_FILES",
        lessons: [
            {
                id: "cpp_oop_classes",
                title: "Classes, Objects & public vs private Access",
                track: "OOP_FILES",
                intro: "A <strong>Class</strong> combines data (member variables) and behavior (member functions) into one clean blueprint. In C++, everything inside a <code>class</code> is <strong><code>private</code> by default</strong> until you write <code>public:</code>.",
                sections: [
                    {
                        heading: "Creating a Student Class & Two Objects",
                        codeTitle: "class_basics.cpp",
                        code: `#include <iostream>
#include <string>
using namespace std;

class Student {
public:
    string name;
    int marks;

    void showReport() const {
        cout << name << ": " << marks
             << (marks >= 35 ? " (Pass)" : " (Fail)") << '\\n';
    }
};

int main() {
    Student s1{"Aarav", 88};
    Student s2{"Riya", 94};
    s1.showReport();
    s2.showReport();
    return 0;
}`,
                        output: `Aarav: 88 (Pass)
Riya: 94 (Pass)`,
                        dryRun: "Marking <code>showReport() const</code> promises the compiler that calling this method will NOT modify the object's fields—allowing it to be called even on <code>const Student</code> objects!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What is the DEFAULT access specifier for members of a C++ 'class' if you don't write one?",
                    options: ["public", "private", "protected", "static"],
                    correctIndex: 1,
                    explanation: "Members of a C++ class default to private (whereas members of a struct default to public)."
                }
            },
            {
                id: "cpp_constructors_dtor",
                title: "Constructors, Member Initializer Lists & Destructors",
                track: "OOP_FILES",
                intro: "A <strong>Constructor</strong> initializes a new object automatically (preferring a <strong>Member Initializer List</strong> <code>: field(val)</code> for efficiency), and a <strong>Destructor</strong> (<code>~ClassName()</code>) cleans up automatically when the object leaves scope.",
                sections: [
                    {
                        heading: "Tracing Constructor & Destructor Lifecycle",
                        codeTitle: "ctor_dtor.cpp",
                        code: `#include <iostream>
#include <string>
using namespace std;

class Session {
    string user;
public:
    Session(string u) : user(u) {   // Member Initializer List
        cout << "[Open] Session for " << user << '\\n';
    }
    ~Session() {                    // Destructor runs automatically!
        cout << "[Close] Session for " << user << '\\n';
    }
};

int main() {
    Session s("Priya");
    cout << "Working inside session...\\n";
    return 0;
}`,
                        output: `[Open] Session for Priya
Working inside session...
[Close] Session for Priya`,
                        dryRun: "Constructors have the exact same name as the class and NO return type (not even <code>void</code>). Destructors add a tilde <code>~</code> prefix, take zero parameters, and run automatically in reverse order when leaving <code>{ }</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Write the destructor name for a class named FileLogger:",
                    template: `class FileLogger {
public:
    ___0___() { /* close file */ }
};`,
                    answers: ["~FileLogger"],
                    hint: "Tilde (~) followed directly by the exact class name."
                }
            },
            {
                id: "cpp_encapsulation_const",
                title: "Encapsulation, Validating Setters & the this Pointer",
                track: "OOP_FILES",
                intro: "<strong>Encapsulation</strong> keeps sensitive data <code>private</code> and forces all updates through validating <code>public</code> methods so objects can never enter a broken state.",
                sections: [
                    {
                        heading: "Protected BankAccount with this Pointer",
                        codeTitle: "encapsulation.cpp",
                        code: `#include <iostream>
using namespace std;

class BankAccount {
private:
    double balance;

public:
    BankAccount(double balance) : balance(balance) {}

    void deposit(double amount) {
        if (amount <= 0) {
            cout << "Rejected: deposit must be positive!\\n";
            return;
        }
        this->balance += amount;   // 'this' points to current object
    }

    double getBalance() const { return balance; }
};

int main() {
    BankAccount acc(1000.0);
    acc.deposit(-200.0);
    acc.deposit(1500.0);
    cout << "Balance: Rs. " << acc.getBalance() << '\\n';
    return 0;
}`,
                        output: `Rejected: deposit must be positive!
Balance: Rs. 2500`,
                        dryRun: "Because <code>balance</code> is <code>private</code>, writing <code>acc.balance = -9999;</code> inside <code>main()</code> is blocked by the compiler. Only validated calls to <code>deposit()</code> can change it!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Mark the getter method as const so it promises not to modify the object:",
                    template: `int getMarks() ___0___ {
    return marks;
}`,
                    answers: ["const"],
                    hint: "Placed right after the parameter parentheses."
                }
            },
            {
                id: "cpp_inheritance_poly",
                title: "Inheritance, virtual, override & Abstract Classes",
                track: "OOP_FILES",
                intro: "<strong>Inheritance</strong> reuses parent code, and <strong><code>virtual</code> + <code>override</code></strong> unlocks runtime polymorphism—so one function can work with any derived shape, payment method, or game enemy seamlessly!",
                sections: [
                    {
                        heading: "Abstract Base Class (Shape) -> Derived Circle & Rectangle",
                        codeTitle: "polymorphism.cpp",
                        code: `#include <iostream>
using namespace std;

class Shape {
public:
    virtual double area() const = 0;  // Pure virtual -> Abstract Class
    virtual ~Shape() = default;       // Always virtual destructor in base!
};

class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double w, double h) : w(w), h(h) {}
    double area() const override { return w * h; }
};

class Square : public Shape {
    double s;
public:
    Square(double s) : s(s) {}
    double area() const override { return s * s; }
};

void printArea(const Shape& sh) {
    cout << "Area = " << sh.area() << '\\n';
}

int main() {
    Rectangle r(6, 4);
    Square sq(5);
    printArea(r);
    printArea(sq);
    return 0;
}`,
                        output: `Area = 24
Area = 25`,
                        dryRun: "Because <code>area()</code> is <code>virtual</code> in <code>Shape</code>, calling <code>sh.area()</code> through a base reference dynamically dispatches to <code>Rectangle::area()</code> or <code>Square::area()</code> at runtime! Using <code>override</code> lets the compiler catch any signature typo immediately."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Make draw() a pure virtual function in base class Drawable:",
                    template: `___0___ void draw() const = ___1___;`,
                    answers: ["virtual", "0"],
                    hint: "virtual keyword at the start, = 0 at the end."
                }
            },
            {
                id: "cpp_templates",
                title: "Generic Programming with Templates",
                track: "OOP_FILES",
                intro: "Why write separate <code>getMax(int, int)</code>, <code>getMax(double, double)</code>, and <code>getMax(string, string)</code> functions when one <strong>Template</strong> works for ALL of them with zero runtime cost?",
                sections: [
                    {
                        heading: "One Template Function for int, double & string",
                        codeTitle: "templates_demo.cpp",
                        code: `#include <iostream>
#include <string>
using namespace std;

template <typename T>
T getMax(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    cout << "Max int   : " << getMax(14, 29) << '\\n';
    cout << "Max double: " << getMax(7.8, 3.2) << '\\n';
    cout << "Max string: " << getMax(string("Apple"), string("Mango")) << '\\n';
    return 0;
}`,
                        output: `Max int   : 29
Max double: 7.8
Max string: Mango`,
                        dryRun: "At compile time, C++ automatically stamps out specialized machine code for <code>getMax&lt;int&gt;</code>, <code>getMax&lt;double&gt;</code>, and <code>getMax&lt;string&gt;</code>—giving full type safety AND native speed!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Complete the generic function template header:",
                    template: `___0___ <___1___ T>
T addVals(T a, T b) { return a + b; }`,
                    answers: ["template", "typename"],
                    hint: "template <typename T> (class T is also valid, typename is standard)."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 8: EXCEPTIONS, FILE I/O & MODERN STL (LESSONS 36 - 40)
    // =========================================================================
    {
        moduleTitle: "8. Exceptions, Files & Modern STL",
        track: "STL_MOD",
        lessons: [
            {
                id: "cpp_exceptions",
                title: "Exception Handling: try, throw & catch",
                track: "STL_MOD",
                intro: "Exceptions separate clean happy-path logic from error handling—letting you <code>throw</code> standard exception objects (like <code>std::runtime_error</code>) and <code>catch</code> them gracefully by <code>const</code> reference.",
                sections: [
                    {
                        heading: "Safe Bill Splitter with std::runtime_error",
                        codeTitle: "exceptions_demo.cpp",
                        code: `#include <iostream>
#include <stdexcept>
using namespace std;

double splitBill(double total, int people) {
    if (people <= 0) {
        throw runtime_error("People count must be greater than 0!");
    }
    return total / people;
}

int main() {
    try {
        cout << "4 people: Rs. " << splitBill(1000.0, 4) << '\\n';
        cout << "0 people: Rs. " << splitBill(1000.0, 0) << '\\n';
    } catch (const exception& e) {
        cout << "Caught Error: " << e.what() << '\\n';
    }
    return 0;
}`,
                        output: `4 people: Rs. 250
Caught Error: People count must be greater than 0!`,
                        dryRun: "Always catch exceptions by <strong><code>const</code> reference</strong> (<code>const std::exception&amp; e</code>) to avoid object slicing and unnecessary copying, and call <code>e.what()</code> to inspect the message!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Signal an error with throw and catch it cleanly in C++:",
                    template: `try {
    ___0___ std::runtime_error("Invalid age");
} ___1___ (const std::exception& e) {
    std::cout << e.what() << '\\n';
}`,
                    answers: ["throw", "catch"],
                    hint: "C++ uses throw to raise an exception and catch to handle it."
                }
            },
            {
                id: "cpp_file_io",
                title: "File Handling (<fstream>): Write, Append & Read",
                track: "STL_MOD",
                intro: "The <code>&lt;fstream&gt;</code> header uses the exact same <code>&lt;&lt;</code> and <code>getline()</code> syntax you already know from <code>cout</code>/<code>cin</code>—except reading and writing straight to files on disk!",
                sections: [
                    {
                        heading: "Writing, Appending (ios::app) & Reading Line-by-Line",
                        codeTitle: "file_io_demo.cpp",
                        code: `#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    // 1. Write new file (creates or overwrites)
    {
        ofstream out("notes.txt");
        out << "Line 1: C++ File Streams\\n";
    }  // Automatically closed by RAII when leaving block!

    // 2. Append safely without erasing existing lines
    {
        ofstream app("notes.txt", ios::app);
        app << "Line 2: Saved safely!\\n";
    }

    // 3. Read back line by line
    ifstream in("notes.txt");
    string line;
    while (getline(in, line)) {
        cout << line << '\\n';
    }
    return 0;
}`,
                        output: `Line 1: C++ File Streams
Line 2: Saved safely!`,
                        dryRun: "<code>ofstream</code> = <strong>o</strong>utput file stream (writing); <code>ifstream</code> = <strong>i</strong>nput file stream (reading); <code>fstream</code> = both. Wrapping each stream in a block closes it automatically via RAII!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which flag opens an std::ofstream in APPEND mode so existing file contents are NOT erased?",
                    options: ["std::ios::in", "std::ios::trunc", "std::ios::app", "std::ios::binary"],
                    correctIndex: 2,
                    explanation: "std::ios::app opens the file for appending at the end without overwriting previous data."
                }
            },
            {
                id: "cpp_stl_vector",
                title: "STL std::vector — The Modern Dynamic Array",
                track: "STL_MOD",
                intro: "<code>std::vector&lt;T&gt;</code> is the #1 most important container in C++: it grows automatically in contiguous memory, never leaks, and works seamlessly with range-for loops and STL algorithms!",
                sections: [
                    {
                        heading: "push_back, pop_back, .size() & .at()",
                        codeTitle: "vector_demo.cpp",
                        code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {10, 20, 30};
    nums.push_back(40);    // Grows to {10, 20, 30, 40}
    nums.push_back(50);
    nums.pop_back();       // Removes last item (50)

    cout << "Size : " << nums.size() << '\\n';
    cout << "At(2): " << nums.at(2) << '\\n';
    cout << "Items: ";
    for (int x : nums) {
        cout << x << ' ';
    }
    cout << '\\n';
    return 0;
}`,
                        output: `Size : 4
At(2): 30
Items: 10 20 30 40 `,
                        dryRun: "Always prefer <code>std::vector</code> over raw <code>new[]</code> arrays—it handles resizing and freeing memory automatically and runs just as fast!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Append the number 99 to the end of vector<int> scores:",
                    template: `scores.___0___(99);`,
                    answers: ["push_back"],
                    hint: "Method name with underscore: push_back."
                }
            },
            {
                id: "cpp_stl_map_set",
                title: "STL map, set & stack — Fast Dictionaries & Unique Sets",
                track: "STL_MOD",
                intro: "Instead of coding hash tables, balanced trees, and stacks from scratch, the C++ STL ships battle-tested <code>std::map</code>, <code>std::unordered_map</code>, <code>std::set</code>, <code>std::stack</code>, and <code>std::queue</code>!",
                sections: [
                    {
                        heading: "Word Frequency Counter (map), Unique Set & LIFO Stack",
                        codeTitle: "stl_containers.cpp",
                        code: `#include <iostream>
#include <map>
#include <set>
#include <stack>
#include <string>
#include <vector>
using namespace std;

int main() {
    // 1. std::map keeps keys sorted alphabetically
    vector<string> words = {"cpp", "java", "cpp", "sql", "cpp"};
    map<string, int> freq;
    for (const auto& w : words) freq[w]++;

    cout << "Word Counts:";
    for (const auto& [word, count] : freq) {   // C++17 Structured Bindings!
        cout << ' ' << word << '=' << count;
    }
    cout << '\\n';

    // 2. std::set stores strictly unique sorted items
    set<int> rolls = {104, 101, 104, 102};
    cout << "Unique rolls count: " << rolls.size() << '\\n';

    // 3. std::stack (Last-In, First-Out)
    stack<int> st;
    st.push(10); st.push(20);
    cout << "Stack top: " << st.top() << '\\n';
    return 0;
}`,
                        output: `Word Counts: cpp=3 java=1 sql=1
Unique rolls count: 3
Stack top: 20`,
                        dryRun: "• Use <code>std::map</code> when you want keys kept sorted (O(log n)).<br>• Use <code>std::unordered_map</code> when you want maximum O(1) average lookup speed.<br>• Notice C++17's super clean <code>for (const auto&amp; [word, count] : freq)</code> structured binding!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which STL container automatically stores ONLY unique elements in sorted order?",
                    options: ["std::vector", "std::set", "std::stack", "std::queue"],
                    correctIndex: 1,
                    explanation: "std::set automatically deduplicates elements and maintains them in sorted ascending order."
                }
            },
            {
                id: "cpp_stl_algo_lambda",
                title: "STL <algorithm> (sort, binary_search), Lambdas & Mastery Roadmap",
                track: "STL_MOD",
                intro: "Combine <code>&lt;algorithm&gt;</code> with <strong>C++11 Lambdas</strong> to sort, search, reverse, and count data cleanly in a single line—the secret weapon of pro C++ engineers and competitive programmers!",
                sections: [
                    {
                        heading: "Sorting Descending with a Lambda + Binary Search",
                        codeTitle: "stl_algorithms.cpp",
                        code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> scores = {72, 95, 64, 88, 91};

    // 1. Sort ascending -> required before binary_search!
    sort(scores.begin(), scores.end());
    bool found88 = binary_search(scores.begin(), scores.end(), 88);
    cout << boolalpha << "Found 88? " << found88 << '\\n';

    // 2. Sort descending using an inline C++ Lambda
    sort(scores.begin(), scores.end(), [](int a, int b) {
        return a > b;
    });

    cout << "Top to Bottom: ";
    for (int s : scores) cout << s << ' ';
    cout << '\\n';
    return 0;
}`,
                        output: `Found 88? true
Top to Bottom: 95 91 88 72 64 `,
                        dryRun: "A C++ lambda starts with capture brackets <code>[]</code>, followed by parameters <code>(int a, int b)</code> and body <code>{ return a &gt; b; }</code>. Remember: <code>std::binary_search</code> runs in lightning-fast O(log n), but ONLY works on an already-sorted range!"
                    },
                    {
                        heading: "🎓 Your C++ Developer Mastery Roadmap",
                        bullets: [
                            "<strong>Core Fluency:</strong> ISO <code>int main()</code>, <code>'\\n'</code> vs <code>endl</code>, <code>static_cast</code>, <code>getline(cin &gt;&gt; ws, s)</code>, pass-by-reference (<code>const T&amp;</code>), and recursion.",
                            "<strong>Memory &amp; OOP Mastery:</strong> References vs Pointers, <code>nullptr</code> safety, RAII &amp; <code>std::unique_ptr</code>, <code>const</code> getters, <code>virtual</code>/<code>override</code> polymorphism, and Templates.",
                            "<strong>Next Career Tracks:</strong> <strong>DSA &amp; Competitive Programming</strong> (STL <code>vector</code>/<code>unordered_map</code>/<code>priority_queue</code>), <strong>Game Development</strong> (Unreal Engine 5 / SDL / SFML), or <strong>Systems &amp; Embedded Engineering</strong>!"
                        ]
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Sort a vector<int> named v in ascending order using STL <algorithm>:",
                    template: `std::___0___(v.___1___(), v.end());`,
                    answers: ["sort", "begin"],
                    hint: "std::sort(v.begin(), v.end());"
                }
            }
        ]
    }
];
