import type { Metadata } from "next";
import { ContactView } from "@/components/views/ContactView";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("contact", "en");

export default function Page() {
  return <ContactView locale="en" />;
}
