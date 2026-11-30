/* Learnora random-quiz bank: How to Stop Worrying About Exams.
   24 items: 8 easy, 8 medium, 8 hard. Every answer was recomputed independently. */
(function () {
  "use strict";
  var bank = {
    slug: "study-skills-exam-stress",
    title: "How to Stop Worrying About Exams",
    items: [
  {
    "id": "es-01",
    "type": "mcq",
    "difficulty": 1,
    "topic": "night-before",
    "prompt": "What is the best use of the evening before an exam?",
    "explanation": "A light review tidies what you know; sleep stores it.",
    "workedSolution": "Review for 30–45 minutes, pack your bag, then rest — no new topics late at night.",
    "options": [
      "Learn a whole new topic until midnight",
      "A short light review, then pack your bag and rest",
      "Skip sleep to revise longer"
    ],
    "correct": 1
  },
  {
    "id": "es-02",
    "type": "mcq",
    "difficulty": 1,
    "topic": "sleep",
    "prompt": "About how many hours of sleep should most 11- to 14-year-olds aim for the night before an exam?",
    "explanation": "About nine hours helps the brain store what was studied.",
    "workedSolution": "Aim for about 9 hours — for example, asleep by 9 or 10 pm for a morning exam.",
    "options": [
      "About 5 hours",
      "About 7 hours",
      "About 9 hours",
      "About 12 hours"
    ],
    "correct": 2
  },
  {
    "id": "es-03",
    "type": "truefalse",
    "difficulty": 1,
    "topic": "nerves",
    "prompt": "Feeling nervous before an exam means you will do badly.",
    "explanation": "Nerves mean the exam matters; many nervous learners do well.",
    "workedSolution": "Feeling nervous and being prepared are two different things.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1
  },
  {
    "id": "es-04",
    "type": "mcq",
    "difficulty": 1,
    "topic": "breathing",
    "prompt": "What are the four counts in box breathing?",
    "explanation": "Box breathing uses equal counts of four.",
    "workedSolution": "Breathe in for 4, hold for 4, breathe out for 4, rest for 4. Repeat 4 times.",
    "options": [
      "In 4, hold 4, out 4, rest 4",
      "In 2, hold 2, out 2, rest 2",
      "In 8, hold 8, out 8, rest 8"
    ],
    "correct": 0
  },
  {
    "id": "es-05",
    "type": "matching",
    "difficulty": 1,
    "topic": "routines",
    "prompt": "Match each moment to the best routine.",
    "explanation": "Each moment has its own routine.",
    "workedSolution": "Night: pack and review lightly. Morning: breakfast and leave early. Exam: breathe, then read. After: do not compare answers.",
    "pairs": [
      [
        "Night before",
        "Pack your bag and review lightly"
      ],
      [
        "Exam morning",
        "Eat a normal breakfast and leave early"
      ],
      [
        "In the exam",
        "Breathe slowly, then read the question again"
      ],
      [
        "After the exam",
        "Walk away from answer comparisons"
      ]
    ]
  },
  {
    "id": "es-06",
    "type": "mcq",
    "difficulty": 1,
    "topic": "forgetting",
    "prompt": "You blank on a question in an exam. What should you do first?",
    "explanation": "Moving on rebuilds confidence and the answer often returns.",
    "workedSolution": "Mark the question, answer one you know, then return and read it slowly.",
    "options": [
      "Stare at it until the answer comes",
      "Mark it, move on, and come back later",
      "Leave the exam room"
    ],
    "correct": 1
  },
  {
    "id": "es-07",
    "type": "ordering",
    "difficulty": 1,
    "topic": "night-before",
    "prompt": "Put these night-before steps in order.",
    "explanation": "Review first, then pack, then relax, then sleep.",
    "workedSolution": "Review 30–45 minutes, pack the bag, enjoy a calm activity, then bed at the usual time.",
    "correctOrder": [
      "Do a short light review",
      "Pack your bag and lay out clothes",
      "Do a calm activity with family",
      "Put the phone away and go to bed"
    ]
  },
  {
    "id": "es-08",
    "type": "truefalse",
    "difficulty": 1,
    "topic": "sleep",
    "prompt": "One bad night's sleep before an exam ruins the result.",
    "explanation": "One restless night does not decide the result.",
    "workedSolution": "Eat breakfast, arrive early and use slow breathing — focus and the plan carry the morning.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1
  },
  {
    "id": "es-09",
    "type": "numeric",
    "difficulty": 2,
    "topic": "time-planning",
    "prompt": "A 60-minute paper has 40 marks. How many minutes per mark is that? Give the number.",
    "explanation": "Divide the minutes by the marks.",
    "workedSolution": "60 ÷ 40 = 1.5 minutes per mark.",
    "correctValue": 1.5,
    "tolerance": 0.01
  },
  {
    "id": "es-10",
    "type": "mcq",
    "difficulty": 2,
    "topic": "time-planning",
    "prompt": "A 45-minute paper has 30 marks. How long does a 4-mark question deserve?",
    "explanation": "Minutes per mark is 45 ÷ 30 = 1.5, so 4 marks deserve 6 minutes.",
    "workedSolution": "45 ÷ 30 = 1.5 minutes per mark. 4 × 1.5 = 6 minutes.",
    "options": [
      "About 4 minutes",
      "About 6 minutes",
      "About 9 minutes",
      "About 12 minutes"
    ],
    "correct": 1
  },
  {
    "id": "es-11",
    "type": "errorspot",
    "difficulty": 2,
    "topic": "forgetting",
    "prompt": "Sara blanks on a question. Which step in her plan is wrong?",
    "explanation": "Staring at a blank question feeds panic.",
    "workedSolution": "Step 2 is wrong. Move on, answer something you know, then return with a fresh mind.",
    "steps": [
      "Step 1: Mark the question and move on.",
      "Step 2: Stare at the blank question for ten minutes.",
      "Step 3: Come back later and read it slowly."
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
    "id": "es-12",
    "type": "mcq",
    "difficulty": 2,
    "topic": "grounding",
    "prompt": "What does the 5-4-3-2-1 grounding routine ask you to name?",
    "explanation": "Grounding pulls attention back to the room you are in.",
    "workedSolution": "Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste.",
    "options": [
      "5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste",
      "5 exam questions, 4 answers, 3 marks, 2 pens, 1 pencil",
      "5 deep breaths, 4 stretches, 3 drinks, 2 snacks, 1 walk"
    ],
    "correct": 0
  },
  {
    "id": "es-13",
    "type": "matching",
    "difficulty": 2,
    "topic": "help",
    "prompt": "Match each sign to the right action.",
    "explanation": "Different signs need different responses.",
    "workedSolution": "Persistent worry needs an adult; a blank needs the plan; fast heartbeat needs breathing; spare time needs checking.",
    "pairs": [
      [
        "Worry stops sleep for several nights",
        "Tell a teacher or parent"
      ],
      [
        "You forget one answer",
        "Use the four-step forgetting plan"
      ],
      [
        "Your heart beats fast before the exam",
        "Use box breathing"
      ],
      [
        "You finish early",
        "Use the time to check your answers"
      ]
    ]
  },
  {
    "id": "es-14",
    "type": "truefalse",
    "difficulty": 2,
    "topic": "morning",
    "prompt": "Skipping breakfast on exam morning helps you feel calmer.",
    "explanation": "An empty stomach makes worry worse.",
    "workedSolution": "Eat a small normal breakfast and drink water.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1
  },
  {
    "id": "es-15",
    "type": "mcq",
    "difficulty": 2,
    "topic": "help",
    "prompt": "Which sentence asks a teacher for help in the most useful way?",
    "explanation": "A specific description helps the adult help you faster.",
    "workedSolution": "Name the problem, its effect, and the help you want.",
    "options": [
      "I am stressed.",
      "I lie awake worrying about maths and I do not know where to start. Could you tell me the three most important topics?",
      "Exams are unfair."
    ],
    "correct": 1
  },
  {
    "id": "es-16",
    "type": "ordering",
    "difficulty": 2,
    "topic": "forgetting",
    "prompt": "Put the four steps of the “what if I forget?” plan in order.",
    "explanation": "Move on first, then return with a fresh mind.",
    "workedSolution": "Mark it, answer something else, return and read slowly, then write down anything relevant.",
    "correctOrder": [
      "Mark the question and move on",
      "Answer a question you know",
      "Come back and read the blank question slowly",
      "Write down anything relevant you know"
    ]
  },
  {
    "id": "es-17",
    "type": "numeric",
    "difficulty": 3,
    "topic": "time-planning",
    "prompt": "A 50-minute paper has 25 marks. How many minutes per mark is that? Give the number.",
    "explanation": "Divide the minutes by the marks.",
    "workedSolution": "50 ÷ 25 = 2 minutes per mark.",
    "correctValue": 2,
    "tolerance": 0
  },
  {
    "id": "es-18",
    "type": "numeric",
    "difficulty": 3,
    "topic": "time-planning",
    "prompt": "A 90-minute paper has 60 marks. A 5-mark question deserves about how many minutes?",
    "explanation": "Minutes per mark is 90 ÷ 60 = 1.5; five marks deserve 7.5 minutes.",
    "workedSolution": "90 ÷ 60 = 1.5 minutes per mark. 5 × 1.5 = 7.5 minutes.",
    "correctValue": 7.5,
    "tolerance": 0.01
  },
  {
    "id": "es-19",
    "type": "errorspot",
    "difficulty": 3,
    "topic": "night-before",
    "prompt": "Tom's night-before plan has one wrong step. Which is it?",
    "explanation": "New learning late at night adds worry, not marks.",
    "workedSolution": "Step 2 is wrong. Stop new learning by early evening and rest instead.",
    "steps": [
      "Step 1: Review the one-page summary for 30 minutes.",
      "Step 2: Start learning a brand-new topic at 11 pm.",
      "Step 3: Pack the bag and set two alarms."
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
    "id": "es-20",
    "type": "mcq",
    "difficulty": 3,
    "topic": "help",
    "prompt": "When should a learner definitely tell a teacher or parent about exam worry?",
    "explanation": "Worry that stops sleep or appetite for days needs an adult's help.",
    "workedSolution": "Tell an adult if worry stops sleep for several nights, stops you eating, or does not fade after the exam.",
    "options": [
      "After one nervous morning",
      "When worry stops sleep or eating for several days",
      "Only after the exams are over"
    ],
    "correct": 1
  },
  {
    "id": "es-21",
    "type": "matching",
    "difficulty": 3,
    "topic": "routines",
    "prompt": "Match each worry to the routine that helps most.",
    "explanation": "Each worry has a matching routine.",
    "workedSolution": "Write looping thoughts down; breathe when panic spikes; shrink revision by asking for the top three topics; walk away after the exam.",
    "pairs": [
      [
        "Thoughts keep looping at bedtime",
        "Write the thought on paper by your bed"
      ],
      [
        "Panic in the exam room",
        "Put the pen down and take three slow breaths"
      ],
      [
        "Too much to revise",
        "Ask the teacher for the three most important topics"
      ],
      [
        "Comparing answers after the exam",
        "Walk away from the comparison"
      ]
    ]
  },
  {
    "id": "es-22",
    "type": "truefalse",
    "difficulty": 3,
    "topic": "sleep",
    "prompt": "Sleep helps your brain store what you studied during the day.",
    "explanation": "Sleep sorts and stores the day's learning.",
    "workedSolution": "A rested brain recalls more than a tired one that crammed late.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0
  },
  {
    "id": "es-23",
    "type": "mcq",
    "difficulty": 3,
    "topic": "exam-room",
    "prompt": "What is the best use of the first minute after the exam paper arrives?",
    "explanation": "Planning from the marks stops you running out of time.",
    "workedSolution": "Read the instructions and marks first, then plan time from the marks.",
    "options": [
      "Start writing immediately",
      "Read the instructions and the marks, then plan your time",
      "Ask a friend for the answers"
    ],
    "correct": 1
  },
  {
    "id": "es-24",
    "type": "ordering",
    "difficulty": 3,
    "topic": "morning",
    "prompt": "Put these exam-morning steps in order.",
    "explanation": "Follow the list instead of deciding while nervous.",
    "workedSolution": "Wake, eat and drink, check the bag, leave early and arrive ten minutes early.",
    "correctOrder": [
      "Wake at the planned time",
      "Eat a normal breakfast and drink water",
      "Check the packed bag",
      "Leave early and arrive ten minutes before the exam"
    ]
  }
]
  };
  if (typeof window !== "undefined") { window.LEARNORA_QUIZ_BANK = bank; }
  if (typeof module !== "undefined" && module.exports) { module.exports = bank; }
})();
