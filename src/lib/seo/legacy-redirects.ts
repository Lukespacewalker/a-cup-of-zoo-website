import { basePath, localeFromPath, localePath } from "../i18n/locale";

// Only redirect known former pages. The news archive is available in Thai only.
const formerPages = new Map([
  ["/services", "/activities/"],
  ["/faq", "/visit/#faq"],
  ["/contact", "/visit/#visit-location"],
  ["/gallery", "/cafe/#cafe-gallery-title"],
  ["/blog", "/news/"],
  ["/about", "/"],
]);

export function legacyDestination({ pathname, search }: URL) {
  const target = formerPages.get(basePath(pathname).replace(/\/$/, ""));
  if (!target) return null;
  const [path, fragment] = localePath(target, localeFromPath(pathname)).split(
    "#",
  );
  return path + search + (fragment ? "#" + fragment : "");
}
