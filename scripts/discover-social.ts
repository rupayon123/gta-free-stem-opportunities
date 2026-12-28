import { mkdirSync, writeFileSync } from "node:fs";
import { socialReport } from "./social-discovery";

async function discover() {
  const report=await socialReport();
  mkdirSync(".local-review",{recursive:true});
  writeFileSync(".local-review/social.json", JSON.stringify(report,null,2)+"\n");
  for(const r of report) console.log(r.name, r.state, r.read+" posts read,",r.original+" recent originals,",r.leads.length+" possible direct links");
  console.log("Review candidates in .local-review/social.json. No listings changed.");
  if(report.some(r=>r.state!=="checked")) process.exitCode=1;
}
discover().catch(()=>{console.error("Social discovery did not complete."); process.exitCode=1;});
