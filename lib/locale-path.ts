import type { Locale } from "@/content/types";

/**
 * URL helpers shared by server and client code.
 * English is the default locale and lives at the root (`/work`);
 * French is prefixed (`/fr/work`).
 */

export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") return clean;
  return clean === "/" ? "/fr" : `/fr${clean}`;
}

export function localeFromPathname(pathname: string): Locale {
  return pathname === "/fr" || pathname.startsWith("/fr/") ? "fr" : "en";
}

/** Same page in the other language. */
export function alternatePath(pathname: string): { locale: Locale; href: string } {
  const current = localeFromPathname(pathname);
  if (current === "fr") {
    const stripped = pathname.slice(3) || "/";
    return { locale: "en", href: stripped };
  }
  return { locale: "fr", href: localePath("fr", pathname) };
}
