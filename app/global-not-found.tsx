import type { Metadata } from "next";
import Link from "next/link";
import { Monogram } from "@/components/ui/primitives";
import { PromptLine } from "@/components/ui/PromptLine";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { fontVariables } from "@/lib/fonts";
import { themeScript } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: `404 · ${site.name}`,
  robots: { index: false, follow: true },
};

/**
 * 404 for URLs that match neither locale tree. It renders outside the root
 * layouts, so it is bilingual and self-contained.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Sets data-mode before the first paint (see lib/theme.ts). */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <main className="page-x flex min-h-svh flex-col justify-center gap-10 py-16">
          <Link
            href="/"
            aria-label={ui.homeLink.en}
            className="self-start text-[0.95rem]"
          >
            <Monogram value={site.monogram} />
          </Link>
          <div>
            <p className="font-mono text-[clamp(5rem,16vw,11rem)] leading-[0.85] font-medium tracking-[-0.06em]">
              404
            </p>
            <h1 className="mt-8 text-display-m">{ui.notFound.title.en}</h1>
            <p className="mt-3 text-body text-ink-2">{ui.notFound.body.en}</p>
            <p lang="fr" className="mt-6 text-body text-ink-3">
              {ui.notFound.title.fr}. {ui.notFound.body.fr}
            </p>
          </div>
          <PromptLine name={site.name} tagline="cd ~" />
          <ul className="flex flex-wrap gap-x-10 gap-y-4">
            <li>
              <Link href="/" className="bracket-link">
                <span className="bracket-text">{ui.notFound.back.en}</span>
                <span aria-hidden="true" className="text-ink-3">
                  [<span className="bracket-arrow mx-[0.5em] text-ink">→</span>]
                </span>
              </Link>
            </li>
            <li>
              <Link href="/fr" hrefLang="fr" lang="fr" className="bracket-link">
                <span className="bracket-text">{ui.notFound.back.fr}</span>
                <span aria-hidden="true" className="text-ink-3">
                  [<span className="bracket-arrow mx-[0.5em] text-ink">→</span>]
                </span>
              </Link>
            </li>
          </ul>
        </main>
      </body>
    </html>
  );
}
