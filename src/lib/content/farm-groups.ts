import {
  assetDtoSchema,
  localeSchema,
  slugSchema,
  type AssetDto,
} from "@lukespace-cms/client";
import type { Locale } from "../i18n/locale";
import { ContentUnavailableError } from "./errors";

export interface FarmGroup {
  id: string;
  slug: string;
  demo: boolean;
  translations: {
    locale: Locale;
    title: string;
    description: string;
  }[];
  cover: AssetDto | null;
}

function invalidGroup(): never {
  throw new ContentUnavailableError("Invalid farm group response");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function parseFarmGroups(value: unknown): FarmGroup[] {
  if (!isRecord(value) || !Array.isArray(value.items)) invalidGroup();
  const ids = new Set<string>();
  const slugs = new Set<string>();
  return value.items.map((group: unknown) => {
    if (!isRecord(group)) invalidGroup();
    const id = assetDtoSchema.shape.id.safeParse(group.id);
    const slug = slugSchema.safeParse(group.slug);
    const cover = assetDtoSchema.nullable().safeParse(group.cover);
    if (
      !id.success ||
      !slug.success ||
      !cover.success ||
      typeof group.demo !== "boolean" ||
      !Array.isArray(group.translations) ||
      ids.has(id.data) ||
      slugs.has(slug.data)
    )
      invalidGroup();
    ids.add(id.data);
    slugs.add(slug.data);
    const locales = new Set<Locale>();
    const translations = group.translations.map((translation: unknown) => {
      if (!isRecord(translation)) invalidGroup();
      const locale = localeSchema.safeParse(translation.locale);
      if (
        !locale.success ||
        locales.has(locale.data) ||
        typeof translation.title !== "string" ||
        !translation.title.trim() ||
        typeof translation.description !== "string"
      )
        invalidGroup();
      locales.add(locale.data);
      return {
        locale: locale.data,
        title: translation.title,
        description: translation.description,
      };
    });
    return {
      id: id.data,
      slug: slug.data,
      demo: group.demo,
      translations,
      cover: cover.data,
    };
  });
}

export function farmGroupPath(locale: Locale, slug: string) {
  return `${locale === "en" ? "/en" : ""}/farm/groups/${encodeURIComponent(slug)}/`;
}
