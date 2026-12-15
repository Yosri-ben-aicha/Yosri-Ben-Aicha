import { BracketLink } from "@/components/ui/BracketLink";
import { Label } from "@/components/ui/primitives";
import { colophon } from "@/content/legal";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import { LegalView } from "./LegalView";

export function ColophonView({ locale }: { locale: Locale }) {
  return (
    <LegalView
      locale={locale}
      label={colophon.label[locale]}
      heading={colophon.heading[locale]}
      blocks={colophon.blocks}
      footer={
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Label>{colophon.sourceLabel[locale]}</Label>
          {site.links.source ? (
            <BracketLink href={site.links.source} arrow="↗">
              GitHub
            </BracketLink>
          ) : (
            <p className="text-ink-3">{colophon.sourceMissing[locale]}</p>
          )}
        </div>
      }
    />
  );
}
