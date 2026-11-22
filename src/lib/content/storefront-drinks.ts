import { coffeeExtras, drinkSections } from "./drinks-menu";

const drinkId = (englishName: string) =>
  englishName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");

export const drinksSeed = {
  sections: drinkSections.map(({ id, title, items }) => ({
    id,
    title,
    items: items.map(([th, en, inputPrice]) => ({
      id: drinkId(en),
      title: { th, en },
      pricing:
        typeof inputPrice === "number"
          ? inputPrice
          : {
              hot: inputPrice[0],
              iced: inputPrice[1],
              blended: inputPrice[2] ?? null,
            },
    })),
  })),
  extras: coffeeExtras.map(([th, en, price]) => {
    if (typeof price !== "number")
      throw new Error("Coffee add-ons need one price");
    return { id: drinkId(en), title: { th, en }, price };
  }),
};
