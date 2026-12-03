import { test, expect } from "bun:test";
import {
  farmSitemapPaths,
  listingGateway,
  listingImage,
  listingPath,
  listingPrice,
} from "../../src/lib/content/listings";
import { ContentUnavailableError } from "../../src/lib/content/errors";
import { farmGroupPath } from "../../src/lib/content/farm-groups";

const config = {
  environment: "production" as const,
  mode: "cms" as const,
  cmsBaseUrl: "https://cms.example.test",
};
const respond = (body: unknown, status = 200) =>
  (async () => Response.json(body, { status })) as typeof fetch;
test("listing reads distinguish empty, missing and unavailable content", async () => {
  expect(
    await listingGateway(config, respond({ items: [] })).list("th"),
  ).toEqual([]);
  expect(
    await listingGateway(config, respond({}, 404)).get("en", "missing"),
  ).toBeNull();
  await expect(
    listingGateway(config, respond({}, 503)).list("th"),
  ).rejects.toBeInstanceOf(ContentUnavailableError);
  await expect(
    listingGateway(config, respond({ items: [{ status: "draft" }] })).list(
      "th",
    ),
  ).rejects.toBeInstanceOf(ContentUnavailableError);
  await expect(
    listingGateway(config, respond(null)).list("th"),
  ).rejects.toBeInstanceOf(ContentUnavailableError);
});
test("listings keep zero price, satang precision, safe paths and safe image schemes", () => {
  expect(listingPrice(null, "th")).toBe("สอบถามราคา");
  expect(listingPrice(0, "en")).toContain("0");
  expect(listingPrice(125050, "en")).toContain("1,250.50");
  expect(listingPath("en", "a/b")).toBe("/en/farm/a%2Fb/");
  expect(listingImage("javascript:alert(1)")).toBeNull();
  expect(listingImage("https://cms.test/media/image.png")).toBe(
    "https://cms.test/media/image.png",
  );
});

test("farm metadata preserves group membership and keeps demos out of the sitemap", async () => {
  const demoId = "11111111-1111-4111-8111-111111111111";
  const realId = "22222222-2222-4222-8222-222222222222";
  const missingId = "33333333-3333-4333-8333-333333333333";
  const translations = [
    { locale: "th", title: "กลุ่มสัตว์", description: "" },
    { locale: "en", title: "Animal group", description: "" },
  ];
  const groups = [
    { id: demoId, slug: "demo", demo: true, translations, cover: null },
    { id: realId, slug: "real", demo: false, translations, cover: null },
  ];
  const product = (slug: string, farmGroupId?: string | null) => ({
    id: "44444444-4444-4444-8444-444444444444",
    status: "published",
    code: null,
    priceMinor: null,
    currency: "THB",
    featured: false,
    version: 1,
    translations: translations.map((text) => ({
      ...text,
      slug: `${slug}-${text.locale}`,
    })),
    variants: [],
    collections: [],
    tagTranslations: [],
    assets: [],
    publishedAt: null,
    createdAt: "2026-12-03",
    updatedAt: "2026-12-03",
    farmGroupId,
  });
  const products = [
    product("demo-animal", demoId),
    product("real-animal", realId),
    product("unknown-group", missingId),
    product("legacy"),
    product("ungrouped", null),
  ];
  const fetchContent = (async (input) =>
    Response.json({
      items:
        new URL(String(input)).pathname === "/api/public/farm-groups"
          ? groups
          : products,
    })) as typeof fetch;
  const gateway = listingGateway(config, fetchContent);
  const [farmGroups, th, en] = await Promise.all([
    gateway.listGroups(),
    gateway.list("th"),
    gateway.list("en"),
  ]);
  expect(th.map((listing) => listing.farmGroupId)).toEqual([
    demoId,
    realId,
    missingId,
    undefined,
    null,
  ]);
  expect(farmSitemapPaths(farmGroups, { th, en })).toEqual([
    "/farm/groups/real/",
    "/farm/real-animal-th/",
    "/farm/legacy-th/",
    "/farm/ungrouped-th/",
    "/en/farm/groups/real/",
    "/en/farm/real-animal-en/",
    "/en/farm/legacy-en/",
    "/en/farm/ungrouped-en/",
  ]);
  expect(farmGroupPath("en", "a/b")).toBe("/en/farm/groups/a%2Fb/");
  await expect(
    listingGateway(
      config,
      respond({ items: [{ ...groups[0], demo: undefined }] }),
    ).listGroups(),
  ).rejects.toBeInstanceOf(ContentUnavailableError);
  await expect(
    listingGateway(
      config,
      respond({ items: [groups[0], { ...groups[1], id: demoId }] }),
    ).listGroups(),
  ).rejects.toBeInstanceOf(ContentUnavailableError);
  await expect(
    listingGateway(config, respond({}, 404)).listGroups(),
  ).rejects.toThrow();
});
