import { PageIntro } from "@/components/ui/PageIntro";
import { Label } from "@/components/ui/primitives";
import { CaseStudyEntry } from "@/components/work/CaseStudyEntry";
import { ProjectCard } from "@/components/work/ProjectCard";
import { experience, workPage } from "@/content/experience";
import { projects } from "@/content/projects";
import type { Locale } from "@/content/types";

/** Drafts are visible while editing (`next dev`) and never shipped. */
const showDrafts = process.env.NODE_ENV !== "production";

export function WorkView({ locale }: { locale: Locale }) {
  const visibleProjects = projects.filter((project) => showDrafts || !project.draft);

  return (
    <>
      <PageIntro label={workPage.label[locale]} heading={workPage.heading[locale]}>
        <nav
          aria-labelledby="jump-to"
          className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3"
        >
          <Label as="span" id="jump-to">
            {workPage.jumpTo[locale]}
          </Label>
          <ul className="flex flex-wrap gap-2">
            {experience.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-flex min-h-10 items-center rounded-full bg-chip px-4 text-[0.9rem] text-ink-2 transition-colors duration-150 hover:bg-chip-hover hover:text-ink"
                >
                  {item.company}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      <section aria-labelledby="experience-title" className="page-x">
        <Label as="h2" id="experience-title" className="sr-only">
          {workPage.experienceLabel[locale]}
        </Label>
        {experience.map((item) => (
          <CaseStudyEntry key={item.id} item={item} locale={locale} />
        ))}
      </section>

      <section aria-labelledby="projects-title" className="bg-spine-band">
        <div className="page-x section-y">
          <Label as="h2" id="projects-title">
            {workPage.projectsLabel[locale]}
          </Label>
          <p className="mt-5 max-w-[24ch] text-display-m">
            {workPage.projectsHeading[locale]}
          </p>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((project) => (
              <li key={project.id} className="reveal">
                <ProjectCard project={project} locale={locale} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
