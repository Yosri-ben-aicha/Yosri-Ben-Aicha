import { Label } from "@/components/ui/primitives";
import { home } from "@/content/home";
import type { Locale } from "@/content/types";

export function Philosophy({ locale }: { locale: Locale }) {
  const { philosophy } = home;

  return (
    <section aria-labelledby="philosophy-title" className="bg-spine-mission">
      <div className="page-x grid gap-12 section-y lg:grid-cols-12 lg:gap-16">
        <div className="reveal lg:col-span-7">
          <Label>{philosophy.label[locale]}</Label>
          <h2
            id="philosophy-title"
            className="mt-6 text-[clamp(2.3rem,4.6vw,4.4rem)] leading-[1.06] tracking-[-0.02em] text-balance"
          >
            {philosophy.heading[locale]}
          </h2>
        </div>

        <div className="lg:col-span-5 lg:pt-12">
          <p className="max-w-[46ch] text-body text-ink-2">{philosophy.body[locale]}</p>

          <details open className="reveal mt-10 border-t border-line">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 transition-opacity duration-150 hover:opacity-70">
              <span className="text-label text-ink">
                {philosophy.approachLabel[locale]}
              </span>
              <span aria-hidden="true" className="text-label text-ink-3">
                [<span className="toggle-sign mx-[0.5em] inline-block w-[1ch] text-ink" />
                ]
              </span>
            </summary>
            <ol className="divide-y divide-edge-soft border-t border-edge-soft">
              {philosophy.principles.map((principle, index) => (
                <li
                  key={principle.title.en}
                  className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-2 py-5"
                >
                  <span
                    aria-hidden="true"
                    className="pt-0.5 font-mono text-[0.85rem] text-accent"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[1.125rem] leading-snug font-medium tracking-[-0.01em]">
                      {principle.title[locale]}
                    </h3>
                    <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-2">
                      {principle.body[locale]}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </details>
        </div>
      </div>
    </section>
  );
}
