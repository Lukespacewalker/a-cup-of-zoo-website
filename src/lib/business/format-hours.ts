import type {
  HoursEntry,
  HoursException,
  VerificationStatus,
} from "@lukespace-cms/client";
import type { Locale } from "../i18n/locale";

const dayNames = [
  "",
  "จันทร์",
  "อังคาร",
  "พุธ",
  "พฤหัสบดี",
  "ศุกร์",
  "เสาร์",
  "อาทิตย์",
];

export function dayName(
  isoWeekday: HoursEntry["isoWeekday"],
  locale: Locale = "th",
) {
  const names =
    locale === "en"
      ? [
          "",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ]
      : dayNames;
  return names[isoWeekday] ?? "";
}

export function formatDay(
  entry: Pick<HoursEntry, "closed" | "opens" | "closes">,
  locale: Locale = "th",
) {
  return entry.closed || !entry.opens || !entry.closes
    ? locale === "en"
      ? "Closed"
      : "ปิด"
    : `${entry.opens}–${entry.closes}`;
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
  const end = new Date(Date.UTC(year, month + 2, 0));
  end.setUTCDate(Math.min(day, end.getUTCDate()));
  const through = end.toISOString().slice(0, 10);
  return entries.filter(
    (entry) => !entry.closed && entry.date >= today && entry.date <= through,
  );
}

export function regularHoursRanges(entries: HoursEntry[], locale: Locale) {
  const shortDays =
    locale === "th"
      ? ["", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส.", "อา."]
      : ["", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const ranges: {
    first: HoursEntry["isoWeekday"];
    last: HoursEntry["isoWeekday"];
    hours: string;
  }[] = [];
  for (const entry of [...entries].sort(
    (a, b) => a.isoWeekday - b.isoWeekday,
  )) {
    const hours = formatDay(entry, locale);
    const previous = ranges.at(-1);
    if (previous?.hours === hours && previous.last + 1 === entry.isoWeekday) {
      previous.last = entry.isoWeekday;
    } else {
      ranges.push({ first: entry.isoWeekday, last: entry.isoWeekday, hours });
    }
  }
  return ranges.map(({ first, last, hours }) => ({
    days:
      first === last
        ? shortDays[first]
        : `${shortDays[first]}–${shortDays[last]}`,
    hours,
  }));
}

export function hoursAreStructured(status: VerificationStatus) {
  return status === "source_verified" || status === "owner_confirmed";
}
