import { Label } from "@/components/ui/primitives";
import { home } from "@/content/home";
import type { Locale } from "@/content/types";

export function StatCallout({ locale }: { locale: Locale }) {
  const { stat } = home;

  return (
    <section id="stat" aria-labelledby="stat-title" className="bg-spine-stat">
      <div className="page-x py-[clamp(5rem,11vw,10rem)]">
        <div className="reveal">
          <Label as="h2" id="stat-title">
            {stat.label[locale]}
          </Label>
          <p className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-[auto_minmax(0,1fr)] md:items-end">
            <span className="font-mono text-[clamp(6rem,17vw,13rem)] leading-[0.8] font-medium tracking-[-0.06em]">
              {stat.value}
            </span>
            <span className="max-w-[30ch] text-display-l md:pb-1">
              {stat.text[locale]}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
