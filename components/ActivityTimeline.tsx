"use client";

import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { t } from "@/lib/i18n";
import type { LanguageCode } from "@/lib/types";
import { shiftDay, visibleWeek, type ActivityWindow } from "@/lib/activityTimeline";
import "./ActivityTimeline.css";

const allDates: Record<LanguageCode, string> = {
  en: "All dates", fr: "Toutes les dates", zh: "所有日期", yue: "所有日期", pa: "ਸਾਰੀਆਂ ਤਾਰੀਖਾਂ",
  ur: "تمام تاریخیں", ta: "எல்லா தேதிகளும்", tl: "Lahat ng petsa", es: "Todas las fechas",
  ar: "كل التواريخ", fa: "همه تاریخ‌ها", hi: "सभी तारीखें", pt: "Todas as datas", gu: "બધી તારીખો",
  bn: "সব তারিখ", ja: "すべての日付", ko: "모든 날짜", hu: "Összes dátum"
};

type Props = {
  today: string;
  language: LanguageCode;
  counts: ReadonlyMap<string, number>;
  last: string;
  chosen: ActivityWindow;
  onChange: (value: ActivityWindow) => void;
};

export function ActivityTimeline({ today, language, counts, last, chosen, onChange }: Props) {
  const start = visibleWeek(today, chosen);
  const days = Array.from({ length: 7 }, (_, i) => shiftDay(start, i));
  const displayDate = (day: string) => new Date(day + "T00:00:00Z");
  const formatter = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(language, { ...options, timeZone: "UTC", calendar: "gregory" });
  const weekday = formatter({ weekday: "short" });
  const narrow = formatter({ weekday: "narrow" });
  const number = formatter({ day: "numeric" });
  const full = formatter({ dateStyle: "full" });
  const monthDay = formatter({ month: "short", day: "numeric" });
  const firstDate = displayDate(start), lastDate = displayDate(days[6]);
  // A cross-year range inserts two years in many locales. Keep the rail compact
  // and expose the full range on hover and to assistive technology.
  const range = start.slice(0, 4) === days[6].slice(0, 4)
    ? monthDay.formatRange(firstDate, lastDate)
    : monthDay.format(firstDate) + " – " + monthDay.format(lastDate);
  const fullRange = full.formatRange(firstDate, lastDate);
  const relative = new Intl.RelativeTimeFormat(language, { numeric: "auto" });
  const maximum = Math.max(1, ...days.map(day => counts.get(day) ?? 0));
  const earlier = shiftDay(start, -7);
  const previous = start > today;
  const next = days[6] < last;
  return (
    <div className="activity-timeline" role="group" aria-label={language === "en" ? "Activity start date in Toronto" : t(language, "date")}>
      <div className="activity-dates">
        <div className="activity-range">
          <button type="button" id="oe-dates-all" aria-pressed={!chosen} onClick={() => onChange(null)}>
            <CalendarDays size={17} aria-hidden="true" />{allDates[language]}
          </button>
          <button type="button" aria-pressed={chosen?.type === "day" && chosen.start === today}
            onClick={() => onChange({ type: "day", start: today })}>
            {language === "en" ? "Today" : relative.format(0, "day")}
          </button>
          <div className="activity-week">
            <button type="button" aria-label={language === "en" ? "Previous week" : relative.format(-1, "week")}
              aria-disabled={!previous} onClick={() => previous && onChange({ type: "week", start: earlier < today ? today : earlier })}>
              <ChevronLeft size={19} aria-hidden="true" />
            </button>
            <button type="button" aria-pressed={chosen?.type === "week"} aria-live="polite" title={fullRange} aria-label={range + ", " + fullRange}
              onClick={() => onChange({ type: "week", start })}>{range}</button>
            <button type="button" aria-label={language === "en" ? "Next week" : relative.format(1, "week")}
              aria-disabled={!next} onClick={() => next && onChange({ type: "week", start: shiftDay(start, 7) })}>
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="activity-days">
          {days.map(day => {
            const date = displayDate(day);
            const count = counts.get(day) ?? 0;
            const label = `${full.format(date)} · ${count} ${t(language, "results")}`;
            return (
              <button type="button" key={day} aria-label={label} title={label}
                aria-current={day === today ? "date" : undefined} aria-pressed={chosen?.type === "day" && chosen.start === day}
                onClick={() => onChange({ type: "day", start: day })}>
                <span className="activity-weekday">{weekday.format(date)}</span>
                <span className="activity-initial">{narrow.format(date)}</span>
                <time dateTime={day}>{number.format(date)}</time>
                <span className="activity-meter" aria-hidden="true"><span style={{ width: count ? `${Math.max(12, count * 100 / maximum)}%` : "0" }} /></span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
