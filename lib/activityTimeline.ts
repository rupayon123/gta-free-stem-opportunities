import { discoveryDateOnly } from "./discoveryDates";

/** The timeline is a view of starting dates, independent of reusable saved searches. */
export type ActivityWindow = { type: "day" | "week"; start: string } | null;

const torontoCalendar = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit"
});

export function activityDay(value: Date | string): string {
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) return discoveryDateOnly(value) ?? "";
  const date = typeof value === "string" ? new Date(value) : value;
  if (!Number.isFinite(date.getTime())) return "";
  const parts = torontoCalendar.formatToParts(date);
  const part = (name: string) => parts.find(item => item.type === name)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

// Use UTC only for arithmetic on civil dates. No local-midnight DST conversions.
export function shiftDay(day: string, amount: number) {
  const date = new Date(day + "T00:00:00Z");
  date.setUTCDate(date.getUTCDate() + amount);
  return date.toISOString().slice(0, 10);
}

export function readActivityWindow(search: string, today: string): ActivityWindow {
  const params = new URLSearchParams(search);
  for (const type of ["day", "week"] as const) {
    const start = params.get(type);
    if (start && discoveryDateOnly(start) === start && start >= today) return { type, start };
  }
  return null;
}

export function visibleWeek(today: string, chosen: ActivityWindow): string {
  if (!chosen || chosen.start <= today) return today;
  if (chosen.type === "week") return chosen.start;
  const daysAhead = (Date.parse(chosen.start) - Date.parse(today)) / 86400000;
  return shiftDay(chosen.start, -(daysAhead % 7));
}

export function indexActivityDays<T extends { startDate: string }>(items: T[]) {
  const counts = new Map<string, number>();
  const dates = new Map<T, string>();
  let last = "";
  for (const item of items) {
    const key = activityDay(item.startDate);
    if (!key) continue;
    dates.set(item, key);
    counts.set(key, (counts.get(key) ?? 0) + 1);
    if (key > last) last = key;
  }
  return {
    counts, last,
    matching(chosen: ActivityWindow) {
      if (!chosen) return items.slice();
      const end = chosen.type === "day" ? chosen.start : shiftDay(chosen.start, 6);
      return items.filter(item => {
        const key = dates.get(item);
        return key && key >= chosen.start && key <= end;
      });
    }
  };
}
