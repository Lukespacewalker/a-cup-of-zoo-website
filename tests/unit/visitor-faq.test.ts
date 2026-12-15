import { expect, test } from "bun:test";
import { fixtureVenue } from "../../src/lib/content/fixture-data";
import { activitiesSeed } from "../../src/lib/content/storefront-activities";
import { storefrontShapeProblem } from "../../src/lib/content/storefront-shape";
import { faqSeed, visitorFaqs } from "../../src/lib/content/visitor-faq";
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

test("published FAQ edits reach both languages and previews independently of legacy venue fields", () => {
  const venue = structuredClone(fixtureVenue);
  venue.content.faqs.find(({ id }) => id === "parking")!.answer = "ข้อมูลเก่า";
  venue.content.faqs.push({
    id: "parking-en",
    question: "Old venue question",
    answer: "Old venue answer",
  });
  const published = structuredClone(faqSeed);
  const parking = published.groups[0].items[0];
  published.groups[0].title = { th: "ที่จอดรถ", en: "Parking" };
  parking.question = { th: "จอดที่ไหน", en: "Where can I park?" };
  parking.answer = { th: "ข้างคาเฟ่", en: "Next to the café." };
  published.groups[2].items[0].answer = {
    th: "คาเฟ่ {cafeOrder}",
    en: "Café policy. {cafeOrder}",
  };
  const activities = structuredClone(activitiesSeed);
  activities.copy.cafeOrder = {
    th: "รายละเอียดจากร้าน",
    en: "Policy from the café.",
  };
  activities.admissionRules.adultMinimum = 2;
  activities.admissionRules.childHeightCm = 105;
  activities.admissionRules.socksPrice = 55;
  venue.content.regularHours[0].opens = "11:15";
  for (const locale of ["th", "en"] as const) {
    const read = (view: "visit" | "home" | "activities") =>
      visitorFaqs(venue, activities, locale, view, published);
    const groups = read("visit");
    const all = groups.flatMap(({ items }) => items);
    expect(groups[0].title).toBe(published.groups[0].title[locale]);
    expect(all).toHaveLength(12);
    expect(all[0]).toEqual({
      id: "parking",
      question: parking.question[locale],
      answer: parking.answer[locale],
    });
    const home = read("home")[0].items;
    const preview = read("activities")[0].items;
    expect(home).toHaveLength(6);
    expect(preview).toHaveLength(4);
    expect(home[0]).toEqual(all[0]);
    expect(preview[0]).toEqual(all[6]);
    expect(preview[0].answer).toBe(
      locale === "th"
        ? "คาเฟ่ รายละเอียดจากร้าน"
        : "Café policy. Policy from the café.",
    );
    expect(all[7].answer).toMatch(/105.*2.*55/);
    if (locale === "en")
      expect(all[7].answer).toContain("2 accompanying adults");
    expect(all[9].answer).toContain("11:15");
    for (const { answer } of all) expect(answer).not.toMatch(/[{}]/);
  }
});

test("FAQ validation preserves the twelve IDs and exact placeholders per language", () => {
  const content = structuredClone(faqSeed);
  const problem = () => storefrontShapeProblem(faqSeed, content);
  const hours = content.groups[3].items[0];
  hours.answer.en = "Holidays. {holidayNote} Hours. {weeklyHours}";
  expect(problem()).toBeNull();
  for (const invalid of [
    " ",
    "{weeklyHours}",
    "{weeklyHours} {holidayNote} {weeklyHours}",
    "{{weeklyHours}} {holidayNote}",
    "{weeklyHours} {holidayNote} {other_1}",
    "{weeklyHours} {holidayNote} {cafeOrder}",
    "x".repeat(4001) + "{weeklyHours} {holidayNote}",
  ]) {
    hours.answer.en = invalid;
    expect(problem()).toBe("groups.3.items.0.answer.en");
  }
  hours.answer.en = faqSeed.groups[3].items[0].answer.en;
  content.groups[0].items[0].id = "unknown";
  expect(problem()).toBe("groups.0.items.0.id");
  content.groups[0].items.pop();
  expect(problem()).toBe("groups.0.items");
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
