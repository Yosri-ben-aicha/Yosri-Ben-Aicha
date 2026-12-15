import { BracketLink } from "@/components/ui/BracketLink";
import { home } from "@/content/home";
import { pagePaths } from "@/content/site";
import type { Locale } from "@/content/types";
import { localePath } from "@/lib/locale-path";

export function ContactCta({ locale }: { locale: Locale }) {
  const { cta } = home;

  return (
    <section aria-labelledby="cta-title" className="bg-spine-cta">
      <div className="page-x flex min-h-[min(44rem,80svh)] flex-col justify-center gap-10 py-24 md:flex-row md:items-start md:justify-between md:gap-16 md:py-32">
        <h2 id="cta-title" className="reveal max-w-[15ch] text-display-xl">
          {cta.heading[locale]}
        </h2>
        <BracketLink
          href={localePath(locale, pagePaths.contact)}
          className="min-h-11 shrink-0 text-[0.9rem] md:mt-5"
        >
          {cta.button[locale]}
        </BracketLink>
      </div>
    </section>
  );
}
