import { activitiesSeed } from "../src/lib/content/storefront-activities";
import { clubSeed } from "../src/lib/content/storefront-club";
import { drinksSeed } from "../src/lib/content/storefront-drinks";
import { eventsSeed } from "../src/lib/content/storefront-events";
import faqSeed from "../src/lib/content/storefront-faq.json";
import { foodSeed } from "../src/lib/content/storefront-food";
import { storefrontShapeProblem } from "../src/lib/content/storefront-shape";

const storefront = {
  food: foodSeed,
  drinks: drinksSeed,
  activities: activitiesSeed,
  events: eventsSeed,
  club: clubSeed,
  faq: faqSeed,
};
const serialized = JSON.stringify(storefront, null, 2);
const publishedShape: unknown = JSON.parse(serialized);
const problem = storefrontShapeProblem(storefront, publishedShape);
if (problem) throw new Error(`Invalid storefront seed at ${problem}`);
console.log(serialized);
