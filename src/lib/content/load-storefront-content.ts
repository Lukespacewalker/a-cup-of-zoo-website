import { fetchWithTimeout, readCmsJson } from "./fetch-with-timeout";
import { runtimeConfig } from "./runtime-config";
import { storefrontShapeProblem } from "./storefront-shape";

type StorefrontSection =
  "food" | "drinks" | "activities" | "events" | "club" | "faq";

export async function loadStorefrontContent<T extends object>(
  section: StorefrontSection,
  current: T,
  locals: App.Locals,
): Promise<T> {
  const config = runtimeConfig();
  if (config.mode === "fixture" && config.environment !== "production")
    return current;
  try {
    const endpoint = new URL(
      `/api/public/storefront-content/${section}`,
      config.cmsBaseUrl,
    );
    const dto = await readCmsJson<{
      id?: unknown;
      version?: unknown;
      content?: unknown;
    }>(
      await fetchWithTimeout()(endpoint, {
        headers: { accept: "application/json" },
      }),
    );
    if (
      dto?.id === section &&
      typeof dto.version === "number" &&
      Number.isSafeInteger(dto.version) &&
      dto.version >= 0 &&
      !storefrontShapeProblem(current, dto.content)
    ) {
      return dto.content as T;
    }
  } catch {
    // Present the last code release's reference copy with a visible freshness notice.
  }
  locals.storefrontContentFallback = true;
  return current;
}
