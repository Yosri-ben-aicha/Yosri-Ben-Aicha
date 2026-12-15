import { BracketLink } from "@/components/ui/BracketLink";
import { Label } from "@/components/ui/primitives";
import { experience } from "@/content/experience";
import { home } from "@/content/home";
import { pagePaths } from "@/content/site";
import type { Locale } from "@/content/types";
import { localePath } from "@/lib/locale-path";
import { WorkCard } from "./WorkCard";

export function WorkGrid({ locale }: { locale: Locale }) {
  const { work } = home;
  const workPath = localePath(locale, pagePaths.work);

  return (
    <section aria-labelledby="work-title" className="bg-spine-work">
      <div className="page-x section-y">
        <div className="reveal flex flex-col md:items-end md:text-right">
          <Label>{work.label[locale]}</Label>
          <h2 id="work-title" className="mt-5 max-w-[20ch] text-display-l">
            {work.heading[locale]}
          </h2>
        </div>

        <ul className="mt-12 grid gap-5 md:mt-20 md:grid-cols-2">
          {experience.map((item) => (
            <li key={item.id} className="reveal">
              <WorkCard
                item={item}
                locale={locale}
                href={`${workPath}#${item.id}`}
                tag={work.cardTag[locale]}
              />
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-end">
          <BracketLink
            href={workPath}
            className="min-h-12 rounded-full bg-card px-5 shadow-card transition-colors duration-200 hover:bg-card-hover"
          >
            {work.allWork[locale]}
          </BracketLink>
        </div>
      </div>
    </section>
  );
}
