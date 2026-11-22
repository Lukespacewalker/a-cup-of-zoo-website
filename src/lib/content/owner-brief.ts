import type { ImageMetadata } from "astro";

// Owner's Canva brief, archived 2026-10-27. Source index: reference-data/owner-feedback-2026-10-27/README.md.
const assets = import.meta.glob<{ default: ImageMetadata }>(
  "../../assets/owner-brief/*.png",
  { eager: true },
);
export const ownerPhoto = (number: number) =>
  assets[
    `../../assets/owner-brief/asset-${String(number).padStart(2, "0")}.png`
  ].default;
export const menuBooks = {
  food: "https://heyzine.com/flip-book/72a5470ad6.html",
  drinks: "https://heyzine.com/flip-book/587e5387cd.html",
};
