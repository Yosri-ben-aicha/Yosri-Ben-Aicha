import { BracketLink } from "@/components/ui/BracketLink";
import { pagePaths, site } from "@/content/site";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { localePath } from "@/lib/locale-path";

export function Footer({ locale }: { locale: Locale }) {
  const primary = (["home", "work", "about", "contact"] as const).map((key) => ({
    href: localePath(locale, pagePaths[key]),
    label: ui.nav[key][locale],
  }));
  const secondary = (["privacy", "colophon"] as const).map((key) => ({
    href: localePath(locale, pagePaths[key]),
    label: ui.nav[key][locale],
  }));
  const socials = [
    { href: site.links.github, label: "GitHub" },
    { href: site.links.linkedin, label: "LinkedIn" },
  ];

  return (
    <footer id="site-footer" className="bg-spine-footer">
      <div className="page-x pt-24 pb-10 md:pt-32 md:pb-12">
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          <p className="row-start-1 text-label text-ink-2 sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:pt-1.5 lg:text-center lg:text-balance">
            <span aria-hidden="true" className="text-accent">
              -&gt;{" "}
            </span>
            {site.tagline[locale]}
          </p>

          <nav
            aria-label={ui.footerNavLabel[locale]}
            className="sm:row-span-2 lg:col-start-1 lg:row-span-1 lg:row-start-1"
          >
            <LinkList items={primary} />
          </nav>

          <LinkList items={secondary} className="lg:col-start-3 lg:row-start-1" />
          <LinkList
            items={socials}
            arrow="↗"
            className="sm:col-start-2 lg:col-start-4 lg:row-start-1"
          />
        </div>

        <div className="mt-24 flex flex-col gap-8 md:mt-36 md:flex-row md:items-end md:justify-between">
          <p className="text-[clamp(3rem,9vw,8.5rem)] leading-[0.98] font-medium tracking-[-0.045em] text-ink uppercase">
            {site.slogan[0]}
            <br />
            {site.slogan[1]}
          </p>
          <p className="text-label text-ink-3 md:pb-3">
            © {site.year} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

function LinkList({
  items,
  arrow,
  className = "",
}: {
  items: { href: string; label: string }[];
  arrow?: string;
  className?: string;
}) {
  return (
    <ul className={`flex flex-col gap-3 ${className}`}>
      {items.map((item) => (
        <li key={item.href}>
          <BracketLink href={item.href} arrow={arrow} className="min-h-8">
            {item.label}
          </BracketLink>
        </li>
      ))}
    </ul>
  );
}
