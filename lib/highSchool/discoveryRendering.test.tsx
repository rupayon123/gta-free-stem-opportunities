import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { HighSchoolDiscovery } from "../../components/high-school/HighSchoolDiscovery";
import { StudentPlan, type StudentService } from "../../components/high-school/StudentPlan";
import type { ListingStatus } from "../../components/useListingStatus";
import { YouthListingDetail } from "../../components/high-school/YouthListingDetail";
import { getCuratedYouthCatalogue } from "./curatedCatalogue";
import { fixtureListing, fixtureNow, packet } from "./fixtures/policy";

test("upcoming-only source results never announce no matches", () => {
  // Synthetic policy fixture only; it is never imported by the production catalogue.
  const fixture = packet.cases.find(row => row.id === "opens-next-week")!;
  const html = renderToStaticMarkup(<HighSchoolDiscovery listings={[fixtureListing(fixture)]} pathway="learning" now={fixtureNow} catalogueState="ready" />);
  assert.match(html, /1 upcoming programme/);
  assert.match(html, /Upcoming applications/);
  assert.match(html, /· Free/);
  assert(!html.includes("No fee evidenced"));
  assert(!html.includes("No reviewed matches"));
  assert(!html.includes("Programmes accepting applications</h3>"));
});

const { listings } = getCuratedYouthCatalogue();
const reviewed = "2026-12-29T17:00:00Z";
const byId = (id: string) => listings.find(row => row.id === id)!;

test("a saved item retains progress without exposing expired or withdrawn links", () => {
  const essay = byId("horizon-essay-free-entry-2027");
  const service: StudentService = {
    catalogue: { state:"ready", listings:[essay] },
    items: [{ id:essay.id, stage:"preparing", reminder:"2027-01-10" }],
    ready:true, busy:false, error:"", notice:"", load:async () => {}, update:async () => {}
  };
  const plan = (patch: Partial<ListingStatus>) => renderToStaticMarkup(
    <StudentPlan service={service} now={reviewed} explore={()=>{}} status={{
      now:Date.parse(reviewed), loading:false, unavailable:false, withdrawnIds:new Set(), activeGuideIds:new Set([essay.id]), ...patch
    }} />
  );
  assert.match(plan({}), /Download calendar event/);
  assert.doesNotMatch(plan({loading:true}), /href=|Download calendar event/);
  for (const patch of [{withdrawnIds:new Set([essay.id])}, {activeGuideIds:new Set<string>()}, {unavailable:true},
    {now:Date.parse("2027-02-10T12:00:00Z")}]) {
    const html = plan(patch);
    assert.doesNotMatch(html, /href=|Download calendar event/);
    assert.match(html, /Your saved progress is still here/);
    assert.match(html, /2027-01-10/);
    assert.match(html, /Remove/);
  }
});

test("volunteer cards show project intake, eligibility and the distinction between hours and school approval", () => {
  const rows = ["earth-rangers-teen-community-science", "ofah-virtual-conservation-session-a-2027",
    "toronto-cares-market", "twc-wildlife-support", "halton-care-recreation"].map(byId);
  const html = renderToStaticMarkup(<HighSchoolDiscovery listings={rows} pathway="volunteer" now={reviewed} catalogueState="ready" />);
  assert.match(html, /Volunteer roles &amp; projects/);
  assert.match(html, /Self-guided project · No fee/);
  assert.match(html, /Registration open · Check costs/);
  assert.match(html, /Under 18\? A parent must sign the waiver/);
  assert.match(html, /current tetanus vaccination/);
  assert.match(html, /Ask your school which hours count/);
  assert.match(html, /Free with confirmed intake/);
  assert.match(html, /aria-describedby="hs-free-help"/);
  assert.match(html, /Excludes guides and unconfirmed openings/);
});

test("award details explain tuition, course requirements and academic integrity", () => {
  const detail = (id: string) => renderToStaticMarkup(<YouthListingDetail listing={byId(id)} now={reviewed} onBack={() => {}} />);
  assert.match(detail("mcmaster-engineering-entrance-2027"), /Confirm that your tuition status qualifies/);
  assert.match(detail("tmu-entrance-scholarships-2027"), /continuous full-time enrolment.*three Ontario Grade 12 U\/M/);
  const essay = detail("horizon-essay-free-entry-2027");
  for (const text of ["academic referee", "identifying details", "MLA 8th edition", "Declare any use of AI"]) {
    assert(essay.includes(text));
  }
});

test("Horizon shows the paid late option only as a follow-up on Key dates and in My plan", () => {
  const now = "2027-01-18T17:00:00Z";
  const essay = byId("horizon-essay-free-entry-2027");
  const service: StudentService = {
    catalogue: { state: "ready", listings: [essay] },
    items: [{ id: essay.id, stage: "saved", reminder: null }],
    ready: true, busy: false, error: "", notice: "", load: async () => {}, update: async () => {}
  };
  const calendar = renderToStaticMarkup(<HighSchoolDiscovery listings={[essay]} pathway="funding" dates now={now} catalogueState="ready" />);
  const plan = renderToStaticMarkup(<StudentPlan service={service} now={now} explore={() => {}} />);
  for (const html of [calendar, plan]) {
    assert.match(html, /Free registration has ended\. Late registration costs \$5/);
    assert.match(html, /Essay submission/);
    assert.match(html, /Jan 24, 2027/);
    assert.doesNotMatch(html, /For existing applicants only|Open · Free entry/);
  }
});
