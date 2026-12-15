import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { fontVariables } from "@/lib/fonts";
import { rootMetadata, rootViewport } from "@/lib/metadata";
import { themeScript } from "@/lib/theme";
import "../globals.css";

export const metadata: Metadata = rootMetadata("fr");
export const viewport: Viewport = rootViewport;

/** Root layout for the French site (`/fr/...`). */
export default function FrenchLayout({ children }: LayoutProps<"/fr">) {
  return (
    <html lang="fr" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Sets data-mode before the first paint (see lib/theme.ts). */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteShell locale="fr">{children}</SiteShell>
      </body>
    </html>
  );
}
