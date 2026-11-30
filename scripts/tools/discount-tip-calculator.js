/* Learnora discount and tip calculator — same-origin, dependency-free.
   Pure functions are exported for Node testing; the browser wiring
   below only runs when document exists. No eval, no innerHTML. */
(function () {
  "use strict";

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function money(n) {
    return "$" + round2(n).toFixed(2);
  }

  /* kind: "percent" (% off) | "fixed" (fixed amount off) */
  function discount(price, value, kind) {
    if (!isFinite(price) || price < 0 || !isFinite(value) || value < 0) {
      return { ok: false, error: "Enter amounts of 0 or more." };
    }
    if (kind === "fixed" && value > price) {
      return { ok: false, error: "The amount off cannot be more than the price." };
    }
    if (kind === "percent" && value > 100) {
      return { ok: false, error: "A percentage off cannot be more than 100%." };
    }
    var off = kind === "percent" ? round2(price * value / 100) : round2(value);
    var pay = round2(price - off);
    var steps = kind === "percent" ? [
      "Step 1: find " + value + "% of " + money(price) + ": " + money(price) + " × " + value + " ÷ 100 = " + money(off) + ". This is what you save.",
      "Step 2: take it off the price: " + money(price) + " − " + money(off) + " = " + money(pay) + ". This is what you pay."
    ] : [
      "Step 1: the amount off is " + money(off) + ". This is what you save.",
      "Step 2: take it off the price: " + money(price) + " − " + money(off) + " = " + money(pay) + ". This is what you pay."
    ];
    return { ok: true, price: round2(price), off: off, pay: pay, steps: steps };
  }

  /* people must be a whole number of 1 or more */
  function tip(bill, pct, people) {
    if (!isFinite(bill) || bill < 0 || !isFinite(pct) || pct < 0) {
      return { ok: false, error: "Enter amounts of 0 or more." };
    }
    if (!isFinite(people) || people < 1 || Math.floor(people) !== people) {
      return { ok: false, error: "Split between a whole number of people (1 or more)." };
    }
    var tipAmount = round2(bill * pct / 100);
    var total = round2(bill + tipAmount);
    var perPerson = round2(total / people);
    var steps = [
      "Step 1: find " + pct + "% of " + money(bill) + ": " + money(bill) + " × " + pct + " ÷ 100 = " + money(tipAmount) + ". This is the tip.",
      "Step 2: add it to the bill: " + money(bill) + " + " + money(tipAmount) + " = " + money(total) + ". This is the total to pay."
    ];
    if (people > 1) {
      steps.push("Step 3: split it equally: " + money(total) + " ÷ " + people + " = " + money(perPerson) + " each.");
    }
    return { ok: true, bill: round2(bill), tip: tipAmount, total: total, perPerson: perPerson, people: people, steps: steps };
  }

  var api = { round2: round2, money: money, discount: discount, tip: tip };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }

  if (typeof document === "undefined") { return; }

  function el(id) { return document.getElementById(id); }

  function showSteps(listEl, steps) {
    while (listEl.firstChild) { listEl.removeChild(listEl.firstChild); }
    steps.forEach(function (s) {
      var li = document.createElement("li");
      li.textContent = s;
      listEl.appendChild(li);
    });
  }

  function runDiscount() {
    var price = parseFloat(el("disc-price").value);
    var value = parseFloat(el("disc-value").value);
    var kind = el("disc-kind").value;
    var out = el("disc-result");
    var stepsEl = el("disc-steps");
    out.textContent = "";
    while (stepsEl.firstChild) { stepsEl.removeChild(stepsEl.firstChild); }
    var r = discount(price, value, kind);
    if (!r.ok) { out.textContent = r.error; return; }
    out.textContent = "You pay " + money(r.pay) + " · You save " + money(r.off) + ".";
    showSteps(stepsEl, r.steps);
  }

  function runTip() {
    var bill = parseFloat(el("tip-bill").value);
    var pct = parseFloat(el("tip-percent").value);
    var people = parseFloat(el("tip-people").value);
    var out = el("tip-result");
    var stepsEl = el("tip-steps");
    out.textContent = "";
    while (stepsEl.firstChild) { stepsEl.removeChild(stepsEl.firstChild); }
    var r = tip(bill, pct, people);
    if (!r.ok) { out.textContent = r.error; return; }
    out.textContent = r.people > 1
      ? "Tip " + money(r.tip) + " · Total " + money(r.total) + " · " + money(r.perPerson) + " each."
      : "Tip " + money(r.tip) + " · Total " + money(r.total) + ".";
    showSteps(stepsEl, r.steps);
  }

  document.addEventListener("DOMContentLoaded", function () {
    el("disc-form").addEventListener("submit", function (e) { e.preventDefault(); runDiscount(); });
    el("tip-form").addEventListener("submit", function (e) { e.preventDefault(); runTip(); });
    el("disc-try").addEventListener("click", function () {
      el("disc-price").value = "60"; el("disc-value").value = "20"; el("disc-kind").value = "percent"; runDiscount();
    });
    el("tip-try").addEventListener("click", function () {
      el("tip-bill").value = "48"; el("tip-percent").value = "15"; el("tip-people").value = "4"; runTip();
    });
  });
})();
