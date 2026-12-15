import type { Metadata } from "next";
import { ColophonView } from "@/components/views/ColophonView";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("colophon", "en");

export default function Page() {
  return <ColophonView locale="en" />;
}
