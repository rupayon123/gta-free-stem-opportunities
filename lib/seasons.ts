export const looks = ["auto", "winter", "valentine", "classic"] as const;
export type Look = typeof looks[number];
export function isLook(value: unknown): value is Look {
  return looks.some(look => value === look);
}
export function localSeason(date: Date, look: Look = "auto") {
  if (look !== "auto") return look;
  const month = Number(new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", month: "numeric" }).format(date));
  return month === 2 ? "valentine" : month === 12 || month === 1 ? "winter" : "classic";
}
