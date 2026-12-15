import { BracketLink } from "@/components/ui/BracketLink";
import { privacy } from "@/content/legal";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import { LegalView } from "./LegalView";

export function PrivacyView({ locale }: { locale: Locale }) {
  return (
    <LegalView
      locale={locale}
      label={privacy.label[locale]}
      heading={privacy.heading[locale]}
      blocks={privacy.blocks}
      footer={
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="grid gap-1 font-mono text-[0.85rem] text-ink-3">
            <p>{privacy.controller[locale]}</p>
            <p>{privacy.updated[locale]}</p>
          </div>
          <BracketLink href={`mailto:${site.email}`}>{site.email}</BracketLink>
        </div>
      }
    />
  );
}
