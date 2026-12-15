import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Arrow glyph inside the brackets. */
  arrow?: string;
  /** Forces a plain <a> (files, mailto, external, cross-locale). */
  native?: boolean;
  download?: boolean;
  hrefLang?: string;
  lang?: string;
  ariaLabel?: string;
};

/** Uppercase mono link with a `[ → ]` suffix whose arrow nudges on hover. */
export function BracketLink({
  href,
  children,
  className = "",
  arrow = "→",
  native,
  download,
  hrefLang,
  lang,
  ariaLabel,
}: Props) {
  const content = (
    <>
      <span className="bracket-text">{children}</span>
      <BracketArrow arrow={arrow} />
    </>
  );
  const isNative =
    native || download || /^(https?:|mailto:|tel:)/.test(href) || href.endsWith(".pdf");

  if (isNative) {
    return (
      <a
        href={href}
        className={`bracket-link ${className}`}
        download={download || undefined}
        hrefLang={hrefLang}
        lang={lang}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`bracket-link ${className}`} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}

export function BracketArrow({ arrow = "→" }: { arrow?: string }) {
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 text-ink-3">
      [<span className="bracket-arrow mx-[0.5em] text-ink">{arrow}</span>]
    </span>
  );
}
