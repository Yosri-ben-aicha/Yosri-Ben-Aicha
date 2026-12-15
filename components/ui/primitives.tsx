import type { ComponentPropsWithoutRef, ReactNode } from "react";

/** Uppercase mono micro-label in the accent colour. */
export function Label({
  children,
  className = "",
  as: Tag = "p",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  as?: "p" | "span" | "h2" | "h3" | "dt";
} & Omit<ComponentPropsWithoutRef<"p">, "children" | "className">) {
  return (
    <Tag className={`text-label text-accent ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

/** Rounded tag chip. Render inside a <ul>. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full bg-chip px-3 py-1.5 text-[0.9rem] leading-none text-ink-2">
      {children}
    </li>
  );
}

/** `[ YB ]` monogram. */
export function Monogram({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  return (
    <span className={`font-mono font-medium tracking-[0.12em] ${className}`}>
      [<span className="mx-[0.45em]">{value}</span>]
    </span>
  );
}

/** Square tile standing in for a company logo (text mark, no third-party artwork). */
export function MarkTile({ mark }: { mark: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-[9px] bg-ink px-1.5 font-mono text-[0.68rem] font-medium tracking-[0.06em] text-bg md:h-9 md:min-w-9"
    >
      {mark}
    </span>
  );
}

/** Stack tags rendered as small mono labels separated by dots. */
export function StackList({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul
      className={`flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[0.8rem] text-ink-3 ${className}`}
    >
      {items.map((item) => (
        <li
          key={item}
          className="after:ml-3 after:text-edge after:content-['·'] last:after:hidden"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
