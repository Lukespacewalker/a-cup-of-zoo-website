import { expect, test } from "bun:test";
import evidence from "../../reference-data/business-evidence.json";
import { assessEvidence } from "../../src/lib/business/evidence";
import {
  groupHolidayHours,
  upcomingHolidayOpenings,
  weeklyOpeningHours,
} from "../../src/lib/business/format-hours";
import { fixtureVenue } from "../../src/lib/content/fixture-data";

test("home holiday openings include today in Bangkok through three calendar months, clamped at month end", () => {
  const opening = fixtureVenue.content.hoursExceptions[0];
  const dates = [
    "2027-11-29",
    "2027-11-30",
    "2027-12-01",
    "2028-02-29",
    "2028-03-01",
  ];
  const entries = dates.map((date) => ({
    ...opening,
    date,
    closed: date === "2027-12-01",
  }));
  expect(
    upcomingHolidayOpenings(entries, new Date("2027-11-29T17:00:00Z")).map(
      (e) => e.date,
    ),
  ).toEqual(["2027-11-30", "2028-02-29"]);
  expect(
    upcomingHolidayOpenings(entries, new Date("2027-11-29T16:59:59Z")).map(
      (e) => e.date,
    ),
  ).toEqual(["2027-11-29", "2027-11-30", "2028-02-29"]);
  expect(
    upcomingHolidayOpenings(entries, new Date("2028-03-02T00:00:00Z")),
  ).toEqual([]);
});

test("holiday hours group dates by the full opening range and keep closures separate", () => {
  const opening = fixtureVenue.content.hoursExceptions[0];
  const dates = [
    { ...opening, date: "2027-01-02" },
    { ...opening, date: "2026-12-30", closes: "16:00" },
    { ...opening, date: "2026-12-29" },
    { ...opening, date: "2026-12-31", closed: true, opens: null, closes: null },
    { ...opening, date: "2027-01-01" },
  ];

  expect(groupHolidayHours(dates)).toEqual([
    { time: "10:00–19:00", years: [[dates[2]], [dates[4], dates[0]]] },
    { time: "10:00–16:00", years: [[dates[1]]] },
    { time: null, years: [[dates[3]]] },
  ]);
  expect(dates.map(({ date }) => date)).toEqual([
    "2027-01-02",
    "2026-12-30",
    "2026-12-29",
    "2026-12-31",
    "2027-01-01",
  ]);
});

const regularHours = fixtureVenue.content.regularHours;

test("weekly hours summarize identical ranges and name the exceptions in both languages", () => {
  expect(weeklyOpeningHours(regularHours, "th")).toEqual([
    { time: "10:00–19:00", label: "เปิดทุกวัน ยกเว้นวันอังคาร" },
  ]);
  expect(weeklyOpeningHours(regularHours, "en")).toEqual([
    { time: "10:00–19:00", label: "Open every day except Tuesday" },
  ]);
  const everyDay = regularHours.map((entry) => ({
    ...entry,
    closed: false,
    opens: "10:00",
    closes: "19:00",
  }));
  expect(weeklyOpeningHours(everyDay, "th")).toEqual([
    { time: "10:00–19:00", label: "เปิดทุกวัน" },
  ]);
});

test("weekly hours list the opening days for a sparse or mixed schedule", () => {
  const sparse = regularHours.map((entry) =>
    entry.isoWeekday === 1 || entry.isoWeekday === 4
      ? entry
      : { ...entry, closed: true, opens: null, closes: null },
  );
  expect(weeklyOpeningHours(sparse, "th")).toEqual([
    { time: "10:00–19:00", label: "เปิดวันจันทร์ วันพฤหัสบดี" },
  ]);

  const mixed = regularHours.map((entry) =>
    entry.isoWeekday === 3
      ? { ...entry, opens: "11:00", closes: "16:00" }
      : entry,
  );
  expect(weeklyOpeningHours(mixed, "en")).toEqual([
    {
      time: "10:00–19:00",
      label: "Open on Monday, Thursday, Friday, Saturday and Sunday",
    },
    { time: "11:00–16:00", label: "Open on Wednesday" },
  ]);

  expect(weeklyOpeningHours([regularHours[0]], "th")).toEqual([
    { time: "10:00–19:00", label: "เปิดวันจันทร์" },
  ]);
  expect(weeklyOpeningHours([], "th")).toEqual([]);
  const closed = regularHours.map((entry) => ({
    ...entry,
    closed: true,
    opens: null,
    closes: null,
  }));
  expect(weeklyOpeningHours(closed, "th")).toEqual([
    { time: null, label: "ปิดทุกวัน" },
  ]);
});

test("tiered admission is not converted into a universal free admission price", () => {
  expect(evidence.initialValues.admissionPrice).toBeNull();
});

test("the user selected both phones without inferring coordinates from Maps access", () => {
  const maps = evidence.sources.find((source) => source.id === "google-maps");
  expect(maps?.verifiedAt).toBeNull();
  expect(evidence.initialValues.coordinates).toBeNull();
  expect(evidence.initialValues.phoneConflict).toBe(false);
  expect(evidence.initialValues.phoneNumbers).toEqual([
    "+66989838037",
    "+66922791890",
  ]);
  expect(evidence.initialValues.hoursVerification).toBe("source_verified");
});

test("checked dates alone do not mark claims verified", () => {
  const unverified = structuredClone(evidence);
  unverified.initialValues.hoursVerification = "user_provided";
  unverified.claims.find(
    (claim) => claim.field === "regularHours",
  )!.verificationStatus = "user_provided";
  const report = assessEvidence(unverified);
  expect(report.invalid).toEqual([]);
  expect(report.ready).toContain("addressLine");
  expect(report.needsConfirmation).toContain("regularHours");
});
