import { sourceReport } from "./source-report";
import { existsSync, mkdirSync, readdirSync, writeFileSync, renameSync } from "node:fs";
import { resolve } from "node:path";
import { collectProviderPages } from "../scripts/collect-provider-pages";
import { collectCommunity } from "../scripts/collect-community";
import { socialReport } from "../scripts/social-discovery";
import { readLibraryIndexes } from "../scripts/library-source-review";
import { usableUpdates } from "../scripts/merge-reviews";
import bundledChecks from "./source-status.json";
import bundledCommunity from "./community-status.json";
import { applyBatch, type Batch, latest, startReview } from "./checks";
import { openStore } from "./store";

async function check() {
  const web=process.env.STEM_SITE_BUILD ? "site-"+process.env.STEM_SITE_BUILD:"out";
  if(web!=="out" && !/^site-[0-9a-f]{20}$/.test(web))throw new Error("Invalid web directory.");
  if(!existsSync(web+"/programs"))throw new Error("Run the local build first.");
  const ids=readdirSync(web+"/programs").filter(file=>/^(?:tpl|markham)-rss-[a-f0-9]{24}\.html$/.test(file))
    .map(file=>file.slice(0,-5));
  if(ids.length<30)throw new Error("Incomplete activity directory. Rebuild the preview.");
  const filename=resolve(process.env.STEM_SITE_BUILD ? "..":".local-review","Source-review.html");
  if(!process.env.STEM_SITE_BUILD)mkdirSync(".local-review",{recursive:true});
  if(process.argv.includes("--bundled-report"))return sourceReport(web,filename);
  const db=openStore(undefined,web);
  const now=Date.now();
  try {
    if(!startReview(db,now)){
      console.log("This copy has already started a check within the past 15 minutes. Please allow time between checks.");
      return;
    }
    const next:Partial<Batch>={};
    console.log("Reading official library indexes, organizer pages and public social feeds. This usually takes under a minute.");
    // Library indexes and provider hosts are disjoint. Fetch one index per library.
    const [providers,feeds,updates]=await Promise.allSettled([collectProviderPages(),socialReport(),readLibraryIndexes()]);
    const social=feeds.status==="fulfilled"?feeds.value:[];
    const students=providers.status==="fulfilled"?providers.value:[];
    const community=await collectCommunity(social.flatMap(row=>row.leads));
    const warnings:string[]=[];
    const checkedStudents=usableUpdates(students,latest(db,"students")??bundledChecks);
    if(checkedStudents.changed)next.students=checkedStudents.effective;
    if(!checkedStudents.changed || checkedStudents.widespread)warnings.push("Student check incomplete. Previous evidence retained for unreachable pages only.");
    const checkedCommunity=usableUpdates(community,latest(db,"community")??bundledCommunity,.5);
    if(checkedCommunity.changed)next.community=checkedCommunity.effective;
    if(!checkedCommunity.changed || checkedCommunity.widespread)warnings.push("Community check incomplete. Previous evidence retained for unreachable pages only.");
    if(!social.length || social.some(r=>r.state!=="checked"))warnings.push("Some public feeds were unavailable. No unverified links were added.");
    if(updates.status==="fulfilled" && updates.value.every(index=>index.events.size>100)) {
      const indexes=new Map(updates.value.map(index=>[String(index.provider),index.events]));
      const held=ids.filter(id=>{
        const [host,,key]=id.split("-");
        return !indexes.get(host)?.has("https://"+host+".bibliocommons.com/events/"+key);
      });
      next.libraries={total:ids.length,checkedAt:updates.value.map(index=>index.checkedAt).sort()[0],held};
    } else warnings.push("Library index check incomplete. Previous results kept.");
    const when=new Date().toISOString();
    const file=resolve(".local-review","latest.json");
    mkdirSync(".local-review",{recursive:true});
    const report={attemptedAt:new Date(now).toISOString(),finishedAt:when,applied:Object.keys(next),warnings,students,community,
      libraries:next.libraries??null,social};
    // Only public IDs, evidence dates, URLs and checks. Never record posts or student plans.
    writeFileSync(file+".new",JSON.stringify(report,null,2)+"\n");
    applyBatch(db,next);
    renameSync(file+".new",file);
    sourceReport(web,filename,{...next,libraries:latest(db,"libraries")},social,warnings);
    const summary=(rows:{state:string}[])=>rows.filter(row=>row.state==="matched").length+" of "+rows.length;
    if(next.students) console.log(summary(next.students)+" student provider pages matched.");
    if(next.community) console.log(summary(next.community)+" approved community program pages matched.");
    if(next.libraries)console.log((ids.length-next.libraries.held.length)+" of "+ids.length+" library event links are still in the official indexes.");
    console.log(social.reduce((n,r)=>n+r.leads.length,0)+" public social leads collected for human review.");
    for(const row of [...students,...community].filter(r=>r.state!=="matched")) console.warn("Check",row.state,row.url);
    for(const warning of warnings)console.warn(warning);
    console.log("Report saved to "+file+". Reload the local preview to see changes. No review dates were extended.");
    if(warnings.length || [...students,...community].some(row=>row.state!=="matched") || next.libraries?.held.length)process.exitCode=1;
  }finally{db.close();}
}
check().catch(error=>{console.error(error.message);process.exitCode=1;});
