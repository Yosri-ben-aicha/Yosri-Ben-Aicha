import type { Metadata } from "next";
import { AboutView } from "@/components/views/AboutView";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("about", "en");

export default function Page() {
  return <AboutView locale="en" />;
}
