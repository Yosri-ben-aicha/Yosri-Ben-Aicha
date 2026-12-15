import type { ReactNode } from "react";
import { Label, MarkTile, StackList } from "@/components/ui/primitives";
import type { CaseStudy, Locale } from "@/content/types";
import { ui } from "@/content/ui";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8">
      <Label as="dt" className="md:pt-1">
        {label}
      </Label>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}

/** One experience on /work: Context → Goal → What I built → Stack → Result. */
export function CaseStudyEntry({ item, locale }: { item: CaseStudy; locale: Locale }) {
  const labels = ui.caseStudy;
  const meta = [item.role[locale], item.period[locale], item.location?.[locale]].filter(
    Boolean,
  );

  return (
    <article
      id={item.id}
      aria-labelledby={`${item.id}-title`}
      className="grid gap-10 border-t border-line py-14 md:py-20 lg:grid-cols-12 lg:gap-16"
    >
      <header className="lg:col-span-4">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
          <MarkTile mark={item.mark} />
          <h3 id={`${item.id}-title`} className="mt-6 text-display-m">
            {item.company}
          </h3>
          <p className="mt-3 font-mono text-[0.85rem] leading-relaxed text-ink-3">
            {meta.join(" · ")}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {item.tags[locale].map((tag) => (
              <li
                key={tag}
                className="rounded-full px-3 py-1.5 text-label text-[0.72rem] text-ink-2 shadow-[inset_0_0_0_1px_var(--color-edge-soft)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <dl className="grid gap-10 lg:col-span-8">
        <Field label={labels.context[locale]}>
          <p className="text-body text-ink-2">{item.context[locale]}</p>
        </Field>

        {item.goal ? (
          <Field label={labels.goal[locale]}>
            <p className="text-body text-ink-2">{item.goal[locale]}</p>
          </Field>
        ) : null}

        <Field label={labels.built[locale]}>
          <ul className="grid gap-4">
            {item.built[locale].map((line) => (
              <li
                key={line}
                className="grid grid-cols-[1.75rem_minmax(0,1fr)] text-body text-ink-2"
              >
                <span
                  aria-hidden="true"
                  className="pt-[0.2em] font-mono text-[0.85rem] text-accent"
                >
                  -&gt;
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </Field>

        <Field label={labels.stack[locale]}>
          <StackList items={item.stack} className="pt-1" />
        </Field>

        {item.result ? (
          <Field label={labels.result[locale]}>
            <ul className="overflow-hidden rounded-[14px] border border-edge-soft bg-card font-mono text-[0.9rem]">
              {item.result[locale].map((line) => (
                <li
                  key={line}
                  className="diff-row border-b border-edge-soft py-2.5 last:border-b-0"
                  data-kind="add"
                >
                  <span aria-hidden="true">+</span>
                  <span className="whitespace-normal">{line}</span>
                </li>
              ))}
            </ul>
          </Field>
        ) : null}

        {item.constraints ? (
          <Field label={labels.constraints[locale]}>
            <p className="rounded-[14px] bg-paper px-5 py-4 text-[1rem] leading-relaxed text-ink-2">
              {item.constraints[locale]}
            </p>
          </Field>
        ) : null}
      </dl>
    </article>
  );
}
