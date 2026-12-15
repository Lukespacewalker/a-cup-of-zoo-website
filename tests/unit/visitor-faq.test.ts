import { expect, test } from "bun:test";
import { fixtureVenue } from "../../src/lib/content/fixture-data";
import { activitiesSeed } from "../../src/lib/content/storefront-activities";
import { visitorFaqs } from "../../src/lib/content/visitor-faq";
import { previousAdmissionText } from "../../src/lib/i18n/venue";
import { legacyDestination } from "../../src/lib/seo/legacy-redirects";

test("the previous published FAQ gives way to current admission rules and parking details", () => {
  const venue = structuredClone(fixtureVenue);
  const activities = structuredClone(activitiesSeed);
  venue.content.faqs.find((item) => item.id === "admission")!.answer =
    previousAdmissionText;
  activities.admissionRules.childHeightCm = 110;
  activities.admissionRules.socksPrice = 60;
  activities.copy.cafeOrder.th = "เงื่อนไขจากร้าน";
  venue.content.regularHours[0].opens = "11:30";
  for (const locale of ["th", "en"] as const) {
    const items = visitorFaqs(venue, activities, locale, "visit").flatMap(
      (group) => group.items,
    );
    const answer = (id: string) => items.find((item) => item.id === id)!.answer;
    expect(answer("children")).toMatch(/110.*60/);
    expect(answer("hours")).toContain("11:30");
    expect(answer("parking")).toMatch(/3.*50/);
    expect(answer("admission")).not.toMatch(/249|349/);
    if (locale === "th")
      expect(answer("admission")).toContain("เงื่อนไขจากร้าน");
    else expect(JSON.stringify(items)).not.toMatch(/[\u0E00-\u0E7F]/);
  }
});

test("published FAQ edits take precedence and never silently reuse an obsolete translation", () => {
  const venue = structuredClone(fixtureVenue);
  const parking = venue.content.faqs.find((item) => item.id === "parking")!;
  parking.answer = "คำตอบจากร้าน";
  const first = (locale: "th" | "en") =>
    visitorFaqs(venue, activitiesSeed, locale, "home")[0].items[0];
  expect(first("th").answer).toBe(parking.answer);
  expect(first("en").answer).toContain("not yet available");
  venue.content.faqs.push({
    id: "parking-en",
    question: "Parking?",
    answer: "Updated by the café.",
  });
  expect(first("en")).toEqual({
    id: "parking",
    question: "Parking?",
    answer: "Updated by the café.",
  });
  expect(first("th").answer).toBe(parking.answer);
});

test("legacy paths match only entire former pages, including links without final slashes", () => {
  const target = (path: string) =>
    legacyDestination(new URL(path, "https://acupofzoo.com"));
  expect(target("/services")).toBe("/activities/");
  expect(target("/en/faq?x=1&x=2")).toBe("/en/visit/?x=1&x=2#faq");
  for (const path of [
    "/services/unknown/",
    "/en/news/",
    "/services-extra/",
    "/activities/",
    "/news/blog/",
  ]) {
    expect(target(path)).toBeNull();
  }
});
