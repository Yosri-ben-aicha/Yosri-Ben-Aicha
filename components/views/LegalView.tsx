import type { ReactNode } from "react";
import { PageIntro } from "@/components/ui/PageIntro";
import type { L10n, Locale } from "@/content/types";

type Block = { heading: L10n; body: L10n<string[]> };

/** Shared layout for /privacy and /colophon: H2 on the left, prose on the right. */
export function LegalView({
  locale,
  label,
  heading,
  blocks,
  footer,
}: {
  locale: Locale;
  label: string;
  heading: string;
  blocks: Block[];
  footer?: ReactNode;
}) {
  return (
    <>
      <PageIntro label={label} heading={heading} />
      <div className="page-x pb-[clamp(5rem,10vw,9rem)]">
        {blocks.map((block) => (
          <section
            key={block.heading.en}
            aria-labelledby={slug(block.heading.en)}
            className="grid gap-4 border-t border-line py-10 md:py-12 lg:grid-cols-12 lg:gap-16"
          >
            <h2
              id={slug(block.heading.en)}
              className="text-[1.35rem] leading-snug lg:col-span-4"
            >
              {block.heading[locale]}
            </h2>
            <div className="grid max-w-[64ch] gap-4 text-body text-ink-2 lg:col-span-8">
              {block.body[locale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
        {footer ? <div className="border-t border-line pt-10">{footer}</div> : null}
      </div>
    </>
  );
}

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
