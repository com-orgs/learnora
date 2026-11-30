/* Learnora random-quiz bank: Python for Kids: Your First Program.
   24 items: 8 easy, 8 medium, 8 hard. Every program was run in Python 3 and every calculation recomputed; 0 failed. */
(function () {
  "use strict";
  var bank = {
    slug: "computer-science-python-first-program",
    title: "Python for Kids: Your First Program",
    items: [
  {
    "id": "fp-01",
    "type": "mcq",
    "difficulty": 1,
    "topic": "print-basics",
    "prompt": "What does print(\"Hello\") show on the screen?",
    "options": [
      "Hello",
      "\"Hello\"",
      "Nothing",
      "An error"
    ],
    "correct": 0,
    "explanation": "print() shows the text inside the quotes, without the quotes.",
    "workedSolution": "print(\"Hello\") shows: Hello. The quotation marks mark the text; they are not printed."
  },
  {
    "id": "fp-02",
    "type": "numeric",
    "difficulty": 1,
    "topic": "print-calculations",
    "prompt": "What does print(6 + 5) show? Give the number.",
    "correctValue": 11,
    "tolerance": 0,
    "explanation": "Python works out the calculation before printing.",
    "workedSolution": "6 + 5 = 11, so print(6 + 5) shows 11."
  },
  {
    "id": "fp-03",
    "type": "truefalse",
    "difficulty": 1,
    "topic": "print-basics",
    "prompt": "The quotation marks around text are printed on the screen.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1,
    "explanation": "The quotes mark where the text starts and ends; only the text inside is printed.",
    "workedSolution": "False. print(\"Hi\") shows Hi, with no quotation marks."
  },
  {
    "id": "fp-04",
    "type": "mcq",
    "difficulty": 1,
    "topic": "install-idle",
    "prompt": "Which program is Python's built-in editor?",
    "options": [
      "IDLE",
      "Word",
      "Paint",
      "Chrome"
    ],
    "correct": 0,
    "explanation": "IDLE comes with Python and has a Shell and an editor.",
    "workedSolution": "IDLE is Python's Integrated Development and Learning Environment."
  },
  {
    "id": "fp-05",
    "type": "mcq",
    "difficulty": 1,
    "topic": "saving-programs",
    "prompt": "How do you run a saved program in IDLE?",
    "options": [
      "Press F5 or choose Run, then Run Module",
      "Close the window",
      "Delete the file",
      "Rename it to .txt"
    ],
    "correct": 0,
    "explanation": "F5 runs the saved file and shows the output in the Shell.",
    "workedSolution": "Press F5 (or Run, then Run Module) to run the saved .py file."
  },
  {
    "id": "fp-06",
    "type": "numeric",
    "difficulty": 1,
    "topic": "print-calculations",
    "prompt": "What does print(9 - 4) show? Give the number.",
    "correctValue": 5,
    "tolerance": 0,
    "explanation": "Python subtracts before printing.",
    "workedSolution": "9 − 4 = 5, so print(9 - 4) shows 5."
  },
  {
    "id": "fp-07",
    "type": "errorspot",
    "difficulty": 1,
    "topic": "errors",
    "prompt": "A student writes three lines. Which line is wrong? Line 1: print(\"Hello\") Line 2: Print(\"Goodbye\") Line 3: print(\"See you\")",
    "steps": [
      "Line 1: print(\"Hello\")",
      "Line 2: Print(\"Goodbye\")",
      "Line 3: print(\"See you\")"
    ],
    "options": [
      "Line 1",
      "Line 2",
      "Line 3",
      "No mistake"
    ],
    "correct": 1,
    "explanation": "Python is case-sensitive: Print with a capital P is not defined.",
    "workedSolution": "Line 2 is wrong. Use lowercase print: print(\"Goodbye\"). The error is a NameError."
  },
  {
    "id": "fp-08",
    "type": "mcq",
    "difficulty": 1,
    "topic": "print-basics",
    "prompt": "What does print(\"I am\", 10, \"years old.\") show?",
    "options": [
      "I am 10 years old.",
      "I am,10,years old.",
      "I am10years old.",
      "An error"
    ],
    "correct": 0,
    "explanation": "Commas separate items and Python puts one space between them.",
    "workedSolution": "print(\"I am\", 10, \"years old.\") shows: I am 10 years old."
  },
  {
    "id": "fp-09",
    "type": "numeric",
    "difficulty": 2,
    "topic": "print-calculations",
    "prompt": "What does print(7 * 6) show? Give the number.",
    "correctValue": 42,
    "tolerance": 0,
    "explanation": "Python multiplies before printing.",
    "workedSolution": "7 × 6 = 42, so print(7 * 6) shows 42."
  },
  {
    "id": "fp-10",
    "type": "mcq",
    "difficulty": 2,
    "topic": "print-basics",
    "prompt": "What does print(\"5\" + \"6\") show?",
    "options": [
      "11",
      "56",
      "5 6",
      "An error"
    ],
    "correct": 1,
    "explanation": "Quotes make them text, so + joins the two pieces of text.",
    "workedSolution": "print(\"5\" + \"6\") shows 56. To add numbers, leave the quotes off: print(5 + 6) shows 11."
  },
  {
    "id": "fp-11",
    "type": "errorspot",
    "difficulty": 2,
    "topic": "errors",
    "prompt": "A student writes three lines. Which line is wrong? Line 1: print(\"One\") Line 2: print(\"Two\" Line 3: print(\"Three\")",
    "steps": [
      "Line 1: print(\"One\")",
      "Line 2: print(\"Two\"",
      "Line 3: print(\"Three\")"
    ],
    "options": [
      "Line 1",
      "Line 2",
      "Line 3",
      "No mistake"
    ],
    "correct": 1,
    "explanation": "Line 2 is missing its closing bracket, which gives a SyntaxError.",
    "workedSolution": "Line 2 is wrong. It should be print(\"Two\") — every opening bracket needs a closing bracket."
  },
  {
    "id": "fp-12",
    "type": "numeric",
    "difficulty": 2,
    "topic": "print-calculations",
    "prompt": "What does print(20 / 4) show? Give the number.",
    "correctValue": 5.0,
    "tolerance": 0,
    "explanation": "Division with / always gives a decimal answer in Python.",
    "workedSolution": "20 ÷ 4 = 5, and / gives a float, so print(20 / 4) shows 5.0."
  },
  {
    "id": "fp-13",
    "type": "ordering",
    "difficulty": 2,
    "topic": "saving-programs",
    "prompt": "Put these steps in order to run your first saved program.",
    "correctOrder": [
      "Open a new file in IDLE and type the program",
      "Save the file with a name ending in .py",
      "Press F5 to run it",
      "Read the output in the Shell"
    ],
    "explanation": "Write, save, run, then read the output.",
    "workedSolution": "1. Type the program in a new file. 2. Save it as a .py file. 3. Press F5. 4. Read the output in the Shell."
  },
  {
    "id": "fp-14",
    "type": "truefalse",
    "difficulty": 2,
    "topic": "errors",
    "prompt": "A SyntaxError means the code is not written in a way Python can read.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0,
    "explanation": "A syntax error is a mistake in how the code is written, such as a missing quote.",
    "workedSolution": "True. A missing quotation mark or bracket gives a SyntaxError."
  },
  {
    "id": "fp-15",
    "type": "mcq",
    "difficulty": 2,
    "topic": "print-calculations",
    "prompt": "What does print(2 * 3 + 1) show?",
    "options": [
      "7",
      "8",
      "9",
      "6"
    ],
    "correct": 0,
    "explanation": "Multiplication happens before addition.",
    "workedSolution": "2 × 3 = 6, then 6 + 1 = 7, so print(2 * 3 + 1) shows 7."
  },
  {
    "id": "fp-16",
    "type": "matching",
    "difficulty": 2,
    "topic": "install-idle",
    "prompt": "Match each part of IDLE to what it does.",
    "pairs": [
      [
        "Shell",
        "Try one line at a time and see the answer straight away"
      ],
      [
        "Editor",
        "Write a whole program and save it as a file"
      ],
      [
        "F5",
        "Run the saved program"
      ],
      [
        "Prompt >>>",
        "Shows Python is ready for your instruction"
      ]
    ],
    "explanation": "The Shell is for trying things; the editor is for keeping a program.",
    "workedSolution": "Shell: try one line. Editor: write and save a program. F5: run it. The >>> prompt: Python is ready."
  },
  {
    "id": "fp-17",
    "type": "numeric",
    "difficulty": 3,
    "topic": "print-calculations",
    "prompt": "What does print(100 - 37) show? Give the number.",
    "correctValue": 63,
    "tolerance": 0,
    "explanation": "Python subtracts before printing.",
    "workedSolution": "100 − 37 = 63, so print(100 - 37) shows 63."
  },
  {
    "id": "fp-18",
    "type": "errorspot",
    "difficulty": 3,
    "topic": "errors",
    "prompt": "A student writes three lines. Which line is wrong? Line 1: print(\"Total:\", 10 + 5) Line 2: print(\"Change:\", 20 - 13) Line 3: print(\"Double:\", \"4\" * 2)",
    "steps": [
      "Line 1: print(\"Total:\", 10 + 5)",
      "Line 2: print(\"Change:\", 20 - 13)",
      "Line 3: print(\"Double:\", \"4\" * 2)"
    ],
    "options": [
      "Line 1",
      "Line 2",
      "Line 3",
      "No mistake"
    ],
    "correct": 3,
    "explanation": "All three lines are correct: \"4\" * 2 repeats the text to give 44, which is valid Python.",
    "workedSolution": "No mistake. Line 1 shows Total: 15, line 2 shows Change: 7, and line 3 shows Double: 44."
  },
  {
    "id": "fp-19",
    "type": "numeric",
    "difficulty": 3,
    "topic": "print-calculations",
    "prompt": "What does print((1 + 2) * 3) show? Give the number.",
    "correctValue": 9,
    "tolerance": 0,
    "explanation": "Brackets are worked out first.",
    "workedSolution": "1 + 2 = 3, then 3 × 3 = 9, so print((1 + 2) * 3) shows 9."
  },
  {
    "id": "fp-20",
    "type": "mcq",
    "difficulty": 3,
    "topic": "errors",
    "prompt": "What error does print(\"Hello) give?",
    "options": [
      "SyntaxError, because the closing quote is missing",
      "NameError, because print is not defined",
      "No error — it prints Hello",
      "ValueError, because Hello is not a number"
    ],
    "correct": 0,
    "explanation": "A missing closing quote is a syntax error.",
    "workedSolution": "print(\"Hello) gives SyntaxError: unterminated string literal. Add the closing quote."
  },
  {
    "id": "fp-21",
    "type": "ordering",
    "difficulty": 3,
    "topic": "errors",
    "prompt": "Put these steps in order to fix an error message.",
    "correctOrder": [
      "Read the last line of the error message",
      "Find the line number it points to",
      "Check that line for a missing quote, bracket or capital letter",
      "Fix it, save, and run the program again"
    ],
    "explanation": "Read the message first, then look at the line it points to.",
    "workedSolution": "1. Read the last line. 2. Find the line number. 3. Check for a missing quote, bracket or capital letter. 4. Fix it, save and run again."
  },
  {
    "id": "fp-22",
    "type": "truefalse",
    "difficulty": 3,
    "topic": "saving-programs",
    "prompt": "A program typed only in the Shell is saved automatically when you close IDLE.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1,
    "explanation": "The Shell does not save your work; write the program in the editor and save it as a .py file.",
    "workedSolution": "False. To keep a program, write it in an editor window and save it as a .py file."
  },
  {
    "id": "fp-23",
    "type": "numeric",
    "difficulty": 3,
    "topic": "print-calculations",
    "prompt": "What does print(3 * 4 - 2) show? Give the number.",
    "correctValue": 10,
    "tolerance": 0,
    "explanation": "Multiplication happens before subtraction.",
    "workedSolution": "3 × 4 = 12, then 12 − 2 = 10, so print(3 * 4 - 2) shows 10."
  },
  {
    "id": "fp-24",
    "type": "mcq",
    "difficulty": 3,
    "topic": "print-basics",
    "prompt": "Sara wants to print: Cats and dogs. Which line works?",
    "options": [
      "print(\"Cats\", \"and\", \"dogs\")",
      "print(Cats and dogs)",
      "print(\"Cats\" \"and\" \"dogs\")",
      "print(\"Cats\", \"and\", \"dogs\""
    ],
    "correct": 0,
    "explanation": "Commas separate the items and Python puts a space between them; text needs quotes and the bracket must close.",
    "workedSolution": "print(\"Cats\", \"and\", \"dogs\") shows: Cats and dogs. The second option has no quotes, the third joins the words with no spaces (Catsanddogs), and the fourth is missing its closing bracket."
  }
]
  };
  if (typeof window !== "undefined") { window.LEARNORA_QUIZ_BANK = bank; }
  if (typeof module !== "undefined" && module.exports) { module.exports = bank; }
})();
