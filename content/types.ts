/**
 * Shared content types.
 *
 * Every user-facing string lives in `content/*.ts` as an `L10n` pair so that
 * components never hardcode copy.
 */

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];

/** A value translated into every supported locale. */
export type L10n<T = string> = Record<Locale, T>;

/** Route keys shared by both locales. */
export type PageKey = "home" | "work" | "about" | "contact" | "privacy" | "colophon";

export type CaseStudy = {
  /** Anchor used by `/work#id`. */
  id: string;
  company: string;
  /** Short label shown in the logo tile. */
  mark: string;
  role: L10n;
  period: L10n;
  location?: L10n;
  /** Domain tags shown on /work (uppercase micro-labels). */
  tags: L10n<string[]>;
  /** Card copy on the home page (keep to ~2 lines). */
  summary: L10n;
  /** One-line outcome shown in the card footer. Omit when there is no metric. */
  outcome?: L10n;
  context: L10n;
  goal?: L10n;
  built: L10n<string[]>;
  stack: string[];
  result?: L10n<string[]>;
  /** RGPD / on-prem / confidentiality notes. */
  constraints?: L10n;
};

export type Project = {
  id: string;
  title: L10n;
  period?: L10n;
  kind: L10n;
  summary: L10n;
  stack: string[];
  outcome?: L10n;
  href?: string;
  /**
   * Draft entries are rendered in `next dev` (with a DRAFT badge) and hidden
   * from production builds until the missing facts are filled in.
   */
  draft?: boolean;
};

export type DiffLine = {
  kind: "file" | "hunk" | "ctx" | "add" | "del" | "note";
  text: string;
};
