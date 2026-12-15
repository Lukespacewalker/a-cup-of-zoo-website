import type { PostDto, PublicVenueDto } from "@lukespace-cms/client";
import { admissionSummary } from "./activities-catalog";
import {
  cafePhoneE164,
  eventTeamPhone,
  farmPhoneE164,
} from "../business/contact";
import { animalRoster } from "./animal-roster";

export const mapsUrl =
  "https://www.google.com/maps/place/A+cup+of+zoo+caf%C3%A9/@14.0624359,100.7214907,18.8z/data=!4m6!3m5!1s0x311d832435d52fff:0xbc56f5d0ec0344ad!8m2!3d14.0625625!4d100.7213125!16s%2Fg%2F11smr215py";

const hours = [1, 2, 3, 4, 5, 6, 7].map((isoWeekday) =>
  isoWeekday === 2
    ? {
        isoWeekday: isoWeekday as 1 | 2 | 3 | 4 | 5 | 6 | 7,
        closed: true,
        opens: null,
        closes: null,
      }
    : {
        isoWeekday: isoWeekday as 1 | 2 | 3 | 4 | 5 | 6 | 7,
        closed: false,
        opens: "10:00",
        closes: "19:00",
      },
);

const media = (id: string, altTh: string, width = 1080, height = 1080) => ({
  id,
  url: "",
  altTh,
  width,
  height,
});

export const fixtureVenue: PublicVenueDto = {
  id: "venue",
  version: 1,
  publishedAt: "2026-09-24T00:00:00.000Z",
  media: [
    media("cat-portrait", "แมวของร้านกำลังอยู่ในภาพระยะใกล้"),
    media("cats-and-dog", "แมวและสุนัขอยู่ด้วยกัน"),
    media("ducks-pond", "เป็ดในบ่อน้ำของร้าน"),
    media("cafe-garden-seating", "มุมนั่งกลางแจ้งของร้าน มีโต๊ะและต้นไม้"),
    media("cafe-interior-gallery", "มุมนั่งภายในคาเฟ่"),
    media("drinks", "เครื่องดื่มของร้าน"),
    media("croissant", "ขนมอบของร้าน"),
    media(
      "entrance-promo-banner",
      "ภาพทางเข้าของร้านซึ่งมีข้อความอยู่ในภาพ",
      1640,
      856,
    ),
    media("pond-promo-graphic", "ภาพบ่อน้ำของร้านซึ่งมีกราฟิกอยู่ในภาพ"),
  ],
  content: {
    displayName: "A Cup of Zoo",
    locationLabel: "คลอง 6 ปทุมธานี",
    addressLine:
      "27/8 ม.3 ถ.เลียบคลองแอล 5-6 ซอย สุทธิพันธ์ 11 ต.คลองหก อ.คลองหลวง ปทุมธานี 12120",
    phoneE164: cafePhoneE164,
    additionalPhoneE164s: [farmPhoneE164, eventTeamPhone.e164],
    mapsUrl,
    facebookUrl: "https://www.facebook.com/Acupofzoocafe/",
    timezone: "Asia/Bangkok",
    regularHours: hours,
    hoursExceptions: [
      {
        date: "2027-01-01",
        closed: false,
        opens: "10:00",
        closes: "19:00",
        note: "วันขึ้นปีใหม่",
      },
    ],
    holidayNote:
      "หากวันอังคารตรงกับวันหยุดนักขัตฤกษ์ ร้านเปิดตามปกติ แนะนำให้เช็กประกาศบนเพจร้านก่อนเดินทาง",
    hoursVerification: "source_verified",
    admissionText: admissionSummary,
    animals: animalRoster,
    activities: [
      {
        id: "cafe-garden-seating",
        title: "มุมนั่งในสวน",
        description:
          "พักผ่อนท่ามกลางต้นไม้ แล้วเดินต่อไปชมสวนญี่ปุ่นและมุมต่าง ๆ ของร้าน",
        mediaAssetId: "cafe-garden-seating",
        featured: true,
        visible: true,
        sortOrder: 0,
      },
      {
        id: "cafe-interior-gallery",
        title: "มุมนั่งในร้าน",
        description: "บรรยากาศมุมนั่งภายในคาเฟ่",
        mediaAssetId: "cafe-interior-gallery",
        featured: false,
        visible: true,
        sortOrder: 1,
      },
      {
        id: "pond",
        title: "ริมน้ำ",
        description:
          "แวะชมเป็ดและปลาริมน้ำ มีอาหารปลาและเป็ดให้เลือกซื้อที่ร้าน",
        mediaAssetId: "ducks-pond",
        featured: false,
        visible: true,
        sortOrder: 2,
      },
    ],
    menuHighlights: [
      {
        id: "drinks",
        title: "เครื่องดื่ม",
        description:
          "เครื่องดื่มของร้านจากภาพที่ได้รับมา ยังไม่มีชื่อสูตรหรือราคาที่ยืนยัน",
        mediaAssetId: "drinks",
        featured: true,
        visible: true,
        sortOrder: 0,
      },
      {
        id: "croissant",
        title: "ขนมอบ",
        description:
          "ขนมอบของร้านจากภาพที่ได้รับมา ยังไม่มีชื่อเมนูหรือราคาที่ยืนยัน",
        mediaAssetId: "croissant",
        featured: false,
        visible: true,
        sortOrder: 1,
      },
    ],
    faqs: [
      {
        id: "hours",
        question: "วันอังคารเปิดไหม",
        answer:
          "ปกติร้านปิดวันอังคาร แต่หากตรงกับวันหยุดนักขัตฤกษ์จะเปิดตามปกติ แนะนำให้เช็กประกาศบนเพจร้านก่อนเดินทาง",
      },
      {
        id: "admission",
        question: "ค่าเข้าชมเท่าไร",
        answer: admissionSummary,
      },
      {
        id: "children",
        question: "เด็กมีค่าเข้าไหม",
        answer:
          "เด็กสูงต่ำกว่า 100 ซม. เข้าฟรี และต้องมีผู้ใหญ่เข้าร่วมกิจกรรมด้วยอย่างน้อย 1 คน เด็กที่เข้า Indoor ต้องซื้อถุงเท้าใหม่ 49 บาท",
      },
      {
        id: "phone",
        question: "โทรหาร้านได้ที่เบอร์ไหน",
        answer: "เลือกโทรจากปุ่มติดต่อด้านบนได้เลย",
      },
      {
        id: "parking",
        question: "มีที่จอดรถไหม",
        answer:
          "มีที่จอดรถตามข้อมูลที่ได้รับ แต่ยังไม่มีข้อมูลยืนยันเรื่องจำนวนที่จอดและค่าบริการ",
      },
    ],
  },
};

export const fixturePosts: PostDto[] = [];
