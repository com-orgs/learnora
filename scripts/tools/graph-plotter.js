/* Learnora graph plotter — same-origin, dependency-free.
   The expression parser below is a small hand-written recursive
   descent parser. It only understands numbers, x, + - * / ^,
   parentheses and the functions sin, cos, tan, abs, sqrt, ln and
   log, plus the constants pi and e. There is NO eval and NO
   Function constructor — an expression the parser does not
   understand is rejected with an error. Pure functions are
   exported for Node testing; the browser wiring below only runs
   when document exists. No innerHTML. */
(function () {
  "use strict";

  var FUNCTIONS = ["sin", "cos", "tan", "abs", "sqrt", "ln", "log"];

  function tokenize(input) {
    var tokens = [];
    var i = 0;
    while (i < input.length) {
      var ch = input[i];
      if (ch === " " || ch === "\t" || ch === "\n") { i++; continue; }
      if ((ch >= "0" && ch <= "9") || ch === ".") {
        var start = i;
        var dots = 0;
        while (i < input.length && ((input[i] >= "0" && input[i] <= "9") || input[i] === ".")) {
          if (input[i] === ".") dots++;
          i++;
        }
        var num = input.slice(start, i);
        if (dots > 1 || num === ".") throw new Error("Bad number: " + num);
        tokens.push({ type: "num", value: parseFloat(num) });
        continue;
      }
      if ((ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z")) {
        var s = i;
        while (i < input.length && /[a-zA-Z]/.test(input[i])) i++;
        tokens.push({ type: "name", value: input.slice(s, i).toLowerCase() });
        continue;
      }
      if ("+-*/^(),".indexOf(ch) !== -1) {
        tokens.push({ type: "op", value: ch });
        i++;
        continue;
      }
      throw new Error("Character not allowed: " + ch);
    }
    tokens.push({ type: "end" });
    return tokens;
  }

  function parseExpression(input) {
    if (!input || !input.trim()) throw new Error("Type a function, for example x^2.");
    var tokens = tokenize(input);
    var pos = 0;

    function peek() { return tokens[pos]; }
    function next() { return tokens[pos++]; }
    function expectOp(value) {
      var t = next();
      if (t.type !== "op" || t.value !== value) throw new Error("Expected '" + value + "'.");
    }

    function parseExpr() {
      var node = parseTerm();
      while (peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
        var op = next().value;
        var right = parseTerm();
        node = { t: op === "+" ? "add" : "sub", l: node, r: right };
      }
      return node;
    }

    function parseTerm() {
      var node = parseFactor();
      while (peek().type === "op" && (peek().value === "*" || peek().value === "/")) {
        var op = next().value;
        var right = parseFactor();
        node = { t: op === "*" ? "mul" : "div", l: node, r: right };
      }
      return node;
    }

    function parseFactor() {
      if (peek().type === "op" && (peek().value === "-" || peek().value === "+")) {
        var sign = next().value;
        var node = parseFactor();
        return sign === "-" ? { t: "neg", v: node } : node;
      }
      var base = parsePrimary();
      if (peek().type === "op" && peek().value === "^") {
        next();
        var exponent = parseFactor();
        return { t: "pow", l: base, r: exponent };
      }
      return base;
    }

    function parsePrimary() {
      var t = next();
      if (t.type === "num") return { t: "num", v: t.value };
      if (t.type === "name") {
        if (t.value === "x") return { t: "x" };
        if (t.value === "pi") return { t: "num", v: Math.PI };
        if (t.value === "e") return { t: "num", v: Math.E };
        if (FUNCTIONS.indexOf(t.value) !== -1) {
          expectOp("(");
          var arg = parseExpr();
          expectOp(")");
          return { t: "fn", name: t.value, arg: arg };
        }
        throw new Error("Unknown name: " + t.value + ". Use x, pi, e, or sin, cos, tan, abs, sqrt, ln, log.");
      }
      if (t.type === "op" && t.value === "(") {
        var node = parseExpr();
        expectOp(")");
        return node;
      }
      throw new Error("Unexpected input near the end of the expression.");
    }

    var ast = parseExpr();
    if (peek().type !== "end") throw new Error("Extra characters after the expression.");
    return ast;
  }

  function evaluateAst(ast, x) {
    switch (ast.t) {
      case "num": return ast.v;
      case "x": return x;
      case "add": return evaluateAst(ast.l, x) + evaluateAst(ast.r, x);
      case "sub": return evaluateAst(ast.l, x) - evaluateAst(ast.r, x);
      case "mul": return evaluateAst(ast.l, x) * evaluateAst(ast.r, x);
      case "div": return evaluateAst(ast.l, x) / evaluateAst(ast.r, x);
      case "pow": return Math.pow(evaluateAst(ast.l, x), evaluateAst(ast.r, x));
      case "neg": return -evaluateAst(ast.v, x);
      case "fn": {
        var a = evaluateAst(ast.arg, x);
        if (ast.name === "sin") return Math.sin(a);
        if (ast.name === "cos") return Math.cos(a);
        if (ast.name === "tan") return Math.tan(a);
        if (ast.name === "abs") return Math.abs(a);
        if (ast.name === "sqrt") return Math.sqrt(a);
        if (ast.name === "ln") return Math.log(a);
        if (ast.name === "log") return Math.log10(a);
        return NaN;
      }
      default: return NaN;
    }
  }

  /* Returns { ok, points } or { ok: false, error }. Points are
     { x, y } with y possibly non-finite where the graph is undefined. */
  function samplePoints(expression, xmin, xmax, count) {
    var ast;
    try {
      ast = parseExpression(expression);
    } catch (e) {
      return { ok: false, error: e.message };
    }
    if (!isFinite(xmin) || !isFinite(xmax) || xmin >= xmax) {
      return { ok: false, error: "Choose an x range where the left end is smaller than the right end." };
    }
    var n = count || 200;
    var points = [];
    for (var i = 0; i <= n; i++) {
      var x = xmin + (xmax - xmin) * i / n;
      points.push({ x: x, y: evaluateAst(ast, x) });
    }
    return { ok: true, points: points };
  }

  var api = { parseExpression: parseExpression, evaluateAst: evaluateAst, samplePoints: samplePoints, FUNCTIONS: FUNCTIONS };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }

  if (typeof document === "undefined") { return; }

  function el(id) { return document.getElementById(id); }

  var state = { expression: "x^2", xmin: -10, xmax: 10 };

  function plot() {
    var canvas = el("gp-canvas");
    var ctx = canvas.getContext("2d");
    var note = el("gp-note");
    var width = canvas.width;
    var height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    var result = samplePoints(state.expression, state.xmin, state.xmax, 400);
    if (!result.ok) {
      note.textContent = result.error;
      return;
    }
    var finite = result.points.filter(function (p) { return isFinite(p.y); });
    if (finite.length === 0) {
      note.textContent = "This function has no points to draw in this x range. Try a wider range.";
      return;
    }
    var ymin = finite[0].y;
    var ymax = finite[0].y;
    finite.forEach(function (p) {
      if (p.y < ymin) ymin = p.y;
      if (p.y > ymax) ymax = p.y;
    });
    if (ymax - ymin < 0.001) { ymin -= 1; ymax += 1; }
    var pad = (ymax - ymin) * 0.1;
    ymin -= pad;
    ymax += pad;
    note.textContent = "Showing y = " + state.expression + " for x from " + state.xmin + " to " + state.xmax + ".";
    var toPx = function (x) { return (x - state.xmin) / (state.xmax - state.xmin) * width; };
    var toPy = function (y) { return height - (y - ymin) / (ymax - ymin) * height; };
    ctx.strokeStyle = "#e1e8f0";
    ctx.lineWidth = 1;
    ctx.font = "12px Arial, sans-serif";
    ctx.fillStyle = "#66758a";
    var step = niceStep(state.xmax - state.xmin);
    for (var gx = Math.ceil(state.xmin / step) * step; gx <= state.xmax; gx += step) {
      ctx.beginPath();
      ctx.moveTo(toPx(gx), 0);
      ctx.lineTo(toPx(gx), height);
      ctx.stroke();
      ctx.fillText(String(Math.round(gx * 100) / 100), toPx(gx) + 3, height - 6);
    }
    var yStep = niceStep(ymax - ymin);
    for (var gy = Math.ceil(ymin / yStep) * yStep; gy <= ymax; gy += yStep) {
      ctx.beginPath();
      ctx.moveTo(0, toPy(gy));
      ctx.lineTo(width, toPy(gy));
      ctx.stroke();
      ctx.fillText(String(Math.round(gy * 100) / 100), 4, toPy(gy) - 3);
    }
    if (state.xmin < 0 && state.xmax > 0) {
      ctx.strokeStyle = "#263445";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(toPx(0), 0); ctx.lineTo(toPx(0), height); ctx.stroke();
    }
    if (ymin < 0 && ymax > 0) {
      ctx.strokeStyle = "#263445";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, toPy(0)); ctx.lineTo(width, toPy(0)); ctx.stroke();
    }
    ctx.strokeStyle = "#117454";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    var started = false;
    result.points.forEach(function (p) {
      if (!isFinite(p.y)) { started = false; return; }
      var px = toPx(p.x);
      var py = toPy(p.y);
      if (py < -50 || py > height + 50) { started = false; return; }
      if (!started) { ctx.moveTo(px, py); started = true; }
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
  }

  function niceStep(range) {
    var raw = range / 10;
    var mag = Math.pow(10, Math.floor(Math.log10(raw)));
    var norm = raw / mag;
    if (norm < 1.5) return mag;
    if (norm < 3.5) return 2 * mag;
    if (norm < 7.5) return 5 * mag;
    return 10 * mag;
  }

  function applyRange() {
    var xmin = parseFloat(el("gp-xmin").value);
    var xmax = parseFloat(el("gp-xmax").value);
    if (!isFinite(xmin) || !isFinite(xmax) || xmin >= xmax) {
      el("gp-note").textContent = "Choose an x range where the left end is smaller than the right end.";
      return;
    }
    state.xmin = xmin;
    state.xmax = xmax;
    plot();
  }

  document.addEventListener("DOMContentLoaded", function () {
    el("gp-plot").addEventListener("click", function () {
      state.expression = el("gp-expr").value;
      applyRange();
    });
    el("gp-expr").addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        state.expression = el("gp-expr").value;
        applyRange();
      }
    });
    var presets = document.querySelectorAll("[data-preset]");
    presets.forEach(function (btn) {
      btn.addEventListener("click", function () {
        el("gp-expr").value = btn.getAttribute("data-preset");
        state.expression = btn.getAttribute("data-preset");
        applyRange();
      });
    });
    el("gp-zoom-in").addEventListener("click", function () {
      var mid = (state.xmin + state.xmax) / 2;
      var half = (state.xmax - state.xmin) / 4;
      state.xmin = Math.round((mid - half) * 100) / 100;
      state.xmax = Math.round((mid + half) * 100) / 100;
      el("gp-xmin").value = String(state.xmin);
      el("gp-xmax").value = String(state.xmax);
      plot();
    });
    el("gp-zoom-out").addEventListener("click", function () {
      var mid = (state.xmin + state.xmax) / 2;
      var half = (state.xmax - state.xmin);
      state.xmin = Math.round((mid - half) * 100) / 100;
      state.xmax = Math.round((mid + half) * 100) / 100;
      el("gp-xmin").value = String(state.xmin);
      el("gp-xmax").value = String(state.xmax);
      plot();
    });
    el("gp-pan-left").addEventListener("click", function () {
      var span = state.xmax - state.xmin;
      state.xmin = Math.round((state.xmin - span / 4) * 100) / 100;
      state.xmax = Math.round((state.xmax - span / 4) * 100) / 100;
      el("gp-xmin").value = String(state.xmin);
      el("gp-xmax").value = String(state.xmax);
      plot();
    });
    el("gp-pan-right").addEventListener("click", function () {
      var span = state.xmax - state.xmin;
      state.xmin = Math.round((state.xmin + span / 4) * 100) / 100;
      state.xmax = Math.round((state.xmax + span / 4) * 100) / 100;
      el("gp-xmin").value = String(state.xmin);
      el("gp-xmax").value = String(state.xmax);
      plot();
    });
    plot();
  });
})();
