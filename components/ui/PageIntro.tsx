import type { ReactNode } from "react";
import { Label } from "./primitives";

/** Page header for sub-pages: micro-label + display H1 (+ optional lead). */
export function PageIntro({
  label,
  heading,
  children,
}: {
  label: string;
  heading: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-x pt-[calc(var(--header-h)+clamp(3rem,8vw,7rem))] pb-[clamp(3rem,6vw,5rem)]">
      <Label>{label}</Label>
      <h1 className="enter mt-5 max-w-[24ch] text-display-l">{heading}</h1>
      {children}
    </section>
  );
}
