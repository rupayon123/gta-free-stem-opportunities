import assert from "node:assert/strict";
import test from "node:test";
import {scanPosts,scanMastodon,sources} from "./social-discovery";
import {checkCommunityPage,verifyGuild} from "./community-review";
import {usableUpdates} from "./merge-reviews";
import {pageStatus,publicDocument,liveGalaxyProject} from "./source-http";
import {readIndex,screenEvents} from "./library-source-review";
import {programs} from "../server/organizer-programs";
import {communityCatalogue} from "../server/community";
import {communityChecks} from "../server/fixtures/guide-checks";
import {matchProgram,currentProgram} from "../lib/community";
import type {Filters,Opportunity} from "../lib/types";

const now=Date.parse("2026-12-29T16:00:00Z");
const civic=programs[0], source=sources[0];
const author={did:source.did,handle:source.handle};
const uri="at://"+author.did+"/app.bsky.feed.post/3n5b5flox7k2o";
const record={$type:"app.bsky.feed.post",text:"Example event private details",createdAt:"2026-12-21T01:00:00Z",
  facets:[{features:[{$type:"app.bsky.richtext.facet#link",uri:civic.sourceUrl+"?utm_source=test"}]}]};
const post={uri,record,author,embed:{external:{uri:civic.sourceUrl}}};

test("original, recent, allowlisted social links only and no copied social text",()=>{
  const result=scanPosts({feed:[{post},{post}]},source,now);
  assert.equal(result.leads.length,1);
  assert.equal(result.leads[0].postUrl,civic.postUrl);
  assert.equal(result.leads[0].url,civic.sourceUrl);
  assert(!JSON.stringify(result).includes("private"));
  for(const row of [{post,reason:{}},{post,reply:{}},{post:{...post,record:{...record,reply:{}}}},
    {post:{...post,author:{...author,did:"other"}}},{post:{...post,author:{...author,handle:"another"}}},
    {post:{...post,uri:uri+"/suffix"}},{post:{...post,record:{...record,createdAt:"2034-06-30"}}},
    {post:{...post,record:{...record,createdAt:"2023-06-30"}}}]) {
    assert.equal(scanPosts({feed:[row]},source,now).leads.length,0);
  }
  for(const bad of ["https://guild.host.invalid/events/item","https://guild.host/","http://guild.host/events/1",
    "https://guild.host/events/1?session=private","https://short.invalid/event","https://invalid@guild.host/events/1"]) {
    const sample={author,uri,record:{...record,facets:[]},embed:{external:{uri:bad}}};
    assert.equal(scanPosts({feed:[{post:sample}]},source,now).leads.length,0);
  }
});
test("public Mastodon RSS inspects real destinations, owner and age",()=>{
  const prefix="https://mastodon.social/@rasc_toronto";
  const header='<rss><channel><link>'+prefix+'</link>';
  const item='<item><link>'+prefix+'/117457463558656657</link><pubDate>Sat, 17 Oct 2026 17:37:40 +0000</pubDate><description>&lt;a href="https://rascto.ca/events/star-party"&gt;Details&lt;/a&gt;</description></item>';
  const xml=header+item+item+'</channel></rss>';
  const october=Date.parse("2026-10-19");
  assert.equal(scanMastodon(xml,october).leads.length,1);
  assert.equal(scanMastodon(xml,now).leads.length,0);
  assert.equal(scanMastodon(xml.replaceAll("rascto.ca/","example.invalid/"),october).leads.length,0);
  assert.throws(()=>scanMastodon(xml.replaceAll("@rasc_toronto","@someone"),october));
});
test("the event itself must be scheduled, correctly dated and genuinely free",()=>{
  const offer={"@type":"Offer",name:"Free",price:"0",url:civic.sourceUrl,availability:"https://schema.org/InStock"};
  const facts={"@type":"Event",name:"Civic Meetup #574: Predicting Toronto",url:civic.sourceUrl,
    organizer:{name:civic.provider,url:"https://guild.host/civic-tech-toronto"},
    eventStatus:"https://schema.org/EventScheduled",eventAttendanceMode:"https://schema.org/MixedEventAttendanceMode",
    startDate:civic.startDate,endDate:civic.endDate,offers:[offer]};
  const schema=(change:object)=>'<script type="application/ld+json">'+JSON.stringify({...facts,...change})+'</script>';
  const software=schema({"@type":"SoftwareApplication"});
  assert(verifyGuild(software+schema({}),civic));
  for(const change of [{offers:[]},{offers:[{...offer,price:"5"}]},{offers:[{...offer,price:""}]},
    {offers:[{...offer,availability:"https://schema.org/SoldOut"}]},{startDate:civic.endDate},
    {eventStatus:"https://schema.org/EventCancelled"},{organizer:{name:"Someone else"}}])assert(!verifyGuild(software+schema(change),civic));
  const response={status:200,checkedAt:new Date(now).toISOString(),body:"<h1>Civic Meetup 574 Predicting Toronto Election Civic Tech Toronto</h1>"+schema({})};
  assert.equal(checkCommunityPage(civic,response,[]),"missing-provenance");
  const reminder={...post,uri:uri.slice(0,-1)+"a",record:{...record,createdAt:"2026-12-26T00:00:00Z"}};
  const leads=scanPosts({feed:[{post:reminder},{post}]},source,now).leads;
  assert.equal(leads.length,1);
  assert.equal(leads[0].alsoPosted?.[0].postUrl,civic.postUrl);
  assert.equal(checkCommunityPage(civic,response,leads),"matched");
  assert.equal(checkCommunityPage(civic,{...response,body:response.body+" sold out"},leads),"availability-review");
});
test("404s, parked content, access walls and unapproved destinations fail closed",async()=>{
  const expected=["event details"];
  assert.equal(pageStatus(302,"event details",expected),"redirect-review");
  assert.equal(pageStatus(200,"<title>Event details</title><main>404. Sorry, we cannot find this page.</main>",expected),"error-page");
  assert.equal(pageStatus(200,"<title>Event details</title><main>Welcome</main>",expected),"manual-review");
  for(const remark of ["Registration is now closed","Registration is full","No longer accepting registrations","Applications are now closed","Session is waitlist only"]) {
    assert.equal(pageStatus(200,"<main>Event details. "+remark+"</main>",expected),"availability-review");
    assert.equal(checkCommunityPage(civic,{status:200,checkedAt:new Date(now).toISOString(),body:"<h1>Civic Meetup 574 Predicting Toronto Election Civic Tech Toronto</h1> "+remark},[]),"availability-review");
  }
  assert.equal(pageStatus(404,"event details",expected),"removed");
  assert.equal(pageStatus(410,"event details",expected),"removed");
  assert.equal(pageStatus(403,"",expected),"restricted");
  assert.equal(pageStatus(200,"<title>Page not found</title>event details",expected),"error-page");
  assert.equal(pageStatus(200,"<script>event details</script> generic welcome",expected),"manual-review");
  assert.equal(pageStatus(200,"<main>Event <b>details</b></main>",expected),"matched");
  await assert.rejects(()=>publicDocument("https://example.invalid",()=>false));
});
test("programs respect ages, geographic scope, support filters, expiry and search",()=>{
  const rows=communityCatalogue(now,communityChecks).programs;
  assert.equal(rows.length,4);
  const defaults:Filters={query:"",region:"All",category:"All",city:"",age:"",language:"all",distanceKm:25,
    postalCode:"",nearMe:false,blackFocused:false,girlsFocused:false,indigenousFocused:false,volunteerHours:false,coop:false,mentorship:false,leadership:false};
  const find=(filter:Partial<Filters>)=>rows.filter(r=>matchProgram(r,{...defaults,...filter},"en")).map(r=>r.id);
  assert.deepEqual(find({query:"robotics for kids"}),[programs[2].id]);
  assert.deepEqual(find({query:"free coding classes for kids"}),[programs[2].id,programs[3].id]);
  assert.deepEqual(find({query:"data",age:"12"}),[]);
  assert.deepEqual(find({query:"data for kids"}),[]);
  assert.deepEqual(find({query:"robotics",age:"7"}),[]);
  assert.deepEqual(find({city:"Brampton",age:"17"}),[programs[2].id]);
  assert.deepEqual(find({category:"Scholarships"}),[]);
  assert.deepEqual(find({volunteerHours:true}),[]);
  assert.equal(communityCatalogue(now,[]).programs.length,0);
  assert.equal(communityCatalogue(now,communityChecks.map(row=>({...row,state:"removed",status:410}))).programs.length,0);
  assert.equal(communityCatalogue(now,communityChecks,[{...civic,title:"changed"}]).programs.length,0);
  assert.equal(communityCatalogue(now,communityChecks,[civic,civic]).programs.length,1);
  assert.equal(currentProgram({...rows[3],expiresAt:"2027-02-10T00:00:00Z"},Date.parse(rows[3].applyBy!)),false);
});
test("library screening uses exact publisher paths, complete indexes, details, availability and venue",()=>{
  const href="https://tpl.bibliocommons.com/events/123456789abcdef012345678";
  const xml="<urlset><url><loc>"+href+"</loc></url></urlset>";
  const ix=readIndex("tpl",xml,"2026-12-28");
  assert.throws(()=>readIndex("tpl",xml.slice(0,-9),"2026-12-28"));
  assert.throws(()=>readIndex("markham",xml,"2026-12-28"));
  const base={id:"tpl-rss-base",title:"Science club",provider:"Library",description:"Learn to take apart a clock.",
    startDate:"2026-12-29T23:30:00Z",address:"123 Example Street, Toronto",sourceUrl:href,registrationUrl:href} as Opportunity;
  const screened=[
    [{...base,address:"Local Library - Closed, 123 Example Street"},"closed-venue"],
    [{...base,description:"This program is facilitated through Zoom."},"conflicting-delivery"],
    [{...base,description:"Internal testing only. Do not register."},"internal-or-test"],
    [{...base,ageMin:8,description:"This program is for adults only."},"contradictory-audience"],
    [{...base,startDate:"2026-12-29T11:30:00Z"},"early-start-needs-confirmation"],
  ] as const;
  for(const [row,reason] of screened) assert.equal(screenEvents([row],[ix]).report.held[0]?.reason,reason);
  const data=[base,{...base,id:"tpl-rss-duplicate"},{...base,description:base.title},{...base,sourceUrl:href+"2"},
    {...base,description:"Registration is now closed."},{...base,address:""},{...base,startDate:"2026-12-29T11:30:00Z",description:"Join us from 6:30 pm to 7:30 pm."}];
  const {accepted,report}=screenEvents(data,[ix]);
  assert.deepEqual(accepted,[base]);
  assert.deepEqual(report.held.map(h=>h.reason),["duplicate-time-and-venue","missing-activity-details","not-in-event-index","availability-warning","missing-venue","schedule-conflict"]);
});
test("a public project needs an active workflow and remaining data",()=>{
  const project={slug:"vitorms/looking-for-strange-galaxies",live:true,id:"31271",completeness:.8,subjects_count:10,retired_subjects_count:8};
  const workflow={id:"32332",links:{project:"31271"},completeness:.8};
  const markup=(changes:object={},work:object={})=>'<script id="__NEXT_DATA__">'+JSON.stringify({
    props:{pageProps:{initialState:{project:{...project,...changes}},workflows:[{...workflow,...work}]}}
  })+'</script>';
  assert(liveGalaxyProject(markup()));
  for(const overrides of [{id:"old"},{slug:"other"},{live:false},{completeness:1},{retired_subjects_count:10}])assert(!liveGalaxyProject(markup(overrides)));
  for(const entry of [{id:"other"},{links:{project:"old"}},{completeness:1}])assert(!liveGalaxyProject(markup({},entry)));
  assert(!liveGalaxyProject("<p>Click to join</p>"));
});
test("widespread transient failures cannot hide a real withdrawal or renew evidence",()=>{
  const original=["a","b","c"].map(url=>({url,state:"matched",checkedAt:"2026-12-27"}));
  const batch=original.map((row,i)=>({...row,state:["unavailable","removed","restricted"][i],checkedAt:"2026-12-28"}));
  const merge=usableUpdates(batch,original);
  assert(merge.widespread && merge.changed);
  assert.deepEqual(merge.effective,[original[0],batch[1],original[2]]);
  assert(!usableUpdates(batch.slice(0,1),original).changed);
  assert.deepEqual(usableUpdates(original,merge.effective).effective,merge.effective);
});
