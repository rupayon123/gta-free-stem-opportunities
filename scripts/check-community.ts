import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { collectCommunity } from "./collect-community";
import type { Lead } from "./social-discovery";

async function main() {
  const sources=JSON.parse(readFileSync(".local-review/social.json","utf8")) as {checkedAt:string;state:string;leads:Lead[]}[];
  const leads=sources.filter(s=>s.state==="checked" && Date.now()-Date.parse(s.checkedAt)<86400000 &&
    Date.parse(s.checkedAt)<=Date.now()).flatMap(s=>s.leads);
  const statuses=await collectCommunity(leads);
  mkdirSync(".local-review",{recursive:true});
  const text=JSON.stringify(statuses,null,2)+"\n";
  writeFileSync(".local-review/community-check.json",text);
  if(process.argv.includes("--apply")){
    if(statuses.every(r=>r.state==="unavailable"||r.state==="restricted"))throw new Error("Network unavailable. Previous checks remain in place.");
    writeFileSync("server/community-status.json.tmp",text);
    renameSync("server/community-status.json.tmp","server/community-status.json");
  }
  if(statuses.some(r=>r.state!=="matched"))process.exitCode=1;
}
main().catch(error=>{console.error("Run npm run discover:social first.",error.message);process.exitCode=1;});
