"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BracketArrow } from "@/components/ui/BracketLink";
import type { NavItem } from "./NavLinks";

type Props = {
  items: NavItem[];
  menuLabel: string;
  closeLabel: string;
  navLabel: string;
};

/**
 * Full-screen menu below the md breakpoint.
 * Escape closes it, focus moves into the panel on open and back to the
 * button on close, and the rest of the page is made inert while it is open.
 */
export function MobileMenu({ items, menuLabel, closeLabel, navLabel }: Props) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    const outside = [
      document.getElementById("main"),
      document.getElementById("site-footer"),
    ];
    outside.forEach((el) => el?.setAttribute("inert", ""));
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 48rem)").matches) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      outside.forEach((el) => el?.removeAttribute("inert"));
      document.documentElement.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 items-center gap-2 rounded-full pl-2 text-label text-ink transition-opacity duration-150 hover:opacity-60 md:hidden"
      >
        {open ? closeLabel : menuLabel}
      </button>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 top-(--header-h) bottom-0 z-30 overflow-y-auto bg-bg md:hidden"
      >
        <nav aria-label={navLabel} className="page-x pt-10 pb-16">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href} className="border-b border-edge-soft">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="group flex items-center justify-between py-5 text-display-m aria-[current=page]:text-accent"
                >
                  {item.label}
                  <span className="text-label">
                    <BracketArrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
