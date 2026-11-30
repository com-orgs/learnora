/* Learnora random-quiz bank: How Are Mountains Formed?.
   24 items: 8 easy, 8 medium, 8 hard. Every answer was recomputed independently. */
(function () {
  "use strict";
  var bank = {
    slug: "geography-rivers-mountains-landforms",
    title: "How Are Mountains Formed?",
    items: [
  {
    "id": "rm-01",
    "type": "mcq",
    "difficulty": 1,
    "topic": "landforms",
    "prompt": "What is a landform?",
    "explanation": "Landforms are natural shapes of the Earth's surface.",
    "workedSolution": "Mountains, valleys, plains, plateaus, canyons and deltas are all landforms.",
    "options": [
      "A natural feature of the Earth's surface, such as a mountain or valley",
      "A building made by people",
      "A type of rock only"
    ],
    "correct": 0
  },
  {
    "id": "rm-02",
    "type": "mcq",
    "difficulty": 1,
    "topic": "rivers",
    "prompt": "What are the three jobs a river does?",
    "explanation": "A river wears rock away, carries it, and drops it.",
    "workedSolution": "Erosion near the source, transport downstream, deposition where the water slows.",
    "options": [
      "Erode, transport, deposit",
      "Freeze, melt, evaporate",
      "Dig, build, paint"
    ],
    "correct": 0
  },
  {
    "id": "rm-03",
    "type": "truefalse",
    "difficulty": 1,
    "topic": "rivers",
    "prompt": "Rivers flow from the sea to their source.",
    "explanation": "Water flows downhill, from source to mouth.",
    "workedSolution": "A river starts at its source in high land and ends at its mouth.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1
  },
  {
    "id": "rm-04",
    "type": "mcq",
    "difficulty": 1,
    "topic": "mountains",
    "prompt": "How do fold mountains form?",
    "explanation": "Colliding plates squeeze rock until it folds upward.",
    "workedSolution": "The Himalayas formed as the Indian Plate pushed into the Eurasian Plate.",
    "options": [
      "When two plates collide and rock folds upward",
      "When a river carves a valley",
      "When wind blows sand away"
    ],
    "correct": 0
  },
  {
    "id": "rm-05",
    "type": "matching",
    "difficulty": 1,
    "topic": "river-words",
    "prompt": "Match each river word to its meaning.",
    "explanation": "Each word names one part of a river system.",
    "workedSolution": "Source is the start, tributary joins in, mouth is the end, basin is the whole drained area.",
    "pairs": [
      [
        "Source",
        "Where a river starts"
      ],
      [
        "Tributary",
        "A smaller river joining a larger one"
      ],
      [
        "Mouth",
        "Where a river ends"
      ],
      [
        "Drainage basin",
        "The area drained by a river and its tributaries"
      ]
    ]
  },
  {
    "id": "rm-06",
    "type": "mcq",
    "difficulty": 1,
    "topic": "thames",
    "prompt": "Where is the source of the River Thames?",
    "explanation": "The Thames starts at Seven Springs in the Cotswold Hills.",
    "workedSolution": "From Seven Springs it flows east through Oxford, Reading and London to the sea.",
    "options": [
      "Seven Springs, Gloucestershire",
      "London",
      "The North Sea"
    ],
    "correct": 0
  },
  {
    "id": "rm-07",
    "type": "ordering",
    "difficulty": 1,
    "topic": "river-journey",
    "prompt": "Put the stages of a river in order from source to sea.",
    "explanation": "A river runs from high land to low land.",
    "workedSolution": "Source, young river, middle course, lower course and mouth.",
    "correctOrder": [
      "Source in the hills",
      "Young river in a steep valley",
      "Middle course with meanders",
      "Lower course and mouth at the sea"
    ]
  },
  {
    "id": "rm-08",
    "type": "truefalse",
    "difficulty": 1,
    "topic": "landforms",
    "prompt": "A plateau is a large, flat area of raised land.",
    "explanation": "Plateaus are high and flat with steep sides.",
    "workedSolution": "The Tibetan Plateau is the highest and largest plateau on Earth.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0
  },
  {
    "id": "rm-09",
    "type": "numeric",
    "difficulty": 2,
    "topic": "thames",
    "prompt": "The River Thames is about 346 km long. If you walked 20 km a day, about how many whole days would the walk take? (Round to the nearest whole day.)",
    "explanation": "Divide the length by the daily distance.",
    "workedSolution": "346 ÷ 20 = 17.3, so about 17 days.",
    "correctValue": 17,
    "tolerance": 0
  },
  {
    "id": "rm-10",
    "type": "numeric",
    "difficulty": 2,
    "topic": "rivers",
    "prompt": "A river drops 800 m over 200 km. What is the average fall per kilometre, in metres?",
    "explanation": "Divide the total fall by the length.",
    "workedSolution": "800 ÷ 200 = 4 metres per kilometre.",
    "correctValue": 4,
    "tolerance": 0
  },
  {
    "id": "rm-11",
    "type": "errorspot",
    "difficulty": 2,
    "topic": "records",
    "prompt": "A pupil says: “The Nile carries the most water of any river.” What is wrong?",
    "explanation": "Length and volume are different records.",
    "workedSolution": "Step 3 is wrong. The Nile is longest (about 6,650 km); the Amazon carries the most water.",
    "steps": [
      "Step 1: The Nile is the longest river.",
      "Step 2: The Amazon carries the most water.",
      "Step 3: So the Nile carries the most water."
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
    "id": "rm-12",
    "type": "mcq",
    "difficulty": 2,
    "topic": "valleys",
    "prompt": "What is the difference between a V-shaped valley and a U-shaped valley?",
    "explanation": "Rivers cut V shapes; glaciers scrape U shapes.",
    "workedSolution": "A glacier scrapes the sides straight and the bottom flat.",
    "options": [
      "A V-shaped valley is cut by a river; a U-shaped valley is carved by a glacier",
      "A V-shaped valley is carved by a glacier; a U-shaped valley is cut by a river",
      "There is no difference"
    ],
    "correct": 0
  },
  {
    "id": "rm-13",
    "type": "matching",
    "difficulty": 2,
    "topic": "mountains",
    "prompt": "Match each mountain type to how it forms.",
    "explanation": "Each mountain type has its own formation.",
    "workedSolution": "Fold from collision, fault-block from cracking, volcanic from eruption, dome from a bulge.",
    "pairs": [
      [
        "Fold mountains",
        "Plates collide and rock folds upward"
      ],
      [
        "Fault-block mountains",
        "Crust cracks and one block rises"
      ],
      [
        "Volcanic mountains",
        "Magma erupts and piles up around the vent"
      ],
      [
        "Dome mountains",
        "Magma pushes the crust up into a bulge"
      ]
    ]
  },
  {
    "id": "rm-14",
    "type": "truefalse",
    "difficulty": 2,
    "topic": "deltas",
    "prompt": "A delta forms where a river meets the sea and drops its sediment.",
    "explanation": "Slow water at the mouth cannot carry sediment, so it drops it.",
    "workedSolution": "The dropped sediment builds flat, fan-shaped land at the mouth.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0
  },
  {
    "id": "rm-15",
    "type": "mcq",
    "difficulty": 2,
    "topic": "canyons",
    "prompt": "Which river carved the Grand Canyon?",
    "explanation": "The Colorado River carved the Grand Canyon over millions of years.",
    "workedSolution": "The canyon is in places more than 1,800 metres deep.",
    "options": [
      "The River Thames",
      "The Colorado River",
      "The River Nile"
    ],
    "correct": 1
  },
  {
    "id": "rm-16",
    "type": "ordering",
    "difficulty": 2,
    "topic": "thames",
    "prompt": "Put these Thames places in order from source to sea.",
    "explanation": "The Thames flows east from Gloucestershire to the sea.",
    "workedSolution": "Seven Springs, then Oxford, Reading, Windsor and London, then the Thames Estuary.",
    "correctOrder": [
      "Seven Springs",
      "Oxford",
      "Reading",
      "London"
    ]
  },
  {
    "id": "rm-17",
    "type": "numeric",
    "difficulty": 3,
    "topic": "rivers",
    "prompt": "The Colorado River is about 2,330 km long and the Thames is about 346 km long. About how many times longer is the Colorado? Give the number rounded to one decimal place.",
    "explanation": "Divide the longer river by the shorter one.",
    "workedSolution": "2,330 ÷ 346 = 6.73, about 6.7 times longer.",
    "correctValue": 6.7,
    "tolerance": 0.1
  },
  {
    "id": "rm-18",
    "type": "numeric",
    "difficulty": 3,
    "topic": "rivers",
    "prompt": "A river drops 900 m over 300 km. What is the average fall per kilometre, in metres?",
    "explanation": "Divide the total fall by the length.",
    "workedSolution": "900 ÷ 300 = 3 metres per kilometre.",
    "correctValue": 3,
    "tolerance": 0
  },
  {
    "id": "rm-19",
    "type": "numeric",
    "difficulty": 3,
    "topic": "everest",
    "prompt": "Mount Everest is 8,849 m high. A hill is 120 m high. About how many times higher is Everest? Give the number rounded to the nearest whole number.",
    "explanation": "Divide Everest's height by the hill's height.",
    "workedSolution": "8,849 ÷ 120 = 73.7, about 74 times higher.",
    "correctValue": 74,
    "tolerance": 0
  },
  {
    "id": "rm-20",
    "type": "numeric",
    "difficulty": 3,
    "topic": "thames-severn",
    "prompt": "The Thames is about 346 km long and the Severn is about 354 km long. By how many kilometres is the Severn longer?",
    "explanation": "Subtract the shorter length from the longer one.",
    "workedSolution": "354 − 346 = 8 km.",
    "correctValue": 8,
    "tolerance": 0
  },
  {
    "id": "rm-21",
    "type": "errorspot",
    "difficulty": 3,
    "topic": "landforms",
    "prompt": "A pupil says: “The Tibetan Plateau is a low, flat plain.” What is wrong?",
    "explanation": "Plateaus are raised land, not low land.",
    "workedSolution": "Step 2 is wrong. The Tibetan Plateau is high, flat and steep-sided — a plateau, not a plain.",
    "steps": [
      "Step 1: The Tibetan Plateau is flat on top.",
      "Step 2: It is low land.",
      "Step 3: So it is a plain."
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
    "id": "rm-22",
    "type": "mcq",
    "difficulty": 3,
    "topic": "people",
    "prompt": "Why can taking too much water from a river damage its lower course?",
    "explanation": "Taking water upstream leaves less for downstream.",
    "workedSolution": "The Colorado River now rarely reaches the sea.",
    "options": [
      "The river gets too wide",
      "The lower course can dry up, as the Colorado River has done",
      "The water gets colder"
    ],
    "correct": 1
  },
  {
    "id": "rm-23",
    "type": "matching",
    "difficulty": 3,
    "topic": "landforms",
    "prompt": "Match each landform to its description.",
    "explanation": "Shape and height tell landforms apart.",
    "workedSolution": "Plateau is high and flat, plain is low and flat, canyon is deep and narrow, delta is at the mouth.",
    "pairs": [
      [
        "Plateau",
        "High, flat land with steep sides"
      ],
      [
        "Plain",
        "Low, flat land, good for farming"
      ],
      [
        "Canyon",
        "Deep, narrow valley with steep sides"
      ],
      [
        "Delta",
        "Flat land built at a river's mouth"
      ]
    ]
  },
  {
    "id": "rm-24",
    "type": "mcq",
    "difficulty": 3,
    "topic": "everest",
    "prompt": "How high is Mount Everest above sea level?",
    "explanation": "Everest is 8,849 metres above sea level.",
    "workedSolution": "It is the highest mountain on Earth, in the Himalayas.",
    "options": [
      "About 4,849 metres",
      "About 8,849 metres",
      "About 12,849 metres"
    ],
    "correct": 1
  }
]
  };
  if (typeof window !== "undefined") { window.LEARNORA_QUIZ_BANK = bank; }
  if (typeof module !== "undefined" && module.exports) { module.exports = bank; }
})();
