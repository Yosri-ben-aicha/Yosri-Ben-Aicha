"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { applyTheme, saveTheme, storedTheme, systemTheme } from "@/lib/theme";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-mode"],
  });
  return () => observer.disconnect();
}

const isDark = () => document.documentElement.getAttribute("data-mode") === "dark";
const serverSnapshot = () => false;

/**
 * Light/dark switch. The knob position is pure CSS (`dark:` variant on the
 * <html> attribute), so it is already right before hydration; `aria-checked`
 * follows the attribute once React is running.
 */
export function ThemeToggle({ label }: { label: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, serverSnapshot);

  useLayoutEffect(() => {
    // Re-apply after React's dev remount resets <html> (no-op in production)
    // and sync the theme-color meta, which the head script can't reach yet.
    applyTheme(storedTheme() ?? systemTheme());

    const query = matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      if (!storedTheme()) applyTheme(systemTheme());
    };
    query.addEventListener("change", onSystemChange);
    return () => query.removeEventListener("change", onSystemChange);
  }, []);

  const toggle = () => {
    const next = isDark() ? "light" : "dark";
    saveTheme(next);
    applyTheme(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={label}
      onClick={toggle}
      className="relative inline-flex h-7 w-[3.25rem] shrink-0 items-center rounded-full bg-ink p-[3px] transition-colors duration-300 after:absolute after:-inset-x-1 after:-inset-y-2 after:content-[''] forced-colors:border"
    >
      <span
        aria-hidden="true"
        className="flex size-[22px] items-center justify-center rounded-full bg-bg text-ink transition-transform duration-300 ease-soft motion-reduce:transition-none dark:translate-x-6 forced-colors:border"
      >
        <svg
          viewBox="0 0 16 16"
          className="size-3 dark:hidden"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <circle cx="8" cy="8" r="2.75" />
          <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.06 1.06M11.54 11.54l1.06 1.06M3.4 12.6l1.06-1.06M11.54 4.46l1.06-1.06" />
        </svg>
        <svg viewBox="0 0 16 16" className="hidden size-3 dark:block" fill="currentColor">
          <path d="M13.5 9.6A5.75 5.75 0 0 1 6.4 2.5a5.75 5.75 0 1 0 7.1 7.1Z" />
        </svg>
      </span>
    </button>
  );
}
