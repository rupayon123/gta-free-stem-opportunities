import { readFileSync,renameSync,writeFileSync } from "node:fs";
import { join } from "node:path";
import { template } from "./report-view";
import { unpackLibraryRows } from "../lib/libraryCatalogPacking";
import { isOpportunityDateExpired } from "../lib/opportunityStatus";
import type { Opportunity } from "../lib/types";
import { evaluateYouthListing,parseYouthCatalogue } from "../lib/highSchool/model";
import { listingAdvice } from "../lib/highSchool/advice";
import records from "../lib/highSchool/curatedListings.json";
import support from "../lib/highSchool/supportingPages.json";
import index from "../docs/local-review/library-check.json";
import sample from "../docs/local-review/library-sample.json";
import initialFeeds from "../docs/local-review/social-feeds.json";
import decisions from "../docs/local-review/social-decisions.json";
import { programs } from "./organizer-programs";
import providerEvidence from "./source-status.json";
import communityEvidence from "./community-status.json";
import { communityCatalogue } from "./community";
import type { Batch } from "./checks";
import type { Lead } from "../scripts/social-discovery";

type Feed={name:string;read:number;state:string;checkedAt:string;leads:Lead[]};
type Link=[string,string];
type Row=[string,string,string,"held"|"direct"|"closed"|"index"|"lead",string,string,string,Link[],string];
const day=86_400_000;
const fmt=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Toronto",month:"short",day:"numeric",year:"numeric"});
const time=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Toronto",dateStyle:"medium",timeStyle:"short"});
const date=(instant:string|number)=>fmt.format(new Date(instant));
const safe=(value:string)=>value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const stateLabel=(reason:string)=>reason.replaceAll("-"," ");
export function sourceReport(web:string,filename:string,updates:Partial<Batch>={},feeds:Feed[]=initialFeeds,warnings:string[]=[]) {
  const rows:Row[]=[];
  const now=new Date();
  const checked=updates.students??providerEvidence;
  const events=updates.community??communityEvidence;
  const learners=parseYouthCatalogue(records);
  const paths={volunteer:"Volunteering",funding:"Scholarships & funding",learning:"Learning","leadership-careers":"Leadership & careers"};
  const valid=(r:{status:number;state:string})=>r.status===200 && r.state==="matched";
  for(const row of learners) {
    const pages=checked.filter(page=>page.ids.includes(row.id));
    const required=[row.sourceUrl,...support.filter(s=>s.id===row.id).map(s=>s.url)];
    const failed=pages.find(page=>!valid(page));
    const good=!failed && required.every(url=>pages.some(p=>p.url===url));
    const result=evaluateYouthListing(row,{now:now.toISOString()});
    const due=date(Date.parse(row.checkedAt)+30*day);
    const ended=result.effectiveStatus==="closed";
    const held=!good || !result.evidenceCurrent;
    const links:Link[]=pages.filter(valid).map(page=>[support.find(s=>s.url===page.url)?.label??"Provider page",page.url]);
    const note=listingAdvice(row)?.note??row.availability.original;
    const reason=failed?(failed.status||"Offline")+" · "+stateLabel(failed.state)+" · "+failed.url:!good?"Page evidence missing":"";
    const evidence=reason || pages.length+" "+(pages.length===1?"page":"pages")+" matched on "+date(pages.map(p=>p.checkedAt).sort()[0])+".";
    rows.push([paths[row.pathway],row.title,row.provider,held?"held":ended?"closed":"direct",
      held?"Needs review":ended?"Closed · page matched":"Page matched",note+" "+(result.costLabel==="No fee evidenced"?"The source indicates no participation fee.":result.costLabel==="Cost unknown"?"Ask about costs.":"A required cost is listed."),
      evidence+(ended?"":" Review by "+due+"."),links,row.id]);
  }
  const visible=communityCatalogue(now.getTime(),events).programs;
  for(const item of programs) {
    const check=events.find(r=>r.id===item.id);
    const good=check&&valid(check);
    const active=visible.some(r=>r.id===item.id);
    const ended=Date.parse(item.applyBy??item.startDate)<=now.getTime();
    const links:Link[]=good?[["Organizer page",item.sourceUrl]]:[];
    if(good && item.postUrl)links.push(["Original public post",item.postUrl]);
    rows.push(["Community programs",item.title,item.provider,active?"direct":ended?"closed":"held",active?"Page matched":ended?"Past or closed":"Needs review",
      time.format(new Date(item.startDate))+" · "+item.where+". "+item.audience,
      (good?"Organizer details matched on "+date(check.checkedAt)+".":stateLabel(check?.state??"No result")+" · "+item.sourceUrl)+
      " Review by "+date(Date.parse(item.reviewedAt)+14*day)+".",links,item.id]);
  }
  const leadCount=feeds.reduce((count,f)=>count+f.leads.length,0);
  for(const stream of feeds) for(const lead of stream.leads) {
    const decision=decisions.find(d=>d.url===lead.url);
    const linked=visible.find(r=>r.sourceUrl===lead.url);
    const past=decision?.outcome==="Past event" || (decision?.ends && Date.parse(decision.ends)<=now.getTime());
    const outcome=linked?"Confirmed by organizer":past?"Past event":!decision||decision.outcome==="Confirmed event"?"Needs review":decision.outcome;
    const links:Link[]=[["Original public post",lead.postUrl]];
    if(linked)links.push(["Organizer page",lead.url]);
    const title=linked?.title??(lead.directory?"Project directory":new URL(lead.url).pathname.split("/").filter(Boolean).pop()!.replaceAll("-"," "));
    const note=outcome==="Needs review"?"Check the official source, date, audience, location and fees before considering this lead.":decision?.note??"Check the organizer.";
    rows.push(["Social leads",title,stream.name,linked?"lead":past?"closed":"held",outcome,note,
      "Posted "+date(lead.postedAt)+" · "+lead.url,links,""]);
  }
  const core=JSON.parse(readFileSync(join(web,"opportunities.json"),"utf8")).opportunities as Opportunity[];
  const packed=JSON.parse(readFileSync(join(web,"library-catalog-v2.json"),"utf8"));
  const master=[...core,...unpackLibraryRows(packed.packed,packed.count) as Opportunity[]]
    .sort((a,b)=>a.startDate.localeCompare(b.startDate));
  const missing=new Set(updates.libraries?.held??[]);
  const sampleByUrl=new Map(sample.filter(r=>r.status===200 && !r.softError && r.containsId).map(r=>[r.url,r]));
  const expires=Date.parse(packed.generatedAt)+14*day;
  const extra: { followUp?: { checkedAt:string }; sources: {checkedAt:string}[] } = index;
  const reviewDate=updates.libraries?.checkedAt??extra.followUp?.checkedAt??extra.sources[0].checkedAt;
  let sampled=0;
  for(const item of master) {
    const check=sampleByUrl.get(item.sourceUrl);
    const overdue=now.getTime()>expires;
    const ended=isOpportunityDateExpired(item,now);
    const withdrawn=missing.has(item.id);
    if(check && !withdrawn)sampled++;
    const label=withdrawn?"Missing from index":ended?"Ended":overdue?"Review due":check?"Index + page sample":"Index match";
    const evidence=withdrawn?"Held after the index check on "+date(reviewDate)+".": "Indexed "+date(reviewDate)+(check?". Page returned 200 and contained the event ID on "+date(check.at)+".":". No individual page request.");
    rows.push(["Library sessions",item.title,item.organization,withdrawn||overdue?"held":ended?"closed":check?"direct":"index",label,
      time.format(new Date(item.startDate))+" · "+(item.virtual?"Online":item.address),evidence,
      withdrawn?[]:[["Library listing",item.sourceUrl]],item.id]);
  }
  for(const row of index.held) {
    const removed=row.reason==="left-index-after-start" && "title" in row && typeof row.title==="string";
    rows.push(["Screened out",removed && "title" in row?String(row.title):stateLabel(row.reason),row.id.startsWith("tpl-")?"Toronto Public Library":"Markham Public Library","held","Withheld",
      removed?"The publisher removed the session from its index after it started.":"Excluded during the original feed check. "+(row.retained?"Kept "+row.retained+".":""),row.source,[],row.id]);
  }
  const payload={
    asof:"Report generated "+time.format(now),
    summary:checked.filter(valid).length+" of "+checked.length+" student source pages and "+events.filter(valid).length+" of "+events.length+" community pages matched the expected details.",
    library:(master.length-missing.size).toLocaleString("en-CA")+" library sessions matched the publishers’ indexes. We checked "+sampled+" of those pages individually.",
    warnings:warnings.join(" "),
    feeds:feeds.filter(f=>f.state==="checked").length+" of "+feeds.length+" public feeds responded. We read "+feeds.reduce((a,f)=>a+f.read,0)+" posts and found "+leadCount+" candidate links. The decisions below refer to the reviewed destinations. A post alone cannot create a listing.",
    due:"Review library and community records by "+date(Math.min(expires,...programs.map(p=>Date.parse(p.reviewedAt)+14*day)))+
      " and student records by "+date(Math.min(...learners.filter(p=>p.availability.status!=="closed").map(p=>Date.parse(p.checkedAt)+30*day)))+". An earlier deadline takes precedence.",rows};
  const asset=(path:string)=>readFileSync(join(web,path)).toString("base64");
  const slots:Record<string,string>={heading:asset("fonts/fredoka.woff2"),body:asset("fonts/nunitosans.woff2"),
    controls:readFileSync(join(web,"controls.css"),"utf8"),logo:asset("artwork/v4/wordmark.svg"),icon:asset("artwork/v4/topics/science.svg"),
    licenses:["fredoka","nunitosans"].map(font=>safe(readFileSync(join(web,"fonts",font+"-OFL.txt"),"utf8"))).join("\n"),
    data:JSON.stringify(payload).replaceAll("<","\\u003c").replaceAll(">","\\u003e").replaceAll("&","\\u0026")};
  writeFileSync(filename+".new",template.replace(/@@(\w+)@@/g,(_,key)=>slots[key]));
  renameSync(filename+".new",filename);
  console.log("Source report written to "+filename+".");
  console.log(payload.due);
}
