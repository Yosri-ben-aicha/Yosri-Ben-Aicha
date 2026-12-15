import { BracketLink } from "@/components/ui/BracketLink";
import { Label } from "@/components/ui/primitives";
import { testDiff, toolDiff } from "@/content/code";
import { home } from "@/content/home";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import { DiffBlock } from "./DiffBlock";

export function CodeShowcase({ locale }: { locale: Locale }) {
  const { code } = home;

  return (
    <section aria-labelledby="code-title" className="bg-spine-code">
      <div className="page-x grid gap-10 section-y lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <Label>{code.label[locale]}</Label>
            <h2 id="code-title" className="mt-5 text-display-m">
              {code.heading[locale]}
            </h2>
            <p className="mt-6 max-w-[46ch] text-[0.95rem] leading-relaxed text-ink-3">
              {code.disclaimer[locale]}
            </p>
            <BracketLink href={site.links.github} arrow="↗" className="mt-8">
              {code.githubCta[locale]}
            </BracketLink>
          </div>
        </div>

        <div className="reveal flex min-w-0 flex-col gap-12 lg:col-span-8 lg:pt-1">
          <DiffBlock lines={toolDiff} label={code.ariaLabel[locale]} />
          <DiffBlock lines={testDiff} label={code.ariaLabel[locale]} />
        </div>
      </div>
    </section>
  );
}
