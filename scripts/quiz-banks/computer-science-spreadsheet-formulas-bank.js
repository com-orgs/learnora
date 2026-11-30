/* Learnora random-quiz bank: Spreadsheet Formulas for Beginners.
   24 items: 8 easy, 8 medium, 8 hard. Every answer was recomputed independently. */
(function () {
  "use strict";
  var bank = {
    slug: "computer-science-spreadsheet-formulas",
    title: "Spreadsheet Formulas for Beginners",
    items: [
  {
    "id": "sf-01",
    "type": "mcq",
    "difficulty": 1,
    "topic": "basics",
    "prompt": "What must every spreadsheet formula start with?",
    "explanation": "The = tells the spreadsheet to calculate.",
    "workedSolution": "Every formula starts with =. Without it the entry is plain text.",
    "options": [
      "A plus sign +",
      "An equals sign =",
      "A dollar sign $",
      "A hash sign #"
    ],
    "correct": 1
  },
  {
    "id": "sf-02",
    "type": "mcq",
    "difficulty": 1,
    "topic": "sum",
    "prompt": "What does =SUM(B2:B6) do?",
    "explanation": "SUM adds a range.",
    "workedSolution": "The colon means from B2 through B6 — all five cells are added.",
    "options": [
      "Adds the numbers in cells B2 to B6",
      "Counts how many cells there are",
      "Finds the biggest number",
      "Finds the average"
    ],
    "correct": 0
  },
  {
    "id": "sf-03",
    "type": "numeric",
    "difficulty": 1,
    "topic": "sum",
    "prompt": "Numbers in B2:B6 are 5, 7, 3, 9, 6. What is =SUM(B2:B6)?",
    "explanation": "Add the five numbers.",
    "workedSolution": "5 + 7 + 3 + 9 + 6 = 30.",
    "correctValue": 30,
    "tolerance": 0
  },
  {
    "id": "sf-04",
    "type": "truefalse",
    "difficulty": 1,
    "topic": "live-formulas",
    "prompt": "If you change a number inside a SUM range, the total updates by itself.",
    "explanation": "Formulas are live and recalculate when their cells change.",
    "workedSolution": "Change a number in B2:B6 and =SUM(B2:B6) updates at once.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0
  },
  {
    "id": "sf-05",
    "type": "mcq",
    "difficulty": 1,
    "topic": "average",
    "prompt": "What does =AVERAGE(B2:B6) do?",
    "explanation": "AVERAGE adds the numbers and divides by how many there are.",
    "workedSolution": "For 8, 6, 9, 7, 10 the average is 40 ÷ 5 = 8.",
    "options": [
      "Adds the numbers",
      "Finds the mean of the numbers",
      "Finds the smallest number",
      "Counts the numbers"
    ],
    "correct": 1
  },
  {
    "id": "sf-06",
    "type": "mcq",
    "difficulty": 1,
    "topic": "max-min",
    "prompt": "Which formula finds the largest value in B2:B6?",
    "explanation": "MAX returns the largest value; MIN the smallest.",
    "workedSolution": "=MAX(B2:B6) gives the largest value in the range.",
    "options": [
      "=MIN(B2:B6)",
      "=MAX(B2:B6)",
      "=SUM(B2:B6)",
      "=COUNT(B2:B6)"
    ],
    "correct": 1
  },
  {
    "id": "sf-07",
    "type": "numeric",
    "difficulty": 1,
    "topic": "average",
    "prompt": "Scores 8, 6, 9, 7, 10 are in B2:B6. What is =AVERAGE(B2:B6)?",
    "explanation": "Total 40 divided by 5 scores.",
    "workedSolution": "8 + 6 + 9 + 7 + 10 = 40. 40 ÷ 5 = 8.",
    "correctValue": 8,
    "tolerance": 0
  },
  {
    "id": "sf-08",
    "type": "matching",
    "difficulty": 1,
    "topic": "functions",
    "prompt": "Match each function to what it does.",
    "explanation": "Each function has one job.",
    "workedSolution": "SUM adds, AVERAGE finds the mean, MAX finds the largest, MIN finds the smallest.",
    "pairs": [
      [
        "SUM",
        "Adds a range of numbers"
      ],
      [
        "AVERAGE",
        "Finds the mean of a range"
      ],
      [
        "MAX",
        "Finds the largest value"
      ],
      [
        "MIN",
        "Finds the smallest value"
      ]
    ]
  },
  {
    "id": "sf-09",
    "type": "numeric",
    "difficulty": 2,
    "topic": "sum",
    "prompt": "Costs in B2:B6 are 12, 18, 9, 6, 15. What is =SUM(B2:B6)?",
    "explanation": "Add the five costs.",
    "workedSolution": "12 + 18 + 9 + 6 + 15 = 60.",
    "correctValue": 60,
    "tolerance": 0
  },
  {
    "id": "sf-10",
    "type": "numeric",
    "difficulty": 2,
    "topic": "average",
    "prompt": "Costs 12, 18, 9, 6, 15 are in B2:B6. What is =AVERAGE(B2:B6)?",
    "explanation": "Total 60 divided by 5 items.",
    "workedSolution": "60 ÷ 5 = 12.",
    "correctValue": 12,
    "tolerance": 0
  },
  {
    "id": "sf-11",
    "type": "numeric",
    "difficulty": 2,
    "topic": "max-min",
    "prompt": "Times in B2:B6 are 14, 11, 16, 12, 13 seconds. What is =MAX(B2:B6)?",
    "explanation": "MAX is the largest value in the range.",
    "workedSolution": "The largest of 14, 11, 16, 12, 13 is 16.",
    "correctValue": 16,
    "tolerance": 0
  },
  {
    "id": "sf-12",
    "type": "errorspot",
    "difficulty": 2,
    "topic": "ranges",
    "prompt": "A pupil types =SUM(B2:B5) for five costs in rows 2 to 6 and gets 45, but the hand total is 60. What is wrong?",
    "explanation": "The range stops one row short and misses the last item.",
    "workedSolution": "Step 2 is wrong. The correct range is B2:B6, giving 60.",
    "steps": [
      "Step 1: The formula starts with =.",
      "Step 2: The range is B2:B5.",
      "Step 3: The function is SUM."
    ],
    "options": [
      "Step 1",
      "Step 2",
      "Step 3",
      "No mistake"
    ],
    "correct": 1
  },
  {
    "id": "sf-13",
    "type": "mcq",
    "difficulty": 2,
    "topic": "updating",
    "prompt": "Snacks rise from 15 to 20 in a budget with total 60. What is the new total?",
    "explanation": "The total rises by the same 5 pounds.",
    "workedSolution": "New total = 12 + 18 + 9 + 6 + 20 = 65.",
    "options": [
      "60",
      "63",
      "65",
      "70"
    ],
    "correct": 2
  },
  {
    "id": "sf-14",
    "type": "mcq",
    "difficulty": 2,
    "topic": "errors",
    "prompt": "A cell shows SUM(B2:B6) as plain text. What is wrong?",
    "explanation": "Without =, the spreadsheet treats the entry as text.",
    "workedSolution": "Type =SUM(B2:B6) with the equals sign first.",
    "options": [
      "The range is wrong",
      "The equals sign is missing",
      "The numbers are text",
      "The function is wrong"
    ],
    "correct": 1
  },
  {
    "id": "sf-15",
    "type": "ordering",
    "difficulty": 2,
    "topic": "checking",
    "prompt": "Put these checking steps in order after writing a formula.",
    "explanation": "Check the formula, the range, the answer, then the live update.",
    "workedSolution": "First the =, then the range, then a hand check, then a live-update test.",
    "correctOrder": [
      "Check the formula starts with =",
      "Check the range covers the right cells",
      "Check the answer by hand",
      "Change one input and watch the total move"
    ]
  },
  {
    "id": "sf-16",
    "type": "truefalse",
    "difficulty": 2,
    "topic": "average-check",
    "prompt": "The average of a set of numbers must always sit between its MIN and its MAX.",
    "explanation": "The mean cannot be bigger than the biggest value or smaller than the smallest.",
    "workedSolution": "If AVERAGE is outside MIN to MAX, a range is wrong.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0
  },
  {
    "id": "sf-17",
    "type": "numeric",
    "difficulty": 3,
    "topic": "budget",
    "prompt": "A club budget lists 20, 15, 10, 25 and 30. The 30-pound item rises to 45. What is the new total?",
    "explanation": "Add the new list.",
    "workedSolution": "20 + 15 + 10 + 25 + 45 = 115.",
    "correctValue": 115,
    "tolerance": 0
  },
  {
    "id": "sf-18",
    "type": "numeric",
    "difficulty": 3,
    "topic": "budget",
    "prompt": "Five items cost 20, 15, 10, 25 and 45. What is their average cost?",
    "explanation": "Total 115 divided by 5 items.",
    "workedSolution": "115 ÷ 5 = 23.",
    "correctValue": 23,
    "tolerance": 0
  },
  {
    "id": "sf-19",
    "type": "numeric",
    "difficulty": 3,
    "topic": "word-problem",
    "prompt": "A tuck shop sells 23, 31, 27, 19 and 25 items over five days. What is the week's total?",
    "explanation": "Add the five daily totals.",
    "workedSolution": "23 + 31 + 27 + 19 + 25 = 125.",
    "correctValue": 125,
    "tolerance": 0
  },
  {
    "id": "sf-20",
    "type": "numeric",
    "difficulty": 3,
    "topic": "word-problem",
    "prompt": "A class reads 14, 18, 12, 20 and 16 pages a day for five days. What is the daily average?",
    "explanation": "Total 80 pages divided by 5 days.",
    "workedSolution": "14 + 18 + 12 + 20 + 16 = 80. 80 ÷ 5 = 16.",
    "correctValue": 16,
    "tolerance": 0
  },
  {
    "id": "sf-21",
    "type": "errorspot",
    "difficulty": 3,
    "topic": "copying",
    "prompt": "A teacher copies =AVERAGE(B2:B6) from B7 to C7, but C7 still shows the average of column B. What went wrong?",
    "explanation": "A copied formula should adjust its references to the new column.",
    "workedSolution": "Step 2 is wrong. C7 should hold =AVERAGE(C2:C6). Always read the formula bar after copying.",
    "steps": [
      "Step 1: The formula was copied to C7.",
      "Step 2: The copied formula still says B2:B6.",
      "Step 3: The numbers in column C were typed as numbers."
    ],
    "options": [
      "Step 1",
      "Step 2",
      "Step 3",
      "No mistake"
    ],
    "correct": 1
  },
  {
    "id": "sf-22",
    "type": "mcq",
    "difficulty": 3,
    "topic": "text-numbers",
    "prompt": "Why is typing “12 pounds” into a cell a problem for SUM?",
    "explanation": "SUM adds numbers only and silently skips text.",
    "workedSolution": "Type the number 12 on its own and put the unit in the heading.",
    "options": [
      "SUM adds it twice",
      "SUM ignores text, so the total comes out too small",
      "The spreadsheet deletes the cell",
      "SUM turns it into 120"
    ],
    "correct": 1
  },
  {
    "id": "sf-23",
    "type": "matching",
    "difficulty": 3,
    "topic": "errors",
    "prompt": "Match each error message to its likely cause.",
    "explanation": "Each error message is a clue.",
    "workedSolution": "#DIV/0! is division by zero, #VALUE! is text instead of a number, #REF! is a deleted cell, #NAME? is a misspelling.",
    "pairs": [
      [
        "#DIV/0!",
        "Dividing by zero or averaging an empty range"
      ],
      [
        "#VALUE!",
        "Text where a number was expected"
      ],
      [
        "#REF!",
        "A formula points at a deleted cell"
      ],
      [
        "#NAME?",
        "A misspelled function name"
      ]
    ]
  },
  {
    "id": "sf-24",
    "type": "mcq",
    "difficulty": 3,
    "topic": "copying",
    "prompt": "You copy =SUM(B2:B6) from B7 across to C7. What should C7 hold?",
    "explanation": "Relative references move with the copied cell.",
    "workedSolution": "C7 should hold =SUM(C2:C6). Check it in the formula bar.",
    "options": [
      "=SUM(B2:B6)",
      "=SUM(C2:C6)",
      "=SUM(B7:C7)",
      "=SUM(B2:C6)"
    ],
    "correct": 1
  }
]
  };
  if (typeof window !== "undefined") { window.LEARNORA_QUIZ_BANK = bank; }
  if (typeof module !== "undefined" && module.exports) { module.exports = bank; }
})();
