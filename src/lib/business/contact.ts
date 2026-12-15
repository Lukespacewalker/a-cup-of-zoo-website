import type { VenueContentInput } from "@lukespace-cms/client";
import type { Locale } from "../i18n/locale";
export const cafePhoneE164 = "+66659956963";
export const farmPhoneE164 = "+66894246908";

// The owner's contact brief assigns this line to venue, marketing and events.
export const eventTeamPhone = { display: "085 066 4451", e164: "+66850664451" };

// The CMS supplies the numbers. Match the roles from the owner’s contact brief
// by number so reordering the CMS fields cannot mislabel a line.
const venuePhoneLabels: Partial<Record<string, Record<Locale, string>>> = {
  [cafePhoneE164]: { th: "คาเฟ่", en: "Café" },
  [farmPhoneE164]: { th: "ฟาร์มสัตว์", en: "Animal farm" },
  [eventTeamPhone.e164]: {
    th: "สถานที่ การตลาด และกิจกรรมสัมพันธ์",
    en: "Venue, marketing & events",
  },
};

export function venuePhoneLabel(e164: string, locale: Locale) {
  return venuePhoneLabels[e164]?.[locale];
}

export function venuePhones(
  content?: Pick<
    VenueContentInput,
    "phoneE164" | "additionalPhoneE164s"
  > | null,
) {
  if (!content) return [];
  const numbers = [
    content.phoneE164,
    // Older venues did not have the extra contact list.
    ...(content.additionalPhoneE164s ?? ["+66922791890"]),
  ];
  return [
    ...new Set(
      numbers.filter(
        (number): number is string =>
          !!number && /^\+[1-9]\d{7,14}$/.test(number),
      ),
    ),
  ].map((e164) => ({
    e164,
    display: e164.replace(/^\+66(\d{2})(\d{3})(\d{4})$/, "0$1 $2 $3"),
  }));
}
