import type { PublicVenueDto } from "@lukespace-cms/client";
import { weeklyOpeningHours } from "../business/format-hours";
import { translator, type Locale } from "../i18n/locale";
import { localizedVenue, previousAdmissionText } from "../i18n/venue";
import { fixtureVenue } from "./fixture-data";
import type { StorefrontActivities } from "./storefront-activities";

type Faq = PublicVenueDto["content"]["faqs"][number];
export type FaqGroup = { title: string; items: Faq[] };
export type FaqView = "visit" | "home" | "activities";

// The venue seed predates the owner's visitor brief. Replace only its unchanged
// entries. Subsequent edits to the published questions/answers take precedence.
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
  const groups: FaqGroup[] = [
    {
      title: t("การเดินทาง", "Getting here"),
      items: [
        {
          id: "parking",
          question: t(
            "มีที่จอดรถไหม จอดได้กี่คัน",
            "Is there parking? How many cars can it hold?",
          ),
          answer: t(
            "มีที่จอดรถ 3 โซน รวมกันจอดได้มากกว่า 50 คัน",
            "Our 3 parking areas have room for more than 50 cars in total.",
          ),
        },
        {
          id: "parking-fee",
          question: t("จอดรถฟรีไหม", "Is parking free?"),
          answer: t("จอดฟรีทุกโซนค่ะ", "Yes, parking is free in all 3 areas."),
        },
        {
          id: "bus",
          question: t(
            "รถบัสหรือรถตู้เข้ามาจอดได้ไหม",
            "Can buses and vans park at the café?",
          ),
          answer: t(
            "ได้ค่ะ ทั้งรถบัสและรถตู้จอดที่ร้านได้",
            "Yes, both buses and vans can park here.",
          ),
        },
      ],
    },
    {
      title: t("สัตว์เลี้ยง", "Bringing your pet"),
      items: [
        {
          id: "pets",
          question: t(
            "พาสัตว์เลี้ยงอะไรมาได้บ้าง จำกัดขนาดไหม",
            "Which pets can I bring? Are there size limits?",
          ),
          answer: t(
            "พาน้องมาได้ทุกประเภท ไม่จำกัดสายพันธุ์ ขนาด หรือน้ำหนัก ในบริเวณที่มีพื้นที่จำกัด ขอให้ใช้สายจูงหรือรถเข็นสำหรับสัตว์เลี้ยง เพื่อไม่ให้รบกวนแขกท่านอื่นนะคะ",
            "All pets are welcome, with no breed, size or weight restrictions. In tight spaces, please use a leash or pet stroller so other guests have room too.",
          ),
        },
        {
          id: "pet-areas",
          question: t("พาน้องเข้าโซนไหนได้บ้าง", "Where can my pet go?"),
          answer: t(
            "น้องเข้าได้ทั้งโซนคาเฟ่ในร่มและสวนกลางแจ้งค่ะ",
            "Your pet can join you in the indoor café and the outdoor garden.",
          ),
        },
        {
          id: "pet-fee",
          question: t(
            "มีค่าเข้าสำหรับสัตว์เลี้ยงไหม",
            "Is there a fee for pets?",
          ),
          answer: t(
            "พาน้องมาได้ฟรี ไม่มีค่าใช้จ่ายเพิ่มค่ะ",
            "There’s no extra charge for bringing your pet.",
          ),
        },
      ],
    },
    {
      title: t("ค่าเข้าชมและการจอง", "Admission & reservations"),
      items: [
        {
          id: "admission",
          question: t(
            "เข้าคาเฟ่อย่างเดียวเสียค่าเข้าไหม",
            "Is there an entrance fee for the café?",
          ),
          answer:
            t(
              "โซนคาเฟ่ไม่มีค่าเข้า ",
              "There’s no entrance fee for the café. ",
            ) + activities.copy.cafeOrder[locale],
        },
        {
          id: "children",
          question: t(
            "เด็กสูงเท่าไรเข้าฟรี",
            "What’s the height limit for free child admission?",
          ),
          answer: t(
            `เด็กสูงต่ำกว่า ${childHeightCm} ซม. เข้าฟรีทุกโซน โดยมีผู้ปกครองเข้าร่วมกิจกรรมด้วยอย่างน้อย ${adultMinimum} คน หากเข้าโซน Indoor ต้องซื้อถุงเท้าใหม่ ${socksPrice} บาท`,
            `Children under ${childHeightCm} cm tall enter all zones free with at least ${adultMinimum} accompanying ${adultMinimum === 1 ? "adult" : "adults"}. New socks are required for the indoor animal zones and cost ${socksPrice} THB.`,
          ),
        },
        {
          id: "booking",
          question: t("ต้องจองล่วงหน้าไหม", "Do I need to book ahead?"),
          answer: t(
            "แวะมาได้เลย ไม่ต้องจองค่ะ ถ้ามากันมากกว่า 10 ท่าน แนะนำให้ทักมาจองล่วงหน้า จะได้มีโต๊ะเพียงพอสำหรับทุกคน",
            "Walk-ins are welcome. For groups of more than 10, we recommend messaging us ahead to reserve enough tables for everyone.",
          ),
        },
      ],
    },
    {
      title: t("การใช้บริการ", "At the café"),
      items: [
        {
          id: "hours",
          question: t(
            "ร้านเปิดวันไหนบ้าง วันหยุดนักขัตฤกษ์เปิดไหม",
            "When are you open, including public holidays?",
          ),
          answer: [weekly, holiday].filter(Boolean).join(" "),
        },
        {
          id: "payment",
          question: t("ชำระเงินได้ทางไหนบ้าง", "How can I pay?"),
          answer: t(
            "รับเงินสดและเงินโอนค่ะ",
            "We accept cash and bank transfers.",
          ),
        },
        {
          id: "accessibility",
          question: t(
            "ผู้สูงอายุและผู้ใช้วีลแชร์มาเที่ยวได้ไหม",
            "Is the café suitable for older visitors and wheelchair users?",
          ),
          answer: t(
            "ที่ร้านเหมาะกับผู้สูงอายุค่ะ แต่บริเวณสวนเป็นสวนหิน วีลแชร์จึงอาจเข้าถึงได้ไม่ครบทุกจุด",
            "Older visitors are welcome. The garden has rocky surfaces, so some areas may be difficult to reach by wheelchair.",
          ),
        },
      ],
    },
  ];

  const published = new Map(venue?.content.faqs.map((item) => [item.id, item]));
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
