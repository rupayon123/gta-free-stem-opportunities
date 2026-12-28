/**
 * Run after a public export with Playwright on NODE_PATH and Chrome installed.
 * Every request is intercepted. No real tickets, page views or uploads are sent.
 */
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { existsSync, readFileSync, statSync } = require("node:fs");
const { join, resolve, sep } = require("node:path");

const origin = "https://gta-free-stem.pages.dev";
const hub = "https://rupayon-mission-control.rupayon123.chatgpt.site";
const report = hub + "/report?project=gta-free-stem&source=web";
const output = resolve(process.argv[2] || "out");
const assetRoot = resolve(process.argv[3] || output);
const support = ["support/index.html", "support.html"].map(p => join(output, p)).find(existsSync);
assert(support, "Build the public support page first.");
const html = readFileSync(support, "utf8");
assert(!html.includes("ticket-notice"), "Refusing to test a preview as production.");
for (const route of ["support", "community-hosts", "accessibility-support"]) {
  const file = [join(output,route,"index.html"), join(output,route+".html")].find(existsSync);
  assert(file, "Missing support route " + route);
  const markup = readFileSync(file, "utf8");
  assert(!/Local preview only|Nothing will be sent|Try a sample suggestion|host@example\.org/i.test(markup),
    "A live support link promises a local-only preview on " + route);
  assert(markup.includes(report.replace("&","&amp;")), "Missing hosted fallback on " + route);
}
const source = readFileSync(join(output, "mission-control.js"), "utf8");
assert(source.includes("Mission Control public ticket dialog.") && source.includes("gta-free-stem"));
assert.equal(source, readFileSync("public/mission-control.js", "utf8"), "Stale ticket widget in build");
const csp = readFileSync(existsSync(join(output, "_headers")) ? join(output, "_headers") : "public/_headers", "utf8")
  .match(/Content-Security-Policy:\s*([^\n]+)/i)?.[1];
assert(csp?.match(/connect-src[^;]+/)[0].includes(hub), "Missing Mission Control CSP origin");

async function check(browser, width, privacy) {
  const context = await browser.newContext({
    viewport: { width, height: width < 600 ? 750 : 950 },
    reducedMotion: "reduce", serviceWorkers: "block",
  });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(30000);
    const errors = [], counts = [], posts = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.addInitScript((setting) => {
      Object.defineProperty(navigator, "doNotTrack", {value: setting === "dnt" ? "1" : "0"});
      Object.defineProperty(navigator, "globalPrivacyControl", {value: setting === "gpc"});
      window.testCalls = [];
      const send = window.fetch.bind(window);
      window.fetch = function(url, options) {
        if (String(url).startsWith("https://rupayon-mission-control.")) {
          window.testCalls.push([options.credentials, options.referrerPolicy]);
        }
        return send(url, options);
      };
    }, privacy);
    await context.route("**/*", async route => {
      const request = route.request(), u = new URL(request.url());
      if (u.origin === hub) {
        const headers = { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST",
          "Access-Control-Allow-Headers": "Content-Type" };
        if (request.method() === "OPTIONS") return route.fulfill({status: 204, headers});
        const h = request.headers();
        if (request.method() !== "POST" || h.cookie || h.referer || h.origin !== origin) {
          errors.push("Unexpected ticket or counter metadata");
        }
        if (u.pathname === "/api/tickets") {
          posts.push(request.postDataJSON());
          return route.fulfill(posts.length === 1
            ? {status:503, headers, json:{error:"Simulated service failure. Retry."}}
            : {status:201, headers, json:{id:"TEST-STEM-0042"}});
        }
        if (u.pathname.startsWith("/api/traffic/")) {
          counts.push(u.pathname);
          if (u.search || request.postData()) errors.push("Nonempty counter");
          return route.fulfill({status:204, headers});
        }
      }
      if (u.origin !== origin || request.method() !== "GET") {
        errors.push("Unexpected outgoing request to " + u.origin);
        return route.abort();
      }
      if (u.pathname === "/support/") return route.fulfill({
        status:200, contentType:"text/html; charset=utf-8", body:html, headers:{"Content-Security-Policy":csp}
      });
      const candidates = [output, assetRoot].map(dir => {
        const file = resolve(dir, "." + decodeURIComponent(u.pathname));
        return file.startsWith(dir + sep) && existsSync(file) && statSync(file).isFile() ? file : null;
      });
      const file = candidates.find(Boolean);
      return file ? route.fulfill({path:file}) : route.fulfill({status:404,body:"Missing asset"});
    });

    await page.goto(origin + "/support/", {waitUntil:"load"});
    await page.evaluate(() => document.fonts.ready);
    const trigger = page.locator("a#ticket"), dialog = page.locator("dialog[open]");
    assert.equal(await trigger.getAttribute("href"), report);
    assert.equal(await trigger.getAttribute("aria-haspopup"), "dialog");
    assert.equal(await page.locator('script[src^="/mission-control.js"]').count(), 1);
    await trigger.focus();
    await page.keyboard.press("Enter");
    await dialog.waitFor();
    assert.equal(page.url(),origin + "/support/");
    assert.equal(await dialog.locator(".project").innerText().then(s => s.toLowerCase()), "gta free stem");
    assert(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    await page.keyboard.press("Escape");
    await dialog.waitFor({state:"detached"});
    assert(await trigger.evaluate(el => el === document.activeElement));
    await trigger.click();
    await dialog.waitFor();
    const send = dialog.getByRole("button", {name:"Send ticket"});
    const email = dialog.locator('[name="email"]');
    await dialog.locator('[name="title"]').fill("Example listing correction");
    await dialog.locator('[name="description"]').fill("Example steps for a synthetic check.");
    await dialog.locator('[name="category"]').selectOption("content");
    await send.click();
    assert(await email.evaluate(el => el.required && el.validity.valueMissing));
    await email.fill("incomplete@invalid");
    await send.click();
    assert(await email.evaluate(el => !el.checkValidity()));
    assert.equal(posts.length, 0);
    await email.fill("student@example.org");
    const png = await page.evaluate(() => {
      const canvas = document.createElement("canvas");
      canvas.width=240; canvas.height=120;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle="#003760"; ctx.fillRect(0,0,240,120);
      ctx.fillStyle="#fff"; ctx.fillText("Test image",10,45);
      return canvas.toDataURL("image/png").split(",")[1];
    });
    await dialog.locator('input[type="file"]').setInputFiles({
      name:"test.png", mimeType:"image/png", buffer:Buffer.from(png,"base64"),
    });
    await dialog.locator("#previews canvas").waitFor();
    await send.click();
    await dialog.getByText("Simulated service failure. Retry.",{exact:true}).waitFor();
    assert(await dialog.locator("#receipt").isHidden());
    assert.equal(await email.inputValue(),"student@example.org");
    assert.equal(await dialog.locator("#previews canvas").count(),1);
    await send.click();
    await dialog.getByText("TEST-STEM-0042",{exact:true}).waitFor();
    assert.equal(await dialog.locator("#delivery").textContent(),"Ticket delivered");
    assert.equal(await dialog.evaluate(el => el.getAnimations({subtree:true}).length),0);
    assert.equal(posts.length,2);
    assert.deepEqual(posts[0],posts[1]);
    const body=posts[1];
    assert(body.requestId);
    assert.equal(body.email,"student@example.org");
    assert.equal(body.project,"gta-free-stem"); assert.equal(body.source,"web");
    assert.equal(body.category,"content");
    assert.equal(body.screenshots.length,1);
    assert(body.screenshots[0].data.startsWith("data:image/jpeg;base64,"));
    await dialog.getByRole("button",{name:"Done"}).click();
    await dialog.waitFor({state:"detached"});
    assert(await trigger.evaluate(el => el === document.activeElement));
    assert.deepEqual(counts.sort(),privacy ? [] : ["open","open","view"].map(k=>"/api/traffic/gta-free-stem/"+k));
    const calls=await page.evaluate(()=>window.testCalls);
    assert.equal(calls.length,counts.length+posts.length);
    for(const call of calls)assert.deepEqual(call,["omit","no-referrer"]);
    assert.deepEqual(errors,[]);
    console.log(width, privacy || "standard", "passed. Keyboard, focus, reduced motion, email, PNG, retry and receipt. Routing gta-free-stem/web. Simulated counters",counts.length);
  } finally { await context.close(); }
}

(async()=>{
  const browser=await chromium.launch({channel:"chrome",headless:true,args:["--disable-background-networking"],timeout:90000});
  try {
    await check(browser,1280,"");
    await check(browser,320,"dnt");
    await check(browser,390,"gpc");
    console.log("All calls intercepted. No live ticket, attachment or traffic sent.");
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
