import { setTimeout as delay } from "node:timers/promises";
import supporting from "../lib/highSchool/supportingPages.json";
import registry from "./provider-registry.json";
import bundled from "../lib/highSchool/curatedListings.json";
import { pageStatus, publicDocument, liveGalaxyProject } from "./source-http";
import { safeSourceUrl } from "../lib/highSchool/model";

export async function collectProviderPages(read=publicDocument) {
  const grouped = new Map<string, typeof registry>();
  const allowed = new Set(registry.map(r=>r.url));
  const referenced=new Map(bundled.map(r=>[r.id,r.sourceUrl]));
  for (const source of registry) {
    const host = new URL(source.url).hostname;
    if (!safeSourceUrl(source.url) || !source.signals.length || source.ids.some(id=>referenced.get(id)!==source.url))
      throw new Error("Update the maintained provider registry before checking changed links.");
    for (const id of source.ids) referenced.delete(id);
    grouped.set(host,[...(grouped.get(host)??[]),source]);
  }
  if(referenced.size || allowed.size!==registry.length) throw new Error("Unreviewed or duplicate provider. Review and register its URL and page landmarks first.");
  for (const {id,main,url,signals} of supporting) {
    if(!safeSourceUrl(url) || allowed.has(url) || !signals.length || !bundled.some(row=>row.id===id && row.sourceUrl===main))
      throw new Error("Review the supplementary source for "+id);
    allowed.add(url);
    const host = new URL(url).hostname;
    grouped.set(host,[...(grouped.get(host)??[]),{url,signals,ids:[id]}]);
  }
  const jobs=[...grouped.values()];
  const results:{url:string;ids:string[];status:number;state:string;checkedAt:string}[]=[];
  const worker=async ()=>{
    while(jobs.length) {
      const pages=jobs.shift();
      let blocked=false;
      for (const [index,{url,signals,ids}] of (pages??[]).entries()) {
        let status=0, checkedAt=new Date().toISOString(),state="restricted";
        if (!blocked) {
          if (index) await delay(new URL(url).hostname==="www.upluscommunity.org"?10_100:1600);
          try {
            const res=await read(url,v=>allowed.has(v));
            status=res.status;
            checkedAt=res.checkedAt;
            const intake=bundled.some(row=>ids.includes(row.id) && row.availability.status==="open");
            state=pageStatus(status,res.body,signals,intake);
            if(state==="matched" && url==="https://www.zooniverse.org/projects/vitorms/looking-for-strange-galaxies" &&
                !liveGalaxyProject(res.body))state="availability-review";
            blocked=state==="restricted";
          } catch {state="unavailable";}
        }
        results.push({url,ids,status,state,checkedAt});
      }
    }
  };
  await Promise.all(Array.from({length:4},worker));
  results.sort((a,b)=>a.url.localeCompare(b.url));
  return results;
}
