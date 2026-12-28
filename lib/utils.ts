import { selectedAges } from "./familyAges";
import type { Filters, LanguageCode, Opportunity } from "./types";
import { gtaFsaCentres } from "./data";
import { publicOpportunities } from "./opportunityStatus";
import { searchOpportunities } from "./search";

export type Coordinates = { latitude: number; longitude: number; label?: string };
const DISPLAY_TIME_ZONE = "America/Toronto";

export function haversineKm(a: Coordinates, b: Coordinates) {
  const radius = 6371;
  const dLat = toRadians(b.latitude - a.latitude);
  const dLon = toRadians(b.longitude - a.longitude);
  const lat1 = toRadians(a.latitude);
  const lat2 = toRadians(b.latitude);
  const sinLat = Math.sin(dLat / 2);
  const sinLon = Math.sin(dLon / 2);
  const h = sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLon * sinLon;
  return 2 * radius * Math.asin(Math.sqrt(h));
}

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}

export function fsaFromPostal(postalCode: string) {
  return postalCode.trim().replace(/\s+/g, "").slice(0, 3).toUpperCase();
}

export function coordinatesFromPostal(postalCode: string): Coordinates | null {
  const fsa = fsaFromPostal(postalCode);
  const match = gtaFsaCentres[fsa];
  if (!match) return null;
  return { ...match };
}

const shortDay = new Intl.DateTimeFormat("en-CA", {timeZone: DISPLAY_TIME_ZONE, month:"short", day:"numeric"});
const yearMonth = new Intl.DateTimeFormat("en-CA", {timeZone: DISPLAY_TIME_ZONE, month:"long", year:"numeric"});
const hourMinute = new Intl.DateTimeFormat("en-US", {timeZone: DISPLAY_TIME_ZONE, hour:"numeric",minute:"2-digit",hour12:true});
const timeOfDay = (date: Date) => hourMinute.format(date).toLowerCase().replace(/:00(?=\s)/,"").replace(/\s+/g," ");
export function sessionMonth(startDate:string) {
  return yearMonth.format(new Date(startDate.length===10?startDate+"T12:00:00Z":startDate));
}
export function formatDateRange(startDate: string, endDate?: string) {
  const start=new Date(startDate.length===10 ? startDate+"T12:00:00Z":startDate);
  const from=shortDay.format(start);
  if(startDate.length===10)return from;
  const time=timeOfDay(start);
  if(!endDate)return from+" · "+time;
  const end=new Date(endDate);
  const to=shortDay.format(end), finish=timeOfDay(end);
  if(from!==to)return from+" · "+time+" – "+to+" · "+finish;
  const samePeriod=time.slice(-2)===finish.slice(-2);
  return from+" · "+(samePeriod?time.slice(0,-3):time)+"–"+finish;
}

export function formatDeadline(deadline?: string) {
  if (!deadline) return "No deadline listed";
  return new Intl.DateTimeFormat("en-CA", {
    month: "short",
    day: "numeric",
    timeZone: DISPLAY_TIME_ZONE
  }).format(new Date(deadline));
}

export function createCalendarFile(opportunity: Pick<Opportunity, "id"|"title"|"startDate"|"endDate"|"summary"|"provider"|"freeStatusProof"|"registrationUrl"|"address"|"locationDetails">) {
  const start = toIcsDate(opportunity.startDate);
  const end = toIcsDate(opportunity.endDate ?? opportunity.startDate);
  const description = [
    opportunity.summary,
    ...(opportunity.locationDetails ? ["Room or floor: "+opportunity.locationDetails] : []),
    "",
    `Provider: ${opportunity.provider}`,
    `Free status: ${opportunity.freeStatusProof}`,
    `Register: ${opportunity.registrationUrl}`
  ].join("\n");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//GTA FREE STEM Opportunities//EN",
    "BEGIN:VEVENT",
    `UID:${opportunity.id}@gta-stem-opportunities.local`,
    `DTSTAMP:${toIcsDate(new Date().toISOString())}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcs(opportunity.title)}`,
    `LOCATION:${escapeIcs(opportunity.address)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    `URL:${opportunity.registrationUrl}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].map(foldIcsLine).join("\r\n") + "\r\n";
}

function toIcsDate(value: string) {
  return new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function escapeIcs(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

function foldIcsLine(value: string) {
  const encoder = new TextEncoder();
  let folded = "";
  let lineBytes = 0;

  // RFC 5545 section 3.1: fold at 75 UTF-8 octets without splitting a
  // character. The continuation space itself occupies one octet.
  for (const character of value) {
    const characterBytes = encoder.encode(character).length;
    if (lineBytes + characterBytes > 75) {
      folded += "\r\n ";
      lineBytes = 1;
    }
    folded += character;
    lineBytes += characterBytes;
  }
  return folded;
}

export function filterOpportunities(
  opportunities: Opportunity[],
  filters: Filters,
  location: Coordinates | null,
  options: { includeNonPublic?: boolean; searchLanguage?: LanguageCode; proximityResolved?: boolean } = {}
) {
  const ages = selectedAges(filters);
  const candidates = options.includeNonPublic ? opportunities : publicOpportunities(opportunities);
  const eligible = candidates
    .filter((opportunity) => {
      if (filters.region !== "All" && opportunity.region !== filters.region) return false;
      if (filters.city && opportunity.city !== filters.city) return false;
      if (filters.category !== "All" && !opportunity.categories.includes(filters.category)) return false;
      if (ages.length) {
        if (!opportunity.ages) return false;
        const { min, max } = opportunity.ages;
        if (!Number.isFinite(min) || min < 0 || (max !== undefined && (!Number.isFinite(max) || max < min))) return false;
        // The library classifier also emits 0+ when it cannot determine a range.
        // Require an explicit all-ages marker for every numeric-age search.
        if (min === 0 && max === undefined &&
          ![...opportunity.tags, ...opportunity.grades, opportunity.ageLabel ?? ""].some(label => /^all[ -]ages$/i.test(label.trim()))) return false;
        const fits = (age: number) => age >= min && (max === undefined || age <= max);
        const matches = filters.matchAnyAge ? ages.some(fits) : ages.every(fits);
        if (!matches) return false;
      }
      // Legacy program-language selections are neutral: feed language codes
      // are source defaults, not verified provider delivery-language metadata.
      if (filters.blackFocused && !opportunity.communityFocus.includes("Black-focused")) return false;
      if (filters.girlsFocused && !opportunity.communityFocus.includes("Girls/women-focused")) return false;
      if (filters.indigenousFocused && !opportunity.communityFocus.includes("Indigenous-focused")) return false;
      if (filters.volunteerHours && !opportunity.volunteerHoursEligible) return false;
      if (filters.coop && !opportunity.coopEligible) return false;
      if (filters.mentorship && !opportunity.categories.includes("Career & Mentorship")) return false;
      if (filters.leadership && !opportunity.categories.includes("Youth Leadership")) return false;
      if (location) {
        const distance = haversineKm(location, opportunity);
        if (distance > filters.distanceKm) return false;
      }
      return true;
    });
  const matched = searchOpportunities(eligible, filters.query, options.searchLanguage, {
    proximityResolved: Boolean(location || filters.city || options.proximityResolved)
  });
  if (filters.query.trim()) return matched;
  return matched.sort((a, b) => {
      if (location) {
        const distanceA = haversineKm(location, a);
        const distanceB = haversineKm(location, b);
        if (Math.abs(distanceA - distanceB) > 4) return distanceA - distanceB;
      }
      return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
    });
}
