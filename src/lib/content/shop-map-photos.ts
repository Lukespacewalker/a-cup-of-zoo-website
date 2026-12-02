import type { ImageMetadata } from "astro";
import cafeRoom from "../../assets/menu/cafe-room.webp";
import cafeTable from "../../assets/menu/cafe-shared-table.webp";
import wishingCorner from "../../assets/watercolor/wishing-corner.png";
import turtles from "../../assets/party-members/turtle-family.webp";
import { translator, type Locale } from "../i18n/locale";
import { experienceImages } from "./experience-images";
import {
  animalZonePhotos,
  extraActivityPhotos,
  freeActivityPhotos,
} from "./activity-photos";
import { ownerPhoto } from "./owner-brief";

export type MapPhoto = { image: ImageMetadata; title: string };

export function shopMapPhotos(locale: Locale) {
  const t = translator(locale);
  const photo = (image: ImageMetadata, th: string, en: string): MapPhoto => ({
    image,
    title: t(th, en),
  });
  const byStop: Record<string, MapPhoto[]> = {
    cafe: [
      photo(
        cafeRoom,
        "โต๊ะไม้และเคาน์เตอร์ในร้าน",
        "Tables and counter inside the café",
      ),
      photo(
        experienceImages.table,
        "โต๊ะริมหน้าต่างมองสวน",
        "A window table overlooking the garden",
      ),
      photo(
        cafeTable,
        "อาหารกลางวันกับกาแฟบนโต๊ะ",
        "Lunch and coffee on the table",
      ),
    ],
    indoor: [
      photo(
        animalZonePhotos.indoor[0],
        "น้องหมาในโซน Indoor",
        "Dogs in the indoor zone",
      ),
      photo(
        animalZonePhotos.indoor[1],
        "เมียร์แคทกับแพรรีด็อก",
        "A meerkat and a prairie dog",
      ),
      photo(animalZonePhotos.indoor[2], "น้องอีเห็น", "A civet"),
      photo(
        experienceImages.cats,
        "น้องแมวกับผู้มาเยือน",
        "A cat with a visitor",
      ),
    ],
    garden: [
      photo(
        experienceImages.garden,
        "ทางเดินไม้ไปศาลากลางบ่อบัว",
        "The walkway to the pavilion on the lotus pond",
      ),
      photo(
        freeActivityPhotos.garden,
        "ศาลาในสวนญี่ปุ่น",
        "The Japanese garden pavilion",
      ),
    ],
    "alligator-gar": [
      photo(
        extraActivityPhotos["alligator-gar"],
        "ให้อาหารปลาที่บ่ออัลลิเกเตอร์",
        "Feeding fish at the alligator gar pond",
      ),
    ],
    oracle: [
      photo(
        wishingCorner,
        "น้องจิ้งจอกเก้าหางกับป้ายไม้ขอพร",
        "The Nine-Tailed Fox and wooden wish plaques",
      ),
      photo(
        extraActivityPhotos.ema,
        "แขวนป้ายเอมะที่มุมขอพร",
        "Hanging an ema plaque at the wishing corner",
      ),
    ],
    lotus: [
      photo(
        experienceImages.garden,
        "ทางเดินและศาลากลางบ่อบัว",
        "The walkway and pavilion in the lotus pond",
      ),
    ],
    turtle: [photo(turtles, "ครอบครัวเต่าของร้าน", "The café’s Turtle Family")],
    koi: [
      photo(
        experienceImages.pond,
        "ปลาคาร์ฟกับเป็ดริมระเบียงไม้",
        "Koi and a duck by the deck",
      ),
      photo(
        extraActivityPhotos.koi,
        "ให้อาหารปลาคาร์ฟจากริมบ่อ",
        "Feeding koi from the pond edge",
      ),
    ],
    fox: [
      photo(
        animalZonePhotos.outdoor[0],
        "จิ้งจอกในบ้านจิ้งจอก",
        "Foxes in the fox house",
      ),
      photo(ownerPhoto(9), "โดรายากิ", "Dorayaki"),
      photo(ownerPhoto(7), "นามะ", "Nama"),
      photo(ownerPhoto(8), "ไดฟุกุ", "Daifuku"),
    ],
    rabbit: [
      photo(
        animalZonePhotos.outdoor[2],
        "กระต่ายหน้าบ้านไม้",
        "Rabbits outside their wooden house",
      ),
      photo(
        experienceImages.rabbit,
        "กระต่ายข้างรั้วไม้",
        "A rabbit beside a wooden fence",
      ),
    ],
    goat: [
      photo(
        experienceImages.goat,
        "ยื่นหญ้าให้แพะผ่านรั้ว",
        "Offering grass to a goat through the fence",
      ),
      photo(
        animalZonePhotos.outdoor[1],
        "เยี่ยมบ้านแพะแคระ",
        "Visiting the pygmy goat house",
      ),
      photo(
        extraActivityPhotos["goat-milk"],
        "ป้อนนมลูกแพะ",
        "Bottle-feeding a goat",
      ),
    ],
    boats: [
      photo(
        freeActivityPhotos.boat,
        "พายเรือชมวิว",
        "Paddling a boat on the water",
      ),
    ],
    parking: [
      photo(
        {
          src: "/videos/homepage-hero-poster.webp",
          width: 960,
          height: 540,
          format: "webp",
        },
        "ป้ายร้านและทางเดินข้างหน้าคาเฟ่",
        "The café sign and path beside the entrance",
      ),
    ],
  };
  return {
    byStop,
    overview: [
      byStop.garden[0],
      byStop.cafe[0],
      byStop.koi[0],
      byStop.fox[0],
      byStop.rabbit[0],
    ],
  };
}
