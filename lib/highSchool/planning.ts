import { validLocalDate, type YouthListing } from "./model";

export type PlanItem = { id: string; stage: "saved" | "preparing" | "applied"; reminder: string | null };
const toronto = new Intl.DateTimeFormat("en-CA", {timeZone:"America/Toronto", year:"numeric",month:"2-digit",day:"2-digit"});
export const torontoDay = (stamp: string) => toronto.format(new Date(stamp));
export function prettyDay(date: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone:"UTC", month:"short", day:"numeric", year:"numeric" }).format(new Date(date+"T12:00Z"));
}
export function datesFor(row: YouthListing) {
  const days = [...(row.availability.milestones ?? [])];
  if (row.availability.closesAt) {
    const date = torontoDay(row.availability.closesAt);
    if (!days.some(day => day.date === date)) days.push({date,label:row.listingKind === "event" ? "Event" : "Apply by"});
  }
  return days.sort((a,b) => a.date.localeCompare(b.date));
}
export function displayGrades(grades?: number[]) {
  if (!grades?.length) return "";
  const sorted = [...grades].sort((a,b) => a-b);
  const names = sorted.map(g => g === 0 ? "K" : String(g));
  if (names.length === 1) return "Grade " + names[0];
  return "Grades " + (sorted.at(-1)! - sorted[0] === sorted.length - 1 ? names[0] + "–" + names.at(-1) : names.join(", "));
}

// A student chooses the date. Calendar software interprets an all-day event locally.
export function calendarFile(row: YouthListing, date: string, now: Date) {
  if (!validLocalDate(date)) throw new Error("Choose a valid day");
  const safe = row.title.replace(/\\/g,"\\\\").replace(/[\r\n]+/g," ").replace(/[,;]/g,"\\$&");
  const lines = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//GTA Free STEM//Student plan//EN","BEGIN:VEVENT",
    "UID:"+encodeURIComponent(row.id)+"-"+date+"@gta-free-stem.local",
    "DTSTAMP:"+now.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,""),
    "DTSTART;VALUE=DATE:"+date.replaceAll("-",""),"SUMMARY:Follow up on "+safe,
    "URL:"+new URL(row.sourceUrl).href, "END:VEVENT","END:VCALENDAR"];
  const encoder = new TextEncoder();
  return lines.map(line => {
    let out = "", size = 0;
    for (const char of line) {
      const length = encoder.encode(char).length;
      if (size + length > 75) { out += "\r\n "; size = 1; }
      out += char; size += length;
    }
    return out;
  }).join("\r\n")+"\r\n";
}
