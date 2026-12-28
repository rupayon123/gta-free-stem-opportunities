import { writeFileSync, renameSync } from "node:fs";
import studentChecks from "../server/source-status.json";
import organizerChecks from "../server/community-status.json";
import { programs } from "../server/organizer-programs";
import { collectProviderPages } from "./collect-provider-pages";
import { collectCommunity } from "./collect-community";
import { scanSource, sources } from "./social-discovery";
import { refreshEvidence } from "./guide-review";
import { approvedPageReader } from "./guide-provider-access";

async function main() {
  const reader=approvedPageReader();
  // Only the previously approved social leads can contribute to an export.
  const relevant=sources.filter(source=>programs.some(p=>p.postUrl && p.provider===source.name));
  const [students,feeds]=await Promise.all([
    collectProviderPages(reader),
    Promise.all(relevant.map(scanSource))
  ]);
  const community=await collectCommunity(feeds.flatMap(feed=>feed.leads),reader);
  for(const row of community) {
    const owner=programs.find(p=>p.id===row.id)?.provider;
    if(row.state==="missing-provenance" && feeds.some(feed=>feed.name===owner && feed.state==="unavailable")) {
      row.state="provenance-unavailable";
    }
  }
  const studentResults=refreshEvidence(students,studentChecks);
  const communityResults=refreshEvidence(community,organizerChecks);
  for(const [file,rows] of [
    ["server/source-status.json",studentResults],
    ["server/community-status.json",communityResults]
  ] as const) {
    const held=rows.filter(row=>row.state!=="matched");
    const pending=rows.filter(row=>row.lastFailure && row.state==="matched");
    console.log(file,rows.length,"registered pages,",held.length,"held,",pending.length,"pending a retry.");
    for(const row of held)console.warn("Hold",row.url,row.status,row.state);
    for(const row of pending)console.warn("Retry",row.url,row.lastFailure?.state);
    writeFileSync(file+".tmp",JSON.stringify(rows,null,2)+"\n");
    renameSync(file+".tmp",file);
  }
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
