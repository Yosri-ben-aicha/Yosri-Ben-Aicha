import Link from "next/link";
import { BracketArrow } from "@/components/ui/BracketLink";
import { MarkTile } from "@/components/ui/primitives";
import type { CaseStudy, Locale } from "@/content/types";

type Props = { item: CaseStudy; locale: Locale; href: string; tag: string };

/**
 * Work card: the company name (h3) is the only link and is stretched over the
 * whole card, so the card is one tab stop and one click target.
 */
export function WorkCard({ item, locale, href, tag }: Props) {
  const chips = item.outcome?.[locale].split(" · ") ?? item.stack.slice(0, 3);

  return (
    <article className="group relative flex h-full flex-col gap-5 rounded-surface border border-transparent bg-card p-6 shadow-card transition-[background-color,border-color,box-shadow] duration-300 ease-soft hover:border-edge-soft hover:bg-card-hover hover:shadow-none has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent md:p-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <MarkTile mark={item.mark} />
          <h3 className="text-[1.5rem] leading-[1.1] font-semibold tracking-[-0.01em] md:text-[1.75rem]">
            <Link
              href={href}
              className="after:absolute after:inset-0 after:rounded-surface after:content-[''] focus-visible:outline-none"
            >
              {item.company}
            </Link>
          </h3>
          <span
            aria-hidden="true"
            className="ml-auto hidden shrink-0 items-center gap-2 text-ink-3 transition-[opacity,translate] duration-300 ease-soft lg:inline-flex lg:-translate-x-3 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 lg:group-has-[a:focus-visible]:translate-x-0 lg:group-has-[a:focus-visible]:opacity-100"
          >
            <span className="text-label">{tag}</span>
            <span className="text-label">
              <BracketArrow />
            </span>
          </span>
        </div>
        <p className="text-[0.9375rem] leading-snug text-ink-3">
          {item.role[locale]} · {item.period[locale]}
        </p>
      </div>

      <p className="max-w-[48ch] text-body text-ink-2">{item.summary[locale]}</p>

      <ul className="mt-auto flex flex-wrap gap-2 pt-2">
        {chips.map((chip) => (
          <li key={chip} className="rounded-full bg-chip px-3 py-1.5 text-label text-ink">
            {chip}
          </li>
        ))}
      </ul>
    </article>
  );
}
