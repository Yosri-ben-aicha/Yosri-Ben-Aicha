import Image from "next/image";
import { BracketLink } from "@/components/ui/BracketLink";
import { PageIntro } from "@/components/ui/PageIntro";
import { Chip, Label } from "@/components/ui/primitives";
import { about } from "@/content/about";
import { contact } from "@/content/contact";
import { home } from "@/content/home";
import { pagePaths, site } from "@/content/site";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { localePath } from "@/lib/locale-path";
import portrait from "@/public/portrait.jpg";

export function AboutView({ locale }: { locale: Locale }) {
  // English visitors get the English CV once it exists, the French one until then.
  const englishCv = locale === "en" ? site.cv.en : undefined;
  const cvHref = englishCv ?? site.cv.fr;
  const cvLabel = englishCv ? contact.cvEn[locale] : contact.cvFr[locale];

  return (
    <>
      <PageIntro label={about.label[locale]} heading={about.heading[locale]} />

      <section
        aria-label={about.label[locale]}
        className="page-x pb-[clamp(4rem,7vw,6rem)]"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <figure className="relative aspect-[4/5] w-full max-w-[20rem] overflow-hidden rounded-surface bg-paper shadow-card lg:col-span-4 lg:max-w-none">
            <Image
              src={portrait}
              alt={home.hero.portraitAlt[locale]}
              fill
              sizes="(min-width: 1024px) 28vw, 20rem"
              placeholder="blur"
              className="object-cover"
            />
          </figure>
          <div className="lg:col-span-8">
            <div className="grid max-w-[62ch] gap-6 text-body text-ink-2">
              {about.bio[locale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              <BracketLink href={cvHref} arrow="↓" download>
                {cvLabel}
              </BracketLink>
              <BracketLink href={localePath(locale, pagePaths.contact)}>
                {ui.nav.contact[locale]}
              </BracketLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="timeline-title" className="bg-spine-band">
        <div className="page-x grid gap-10 section-y lg:grid-cols-12 lg:gap-16">
          <Label as="h2" id="timeline-title" className="lg:col-span-4">
            {about.timelineLabel[locale]}
          </Label>
          <ol className="lg:col-span-8">
            {about.timeline.map((entry) => (
              <li
                key={entry.title.en}
                className="reveal grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 border-b border-edge-soft py-5 first:border-t sm:grid-cols-[7rem_minmax(0,1fr)_auto]"
              >
                <span className="font-mono text-[0.85rem] text-accent tabular-nums">
                  {entry.period}
                </span>
                <span className="text-[1.0625rem] text-ink">{entry.title[locale]}</span>
                {entry.place ? (
                  <span className="col-start-2 font-mono text-[0.8rem] text-ink-3 sm:col-start-auto sm:text-right">
                    {entry.place}
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="skills-title" className="page-x section-y">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Label as="h2" id="skills-title" className="lg:col-span-4">
            {about.skillsLabel[locale]}
          </Label>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {about.skills.map((group) => (
              <div
                key={group.title.en}
                className="reveal rounded-surface bg-card p-6 shadow-card"
              >
                <h3 className="text-label text-ink">{group.title[locale]}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items[locale].map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="languages-title"
        className="page-x pb-[clamp(5rem,10vw,9rem)]"
      >
        <div className="grid gap-14 border-t border-line pt-12 lg:grid-cols-12 lg:gap-16 lg:pt-16">
          <div className="lg:col-span-4">
            <Label as="h2" id="languages-title">
              {about.languagesLabel[locale]}
            </Label>
            <dl className="mt-6">
              {about.languages.map((language) => (
                <div
                  key={language.level + language.name.en}
                  className="flex items-baseline justify-between border-b border-edge-soft py-3"
                >
                  <dt className="text-[1.0625rem]">{language.name[locale]}</dt>
                  <dd className="font-mono text-[0.9rem] text-ink-3">{language.level}</dd>
                </div>
              ))}
            </dl>

            <Label as="h2" id="qualities-title" className="mt-12">
              {about.qualitiesLabel[locale]}
            </Label>
            <ul aria-labelledby="qualities-title" className="mt-6 flex flex-wrap gap-2">
              {about.qualities[locale].map((quality) => (
                <Chip key={quality}>{quality}</Chip>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-8">
            <Label as="h2" id="certifications-title">
              {about.certificationsLabel[locale]}
            </Label>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {about.certifications.map((cert) => (
                <li key={cert.title} className="border-b border-edge-soft py-3">
                  <span className="block text-[1.0625rem] leading-snug">
                    {cert.title}
                  </span>
                  <span className="mt-1 block font-mono text-[0.8rem] text-ink-3">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>

            {about.certificationsInProgress.length > 0 ? (
              <>
                <Label as="h3" className="mt-10">
                  {about.inProgressLabel[locale]}
                </Label>
                <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
                  {about.certificationsInProgress.map((cert) => (
                    <li key={cert.title} className="border-b border-edge-soft py-3">
                      <span className="block text-[1.0625rem] leading-snug">
                        {cert.title}
                      </span>
                      <span className="mt-1 block font-mono text-[0.8rem] text-ink-3">
                        {cert.issuer}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
