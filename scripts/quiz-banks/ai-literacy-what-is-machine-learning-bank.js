/* Learnora random-quiz bank: What Is Machine Learning?.
   24 items: 8 easy, 8 medium, 8 hard. Every percentage was recomputed independently in Python; 0 failed. */
(function () {
  "use strict";
  var bank = {
    slug: "ai-literacy-what-is-machine-learning",
    title: "What Is Machine Learning?",
    items: [
  {
    "id": "ml-01",
    "type": "mcq",
    "difficulty": 1,
    "topic": "ml-definition",
    "prompt": "What is machine learning?",
    "options": [
      "A program that learns patterns from examples",
      "A program that follows rules a person wrote",
      "A type of computer hardware",
      "A way to print photos"
    ],
    "correct": 0,
    "explanation": "Machine learning finds patterns in examples instead of following written rules.",
    "workedSolution": "Show a program many labelled examples and it learns the patterns; that is machine learning."
  },
  {
    "id": "ml-02",
    "type": "numeric",
    "difficulty": 1,
    "topic": "test-scores",
    "prompt": "A model gets 90 of 100 test photos right. What is its test score as a percentage? Give the number.",
    "correctValue": 90,
    "tolerance": 0,
    "explanation": "Accuracy is correct answers divided by total test examples, times 100.",
    "workedSolution": "90 ÷ 100 = 0.90, so 90%."
  },
  {
    "id": "ml-03",
    "type": "truefalse",
    "difficulty": 1,
    "topic": "training-data",
    "prompt": "Training data is the set of examples a model learns patterns from.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0,
    "explanation": "The labelled examples are what the model learns from.",
    "workedSolution": "True. For a cat and dog program, the training data is labelled photos of cats and dogs."
  },
  {
    "id": "ml-04",
    "type": "mcq",
    "difficulty": 1,
    "topic": "rules-vs-learning",
    "prompt": "Which job is best for machine learning?",
    "options": [
      "Telling cats from dogs in photos",
      "Opening a gate when a card is scanned",
      "Ringing an alarm at a set time",
      "Adding two numbers"
    ],
    "correct": 0,
    "explanation": "Telling cats from dogs needs judgement from examples, not a fixed rule.",
    "workedSolution": "A gate, an alarm and addition all follow fixed rules. Cats and dogs need patterns learned from examples."
  },
  {
    "id": "ml-05",
    "type": "numeric",
    "difficulty": 1,
    "topic": "train-test-split",
    "prompt": "In an 80/20 split of 500 photos, how many photos are used for training? Give the number.",
    "correctValue": 400,
    "tolerance": 0,
    "explanation": "80% of the photos go to training.",
    "workedSolution": "80% of 500 = 400 photos for training; 100 for testing."
  },
  {
    "id": "ml-06",
    "type": "errorspot",
    "difficulty": 1,
    "topic": "honest-testing",
    "prompt": "A student explains testing in three steps. Which step is wrong? Step 1: Split the labelled photos into training and test piles. Step 2: Train on the training pile. Step 3: Test on the training pile.",
    "steps": [
      "Step 1: Split the labelled photos into training and test piles.",
      "Step 2: Train on the training pile.",
      "Step 3: Test on the training pile."
    ],
    "options": [
      "Step 1",
      "Step 2",
      "Step 3",
      "No mistake"
    ],
    "correct": 2,
    "explanation": "Test on the unseen test pile, not on the photos it trained on.",
    "workedSolution": "Step 3 is wrong. Test on the test pile — photos the model has never seen."
  },
  {
    "id": "ml-07",
    "type": "mcq",
    "difficulty": 1,
    "topic": "training-data",
    "prompt": "What is a label in training data?",
    "options": [
      "The correct answer attached to an example",
      "The name of the computer",
      "The size of the photo",
      "The date the photo was taken"
    ],
    "correct": 0,
    "explanation": "A label says what the example is — for example, cat or dog.",
    "workedSolution": "A photo labelled \"cat\" tells the model the right answer for that photo."
  },
  {
    "id": "ml-08",
    "type": "numeric",
    "difficulty": 1,
    "topic": "test-scores",
    "prompt": "A model gets 196 of 200 test photos right. What is its test score as a percentage? Give the number.",
    "correctValue": 98,
    "tolerance": 0,
    "explanation": "Divide correct answers by total test examples and multiply by 100.",
    "workedSolution": "196 ÷ 200 = 0.98, so 98%."
  },
  {
    "id": "ml-09",
    "type": "numeric",
    "difficulty": 2,
    "topic": "test-scores",
    "prompt": "A model gets 138 of 150 test photos right. What is its test score as a percentage? Give the number.",
    "correctValue": 92,
    "tolerance": 0,
    "explanation": "Divide correct answers by total test examples and multiply by 100.",
    "workedSolution": "138 ÷ 150 = 0.92, so 92%."
  },
  {
    "id": "ml-10",
    "type": "mcq",
    "difficulty": 2,
    "topic": "training-data",
    "prompt": "A training set has 900 dog photos and 100 cat photos. What problem will the model most likely have?",
    "options": [
      "It will call many cats \"dogs\"",
      "It will refuse to run",
      "It will only work on dogs",
      "It will print the photos"
    ],
    "correct": 0,
    "explanation": "The model saw nine times more dogs, so \"dog\" is its safe guess.",
    "workedSolution": "Unbalanced data: 900 dogs vs 100 cats. Fix it by adding labelled cat photos until the groups are balanced."
  },
  {
    "id": "ml-11",
    "type": "errorspot",
    "difficulty": 2,
    "topic": "overfitting",
    "prompt": "A student explains overfitting in three steps. Which step is wrong? Step 1: A model memorises its training photos. Step 2: It scores brilliantly on those photos. Step 3: That proves it has learned the general pattern.",
    "steps": [
      "Step 1: A model memorises its training photos.",
      "Step 2: It scores brilliantly on those photos.",
      "Step 3: That proves it has learned the general pattern."
    ],
    "options": [
      "Step 1",
      "Step 2",
      "Step 3",
      "No mistake"
    ],
    "correct": 2,
    "explanation": "Memorising is not learning; only a score on unseen photos shows real learning.",
    "workedSolution": "Step 3 is wrong. A high score on training photos may only be memory — test on new photos to check."
  },
  {
    "id": "ml-12",
    "type": "numeric",
    "difficulty": 2,
    "topic": "test-scores",
    "prompt": "A model gets 45 of 50 cat photos right and 40 of 50 dog photos right. What is its overall test score as a percentage? Give the number.",
    "correctValue": 85,
    "tolerance": 0,
    "explanation": "Add the correct answers, then divide by the total.",
    "workedSolution": "45 + 40 = 85 correct out of 100. 85 ÷ 100 = 0.85, so 85%."
  },
  {
    "id": "ml-13",
    "type": "ordering",
    "difficulty": 2,
    "topic": "training-loop",
    "prompt": "Put the three steps of training in order.",
    "correctOrder": [
      "The model makes a guess on a training photo",
      "The guess is compared with the label",
      "The model adjusts itself a little to reduce the error"
    ],
    "explanation": "Guess, compare, adjust — then repeat.",
    "workedSolution": "1. Guess. 2. Compare with the label. 3. Adjust the parameters a little. Repeat thousands of times."
  },
  {
    "id": "ml-14",
    "type": "truefalse",
    "difficulty": 2,
    "topic": "confidence",
    "prompt": "If a model is completely confident about an answer, the answer must be right.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1,
    "explanation": "Confidence shows how strong the pattern match was, not whether the answer is true.",
    "workedSolution": "False. A model can be completely sure and completely wrong — for example, a cat-shaped cake."
  },
  {
    "id": "ml-15",
    "type": "mcq",
    "difficulty": 2,
    "topic": "everyday-ml",
    "prompt": "Which of these is an example of machine learning?",
    "options": [
      "A spam filter that learned from labelled emails",
      "A lift that goes to floor 3 when you press 3",
      "A calculator adding 2 + 2",
      "A clock showing the time"
    ],
    "correct": 0,
    "explanation": "The spam filter learned patterns from labelled examples.",
    "workedSolution": "The lift, the calculator and the clock all follow fixed rules. The spam filter learned from examples."
  },
  {
    "id": "ml-16",
    "type": "matching",
    "difficulty": 2,
    "topic": "ml-vocabulary",
    "prompt": "Match each machine-learning word to its meaning.",
    "pairs": [
      [
        "Training data",
        "The labelled examples a model learns from"
      ],
      [
        "Label",
        "The correct answer attached to an example"
      ],
      [
        "Model",
        "The trained program that turns an input into an output"
      ],
      [
        "Overfitting",
        "Memorising the training data instead of learning the pattern"
      ]
    ],
    "explanation": "These four words are the core vocabulary of this lesson.",
    "workedSolution": "Training data: the examples. Label: the answer. Model: the trained program. Overfitting: memorising, not learning."
  },
  {
    "id": "ml-17",
    "type": "numeric",
    "difficulty": 3,
    "topic": "test-scores",
    "prompt": "A model gets 94 of 100 cat photos right and 91 of 100 dog photos right. What is its overall test score as a percentage? Give the number.",
    "correctValue": 92.5,
    "tolerance": 0.01,
    "explanation": "Add the correct answers, then divide by the total.",
    "workedSolution": "94 + 91 = 185 correct out of 200. 185 ÷ 200 = 0.925, so 92.5%."
  },
  {
    "id": "ml-18",
    "type": "errorspot",
    "difficulty": 3,
    "topic": "training-data",
    "prompt": "A student explains how to fix a weak model in three steps. Which step is wrong? Step 1: Look at which photos the model gets wrong. Step 2: Add more labelled photos of the kinds it gets wrong. Step 3: Test the improved model on the same photos it trained on.",
    "steps": [
      "Step 1: Look at which photos the model gets wrong.",
      "Step 2: Add more labelled photos of the kinds it gets wrong.",
      "Step 3: Test the improved model on the same photos it trained on."
    ],
    "options": [
      "Step 1",
      "Step 2",
      "Step 3",
      "No mistake"
    ],
    "correct": 2,
    "explanation": "Always test on photos the model has never seen.",
    "workedSolution": "Step 3 is wrong. Test the improved model on new, unseen photos — a score on training photos may only be memory."
  },
  {
    "id": "ml-19",
    "type": "numeric",
    "difficulty": 3,
    "topic": "train-test-split",
    "prompt": "In an 80/20 split of 1,000 photos, how many photos are used for testing? Give the number.",
    "correctValue": 200,
    "tolerance": 0,
    "explanation": "20% of the photos go to testing.",
    "workedSolution": "20% of 1,000 = 200 photos for testing; 800 for training."
  },
  {
    "id": "ml-20",
    "type": "mcq",
    "difficulty": 3,
    "topic": "coverage",
    "prompt": "A voice assistant understands adult voices well but misunderstands children. What is the most likely cause?",
    "options": [
      "Children's voices were missing or rare in the training data",
      "Children speak too quietly for any computer",
      "The assistant is broken",
      "Children ask harder questions"
    ],
    "correct": 0,
    "explanation": "A model can only learn patterns that are in its training data.",
    "workedSolution": "This is a coverage problem: children's voices were missing from the training data. The fix is to include them."
  },
  {
    "id": "ml-21",
    "type": "ordering",
    "difficulty": 3,
    "topic": "ml-pipeline",
    "prompt": "Put these steps in order to build and test a cat and dog model.",
    "correctOrder": [
      "Collect labelled photos of cats and dogs",
      "Split them into training and test piles",
      "Train the model on the training pile",
      "Test it on the unseen test pile and look at the mistakes"
    ],
    "explanation": "Collect, split, train, then test on unseen examples.",
    "workedSolution": "1. Collect labelled photos. 2. Split 80/20. 3. Train. 4. Test on unseen photos and study the mistakes."
  },
  {
    "id": "ml-22",
    "type": "truefalse",
    "difficulty": 3,
    "topic": "ml-definition",
    "prompt": "Machine learning means a program follows rules a person wrote down for every situation.",
    "options": [
      "True",
      "False"
    ],
    "correct": 1,
    "explanation": "That describes a rule-based program; machine learning finds patterns in examples.",
    "workedSolution": "False. Machine learning learns patterns from examples; rule-based programs follow written rules."
  },
  {
    "id": "ml-23",
    "type": "numeric",
    "difficulty": 3,
    "topic": "test-scores",
    "prompt": "A model is tested on 200 photos and gets 60 wrong. What is its test score as a percentage? Give the number.",
    "correctValue": 70,
    "tolerance": 0,
    "explanation": "First work out how many it got right.",
    "workedSolution": "Correct answers: 200 − 60 = 140. Score: 140 ÷ 200 = 0.70, so 70%."
  },
  {
    "id": "ml-24",
    "type": "mcq",
    "difficulty": 3,
    "topic": "test-scores",
    "prompt": "Filter A scores 99% on its training emails. Filter B scores 92% on emails it has never seen. Which result is more trustworthy?",
    "options": [
      "Filter B, because it was tested on unseen emails",
      "Filter A, because 99% is higher",
      "Both are equally trustworthy",
      "Neither can be trusted at all"
    ],
    "correct": 0,
    "explanation": "A score on unseen examples shows real learning; a score on training examples may be memory.",
    "workedSolution": "Filter B. Filter A's 99% may only be memorising the emails it trained on."
  }
]
  };
  if (typeof window !== "undefined") { window.LEARNORA_QUIZ_BANK = bank; }
  if (typeof module !== "undefined" && module.exports) { module.exports = bank; }
})();
