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

export function hoursAreStructured(status: VerificationStatus) {
  return status === "source_verified" || status === "owner_confirmed";
}
