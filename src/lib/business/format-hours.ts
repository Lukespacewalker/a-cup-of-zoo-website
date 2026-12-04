import type {
  HoursEntry,
  HoursException,
  VerificationStatus,
} from "@lukespace-cms/client";
import { translator, type Locale } from "../i18n/locale";

const dayNames = {
  th: [
    "",
    "วันจันทร์",
    "วันอังคาร",
    "วันพุธ",
    "วันพฤหัสบดี",
    "วันศุกร์",
    "วันเสาร์",
    "วันอาทิตย์",
  ],
  en: [
    "",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
};

type Weekday = HoursEntry["isoWeekday"];
type DayHours = Pick<HoursEntry, "closed" | "opens" | "closes">;

const englishDayList = new Intl.ListFormat("en-GB", { type: "conjunction" });

function formatDays(days: Weekday[], locale: Locale) {
  const names = days.map((day) => dayNames[locale][day]);
  return locale === "en" ? englishDayList.format(names) : names.join(" ");
}

function openingTime(entry: DayHours) {
  return entry.closed || !entry.opens || !entry.closes
    ? null
    : `${entry.opens}–${entry.closes}`;
}

export function groupHolidayHours(entries: HoursException[]) {
  const ranges = new Map<string | null, Map<string, HoursException[]>>();
  for (const entry of [...entries].sort((a, b) =>
    a.date.localeCompare(b.date),
  )) {
    const time = openingTime(entry);
    const year = entry.date.slice(0, 4);
    const years = ranges.get(time) ?? new Map<string, HoursException[]>();
    const dates = years.get(year) ?? [];
    dates.push(entry);
    years.set(year, dates);
    ranges.set(time, years);
  }
  return Array.from(ranges, ([time, years]) => ({
    time,
    years: [...years.values()],
  }));
}

export function weeklyOpeningHours(entries: HoursEntry[], locale: Locale) {
  const t = translator(locale);
  const ranges = new Map<string, Weekday[]>();
  const closed: Weekday[] = [];

  for (const entry of [...entries].sort(
    (a, b) => a.isoWeekday - b.isoWeekday,
  )) {
    const time = openingTime(entry);
    if (time) {
      const days = ranges.get(time) ?? [];
      days.push(entry.isoWeekday);
      ranges.set(time, days);
    } else if (entry.closed) {
      closed.push(entry.isoWeekday);
    }
  }

  if (closed.length === 7) {
    return [{ time: null, label: t("ปิดทุกวัน", "Closed every day") }];
  }

  return Array.from(ranges, ([time, days]) => {
    const dayList = formatDays(days, locale);
    let label = t(`เปิด${dayList}`, `Open on ${dayList}`);
    if (days.length === 7) {
      label = t("เปิดทุกวัน", "Open every day");
    } else if (
      ranges.size === 1 &&
      days.length + closed.length === 7 &&
      days.length > closed.length
    ) {
      const exceptions = formatDays(closed, locale);
      label = t(
        `เปิดทุกวัน ยกเว้น${exceptions}`,
        `Open every day except ${exceptions}`,
      );
    }
    return { time, label };
  });
}

const bangkokDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Bangkok",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function upcomingHolidayOpenings(
  entries: HoursException[],
  now = new Date(),
) {
  const today = bangkokDate.format(now);
  const [year, month, day] = today.split("-").map(Number);
  // Day zero of the following month is the last day of the target month.
  const end = new Date(Date.UTC(year, month + 3, 0));
  end.setUTCDate(Math.min(day, end.getUTCDate()));
  const through = end.toISOString().slice(0, 10);
  return entries.filter(
    (entry) => !entry.closed && entry.date >= today && entry.date <= through,
  );
}

export function hoursAreStructured(status: VerificationStatus) {
  return status === "source_verified" || status === "owner_confirmed";
}
