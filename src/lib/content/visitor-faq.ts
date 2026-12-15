import type { PublicVenueDto } from "@lukespace-cms/client";
import { weeklyOpeningHours } from "../business/format-hours";
import { translator, type Locale } from "../i18n/locale";
import { localizedVenue, previousAdmissionText } from "../i18n/venue";
import { fixtureVenue } from "./fixture-data";
import type { StorefrontActivities } from "./storefront-activities";
import { storefrontText } from "./storefront-copy";
import faqSeed from "./storefront-faq.json";

export { faqSeed };
export type StorefrontFaq = typeof faqSeed;

type Faq = PublicVenueDto["content"]["faqs"][number];
export type FaqGroup = { title: string; items: Faq[] };
export type FaqView = "visit" | "home" | "activities";

// When the section is unavailable, ignore the five unchanged historical venue
// records, while respecting explicit edits made through the legacy venue API.
const original = new Map(
  fixtureVenue.content.faqs.map((item) => [item.id, item]),
);
function isOriginal(item: Faq) {
  const old = original.get(item.id);
  return (
    old?.question === item.question &&
    (old.answer === item.answer ||
      (item.id === "admission" && item.answer === previousAdmissionText))
  );
}

export function visitorFaqs(
  venue: PublicVenueDto | null,
  activities: StorefrontActivities,
  locale: Locale,
  view: FaqView,
  faq: StorefrontFaq = faqSeed,
): FaqGroup[] {
  const t = translator(locale);
  const localized = localizedVenue(venue, locale)?.content;
  const weekly = weeklyOpeningHours(localized?.regularHours ?? [], locale)
    .map(({ label, time }) =>
      time ? `${label} ${time}${t(" น.", ".")}` : label,
    )
    .join(" · ");
  const holiday =
    localized?.holidayNote ||
    t(
      "เช็กวันหยุดนักขัตฤกษ์กับทางร้านก่อนเดินทาง",
      "Check public holiday hours with the café before travelling.",
    );
  const { childHeightCm, adultMinimum, socksPrice } = activities.admissionRules;
  const values = {
    weeklyHours: weekly,
    holidayNote: holiday,
    cafeOrder: activities.copy.cafeOrder[locale],
    childHeightCm,
    adultMinimum,
    adultNoun: adultMinimum === 1 ? "adult" : "adults",
    socksPrice,
  };
  const groups: FaqGroup[] = faq.groups.map(({ title, items }) => ({
    title: title[locale].trim(),
    items: items.map(({ id, question, answer }) => ({
      id,
      question: question[locale].trim(),
      answer: storefrontText(answer[locale], values).trim(),
    })),
  }));

  // The loader returns the seed by reference only in fixture mode or on failure.
  // A published bilingual section always wins over the older venue records.
  if (faq === faqSeed) {
    const published = new Map(
      venue?.content.faqs.map((item) => [item.id, item]),
    );
    const translated = new Map(localized?.faqs.map((item) => [item.id, item]));
    for (const group of groups) {
      group.items = group.items.map((item) => {
        // The existing venue contract stores one language per record.
        const english = locale === "en" && published.get(item.id + "-en");
        if (english) return { ...english, id: item.id };
        const custom = published.get(item.id);
        return custom && !isOriginal(custom) ? translated.get(item.id)! : item;
      });
    }
  }
  if (view === "visit") return groups;
  const ids =
    view === "home"
      ? ["parking", "pets", "pet-areas", "admission", "children", "booking"]
      : ["admission", "children", "booking", "payment"];
  const items = groups
    .flatMap((group) => group.items)
    .filter(({ id }) => ids.includes(id));
  return [{ title: "", items }];
}
