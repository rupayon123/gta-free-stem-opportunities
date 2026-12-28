import assert from "node:assert/strict";
import test from "node:test";
import { refreshEvidence } from "../scripts/guide-review";
import { approvedPageReader,providerPolicy } from "../scripts/guide-provider-access";
import { pageStatus,publicDocument } from "../scripts/source-http";
import { providerLookup } from "./links";
import supporting from "../lib/highSchool/supportingPages.json";
import { communityCatalogue,snapshotDigest,type Check } from "./community";
import { programs } from "./organizer-programs";
import type { ProviderCheck } from "./checks";

const base={url:"https://provider.example/role",ids:["role"],status:200,state:"matched",checkedAt:"2026-12-28T02:00:00Z"};
const at=(hours:number)=>new Date(Date.parse(base.checkedAt)+hours*3_600_000).toISOString();
const issue=(hours:number,status:number,state:string):ProviderCheck=>({...base,checkedAt:at(hours),status,state});

test("removal, soft error, closure, suspicious redirects and content loss suspend the listing immediately",()=>{
  for(const [status,body,state] of [
    [404,"","removed"],[410,"","removed"],[200,"<h1>Page not found</h1>","error-page"],
    [200,"<main>Application is now closed</main>","availability-review"],
    [302,"","redirect-review"],[200,"<main>Other topic</main>","manual-review"]
  ] as const) {
    const result=issue(6,status,pageStatus(status,body,["robotics"]));
    assert.equal(refreshEvidence([result],[base])[0].state,state);
    assert.equal(refreshEvidence([issue(5,200,"matched")],[result])[0].state,state);
  }
});

test("one unavailable endpoint retains original proof; repeated failures suspend until a successful check",()=>{
  assert.equal(pageStatus(200,"<title>Just a moment</title>",["activity"]),"restricted");
  for(const [status,state] of [[503,"unavailable"],[429,"restricted"],[0,"unavailable"],[200,"provenance-unavailable"]] as const) {
    const [first]=refreshEvidence([issue(6,status,state)],[base]);
    assert.equal(first.checkedAt,base.checkedAt);
    assert.equal(first.state,"matched");
    assert.equal(first.lastFailure?.consecutive,1);
    assert.equal(refreshEvidence([issue(6.1,status,state)],[first])[0].state,"matched");
    const [second]=refreshEvidence([issue(12,status,state)],[first]);
    assert.equal(second.state,state);
    assert.equal(second.lastFailure?.consecutive,2);
    assert.deepEqual(refreshEvidence([issue(18,200,"matched")],[second]),[issue(18,200,"matched")]);
    assert.equal(refreshEvidence([issue(25,status,state)],[base])[0].state,state);
  }
});

test("a changed ID, digest or registration URL cannot inherit a previous confirmation",()=>{
  const alias={...base,ids:["different"]};
  assert.equal(refreshEvidence([issue(6,500,"unavailable")],[alias])[0].state,"unavailable");
  const event:Check={url:base.url,id:"one",digest:"old",state:"matched",status:200,checkedAt:base.checkedAt};
  const failed={...event,digest:"new",state:"unavailable",status:0,checkedAt:at(6)};
  assert.deepEqual(refreshEvidence([failed],[event]),[failed]);
  assert.deepEqual(refreshEvidence<Check>([],[event]),[]);
  assert.throws(()=>refreshEvidence([base,base],[]));
  assert.throws(()=>refreshEvidence([{...base,status:404}],[]));
});

test("a supporting-page removal blocks the main listing",()=>{
  const {url,id,main}=supporting[0];
  const lookup=providerLookup([{url,ids:[id],checkedAt:"2099-01-02T00:00:00Z",state:"removed",status:410}]);
  assert.equal(lookup(main),null);
});

test("page checks cannot extend an expired editorial review or event",()=>{
  const event=programs[0];
  const checkAt=(time:number):Check=>({id:event.id,url:event.sourceUrl,postUrl:event.postUrl,
    checkedAt:new Date(time).toISOString(),status:200,state:"matched",digest:snapshotDigest(event)});
  for(const time of [Date.parse(event.endDate)+1,Date.parse(event.reviewedAt)+15*86400000]){
    assert.deepEqual(communityCatalogue(time,[checkAt(time)],[event]).programs,[]);
  }
});

test("the scheduled reader respects path rules and per-host delays, and refuses unrelated sources",async()=>{
  const rules="User-agent: *\nDisallow: /admin/\nCrawl-delay: 60\nDisallow: /events/*/private$\nAllow: /admin/public/";
  assert.equal(providerPolicy(rules,"/admin/task").allowed,false);
  assert.equal(providerPolicy(rules,"/admin/public/task").allowed,true);
  assert.equal(providerPolicy(rules,"/events/1/private").allowed,false);
  assert.equal(providerPolicy(rules,"/events/1/private/open").allowed,true);
  assert(providerPolicy(rules,"/").delay>=60_000);
  assert.equal(providerPolicy(rules+"\nUser-agent: GTAFreeSTEM\nAllow: /","/admin/task").allowed,true);
  const seen:string[]=[];
  const fake:typeof publicDocument=async(url,allow)=>{
    assert(allow(url));seen.push(url);
    return {body:rules,status:200,checkedAt:base.checkedAt};
  };
  const read=approvedPageReader(fake);
  await assert.rejects(read(base.url,()=>false));
  await assert.rejects(read("https://tpl.bibliocommons.com/events/item",()=>true));
  await assert.rejects(read("https://provider.example/admin/task",()=>true));
  await assert.rejects(read("https://provider.example/admin/second",()=>true));
  assert.deepEqual(seen,["https://provider.example/robots.txt"]);
});
