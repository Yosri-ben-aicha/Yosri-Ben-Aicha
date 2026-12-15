import Link from "next/link";
import { Monogram } from "@/components/ui/primitives";
import { pagePaths, site } from "@/content/site";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { localePath } from "@/lib/locale-path";
import { LocaleSwitch } from "./LocaleSwitch";
import { MobileMenu } from "./MobileMenu";
import { NavLinks, type NavItem } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Fixed header. Instead of a solid bar it sits on a soft fade (page colour
 * at the top, transparent at the bottom, with a masked blur), so the section
 * gradients run underneath it. It turns solid while the mobile menu is open.
 */
export function Header({ locale }: { locale: Locale }) {
  const items: NavItem[] = (["home", "work", "about", "contact"] as const).map((key) => ({
    href: localePath(locale, pagePaths[key]),
    label: ui.nav[key][locale],
  }));

  return (
    <header className="group/header fixed inset-x-0 top-0 z-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[calc(var(--header-h)+1.25rem)] bg-linear-to-b from-bg/95 via-bg/75 to-bg/0 [mask-image:linear-gradient(to_bottom,#000_60%,transparent)] backdrop-blur-[6px] group-has-[#mobile-menu:not([hidden])]/header:bg-bg group-has-[#mobile-menu:not([hidden])]/header:[mask-image:none] reduce-transparency:from-bg reduce-transparency:backdrop-blur-none"
      />
      <div className="page-x grid h-(--header-h) grid-cols-[1fr_auto] items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
        <Link
          href={localePath(locale, "/")}
          aria-label={ui.homeLink[locale]}
          className="-mx-1 inline-flex min-h-11 items-center self-center justify-self-start px-1 text-[0.875rem]"
        >
          <Monogram value={site.monogram} />
        </Link>

        <nav aria-label={ui.primaryNavLabel[locale]} className="hidden md:block">
          <NavLinks items={items} />
        </nav>

        <div className="flex items-center gap-3 justify-self-end sm:gap-4">
          <Link
            href={localePath(locale, pagePaths.contact)}
            className="hidden min-h-10 items-center rounded-full border-[1.5px] border-ink px-[1.2rem] text-[0.85rem] whitespace-nowrap text-ink transition-colors duration-200 hover:bg-ink hover:text-bg lg:inline-flex"
          >
            {ui.headerCta[locale]}
          </Link>
          <ThemeToggle label={ui.themeToggle[locale]} />
          <LocaleSwitch
            label={ui.switchLocale[locale].label}
            ariaLabel={ui.switchLocale[locale].aria}
          />
          <MobileMenu
            items={items}
            menuLabel={ui.menu[locale]}
            closeLabel={ui.close[locale]}
            navLabel={ui.primaryNavLabel[locale]}
          />
        </div>
      </div>
    </header>
  );
}
