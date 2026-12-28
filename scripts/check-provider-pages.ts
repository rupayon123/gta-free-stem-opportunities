import { writeFileSync, mkdirSync, renameSync } from "node:fs";
import bundled from "../lib/highSchool/curatedListings.json";
import status from "../server/source-status.json";
import { usableUpdates } from "./merge-reviews";
import { collectProviderPages } from "./collect-provider-pages";

async function check() {
  const output = ".local-review/student-links.json";
  const results=await collectProviderPages();
  const held=results.filter(r=>r.state!=="matched");
  mkdirSync(".local-review",{recursive:true});
  const data=JSON.stringify(results,null,2)+"\n";
  writeFileSync(output,data);
  console.log(results.length+" provider URLs for "+bundled.length+" records. "+held.length+" require review. Results in "+output);
  if(process.argv.includes("--apply")) {
    const {effective,widespread,changed}=usableUpdates(results,status);
    if(!changed)throw new Error("Unable to reach the providers. No evidence was updated.");
    if(widespread)console.warn("Widespread connection failure. Kept earlier evidence for unreachable pages and applied confirmed changes.");
    const file="server/source-status.json";
    writeFileSync(file+".tmp",JSON.stringify(effective,null,2)+"\n");
    renameSync(file+".tmp",file);
  }
  // Keep network evidence separate from the human assessment of cost and eligibility.
  if(held.length) {
    for(const row of held) console.warn(row.ids.join(", "),row.status,row.state);
    process.exitCode=1;
  }
}
check().catch(error=>{console.error(error.message);process.exitCode=1;});
