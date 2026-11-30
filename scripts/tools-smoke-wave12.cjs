/* Wave 12 browser smoke test — real-browser check of the 4 new tools
   against the local preview server. Run:
   PORT=8788 node scripts/preview-server.mjs &
   PLAYWRIGHT_BROWSERS_PATH=/home/hatch/workspace/.cache/ms-playwright \
   NODE_PATH=/home/hatch/.npm/_npx/e41f203b7505f1fb/node_modules \
   node scripts/tools-smoke-wave12.cjs
*/
"use strict";
const { chromium } = require("playwright");

const base = (process.env.LEARNORA_LOCAL_URL || "http://127.0.0.1:8788").replace(/\/$/, "");

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const failures = [];
  let runtimeErrors = [];

  page.on("pageerror", (e) => runtimeErrors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") runtimeErrors.push(m.text());
  });

  function check(name, ok, extra) {
    console.log((ok ? "PASS: " : "FAIL: ") + name + (extra ? " — " + extra : ""));
    if (!ok) failures.push(name);
  }

  async function visit(path) {
    runtimeErrors = [];
    const res = await page.goto(base + path, { waitUntil: "networkidle" });
    check(path + " returns HTTP 200", res && res.status() === 200, res ? String(res.status()) : "no response");
    check(path + " has no page/console errors", runtimeErrors.length === 0, runtimeErrors.join(" | "));
  }

  /* --- flashcards --- */
  await visit("/tools/flashcards");
  const firstFront = (await page.textContent("#fc-front") || "").trim();
  check("flashcards shows a sample-deck card first", ["Fraction", "Numerator", "Denominator", "Percentage", "Equation", "Variable", "Perimeter", "Area"].includes(firstFront), "front was: " + firstFront);
  check("flashcards progress mentions 8 cards", (await page.textContent("#fc-progress") || "").includes("of 8"));
  await page.click("#fc-card");
  check("flashcards flips to show the answer", ((await page.locator("#fc-card").getAttribute("class")) || "").includes("flipped"));
  await page.click("#fc-know");
  check("flashcards marks 1 known after 'I know this'", (await page.textContent("#fc-progress") || "").includes("1 known"));
  await page.fill("#fc-new-front", "Test question");
  await page.fill("#fc-new-back", "Test answer");
  await page.click("#fc-add-card button[type='submit']");
  check("flashcards adds a card (deck now 9 cards)", (await page.textContent("#fc-progress") || "").includes("of 9"));
  const stored = await page.evaluate(() => localStorage.getItem("learnora-flashcards-v1"));
  check("flashcards persist to localStorage", stored !== null && stored.includes("Test question"));

  /* --- graph plotter --- */
  await visit("/tools/graph-plotter");
  check("graph plotter draws on canvas", await page.evaluate(() => {
    const c = document.getElementById("gp-canvas");
    const ctx = c.getContext("2d");
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    for (let i = 3; i < data.length; i += 4) { if (data[i] !== 0) return true; }
    return false;
  }));
  check("graph plotter note names the function", (await page.textContent("#gp-note") || "").includes("x^2"));
  await page.click("[data-preset='2*x+3']");
  check("graph plotter preset changes the function", (await page.textContent("#gp-note") || "").includes("2*x+3"));
  await page.fill("#gp-expr", "x^2 + ");
  await page.click("#gp-plot");
  check("graph plotter rejects a bad expression with a message", (await page.textContent("#gp-note") || "").includes("Unexpected"));

  /* --- word counter --- */
  await visit("/tools/word-counter");
  await page.fill("#wc-text", "Fractions are parts of a whole. A fraction has a numerator on top and a denominator below. Fractions help us share things fairly.");
  check("word counter counts 23 words live", (await page.textContent("#wc-words") || "").trim() === "23");
  check("word counter counts 129 characters", (await page.textContent("#wc-chars") || "").trim() === "129");
  check("word counter counts 3 sentences", (await page.textContent("#wc-sentences") || "").trim() === "3");
  check("word counter top word is fractions (2)", (await page.textContent("#wc-top") || "").includes("fractions — 2 times"));

  /* --- discount / tip --- */
  await visit("/tools/discount-tip-calculator");
  await page.click("#disc-try");
  const discResult = await page.textContent("#disc-result") || "";
  check("discount 20% off $60 shows $48.00 pay / $12.00 save", discResult.includes("$48.00") && discResult.includes("$12.00"));
  check("discount shows 2 working steps", (await page.locator("#disc-steps li").count()) === 2);
  await page.click("#tip-try");
  check("tip 15% on $48 split 4 shows $13.80 each", (await page.textContent("#tip-result") || "").includes("$13.80"));
  check("tip shows 3 working steps", (await page.locator("#tip-steps li").count()) === 3);

  /* --- hub + homepage links --- */
  await visit("/tools/");
  for (const slug of ["flashcards", "graph-plotter", "word-counter", "discount-tip-calculator"]) {
    check("tools hub links " + slug, (await page.locator("a[href='/tools/" + slug + "']").count()) >= 1);
  }
  await visit("/");
  for (const slug of ["flashcards", "graph-plotter", "word-counter", "discount-tip-calculator"]) {
    check("homepage links " + slug, (await page.locator("a[href='/tools/" + slug + "']").count()) >= 1);
  }

  await browser.close();
  if (failures.length) {
    console.log("\n" + failures.length + " SMOKE CHECK(S) FAILED.");
    process.exit(1);
  }
  console.log("\nAll Wave 12 browser smoke checks PASSED.");
}

main().catch((e) => { console.error(e); process.exit(1); });
