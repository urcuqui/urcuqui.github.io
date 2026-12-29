// Optional local checks. See README for the temporary development dependencies.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const base = "http://127.0.0.1:8872/";
const errors = [];

async function load(browser, width, height, javaScriptEnabled = true) {
  const page = await browser.newPage({
    viewport: { width, height },
    javaScriptEnabled,
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(5000);
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("response", (r) => {
    if (!r.ok() || !r.url().startsWith(base)) errors.push(r.url());
  });
  page.on("requestfailed", (req) => errors.push(req.url()));
  await page.goto(base);
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function checkWidth(page) {
  const widths = await page.evaluate(() => [innerWidth, document.documentElement.scrollWidth]);
  assert.equal(...widths);
}

async function audit(page) {
  // Playwright evaluates the scanner locally without changing the site's CSP.
  await page.evaluate(fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8"));
  const violations = await page.evaluate(async () =>
    (await axe.run()).violations.map((rule) => [rule.id, rule.nodes.map((n) => n.target)]),
  );
  assert.deepEqual(violations, []);
}

async function testPage(browser, width, height) {
  const page = await load(browser, width, height);
  const $ = (selector) => page.locator(selector);
  const press = (key) => page.keyboard.press(key);
  await checkWidth(page);
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  assert.equal(
    await page.evaluate(
      () =>
        JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)["@graph"].length,
    ),
    23,
  );
  const papers = await page.evaluate(() => {
    const graph = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)[
      "@graph"
    ];
    const records = graph.filter((item) => item["@type"] === "ScholarlyArticle");
    const rows = [...document.querySelectorAll(".papers article")];
    return {
      titles: records.map((item) => item.name),
      visibleTitles: rows
        .slice(0, -1)
        .map((row) => row.querySelector("h4").textContent.trim().replace(/\s+/g, " ")),
      urls: rows.map((row) => row.querySelector("a").href),
      years: rows.map((row) => Number(row.querySelector(".meta").textContent.slice(0, 4))),
    };
  });
  assert.deepEqual(papers.titles, papers.visibleTitles);
  assert.equal(new Set(papers.urls).size, 14);
  assert.deepEqual(
    papers.years,
    [...papers.years].sort((a, b) => b - a),
  );
  const broken = await page.evaluate(() =>
    [...document.links]
      .filter((a) =>
        a.href.startsWith(location.origin)
          ? !document.getElementById(a.hash.slice(1))
          : !a.href.startsWith("https://") && !a.href.startsWith("mailto:ulcamilo@gmail.com"),
      )
      .map((a) => a.href),
  );
  assert.deepEqual(broken, []);
  assert.equal(await $('#contact .contact[href^="mailto:ulcamilo@gmail.com?subject="]').count(), 3);
  assert.equal(await $("#services .offerings details").count(), 6);
  assert.equal(await $(".book").count(), 3);
  assert.equal(await $(".archive article").count(), 9);
  assert.equal(await $("#recommendations figure").count(), 6);
  const capture = (name) => page.screenshot({ path: path.join(__dirname, name + "-" + width + ".png") });
  await capture("home");
  await audit(page);
  await press("Tab");
  assert(await $(".skip:focus-visible").count());
  await press("Enter");
  assert(await $("#top:focus").count());
  if (width <= 960) {
    await $("#menu").focus();
    await press("Enter");
    assert(await $("#nav").isVisible());
    await press("Tab");
    assert(await $("#nav a:first-child:focus-visible").count());
    await press("Escape");
    assert((await $("#nav").isHidden()) && (await $("#menu:focus").count()));
    await $("#menu").click();
  }
  await $('#nav a[href="#projects"]').click();
  await page.waitForURL(base + "#projects");
  if (width <= 960) assert(await $("#nav").isHidden());
  const bounds = await $("#projects").boundingBox();
  assert(Math.abs(bounds.y - 92) < 2, JSON.stringify(bounds));
  if (width === 1440) await capture("projects");
  for (const [id, expected] of [
    ["projects", [9, 5, 4, 4, 1]],
    ["publications", [14, 4, 4, 2, 4]],
  ]) {
    const buttons = $("#" + id + " .filters button");
    for (const [i, n] of expected.entries()) {
      await buttons.nth(i).click();
      assert.equal(await $("#" + id + " [data-topic]:visible").count(), n);
      assert.equal(await buttons.nth(i).getAttribute("aria-pressed"), "true");
    }
  }
  await $('a[href="#phantom"]').click();
  await page.waitForURL(base + "#phantom");
  await $("#phantom").waitFor();
  assert.equal(await $("#projects [data-topic]:visible").count(), 9);
  await $("#publications .filters button").first().click();
  await $('a[href="#academic-work"]').click();
  await page.waitForURL(base + "#academic-work");
  await capture("academic");
  if (width === 1440) {
    await $('#nav a[href="#talks"]').click();
    await page.waitForURL(base + "#talks");
    await $("#defcon img").evaluate((image) => image.decode());
    await capture("talks");
  }
  for (const id of ["stack", "impact", "whoami"]) {
    await $('[aria-controls="' + id + '"]').focus();
    await press("Space");
    assert(await $("#" + id).isVisible());
    assert.equal(await $("#terminal-output p:visible").count(), 1);
  }
  await $(".offerings summary").first().focus();
  await press("Enter");
  assert(await $(".offerings dl").first().isVisible());
  await page.evaluate(async () => {
    for (const d of document.querySelectorAll("details")) d.open = true;
    for (const img of document.images) img.loading = "eager";
    await Promise.all([...document.images].map((i) => i.decode()));
  });
  await checkWidth(page);
  assert.equal(await $("img").count(), 27);
  assert.equal(await $("img:not([alt])").count(), 0);
  await audit(page);
  await page.close();

  const fallback = await load(browser, width, height, false);
  await checkWidth(fallback);
  assert.equal(await fallback.locator("nav a:visible").count(), 8);
  assert.equal(await fallback.locator("button:visible").count(), 0);
  assert.equal(await fallback.locator("[data-topic]:visible").count(), 23);
  await fallback.locator(".archive summary").click();
  assert.equal(await fallback.locator(".archive article:visible").count(), 9);
  await fallback.locator(".offerings summary").first().click();
  assert(await fallback.locator(".offerings dl").first().isVisible());
  await fallback.close();
  console.log("Passed", width, height, "including JS disabled and both axe scans");
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    console.log("Chrome", browser.version());
    for (const viewport of [
      [1440, 1000],
      [768, 1024],
      [390, 844],
    ])
      await testPage(browser, ...viewport);
    const page = await load(browser, 1440, 900);
    for (const width of [320, 360, 375, 412, 550, 730, 731, 820, 960, 961, 1024, 1200, 1201, 1280, 1920]) {
      await page.setViewportSize({ width, height: 850 });
      await page.locator("#menu").waitFor({ state: width <= 960 ? "visible" : "hidden" });
      await checkWidth(page);
    }
    assert.deepEqual(errors, []);
    console.log("Responsive sweep passed. No runtime, console or network errors.");
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e, errors);
  process.exitCode = 1;
});
