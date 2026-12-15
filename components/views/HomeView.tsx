import { AboutTeaser } from "@/components/home/AboutTeaser";
import { CodeShowcase } from "@/components/home/CodeShowcase";
import { ContactCta } from "@/components/home/ContactCta";
import { Hero } from "@/components/home/Hero";
import { Philosophy } from "@/components/home/Philosophy";
import { StatCallout } from "@/components/home/StatCallout";
import { WorkGrid } from "@/components/home/WorkGrid";
import type { Locale } from "@/content/types";

export function HomeView({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <StatCallout locale={locale} />
      <AboutTeaser locale={locale} />
      <WorkGrid locale={locale} />
      <Philosophy locale={locale} />
      <CodeShowcase locale={locale} />
      <ContactCta locale={locale} />
    </>
  );
}
