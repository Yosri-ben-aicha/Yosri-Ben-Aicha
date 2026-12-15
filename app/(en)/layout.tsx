import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { fontVariables } from "@/lib/fonts";
import { rootMetadata, rootViewport } from "@/lib/metadata";
import { themeScript } from "@/lib/theme";
import "../globals.css";

export const metadata: Metadata = rootMetadata("en");
export const viewport: Viewport = rootViewport;

/** Root layout for the English site (default locale, unprefixed URLs). */
export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Sets data-mode before the first paint (see lib/theme.ts). */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteShell locale="en">{children}</SiteShell>
      </body>
    </html>
  );
}
