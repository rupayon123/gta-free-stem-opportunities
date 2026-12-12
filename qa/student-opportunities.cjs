/** Exercise the real local high-school export. Use an installed browser and a
 * fresh context per layout so synthetic notebook entries never touch a profile. */
const assert = require("node:assert/strict");
const { chromium } = require(process.env.GTA_PLAYWRIGHT_MODULE || "playwright-core");
const catalogue = require("../lib/highSchool/curatedListings.json");
const byId = new Map(catalogue.map(row => [row.id, row]));
const reviewTime = "2026-12-12T17:00:00Z"; // Catalogue fixture date, not live intake evidence.
const rows = ".hs-result-list > li[data-listing-id]";
const chess = "newmarket-chess-mentor";
const seniors = "tpl-seniors-e-connect";

async function checkWidth(page, step) {
  const overflow = await page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    const out = [];
    if (document.documentElement.scrollWidth > width + 1) out.push("document");
    for (const el of document.querySelectorAll(".hs-hub :is(button, input, select, textarea, a, .hs-detail, .hs-result-list > li)")) {
      const rect = el.getBoundingClientRect();
      if (rect.width && (rect.left < -1 || rect.right > width + 1)) {
        out.push(el.id || el.textContent.trim().slice(0, 48));
      }
    }
    return out;
  });
  assert.deepEqual(overflow, [], step + " must fit the viewport");
}

async function resultIds(page) {
  // Include hidden DOM rows so an excluded role cannot linger as a duplicate.
  const ids = await page.locator(rows).evaluateAll(items => items.map(item => item.dataset.listingId));
  assert.equal(new Set(ids).size, ids.length, "Duplicate student results");
  return ids;
}

async function checkNotebook(page) {
  await page.getByRole("button", { name: /hours notebook/i }).click();
  const meter = page.locator(".hs-notebook progress");
  const checkTime = async minutes => {
    await meter.waitFor();
    assert.equal(await meter.evaluate(el => el.max), 40 * 60);
    assert.equal(await meter.evaluate(el => el.value), minutes);
  };
  await checkTime(0); // Browsing a role cannot create credit.
  await page.getByRole("button", { name: "Record completed volunteering" }).click();
  await page.locator("#hours-provider").fill("Example group");
  await page.locator("#hours-role").fill("Sample activity");
  await page.locator("#hours-hours").fill("1");
  await page.locator("#hours-minutes").fill("15");
  await checkTime(0); // A draft must not change the saved total.
  await checkWidth(page, "Notebook editor");
  await page.getByRole("button", { name: "Save recorded activity" }).click();
  const entry = page.locator(".hs-hours-list > li").filter({ hasText: "Sample activity" });
  await entry.waitFor();
  await checkTime(75);
  await page.reload();
  await entry.waitFor();
  await checkTime(75);
  await checkWidth(page, "Saved notebook entry");
  await entry.getByRole("button", { name: "Delete Sample activity" }).click();
  await entry.getByRole("button", { name: "Delete this entry" }).click();
  await entry.waitFor({ state: "detached" });
  await checkTime(0);
}

async function exercise(page, phone) {
  const pathways = page.getByRole("navigation", { name: "Student pathways" }).getByRole("button");
  const idsByPath = {};
  await page.locator("#hs-query").waitFor({ state: "attached" });
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await pathways.count(), 4);
  // End on Volunteer with fresh controls. Each pathway must replace the results,
  // not merely switch the pressed state while keeping the previous list.
  for (const i of [1, 2, 3, 0]) {
    const button = pathways.nth(i);
    await button.click();
    assert.equal(await button.getAttribute("aria-pressed"), "true");
    const path = new URL(page.url()).searchParams.get("pathway");
    await page.locator(rows + ":visible").first().waitFor();
    const ids = await resultIds(page);
    assert(ids.length && ids.every(id => byId.get(id)?.pathway === path), "Incorrect results for " + path);
    idsByPath[path] = ids.length;
    await checkWidth(page, path);
  }
  assert.deepEqual(Object.keys(idsByPath).sort(), ["funding", "leadership-careers", "learning", "volunteer"]);

  const toggle = page.locator(".hs-filter-toggle");
  const filters = page.locator("#hs-filters");
  if (phone) {
    assert.equal(await toggle.getAttribute("aria-controls"), "hs-filters");
    assert.equal(await filters.isVisible(), false);
    await toggle.tap();
    assert.equal(await toggle.getAttribute("aria-expanded"), "true");
  }
  await filters.waitFor();
  await checkWidth(page, "Open filters");
  const age = page.locator("#hs-age");
  const region = page.locator("#hs-region");
  const grade = page.locator("#hs-grade");
  const delivery = page.locator("#hs-delivery");
  const hours = page.locator("#hs-hours-only");
  const query = page.locator("#hs-query");
  const result = id => page.locator(rows + '[data-listing-id="' + id + '"]');
  const interest = page.locator("#hs-interest");
  await interest.selectOption("Nature & animals");
  await query.fill("wildlife");
  const wildlife = "twc-wildlife-support";
  await result(wildlife).waitFor();
  await age.fill("14");
  await result(wildlife).waitFor({ state: "detached" });
  await age.fill("15");
  await result(wildlife).waitFor();
  await query.fill("");
  await interest.selectOption("Technology");
  const accepting = page.locator("#hs-accepting");
  await accepting.check();
  const tech = await resultIds(page);
  assert(tech.length && tech.every(id => byId.get(id)?.interests?.includes("Technology") &&
      byId.get(id)?.availability.status === "open"), "Only technology intakes");
  await checkWidth(page, "Technology and intake");
  await accepting.uncheck();
  await interest.selectOption("");
  await age.fill("");
  await result(seniors).waitFor();
  await age.fill("18");
  await result(seniors).waitFor({ state: "detached" });
  await age.fill("16");
  await result(seniors).waitFor();
  const all = await resultIds(page);
  await hours.check();
  const stated = await resultIds(page);
  assert(stated.includes(chess) && stated.length < all.length, "Hours filter must narrow the list and retain chess");
  assert(stated.every(id => byId.get(id)?.hours.status === "provider-stated"), "Unexpected role with unconfirmed hours");
  await hours.uncheck();
  assert.deepEqual(await resultIds(page), all);

  await grade.selectOption("10");
  await region.selectOption("York");
  await result(seniors).waitFor({ state: "detached" });
  assert((await resultIds(page)).every(id => byId.get(id)?.regions?.includes("York")));
  await delivery.selectOption("virtual");
  await result(chess).waitFor({ state: "detached" });
  await delivery.selectOption("in-person");
  await result(chess).waitFor();
  await query.fill("chess");
  await page.waitForFunction(selector => document.querySelectorAll(selector).length === 1, rows);
  assert.deepEqual(await resultIds(page), [chess]);
  const status = page.locator(".hs-results").getByRole("status");
  assert.equal(await status.innerText(), "1 result");
  const free = page.locator("#hs-free-only");
  await free.check();
  await result(chess).waitFor({ state: "detached" });
  assert.match(await status.innerText(), /no matches/i, "Unconfirmed costs must not pass the free filter");
  await free.uncheck();
  await result(chess).waitFor();
  if (phone) {
    await filters.getByRole("button", { name: "Show 1 result", exact: true }).tap();
    await page.locator(".hs-results:focus").waitFor();
    assert.equal(await filters.isVisible(), false);
    assert.equal(await toggle.getAttribute("aria-expanded"), "false");
  }
  const role = byId.get(chess);
  const opener = result(chess).getByRole("button", { name: role.title, exact: true });
  await checkWidth(page, "Filtered chess result");
  if (phone) await opener.tap();
  else await opener.press("Enter");
  const detail = page.locator(".hs-detail");
  await detail.getByRole("heading", { name: role.title, exact: true }).waitFor();
  const links = await detail.locator("a[href]").evaluateAll(items => items.map(link => link.href));
  assert.equal(new URL(role.sourceUrl).protocol, "https:");
  assert(links.includes(role.sourceUrl), "Detail must link to the official chess listing");
  await checkWidth(page, "Role details");
  await detail.getByRole("button", { name: "Back to results" }).click();
  await opener.waitFor();
  await result(chess).locator("button:focus").waitFor();
  assert(await opener.evaluate(el => el === document.activeElement), "Back should restore focus to the title");
  assert.equal(await query.inputValue(), "chess");
  assert.equal(await region.inputValue(), "York");
  assert.equal(await age.inputValue(), "16");
  assert.equal(await grade.inputValue(), "10");
  assert.equal(await delivery.inputValue(), "in-person");
  assert.deepEqual(await resultIds(page), [chess]);
  await page.locator(".hs-results").getByRole("button", { name: "Reset", exact: true }).click();
  await page.locator("#hs-query:focus").waitFor();
  assert.equal(await query.inputValue(), "");
  assert.equal((await resultIds(page)).length, idsByPath.volunteer);
  await checkNotebook(page);
  return { width: page.viewportSize().width, idsByPath, withHours: stated.length, officialSource: role.sourceUrl };
}

(async () => {
  const base = new URL(process.env.GTA_QA_BASE_URL || "http://127.0.0.1:8793");
  assert(["127.0.0.1", "localhost"].includes(base.hostname), "Use the isolated local export");
  assert(process.env.GTA_QA_BROWSER, "Supply an existing browser executable");
  const browser = await chromium.launch({ executablePath: process.env.GTA_QA_BROWSER, headless: true });
  const reports = [];
  try {
    for (const viewport of [{ width: 390, height: 844 }, { width: 1360, height: 920 }]) {
      const phone = viewport.width === 390;
      const context = await browser.newContext({ viewport, isMobile: phone, hasTouch: phone,
        timezoneId: "America/Toronto", locale: "en-CA", reducedMotion: "reduce" });
      try {
        await context.clock.setFixedTime(new Date(reviewTime));
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", error => errors.push(error.message));
        await page.goto(new URL("/high-school/", base).href);
        reports.push(await exercise(page, phone));
        assert.deepEqual(errors, [], "Uncaught student page errors");
      } finally { await context.close(); }
    }
    console.log(JSON.stringify({ passed: true, reviewTime, reports }));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
