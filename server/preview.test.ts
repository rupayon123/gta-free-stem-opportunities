import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import bundled from "../lib/highSchool/curatedListings.json";
import { applyBatch, startReview, latest } from "./checks";
import { checkedAt as fixtureTime, communityChecks } from "./fixtures/guide-checks";
import currentEvidence from "./source-status.json";
import type { ProviderCheck } from "./checks";
import { openStore, retentionSeconds } from "./store";

const sourceChecks: ProviderCheck[] = currentEvidence;
const plan = "/api/student/plan";
const startTime = Date.parse("2026-12-29T17:00:00.000Z");
const student = bundled.find(row => row.id === "earth-rangers-teen-community-science")!;

test.before(async () => {
  // links.ts snapshots its registry on import. Give this test process a fixed
  // baseline before loading the server, then restore the in-memory JSON array.
  const previous = sourceChecks.splice(0, sourceChecks.length, {
    url: student.sourceUrl, ids: [student.id], state: "matched", status: 200, checkedAt: fixtureTime
  });
  try { await import("./links"); }
  finally { sourceChecks.splice(0, sourceChecks.length, ...previous); }
});

async function fixture(t: TestContext) {
  const { previewServer } = await import("./http");
  const dir = mkdtempSync(join(tmpdir(), "stem-preview-"));
  const webDir = join(dir, "out");
  const dataDir = join(dir, "private");
  mkdirSync(join(webDir, "high-school"), { recursive: true });
  writeFileSync(join(webDir, "index.html"), "<h1>Home</h1>");
  writeFileSync(join(webDir, "high-school.html"), "<h1>High school</h1>");
  writeFileSync(join(webDir, "high-school", "activities.html"), "Activities");
  writeFileSync(join(webDir, "main.js"), "console.log('sample');");
  writeFileSync(join(webDir, "404.html"), "Missing");
  let now = startTime;
  let server = previewServer({ webDir, dataDir, clock: () => now });
  async function listen(port: number) {
    server.listen(port, "127.0.0.1");
    await once(server, "listening");
    return (server.address() as AddressInfo).port;
  }
  const port = await listen(0);
  const origin = "http://127.0.0.1:" + port;
  t.after(async () => {
    if (server.listening) { server.close(); await once(server, "close"); }
    rmSync(dir, { recursive: true, force: true });
  });
  const get = (path: string, cookie = "") => fetch(origin + path, { headers: { cookie, connection: "close" } });
  async function browser() {
    const response = await get(plan);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { items: [] });
    const header = response.headers.get("set-cookie")!;
    assert.match(header, /HttpOnly; SameSite=Strict; Path=\/api\/student\/plan; Max-Age=/);
    assert.match(response.headers.get("cache-control")!, /no-store/);
    return header.split(";")[0];
  }
  return {
    origin, dataDir, webDir, get, browser,
    write: (cookie: string, id: string, item?: unknown) => fetch(origin + plan + "/" + id, {
      method: item ? "PUT" : "DELETE", headers: { cookie, origin, connection: "close", "content-type": "application/json" },
      body: item ? JSON.stringify(item) : undefined
    }),
    restart: async () => {
      server.close();
      await once(server, "close");
      server = previewServer({ webDir, dataDir, clock: () => now });
      await listen(port);
    },
    setNow: (value: number) => { now = value; }
  };
}

test("static routes serve clean paths and assets, with private data outside the web root", async t => {
  const f = await fixture(t);
  assert.equal(await (await f.get("/")).text(), "<h1>Home</h1>");
  for (const path of ["/high-school", "/high-school/?pathway=funding", "/high-school.html"]) {
    const response = await f.get(path);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), "<h1>High school</h1>");
    assert.match(response.headers.get("content-security-policy")!, /connect-src 'self' https:\/\/\*\.openfreemap.org;/);
  }
  assert.equal(await (await f.get("/high-school/activities/")).text(), "Activities");
  const asset = await fetch(f.origin + "/main.js", { method: "HEAD" });
  assert.match(asset.headers.get("content-type")!, /javascript/);
  assert.equal(await asset.text(), "");
  symlinkSync(join(f.dataDir, "students.sqlite"), join(f.webDir, "database"));
  for (const path of ["/database", "/missing", "/.local-data/students.sqlite"]) {
    const response = await f.get(path);
    assert.equal(response.status, 404);
    assert.equal(await response.text(), "Missing");
  }
  assert.throws(() => openStore(join(f.webDir, "private"), f.webDir), /private data directory/);
});

test("two browser plans remain isolated through updates, a server restart, deletion and expiry", async t => {
  const f = await fixture(t);
  const a = await f.browser();
  const b = await f.browser();
  assert.notEqual(a, b);
  const id = student.id;
  const item = { stage: "saved", reminder: null };
  const next = { stage: "preparing", reminder: "2028-02-29" };
  assert.deepEqual(await (await f.write(a, id, item)).json(), { items: [{ id, ...item }] });
  assert.deepEqual(await (await f.write(a, id, next)).json(), { items: [{ id, ...next }] });
  assert.deepEqual(await (await f.get(plan, b)).json(), { items: [] });
  await f.write(b, id, item);
  await f.restart();
  assert.deepEqual(await (await f.get(plan, a)).json(), { items: [{ id, ...next }] });
  assert.deepEqual(await (await f.write(b, id)).json(), { items: [] });
  assert.deepEqual(await (await f.get(plan, a)).json(), { items: [{ id, ...next }] });
  f.setNow(startTime + 1000 * retentionSeconds + 1);
  assert.equal((await f.write(a, id, item)).status, 428);
  assert.deepEqual(await (await f.get(plan, a)).json(), { items: [] });
});

test("only same-origin validated plan items with a known browser may be stored", async t => {
  const f = await fixture(t);
  const cookie = await f.browser();
  const id = student.id;
  const item = { stage: "applied", reminder: "2027-02-04" };
  for (const value of [{ ...item, extra: "unused" }, { ...item, stage: "invalid" },
    { ...item, reminder: "2027-02-29" }, { stage: "saved" }, []]) {
    assert.equal((await f.write(cookie, id, value)).status, 400);
  }
  assert.equal((await f.write(cookie, "missing-id", item)).status, 404);
  assert.equal((await f.write(cookie, id, { text: "x".repeat(1024) })).status, 413);
  assert.equal((await f.write("", id, item)).status, 428);
  const path = f.origin + plan + "/" + id;
  for (const origin of ["", "https://example.org"]) {
    assert.equal((await fetch(path, { method: "DELETE", headers: { cookie, origin } })).status, 403);
  }
  assert.equal((await fetch(path, { method: "PUT", headers: { cookie, origin: f.origin }, body: "{}" })).status, 415);
  assert.deepEqual(await (await f.get(plan, cookie)).json(), { items: [] });
});

test("catalogue imports activate atomically and reports keep deadlines separate from review age", async t => {
  const { activeCatalogue, replaceCatalogue } = await import("./review");
  const f = await fixture(t);
  const db = openStore(f.dataDir, f.webDir);
  t.after(() => db.close());
  const original = student;
  const held = { ...original, id: "held", reviewStatus: "hold" };
  const stale = { ...original, id: "stale", checkedAt: "2026-10-01T12:00:00Z" };
  const soon = { ...original, id: "soon", checkedAt: "2026-12-01T17:00:00Z",
    availability: { ...original.availability, closesAt: "2027-01-02T00:00:00Z" } };
  const past = { ...original, id: "past", availability: { ...original.availability, closesAt: "2026-12-28T12:00:00Z" } };
  const award = { ...original, id: "award", pathway: "funding", listingKind: "program",
    fundingSummary: "Tuition support", availability: { ...original.availability,
      milestones: [{ label: "School nomination", date: "2027-01-02" }, { label: "Application", date: "2027-03-01" }] } };
  const { interests: ignored, ...funding } = award;
  const snapshot = [held, stale, soon, past, funding];
  replaceCatalogue(db, JSON.stringify(snapshot), startTime);
  assert.equal(activeCatalogue(db, Date.parse("2026-11-01T00:00:00Z")).future, 3);
  for (const invalid of [[soon, soon], [], [{ ...soon, checkedAt: "2028-01-01T00:00:00Z" }],
    [{ ...funding, availability: { ...funding.availability, milestones: [{ label: "Step", date: "2027-01-03", privateNote: "hidden" }] } }],
    [{ ...soon, notes: "not a public field" }], [{ ...soon, sourceUrl: "file:///tmp/demo" }]]) {
    assert.throws(() => replaceCatalogue(db, JSON.stringify(invalid), startTime));
  }
  const response = await (await f.get("/api/student/catalogue")).json();
  assert.deepEqual(response, { listings: [stale, soon, past, funding], asOf: new Date(startTime).toISOString() });
  assert.deepEqual(await (await f.get("/student-opportunities.json")).json(), response.listings);
  const health = await (await f.get("/api/health")).json();
  assert.equal(health.source, "local");
  assert.deepEqual(health.counts, { approved: 4, held: 1, future: 0, stale: 1, expiresIn7Days: 1,
    deadlines: 2, dueIn30Days: 1, milestonesIn30Days: 1, closed: 1, conflicting: 0 });
  const review = await (await f.get("/api/student/review")).json();
  assert.equal(review.queue[0].id, "stale");
  const cookie = await f.browser();
  assert.equal((await f.write(cookie, held.id, { stage: "saved", reminder: null })).status, 404);
  db.exec("DELETE FROM catalogue");
  assert.equal((await (await f.get("/api/health")).json()).source, "bundled");
});

test("community API exposes approved public organizer events and expires them even without a rebuild", async t=>{
  const f=await fixture(t);
  const db=openStore(f.dataDir,f.webDir);
  t.after(()=>db.close());
  applyBatch(db,{community:communityChecks});
  const checked=await (await f.get("/api/community")).json();
  assert.equal(checked.programs.length,4);
  assert.equal(checked.programs.filter((p:{postUrl?:string})=>p.postUrl).length,1);
  assert(!JSON.stringify(checked).includes("digest"));
  assert.deepEqual(await (await f.get("/organizer-programs.json")).json(),checked);
  f.setNow(Date.parse(checked.programs[0].startDate));
  assert.equal((await (await f.get("/api/community")).json()).programs.length,3);
  f.setNow(Date.parse("2027-01-12"));
  assert.equal((await (await f.get("/api/community")).json()).programs.length,0);
});

test("a confirmed removal is applied across the API and old URLs but a saved plan remains removable", async t=>{
  const f=await fixture(t),db=openStore(f.dataDir,f.webDir);
  t.after(()=>db.close());
  assert.equal(startReview(db,startTime),true);
  const concurrent=openStore(f.dataDir,f.webDir);
  try {
    assert.equal(startReview(concurrent,startTime+1),false);
    assert.equal(startReview(concurrent,startTime+15*60000),true);
  } finally {concurrent.close();}
  const {id,sourceUrl}=student;
  const cookie=await f.browser();
  const item={stage:"preparing",reminder:"2027-01-02"};
  assert.equal((await f.write(cookie,id,item)).status,200);
  const event="tpl-rss-6b2addd36c2ff6003a1702b5";
  mkdirSync(join(f.webDir,"programs"));
  writeFileSync(join(f.webDir,"programs",event+".html"),"Detail");
  assert.equal((await f.get("/programs/"+event+"/")).status,200);
  assert.deepEqual(await (await f.get("/api/library/review")).json(),{checkedAt:null,held:[]});
  const checkedAt=new Date(startTime).toISOString();
  const provider={url:sourceUrl,ids:[id],status:404,state:"removed",checkedAt};
  const programs=communityChecks.map((row,index)=>index===0?{...row,status:410,state:"removed",checkedAt}:row);
  applyBatch(db,{students:[provider],community:programs,libraries:{checkedAt,held:[event],total:1}});
  await f.restart();
  const data=await (await f.get("/api/student/catalogue")).json();
  assert(!data.listings.some((row:{sourceUrl:string})=>row.sourceUrl===sourceUrl));
  assert.deepEqual(await (await f.get("/student-opportunities.json")).json(),data.listings);
  assert.equal((await (await f.get("/api/community")).json()).programs.length,3);
  assert.deepEqual(await (await f.get("/api/library/review")).json(),{checkedAt,held:[event]});
  for(const suffix of ["/",".html",""]) {
    const r=await fetch(f.origin+"/programs/"+event+suffix,{redirect:"manual"});
    assert.equal(r.status,303); assert.equal(r.headers.get("location"),"/programs/?notice=withdrawn");
  }
  assert.equal((await f.write(cookie,id,item)).status,404);
  assert.deepEqual((await (await f.get(plan,cookie)).json()).items,[{id,...item}]);
  assert.deepEqual((await (await f.write(cookie,id)).json()).items,[]);
  // An incomplete result must not reactivate a removed link.
  applyBatch(db,{students:[],community:[]});
  assert.equal(latest(db,"students")?.[0].state,"removed");
  assert.equal(latest(db,"community")?.[0].status,410);
  applyBatch(db,{students:[{...provider,status:200,state:"matched"}],community:communityChecks,libraries:{checkedAt,held:[],total:1}});
  assert.equal((await f.get("/programs/"+event+"/")).status,200);
  assert.equal((await (await f.get("/api/community")).json()).programs.length,4);
  const review=(await (await f.get("/api/student/review")).json()).queue.find((row:{id:string})=>row.id===id);
  assert.equal(review.pageCheckedAt,checkedAt);
  assert.equal(review.checkedAt,student.checkedAt);
  f.setNow(Date.parse(student.checkedAt)+30*86400000+1);
  assert.equal((await (await f.get("/api/student/review")).json()).queue.find((row:{id:string})=>row.id===id).stale,true);
});
test("partially failed batches roll back as one transaction",async t=>{
  const f=await fixture(t),db=openStore(f.dataDir,f.webDir);
  t.after(()=>db.close());
  const one={checkedAt:new Date(startTime).toISOString(),held:["abc"],total:1};
  applyBatch(db,{libraries:one});
  db.exec("CREATE TRIGGER stop_test BEFORE INSERT ON link_checks WHEN new.scope='libraries' BEGIN SELECT RAISE(ABORT,'test interruption'); END;");
  assert.throws(()=>applyBatch(db,{community:communityChecks,libraries:{...one,held:[]}}));
  assert.equal(latest(db,"community"),undefined);
  assert.deepEqual(latest(db,"libraries"),one);
});
