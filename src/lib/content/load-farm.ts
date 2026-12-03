import type { Locale } from "../i18n/locale";
import type { FarmGroup } from "./farm-groups";
import { listingGateway, type FarmListing } from "./listings";
import { runtimeConfig } from "./runtime-config";

export async function loadFarmIndex(locale: Locale) {
  try {
    const gateway = listingGateway(runtimeConfig());
    const [groups, listings] = await Promise.all([
      gateway.listGroups(),
      gateway.list(locale),
    ]);
    return {
      groups: groups.filter((group) =>
        group.translations.some((text) => text.locale === locale),
      ),
      listings: listings.filter((listing) => !listing.farmGroupId),
      status: 200,
    };
  } catch {
    return {
      groups: [] as FarmGroup[],
      listings: [] as FarmListing[],
      status: 503,
    };
  }
}

export async function loadFarmGroup(locale: Locale, slug: string) {
  try {
    const gateway = listingGateway(runtimeConfig());
    const groups = await gateway.listGroups();
    const group = groups.find((item) => item.slug === slug);
    const text = group?.translations.find((item) => item.locale === locale);
    if (!group || !text) return { status: 404 as const };
    const listings = await gateway.list(locale);
    return {
      group,
      text,
      listings: listings.filter((listing) => listing.farmGroupId === group.id),
      status: 200 as const,
    };
  } catch {
    return { status: 503 as const };
  }
}

export async function loadFarmListing(locale: Locale, slug: string) {
  try {
    const gateway = listingGateway(runtimeConfig());
    const listing = await gateway.get(locale, slug);
    const text = listing?.translations.find((item) => item.locale === locale);
    if (!listing || !text) return { status: 404 as const };
    const group = listing.farmGroupId
      ? (await gateway.listGroups()).find(
          (item) => item.id === listing.farmGroupId,
        )
      : undefined;
    if (
      listing.farmGroupId &&
      !group?.translations.some((item) => item.locale === locale)
    )
      return { status: 404 as const };
    return { listing, text, group, status: 200 as const };
  } catch {
    return { status: 503 as const };
  }
}
