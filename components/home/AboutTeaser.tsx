import { BracketLink } from "@/components/ui/BracketLink";
import { Label } from "@/components/ui/primitives";
import { home } from "@/content/home";
import { pagePaths } from "@/content/site";
import type { Locale } from "@/content/types";
import { localePath } from "@/lib/locale-path";

export function AboutTeaser({ locale }: { locale: Locale }) {
  const { aboutTeaser } = home;

  return (
    <section aria-labelledby="about-teaser-title" className="bg-spine-about">
      <div className="page-x section-y">
        <div className="reveal grid gap-6 md:grid-cols-12 md:gap-10">
          <Label as="h2" id="about-teaser-title" className="md:col-span-3 md:pt-3">
            {aboutTeaser.label[locale]}
          </Label>
          <div className="md:col-span-9">
            <p className="text-display-m text-ink">{aboutTeaser.text[locale]}</p>
            <BracketLink href={localePath(locale, pagePaths.about)} className="mt-10">
              {aboutTeaser.cta[locale]}
            </BracketLink>
          </div>
        </div>
      </div>
    </section>
  );
}
