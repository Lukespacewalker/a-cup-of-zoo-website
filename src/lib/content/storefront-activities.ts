import type { Locale } from "../i18n/locale";
import { localizedActivities } from "../i18n/activities";
import { activitiesCopy, mapCopy, pair } from "./storefront-copy";

const th = localizedActivities("th");
const en = localizedActivities("en");
const twoLanguages = (first: readonly string[], second: readonly string[]) =>
  first.map((value, index) => pair(value, second[index]));

export const activitiesSeed = {
  admissionRules: {
    childHeightCm: 100,
    adultMinimum: 1,
    socksPrice: 49,
    outdoorReturnTime: "18:00",
  },
  passes: th.passes.map((pass, index) => ({
    id: pass.id,
    name: pair(pass.name, en.passes[index].name),
    price: pass.price as number,
    benefits: twoLanguages(pass.benefits, en.passes[index].benefits).map(
      ({ th, en }) =>
        pass.id === "all-zone"
          ? pair(
              th.replace("120", "{basketValue}"),
              en.replace("120", "{basketValue}"),
            )
          : pair(th, en),
    ),
  })),
  animalZones: {
    indoor: twoLanguages(th.animalZones.indoor, en.animalZones.indoor),
    outdoor: twoLanguages(th.animalZones.outdoor, en.animalZones.outdoor),
  },
  experiences: th.experiences.map((activity, index) => ({
    id: activity.id,
    name: pair(activity.name, en.experiences[index].name),
    unit: pair(activity.unit, en.experiences[index].unit),
    note: pair(activity.note, en.experiences[index].note),
    price: activity.price,
    originalPrice: activity.originalPrice ?? null,
  })),
  animalFood: th.animalFood.map((food, index) => ({
    id: food.id,
    name: pair(food.name, en.animalFood[index].name),
    note: pair(food.note, en.animalFood[index].note),
    ...(food.id === "goat-milk" || food.id === "alligator-gar"
      ? { priceFrom: food.id }
      : { price: food.price }),
  })),
  copy: activitiesCopy,
  mapStops: mapCopy,
};

export type StorefrontActivities = typeof activitiesSeed;

export function activityView(data: StorefrontActivities, locale: Locale) {
  const experiences = data.experiences.map((activity) => ({
    ...activity,
    name: activity.name[locale],
    unit: activity.unit[locale],
    note: activity.note[locale],
  }));
  const offers = new Map(experiences.map(({ id, price }) => [id, price]));
  return {
    ...data,
    passes: data.passes.map((pass) => ({
      ...pass,
      name: pass.name[locale],
      benefits: pass.benefits.map((benefit) => benefit[locale]),
    })),
    animalZones: {
      indoor: data.animalZones.indoor.map((name) => name[locale]),
      outdoor: data.animalZones.outdoor.map((name) => name[locale]),
    },
    experiences,
    animalFood: data.animalFood.map((food) => ({
      id: food.id,
      name: food.name[locale],
      note: food.note[locale],
      price: "priceFrom" in food ? offers.get(food.priceFrom) : food.price,
    })),
  };
}
