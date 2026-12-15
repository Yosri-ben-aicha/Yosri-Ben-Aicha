import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { about } from "@/content/about";
import { contact } from "@/content/contact";
import { workPage } from "@/content/experience";
import { home } from "@/content/home";
import { colophon, privacy } from "@/content/legal";
import { site } from "@/content/site";
import type { L10n, Locale, PageKey } from "@/content/types";
import { ui } from "@/content/ui";

/**
 * OpenGraph card generator shared by every `opengraph-image.tsx`.
 * Rendered once at build time (static), using the vendored Geist TTFs in
 * /assets/fonts (SIL OFL 1.1).
 */

export const ogSize = { width: 1200, height: 630 };

const headlines: Record<PageKey, L10n> = {
  home: home.hero.headline,
  work: workPage.heading,
  about: about.heading,
  contact: contact.heading,
  privacy: privacy.heading,
  colophon: colophon.heading,
};

export function ogAlt(page: PageKey, locale: Locale): string {
  return `${site.name} · ${ui.nav[page][locale]} — ${headlines[page][locale]}`;
}

// Read once at module scope: predictable, so the images are prerendered at build time.
const fontsDir = join(process.cwd(), "assets", "fonts");
const sans = readFileSync(join(fontsDir, "Geist-Regular.ttf"));
const mono = readFileSync(join(fontsDir, "GeistMono-Regular.ttf"));
const monoMedium = readFileSync(join(fontsDir, "GeistMono-Medium.ttf"));

export function renderOg(page: PageKey, locale: Locale) {
  const headline = headlines[page][locale];
  const label = page === "home" ? site.role[locale] : ui.nav[page][locale];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 40,
        background: "#faf6ee",
        fontFamily: "Geist",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 60px",
          background: "#fffdf8",
          border: "1px solid rgba(26,28,19,0.5)",
          borderRadius: 29,
          color: "#1a1c13",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "Geist Mono",
            fontSize: 26,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          <span style={{ fontWeight: 500 }}>[ {site.monogram} ]</span>
          <span style={{ color: "#6b2a11" }}>{label}</span>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: headline.length > 90 ? 54 : 64,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            maxWidth: 1000,
          }}
        >
          {headline}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontFamily: "Geist Mono",
            fontSize: 24,
            color: "#3d422c",
          }}
        >
          <span style={{ color: "#1a1c13" }}>[ {site.name} ]</span>
          <span style={{ color: "#6b2a11", marginLeft: 6, marginRight: 12 }}>-&gt;</span>
          <span>{site.tagline[locale]}</span>
        </div>
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: sans, weight: 400, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
        { name: "Geist Mono", data: monoMedium, weight: 500, style: "normal" },
      ],
    },
  );
}
