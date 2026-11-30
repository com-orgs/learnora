/* Wave 12 tool tests — discount/tip, word counter, graph plotter,
   flashcards. Expected values were cross-checked against Python
   before this file was written. Run: node scripts/tools-test-wave12.cjs */
"use strict";

const assert = require("node:assert");
const discountTip = require("./tools/discount-tip-calculator.js");
const wordCounter = require("./tools/word-counter.js");
const graph = require("./tools/graph-plotter.js");
const flashcards = require("./tools/flashcards.js");

let passed = 0;
function check(name, fn) {
  fn();
  passed++;
  console.log("PASS: " + name);
}

/* --- discount / tip --- */
check("discount 20% off $60 -> save $12, pay $48", () => {
  const r = discountTip.discount(60, 20, "percent");
  assert.strictEqual(r.ok, true);
  assert.strictEqual(r.off, 12);
  assert.strictEqual(r.pay, 48);
});
check("discount $5 off $20 -> pay $15", () => {
  const r = discountTip.discount(20, 5, "fixed");
  assert.strictEqual(r.off, 5);
  assert.strictEqual(r.pay, 15);
});
check("discount 50% off $99.99 -> save $50, pay $49.99", () => {
  const r = discountTip.discount(99.99, 50, "percent");
  assert.strictEqual(r.off, 50);
  assert.strictEqual(r.pay, 49.99);
});
check("discount 100% off -> pay $0", () => {
  const r = discountTip.discount(25, 100, "percent");
  assert.strictEqual(r.pay, 0);
  assert.strictEqual(r.off, 25);
});
check("discount rejects fixed amount above the price", () => {
  assert.strictEqual(discountTip.discount(10, 11, "fixed").ok, false);
});
check("discount rejects percentage above 100", () => {
  assert.strictEqual(discountTip.discount(10, 101, "percent").ok, false);
});
check("tip 15% on $48 split 4 -> tip $7.20, total $55.20, $13.80 each", () => {
  const r = discountTip.tip(48, 15, 4);
  assert.strictEqual(r.tip, 7.2);
  assert.strictEqual(r.total, 55.2);
  assert.strictEqual(r.perPerson, 13.8);
});
check("tip 10% on $100 for 1 person -> tip $10, total $110", () => {
  const r = discountTip.tip(100, 10, 1);
  assert.strictEqual(r.tip, 10);
  assert.strictEqual(r.total, 110);
  assert.strictEqual(r.perPerson, 110);
});
check("tip 20% on $33.33 split 3 -> tip $6.67, total $40, $13.33 each", () => {
  const r = discountTip.tip(33.33, 20, 3);
  assert.strictEqual(r.tip, 6.67);
  assert.strictEqual(r.total, 40);
  assert.strictEqual(r.perPerson, 13.33);
});
check("tip rejects splitting between 0 people", () => {
  assert.strictEqual(discountTip.tip(50, 10, 0).ok, false);
});

/* --- word counter --- */
const SAMPLE = "Fractions are parts of a whole. A fraction has a numerator on top and a denominator below. Fractions help us share things fairly.";
check("word counter on the fractions paragraph", () => {
  const r = wordCounter.countText(SAMPLE);
  assert.strictEqual(r.words, 23);
  assert.strictEqual(r.characters, 129);
  assert.strictEqual(r.charactersNoSpaces, 107);
  assert.strictEqual(r.sentences, 3);
  assert.strictEqual(r.paragraphs, 1);
  assert.strictEqual(r.topWords[0].word, "fractions");
  assert.strictEqual(r.topWords[0].count, 2);
});
check("word counter on empty text", () => {
  const r = wordCounter.countText("");
  assert.strictEqual(r.words, 0);
  assert.strictEqual(r.sentences, 0);
  assert.strictEqual(r.paragraphs, 0);
  assert.deepStrictEqual(r.topWords, []);
});
check("word counter counts two paragraphs", () => {
  const r = wordCounter.countText("First para here.\n\nSecond para here.");
  assert.strictEqual(r.paragraphs, 2);
  assert.strictEqual(r.words, 6);
  assert.strictEqual(r.sentences, 2);
});
check("word counter reading time: 400 words is 2 minutes", () => {
  const r = wordCounter.countText(("word ".repeat(400)).trim());
  assert.strictEqual(r.words, 400);
  assert.strictEqual(r.readingMinutes, 2);
});
check("word counter ignores stopwords in the top-words list", () => {
  const r = wordCounter.countText("The cat sat on the mat. The cat is happy.");
  assert.strictEqual(r.words, 10);
  assert.strictEqual(r.topWords[0].word, "cat");
  assert.strictEqual(r.topWords[0].count, 2);
  assert.ok(!r.topWords.some((w) => w.word === "the"));
});

/* --- graph plotter --- */
function approx(actual, expected, tol) {
  assert.ok(Math.abs(actual - expected) <= (tol || 0.000001),
    "expected " + expected + ", got " + actual);
}
check("graph y=x^2 at -2,-1,0,1,2", () => {
  const pts = graph.samplePoints("x^2", -2, 2, 4).points;
  assert.deepStrictEqual(pts.map((p) => p.y), [4, 1, 0, 1, 4]);
});
check("graph y=2x+3 at 0,1,2", () => {
  const pts = graph.samplePoints("2*x+3", 0, 2, 2).points;
  assert.deepStrictEqual(pts.map((p) => p.y), [3, 5, 7]);
});
check("graph y=sin(x) at 0, pi/2, pi", () => {
  const pts = graph.samplePoints("sin(x)", 0, Math.PI, 2).points;
  approx(pts[0].y, 0);
  approx(pts[1].y, 1);
  approx(pts[2].y, 0);
});
check("graph y=sqrt(x) is undefined below zero", () => {
  const pts = graph.samplePoints("sqrt(x)", -1, 1, 2).points;
  assert.ok(Number.isNaN(pts[0].y));
  assert.strictEqual(pts[1].y, 0);
  assert.strictEqual(pts[2].y, 1);
});
check("graph rejects an incomplete expression", () => {
  assert.strictEqual(graph.samplePoints("x^2 + ", 0, 1, 2).ok, false);
});
check("graph rejects a disallowed character", () => {
  assert.strictEqual(graph.samplePoints("x; alert(1)", 0, 1, 2).ok, false);
});
check("graph rejects an unknown name", () => {
  assert.strictEqual(graph.samplePoints("foo(x)", 0, 1, 2).ok, false);
});
check("graph y=1/x has a gap at zero", () => {
  const pts = graph.samplePoints("1/x", -1, 1, 2).points;
  assert.strictEqual(pts[0].y, -1);
  assert.ok(!isFinite(pts[1].y));
  assert.strictEqual(pts[2].y, 1);
});

/* --- flashcards --- */
check("sample deck has 8 cards, none known yet", () => {
  const p = flashcards.deckProgress(flashcards.sampleDeck());
  assert.strictEqual(p.total, 8);
  assert.strictEqual(p.known, 0);
  assert.strictEqual(p.learning, 8);
  assert.strictEqual(p.percentKnown, 0);
});
check("deck progress counts known cards", () => {
  const deck = flashcards.sampleDeck();
  deck.cards[0].known = true;
  deck.cards[1].known = true;
  const p = flashcards.deckProgress(deck);
  assert.strictEqual(p.known, 2);
  assert.strictEqual(p.learning, 6);
  assert.strictEqual(p.percentKnown, 25);
});
check("shuffle is a seeded permutation (same seed, same order)", () => {
  const a = flashcards.shuffledOrder(8, 42);
  const b = flashcards.shuffledOrder(8, 42);
  assert.deepStrictEqual(a, b);
  assert.deepStrictEqual(a.slice().sort((x, y) => x - y), [0, 1, 2, 3, 4, 5, 6, 7]);
});
check("card validation rejects a blank front or back", () => {
  assert.strictEqual(flashcards.isValidCard("", "answer").ok, false);
  assert.strictEqual(flashcards.isValidCard("question", "  ").ok, false);
  assert.strictEqual(flashcards.isValidCard("question", "answer").ok, true);
});

console.log("\n" + passed + " Wave 12 tool tests PASSED.");
