import { setTimeout as delay } from "node:timers/promises";
import { programs } from "../server/organizer-programs";
import { snapshotDigest,type Check } from "../server/community";
import { checkCommunityPage,communityRegistry } from "./community-review";
import { publicDocument } from "./source-http";
import type { Lead } from "./social-discovery";

export async function collectCommunity(leads:Lead[],read=publicDocument) {
  const statuses:Check[]=[];
  const hosts=new Set<string>();
  const blocked=new Set<string>();
  for(const item of programs){
    const url=item.sourceUrl,rule=communityRegistry.get(item.id);
    if(!rule || rule.url!==url)throw new Error("Register and review "+item.id+" first.");
    const host=new URL(url).hostname;
    if(blocked.has(host)) {
      statuses.push({id:item.id,url,checkedAt:new Date().toISOString(),status:0,state:"restricted",digest:snapshotDigest(item)});
      continue;
    }
    if(hosts.has(host))await delay(2000);
    hosts.add(host);
    let res;
    try {res=await read(url,v=>v===rule.url);}
    catch {res={status:0,checkedAt:new Date().toISOString(),body:""};}
    const state=checkCommunityPage(item,res,leads);
    if(state==="restricted")blocked.add(host);
    statuses.push({id:item.id,url,checkedAt:res.checkedAt,status:res.status,state,digest:snapshotDigest(item),
      ...(state==="matched" && item.postUrl?{postUrl:item.postUrl}:{})});
    console.log(item.id,res.status,state);
  }
  return statuses;
}
