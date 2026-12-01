import { expect, test } from "bun:test";
import evidence from "../../reference-data/business-evidence.json";
import { assessEvidence } from "../../src/lib/business/evidence";
import { upcomingHolidayOpenings } from "../../src/lib/business/format-hours";
import { fixtureVenue } from "../../src/lib/content/fixture-data";

test("home holiday openings include today in Bangkok through two calendar months, clamped at month end", () => {
  const opening = fixtureVenue.content.hoursExceptions[0];
  const dates = [
    "2027-12-30",
    "2027-12-31",
    "2028-01-01",
    "2028-02-29",
    "2028-03-01",
  ];
  const entries = dates.map((date) => ({
    ...opening,
    date,
    closed: date === "2028-01-01",
  }));
  expect(
    upcomingHolidayOpenings(entries, new Date("2027-12-30T17:00:00Z")).map(
      (e) => e.date,
    ),
  ).toEqual(["2027-12-31", "2028-02-29"]);
  expect(
    upcomingHolidayOpenings(entries, new Date("2027-12-30T16:59:59Z")).map(
      (e) => e.date,
    ),
  ).toEqual(["2027-12-30", "2027-12-31", "2028-02-29"]);
  expect(
    upcomingHolidayOpenings(entries, new Date("2028-03-02T00:00:00Z")),
  ).toEqual([]);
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
