import type { MenuItem } from "../content/menu-catalog";
import { foodSeed, type StorefrontFood } from "../content/storefront-food";
import type { Locale } from "./locale";

export function localizedMenu(locale: Locale, data: StorefrontFood = foodSeed) {
  return data.sections.map(({ title, lede, imageAlt, items, ...section }) => ({
    ...section,
    title: title[locale],
    lede: lede[locale],
    imageAlt: imageAlt[locale],
    items: items.map<MenuItem>((item) => {
      const { code, name, note, sourcePage } = item;
      const localized = {
        code,
        name: name[locale],
        note: note[locale],
        sourcePage,
      };
      if ("price" in item) return { ...localized, price: item.price };
      const { variants } = item;

      return {
        ...localized,
        price: variants[0].price,
        variants: variants.map((variant) => ({
          label: variant.label[locale],
          price: variant.price,
        })),
      };
    }),
  }));
}

export function localizedExtras(
  locale: Locale,
  data: StorefrontFood = foodSeed,
) {
  return data.extras.map(({ title, items, sourcePage }) => ({
    title: title[locale],
    sourcePage,
    items: items.map(({ name, price }) => ({ name: name[locale], price })),
  }));
}
