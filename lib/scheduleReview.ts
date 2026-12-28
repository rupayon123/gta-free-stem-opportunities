import type { Opportunity } from "./types";
type ListingTime = Pick<Opportunity,"startDate"|"description">;
const local = new Intl.DateTimeFormat("en-CA",{timeZone:"America/Toronto",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
const day = new Intl.DateTimeFormat("en-CA",{timeZone:"America/Toronto",weekday:"short",month:"short",day:"numeric"});

// Flag an exact half-day discrepancy between an early start and the provider's
// description. Never infer an evening start, alter a source or invent an end.
export function timeAdvisory(row: ListingTime) {
  if (!row.startDate.includes("T") || !/\bp\.?\s*m\b/i.test(row.description)) return null;
  const start = new Date(row.startDate);
  if (!Number.isFinite(start.getTime())) return null;
  const clock = local.format(start);
  const [hour,minute] = clock.split(":");
  if (Number(hour) > 8 || Number(hour) === 0) return null;
  const opposite = new RegExp("\\b0?"+Number(hour)+":"+minute+"\\s*p\\.?\\s*m\\b","i");
  if (!opposite.test(row.description)) return null;
  return day.format(start)+" · Confirm the time with the provider. The schedule says a.m. and the description mentions p.m.";
}

// Calendar publishers also supply date windows encoded as midnight through 23:59
// or as one span from the first session to the end of the last. They are not a
// continuous event. Never produce a 170-hour class or overnight appointment.
export function sessionWindow(row: Pick<Opportunity,"startDate"|"endDate"|"id"|"virtual">) {
  if(!row.id.includes("-rss-") || !row.endDate)return null;
  const start=new Date(row.startDate),end=new Date(row.endDate);
  if(!(end.getTime()-start.getTime()>14*3600000))return null;
  const a=day.format(start),b=day.format(end);
  const period=a===b?a:a+" – "+b;
  if(local.format(start)==="00:00" && local.format(end)==="23:59"){
    return period+(row.virtual?" · Check session times":" · Check branch hours");
  }
  return period+" · See individual session times";
}

export function scheduleNote(row: Pick<Opportunity,"startDate"|"endDate"|"id"|"virtual"|"description">){
  return timeAdvisory(row)??sessionWindow(row);
}
