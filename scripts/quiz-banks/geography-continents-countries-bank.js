/* Learnora random-quiz bank: How to Learn Countries and Capitals.
   24 items: 8 easy, 8 medium, 8 hard. Every answer was recomputed independently. */
(function () {
  "use strict";
  var bank = {
    slug: "geography-continents-countries",
    title: "How to Learn Countries and Capitals",
    items: [
  {
    "id": "cc-01",
    "type": "mcq",
    "difficulty": 1,
    "topic": "continents",
    "prompt": "Which is the largest continent?",
    "explanation": "Asia is the largest in both area and population.",
    "workedSolution": "The size order is Asia, Africa, North America, South America, Antarctica, Europe, Australia.",
    "options": [
      "Africa",
      "Asia",
      "North America",
      "Europe"
    ],
    "correct": 1
  },
  {
    "id": "cc-02",
    "type": "mcq",
    "difficulty": 1,
    "topic": "capitals",
    "prompt": "What is the capital of Australia?",
    "explanation": "Sydney is the biggest city; Canberra is the capital.",
    "workedSolution": "The capital is where the government sits, not the largest city.",
    "options": [
      "Sydney",
      "Melbourne",
      "Canberra",
      "Perth"
    ],
    "correct": 2
  },
  {
    "id": "cc-03",
    "type": "truefalse",
    "difficulty": 1,
    "topic": "antarctica",
    "prompt": "Antarctica has countries and capitals like other continents.",
    "explanation": "Antarctica has no permanent population and no countries.",
    "workedSolution": "Only scientists work in research stations there.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1
  },
  {
    "id": "cc-04",
    "type": "mcq",
    "difficulty": 1,
    "topic": "capitals",
    "prompt": "What is the capital of Japan?",
    "explanation": "Tokyo is the capital of Japan.",
    "workedSolution": "Japan is an island chain in the Pacific, east of China and Korea.",
    "options": [
      "Kyoto",
      "Tokyo",
      "Osaka",
      "Nagoya"
    ],
    "correct": 1
  },
  {
    "id": "cc-05",
    "type": "matching",
    "difficulty": 1,
    "topic": "capitals",
    "prompt": "Match each country to its capital.",
    "explanation": "Each capital belongs to one country.",
    "workedSolution": "France–Paris, Spain–Madrid, Egypt–Cairo, Kenya–Nairobi.",
    "pairs": [
      [
        "France",
        "Paris"
      ],
      [
        "Spain",
        "Madrid"
      ],
      [
        "Egypt",
        "Cairo"
      ],
      [
        "Kenya",
        "Nairobi"
      ]
    ]
  },
  {
    "id": "cc-06",
    "type": "numeric",
    "difficulty": 1,
    "topic": "countries",
    "prompt": "There are 193 United Nations members plus 2 observer states. How many countries is that in total?",
    "explanation": "Add the members and the observers.",
    "workedSolution": "193 + 2 = 195.",
    "correctValue": 195,
    "tolerance": 0
  },
  {
    "id": "cc-07",
    "type": "ordering",
    "difficulty": 1,
    "topic": "continents",
    "prompt": "Put the continents in size order, largest first.",
    "explanation": "Asia is largest and Australia is smallest.",
    "workedSolution": "Asia, Africa, North America, South America, Antarctica, Europe, Australia.",
    "correctOrder": [
      "Asia",
      "Africa",
      "North America",
      "South America",
      "Antarctica",
      "Europe",
      "Australia"
    ]
  },
  {
    "id": "cc-08",
    "type": "truefalse",
    "difficulty": 1,
    "topic": "capitals",
    "prompt": "The capital city is always the biggest city in a country.",
    "explanation": "The capital is where the government sits; the biggest city is where most people live.",
    "workedSolution": "Canberra is Australia's capital, not Sydney; Ottawa is Canada's, not Toronto.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1
  },
  {
    "id": "cc-09",
    "type": "numeric",
    "difficulty": 2,
    "topic": "countries",
    "prompt": "Africa has 54 countries and South America has 12. How many more countries does Africa have?",
    "explanation": "Subtract the smaller count from the larger one.",
    "workedSolution": "54 − 12 = 42.",
    "correctValue": 42,
    "tolerance": 0
  },
  {
    "id": "cc-10",
    "type": "mcq",
    "difficulty": 2,
    "topic": "capitals",
    "prompt": "What is the capital of Canada?",
    "explanation": "Ottawa is Canada's capital; Toronto is its biggest city.",
    "workedSolution": "Ottawa is in south-east Canada, near the border with the United States.",
    "options": [
      "Toronto",
      "Vancouver",
      "Ottawa",
      "Montreal"
    ],
    "correct": 2
  },
  {
    "id": "cc-11",
    "type": "errorspot",
    "difficulty": 2,
    "topic": "capitals",
    "prompt": "A pupil says: “Rio de Janeiro is the capital of Brazil.” What is wrong?",
    "explanation": "Rio was the old capital; Brasília has been the capital since 1960.",
    "workedSolution": "Step 3 is wrong. The capital is Brasília, built inland as a planned city.",
    "steps": [
      "Step 1: Rio de Janeiro is a famous coastal city in Brazil.",
      "Step 2: Rio was the capital in the past.",
      "Step 3: So Rio is the capital today."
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
    "id": "cc-12",
    "type": "mcq",
    "difficulty": 2,
    "topic": "oceans",
    "prompt": "Which ocean lies between the Americas and Europe and Africa?",
    "explanation": "The Atlantic lies between the Americas and Europe and Africa.",
    "workedSolution": "The Pacific is the largest ocean, between Asia and Australia and the Americas.",
    "options": [
      "The Pacific Ocean",
      "The Indian Ocean",
      "The Atlantic Ocean",
      "The Southern Ocean"
    ],
    "correct": 2
  },
  {
    "id": "cc-13",
    "type": "matching",
    "difficulty": 2,
    "topic": "capitals",
    "prompt": "Match each country to its capital.",
    "explanation": "Each capital belongs to one country.",
    "workedSolution": "Canada–Ottawa, Mexico–Mexico City, Brazil–Brasília, India–New Delhi.",
    "pairs": [
      [
        "Canada",
        "Ottawa"
      ],
      [
        "Mexico",
        "Mexico City"
      ],
      [
        "Brazil",
        "Brasília"
      ],
      [
        "India",
        "New Delhi"
      ]
    ]
  },
  {
    "id": "cc-14",
    "type": "truefalse",
    "difficulty": 2,
    "topic": "counts",
    "prompt": "Two atlases can give different numbers for how many countries there are.",
    "explanation": "Counts depend on the rule used — UN members, observers, or places recognised by only some countries.",
    "workedSolution": "193 members plus 2 observers is 195; other lists count differently.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0
  },
  {
    "id": "cc-15",
    "type": "mcq",
    "difficulty": 2,
    "topic": "location",
    "prompt": "Which description places Egypt correctly?",
    "explanation": "Egypt is in north-east Africa, and the Nile flows through it to the Mediterranean.",
    "workedSolution": "Use continent, direction, neighbours and one famous feature to describe a country.",
    "options": [
      "In south-west Africa, on the Atlantic coast",
      "In north-east Africa, on the River Nile",
      "In southern Asia, on the Equator"
    ],
    "correct": 1
  },
  {
    "id": "cc-16",
    "type": "ordering",
    "difficulty": 2,
    "topic": "memory",
    "prompt": "Put the memory method steps in order.",
    "explanation": "Group, link, test, then test again later.",
    "workedSolution": "Grouping shrinks the job, pictures make links stick, and spaced testing moves facts into long-term memory.",
    "correctOrder": [
      "Group countries by continent",
      "Link each country to its capital with a picture",
      "Test yourself instead of re-reading",
      "Test again tomorrow and in three days"
    ]
  },
  {
    "id": "cc-17",
    "type": "numeric",
    "difficulty": 3,
    "topic": "learning",
    "prompt": "You learn 10 new countries a week. How many weeks will it take to learn 50 countries?",
    "explanation": "Divide the target by the weekly rate.",
    "workedSolution": "50 ÷ 10 = 5 weeks.",
    "correctValue": 5,
    "tolerance": 0
  },
  {
    "id": "cc-18",
    "type": "numeric",
    "difficulty": 3,
    "topic": "learning",
    "prompt": "You have learned 10 countries. You add 5 more each week for 4 weeks. How many do you know now?",
    "explanation": "Add the new countries to the ones already known.",
    "workedSolution": "10 + (5 × 4) = 10 + 20 = 30.",
    "correctValue": 30,
    "tolerance": 0
  },
  {
    "id": "cc-19",
    "type": "numeric",
    "difficulty": 3,
    "topic": "atlas",
    "prompt": "A class atlas page lists 5 countries for each of the 6 inhabited continents. How many countries is that?",
    "explanation": "Multiply the countries per continent by the number of continents.",
    "workedSolution": "5 × 6 = 30. Antarctica is left out — it has no countries.",
    "correctValue": 30,
    "tolerance": 0
  },
  {
    "id": "cc-20",
    "type": "numeric",
    "difficulty": 3,
    "topic": "countries",
    "prompt": "North America has 23 countries and South America has 12. How many do the two Americas have together?",
    "explanation": "Add the two counts.",
    "workedSolution": "23 + 12 = 35.",
    "correctValue": 35,
    "tolerance": 0
  },
  {
    "id": "cc-21",
    "type": "errorspot",
    "difficulty": 3,
    "topic": "capitals",
    "prompt": "A pupil says: “Sydney is the capital of Australia because it is the biggest city.” What is wrong?",
    "explanation": "The biggest city is not always the capital.",
    "workedSolution": "Step 2 is wrong. The capital is Canberra, where the government sits.",
    "steps": [
      "Step 1: Sydney is the biggest city in Australia.",
      "Step 2: The biggest city is always the capital.",
      "Step 3: So Sydney is the capital."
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
    "id": "cc-22",
    "type": "mcq",
    "difficulty": 3,
    "topic": "capitals",
    "prompt": "Why did Brazil build Brasília as a new capital?",
    "explanation": "Brasília was built inland as a planned capital and became the capital in 1960.",
    "workedSolution": "Countries sometimes move capitals to the centre of the country or to start fresh.",
    "options": [
      "To be near the coast",
      "To put the capital in the centre of the country in a planned city",
      "Because Rio de Janeiro sank"
    ],
    "correct": 1
  },
  {
    "id": "cc-23",
    "type": "matching",
    "difficulty": 3,
    "topic": "location",
    "prompt": "Match each country to the best description of where it is.",
    "explanation": "Direction, ocean and famous features place a country.",
    "workedSolution": "Japan is Pacific islands, Kenya is on the Equator, Brazil is Atlantic South America, Egypt is on the Nile.",
    "pairs": [
      [
        "Japan",
        "An island chain in the Pacific, east of China and Korea"
      ],
      [
        "Kenya",
        "On the Equator on Africa's east coast"
      ],
      [
        "Brazil",
        "On the Atlantic coast of South America"
      ],
      [
        "Egypt",
        "In north-east Africa, on the River Nile"
      ]
    ]
  },
  {
    "id": "cc-24",
    "type": "mcq",
    "difficulty": 3,
    "topic": "memory",
    "prompt": "Which is the best way to learn capitals?",
    "explanation": "Grouping, picturing and self-testing beat re-reading.",
    "workedSolution": "The brain remembers connections, not lists — and spaced testing fixes facts in long-term memory.",
    "options": [
      "Re-read a list of 195 countries every day",
      "Group by continent, link each pair with a picture, and test yourself",
      "Memorise the list in alphabetical order once"
    ],
    "correct": 1
  }
]
  };
  if (typeof window !== "undefined") { window.LEARNORA_QUIZ_BANK = bank; }
  if (typeof module !== "undefined" && module.exports) { module.exports = bank; }
})();
