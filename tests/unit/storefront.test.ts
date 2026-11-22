import { expect, test } from "bun:test";
import {
  activitiesSeed,
  activityView,
} from "../../src/lib/content/storefront-activities";
import {
  clubSeed,
  clubTiers,
  clubYear,
} from "../../src/lib/content/storefront-club";
import { storefrontText } from "../../src/lib/content/storefront-copy";
import { storefrontShapeProblem } from "../../src/lib/content/storefront-shape";

test("the published storefront shape supports typed edits while retaining structural keys", () => {
  const draft = structuredClone(activitiesSeed);
  draft.admissionRules.socksPrice = 59;
  draft.admissionRules.outdoorReturnTime = "17:30";
  draft.copy.children.th = "สูงน้อยกว่า {height} ซม. เข้าฟรี";
  expect(storefrontShapeProblem(activitiesSeed, draft)).toBeNull();

  draft.copy.children.th = "เด็กเข้าฟรี";
  expect(storefrontShapeProblem(activitiesSeed, draft)).toBe(
    "copy.children.th",
  );
  draft.copy.children.th = activitiesSeed.copy.children.th;
  draft.admissionRules.outdoorReturnTime = "25:00";
  expect(storefrontShapeProblem(activitiesSeed, draft)).toBe(
    "admissionRules.outdoorReturnTime",
  );
  expect(storefrontShapeProblem({ id: "fixed" }, { id: "replacement" })).toBe(
    "id",
  );
});

test("shared activity prices and membership limits update both public projections", () => {
  const activities = structuredClone(activitiesSeed);
  const bottle = activities.experiences.find(({ id }) => id === "goat-milk")!;
  bottle.price = 45;
  for (const locale of ["th", "en"] as const) {
    const view = activityView(activities, locale);
    expect(view.animalFood.find(({ id }) => id === bottle.id)?.price).toBe(45);
  }

  const club = structuredClone(clubSeed);
  club.points.bahtPerPoint = 35;
  club.points.spendWindowYears = 2;
  club.tiers[1].coupons["food-basket"] = true;
  expect(storefrontText(club.copy.homePointRate.en, club.points)).toBe(
    "35 THB = 1 point",
  );
  expect(clubYear(club, "en")).toBe("2 years");
  expect(clubTiers(club, "en")[1].couponIds).toContain("food-basket");
});
