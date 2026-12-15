import { ContactForm } from "@/components/contact/ContactForm";
import { BracketLink } from "@/components/ui/BracketLink";
import { PageIntro } from "@/components/ui/PageIntro";
import { Label } from "@/components/ui/primitives";
import { contact } from "@/content/contact";
import { pagePaths, site } from "@/content/site";
import type { Locale } from "@/content/types";
import { statusAnchor } from "@/lib/contact-schema";
import { localePath } from "@/lib/locale-path";

/** Status banners for the no-JavaScript form flow, revealed with `:target`. */
const noJsStatuses = [
  { id: statusAnchor.sent, key: "sent", ok: true },
  { id: statusAnchor.invalid, key: "invalid", ok: false },
  { id: statusAnchor.rate_limited, key: "rateLimited", ok: false },
  { id: statusAnchor.unavailable, key: "unavailable", ok: false },
  { id: statusAnchor.error, key: "error", ok: false },
] as const;

export function ContactView({ locale }: { locale: Locale }) {
  const channels = [
    {
      label: contact.channels.email[locale],
      href: `mailto:${site.email}`,
      value: site.email,
    },
    {
      label: contact.channels.linkedin[locale],
      href: site.links.linkedin,
      value: "in/yosri-ben-aicha",
    },
    {
      label: contact.channels.github[locale],
      href: site.links.github,
      value: "Yosri-ben-aicha",
    },
  ];

  return (
    <>
      <PageIntro label={contact.label[locale]} heading={contact.heading[locale]}>
        <p className="mt-8 max-w-[58ch] text-body text-ink-2">{contact.intro[locale]}</p>
      </PageIntro>

      <div className="page-x pb-[clamp(5rem,10vw,9rem)]">
        {noJsStatuses.map((status) => (
          <p
            key={status.id}
            id={status.id}
            className={`mb-8 hidden rounded-[14px] px-5 py-4 target:block ${
              status.ok ? "bg-diff-add-bg text-diff-add" : "bg-diff-del-bg text-diff-del"
            }`}
          >
            {contact.form.status[status.key][locale]}{" "}
            {status.ok ? null : (
              <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                {site.email}
              </a>
            )}
          </p>
        ))}

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Label as="h2" id="channels-title">
              {contact.channelsLabel[locale]}
            </Label>
            <dl aria-labelledby="channels-title" className="mt-6 border-t border-line">
              {channels.map((channel) => (
                <div
                  key={channel.href}
                  className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-edge-soft py-5"
                >
                  <dt className="font-mono text-[0.85rem] text-ink-3">{channel.label}</dt>
                  <dd className="min-w-0">
                    <BracketLink
                      href={channel.href}
                      arrow={channel.href.startsWith("mailto:") ? "→" : "↗"}
                      className="tracking-normal normal-case [&_.bracket-text]:break-all"
                    >
                      {channel.value}
                    </BracketLink>
                  </dd>
                </div>
              ))}
            </dl>

            <Label as="h2" className="mt-12">
              {contact.cvLabel[locale]}
            </Label>
            <ul className="mt-6 flex flex-col gap-4">
              <li>
                <BracketLink href={site.cv.fr} arrow="↓" download hrefLang="fr">
                  {contact.cvFr[locale]}
                </BracketLink>
              </li>
              {site.cv.en ? (
                <li>
                  <BracketLink href={site.cv.en} arrow="↓" download hrefLang="en">
                    {contact.cvEn[locale]}
                  </BracketLink>
                </li>
              ) : null}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              locale={locale}
              privacyHref={localePath(locale, pagePaths.privacy)}
            />
          </div>
        </div>
      </div>
    </>
  );
}
