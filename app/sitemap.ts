import type { MetadataRoute } from "next";
import { pagePaths, site } from "@/content/site";
import { locales, type PageKey } from "@/content/types";
import { localePath } from "@/lib/locale-path";

const priority: Record<PageKey, number> = {
  home: 1,
  work: 0.9,
  about: 0.8,
  contact: 0.7,
  privacy: 0.2,
  colophon: 0.2,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(pagePaths) as PageKey[]).flatMap((page) =>
    locales.map((locale) => ({
      url: `${site.url}${localePath(locale, pagePaths[page])}`,
      changeFrequency: "monthly" as const,
      priority: priority[page],
      alternates: {
        languages: Object.fromEntries(
          locales.map((alt) => [alt, `${site.url}${localePath(alt, pagePaths[page])}`]),
        ),
      },
    })),
  );
}
