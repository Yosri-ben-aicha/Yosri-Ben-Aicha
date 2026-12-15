import type { ReactNode } from "react";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** Skip link, header, <main> and footer shared by every page in both locales. */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-ink px-5 py-3 text-label text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {ui.skipLink[locale]}
      </a>
      <Header locale={locale} />
      {/* The header is fixed: each page's first section adds var(--header-h)
          to its own top padding, so its background runs under the header. */}
      <main id="main" tabIndex={-1} className="bg-spine-page focus:outline-none">
        {children}
      </main>
      <Footer locale={locale} />
    </>
  );
}
