"use client";

import { usePathname } from "next/navigation";
import { alternatePath } from "@/lib/locale-path";

/**
 * EN ⇄ FR toggle pointing at the same page in the other language.
 * A plain <a> on purpose: each locale has its own root layout (correct
 * <html lang>), so switching is a full page load.
 */
export function LocaleSwitch({
  label,
  ariaLabel,
  className = "",
}: {
  label: string;
  ariaLabel: string;
  className?: string;
}) {
  const pathname = usePathname();
  const target = alternatePath(pathname);

  return (
    <a
      href={target.href}
      hrefLang={target.locale}
      lang={target.locale}
      aria-label={ariaLabel}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-label text-ink-2 shadow-[inset_0_0_0_1px_var(--color-edge-soft)] transition-colors duration-150 hover:bg-chip hover:text-ink ${className}`}
    >
      {label}
    </a>
  );
}
