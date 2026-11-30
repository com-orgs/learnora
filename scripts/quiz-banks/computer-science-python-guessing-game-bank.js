/* Learnora random-quiz bank: Make a Number Guessing Game in Python.
   24 items: 8 easy, 8 medium, 8 hard. The full game was run in Python 3 with scripted inputs (win in 1, win in 3, lose in 10) and every calculation recomputed; 0 failed. */
(function () {
  "use strict";
  var bank = {
    slug: "computer-science-python-guessing-game",
    title: "Make a Number Guessing Game in Python",
    items: [
  {
    "id": "gg-01",
    "type": "mcq",
    "difficulty": 1,
    "topic": "randint",
    "prompt": "What does random.randint(1, 10) return?",
    "options": [
      "A random whole number from 1 to 10",
      "Always 10",
      "A random decimal number",
      "The number 1"
    ],
    "correct": 0,
    "explanation": "randint picks a whole number in the range, with both ends included.",
    "workedSolution": "random.randint(1, 10) can return 1, 2, 3, 4, 5, 6, 7, 8, 9 or 10."
  },
  {
    "id": "gg-02",
    "type": "numeric",
    "difficulty": 1,
    "topic": "randint",
    "prompt": "How many numbers can random.randint(1, 20) pick? Give the number.",
    "correctValue": 20,
    "tolerance": 0,
    "explanation": "Count the whole numbers from 1 to 20, including both ends.",
    "workedSolution": "20 − 1 + 1 = 20 possible numbers."
  },
  {
    "id": "gg-03",
    "type": "truefalse",
    "difficulty": 1,
    "topic": "randint",
    "prompt": "random.randint(1, 20) can never pick the number 1.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1,
    "explanation": "Both ends of the range are included, so 1 is possible.",
    "workedSolution": "False. randint(1, 20) can pick 1 or 20 or anything in between."
  },
  {
    "id": "gg-04",
    "type": "mcq",
    "difficulty": 1,
    "topic": "input-conversion",
    "prompt": "Why do we write int(input(...)) in the guessing game?",
    "options": [
      "To make the question longer",
      "To turn the typed text into a number",
      "To print the guess",
      "To pick the secret number"
    ],
    "correct": 1,
    "explanation": "input() returns text; int() converts it so it can be compared with the secret number.",
    "workedSolution": "Without int(), guess would be the text \"7\", not the number 7."
  },
  {
    "id": "gg-05",
    "type": "numeric",
    "difficulty": 1,
    "topic": "loop-counting",
    "prompt": "How many times does this loop run? count = 0, while count < 3: count = count + 1",
    "correctValue": 3,
    "tolerance": 0,
    "explanation": "The loop runs while count is less than 3.",
    "workedSolution": "Count goes 0, 1, 2, 3. The loop runs 3 times and stops when count reaches 3."
  },
  {
    "id": "gg-06",
    "type": "errorspot",
    "difficulty": 1,
    "topic": "import-random",
    "prompt": "A student writes three lines. Which line is wrong? Line 1: secret = random.randint(1, 20) Line 2: guess = int(input(\"Guess: \")) Line 3: print(guess)",
    "steps": [
      "Line 1: secret = random.randint(1, 20)",
      "Line 2: guess = int(input(\"Guess: \"))",
      "Line 3: print(guess)"
    ],
    "options": [
      "Line 1",
      "Line 2",
      "Line 3",
      "No mistake"
    ],
    "correct": 0,
    "explanation": "random is a module that must be imported before it is used.",
    "workedSolution": "Line 1 is wrong on its own: the program needs import random at the top, or Python reports a NameError."
  },
  {
    "id": "gg-07",
    "type": "mcq",
    "difficulty": 1,
    "topic": "hints",
    "prompt": "The secret number is 12 and the player guesses 5. What should the program print?",
    "options": [
      "Too low. Try again.",
      "Too high. Try again.",
      "You got it!",
      "Out of guesses!"
    ],
    "correct": 0,
    "explanation": "5 is less than 12, so the guess is too low.",
    "workedSolution": "5 < 12, so the elif branch prints \"Too low. Try again.\""
  },
  {
    "id": "gg-08",
    "type": "numeric",
    "difficulty": 1,
    "topic": "guess-limit",
    "prompt": "The guess limit is 10 and Sara has used 7 guesses. How many does she have left? Give the number.",
    "correctValue": 3,
    "tolerance": 0,
    "explanation": "Subtract the guesses used from the limit.",
    "workedSolution": "10 − 7 = 3 guesses left."
  },
  {
    "id": "gg-09",
    "type": "mcq",
    "difficulty": 2,
    "topic": "hints",
    "prompt": "The secret number is 8. The player guesses 8. Which branch of the if/elif/else runs?",
    "options": [
      "The if branch, because the guess equals the secret number",
      "The elif branch",
      "The else branch",
      "All three branches"
    ],
    "correct": 0,
    "explanation": "Python runs the first branch whose condition is true.",
    "workedSolution": "guess == secret is true (8 == 8), so the if branch prints \"You got it!\""
  },
  {
    "id": "gg-10",
    "type": "numeric",
    "difficulty": 2,
    "topic": "loop-counting",
    "prompt": "How many times does this loop print Hello? count = 0, while count < 4: print(\"Hello\"), count = count + 1",
    "correctValue": 4,
    "tolerance": 0,
    "explanation": "The loop runs while count is less than 4.",
    "workedSolution": "Count goes 0, 1, 2, 3, 4. The loop runs 4 times, so Hello prints 4 times."
  },
  {
    "id": "gg-11",
    "type": "errorspot",
    "difficulty": 2,
    "topic": "assignment-vs-comparison",
    "prompt": "A student writes three lines. Which line is wrong? Line 1: if guess == secret: Line 2: print(\"You got it!\") Line 3: if guess = secret: print(\"Win!\")",
    "steps": [
      "Line 1: if guess == secret:",
      "Line 2: print(\"You got it!\")",
      "Line 3: if guess = secret: print(\"Win!\")"
    ],
    "options": [
      "Line 1",
      "Line 2",
      "Line 3",
      "No mistake"
    ],
    "correct": 2,
    "explanation": "A comparison needs ==; a single = stores a value and is a SyntaxError in an if.",
    "workedSolution": "Line 3 is wrong. It should be if guess == secret:. A single = is for storing a value."
  },
  {
    "id": "gg-12",
    "type": "numeric",
    "difficulty": 2,
    "topic": "randint",
    "prompt": "How many numbers can random.randint(1, 50) pick? Give the number.",
    "correctValue": 50,
    "tolerance": 0,
    "explanation": "Count the whole numbers from 1 to 50, including both ends.",
    "workedSolution": "50 − 1 + 1 = 50 possible numbers."
  },
  {
    "id": "gg-13",
    "type": "ordering",
    "difficulty": 2,
    "topic": "game-steps",
    "prompt": "Put these steps in order to build the guessing game.",
    "correctOrder": [
      "Import random and pick a secret number",
      "Set guesses to 0 and won to False",
      "Loop while guesses is less than 10",
      "Ask for a guess, count it, and give a hint"
    ],
    "explanation": "Set up first, then loop: ask, count, hint.",
    "workedSolution": "1. import random; pick the secret number. 2. guesses = 0; won = False. 3. while guesses < 10. 4. Ask, count, hint."
  },
  {
    "id": "gg-14",
    "type": "truefalse",
    "difficulty": 2,
    "topic": "loop-counting",
    "prompt": "If the line guesses = guesses + 1 is left out of the loop, the loop still stops after 10 guesses.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1,
    "explanation": "Without the counting line, guesses stays at 0 and the loop never ends.",
    "workedSolution": "False. The counter must increase inside the loop, or the loop runs forever."
  },
  {
    "id": "gg-15",
    "type": "mcq",
    "difficulty": 2,
    "topic": "hints",
    "prompt": "The secret number is 15. Guesses: 10, 20, 15. What is the final message?",
    "options": [
      "You guessed it in 3 tries.",
      "You guessed it in 2 tries.",
      "Out of guesses!",
      "Too high. Try again."
    ],
    "correct": 0,
    "explanation": "10 is too low, 20 is too high, 15 is correct on the third guess.",
    "workedSolution": "Guess 10: too low. Guess 20: too high. Guess 15: correct. won is True and guesses is 3."
  },
  {
    "id": "gg-16",
    "type": "matching",
    "difficulty": 2,
    "topic": "game-parts",
    "prompt": "Match each line of the game to its job.",
    "pairs": [
      [
        "import random",
        "Load the module that picks random numbers"
      ],
      [
        "secret = random.randint(1, 20)",
        "Pick the secret number"
      ],
      [
        "guesses = guesses + 1",
        "Count one more guess"
      ],
      [
        "break",
        "Jump out of the loop when the player wins"
      ]
    ],
    "explanation": "Each line has one job in the game.",
    "workedSolution": "import random loads the module. randint picks the secret number. guesses = guesses + 1 counts. break leaves the loop."
  },
  {
    "id": "gg-17",
    "type": "numeric",
    "difficulty": 3,
    "topic": "randint",
    "prompt": "How many numbers can random.randint(1, 100) pick? Give the number.",
    "correctValue": 100,
    "tolerance": 0,
    "explanation": "Count the whole numbers from 1 to 100, including both ends.",
    "workedSolution": "100 − 1 + 1 = 100 possible numbers."
  },
  {
    "id": "gg-18",
    "type": "errorspot",
    "difficulty": 3,
    "topic": "break-missing",
    "prompt": "A student writes this loop body. Which line is wrong? Line 1: if guess == secret: Line 2: print(\"You got it!\") Line 3: won = True (with no break after it)",
    "steps": [
      "Line 1: if guess == secret:",
      "Line 2: print(\"You got it!\")",
      "Line 3: won = True, then the loop continues to the next guess"
    ],
    "options": [
      "Line 1",
      "Line 2",
      "Line 3",
      "No mistake"
    ],
    "correct": 2,
    "explanation": "Without break, the loop keeps asking for guesses even after the player has won.",
    "workedSolution": "Line 3 is wrong: after won = True the program needs break, or it asks for another guess after a win."
  },
  {
    "id": "gg-19",
    "type": "numeric",
    "difficulty": 3,
    "topic": "loop-counting",
    "prompt": "How many times does this loop run? n = 1, while n <= 4: print(n), n = n + 1",
    "correctValue": 4,
    "tolerance": 0,
    "explanation": "The loop runs once for each value of n from 1 to 4.",
    "workedSolution": "n goes 1, 2, 3, 4, then 5. The loop runs 4 times and prints 1, 2, 3, 4."
  },
  {
    "id": "gg-20",
    "type": "mcq",
    "difficulty": 3,
    "topic": "hints",
    "prompt": "The secret number is 6. Guesses: 9, 3, 6. Which hints does the player get, in order?",
    "options": [
      "Too high, too low, You got it!",
      "Too low, too high, You got it!",
      "Too high, too high, You got it!",
      "Too low, too low, You got it!"
    ],
    "correct": 0,
    "explanation": "9 is greater than 6, 3 is less than 6, 6 equals 6.",
    "workedSolution": "Guess 9: too high. Guess 3: too low. Guess 6: correct, in 3 tries."
  },
  {
    "id": "gg-21",
    "type": "ordering",
    "difficulty": 3,
    "topic": "hint-order",
    "prompt": "Put these steps in order for one guess inside the loop.",
    "correctOrder": [
      "Ask for a guess and convert it to a number",
      "Add 1 to the guess count",
      "Compare the guess with the secret number",
      "Print the hint for that guess"
    ],
    "explanation": "Ask, count, compare, then hint.",
    "workedSolution": "1. Ask and convert. 2. guesses = guesses + 1. 3. Compare with if/elif/else. 4. Print too low, too high or You got it!"
  },
  {
    "id": "gg-22",
    "type": "truefalse",
    "difficulty": 3,
    "topic": "input-conversion",
    "prompt": "If the player types 7, input() returns the number 7.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1,
    "explanation": "input() always returns text, even when the player types digits.",
    "workedSolution": "False. input() returns the text \"7\". int() converts it to the number 7."
  },
  {
    "id": "gg-23",
    "type": "numeric",
    "difficulty": 3,
    "topic": "guess-limit",
    "prompt": "The guess limit is 10. Omar used 4 guesses and won. How many guesses did he have left? Give the number.",
    "correctValue": 6,
    "tolerance": 0,
    "explanation": "Subtract the guesses used from the limit.",
    "workedSolution": "10 − 4 = 6 guesses left."
  },
  {
    "id": "gg-24",
    "type": "mcq",
    "difficulty": 3,
    "topic": "game-parts",
    "prompt": "What does the won variable do in the finished game?",
    "options": [
      "It remembers whether the player has won, so the final message is correct",
      "It picks the secret number",
      "It counts the guesses",
      "It prints the hints"
    ],
    "correct": 0,
    "explanation": "won starts as False and becomes True only on a correct guess.",
    "workedSolution": "won = False at the start. A correct guess sets won = True, so the final if prints the win message instead of Out of guesses!"
  }
]
  };
  if (typeof window !== "undefined") { window.LEARNORA_QUIZ_BANK = bank; }
  if (typeof module !== "undefined" && module.exports) { module.exports = bank; }
})();
