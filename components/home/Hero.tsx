import Image from "next/image";
import { PromptLine } from "@/components/ui/PromptLine";
import { home } from "@/content/home";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import portrait from "@/public/portrait.jpg";

export function Hero({ locale }: { locale: Locale }) {
  const { hero } = home;

  return (
    <section aria-labelledby="hero-title" className="bg-spine-hero">
      <div className="page-x pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5.5rem))] pb-10 md:pb-14">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <PromptLine name={site.name} tagline={site.tagline[locale]} typed />
            <h1 id="hero-title" className="mt-8 max-w-[18ch] text-display-xl md:mt-10">
              {hero.headline[locale]}
            </h1>
          </div>

          <figure className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-surface bg-paper shadow-card sm:max-w-sm lg:mr-0">
            <Image
              src={portrait}
              alt={hero.portraitAlt[locale]}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 24rem, 22rem"
              placeholder="blur"
              loading="eager"
              className="object-cover"
            />
          </figure>
        </div>

        <div className="mt-12 grid gap-8 border-t border-line pt-8 md:mt-16 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <dl className="grid gap-4">
            <div className="enter grid gap-1 [--enter-delay:150ms] sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
              <dt className="text-label text-accent">{hero.builtAtLabel[locale]}</dt>
              <dd className="text-[1.0625rem] leading-snug text-ink">
                {hero.builtAt.join(" · ")}
              </dd>
            </div>
            <div className="enter grid gap-1 [--enter-delay:250ms] sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
              <dt className="text-label text-accent">{hero.statusLabel[locale]}</dt>
              <dd className="flex items-center gap-2.5 text-[1.0625rem] leading-snug text-ink">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full bg-diff-add shadow-[0_0_0_4px_var(--color-diff-add-bg)]"
                />
                {site.availability[locale]}
              </dd>
            </div>
          </dl>

          <ul
            aria-label={hero.chipsLabel[locale]}
            className="enter flex flex-wrap gap-x-4 gap-y-1 text-label leading-[1.7] text-accent [--enter-delay:350ms] md:flex-col md:items-end md:text-right"
          >
            {hero.chips[locale].map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </div>

        <a
          href="#stat"
          className="mt-10 hidden min-h-11 items-center gap-2 text-label text-ink-3 transition-colors hover:text-ink md:inline-flex"
        >
          {ui.scroll[locale]}
          <span aria-hidden="true" className="cue-bob inline-block">
            ↓
          </span>
        </a>
      </div>
    </section>
  );
}
