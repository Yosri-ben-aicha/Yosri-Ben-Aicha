import type { Metadata } from "next";
import { PrivacyView } from "@/components/views/PrivacyView";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("privacy", "fr");

export default function Page() {
  return <PrivacyView locale="fr" />;
}
