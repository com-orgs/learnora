/* Learnora word counter — same-origin, dependency-free.
   Pure functions are exported for Node testing; the browser wiring
   below only runs when document exists. No eval, no innerHTML.
   Counting rules (shown on the page): a word is a run of letters or
   numbers separated by spaces; a sentence is counted by its end mark
   (. ! ?); paragraphs are blocks separated by a blank line; reading
   time uses 200 words per minute. */
(function () {
  "use strict";

  var STOPWORDS = [
    "a", "an", "the", "and", "or", "but", "if", "then", "so", "of", "to",
    "in", "on", "at", "for", "with", "by", "from", "as", "is", "am", "are",
    "was", "were", "be", "been", "being", "have", "has", "had", "do", "does",
    "did", "will", "would", "can", "could", "should", "may", "might", "must",
    "i", "you", "he", "she", "it", "we", "they", "this", "that", "these",
    "those", "there", "here", "not", "no", "yes", "my", "your", "his", "her",
    "its", "our", "their", "me", "him", "us", "them", "who", "what", "when",
    "where", "why", "how", "all", "any", "some", "more", "most", "other",
    "into", "over", "under", "again", "once", "than", "too", "very", "just",
    "about", "after", "before", "between", "through", "during", "each", "few",
    "own", "same", "such", "only", "now"
  ];

  function wordsOf(text) {
    var trimmed = text.trim();
    if (!trimmed) return [];
    return trimmed.split(/\s+/).filter(function (t) { return /[A-Za-z0-9]/.test(t); });
  }

  function cleanWord(token) {
    return token.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");
  }

  function countText(text) {
    var words = wordsOf(text);
    var characters = text.length;
    var charactersNoSpaces = text.replace(/\s/g, "").length;
    var endMarks = text.match(/[.!?]+/g);
    var sentences = endMarks ? endMarks.length : (words.length > 0 ? 1 : 0);
    var paragraphs = text.trim()
      ? text.trim().split(/\n[ \t]*\n|\r\n[ \t]*\r\n/).filter(function (p) { return p.trim().length > 0; }).length
      : 0;
    var readingMinutes = words.length / 200;
    var counts = {};
    words.forEach(function (token) {
      var w = cleanWord(token);
      if (!w || STOPWORDS.indexOf(w) !== -1) return;
      counts[w] = (counts[w] || 0) + 1;
    });
    var topWords = Object.keys(counts).map(function (w) {
      return { word: w, count: counts[w] };
    });
    topWords.sort(function (a, b) {
      if (b.count !== a.count) return b.count - a.count;
      return a.word < b.word ? -1 : 1;
    });
    return {
      words: words.length,
      characters: characters,
      charactersNoSpaces: charactersNoSpaces,
      sentences: sentences,
      paragraphs: paragraphs,
      readingMinutes: Math.round(readingMinutes * 100) / 100,
      topWords: topWords.slice(0, 10)
    };
  }

  function readingLabel(result) {
    if (result.words === 0) return "Type something to see your reading time.";
    if (result.readingMinutes < 1) return "Less than a minute to read.";
    var mins = Math.ceil(result.readingMinutes);
    return "About " + mins + (mins === 1 ? " minute" : " minutes") + " to read (at 200 words a minute).";
  }

  var api = { countText: countText, readingLabel: readingLabel, STOPWORDS: STOPWORDS };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }

  if (typeof document === "undefined") { return; }

  function el(id) { return document.getElementById(id); }

  function render() {
    var text = el("wc-text").value;
    var r = countText(text);
    el("wc-words").textContent = String(r.words);
    el("wc-chars").textContent = String(r.characters);
    el("wc-chars-nospace").textContent = String(r.charactersNoSpaces);
    el("wc-sentences").textContent = String(r.sentences);
    el("wc-paragraphs").textContent = String(r.paragraphs);
    el("wc-reading").textContent = readingLabel(r);
    var list = el("wc-top");
    while (list.firstChild) { list.removeChild(list.firstChild); }
    if (r.topWords.length === 0) {
      var li = document.createElement("li");
      li.textContent = "No repeated words yet — common words like “the” and “and” are not counted here.";
      list.appendChild(li);
      return;
    }
    r.topWords.forEach(function (item) {
      var row = document.createElement("li");
      row.textContent = item.word + " — " + item.count + (item.count === 1 ? " time" : " times");
      list.appendChild(row);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    el("wc-text").addEventListener("input", render);
    el("wc-clear").addEventListener("click", function () {
      el("wc-text").value = "";
      render();
      el("wc-text").focus();
    });
    el("wc-sample").addEventListener("click", function () {
      el("wc-text").value = "Fractions are parts of a whole. A fraction has a numerator on top and a denominator below. Fractions help us share things fairly. When fractions have the same denominator, we add the numerators and keep the denominator the same.";
      render();
    });
    render();
  });
})();
