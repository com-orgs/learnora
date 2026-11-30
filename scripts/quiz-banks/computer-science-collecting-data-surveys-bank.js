/* Learnora random-quiz bank: How to Do a Survey for School.
   24 items: 8 easy, 8 medium, 8 hard. Every answer was recomputed independently. */
(function () {
  "use strict";
  var bank = {
    slug: "computer-science-collecting-data-surveys",
    title: "How to Do a Survey for School",
    items: [
  {
    "id": "sv-01",
    "type": "mcq",
    "difficulty": 1,
    "topic": "fair-question",
    "prompt": "Which is a fair survey question?",
    "explanation": "A fair question is neutral and asks one thing.",
    "workedSolution": "It suggests no answer and offers every option equally.",
    "options": [
      "Don't you agree football is the best?",
      "Which of these is your favourite break-time activity?",
      "Do you like football and reading?"
    ],
    "correct": 1
  },
  {
    "id": "sv-02",
    "type": "mcq",
    "difficulty": 1,
    "topic": "sample",
    "prompt": "What is a sample in a survey?",
    "explanation": "The population is the whole group; the sample is the part you ask.",
    "workedSolution": "A sample of 40 from a population of 120 is a smaller group chosen to represent the whole.",
    "options": [
      "The whole group you want to learn about",
      "The smaller group you actually ask",
      "The list of answer options"
    ],
    "correct": 1
  },
  {
    "id": "sv-03",
    "type": "truefalse",
    "difficulty": 1,
    "topic": "sample",
    "prompt": "Asking only your friends gives a fair picture of the whole school.",
    "explanation": "Friends are one small group, not a copy of the population.",
    "workedSolution": "A fair sample is chosen at random from the whole population.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1
  },
  {
    "id": "sv-04",
    "type": "mcq",
    "difficulty": 1,
    "topic": "options",
    "prompt": "Why should a survey always include an “Other” option?",
    "explanation": "Without Other, people tick a wrong option or skip the question.",
    "workedSolution": "Every likely answer needs a home, and Other catches the rest.",
    "options": [
      "To make the survey longer",
      "So people whose answer is not listed still have somewhere to go",
      "To confuse the respondents"
    ],
    "correct": 1
  },
  {
    "id": "sv-05",
    "type": "matching",
    "difficulty": 1,
    "topic": "terms",
    "prompt": "Match each survey word to its meaning.",
    "explanation": "Each word has one job in a survey.",
    "workedSolution": "Population is the whole group, sample is the part asked, tally counts answers, pilot tests the questions.",
    "pairs": [
      [
        "Population",
        "The whole group you want to learn about"
      ],
      [
        "Sample",
        "The smaller group you actually ask"
      ],
      [
        "Tally",
        "A mark counting one answer"
      ],
      [
        "Pilot",
        "Testing the survey on a few people first"
      ]
    ]
  },
  {
    "id": "sv-06",
    "type": "numeric",
    "difficulty": 1,
    "topic": "counts",
    "prompt": "A survey asks 40 pupils: football 14, reading 10, drawing 9, skipping 7. How many pupils were asked in total?",
    "explanation": "Add the counts.",
    "workedSolution": "14 + 10 + 9 + 7 = 40.",
    "correctValue": 40,
    "tolerance": 0
  },
  {
    "id": "sv-07",
    "type": "ordering",
    "difficulty": 1,
    "topic": "steps",
    "prompt": "Put the survey steps in order.",
    "explanation": "Purpose first, then questions, then sample, then recording.",
    "workedSolution": "Purpose decides the question, the question decides the sample, and clean recording makes the totals check out.",
    "correctOrder": [
      "Write one sentence saying what you want to find out",
      "Write a fair question and answer options",
      "Choose a fair sample",
      "Record the answers and check the totals"
    ]
  },
  {
    "id": "sv-08",
    "type": "truefalse",
    "difficulty": 1,
    "topic": "recording",
    "prompt": "You should record survey answers from memory at the end of the day.",
    "explanation": "Memory invents answers.",
    "workedSolution": "Record each answer as it is given, with a tally mark.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1
  },
  {
    "id": "sv-09",
    "type": "numeric",
    "difficulty": 2,
    "topic": "percentages",
    "prompt": "40 pupils were asked and 14 chose football. What percentage chose football?",
    "explanation": "Divide the count by the total and multiply by 100.",
    "workedSolution": "14 ÷ 40 = 0.35 = 35%.",
    "correctValue": 35,
    "tolerance": 0
  },
  {
    "id": "sv-10",
    "type": "numeric",
    "difficulty": 2,
    "topic": "percentages",
    "prompt": "50 pupils were asked: football 20, cricket 15, tennis 10, other 5. What percentage chose cricket?",
    "explanation": "Divide the count by the total.",
    "workedSolution": "15 ÷ 50 = 0.30 = 30%.",
    "correctValue": 30,
    "tolerance": 0
  },
  {
    "id": "sv-11",
    "type": "errorspot",
    "difficulty": 2,
    "topic": "options",
    "prompt": "A survey uses age bands 10–15 and 15–20. What is wrong?",
    "explanation": "The bands overlap at 15, so a 15-year-old fits in two boxes.",
    "workedSolution": "Step 2 is wrong. Use 10–14 and 15–19 so each person fits in exactly one band.",
    "steps": [
      "Step 1: The question is neutral.",
      "Step 2: The bands are 10–15 and 15–20.",
      "Step 3: Every person is asked once."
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
    "id": "sv-12",
    "type": "mcq",
    "difficulty": 2,
    "topic": "bias",
    "prompt": "A survey about school lunches asks only pupils in the lunch queue. What is wrong?",
    "explanation": "The sample misses a whole group, so it cannot speak for the school.",
    "workedSolution": "Pupils with packed lunches are never asked — the sample is biased.",
    "options": [
      "The question is too long",
      "The sample misses pupils who bring packed lunches",
      "The tally sheet is wrong"
    ],
    "correct": 1
  },
  {
    "id": "sv-13",
    "type": "matching",
    "difficulty": 2,
    "topic": "bias",
    "prompt": "Match each problem to where the bias creeps in.",
    "explanation": "Bias can enter at the question, the sample, the options or the report.",
    "workedSolution": "A leading question, a one-group sample, hidden numbers and overlapping bands are all bias.",
    "pairs": [
      [
        "Leading question",
        "The question pushes one answer"
      ],
      [
        "Friends-only sample",
        "The sample is one group, not the population"
      ],
      [
        "Hiding unfavourable numbers",
        "The reporting is dishonest"
      ],
      [
        "Overlapping bands",
        "The answer options double-count people"
      ]
    ]
  },
  {
    "id": "sv-14",
    "type": "truefalse",
    "difficulty": 2,
    "topic": "percentages",
    "prompt": "In a results table, the percentages must add up to 100%.",
    "explanation": "Percentages that do not add to 100% mean a counting error.",
    "workedSolution": "Check: 35 + 25 + 22.5 + 17.5 = 100%.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0
  },
  {
    "id": "sv-15",
    "type": "mcq",
    "difficulty": 2,
    "topic": "pilot",
    "prompt": "What is a survey pilot?",
    "explanation": "A pilot finds confusing questions before they spoil the real data.",
    "workedSolution": "Test every question on two or three people and rewrite any that confuse them.",
    "options": [
      "Testing the survey on a few people before running it fully",
      "Asking the headteacher to answer first",
      "Counting the results twice"
    ],
    "correct": 0
  },
  {
    "id": "sv-16",
    "type": "ordering",
    "difficulty": 2,
    "topic": "results",
    "prompt": "Put these results-table steps in order.",
    "explanation": "Count, check the total, work out percentages, check they add to 100%.",
    "workedSolution": "Counts first, then the total check, then percentages, then the 100% check.",
    "correctOrder": [
      "Count the tallies for each option",
      "Check the counts add to the number asked",
      "Work out each percentage",
      "Check the percentages add to 100%"
    ]
  },
  {
    "id": "sv-17",
    "type": "numeric",
    "difficulty": 3,
    "topic": "percentages",
    "prompt": "80 pupils were asked how they travel to school: walk 32, bus 24, car 16, cycle 8. What percentage walk?",
    "explanation": "Divide the count by the total.",
    "workedSolution": "32 ÷ 80 = 0.40 = 40%.",
    "correctValue": 40,
    "tolerance": 0
  },
  {
    "id": "sv-18",
    "type": "numeric",
    "difficulty": 3,
    "topic": "percentages",
    "prompt": "90 pupils were asked how many books they read: 0 books 18, 1–2 books 36, 3–4 books 27, 5 or more 9. What percentage read 1–2 books?",
    "explanation": "Divide the count by the total.",
    "workedSolution": "36 ÷ 90 = 0.40 = 40%.",
    "correctValue": 40,
    "tolerance": 0
  },
  {
    "id": "sv-19",
    "type": "numeric",
    "difficulty": 3,
    "topic": "counts",
    "prompt": "A tally sheet shows red 15, blue 12, green 9, yellow 4. How many people were asked?",
    "explanation": "Add the tallies.",
    "workedSolution": "15 + 12 + 9 + 4 = 40.",
    "correctValue": 40,
    "tolerance": 0
  },
  {
    "id": "sv-20",
    "type": "numeric",
    "difficulty": 3,
    "topic": "percentages",
    "prompt": "In the tally in the last question, what percentage chose blue? Give the number.",
    "explanation": "Blue is 12 of 40 people.",
    "workedSolution": "12 ÷ 40 = 0.30 = 30%.",
    "correctValue": 30,
    "tolerance": 0
  },
  {
    "id": "sv-21",
    "type": "errorspot",
    "difficulty": 3,
    "topic": "reporting",
    "prompt": "A report says “Everyone loves the new library”, but only 12 of 60 pupils were asked and 7 liked it. What is wrong?",
    "explanation": "Seven of twelve is not everyone, and twelve pupils cannot speak for the school.",
    "workedSolution": "Step 3 is wrong. Honest wording: “7 of the 12 pupils asked liked the new library.”",
    "steps": [
      "Step 1: 12 pupils were asked.",
      "Step 2: 7 of the 12 liked the library.",
      "Step 3: The report says “Everyone loves the new library”."
    ],
    "options": [
      "Step 1",
      "Step 2",
      "Step 3",
      "No mistake"
    ],
    "correct": 2
  },
  {
    "id": "sv-22",
    "type": "mcq",
    "difficulty": 3,
    "topic": "sample-size",
    "prompt": "A school has 120 pupils. Which sample gives the steadiest picture?",
    "explanation": "Bigger samples are steadier because one unusual answer cannot swing the result.",
    "workedSolution": "Ask at least 30 people for a school survey; 40 of 120 is a good sample.",
    "options": [
      "5 pupils",
      "15 pupils",
      "40 pupils",
      "1 pupil"
    ],
    "correct": 2
  },
  {
    "id": "sv-23",
    "type": "matching",
    "difficulty": 3,
    "topic": "question-types",
    "prompt": "Match each question to its type.",
    "explanation": "Closed questions give options; open questions invite words; leading and double questions are unfair.",
    "workedSolution": "A closed question has fixed options, an open question has none, a leading question pushes an answer, and a double question asks two things at once.",
    "pairs": [
      [
        "Which lunch is your favourite?",
        "Closed question with options"
      ],
      [
        "Why do you like that lunch?",
        "Open question"
      ],
      [
        "Don't you agree lunches are great?",
        "Leading question"
      ],
      [
        "Do you like lunch and break?",
        "Double question"
      ]
    ]
  },
  {
    "id": "sv-24",
    "type": "mcq",
    "difficulty": 3,
    "topic": "honesty",
    "prompt": "You planned to ask 40 pupils but 4 were away. What should your report say?",
    "explanation": "Honest reporting admits what went wrong.",
    "workedSolution": "Say how many were asked and report the results for that number.",
    "options": [
      "Pretend you asked 40",
      "Say you asked 36 and give the results for 36",
      "Invent answers for the 4 missing pupils"
    ],
    "correct": 1
  }
]
  };
  if (typeof window !== "undefined") { window.LEARNORA_QUIZ_BANK = bank; }
  if (typeof module !== "undefined" && module.exports) { module.exports = bank; }
})();
