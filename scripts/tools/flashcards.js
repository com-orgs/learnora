/* Learnora flashcards — same-origin, dependency-free.
   Cards are stored in localStorage (not sessionStorage) so a deck
   survives closing the browser. Nothing is sent anywhere; there is
   no account. Pure functions are exported for Node testing; the
   browser wiring below only runs when document exists. No eval,
   no innerHTML. */
(function () {
  "use strict";

  var STORAGE_KEY = "learnora-flashcards-v1";

  function uid() {
    return "c" + Date.now().toString(36) + Math.floor(Math.random() * 100000).toString(36);
  }

  function sampleDeck() {
    return {
      id: "sample-maths-terms",
      name: "Maths Terms",
      cards: [
        { id: "s1", front: "Fraction", back: "A part of a whole, written with a numerator over a denominator.", known: false },
        { id: "s2", front: "Numerator", back: "The top number of a fraction. It tells you how many parts you have.", known: false },
        { id: "s3", front: "Denominator", back: "The bottom number of a fraction. It tells you how many equal parts the whole is split into.", known: false },
        { id: "s4", front: "Percentage", back: "A number out of 100. 25% means 25 out of every 100.", known: false },
        { id: "s5", front: "Equation", back: "A number sentence with an equals sign, where both sides have the same value.", known: false },
        { id: "s6", front: "Variable", back: "A letter, such as x, that stands for a number we do not know yet.", known: false },
        { id: "s7", front: "Perimeter", back: "The total distance around the outside of a shape.", known: false },
        { id: "s8", front: "Area", back: "The amount of surface a shape covers, measured in square units.", known: false }
      ]
    };
  }

  function makeCard(front, back) {
    return { id: uid(), front: front.trim(), back: back.trim(), known: false };
  }

  function isValidCard(front, back) {
    if (!front || !front.trim()) return { ok: false, error: "Write something on the front of the card." };
    if (!back || !back.trim()) return { ok: false, error: "Write the answer on the back of the card." };
    return { ok: true };
  }

  function deckProgress(deck) {
    var total = deck.cards.length;
    var known = deck.cards.filter(function (c) { return c.known; }).length;
    return {
      total: total,
      known: known,
      learning: total - known,
      percentKnown: total === 0 ? 0 : Math.round(known / total * 100)
    };
  }

  /* Seeded shuffle (Fisher-Yates with a tiny LCG) so the order is
     testable; the browser passes a fresh seed each time. */
  function shuffledOrder(count, seed) {
    var order = [];
    for (var i = 0; i < count; i++) order.push(i);
    var state = (seed >>> 0) || 1;
    function next() {
      state = (Math.imul(state, 1103515245) + 12345) >>> 0;
      return state / 4294967296;
    }
    for (var j = order.length - 1; j > 0; j--) {
      var k = Math.floor(next() * (j + 1));
      var tmp = order[j];
      order[j] = order[k];
      order[k] = tmp;
    }
    return order;
  }

  var api = {
    STORAGE_KEY: STORAGE_KEY,
    sampleDeck: sampleDeck,
    makeCard: makeCard,
    isValidCard: isValidCard,
    deckProgress: deckProgress,
    shuffledOrder: shuffledOrder
  };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }

  if (typeof document === "undefined") { return; }

  function el(id) { return document.getElementById(id); }

  var decks = [];
  var currentDeckId = null;
  var order = [];
  var position = 0;
  var flipped = false;

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ decks: decks }));
    } catch (e) {
      /* Storage full or unavailable — the deck still works in memory. */
    }
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var data = JSON.parse(raw);
        if (data && Array.isArray(data.decks) && data.decks.length > 0) {
          decks = data.decks;
          return;
        }
      }
    } catch (e) {
      /* Corrupt storage — start fresh below. */
    }
    decks = [sampleDeck()];
    save();
  }

  function currentDeck() {
    for (var i = 0; i < decks.length; i++) {
      if (decks[i].id === currentDeckId) return decks[i];
    }
    return decks[0];
  }

  function currentCard() {
    var deck = currentDeck();
    if (!deck || deck.cards.length === 0 || order.length === 0) return null;
    return deck.cards[order[position % order.length]];
  }

  function resetOrder() {
    var deck = currentDeck();
    order = shuffledOrder(deck.cards.length, Date.now() % 2147483647);
    position = 0;
    flipped = false;
  }

  function renderDeckList() {
    var list = el("fc-decks");
    while (list.firstChild) { list.removeChild(list.firstChild); }
    decks.forEach(function (deck) {
      var p = deckProgress(deck);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fc-deck" + (deck.id === currentDeckId ? " active" : "");
      btn.textContent = deck.name + " (" + p.known + "/" + p.total + " known)";
      btn.addEventListener("click", function () {
        currentDeckId = deck.id;
        resetOrder();
        renderAll();
      });
      list.appendChild(btn);
    });
  }

  function renderCard() {
    var deck = currentDeck();
    var frontEl = el("fc-front");
    var backEl = el("fc-back");
    var cardEl = el("fc-card");
    var progressEl = el("fc-progress");
    var knownBtn = el("fc-know");
    var learningBtn = el("fc-learning");
    if (!deck || deck.cards.length === 0) {
      frontEl.textContent = "This deck is empty.";
      backEl.textContent = "Add your first card below.";
      progressEl.textContent = "";
      knownBtn.disabled = true;
      learningBtn.disabled = true;
      cardEl.classList.remove("flipped");
      return;
    }
    var card = currentCard();
    var p = deckProgress(deck);
    frontEl.textContent = card.front;
    backEl.textContent = card.back;
    progressEl.textContent = "Card " + ((position % order.length) + 1) + " of " + deck.cards.length +
      " · " + p.known + " known · " + p.learning + " still learning (" + p.percentKnown + "%)";
    knownBtn.disabled = false;
    learningBtn.disabled = false;
    if (flipped) cardEl.classList.add("flipped");
    else cardEl.classList.remove("flipped");
  }

  function renderAll() {
    renderDeckList();
    renderCard();
  }

  function markCurrent(known) {
    var card = currentCard();
    if (!card) return;
    card.known = known;
    save();
    position++;
    flipped = false;
    renderAll();
  }

  document.addEventListener("DOMContentLoaded", function () {
    load();
    currentDeckId = decks[0].id;
    resetOrder();
    renderAll();

    el("fc-card").addEventListener("click", function () {
      flipped = !flipped;
      renderCard();
    });
    el("fc-flip").addEventListener("click", function () {
      flipped = !flipped;
      renderCard();
    });
    el("fc-know").addEventListener("click", function () { markCurrent(true); });
    el("fc-learning").addEventListener("click", function () { markCurrent(false); });
    el("fc-next").addEventListener("click", function () {
      position++;
      flipped = false;
      renderCard();
    });
    el("fc-shuffle").addEventListener("click", function () {
      resetOrder();
      renderCard();
    });
    el("fc-reset").addEventListener("click", function () {
      var deck = currentDeck();
      deck.cards.forEach(function (c) { c.known = false; });
      save();
      resetOrder();
      renderAll();
    });
    el("fc-add-card").addEventListener("submit", function (e) {
      e.preventDefault();
      var front = el("fc-new-front").value;
      var back = el("fc-new-back").value;
      var note = el("fc-add-note");
      var check = isValidCard(front, back);
      if (!check.ok) { note.textContent = check.error; return; }
      currentDeck().cards.push(makeCard(front, back));
      save();
      el("fc-new-front").value = "";
      el("fc-new-back").value = "";
      note.textContent = "Card added to “" + currentDeck().name + "”.";
      resetOrder();
      renderAll();
    });
    el("fc-new-deck").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = el("fc-deck-name").value.trim();
      var note = el("fc-deck-note");
      if (!name) { note.textContent = "Give your deck a name first."; return; }
      var deck = { id: uid(), name: name, cards: [] };
      decks.push(deck);
      currentDeckId = deck.id;
      save();
      el("fc-deck-name").value = "";
      note.textContent = "Deck “" + name + "” created. Add your first card below.";
      resetOrder();
      renderAll();
    });
    el("fc-delete-deck").addEventListener("click", function () {
      var deck = currentDeck();
      if (decks.length <= 1) {
        el("fc-deck-note").textContent = "Keep at least one deck. Make a new deck first if you want to remove this one.";
        return;
      }
      decks = decks.filter(function (d) { return d.id !== deck.id; });
      currentDeckId = decks[0].id;
      save();
      resetOrder();
      renderAll();
    });
  });
})();
