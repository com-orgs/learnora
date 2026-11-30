/* Learnora random-quiz bank: How to Use AI for Homework — Safely.
   24 items: 8 easy, 8 medium, 8 hard. Every percentage was recomputed independently in Python; 0 failed. */
(function () {
  "use strict";
  var bank = {
    slug: "ai-literacy-ai-for-homework",
    title: "How to Use AI for Homework — Safely",
    items: [
  {
    "id": "hw-01",
    "type": "mcq",
    "difficulty": 1,
    "topic": "tutor-vs-shortcut",
    "prompt": "Which of these is using AI as a tutor?",
    "options": [
      "Asking AI to explain a topic, then doing the questions yourself",
      "Asking AI to do your homework and copying the answer",
      "Asking AI to write your essay for you",
      "Asking AI to take your test"
    ],
    "correct": 0,
    "explanation": "A tutor helps you learn; a shortcut does the work for you.",
    "workedSolution": "Asking for an explanation and then solving the questions yourself is using AI as a tutor."
  },
  {
    "id": "hw-02",
    "type": "numeric",
    "difficulty": 1,
    "topic": "quiz-scores",
    "prompt": "An AI quizzes you and you get 3 of 5 questions right. What is your score as a percentage? Give the number.",
    "correctValue": 60,
    "tolerance": 0,
    "explanation": "Divide correct answers by total questions and multiply by 100.",
    "workedSolution": "3 ÷ 5 = 0.60, so 60%."
  },
  {
    "id": "hw-03",
    "type": "truefalse",
    "difficulty": 1,
    "topic": "checking-answers",
    "prompt": "If an AI answer sounds confident, it must be right.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1,
    "explanation": "AI can sound confident and still be wrong — fluent is not the same as true.",
    "workedSolution": "False. Always check an important answer by redoing the working or comparing it with a reliable source."
  },
  {
    "id": "hw-04",
    "type": "mcq",
    "difficulty": 1,
    "topic": "good-prompts",
    "prompt": "Which is the best prompt for learning fractions?",
    "options": [
      "Do my homework: 1/2 + 1/3 = ?",
      "Explain how to add 1/2 + 1/3 step by step, then give me two questions to try myself",
      "What is the answer to question 5?",
      "Write my fractions homework"
    ],
    "correct": 1,
    "explanation": "A good prompt asks for an explanation and practice, with the answers held back.",
    "workedSolution": "The second prompt says what you want to learn and asks for practice questions — the learning stays with you."
  },
  {
    "id": "hw-05",
    "type": "mcq",
    "difficulty": 1,
    "topic": "honest-rules",
    "prompt": "What is the first honest rule for using AI on homework?",
    "options": [
      "Follow your teacher's and school's rules",
      "Never tell anyone you used AI",
      "Always copy the longest answer",
      "Use AI for every question"
    ],
    "correct": 0,
    "explanation": "Your teacher's and school's rules come first.",
    "workedSolution": "Some teachers allow AI for some tasks and not others — their rules decide."
  },
  {
    "id": "hw-06",
    "type": "errorspot",
    "difficulty": 1,
    "topic": "tutor-vs-shortcut",
    "prompt": "A student uses AI in three steps. Which step is wrong? Step 1: Ask AI to explain the method. Step 2: Try the questions alone. Step 3: Copy AI's answers onto the homework without checking.",
    "steps": [
      "Step 1: Ask AI to explain the method.",
      "Step 2: Try the questions alone.",
      "Step 3: Copy AI's answers onto the homework without checking."
    ],
    "options": [
      "Step 1",
      "Step 2",
      "Step 3",
      "No mistake"
    ],
    "correct": 2,
    "explanation": "Copying answers without checking is a shortcut, not learning.",
    "workedSolution": "Step 3 is wrong. Do the questions yourself and check your working — do not copy answers."
  },
  {
    "id": "hw-07",
    "type": "mcq",
    "difficulty": 1,
    "topic": "checking-answers",
    "prompt": "What is 1/2 + 1/3?",
    "options": [
      "2/5",
      "5/6",
      "2/6",
      "1/5"
    ],
    "correct": 1,
    "explanation": "Find a common denominator: 1/2 = 3/6 and 1/3 = 2/6, so 3/6 + 2/6 = 5/6.",
    "workedSolution": "1/2 + 1/3 = 3/6 + 2/6 = 5/6. An AI that says 2/5 added the tops and the bottoms."
  },
  {
    "id": "hw-08",
    "type": "numeric",
    "difficulty": 1,
    "topic": "quiz-scores",
    "prompt": "An AI quizzes you and you get 7 of 10 questions right. What is your score as a percentage? Give the number.",
    "correctValue": 70,
    "tolerance": 0,
    "explanation": "Divide correct answers by total questions and multiply by 100.",
    "workedSolution": "7 ÷ 10 = 0.70, so 70%."
  },
  {
    "id": "hw-09",
    "type": "numeric",
    "difficulty": 2,
    "topic": "quiz-scores",
    "prompt": "Sara gets 9 of 12 spelling words right in an AI quiz. What is her score as a percentage? Give the number.",
    "correctValue": 75,
    "tolerance": 0,
    "explanation": "Divide correct answers by total questions and multiply by 100.",
    "workedSolution": "9 ÷ 12 = 0.75, so 75%."
  },
  {
    "id": "hw-10",
    "type": "mcq",
    "difficulty": 2,
    "topic": "checking-answers",
    "prompt": "An AI gives you an answer that does not make sense. What is the best first step?",
    "options": [
      "Copy it anyway",
      "Work it out yourself or check your textbook",
      "Ask AI for the next answer",
      "Delete your homework"
    ],
    "correct": 1,
    "explanation": "Your own working and a reliable source beat a confusing AI answer.",
    "workedSolution": "Work it out yourself first. Then ask AI to show its working step by step, or ask your teacher."
  },
  {
    "id": "hw-11",
    "type": "errorspot",
    "difficulty": 2,
    "topic": "good-prompts",
    "prompt": "A student writes a prompt in three parts. Which part is wrong? Part 1: I am writing a paragraph about volcanoes. Part 2: Give me three facts and three questions my paragraph should answer. Part 3: Write the whole paragraph for me.",
    "steps": [
      "Part 1: I am writing a paragraph about volcanoes.",
      "Part 2: Give me three facts and three questions my paragraph should answer.",
      "Part 3: Write the whole paragraph for me."
    ],
    "options": [
      "Part 1",
      "Part 2",
      "Part 3",
      "No mistake"
    ],
    "correct": 2,
    "explanation": "Asking AI to write the paragraph hands over the work that should be yours.",
    "workedSolution": "Part 3 is wrong. Ask for facts and questions, then write the paragraph yourself."
  },
  {
    "id": "hw-12",
    "type": "numeric",
    "difficulty": 2,
    "topic": "quiz-scores",
    "prompt": "Omar gets 15 of 25 questions right in an AI fractions quiz. What is his score as a percentage? Give the number.",
    "correctValue": 60,
    "tolerance": 0,
    "explanation": "Divide correct answers by total questions and multiply by 100.",
    "workedSolution": "15 ÷ 25 = 0.60, so 60%."
  },
  {
    "id": "hw-13",
    "type": "ordering",
    "difficulty": 2,
    "topic": "homework-routine",
    "prompt": "Put the four-step homework routine in order.",
    "correctOrder": [
      "Learn with AI: ask for an explanation",
      "Practise alone: close the AI and try the questions",
      "Check with AI: ask it to check your working",
      "Write it up alone, in your own words"
    ],
    "explanation": "Learn, practise, check, then write it up alone.",
    "workedSolution": "1. Learn with AI. 2. Practise alone. 3. Check with AI. 4. Write it up alone, in your own words."
  },
  {
    "id": "hw-14",
    "type": "truefalse",
    "difficulty": 2,
    "topic": "honest-rules",
    "prompt": "If you used AI for help, you should say so — for example, in a short note on your homework.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0,
    "explanation": "Being transparent is one of the honest rules.",
    "workedSolution": "True. A short note — \"I used AI to explain the method, then I did the questions myself\" — is enough."
  },
  {
    "id": "hw-15",
    "type": "mcq",
    "difficulty": 2,
    "topic": "when-not-to-use",
    "prompt": "When should you NOT use AI?",
    "options": [
      "In a test, unless your teacher explicitly allows it",
      "When you are stuck on one question after trying it alone",
      "To quiz yourself after studying",
      "To check working you did yourself"
    ],
    "correct": 0,
    "explanation": "Using AI in a test is cheating unless your teacher allows it.",
    "workedSolution": "Never use AI in a test or exam unless your teacher explicitly allows it."
  },
  {
    "id": "hw-16",
    "type": "matching",
    "difficulty": 2,
    "topic": "tutor-uses",
    "prompt": "Match each way of using AI to what it does.",
    "pairs": [
      [
        "Explain",
        "AI teaches you the method in simpler words"
      ],
      [
        "Quiz me",
        "AI tests what you remember, one question at a time"
      ],
      [
        "Check my working",
        "AI looks at steps you did yourself and finds mistakes"
      ],
      [
        "Do it for me",
        "A shortcut — AI does the homework and you learn nothing"
      ]
    ],
    "explanation": "The first three are tutor uses; the last is a shortcut.",
    "workedSolution": "Explain: teach the method. Quiz me: test memory. Check my working: find mistakes in your steps. Do it for me: a shortcut."
  },
  {
    "id": "hw-17",
    "type": "numeric",
    "difficulty": 3,
    "topic": "quiz-scores",
    "prompt": "An AI quiz gives you 4 of 5 questions right. What is your score as a percentage? Give the number.",
    "correctValue": 80,
    "tolerance": 0,
    "explanation": "Divide correct answers by total questions and multiply by 100.",
    "workedSolution": "4 ÷ 5 = 0.80, so 80%."
  },
  {
    "id": "hw-18",
    "type": "errorspot",
    "difficulty": 3,
    "topic": "checking-answers",
    "prompt": "A student checks an AI answer in three steps. Which step is wrong? Step 1: Redo the working on paper. Step 2: Compare it with the AI answer. Step 3: If they disagree, always trust the AI because it sounds confident.",
    "steps": [
      "Step 1: Redo the working on paper.",
      "Step 2: Compare it with the AI answer.",
      "Step 3: If they disagree, always trust the AI because it sounds confident."
    ],
    "options": [
      "Step 1",
      "Step 2",
      "Step 3",
      "No mistake"
    ],
    "correct": 2,
    "explanation": "Confidence is not correctness — check against a reliable source, not against how sure the AI sounds.",
    "workedSolution": "Step 3 is wrong. If your working and a reliable source disagree with the AI, your working and the source win."
  },
  {
    "id": "hw-19",
    "type": "numeric",
    "difficulty": 3,
    "topic": "quiz-scores",
    "prompt": "An AI quizzes you on times tables. You get 8 of 10 right. What is your score as a percentage? Give the number.",
    "correctValue": 80,
    "tolerance": 0,
    "explanation": "Divide correct answers by total questions and multiply by 100.",
    "workedSolution": "8 ÷ 10 = 0.80, so 80%."
  },
  {
    "id": "hw-20",
    "type": "mcq",
    "difficulty": 3,
    "topic": "fractions-check",
    "prompt": "An AI says 1/4 + 1/4 = 2/8. What is the correct answer?",
    "options": [
      "1/2",
      "2/8",
      "1/4",
      "2/4, which cannot be simplified"
    ],
    "correct": 0,
    "explanation": "1/4 + 1/4 = 2/4, and 2/4 simplifies to 1/2. The AI added the bottoms too.",
    "workedSolution": "1/4 + 1/4 = 2/4 = 1/2. The AI's 2/8 comes from adding tops and bottoms, which is wrong."
  },
  {
    "id": "hw-21",
    "type": "ordering",
    "difficulty": 3,
    "topic": "checking-answers",
    "prompt": "Put these checking steps in order.",
    "correctOrder": [
      "Redo the working yourself on paper",
      "Compare your answer with the AI answer",
      "Check it against a reliable source such as your textbook",
      "Ask your teacher if it still does not make sense"
    ],
    "explanation": "Your working first, then the source, then your teacher.",
    "workedSolution": "1. Redo the working. 2. Compare with the AI. 3. Check a reliable source. 4. Ask your teacher."
  },
  {
    "id": "hw-22",
    "type": "truefalse",
    "difficulty": 3,
    "topic": "privacy",
    "prompt": "It is safe to type your full name, address and phone number into an AI tool.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1,
    "explanation": "AI tools can store what you type, so keep personal information private.",
    "workedSolution": "False. Never share personal information with an AI tool."
  },
  {
    "id": "hw-23",
    "type": "numeric",
    "difficulty": 3,
    "topic": "quiz-scores",
    "prompt": "You score 4 of 5 (80%) on one AI quiz and 7 of 10 (70%) on the next. By how many percentage points is the first score higher? Give the number.",
    "correctValue": 10,
    "tolerance": 0,
    "explanation": "Subtract the two percentages.",
    "workedSolution": "80% − 70% = 10 percentage points."
  },
  {
    "id": "hw-24",
    "type": "mcq",
    "difficulty": 3,
    "topic": "honest-rules",
    "prompt": "What does it mean for final work to reflect your own understanding?",
    "options": [
      "You can explain every line to your teacher if asked",
      "You copied it neatly",
      "You used the longest answer AI gave",
      "You finished it quickly"
    ],
    "correct": 0,
    "explanation": "If you cannot explain it without the AI, it is not your work yet.",
    "workedSolution": "You can explain every line: that is the test. Neat copying and fast finishing prove nothing about understanding."
  }
]
  };
  if (typeof window !== "undefined") { window.LEARNORA_QUIZ_BANK = bank; }
  if (typeof module !== "undefined" && module.exports) { module.exports = bank; }
})();
