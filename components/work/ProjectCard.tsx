import { BracketLink } from "@/components/ui/BracketLink";
import { StackList } from "@/components/ui/primitives";
import type { Locale, Project } from "@/content/types";
import { ui } from "@/content/ui";

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const meta = [project.kind[locale], project.period?.[locale]]
    .filter(Boolean)
    .join(" · ");

  return (
    <article
      id={project.id}
      aria-labelledby={`${project.id}-title`}
      className={`flex h-full flex-col rounded-surface border bg-card p-6 shadow-card md:p-7 ${
        project.draft ? "border-dashed border-accent" : "border-transparent"
      }`}
    >
      {project.draft ? (
        <p className="mb-4 text-label text-[0.7rem] text-accent">{ui.draft[locale]}</p>
      ) : null}
      <p className="font-mono text-[0.8rem] text-ink-3">{meta}</p>
      <h3
        id={`${project.id}-title`}
        className="mt-3 text-[1.35rem] leading-snug tracking-[-0.01em]"
      >
        {project.title[locale]}
      </h3>
      <p className="mt-4 text-[1rem] leading-relaxed text-ink-2">
        {project.summary[locale]}
      </p>

      <div className="mt-auto pt-7">
        {project.outcome ? (
          <p className="mb-4 font-mono text-[0.85rem] text-diff-add">
            + {project.outcome[locale]}
          </p>
        ) : null}
        {project.stack.length > 0 ? <StackList items={project.stack} /> : null}
        {project.href ? (
          <BracketLink href={project.href} arrow="↗" className="mt-5">
            {project.title[locale]}
          </BracketLink>
        ) : null}
      </div>
    </article>
  );
}
