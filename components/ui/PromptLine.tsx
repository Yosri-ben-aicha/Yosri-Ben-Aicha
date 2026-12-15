import type { CSSProperties } from "react";

type Props = {
  /** Bracketed name on the first line. Omit to render only `-> tagline`. */
  name?: string;
  tagline: string;
  /** Animate the tagline as if typed (disabled under reduced motion). */
  typed?: boolean;
  className?: string;
};

/**
 * Terminal-style prompt, as uppercase micro-labels:
 *   [ YOSRI BEN AICHA ]
 *   -> AI ENGINEER · AGENTIC SYSTEMS · RAG
 */
export function PromptLine({ name, tagline, typed, className = "" }: Props) {
  const typedStyle = typed
    ? ({
        "--chars": tagline.length,
        "--type-ms": `${tagline.length * 28}ms`,
      } as CSSProperties)
    : undefined;

  return (
    <p className={`flex flex-col gap-2.5 text-label ${className}`}>
      {name ? (
        <span className="text-[0.95rem] text-ink">
          <span aria-hidden="true">[ </span>
          {name}
          <span aria-hidden="true"> ]</span>
        </span>
      ) : null}
      {/* The typed span is a block-level flex item: clip-path on a wrapped
          inline box would only reveal its first line. */}
      <span className="flex items-baseline text-accent">
        <span aria-hidden="true" className="mr-[1ch] shrink-0">
          -&gt;
        </span>
        <span className={typed ? "typed" : undefined} style={typedStyle}>
          {tagline}
          {typed ? (
            <span aria-hidden="true" className="caret ml-1">
              ▍
            </span>
          ) : null}
        </span>
      </span>
    </p>
  );
}
