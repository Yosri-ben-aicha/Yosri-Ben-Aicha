/**
 * Light / dark mode.
 *
 * The mode lives in a `data-mode="dark"` attribute on <html> (absent = light).
 * `themeScript` runs in <head> before the first paint, so a dark-mode visitor
 * never sees a light flash: an explicit choice saved in localStorage wins,
 * otherwise the OS setting is used. Pages stay fully static.
 */

export type ThemeMode = "light" | "dark";

const storageKey = "theme";

/** Browser UI colour (`<meta name="theme-color">`) per mode. */
const themeColors: Record<ThemeMode, string> = { light: "#faf6ee", dark: "#07090f" };

export const themeScript = `(function(){try{var s=localStorage.getItem("${storageKey}");var d=s?s==="dark":matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.setAttribute("data-mode","dark")}catch(e){}})()`;

export function storedTheme(): ThemeMode | null {
  try {
    const value = localStorage.getItem(storageKey);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

export function systemTheme(): ThemeMode {
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function saveTheme(mode: ThemeMode) {
  try {
    localStorage.setItem(storageKey, mode);
  } catch {
    // Private mode or blocked storage: the choice simply isn't remembered.
  }
}

export function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  if (mode === "dark") root.setAttribute("data-mode", "dark");
  else root.removeAttribute("data-mode");
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute("content", themeColors[mode]));
}
