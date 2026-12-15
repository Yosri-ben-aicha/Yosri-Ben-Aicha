import type { Metadata, Viewport } from "next";
import { pageMeta, pagePaths, site } from "@/content/site";
import type { Locale, PageKey } from "@/content/types";
import { localePath } from "./locale-path";

const ogLocale: Record<Locale, string> = { en: "en_US", fr: "fr_FR" };

/** Shared by both root layouts. */
export function rootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: {
      default: pageMeta.home.title[locale],
      template: `%s · ${site.name}`,
    },
    description: pageMeta.home.description[locale],
    applicationName: site.name,
    authors: [{ name: site.name, url: site.links.linkedin }],
    creator: site.name,
    formatDetection: { telephone: false, address: false, email: false },
    robots: { index: true, follow: true },
  };
}

export const rootViewport: Viewport = {
  themeColor: "#faf6ee",
  colorScheme: "light dark",
};

/** Per-page metadata with canonical URL and hreflang alternates. */
export function pageMetadata(page: PageKey, locale: Locale): Metadata {
  const path = pagePaths[page];
  const url = localePath(locale, path);
  const { title, description } = pageMeta[page];
  const fullTitle = page === "home" ? title[locale] : `${title[locale]} · ${site.name}`;
  const other: Locale = locale === "en" ? "fr" : "en";

  return {
    title: page === "home" ? { absolute: title[locale] } : title[locale],
    description: description[locale],
    alternates: {
      canonical: url,
      languages: {
        en: localePath("en", path),
        fr: localePath("fr", path),
        "x-default": localePath("en", path),
      },
    },
    openGraph: {
      type: page === "about" ? "profile" : "website",
      url,
      siteName: site.name,
      title: fullTitle,
      description: description[locale],
      locale: ogLocale[locale],
      alternateLocale: [ogLocale[other]],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: description[locale],
    },
  };
}
