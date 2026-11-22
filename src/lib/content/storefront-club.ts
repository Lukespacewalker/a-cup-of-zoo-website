import type { Locale } from "../i18n/locale";
import {
  memberCouponLabels,
  memberTiers,
  type MemberTier,
} from "./member-tiers";
import { clubCopy, pair } from "./storefront-copy";

export const partners = [
  { name: "NSM", image: 30 },
  { name: "SBS Rangsit", image: 32 },
  { name: "BG Pathum United", image: 33 },
  { name: "PKAH", image: 34 },
  { name: "24 Sleep Resort", image: 29 },
  { name: "Petopia", image: 31 },
];
export const memberRewards = [
  { points: 20, th: "ป้ายเอมะเขียนขอพร", en: "Ema wishing plaque" },
  { points: 20, th: "อาหารสัตว์ 1 อย่าง", en: "One animal food item" },
  {
    points: 40,
    th: "จุ่มสัตว์ 1 จุ่ม สุ่มตุ๊กตาสัตว์กลับบ้าน",
    en: "One lucky dip for an animal toy to take home",
  },
  { points: 40, th: "ตะกร้าอาหารสัตว์", en: "Animal food basket" },
  { points: 50, th: "เครื่องดื่ม 1 แก้ว", en: "One drink" },
  { points: 100, th: "One Zone Pass", en: "One Zone Pass" },
  { points: 120, th: "All Zone Pass", en: "All Zone Pass" },
];

export const clubSeed = {
  tiers: memberTiers.map(({ couponIds, name, ...tier }) => ({
    ...tier,
    name: pair(name, name),
    coupons: {
      "animal-food": couponIds.includes("animal-food"),
      "food-basket": couponIds.includes("food-basket"),
      "drink-bogo": couponIds.includes("drink-bogo"),
      "new-year-souvenir": couponIds.includes("new-year-souvenir"),
    },
  })),
  points: {
    welcomePoints: 5,
    bahtPerPoint: 25,
    spendWindowYears: 1,
    birthdayMinimumSpend: 500,
  },
  rewards: memberRewards,
  partners,
  copy: clubCopy,
};

type StorefrontClub = typeof clubSeed;
type CouponId = keyof typeof memberCouponLabels;
const couponIds = Object.keys(memberCouponLabels) as CouponId[];

export function clubTiers(club: StorefrontClub, locale: Locale): MemberTier[] {
  return club.tiers.map(({ coupons, name, ...tier }) => ({
    ...tier,
    name: name[locale],
    couponIds: couponIds.filter((key) => coupons[key]),
  }));
}

export function clubYear(club: StorefrontClub, locale: Locale, title = false) {
  const years = club.points.spendWindowYears;
  if (locale === "th") return years + " ปี";
  if (years === 1) return title ? "One year" : "one year";
  return years + " years";
}
