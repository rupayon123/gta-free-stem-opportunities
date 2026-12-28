import type { ProviderCheck } from "../server/checks";
import type { Check } from "../server/community";
import { transient } from "./merge-reviews";

type Result = Check | ProviderCheck;
type Attempt = {status:number; state:string; at:string; consecutive:number};
type Evidence<T> = T & {lastFailure?: Attempt};

const hour=3_600_000;

function sameRecord(a:Result,b:Result) {
  if(a.url!==b.url)return false;
  if("id" in a)return "id" in b && a.id===b.id && a.digest===b.digest;
  return "ids" in b && a.ids.length===b.ids.length && a.ids.every(id=>b.ids.includes(id));
}

/**
 * Store a real network observation, not a new editorial approval. A request
 * failure never advances checkedAt on an accepted URL. A second failed cycle,
 * a day-old confirmation, or a changed registry puts that URL on hold.
 * Definitive removals, redirects and content mismatches take effect at once.
 */
export function refreshEvidence<T extends Result>(results:T[], previous:Evidence<T>[]):Evidence<T>[] {
  const oldByUrl=new Map(previous.map(row=>[row.url,row]));
  const seen=new Set<string>();
  return results.map(result=>{
    const now=Date.parse(result.checkedAt);
    if(seen.has(result.url) || !Number.isFinite(now) ||
       (result.state==="matched" && result.status!==200))throw new Error("Invalid guide probe");
    seen.add(result.url);
    const old=oldByUrl.get(result.url);
    if(!old || !sameRecord(old,result))return result;
    if(now<=Date.parse(old.lastFailure?.at??old.checkedAt))return old;
    if(!transient(result) && result.state!=="provenance-unavailable")return result;
    // A retry of the same job is not a second independent outage.
    const prior=old.lastFailure;
    const failures=prior ? prior.consecutive+Number(now-Date.parse(prior.at)>=hour/2) : 1;
    const failure:Attempt={status:result.status,state:result.state,at:result.checkedAt,consecutive:failures};
    if(old.state==="matched" && old.status===200 && failures<2 && now-Date.parse(old.checkedAt)<24*hour) {
      return {...old,lastFailure:failure};
    }
    return {...result,lastFailure:failure};
  });
}
