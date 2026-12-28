import type { Opportunity } from "../lib/types";
import { timeAdvisory } from "../lib/scheduleReview";

// Use the two publishers' event indexes. Never dereference URLs from RSS items.
// A match means a publisher listed that exact URL. It is not a page GET or a seat check.
export const librarySites = ["tpl", "markham"] as const;
export type LibrarySite = (typeof librarySites)[number];
export type LibraryIndex = { provider: LibrarySite; url:string; checkedAt:string; events:Set<string> };
export function readIndex(provider:LibrarySite, xml:string, checkedAt:string): LibraryIndex {
  if (!/<urlset\b/i.test(xml) || !/<\/urlset>\s*$/i.test(xml)) throw new Error("Incomplete publisher index for "+provider);
  const base = "https://"+provider+".bibliocommons.com/events/";
  const events = new Set(Array.from(xml.matchAll(/<loc>\s*(https:\/\/[^\s<]+)\s*<\/loc>/g), m=>m[1])
    .filter(link=>link.startsWith(base) && /^[0-9a-f]{24}$/.test(link.slice(base.length))));
  if (!events.size) throw new Error("No canonical events for "+provider);
  return {provider,url:base+"sitemap",checkedAt,events};
}

export async function readLibraryIndexes() {
  return Promise.all(librarySites.map(async provider=>{
    const url="https://"+provider+".bibliocommons.com/events/sitemap";
    const response=await fetch(url,{headers:{"User-Agent":"GTAFreeSTEM/1.0 event directory link review"},redirect:"error",signal:AbortSignal.timeout(30000)});
    if(!response.ok || !response.body) throw new Error("Library index unavailable for "+provider+" (HTTP "+response.status+")");
    let xml="";
    const decoder=new TextDecoder();
    const reader=response.body.getReader();
    while (true) {
      const {done,value:chunk}=await reader.read();
      if(done)break;
      xml+=decoder.decode(chunk,{stream:true});
      if(xml.length>4_000_000) { await reader.cancel(); throw new Error("Library index is larger than expected."); }
    }
    return readIndex(provider,xml+decoder.decode(),new Date().toISOString());
  }));
}

// A multi-day listing can explicitly close one weekday while keeping others open.
const weekday = new Intl.DateTimeFormat("en-CA", {weekday:"long",timeZone:"America/Toronto"});
function relevantAvailability(row:Opportunity) {
  const day = weekday.format(new Date(row.startDate.includes("T")?row.startDate:row.startDate+"T12:00:00Z")).toLowerCase();
  return (row.title+" "+row.description).replace(
    /\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday) (?:morning |afternoon |evening )?session is full\b/gi,
    (text,which:string)=>which.toLowerCase()===day ? text : ""
  );
}

export function screenEvents(rows:Opportunity[], indexes: LibraryIndex[]) {
  const held:{id:string; reason:string; source:string; retained?:string}[]=[];
  const accepted:Opportunity[]=[];
  const slots=new Map<string,string>();
  const bySource=new Map(indexes.map(ix=>[ix.provider+"-rss",ix.events]));
  function hold(r:Opportunity, reason:string, retained?:string) {
    held.push({id:r.id,reason,source:r.sourceUrl,retained});
  }
  const localClock = new Intl.DateTimeFormat("en-CA",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:"America/Toronto"});
  const clock=(date:string)=>localClock.format(new Date(date));
  const series=new Set(rows.map(r=>[r.title.toLowerCase(),r.address,clock(r.startDate)].join("|")));
  for(const row of rows) {
    const source=row.id.split("-").slice(0,2).join("-");
    const indexed=bySource.get(source)?.has(row.sourceUrl);
    if (!indexed || row.registrationUrl!==row.sourceUrl) {hold(row,"not-in-event-index");continue;}
    const raw=row.title+" "+row.description;
    if (/\b(?:do not use|internal test(?:ing)?(?: only)?|not (?:intended )?for (?:public|customer) use|test event|staff only|testing purposes only)\b/i.test(raw)) {
      hold(row,"internal-or-test");continue;
    }
    if (timeAdvisory(row)) {hold(row,"schedule-conflict");continue;}
    if(!row.virtual) {
      const [hour,minute]=clock(row.startDate).split(":");
      const counterpart=[row.title.toLowerCase(),row.address,(Number(hour)+12)+":"+minute].join("|");
      if (Number(hour)>0 && Number(hour)<=8 && series.has(counterpart)) {hold(row,"series-time-conflict");continue;}
      if (Number(hour)>0 && Number(hour)<9 && !new RegExp("\\b0?"+Number(hour)+"(?::"+minute+")?\\s*a\\.?\\s*m\\b","i").test(row.description)) {
        hold(row,"early-start-needs-confirmation");continue;
      }
    }
    if(row.ageMin<18 && /\b(?:program for adults\s*[,.;]\s*(?:no registration|registration|please|join)|adults only|for ages 18\+)/i.test(row.description)) {
      hold(row,"contradictory-audience");continue;
    }
    const title=row.title.trim().toLowerCase().replace(/\s+/g," ");
    if (/^(?:test(?: event)?|title here|tbd|tba|coming soon|placeholder|untitled)$/.test(title)
      || row.description.trim().length<16 || row.description.trim().toLowerCase()===title) {
      hold(row,"missing-activity-details");continue;
    }
    if (/\b(?:sold out|wait[ -]?list only|no longer accepting registrations?|(?:this )?(?:class|program|session|event|registration) (?:is |has been |has )?(?:now )?(?:fully booked|full|cancelled|canceled|postponed|closed))\b/i.test(relevantAvailability(row))){
      hold(row,"availability-warning");continue;
    }
    if (!row.virtual && (row.address.length<12 || (row.latitude===43.6532 && row.longitude===-79.3832) ||
      (row.latitude===43.8561 && row.longitude===-79.337))) {
      hold(row,"missing-venue");continue;
    }
    if(!row.virtual && /(?:^|,|[-(])\s*(?:temporarily )?closed\b/i.test(row.address)) {
      hold(row,"closed-venue");continue;
    }
    if(!row.virtual && /\b(?:this )?(?:class|program|event|session) (?:is |will be )?(?:facilitated|delivered|hosted|held) (?:through|on|over|via) (?:Zoom|Microsoft Teams)\b/i.test(row.description)
       && !/\bin[- ]person\b/i.test(row.description)) {
      hold(row,"conflicting-delivery");continue;
    }
    const slot=JSON.stringify([row.provider,title,row.address,row.startDate,row.endDate,row.ageMin,row.ageMax,row.ageLabel]);
    const retained=slots.get(slot);
    if(retained) {hold(row,"duplicate-time-and-venue",retained);continue;}
    slots.set(slot,row.id);
    accepted.push(row);
  }
  const sources=indexes.map(({provider,url,checkedAt,events})=>{
    const prefix=provider+"-rss-";
    const before=rows.filter(row=>row.id.startsWith(prefix)).length;
    const after=accepted.filter(row=>row.id.startsWith(prefix)).length;
    return {provider,url,checkedAt,indexed:events.size,candidates:before,accepted:after};
  });
  return {accepted,report:{sources,held}};
}
